import { execFileSync, spawn } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const scriptDir = path.dirname(__filename);
const toolDir = path.resolve(scriptDir, "..");
const repoRoot = path.resolve(toolDir, "../..");
const manifestPath = path.join(toolDir, "hooks.manifest.json");
const localManifestPath = path.join(
  repoRoot, "superlingfans", "app", "src", "main", "assets", "frida", "local_hooks.json");
const sl1CipherPath = path.join(repoRoot, "tools", "superlingfans-release", "sl1_cipher.py");
const fridaCompilePath = path.join(toolDir, "node_modules", ".bin",
  process.platform === "win32" ? "frida-compile.cmd" : "frida-compile");
const managedOutputBannerPattern =
  /\n\/\* LINGFANS_SCRIPT_ID: .*?\*\/\n\/\* LINGFANS_RUNTIME_VERSION: .*?\*\/(?:\n\/\* LINGFANS_PLAN_BINDING: .*?\*\/)*\n?$/s;
const compileLogHeaderPattern = /^📦\r?\n\d+ \/src\/[^\r\n]+\r?\n✄\r?\n/;
const runtimePlaceholder = "__LINGFANS_RUNTIME_VERSION__";
const homeIconDayPlaceholder = "__LINGFANS_HOME_ICON_DAY_PNG_BASE64__";
const homeIconNightPlaceholder = "__LINGFANS_HOME_ICON_NIGHT_PNG_BASE64__";
const runtimeVersionPattern = /^[A-Za-z0-9][A-Za-z0-9._-]*@[0-9a-f]{16}$/;
const allowedKinds = new Set(["cloud_hook", "desktop_hook", "docs_hook", "probe"]);
const managedRuntimeKinds = new Set(["cloud_hook", "desktop_hook"]);
const cloudStagingPrefix = "tools/superlingfans-release/staging/plugins/";
const desktopAssetPrefix = "app/src/main/assets/frida/";
const homeIconHookIds = new Set([
  "systemui_home_button_xg510c_hook",
  "systemui_home_button_eq100_hook",
  "systemui_home_button_eq100l_hook",
  "systemui_home_button_xg510c_docs_hook",
  "systemui_home_button_cloud_docs_hook",
]);
const homeIconResources = {
  app: {
    // 桌面图标已改为 drawable/home.xml 矢量包装，包装里引用的旧版位图才是
    // SystemUI 主页键实际绘制的 home 图标，字节与超级菱粉的 home.png 一致。
    day: "app/src/main/res/drawable/lf_original_home.png",
    night: "app/src/main/res/drawable-night/lf_original_home.png",
  },
  superlingfans: {
    day: "superlingfans/app/src/main/res/drawable/home.png",
    night: "superlingfans/app/src/main/res/drawable-night/home.png",
  },
};
const homeAppOutputsByHookId = new Map([
  ["systemui_home_button_xg510c_hook",
    "app/src/main/assets/frida/systemui_home_button_xg510c_hook.js"],
  ["systemui_home_button_eq100_hook",
    "app/src/main/assets/frida/systemui_home_button_eq100_hook.js"],
  ["systemui_home_button_eq100l_hook",
    "app/src/main/assets/frida/systemui_home_button_eq100l_hook.js"],
]);
let contractBindings = new Map();

async function main() {
  const [command, ...rawArgs] = process.argv.slice(2);
  if (!command || !new Set(["build", "verify", "export", "bundle"]).has(command)) {
    throw new Error("usage: node scripts/build-hooks.mjs <build|verify|export|bundle> [--id <hookId>] [--kind <kind>] [--contracts <tmpPath>] [--output <tmpPath>]");
  }

  const options = parseArgs(rawArgs);
  validateCommandOptions(command, options);
  verifyHomeIconResources();
  const contracts = options.contracts
    ? readExportedContracts(options.contracts)
    : exportContracts();
  try {
    if (command === "export") {
      fs.copyFileSync(contracts.path, options.output);
      return;
    }
    contractBindings = loadContractBindings(contracts.path);
    const manifest = loadManifest();
    validateManifest(manifest);
    validateContractCoverage(manifest, contracts.value);

    if (command === "bundle") {
      await buildLocalBundle(manifest, contracts.value, options);
      return;
    }

    if (command === "build") {
      const selected = selectHooks(manifest, options);
      if (selected.length === 0) {
        throw new Error("no hooks selected");
      }
      for (const hook of selected) {
        await buildHook(hook);
      }
      verifyBuiltOutputs(manifest, options);
      verifyCloudStagingPurity(selected);
      return;
    }

    verifyBuiltOutputs(manifest, options);
    verifyCloudStagingPurity(selectHooks(manifest, options));
  } finally {
    if (contracts.directory !== null) cleanupExportedContracts(contracts.directory);
  }
}

function parseArgs(rawArgs) {
  const ids = [];
  const kinds = [];
  let contracts = "";
  let output = "";
  for (let index = 0; index < rawArgs.length; index += 1) {
    const arg = rawArgs[index];
    if (arg === "--id") {
      index += 1;
      ids.push(requireArgValue(arg, rawArgs[index]));
      continue;
    }
    if (arg === "--kind") {
      index += 1;
      kinds.push(requireArgValue(arg, rawArgs[index]));
      continue;
    }
    if (arg === "--contracts") {
      index += 1;
      contracts = requireArgValue(arg, rawArgs[index]);
      continue;
    }
    if (arg === "--output") {
      index += 1;
      output = requireArgValue(arg, rawArgs[index]);
      continue;
    }
    throw new Error(`unknown argument: ${arg}`);
  }
  return { ids, kinds, contracts, output };
}

function validateCommandOptions(command, options) {
  if (command === "export") {
    if (!options.output || options.contracts || options.ids.length || options.kinds.length) {
      throw new Error("export requires only --output <tmpPath>");
    }
    options.output = requireRepoTmpPath(options.output, false);
    fs.mkdirSync(path.dirname(options.output), { recursive: true });
    return;
  }
  if (options.output) throw new Error("--output is only valid for export");
  if (options.contracts) options.contracts = requireRepoTmpPath(options.contracts, true);
  if (command === "bundle" && options.kinds.length) {
    throw new Error("bundle accepts --id but not --kind");
  }
}

function requireRepoTmpPath(value, mustExist) {
  const resolved = path.resolve(repoRoot, value);
  const tmpRoot = path.join(repoRoot, "tmp") + path.sep;
  if (!resolved.startsWith(tmpRoot) || (mustExist && !fs.existsSync(resolved))) {
    throw new Error("contract path must be an existing file under repository tmp/");
  }
  return resolved;
}

function readExportedContracts(contractPath) {
  const value = JSON.parse(fs.readFileSync(contractPath, "utf8"));
  return { directory: null, path: contractPath, value };
}

function requireArgValue(flag, value) {
  if (!value || value.startsWith("--")) {
    throw new Error(`missing value for ${flag}`);
  }
  return value;
}

function verifyHomeIconResources() {
  const metadata = {};
  // 独立版开源导出不含桌面工程；仅单仓库内校验两端图标一致。
  const desktopPresent = fs.existsSync(resolveRepoPath("app/build.gradle"));
  for (const [owner, resources] of Object.entries(homeIconResources)) {
    if (owner === "app" && !desktopPresent) continue;
    metadata[owner] = {};
    for (const [mode, relativePath] of Object.entries(resources)) {
      const absolutePath = resolveRepoPath(relativePath);
      if (!fs.existsSync(absolutePath)) {
        throw new Error(`home icon resource is missing: ${relativePath}`);
      }
      const bytes = fs.readFileSync(absolutePath);
      const png = readPngMetadata(bytes, relativePath);
      if (png.width !== 64 || png.height !== 64) {
        throw new Error(`home icon must be 64x64: ${relativePath}`);
      }
      if (!png.hasAlphaChannel) {
        throw new Error(`home icon must contain an alpha channel: ${relativePath}`);
      }
      metadata[owner][mode] = {
        bytes,
        sha256: crypto.createHash("sha256").update(bytes).digest("hex"),
      };
    }
  }
  for (const mode of ["day", "night"]) {
    if (desktopPresent
        && metadata.app[mode].sha256 !== metadata.superlingfans[mode].sha256) {
      throw new Error(`home icon resources differ between apps for ${mode}`);
    }
  }
}

function readPngMetadata(bytes, relativePath) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (bytes.length < 33 || !bytes.subarray(0, signature.length).equals(signature)) {
    throw new Error(`home icon is not a valid PNG: ${relativePath}`);
  }
  const ihdrLength = bytes.readUInt32BE(8);
  const ihdrType = bytes.toString("ascii", 12, 16);
  if (ihdrLength !== 13 || ihdrType !== "IHDR") {
    throw new Error(`home icon PNG is missing IHDR: ${relativePath}`);
  }
  const colorType = bytes[25];
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
    hasAlphaChannel: colorType === 4 || colorType === 6,
  };
}

function loadManifest() {
  const raw = fs.readFileSync(manifestPath, "utf8");
  const parsed = JSON.parse(raw);
  if (!parsed || !Array.isArray(parsed.hooks)) {
    throw new Error("invalid manifest: hooks array is required");
  }
  if (Object.keys(parsed).length !== 1) {
    throw new Error("invalid manifest: root fields are invalid");
  }
  for (const hook of parsed.hooks) {
    const expectedFields = hook.desktopOutput === undefined
      ? ["compileOptions", "id", "kind", "output", "source"]
      : ["compileOptions", "desktopOutput", "id", "kind", "output", "source"];
    if (Object.keys(hook).sort().join("\n") !== expectedFields.join("\n")) {
      throw new Error(`manifest validation failed: fields are invalid for ${hook.id ?? ""}`);
    }
  }
  return parsed.hooks.map((hook) => normalizeHook(hook));
}

function exportContracts() {
  const directory = path.join(repoRoot, "tmp", `hook-contract-export-${process.pid}`);
  const outputPath = path.join(directory, "contracts.json");
  const logPath = path.join(directory, "gradle.log");
  fs.mkdirSync(directory, { recursive: true });
  const gradleRoot = path.join(repoRoot, "superlingfans");
  const gradlew = path.join(gradleRoot,
    process.platform === "win32" ? "gradlew.bat" : "gradlew");
  try {
    runGradleToLog([":app:testDebugUnitTest",
      "--tests", "com.zzh.superlingfans.hook.HookCatalogContractTest",
      "--rerun-tasks"], {
      cwd: gradleRoot,
      gradlew,
      logPath,
      env: { ...process.env, SUPERLINGFANS_CONTRACT_OUTPUT: toWindowsPath(outputPath) },
    });
    if (!fs.existsSync(outputPath)) {
      throw new Error("hook catalog contract export did not produce output");
    }
    const value = JSON.parse(fs.readFileSync(outputPath, "utf8"));
    return { directory, path: outputPath, value };
  } catch (error) {
    cleanupExportedContracts(directory);
    throw error;
  }
}

function runGradleToLog(args, options) {
  // Gradle 守护进程和测试 JVM 会继承调用方的标准句柄；这里若用 stdio inherit，
  // 上游会一直等不到 stdout EOF（表现为 BUILD SUCCESSFUL 后长时间不返回）。
  // 因此标准流统一重定向到日志文件，并用 --no-daemon 保证结束后没有残留进程持有句柄。
  const logFd = fs.openSync(options.logPath, "w");
  try {
    const argsOnPlatform = ["--no-daemon", "--console=plain", ...args];
    if (process.platform === "win32") {
      execFileSync("cmd.exe", ["/c", toWindowsPath(options.gradlew), ...argsOnPlatform], {
        cwd: options.cwd,
        env: options.env,
        stdio: ["ignore", logFd, logFd],
      });
    } else {
      execFileSync(toWindowsPath(options.gradlew), argsOnPlatform, {
        cwd: options.cwd,
        env: options.env,
        stdio: ["ignore", logFd, logFd],
      });
    }
  } finally {
    fs.closeSync(logFd);
    const text = fs.readFileSync(options.logPath, "utf8");
    if (text.trim()) {
      process.stderr.write(text.endsWith("\n") ? text : `${text}\n`);
    }
  }
}

function cleanupExportedContracts(directory) {
  if (!fs.existsSync(directory)) return;
  if (process.platform === "win32") {
    execFileSync("cmd.exe", ["/c", "rmdir", "/s", "/q", toWindowsPath(directory)], {
      cwd: repoRoot,
      stdio: "pipe",
    });
    return;
  }
  fs.rmSync(directory, { recursive: true, force: true });
}

function loadContractBindings(contractsPath) {
  const root = JSON.parse(fs.readFileSync(contractsPath, "utf8"));
  if (root?.schemaVersion !== 1 || !Array.isArray(root.contracts)) {
    throw new Error("invalid hook catalog contracts");
  }
  const result = new Map();
  for (const contract of root.contracts) {
    if (!Array.isArray(contract.plans)) {
      throw new Error("invalid hook catalog contract plans");
    }
    for (const plan of contract.plans) {
      const binding = `${plan.planId}|${plan.runtimeContractId}`;
      if (!plan.scriptId || !plan.planId || !plan.runtimeContractId) {
        throw new Error("invalid hook catalog runtime binding");
      }
      if (!result.has(plan.scriptId)) result.set(plan.scriptId, new Set());
      result.get(plan.scriptId).add(binding);
    }
  }
  return result;
}

function validateContractCoverage(hooks, contracts) {
  if (contracts?.schemaVersion !== 1 || !Array.isArray(contracts.contracts)) {
    throw new Error("invalid hook catalog contracts");
  }
  const manifestScripts = new Set(
    hooks.filter((hook) => hook.kind === "cloud_hook").map((hook) => hook.id),
  );
  const contractScripts = new Set();
  for (const contract of contracts.contracts) {
    if (!Array.isArray(contract.plans)) throw new Error("invalid hook catalog contract plans");
    for (const plan of contract.plans) contractScripts.add(plan.scriptId);
  }
  const missing = [...contractScripts].filter((id) => !manifestScripts.has(id)).sort();
  const extra = [...manifestScripts].filter((id) => !contractScripts.has(id)).sort();
  if (missing.length > 0 || extra.length > 0) {
    throw new Error(`manifest/contract scripts differ missing=${missing.join(",")} extra=${extra.join(",")}`);
  }
}

function normalizeHook(hook) {
  return {
    id: hook.id,
    source: normalizeRelativePath(hook.source),
    kind: hook.kind,
    output: normalizeRelativePath(hook.output),
    desktopOutput: hook.desktopOutput
      ? normalizeRelativePath(hook.desktopOutput) : "",
    compileOptions: Array.isArray(hook.compileOptions) ? [...hook.compileOptions] : [],
  };
}

function normalizeRelativePath(value) {
  return String(value).replace(/\\/g, "/");
}

function validateManifest(hooks) {
  const ids = new Set();

  for (const hook of hooks) {
    if (!hook.id || typeof hook.id !== "string") {
      throw new Error("manifest validation failed: id is required");
    }
    if (ids.has(hook.id)) {
      throw new Error(`manifest validation failed: duplicate id ${hook.id}`);
    }
    ids.add(hook.id);

    if (!allowedKinds.has(hook.kind)) {
      throw new Error(`manifest validation failed: unsupported kind ${hook.kind} for ${hook.id}`);
    }
    if (!Array.isArray(hook.compileOptions) || hook.compileOptions.length === 0) {
      throw new Error(`manifest validation failed: compileOptions missing for ${hook.id}`);
    }

    const sourcePath = resolveRepoPath(hook.source);
    if (!fs.existsSync(sourcePath)) {
      throw new Error(`manifest validation failed: missing source ${hook.source} for ${hook.id}`);
    }

    validateOutputPath(hook);
    validateRuntimePlaceholder(hook);
  }
}

function validateOutputPath(hook) {
  if (hook.kind === "cloud_hook" && !hook.output.startsWith(cloudStagingPrefix)) {
    throw new Error(`manifest validation failed: cloud_hook output must be under offline staging for ${hook.id}`);
  }
  if (hook.kind === "cloud_hook" && !hook.output.endsWith(".sl")) {
    throw new Error(`manifest validation failed: cloud_hook output must be encrypted .sl for ${hook.id}`);
  }
  if (hook.kind === "desktop_hook"
      && (!hook.output.startsWith(desktopAssetPrefix) || !hook.output.endsWith(".js"))) {
    throw new Error(`manifest validation failed: desktop_hook output must be a desktop JS asset for ${hook.id}`);
  }
  if ((hook.kind === "docs_hook" || hook.kind === "probe")
      && !hook.output.startsWith("docs/hook/")) {
    throw new Error(`manifest validation failed: docs output must be under docs/hook for ${hook.id}`);
  }
  if ((hook.kind === "docs_hook" || hook.kind === "probe") && !hook.output.endsWith(".js")) {
    throw new Error(`manifest validation failed: development output must remain .js for ${hook.id}`);
  }
  if (hook.desktopOutput
      && (hook.kind !== "cloud_hook"
        || !hook.desktopOutput.startsWith(desktopAssetPrefix)
        || !hook.desktopOutput.endsWith(".js"))) {
    throw new Error(`manifest validation failed: desktop output is invalid for ${hook.id}`);
  }
}

function validateRuntimePlaceholder(hook) {
  const sourceText = fs.readFileSync(resolveRepoPath(hook.source), "utf8");
  const matches = sourceText.match(/\bHOOK_VERSION\s*=\s*["']__LINGFANS_RUNTIME_VERSION__["']/g) ?? [];
  if (managedRuntimeKinds.has(hook.kind) && matches.length !== 1) {
    throw new Error(`manifest validation failed: managed hook ${hook.id} must declare exactly one runtime placeholder`);
  }
}

function resolveRepoPath(relativePath) {
  return path.join(repoRoot, relativePath);
}

function toWindowsPath(linuxPath) {
  if (process.platform === "win32") {
    return path.win32.normalize(linuxPath);
  }
  // Windows 侧构建使用 WSL 时仍走 wslpath；macOS / 原生 Linux 直接使用原路径。
  const isWsl = process.platform === "linux" && fs.existsSync("/proc/version")
    && fs.readFileSync("/proc/version", "utf8").includes("Microsoft");
  if (!isWsl) return linuxPath;
  return execFileSync("wslpath", ["-w", linuxPath], {
    encoding: "utf8",
  }).trim();
}

// Windows 11 直接使用 Windows Python（python.exe）；WSL 侧使用 python3。
function pythonCommand() {
  return process.platform === "win32" ? "python" : "python3";
}

function selectHooks(hooks, options) {
  let selected = hooks;
  if (options.ids.length > 0) {
    const idSet = new Set(options.ids);
    selected = selected.filter((hook) => idSet.has(hook.id));
  }
  if (options.kinds.length > 0) {
    const kindSet = new Set(options.kinds);
    selected = selected.filter((hook) => kindSet.has(hook.kind));
  }
  return selected;
}

async function buildHook(hook, localAssetPath = "") {
  const sourcePath = resolveRepoPath(hook.source);
  const outputPath = localAssetPath
    ? resolveRepoPath(localAssetPath)
    : resolveRepoPath(hook.output);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });

  let temporaryFile = null;
  let compiledOutputPath = outputPath;
  let builtRuntimeVersion = "";
  if (hook.kind === "cloud_hook" && !localAssetPath) {
    const tmpRoot = path.join(repoRoot, "tmp");
    fs.mkdirSync(tmpRoot, { recursive: true });
    temporaryFile = path.join(tmpRoot, `hook-build-${process.pid}-${crypto.randomUUID()}.js`);
    compiledOutputPath = temporaryFile;
  }

  const compileArgs = [
    toWindowsPath(sourcePath),
    "-o",
    toWindowsPath(compiledOutputPath),
    ...hook.compileOptions
  ];

  try {
    if (process.platform === "win32") {
      const compileCommand = [toWindowsPath(fridaCompilePath), ...compileArgs].join(" ");
      await spawnProcessWithRetries("cmd.exe", ["/c", compileCommand], {
        cwd: repoRoot,
        attempts: 3,
        label: hook.id,
      });
    } else {
      await spawnProcessWithRetries(toWindowsPath(fridaCompilePath), compileArgs, {
        cwd: repoRoot,
        attempts: 3,
        label: hook.id,
      });
    }

    const compiledText = fs.readFileSync(compiledOutputPath, "utf8");
    const compiledCanonical = normalizeCompiledJavascript(
      stripManagedBanner(stripCompileLogHeader(compiledText)),
    );
    if (managedRuntimeKinds.has(hook.kind) && !compiledCanonical.includes(runtimePlaceholder)) {
      throw new Error(`compiled output is missing runtime placeholder for ${hook.id}`);
    }
    const output = buildOutputText(hook, compiledCanonical, resourceOwnerForHook(hook));
    builtRuntimeVersion = output.runtimeVersion;
    const outputText = output.text;
    fs.writeFileSync(compiledOutputPath, outputText, "utf8");
    verifyPlaintext(hook, outputText);
    const appOutput = localAssetPath ? "" : managedAppOutputForHook(hook);
    if (appOutput) {
      const desktopOutputPath = resolveRepoPath(appOutput);
      const desktopOutput = homeIconHookIds.has(hook.id)
        ? buildOutputText(hook, compiledCanonical, "app")
        : output;
      if (desktopOutput.runtimeVersion !== output.runtimeVersion) {
        throw new Error(`desktop/cloud runtime mismatch for ${hook.id}`);
      }
      fs.mkdirSync(path.dirname(desktopOutputPath), { recursive: true });
      fs.writeFileSync(desktopOutputPath, desktopOutput.text, "utf8");
      verifyPlaintext(hook, desktopOutput.text);
    }
    if (hook.kind === "cloud_hook" && !localAssetPath) {
      execFileSync(pythonCommand(), [sl1CipherPath, "encrypt", "--input", compiledOutputPath,
        "--output", outputPath], { cwd: repoRoot, stdio: "pipe" });
    }
  } finally {
    if (temporaryFile !== null && fs.existsSync(temporaryFile)) {
      if (process.platform === "win32") {
        execFileSync("cmd.exe", ["/c", "del", "/q", toWindowsPath(temporaryFile)],
          { cwd: repoRoot, stdio: "pipe" });
      } else {
        fs.unlinkSync(temporaryFile);
      }
    }
  }

  if (!localAssetPath) verifySingleOutput(hook);
  process.stdout.write(`built ${hook.id} ${builtRuntimeVersion}\n`);
  return builtRuntimeVersion;
}

async function buildLocalBundle(manifest, contracts, options = { ids: [] }) {
  const assetsPrefix = "superlingfans/app/src/main/assets/frida/";
  const assetsRoot = resolveRepoPath(assetsPrefix);
  fs.mkdirSync(assetsRoot, { recursive: true });
  const selected = manifest.filter((hook) => hook.kind === "cloud_hook");
  const selectedIds = new Set((options.ids.length > 0
    ? selectHooks(selected, options) : selected).map((hook) => hook.id));
  if (selectedIds.size === 0) throw new Error("no cloud hooks selected for local bundle");
  const existingScripts = options.ids.length > 0 ? readExistingLocalScripts() : new Map();
  const scripts = [];
  for (const hook of selected) {
    if (!selectedIds.has(hook.id)) {
      const existing = existingScripts.get(hook.id);
      if (!existing) throw new Error(`incremental bundle requires existing local script ${hook.id}`);
      scripts.push(normalizeExistingLocalScript(existing));
      continue;
    }
    const assetPath = `${assetsPrefix}${hook.id}.js`;
    const sourceRuntimeVersion = await buildHook(hook, assetPath);
    const runtimeVersion = `opensource-${sourceRuntimeVersion}`;
    const assetFile = resolveRepoPath(assetPath);
    const sourceText = fs.readFileSync(assetFile, "utf8");
    const marker = `LINGFANS_RUNTIME_VERSION: ${sourceRuntimeVersion}`;
    if (!sourceText.includes(marker)) {
      throw new Error(`compiled output is missing runtime marker for ${hook.id}`);
    }
    fs.writeFileSync(assetFile, sourceText.replaceAll(sourceRuntimeVersion, runtimeVersion),
      "utf8");
    const bytes = fs.readFileSync(assetFile);
    scripts.push({
      scriptId: hook.id,
      assetPath: `frida/${hook.id}.js`,
      runtimeVersion,
      bytes: bytes.length,
      sha256: crypto.createHash("sha256").update(bytes).digest("hex"),
      planBindings: [...(contractBindings.get(hook.id) ?? [])].sort(),
    });
  }
  verifyLocalBundleAssets(scripts);
  const byId = new Map(scripts.map((script) => [script.scriptId, script]));
  const localContracts = contracts.contracts.map((contract) => ({
    ...contract,
    plans: contract.plans.map((plan) => ({ ...plan, script: byId.get(plan.scriptId) })),
  }));
  const buildId = `local-${sha256(JSON.stringify({ scripts, localContracts })).slice(0, 16)}`;
  const payload = {
    schemaVersion: 1,
    releaseSequence: 1,
    buildId,
    contracts: localContracts,
    scripts,
  };
  fs.writeFileSync(path.join(assetsRoot, "local_hooks.json"),
    `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  const expected = new Set(scripts.map((script) => `${script.scriptId}.js`));
  for (const entry of fs.readdirSync(assetsRoot, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".js") && !expected.has(entry.name)) {
      fs.unlinkSync(path.join(assetsRoot, entry.name));
    }
  }
  process.stdout.write(`bundled ${scripts.length} local hooks ${buildId}`
    + (options.ids.length > 0 ? ` incremental=${options.ids.join(",")}` : "")
    + `\n`);
}

function readExistingLocalScripts() {
  if (!fs.existsSync(localManifestPath)) {
    throw new Error("incremental bundle requires an existing local_hooks.json");
  }
  const manifest = JSON.parse(fs.readFileSync(localManifestPath, "utf8"));
  if (manifest?.schemaVersion !== 1 || !Array.isArray(manifest.scripts)) {
    throw new Error("invalid existing local_hooks.json");
  }
  return new Map(manifest.scripts.map((script) => [script.scriptId, script]));
}

function normalizeExistingLocalScript(script) {
  const assetFile = resolveRepoPath(`superlingfans/app/src/main/assets/${script.assetPath}`);
  const sourceText = fs.readFileSync(assetFile, "utf8");
  const unprefixed = script.runtimeVersion.startsWith("opensource-")
    ? script.runtimeVersion.slice("opensource-".length) : script.runtimeVersion;
  const escaped = unprefixed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`(?<!opensource-)${escaped}`, "g");
  // 增量模式也必须把磁盘上的脚本归一成 LF，并重新计算字节数与哈希：
  // 工作区里的脚本被 Windows autocrlf 转成 CRLF 后，旧索引的 bytes/sha256 就对不上，
  // 打包后运行期 LocalHookArtifactStore 的逐字节校验会直接失败（v1.0.3 事故）。
  const text = normalizeCompiledJavascript(sourceText.replace(pattern, script.runtimeVersion));
  if (text !== sourceText) fs.writeFileSync(assetFile, text, "utf8");
  const bytes = fs.readFileSync(assetFile);
  return {
    ...script,
    bytes: bytes.length,
    sha256: crypto.createHash("sha256").update(bytes).digest("hex"),
  };
}

function verifyLocalBundleAssets(scripts) {
  const problems = [];
  for (const script of scripts) {
    const file = resolveRepoPath(`superlingfans/app/src/main/assets/${script.assetPath}`);
    const bytes = fs.readFileSync(file);
    const sha = crypto.createHash("sha256").update(bytes).digest("hex");
    if (bytes.length !== script.bytes || sha !== script.sha256) {
      problems.push(`${script.assetPath}: 索引 ${script.bytes}/${script.sha256}，`
        + `实际 ${bytes.length}/${sha}`);
      continue;
    }
    if (bytes.includes(13)) {
      problems.push(`${script.assetPath}: 含 CR 行尾，必须是 LF（见 .gitattributes）`);
    }
  }
  if (problems.length > 0) {
    throw new Error("本地脚本与索引不一致，打包后注入一定失败:\n" + problems.join("\n"));
  }
}

function resourceOwnerForHook(hook) {
  return hook.kind === "cloud_hook" ? "superlingfans" : "app";
}

function managedAppOutputForHook(hook) {
  return hook.desktopOutput || homeAppOutputsByHookId.get(hook.id) || "";
}

function buildOutputText(hook, compiledCanonical, resourceOwner) {
  const canonical = injectHomeIconResources(hook, compiledCanonical, resourceOwner);
  const runtimeVersion = `${hook.id}@${sha256(canonical).slice(0, 16)}`;
  return {
    runtimeVersion,
    text: canonical.replaceAll(runtimePlaceholder, runtimeVersion)
      + buildManagedBanner(hook, runtimeVersion),
  };
}

function injectHomeIconResources(hook, canonical, resourceOwner) {
  if (!homeIconHookIds.has(hook.id)) {
    return canonical;
  }
  const resources = homeIconResources[resourceOwner];
  if (!resources) {
    throw new Error(`home icon resource owner is invalid for ${hook.id}: ${resourceOwner}`);
  }
  for (const placeholder of [homeIconDayPlaceholder, homeIconNightPlaceholder]) {
    if (canonical.split(placeholder).length !== 2) {
      throw new Error(`compiled home hook must contain one ${placeholder}: ${hook.id}`);
    }
  }
  const dayBase64 = fs.readFileSync(resolveRepoPath(resources.day)).toString("base64");
  const nightBase64 = fs.readFileSync(resolveRepoPath(resources.night)).toString("base64");
  return canonical
    .replace(homeIconDayPlaceholder, dayBase64)
    .replace(homeIconNightPlaceholder, nightBase64);
}

function stripManagedBanner(text) {
  return text.replace(managedOutputBannerPattern, "");
}

function stripCompileLogHeader(text) {
  return text.replace(compileLogHeaderPattern, "");
}

function normalizeCompiledJavascript(text) {
  return text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").trimEnd() + "\n";
}

function sha256(value) {
  return crypto.createHash("sha256").update(value, "utf8").digest("hex");
}

function buildManagedBanner(hook, runtimeVersion) {
  const bindings = [...(contractBindings.get(hook.id) ?? [])].sort();
  const bindingMarkers = bindings
    .map((binding) => `/* LINGFANS_PLAN_BINDING: ${binding} */`)
    .join("\n");
  return `/* LINGFANS_SCRIPT_ID: ${hook.id} */\n`
    + `/* LINGFANS_RUNTIME_VERSION: ${runtimeVersion} */\n`
    + (bindingMarkers ? `${bindingMarkers}\n` : "");
}

function runtimeVersionFromOutput(outputText) {
  const match = outputText.match(/LINGFANS_RUNTIME_VERSION: ([^\s*]+)/);
  return match ? match[1] : "";
}

function spawnProcess(command, args, options) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: options.cwd,
      stdio: "inherit"
    });
    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new Error(`command failed: ${command} ${args.join(" ")} (exit ${code})`));
    });
  });
}

async function spawnProcessWithRetries(command, args, options) {
  let lastError = null;
  for (let attempt = 1; attempt <= options.attempts; attempt += 1) {
    try {
      await spawnProcess(command, args, options);
      return;
    } catch (error) {
      lastError = error;
      if (attempt < options.attempts) {
        console.error(`compile retry ${attempt}/${options.attempts - 1}: ${options.label}`);
      }
    }
  }
  throw lastError;
}

function verifyBuiltOutputs(hooks, options) {
  const selected = selectHooks(hooks, options);
  const verifyTargets = selected.length > 0 ? selected : hooks;
  for (const hook of verifyTargets) {
    verifySingleOutput(hook);
  }
}

function verifyCloudStagingPurity(hooks) {
  if (!hooks.some((hook) => hook.kind === "cloud_hook")) {
    return;
  }
  const stagingRoot = resolveRepoPath(cloudStagingPrefix);
  if (!fs.existsSync(stagingRoot)) {
    throw new Error("verify failed: cloud staging directory is missing");
  }
  const unexpected = fs.readdirSync(stagingRoot, { withFileTypes: true })
    .filter((entry) => !entry.isFile() || path.extname(entry.name) !== ".sl")
    .map((entry) => entry.name)
    .sort();
  if (unexpected.length > 0) {
    throw new Error(`verify failed: cloud staging contains non-SL1 entries: ${unexpected.join(",")}`);
  }
}

function verifySingleOutput(hook) {
  const outputPath = resolveRepoPath(hook.output);
  if (!fs.existsSync(outputPath)) {
    throw new Error(`verify failed: missing output ${hook.output}`);
  }
  if (hook.kind === "cloud_hook") {
    const args = [sl1CipherPath, "verify", "--input", outputPath,
      "--hook-id", hook.id];
    if (homeIconHookIds.has(hook.id)) {
      args.push("--forbid", homeIconDayPlaceholder,
        "--forbid", homeIconNightPlaceholder,
        "--forbid", "HOME_GLYPH",
        "--forbid", "⌂");
    }
    for (const binding of [...(contractBindings.get(hook.id) ?? [])].sort()) {
      args.push("--binding", binding);
    }
    const sl1RuntimeVersion = execFileSync(pythonCommand(), args, {
      cwd: repoRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    }).trim();
    const appOutput = managedAppOutputForHook(hook);
    if (appOutput) {
      const desktopOutputPath = resolveRepoPath(appOutput);
      if (!fs.existsSync(desktopOutputPath)) {
        throw new Error(`verify failed: missing desktop output ${appOutput}`);
      }
      const desktopRuntimeVersion = verifyPlaintext(
        hook, fs.readFileSync(desktopOutputPath, "utf8"));
      if (desktopRuntimeVersion !== sl1RuntimeVersion) {
        throw new Error(`verify failed: desktop/SL1 runtime mismatch for ${hook.id}`);
      }
    }
    return;
  }
  const outputText = fs.readFileSync(outputPath, "utf8");
  verifyPlaintext(hook, outputText);
}

function verifyPlaintext(hook, outputText) {
  if (compileLogHeaderPattern.test(outputText)) {
    throw new Error(`verify failed: compile log header found in ${hook.output}`);
  }
  if (!outputText.includes(`LINGFANS_SCRIPT_ID: ${hook.id}`)) {
    throw new Error(`verify failed: output script id mismatch for ${hook.id}`);
  }
  if (homeIconHookIds.has(hook.id)) {
    for (const forbidden of [homeIconDayPlaceholder, homeIconNightPlaceholder,
      "HOME_GLYPH", "⌂"]) {
      if (outputText.includes(forbidden)) {
        throw new Error(`verify failed: forbidden home icon token found for ${hook.id}`);
      }
    }
  }
  const runtimeVersion = runtimeVersionFromOutput(outputText);
  if (!runtimeVersionPattern.test(runtimeVersion)
      || !runtimeVersion.startsWith(`${hook.id}@`)) {
    throw new Error(`verify failed: runtime version is invalid for ${hook.id}`);
  }
  const canonical = normalizeCompiledJavascript(
    stripManagedBanner(outputText).includes(runtimeVersion)
      ? stripManagedBanner(outputText).replaceAll(runtimeVersion, runtimePlaceholder)
      : stripManagedBanner(outputText),
  );
  const expected = `${hook.id}@${sha256(canonical).slice(0, 16)}`;
  if (runtimeVersion !== expected || outputText.includes(runtimePlaceholder)) {
    throw new Error(`verify failed: runtime identity mismatch for ${hook.id}`);
  }
  for (const binding of contractBindings.get(hook.id) ?? []) {
    if (!outputText.includes(`LINGFANS_PLAN_BINDING: ${binding}`)) {
      throw new Error(`verify failed: runtime binding missing for ${hook.id}: ${binding}`);
    }
  }
  return runtimeVersion;
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});

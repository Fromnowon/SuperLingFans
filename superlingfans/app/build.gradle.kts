import java.util.Properties
import java.io.File
import java.security.MessageDigest

plugins {
    id("com.android.application")
}

val versionProperties = Properties()
val versionPropertiesFile = rootProject.file("version.properties")
if (!versionPropertiesFile.isFile) {
    throw GradleException("SuperLingFans version registry is missing")
}
versionPropertiesFile.inputStream().use(versionProperties::load)
val superLingFansVersionName = versionProperties.getProperty("versionName", "").trim()
val superLingFansVersionCode = versionProperties.getProperty("versionCode", "")
    .trim().toIntOrNull()
if (!superLingFansVersionName.matches(Regex("^[0-9]+\\.[0-9]+\\.[0-9]+(?:\\([0-9A-Za-z.-]+\\))?$"))
    || superLingFansVersionCode == null || superLingFansVersionCode <= 0) {
    throw GradleException("SuperLingFans version registry is invalid")
}

val signingProperties = Properties()
val signingPropertiesFile = rootProject.file("signing.properties")
if (signingPropertiesFile.isFile) {
    signingPropertiesFile.inputStream().use(signingProperties::load)
}
fun signingProperty(name: String): String? =
    providers.environmentVariable(name).orNull ?: signingProperties.getProperty(name)
val releaseStoreFile = signingProperty("SUPERLINGFANS_KEYSTORE")
val releaseStorePassword = signingProperty("SUPERLINGFANS_KEYSTORE_PASSWORD")
val releaseKeyAlias = signingProperty("SUPERLINGFANS_KEY_ALIAS")
val releaseKeyPassword = signingProperty("SUPERLINGFANS_KEY_PASSWORD")
val releaseSigningAvailable = listOf(releaseStoreFile, releaseStorePassword,
    releaseKeyAlias, releaseKeyPassword).all { !it.isNullOrBlank() }

android {
    namespace = "com.zzh.superlingfans"
    compileSdk {
        version = release(37) { minorApiLevel = 0 }
    }
    testBuildType = providers.gradleProperty("superLingFansTestBuildType")
        .orElse("debug").get()

    signingConfigs {
        if (releaseSigningAvailable) {
            create("releaseSigning") {
                storeFile = file(releaseStoreFile!!)
                storePassword = releaseStorePassword
                keyAlias = releaseKeyAlias
                keyPassword = releaseKeyPassword
            }
        }
    }

    defaultConfig {
        applicationId = "com.zzh.superlingfans"
        minSdk = 28
        targetSdk = 35
        versionCode = superLingFansVersionCode
        versionName = superLingFansVersionName

        ndk {
            abiFilters += listOf("arm64-v8a")
        }
        resConfigs("zh-rCN", "en")
    }

    buildTypes {
        debug {
            if (releaseSigningAvailable) signingConfig = signingConfigs.getByName("releaseSigning")
        }
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            if (releaseSigningAvailable) signingConfig = signingConfigs.getByName("releaseSigning")
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
        create("public") {
            initWith(getByName("release"))
            matchingFallbacks += listOf("release")
        }
        create("internal") {
            initWith(getByName("release"))
            matchingFallbacks += listOf("release")
        }
    }

    buildFeatures {
        buildConfig = true
    }

    testOptions {
        unitTests.isReturnDefaultValues = true
    }

    packaging {
        jniLibs {
            useLegacyPackaging = true
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_11
        targetCompatibility = JavaVersion.VERSION_11
    }

}

dependencies {
    implementation("androidx.annotation:annotation:1.9.1")
    implementation("androidx.core:core:1.13.1")
    implementation("com.github.MuntashirAkon:libadb-android:3.0.0")
    implementation("com.github.MuntashirAkon:sun-security-android:1.1")
    testImplementation("junit:junit:4.13.2")
    // Android's local-test org.json stubs throw on every method; use the JVM implementation in tests.
    testImplementation("org.json:json:20240303")
}

val verifyLocalHookAssets by tasks.registering {
    val manifestFile = layout.projectDirectory.file("src/main/assets/frida/local_hooks.json")
    val assetsRoot = layout.projectDirectory.dir("src/main/assets/frida")
    val scripts = fileTree("src/main/assets/frida") { include("*.js") }
    inputs.files(manifestFile, scripts)
    doLast {
        val forbidden = fileTree("src/main/assets") {
            include("**/*.sl")
        }.files
        if (forbidden.isNotEmpty()) {
            throw GradleException("开源版禁止打包 SL1 密文: ${forbidden.joinToString { it.name }}")
        }
        if (!manifestFile.asFile.isFile) {
            throw GradleException("缺少本地插件索引；运行 node tools/frida-agent/scripts/build-hooks.mjs bundle")
        }
        // 索引里的 bytes/sha256 是运行期唯一信任来源（LocalHookArtifactStore 逐字节校验），
        // 构建期必须先确认打包进 APK 的脚本与索引一致，否则打出来的包所有注入功能都装不上。
        val root = assetsRoot.asFile
        val payload = groovy.json.JsonSlurper()
            .parseText(manifestFile.asFile.readText(Charsets.UTF_8)) as Map<*, *>
        val problems = mutableListOf<String>()
        for (contract in payload["contracts"] as List<*>) {
            for (plan in (contract as Map<*, *>)["plans"] as List<*>) {
                val script = (plan as Map<*, *>)["script"] as Map<*, *>
                val name = (script["assetPath"] as String).substringAfterLast('/')
                val file = File(root, name)
                if (!file.isFile) {
                    problems += "$name: 索引里有记录但 assets 里没有这个文件"
                    continue
                }
                val bytes = file.readBytes()
                val sha = MessageDigest.getInstance("SHA-256")
                    .digest(bytes).joinToString("") { "%02x".format(it) }
                val expectedBytes = (script["bytes"] as Number).toLong()
                val expectedSha = script["sha256"] as String
                if (bytes.size.toLong() != expectedBytes || sha != expectedSha) {
                    val hasCrlf = bytes.any { it == '\r'.code.toByte() }
                    problems += "$name: 索引期望 $expectedBytes 字节/$expectedSha，实际 " +
                        "${bytes.size} 字节/$sha" +
                        if (hasCrlf) "（含 CRLF 行尾，见 .gitattributes）" else ""
                }
            }
        }
        if (problems.isNotEmpty()) {
            throw GradleException(
                "本地注入脚本与 local_hooks.json 不一致，请重新运行 " +
                    "node tools/frida-agent/scripts/build-hooks.mjs bundle：\n" +
                    problems.joinToString("\n"))
        }
    }
}

tasks.matching { it.name == "preBuild" }.configureEach {
    dependsOn(verifyLocalHookAssets)
}

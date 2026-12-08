import Java from "frida-java-bridge";

const TAG = "[LINGFANS_SYSTEMUI_3P_MUSIC_F410S]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const HOOK_PROFILE = "F410S";
const PROP_STATE = "debug.lf.systemui_3p_music_state";
const PROP_PID = "debug.lf.systemui_3p_music_pid";
const PROP_VERSION = "debug.lf.systemui_3p_music_version";
const PROP_PROFILE = "debug.lf.systemui_3p_music_profile";
const INSTALLED_STATE = "installed";
const STARTUP_ID = `${Process.id}_${Date.now()}`;
const OEM_PACKAGES = [
  "com.sgmw.lingos.music",
  "com.sgmw.local.media",
  "com.android.car.media.localmediaplayer",
  "com.android.server.telecom",
  "com.android.systemui",
  "com.android.systemui.plugin",
];

function isOemPackage(pkg: string): boolean {
  for (let index = 0; index < OEM_PACKAGES.length; index += 1) {
    if (OEM_PACKAGES[index] === pkg) return true;
  }
  return false;
}

let context: any = null;
let mediaSessionManager: any = null;
let activeController: any = null;
let activeControllerCallback: any = null;
let activeSessionsListener: any = null;
let activeControllerKey = "";
let activePackage = "";
let activeState = -1;
let lastRenderedKey = "";
let lastLogTime = 0;
let lastSessionLogTime = 0;
let hookInstalled = false;
let dispatchTouchHookInstalled = false;
let viewCache: Record<string, any> = {};
let viewTreeMode = "";
let launchClickListener: any = null;
let previousClickListener: any = null;
let playPauseClickListener: any = null;
let nextClickListener: any = null;
let previousTouchListener: any = null;
let playPauseTouchListener: any = null;
let nextTouchListener: any = null;
let customProgressView: any = null;
let customProgressParentKey = "";
let progressHookInstalled = false;
let marqueeHookInstalled = false;
let marqueeDrawHookInstalled = false;
let progressTickerInstalled = false;
let islandCardControlsHookInstalled = false;
let internalTextUpdate = false;
let lastOneLineTitle = "";
let lastPosition = 0;
let lastDuration = 0;
let lastTitleApplyKey = "";
let lastWordApplyKey = "";
let lastCoverApplyKey = "";
let lastLogoApplyKey = "";
let lastPlayStateApplyKey = "";
let listenersApplyKey = "";
let lastControlDispatchAction = "";
let lastControlDispatchTime = 0;
let refreshTimerPending = false;
let marqueeTitleText = "";
let marqueeTitleWidth = -1;
let marqueeTitleTextWidth = 0;
let marqueeTitleWider = false;
type LyricLine = { timeMs: number; text: string };
let lyricTrackKey = "";
let lyricLines: LyricLine[] = [];
let lyricFetchKey = "";
let lyricFetchStartedAt = 0;
let lyricFetchFailedAt = 0;
let lastLyricText = "";
const lyricCache: Record<string, LyricLine[]> = {};
const lyricCacheKeys: string[] = [];

function log(message: string): void {
  console.log(`${TAG} ${message}`);
}

function markInstalled(): void {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    SystemProperties.set(PROP_STATE, INSTALLED_STATE);
    SystemProperties.set(PROP_PID, String(Process.id));
    SystemProperties.set(PROP_VERSION, HOOK_VERSION);
    SystemProperties.set(PROP_PROFILE, HOOK_PROFILE);
  } catch (error) {
    log(`mark_installed_failed error=${error}`);
  }
}

function isSameProcessVersionInstalled(SystemProperties: any): boolean {
  try {
    return SystemProperties.get(PROP_STATE, "") === INSTALLED_STATE
      && SystemProperties.get(PROP_PID, "") === String(Process.id)
      && SystemProperties.get(PROP_VERSION, "") === HOOK_VERSION
      && SystemProperties.get(PROP_PROFILE, "") === HOOK_PROFILE;
  } catch {
    return false;
  }
}

function safeString(value: unknown): string {
  if (value === null || value === undefined) return "";
  try { return String(value); } catch (error) { return `string_error:${error}`; }
}

function nowMs(): number {
  try { return Date.now(); } catch { return 0; }
}

function resourceName(view: any): string {
  try {
    const id = Number(view.getId());
    return id > 0 ? safeString(view.getResources().getResourceName(id)) : "";
  } catch {
    return "";
  }
}

function putViewByResourceName(view: any, name: string): void {
  if (name.endsWith("/iv_cover")) viewCache.cover = view;
  else if (name.endsWith("/iv_logo")) viewCache.logo = view;
  else if (name.endsWith("/tv_title")) viewCache.title = view;
  else if (name.endsWith("/tv_word")) viewCache.word = view;
  else if (name.endsWith("/sb_progress")) viewCache.progress = view;
  else if (name.endsWith("/btn_play_or_pause")) viewCache.play = view;
  else if (name.endsWith("/btn_previous")) viewCache.previous = view;
  else if (name.endsWith("/btn_next")) viewCache.next = view;
  else if (name.endsWith("/rl_play_or_pause")) viewCache.playWrap = view;
  else if (name.endsWith("/rl_previous")) viewCache.previousWrap = view;
  else if (name.endsWith("/rl_next")) viewCache.nextWrap = view;
  else if (name.endsWith("/media_main_view")) viewCache.mediaMain = view;
  else if (name.endsWith("/cl_home")) viewCache.home = view;
  else if (name.endsWith("/media_icon_cover")) viewCache.cover = view;
  else if (name.endsWith("/media_icon")) viewCache.logo = view;
  else if (name.endsWith("/media_icon_bg")) viewCache.progress = view;
  else if (name.endsWith("/media_song_name")) viewCache.title = view;
  else if (name.endsWith("/media_singer_name")) viewCache.artist = view;
  else if (name.endsWith("/media_previous_song")) viewCache.previous = view;
  else if (name.endsWith("/media_pause_song")) viewCache.play = view;
  else if (name.endsWith("/media_next_song")) viewCache.next = view;
  else if (name.endsWith("/media_error_text")) viewCache.errorText = view;
  else if (name.endsWith("/media_fun")) viewCache.mediaFun = view;
  else if (name.endsWith("/rr_media_status")) viewCache.mediaMain = view;
}

function scanViews(): boolean {
  try {
    const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
    const ViewGroup = Java.use("android.view.ViewGroup");
    const global = WindowManagerGlobal.getInstance();
    const names = global.getViewRootNames();
    const fresh: Record<string, any> = {};
    const oldCache = viewCache;
    viewCache = fresh;
    let legacyMediaRoot: any = null;
    let dockBarMediaRoot: any = null;

    function visit(view: any): void {
      const name = resourceName(view);
      if (name.endsWith("/fl_media")) {
        legacyMediaRoot = view;
        return;
      }
      if (name.endsWith("/rr_media_status")) {
        dockBarMediaRoot = view;
        return;
      }
      try {
        const group = Java.cast(view, ViewGroup);
        const childCount = Number(group.getChildCount());
        for (let i = 0; i < childCount; i += 1) visit(group.getChildAt(i));
      } catch {
        // not a ViewGroup
      }
    }

    for (let i = 0; i < Number(names.length); i += 1) {
      try { visit(global.getRootView(names[i])); } catch { /* ignore detached root */ }
    }

    const mediaRoot = legacyMediaRoot || dockBarMediaRoot;
    viewTreeMode = legacyMediaRoot ? "legacy_plugin" : (dockBarMediaRoot ? "a13_dockbar" : "");
    if (mediaRoot) {
      function collect(view: any): void {
        const name = resourceName(view);
        if (name.length > 0) putViewByResourceName(view, name);
        try {
          const className = safeString(view.getClass().getName());
          if (className === "com.pateo.media.widget.SimpleMediaWidget"
            || className === "com.pateo.media.widget.SimpleMediaBJWidget") {
            viewCache.nativeWidget = view;
          }
        } catch { /* ignore class lookup failures */ }
        try {
          const group = Java.cast(view, ViewGroup);
          const childCount = Number(group.getChildCount());
          for (let i = 0; i < childCount; i += 1) collect(group.getChildAt(i));
        } catch {
          // not a ViewGroup
        }
      }
      collect(mediaRoot);
    }

    if (!viewCache.cover && oldCache.cover) {
      viewCache = oldCache;
      viewTreeMode = safeString(oldCache.viewTreeMode);
    }
    if (!viewTreeMode && viewCache.viewTreeMode) viewTreeMode = viewCache.viewTreeMode;
    if (viewTreeMode) viewCache.viewTreeMode = viewTreeMode;
    return !!(viewCache.cover && viewCache.logo && viewCache.title && viewCache.play);
  } catch (error) {
    log(`scan_views_failed error=${error}`);
    return false;
  }
}

function controllerState(controller: any): number {
  try {
    const state = controller.getPlaybackState();
    return state ? Number(state.getState()) : -1;
  } catch { return -1; }
}

function controllerPosition(controller: any): number {
  try {
    const state = controller.getPlaybackState();
    if (!state) return 0;
    const position = Number(state.getPosition());
    return Math.max(0, position);
  } catch { return 0; }
}

function controllerIdentityKey(controller: any): string {
  try {
    const pkg = safeString(controller.getPackageName());
    const token = controller.getSessionToken();
    return `${pkg}|${token ? safeString(token.hashCode()) : "no_token"}`;
  } catch {
    try { return `${safeString(controller.getPackageName())}|unknown_token`; } catch { return "unknown_controller"; }
  }
}

function controllerProgressSnapshot(controller: any): { position: number; duration: number; state: number } {
  let duration = lastDuration;
  let stateValue = -1;
  let position = 0;
  try {
    const state = controller.getPlaybackState();
    if (state) {
      stateValue = Number(state.getState());
      position = Math.max(0, Number(state.getPosition()));
      try {
        const speed = Number(state.getPlaybackSpeed());
        const updateTime = Number(state.getLastPositionUpdateTime());
        if (stateValue === 3 && speed > 0 && updateTime > 0) {
          const SystemClock = Java.use("android.os.SystemClock");
          position += Math.max(0, Number(SystemClock.elapsedRealtime()) - updateTime) * speed;
        }
      } catch { /* Android API/state may omit speed timing */ }
    }
  } catch { /* keep defaults */ }
  try {
    const metadata = controller.getMetadata();
    const metadataDuration = metadataLong(metadata, "android.media.metadata.DURATION");
    if (metadataDuration > 0) duration = metadataDuration;
  } catch { /* keep last duration */ }
  position = Math.min(Math.max(0, Math.floor(position)), Math.max(0, duration || 2147483647));
  return { position, duration: Math.max(0, Math.floor(duration || 0)), state: stateValue };
}

function metadataString(metadata: any, key: string): string {
  try { return metadata ? safeString(metadata.getString(key)) : ""; } catch { return ""; }
}

function metadataDescriptionText(metadata: any, field: "title" | "subtitle" | "description"): string {
  try {
    const description = metadata ? metadata.getDescription() : null;
    if (!description) return "";
    if (field === "title") return normalizeOneLineText(safeString(description.getTitle()));
    if (field === "subtitle") return normalizeOneLineText(safeString(description.getSubtitle()));
    return normalizeOneLineText(safeString(description.getDescription()));
  } catch {
    return "";
  }
}

function metadataLong(metadata: any, key: string): number {
  try { return metadata ? Number(metadata.getLong(key)) : 0; } catch { return 0; }
}

function normalizeLyricMatchText(value: string): string {
  return normalizeOneLineText(value).toLowerCase()
    .replace(/[\s\-—_·.,，。!！?？:：;；'"“”‘’()（）\[\]【】]/g, "");
}

function parseLrc(rawLyric: string): LyricLine[] {
  const parsed: LyricLine[] = [];
  const rows = safeString(rawLyric).split(/\r?\n/);
  const timestampPattern = /\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
  for (let rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
    const row = rows[rowIndex];
    const lyricText = normalizeOneLineText(row.replace(timestampPattern, ""));
    if (!lyricText) continue;
    timestampPattern.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = timestampPattern.exec(row)) !== null) {
      const minutes = Number(match[1]);
      const seconds = Number(match[2]);
      const fractionText = match[3] || "0";
      const fractionMs = fractionText.length === 1
        ? Number(fractionText) * 100
        : (fractionText.length === 2 ? Number(fractionText) * 10 : Number(fractionText.slice(0, 3)));
      parsed.push({ timeMs: (minutes * 60 + seconds) * 1000 + fractionMs, text: lyricText });
    }
  }
  parsed.sort((left, right) => left.timeMs - right.timeMs);
  return parsed;
}

function readHttpText(urlText: string): string {
  const URL = Java.use("java.net.URL");
  const HttpURLConnection = Java.use("java.net.HttpURLConnection");
  const InputStreamReader = Java.use("java.io.InputStreamReader");
  const BufferedReader = Java.use("java.io.BufferedReader");
  let connection: any = null;
  let reader: any = null;
  try {
    connection = Java.cast(URL.$new(urlText).openConnection(), HttpURLConnection);
    connection.setConnectTimeout(4000);
    connection.setReadTimeout(5000);
    connection.setRequestMethod("GET");
    connection.setRequestProperty("Referer", "https://music.163.com/");
    connection.setRequestProperty("User-Agent", "Mozilla/5.0");
    const code = Number(connection.getResponseCode());
    if (code < 200 || code >= 300) throw new Error(`http_${code}`);
    reader = BufferedReader.$new(InputStreamReader.$new(connection.getInputStream(), "UTF-8"));
    let body = "";
    let line: any = null;
    while ((line = reader.readLine()) !== null) body += safeString(line);
    return body;
  } finally {
    try { if (reader) reader.close(); } catch { /* ignore */ }
    try { if (connection) connection.disconnect(); } catch { /* ignore */ }
  }
}

function neteaseArtistNames(artists: any): string {
  if (!artists) return "";
  const names: string[] = [];
  for (let index = 0; index < Number(artists.length()); index += 1) {
    const artist = artists.optJSONObject(index);
    const name = artist ? normalizeOneLineText(safeString(artist.optString("name", ""))) : "";
    if (name) names.push(name);
  }
  return names.join(" ");
}

function chooseNeteaseSongId(searchBody: string, title: string, artist: string, duration: number): string {
  const JSONObject = Java.use("org.json.JSONObject");
  const root = JSONObject.$new(searchBody);
  if (Number(root.optInt("code", 0)) !== 200) return "";
  const result = root.optJSONObject("result");
  const songs = result ? result.optJSONArray("songs") : null;
  if (!songs || Number(songs.length()) === 0) return "";
  const expectedTitle = normalizeLyricMatchText(title);
  const expectedArtist = normalizeLyricMatchText(artist);
  let bestId = "";
  let bestScore = -100000;
  const count = Math.min(10, Number(songs.length()));
  for (let index = 0; index < count; index += 1) {
    const song = songs.optJSONObject(index);
    if (!song) continue;
    const candidateTitle = normalizeLyricMatchText(safeString(song.optString("name", "")));
    const candidateArtist = normalizeLyricMatchText(neteaseArtistNames(song.optJSONArray("artists")));
    const candidateDuration = Number(song.optLong("duration", 0));
    let score = index === 0 ? 5 : 0;
    if (candidateTitle && expectedTitle) {
      if (candidateTitle === expectedTitle) score += 120;
      else if (candidateTitle.includes(expectedTitle) || expectedTitle.includes(candidateTitle)) score += 70;
    }
    if (candidateArtist && expectedArtist) {
      if (candidateArtist === expectedArtist) score += 100;
      else if (candidateArtist.includes(expectedArtist) || expectedArtist.includes(candidateArtist)) score += 60;
    }
    if (duration > 0 && candidateDuration > 0) {
      const durationDiff = Math.abs(duration - candidateDuration);
      if (durationDiff <= 2000) score += 90;
      else if (durationDiff <= 8000) score += 45;
      else if (durationDiff <= 20000) score += 15;
      else score -= Math.min(40, Math.floor(durationDiff / 10000));
    }
    if (score > bestScore) {
      bestScore = score;
      bestId = safeString(song.optLong("id", -1));
    }
  }
  return bestId === "-1" ? "" : bestId;
}

function fetchNeteaseLyric(title: string, artist: string, duration: number): { songId: string; lines: LyricLine[] } {
  const URLEncoder = Java.use("java.net.URLEncoder");
  const JSONObject = Java.use("org.json.JSONObject");
  const keyword = normalizeOneLineText(`${title} ${artist}`);
  const encodedKeyword = safeString(URLEncoder.encode(keyword, "UTF-8"));
  const searchUrl = `https://music.163.com/api/search/get?s=${encodedKeyword}&type=1&offset=0&limit=10`;
  const songId = chooseNeteaseSongId(readHttpText(searchUrl), title, artist, duration);
  if (!songId) return { songId: "", lines: [] };
  const lyricUrl = `https://music.163.com/api/song/lyric?os=pc&id=${songId}&lv=-1&tv=-1`;
  const lyricRoot = JSONObject.$new(readHttpText(lyricUrl));
  if (Number(lyricRoot.optInt("code", 0)) !== 200) return { songId, lines: [] };
  const lrc = lyricRoot.optJSONObject("lrc");
  const rawLyric = lrc ? safeString(lrc.optString("lyric", "")) : "";
  return { songId, lines: parseLrc(rawLyric) };
}

function lyricKey(pkg: string, metadata: any, duration: number): string {
  const mediaId = metadataString(metadata, "android.media.metadata.MEDIA_ID");
  const split = metadataTitleAndArtist(metadata, pkg);
  return `${pkg}|${mediaId}|${split.title}|${split.artist}|${duration}`;
}

function cacheLyric(key: string, lines: LyricLine[]): void {
  lyricCache[key] = lines;
  lyricCacheKeys.push(key);
  while (lyricCacheKeys.length > 20) {
    const oldest = lyricCacheKeys.shift();
    if (oldest) delete lyricCache[oldest];
  }
}

function requestLyricIfNeeded(pkg: string, metadata: any, duration: number): void {
  if (isA13DockBarTree()) return;
  const nextKey = lyricKey(pkg, metadata, duration);
  if (nextKey !== lyricTrackKey) {
    lyricTrackKey = nextKey;
    lyricLines = lyricCache[nextKey] || [];
    lyricFetchKey = "";
    lyricFetchStartedAt = 0;
    lyricFetchFailedAt = 0;
    lastLyricText = "";
    lastWordApplyKey = "";
  }
  if (lyricLines.length > 0 || lyricFetchKey === nextKey) return;
  if (lyricFetchFailedAt > 0 && nowMs() - lyricFetchFailedAt < 30000) return;
  const split = metadataTitleAndArtist(metadata, pkg);
  if (!split.title || split.title === pkg) return;
  const embedded = metadataString(metadata, "android.media.metadata.LYRIC");
  const embeddedLines = parseLrc(embedded);
  if (embeddedLines.length > 0) {
    lyricLines = embeddedLines;
    cacheLyric(nextKey, embeddedLines);
    log(`lyric_embedded_loaded pkg=${pkg} lines=${embeddedLines.length}`);
    return;
  }
  lyricFetchKey = nextKey;
  lyricFetchStartedAt = nowMs();
  setTimeout(() => {
    Java.perform(() => {
      try {
        const result = fetchNeteaseLyric(split.title, split.artist, duration);
        if (lyricTrackKey !== nextKey) return;
        lyricFetchKey = "";
        if (result.lines.length === 0) {
          lyricFetchFailedAt = nowMs();
          log(`lyric_fetch_empty pkg=${pkg} title="${split.title}" artist="${split.artist}" songId=${result.songId}`);
          return;
        }
        lyricLines = result.lines;
        cacheLyric(nextKey, result.lines);
        log(`lyric_fetch_success pkg=${pkg} songId=${result.songId} lines=${result.lines.length} elapsedMs=${nowMs() - lyricFetchStartedAt}`);
        Java.scheduleOnMainThread(() => applyLyricWord(lastPosition));
      } catch (error) {
        if (lyricTrackKey === nextKey) {
          lyricFetchKey = "";
          lyricFetchFailedAt = nowMs();
        }
        log(`lyric_fetch_failed pkg=${pkg} title="${split.title}" artist="${split.artist}" error=${error}`);
      }
    });
  }, 0);
}

function lyricAt(position: number): string {
  if (lyricLines.length === 0) return "";
  let selected = "";
  for (let index = 0; index < lyricLines.length; index += 1) {
    if (lyricLines[index].timeMs > position + 300) break;
    selected = lyricLines[index].text;
  }
  return selected;
}

function applyLyricWord(position: number): void {
  if (isA13DockBarTree() || !viewCache.word) return;
  const lyricText = lyricAt(position);
  const wordKey = `${viewKey(viewCache.word)}|${lyricText || "empty_gone"}`;
  if (wordKey === lastWordApplyKey) return;
  if (lyricText) {
    setTextChar(viewCache.word, lyricText);
    setVisible(viewCache.word, true);
    if (lyricText !== lastLyricText) {
      lastLyricText = lyricText;
      log(`lyric_render position=${Math.floor(position)} text="${lyricText}"`);
    }
  } else {
    setTextChar(viewCache.word, "");
    setVisible(viewCache.word, false);
  }
  lastWordApplyKey = wordKey;
}

function metadataBitmap(metadata: any): any {
  if (!metadata) return null;
  const keys = [
    "android.media.metadata.ALBUM_ART",
    "android.media.metadata.ART",
    "android.media.metadata.DISPLAY_ICON",
  ];
  for (const key of keys) {
    try {
      const bitmap = metadata.getBitmap(key);
      if (bitmap) return bitmap;
    } catch { /* try next */ }
  }
  return null;
}

function iconUri(metadata: any): any {
  try {
    const description = metadata ? metadata.getDescription() : null;
    return description ? description.getIconUri() : null;
  } catch { return null; }
}

function isInterestingState(state: number): boolean {
  return state === 1 || state === 2 || state === 3 || state === 6 || state === 8;
}

function controllerErrorText(controller: any): string {
  try {
    const state = controller.getPlaybackState();
    if (!state) return "";
    return safeString(state.getErrorMessage());
  } catch {
    return "";
  }
}

function hasPlayableMetadata(metadata: any): boolean {
  const title = metadataString(metadata, "android.media.metadata.TITLE")
    || metadataString(metadata, "android.media.metadata.DISPLAY_TITLE")
    || metadataDescriptionText(metadata, "title");
  if (title.length > 0) return true;
  return false;
}

function isSupportedMediaController(controller: any): boolean {
  try {
    const pkg = safeString(controller.getPackageName());
    if (!pkg || isOemPackage(pkg)) return false;
    const state = controllerState(controller);
    if (!isInterestingState(state)) return false;
    if (controllerErrorText(controller).length > 0) return false;
    const metadata = controller.getMetadata();
    return hasPlayableMetadata(metadata);
  } catch (error) {
    log(`supported_media_check_failed error=${error}`);
    return false;
  }
}

function chooseActiveController(): any {
  try {
    const sessions = mediaSessionManager.getActiveSessions(null);
    const size = sessions ? Number(sessions.size()) : 0;
    let fallback: any = null;
    const shouldLogSessions = nowMs() - lastSessionLogTime > 3000;
    if (shouldLogSessions) {
      lastSessionLogTime = nowMs();
      log(`active_session_count=${size}`);
    }
    const MediaController = Java.use("android.media.session.MediaController");
    for (let i = 0; i < size; i += 1) {
      let controller: any = null;
      try {
        controller = Java.cast(sessions.get(i), MediaController);
      } catch (error) {
        log(`session_get_failed[${i}] error=${error}`);
        continue;
      }
      let pkg = "";
      let state = -1;
      let title = "";
      try { pkg = safeString(controller.getPackageName()); } catch (error) { log(`session_pkg_failed[${i}] error=${error}`); }
      try { state = controllerState(controller); } catch (error) { log(`session_state_failed[${i}] error=${error}`); }
      try {
        const metadata = controller.getMetadata();
        title = metadataString(metadata, "android.media.metadata.TITLE")
          || metadataString(metadata, "android.media.metadata.DISPLAY_TITLE")
          || metadataDescriptionText(metadata, "title");
      } catch (error) { log(`session_metadata_failed[${i}] error=${error}`); }
      if (shouldLogSessions) log(`session_candidate[${i}] pkg=${pkg} state=${state} title="${title}" error="${controllerErrorText(controller)}" blocked=${isOemPackage(pkg)}`);
      if (!isSupportedMediaController(controller)) continue;
      if (state === 3) return controller;
      if (!fallback) fallback = controller;
    }
    return fallback;
  } catch (error) {
    log(`choose_controller_failed error=${error}`);
    return null;
  }
}

function hasActiveOemController(): boolean {
  try {
    const sessions = mediaSessionManager.getActiveSessions(null);
    const size = sessions ? Number(sessions.size()) : 0;
    const MediaController = Java.use("android.media.session.MediaController");
    for (let i = 0; i < size; i += 1) {
      const controller = Java.cast(sessions.get(i), MediaController);
      if (isOemPackage(safeString(controller.getPackageName()))
        && isInterestingState(controllerState(controller))) return true;
    }
  } catch { /* keep the last third-party controller */ }
  return false;
}

function normalizeOneLineText(text: string): string {
  return safeString(text).replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ").trim();
}

function isA13DockBarTree(): boolean {
  return viewTreeMode === "a13_dockbar" || viewCache.viewTreeMode === "a13_dockbar";
}

function getTextChar(view: any): string {
  try {
    const loader = view.getClass().getClassLoader();
    const factory = Java.ClassFactory.get(loader);
    const MarqueeView = factory.use("com.pateo.media.widget.internal.view.MarqueeView");
    return safeString(Java.cast(view, MarqueeView).getTextChar());
  } catch {
    try { return safeString(view.getTextChar()); } catch { /* fallback below */ }
  }
  try {
    const TextView = Java.use("android.widget.TextView");
    return safeString(Java.cast(view, TextView).getText());
  } catch {
    return "";
  }
}

function setTextViewText(view: any, text: string): void {
  const nextText = normalizeOneLineText(text);
  const JString = Java.use("java.lang.String");
  let applied = false;
  try {
    if (safeString(view.getText()) === nextText) return;
  } catch { /* custom View may not expose getText */ }
  try {
    view.setText(JString.$new(nextText));
    applied = true;
  } catch { /* try reflection/fallbacks below */ }

  if (!applied) {
    try {
      view.setText(nextText);
      applied = true;
    } catch { /* try reflection/fallbacks below */ }
  }

  if (!applied) {
    try {
      view.setTextChar(JString.$new(nextText));
      applied = true;
    } catch { /* try reflection/fallbacks below */ }
  }

  if (!applied) {
    try {
      const setterNames = [
        "setText",
        "setTextString",
        "setTextStr",
        "setContentText",
        "setTextContent",
        "setTitle",
        "setName",
      ];
      let klass = view.getClass();
      while (klass && !applied) {
        const methods = klass.getDeclaredMethods();
        for (let i = 0; i < Number(methods.length); i += 1) {
          const method = methods[i];
          const methodName = safeString(method.getName());
          if (setterNames.indexOf(methodName) < 0) continue;
          const parameterTypes = method.getParameterTypes();
          if (Number(parameterTypes.length) !== 1) continue;
          const parameterName = safeString(parameterTypes[0].getName());
          if (parameterName !== "java.lang.String" && parameterName !== "java.lang.CharSequence") continue;
          method.setAccessible(true);
          method.invoke(view, Java.array("java.lang.Object", [JString.$new(nextText)]));
          applied = true;
          break;
        }
        klass = klass.getSuperclass();
      }
    } catch { /* final fallback below */ }
  }

  if (!applied) {
    try {
      const TextView = Java.use("android.widget.TextView");
      const textView = Java.cast(view, TextView);
      if (safeString(textView.getText()) === nextText) return;
      textView.setText(nextText);
      applied = true;
    } catch (error) {
      log(`set_plain_text_failed error=${error}`);
    }
  }

  if (!applied) return;
  try { view.showText(); } catch { /* IsLandTextView/ScrollTextView draw SurfaceView text here */ }
  try { view.requestLayout(); } catch { /* ignore */ }
  try { view.invalidate(); } catch { /* ignore */ }
}

function invokeNoArgTextMethod(view: any, names: string[]): boolean {
  try {
    let klass = view.getClass();
    while (klass) {
      const methods = klass.getDeclaredMethods();
      for (let index = 0; index < Number(methods.length); index += 1) {
        const method = methods[index];
        const methodName = safeString(method.getName());
        if (names.indexOf(methodName) < 0) continue;
        if (Number(method.getParameterTypes().length) !== 0) continue;
        method.setAccessible(true);
        method.invoke(view, Java.array("java.lang.Object", []));
        return true;
      }
      klass = klass.getSuperclass();
    }
  } catch { /* best effort for OEM custom text views */ }
  return false;
}

function clearAndHideTextView(view: any): void {
  if (!view) return;
  try { setTextViewText(view, ""); } catch { /* keep clearing through fallbacks below */ }
  try { view.setText(""); } catch { /* custom view */ }
  try {
    const JString = Java.use("java.lang.String");
    view.setTextChar(JString.$new(""));
  } catch { /* custom view */ }
  invokeNoArgTextMethod(view, ["hideText", "clearText", "stopScroll", "stopMarquee"]);
  try { view.clearAnimation(); } catch { /* ignore */ }
  try { view.setSelected(false); } catch { /* ignore */ }
  try { view.setAlpha(0); } catch { /* custom SurfaceView may ignore parent visibility */ }
  try { view.setTranslationY(200); } catch { /* move custom drawing surface out of the text slot */ }
  try { view.setScaleY(0); } catch { /* avoid custom draw pass leaving visible glyphs */ }
  try { view.setVisibility(8); } catch { /* ignore */ }
  try { view.requestLayout(); } catch { /* ignore */ }
  try { view.invalidate(); } catch { /* ignore */ }
}

function ensureOneLineTextView(view: any): void {
  try {
    const TextView = Java.use("android.widget.TextView");
    const textView = Java.cast(view, TextView);
    try { textView.setSingleLine(true); } catch { /* unavailable on some subclasses */ }
    try { textView.setMaxLines(1); } catch { /* ignore */ }
    try { textView.setHorizontallyScrolling(true); } catch { /* ignore */ }
  } catch {
    // MarqueeView can draw directly; TextView casts are only defensive against wrapping fallback paths.
  }
}

function viewKey(view: any): string {
  if (!view) return "null";
  try { return safeString(view.hashCode()); } catch { return "unknown"; }
}

function coverSourceKey(bitmap: any, uri: any): string {
  if (bitmap) {
    try {
      return `bitmap:${bitmap.hashCode()}:${bitmap.getWidth()}x${bitmap.getHeight()}`;
    } catch {
      return `bitmap:${safeString(bitmap)}`;
    }
  }
  if (uri) return `uri:${safeString(uri)}`;
  return "empty";
}

function updateMarqueeTitleWidthCache(view: any, text: string): void {
  try {
    const normalized = normalizeOneLineText(text);
    const width = Number(view.getMeasuredWidth());
    marqueeTitleText = normalized;
    marqueeTitleWidth = width;
    if (!normalized || width <= 0) {
      marqueeTitleTextWidth = 0;
      marqueeTitleWider = false;
      return;
    }
    const TextView = Java.use("android.widget.TextView");
    const textView = Java.cast(view, TextView);
    marqueeTitleTextWidth = Number(textView.getPaint().measureText(normalized));
    marqueeTitleWider = marqueeTitleTextWidth > width + 1;
  } catch (error) {
    marqueeTitleWidth = -1;
    marqueeTitleTextWidth = 0;
    marqueeTitleWider = false;
    log(`marquee_width_cache_failed error=${error}`);
  }
}

function ensureMarqueeTitleWidthCache(view: any): void {
  try {
    const width = Number(view.getMeasuredWidth());
    if (width !== marqueeTitleWidth) updateMarqueeTitleWidthCache(view, marqueeTitleText || lastOneLineTitle);
  } catch {
    marqueeTitleWider = false;
  }
}

function setTextChar(view: any, text: string): void {
  const nextText = normalizeOneLineText(text);
  ensureOneLineTextView(view);
  try {
    if (getTextChar(view) === nextText) return;
    const loader = view.getClass().getClassLoader();
    const factory = Java.ClassFactory.get(loader);
    const MarqueeView = factory.use("com.pateo.media.widget.internal.view.MarqueeView");
    const marquee = Java.cast(view, MarqueeView);
    const JString = Java.use("java.lang.String");
    internalTextUpdate = true;
    try {
      marquee.setTextChar.overload("java.lang.CharSequence").call(marquee, JString.$new(nextText));
    } finally {
      internalTextUpdate = false;
    }
    return;
  } catch (error) { log(`set_marquee_text_failed error=${error}`); }
  try {
    const JString = Java.use("java.lang.String");
    internalTextUpdate = true;
    try {
      view.setTextChar(JString.$new(nextText));
    } finally {
      internalTextUpdate = false;
    }
    return;
  } catch (error) { log(`set_direct_text_failed error=${error}`); }
  try {
    const TextView = Java.use("android.widget.TextView");
    Java.cast(view, TextView).setText(nextText);
  } catch (error) { log(`set_textview_text_failed error=${error}`); }
}

function isSameView(left: any, right: any): boolean {
  try {
    return !!(left && right && left.$isSameObject(right));
  } catch {
    return false;
  }
}

function isBottomProgressView(view: any): boolean {
  return isSameView(view, viewCache.progress) || resourceName(view).endsWith("/sb_progress");
}

function isBottomTitleView(view: any): boolean {
  return isSameView(view, viewCache.title);
}

function isBottomWordView(view: any): boolean {
  return isSameView(view, viewCache.word);
}

function installProgressHook(): void {
  if (progressHookInstalled) return;
  if (isA13DockBarTree()) return;
  try {
    const ProgressBar = Java.use("android.widget.ProgressBar");
    const originalSetProgress = ProgressBar.setProgress.overload("int");
    const originalSetMax = ProgressBar.setMax.overload("int");
    originalSetProgress.implementation = function (progress: number) {
      try {
        if (activeController && isBottomProgressView(this)) {
          return originalSetProgress.call(this, Math.min(Math.max(0, lastPosition), Math.max(0, lastDuration || 2147483647)));
        }
      } catch (error) {
        log(`progress_hook_set_failed error=${error}`);
      }
      return originalSetProgress.call(this, progress);
    };
    originalSetMax.implementation = function (max: number) {
      try {
        if (activeController && isBottomProgressView(this) && lastDuration > 0) {
          return originalSetMax.call(this, Math.min(lastDuration, 2147483647));
        }
      } catch (error) {
        log(`progress_hook_max_failed error=${error}`);
      }
      return originalSetMax.call(this, max);
    };
    progressHookInstalled = true;
    log("progress_hook_installed target=sb_progress");
  } catch (error) {
    log(`install_progress_hook_failed error=${error}`);
  }
}

function installMarqueeHook(): void {
  if (isA13DockBarTree()) return;
  if (!viewCache.title) return;
  try {
    const loader = viewCache.title.getClass().getClassLoader();
    const factory = Java.ClassFactory.get(loader);
    const MarqueeView = factory.use("com.pateo.media.widget.internal.view.MarqueeView");
    const JString = Java.use("java.lang.String");

    if (!marqueeHookInstalled) {
      const originalSetTextChar = MarqueeView.setTextChar.overload("java.lang.CharSequence");
      originalSetTextChar.implementation = function (text: any) {
        try {
          if (!internalTextUpdate && activeController) {
            if (isBottomTitleView(this)) {
              const targetText = normalizeOneLineText(lastOneLineTitle || safeString(text));
              ensureOneLineTextView(this);
              if (getTextChar(this) === targetText) return;
              return originalSetTextChar.call(this, JString.$new(targetText));
            }
            if (isBottomWordView(this)) {
              ensureOneLineTextView(this);
              if (getTextChar(this) === "") return;
              return originalSetTextChar.call(this, JString.$new(""));
            }
          }
        } catch (error) {
          log(`marquee_hook_failed error=${error}`);
        }
        return originalSetTextChar.call(this, text);
      };
      marqueeHookInstalled = true;
      log("marquee_hook_installed target=tv_title,tv_word");
    }

    if (!marqueeDrawHookInstalled) {
      const originalOnDraw = MarqueeView.onDraw.overload("android.graphics.Canvas");
      originalOnDraw.implementation = function (canvas: any) {
        const result = originalOnDraw.call(this, canvas);
        try {
          if (activeController && isBottomTitleView(this)) {
            ensureMarqueeTitleWidthCache(this);
            if (!marqueeTitleWider) return result;
            // The OEM MarqueeView pauses for 2000 ms at each loop boundary.
            // Immediately resuming preserves the current scroll state while removing the visible fixed-time hitch.
            this.resumeMarquee();
          }
        } catch (error) {
          log(`marquee_resume_failed error=${error}`);
        }
        return result;
      };
      marqueeDrawHookInstalled = true;
      log("marquee_draw_hook_installed target=tv_title continuous=true");
    }
  } catch (error) {
    log(`install_marquee_hook_failed error=${error}`);
  }
}

function setVisible(view: any, visible: boolean): void {
  try { view.setVisibility(visible ? 0 : 8); } catch { /* ignore */ }
}

function enableClickTarget(view: any): void {
  if (!view) return;
  try { view.setEnabled(true); } catch { /* ignore */ }
  try { view.setClickable(true); } catch { /* ignore */ }
  try { view.setFocusable(false); } catch { /* keep OEM focus policy */ }
  try { view.setAlpha(1); } catch { /* ignore */ }
}

function progressOverlayParent(): any {
  try {
    const ViewGroup = Java.use("android.view.ViewGroup");
    const candidates = [viewCache.mediaFun, viewCache.mediaMain];
    for (let index = 0; index < candidates.length; index += 1) {
      const candidate = candidates[index];
      if (!candidate) continue;
      try {
        return Java.cast(candidate, ViewGroup);
      } catch {
        // try next candidate
      }
    }
  } catch (error) {
    log(`progress_overlay_parent_check_failed error=${error}`);
  }
  return null;
}

function updateProgressView(position: number, duration: number): void {
  if (!viewCache.progress) return;
  lastPosition = Math.min(Math.max(0, Math.floor(position)), Math.max(0, duration || 2147483647));
  lastDuration = Math.max(0, Math.floor(duration || 0));
  if (isA13DockBarTree()) {
    try {
      const JString = Java.use("java.lang.String");
      const mediaName = lastOneLineTitle || activePackage || "";
      try { viewCache.progress.setTotalDuration(JString.$new(mediaName), lastDuration); } catch { /* keep existing total if method is absent */ }
      try { viewCache.progress.setPlaybackDuration(lastPosition); } catch { /* fallback below only logs once through outer catch */ }
      try { viewCache.progress.setVisibility(0); } catch { /* ignore */ }
      try { viewCache.progress.invalidate(); } catch { /* ignore */ }
      updateA13ProgressOverlay(lastPosition, lastDuration);
      return;
    } catch (error) {
      log(`set_a13_progress_failed error=${error}`);
      return;
    }
  }
  try {
    const ProgressBar = Java.use("android.widget.ProgressBar");
    const progressBar = Java.cast(viewCache.progress, ProgressBar);
    if (lastDuration > 0) {
      progressBar.setMax(Math.min(lastDuration, 2147483647));
      progressBar.setProgress(Math.min(lastPosition, lastDuration, 2147483647));
      progressBar.setVisibility(0);
    } else {
      progressBar.setMax(100);
      progressBar.setProgress(0);
    }
  } catch (error) {
    log(`set_progress_failed error=${error}`);
  }
}

function updatePlayStateView(state: number): void {
  try { if (viewCache.play) viewCache.play.setSelected(state === 3); } catch { /* ignore */ }
  try { if (viewCache.playWrap) viewCache.playWrap.setSelected(state === 3); } catch { /* ignore */ }
}

function updateA13ProgressOverlay(position: number, duration: number): void {
  if (!viewCache.progress) return;
  try {
    const overlayParent = progressOverlayParent();
    if (!overlayParent) {
      log(`progress_overlay_parent_missing mediaFun=${resourceName(viewCache.mediaFun)} mediaMain=${resourceName(viewCache.mediaMain)}`);
      return;
    }
    const parentKey = viewKey(overlayParent);
    const RelativeLayoutLayoutParams = Java.use("android.widget.RelativeLayout$LayoutParams");
    if (!customProgressView || customProgressParentKey !== parentKey) {
      const View = Java.use("android.view.View");
      const Color = Java.use("android.graphics.Color");
      customProgressView = View.$new(context);
      customProgressParentKey = parentKey;
      customProgressView.setBackgroundColor(Color.parseColor("#ff3b4f"));
      customProgressView.setClickable(false);
      customProgressView.setFocusable(false);
      const initialParams = RelativeLayoutLayoutParams.$new(1, 5);
      initialParams.leftMargin.value = 3;
      initialParams.topMargin.value = 61;
      overlayParent.addView(customProgressView, initialParams);
      try { customProgressView.bringToFront(); } catch { /* keep default z-order if unsupported */ }
    }

    const totalWidth = Math.max(1, Number(viewCache.progress.getWidth()) || 200);
    const fillWidth = duration > 0 ? Math.max(2, Math.min(totalWidth, Math.floor(totalWidth * Math.max(0, position) / duration))) : 0;
    const params = RelativeLayoutLayoutParams.$new(Math.max(1, fillWidth), 5);
    try {
      const progressLocation = Java.array("int", [0, 0]);
      const parentLocation = Java.array("int", [0, 0]);
      viewCache.progress.getLocationOnScreen(progressLocation);
      overlayParent.getLocationOnScreen(parentLocation);
      params.leftMargin.value = Math.max(0, Number(progressLocation[0]) - Number(parentLocation[0]));
      params.topMargin.value = Math.max(0, Number(progressLocation[1]) - Number(parentLocation[1]));
    } catch {
      params.leftMargin.value = 3;
      params.topMargin.value = 61;
    }
    customProgressView.setLayoutParams(params);
    customProgressView.setVisibility(fillWidth > 0 ? 0 : 8);
    try { customProgressView.bringToFront(); } catch { /* ignore */ }
    try { customProgressView.invalidate(); } catch { /* ignore */ }
  } catch (error) {
    log(`set_a13_progress_overlay_failed error=${error}`);
  }
}

function metadataOneLineTitle(metadata: any, fallback: string): string {
  let title = metadataString(metadata, "android.media.metadata.TITLE");
  const displayTitle = metadataString(metadata, "android.media.metadata.DISPLAY_TITLE") || metadataDescriptionText(metadata, "title");
  const artist = metadataString(metadata, "android.media.metadata.ARTIST")
    || metadataString(metadata, "android.media.metadata.ALBUM_ARTIST")
    || metadataDescriptionText(metadata, "subtitle");
  if (!title) title = displayTitle;
  return normalizeOneLineText(artist ? `${title} - ${artist}` : title) || fallback;
}

function metadataTitleAndArtist(metadata: any, fallback: string): { title: string; artist: string } {
  let title = metadataString(metadata, "android.media.metadata.TITLE");
  const displayTitle = metadataString(metadata, "android.media.metadata.DISPLAY_TITLE") || metadataDescriptionText(metadata, "title");
  const artist = metadataString(metadata, "android.media.metadata.ARTIST")
    || metadataString(metadata, "android.media.metadata.ALBUM_ARTIST")
    || metadataDescriptionText(metadata, "subtitle");
  if (!title) title = displayTitle;
  return {
    title: normalizeOneLineText(title) || fallback,
    artist: normalizeOneLineText(artist),
  };
}

function syncTitleAndWordFromMetadata(pkg: string, metadata: any): void {
  try {
    if (isA13DockBarTree()) {
      const splitText = metadataTitleAndArtist(metadata, pkg);
      const titleText = normalizeOneLineText(splitText.title);
      const dockBarText = normalizeOneLineText(splitText.artist ? `${splitText.title} - ${splitText.artist}` : splitText.title);
      lastOneLineTitle = dockBarText || titleText;

      if (viewCache.title) {
        const titleKey = `${viewKey(viewCache.title)}|${titleText}`;
        if (titleKey !== lastTitleApplyKey) {
          try { viewCache.title.setAlpha(1); } catch { /* undo hidden custom view state */ }
          try { viewCache.title.setTranslationY(0); } catch { /* undo hidden custom view state */ }
          try { viewCache.title.setScaleY(1); } catch { /* undo hidden custom view state */ }
          setTextViewText(viewCache.title, titleText);
          lastTitleApplyKey = titleKey;
        }
        setVisible(viewCache.title, true);
      }

      if (viewCache.artist) {
        clearAndHideTextView(viewCache.artist);
        lastWordApplyKey = `${viewKey(viewCache.artist)}|empty_hidden`;
      }

      if (viewCache.errorText) setVisible(viewCache.errorText, false);
      if (viewCache.mediaFun) setVisible(viewCache.mediaFun, true);
      enableClickTarget(viewCache.cover);
      enableClickTarget(viewCache.mediaMain);
      enableClickTarget(viewCache.mediaFun);
      enableClickTarget(viewCache.previous);
      enableClickTarget(viewCache.play);
      enableClickTarget(viewCache.next);
      return;
    }

    const titleText = metadataOneLineTitle(metadata, pkg);
    lastOneLineTitle = titleText;

    if (viewCache.title) {
      const titleKey = `${viewKey(viewCache.title)}|${titleText}`;
      if (titleKey !== lastTitleApplyKey) {
        setTextChar(viewCache.title, titleText);
        updateMarqueeTitleWidthCache(viewCache.title, titleText);
        lastTitleApplyKey = titleKey;
      }
    }

    applyLyricWord(lastPosition);
  } catch (error) {
    log(`sync_title_word_failed pkg=${pkg} error=${error}`);
  }
}

function updateCoverAndLogo(pkg: string, metadata: any): void {
  try {
    const ImageView = Java.use("android.widget.ImageView");
    if (viewCache.cover) {
      const coverImage: any = Java.cast(viewCache.cover, ImageView);
      const bitmap = metadataBitmap(metadata);
      const uri = iconUri(metadata);
      if (bitmap) {
        try { coverImage.setImageBitmap(bitmap); } catch (error) { log(`set_cover_bitmap_failed error=${error}`); }
      } else if (uri) {
        try { coverImage.setImageURI(uri); } catch (error) { log(`set_cover_uri_failed uri=${safeString(uri)} error=${error}`); }
      }
    }

    if (viewCache.logo) {
      try {
        const logoImage: any = Java.cast(viewCache.logo, ImageView);
        const pm = context.getPackageManager();
        logoImage.setImageDrawable(pm.getApplicationIcon(pkg));
      } catch (error) {
        log(`set_logo_failed pkg=${pkg} error=${error}`);
      }
    }
  } catch (error) {
    log(`update_cover_logo_failed pkg=${pkg} error=${error}`);
  }
}

function updateRuntimeMediaViews(controller: any): void {
  try {
    const pkg = safeString(controller.getPackageName());
    const metadata = controller.getMetadata();
    const duration = metadataLong(metadata, "android.media.metadata.DURATION");
    const state = controllerState(controller);
    const snapshot = controllerProgressSnapshot(controller);
    requestLyricIfNeeded(pkg, metadata, Math.max(0, duration || snapshot.duration));
    syncTitleAndWordFromMetadata(pkg, metadata);
    lastPosition = snapshot.position;
    lastDuration = Math.max(0, duration || snapshot.duration);
    applyLyricWord(snapshot.position);
    updatePlayStateView(state);
    updateProgressView(snapshot.position, Math.max(0, duration || snapshot.duration));
    updateCoverAndLogo(pkg, metadata);
  } catch (error) {
    log(`update_runtime_media_views_failed error=${error}`);
  }
}

function tickProgress(): void {
  Java.perform(() => {
    try {
      if (!activeController || !viewCache.cover) return;
      if (!isSupportedMediaController(activeController)) {
        scheduleRefresh("progress_controller_inactive");
        return;
      }
      Java.scheduleOnMainThread(() => updateRuntimeMediaViews(activeController));
    } catch (error) {
      log(`progress_tick_failed error=${error}`);
    }
  });
}

function installProgressTicker(): void {
  if (progressTickerInstalled) return;
  setInterval(tickProgress, 1000);
  progressTickerInstalled = true;
  log("progress_ticker_installed interval_ms=1000 target=runtime_media_views_title_progress_cover");
}

function makeClickListener(action: string): any {
  const OnClickListener = Java.use("android.view.View$OnClickListener");
  const suffix = `${Process.id}_${nowMs()}_${action}`.replace(/[^A-Za-z0-9_]/g, "_");
  const ListenerClass = Java.registerClass({
    name: `com.lingfans.frida.SystemUiThirdPartyMusicClick_${suffix}`,
    implements: [OnClickListener],
    methods: {
      onClick(view: any): void {
        if (action === "launch") launchActiveApp();
        else handleControlOnce(action, "on_click_listener");
      },
    },
  });
  return ListenerClass.$new();
}

function makeControlTouchListener(action: string): any {
  const OnTouchListener = Java.use("android.view.View$OnTouchListener");
  const suffix = `${Process.id}_${nowMs()}_${action}_touch`.replace(/[^A-Za-z0-9_]/g, "_");
  const ListenerClass = Java.registerClass({
    name: `com.lingfans.frida.SystemUiThirdPartyMusicTouch_${suffix}`,
    implements: [OnTouchListener],
    methods: {
      onTouch(view: any, event: any): boolean {
        try {
          const eventAction = Number(event.getAction());
          if (eventAction === 0) {
            try { view.playSoundEffect(0); } catch { /* keep silent if unavailable */ }
            try { view.setPressed(true); } catch { /* ignore */ }
            return true;
          }
          if (eventAction === 1) {
            try { view.setPressed(false); } catch { /* ignore */ }
            handleControlOnce(action, "direct_button_touch");
            return true;
          }
          if (eventAction === 3) {
            try { view.setPressed(false); } catch { /* ignore */ }
            return true;
          }
        } catch (error) {
          log(`direct_button_touch_failed action=${action} error=${error}`);
        }
        return true;
      },
    },
  });
  return ListenerClass.$new();
}

function ensureClickListeners(): void {
  if (!launchClickListener) launchClickListener = makeClickListener("launch");
  if (!previousClickListener) previousClickListener = makeClickListener("previous");
  if (!playPauseClickListener) playPauseClickListener = makeClickListener("play_pause");
  if (!nextClickListener) nextClickListener = makeClickListener("next");
  if (!previousTouchListener) previousTouchListener = makeControlTouchListener("previous");
  if (!playPauseTouchListener) playPauseTouchListener = makeControlTouchListener("play_pause");
  if (!nextTouchListener) nextTouchListener = makeControlTouchListener("next");
}

function installRuntimeClickListeners(): void {
  try {
    enableClickTarget(viewCache.cover);
    enableClickTarget(viewCache.mediaMain);
    enableClickTarget(viewCache.mediaFun);
    enableClickTarget(viewCache.previous);
    enableClickTarget(viewCache.previousWrap);
    enableClickTarget(viewCache.play);
    enableClickTarget(viewCache.playWrap);
    enableClickTarget(viewCache.next);
    enableClickTarget(viewCache.nextWrap);
    if (!isA13DockBarTree()) {
      // Android 9 的原厂 listener 保持原样；performClick hook 只在三方会话活跃时拦截。
      return;
    }
    ensureClickListeners();
    if (viewCache.cover) viewCache.cover.setOnClickListener(launchClickListener);
    if (viewCache.mediaMain) viewCache.mediaMain.setOnClickListener(launchClickListener);
    if (viewCache.mediaFun) viewCache.mediaFun.setOnClickListener(launchClickListener);
    if (viewCache.previous) viewCache.previous.setOnClickListener(previousClickListener);
    if (viewCache.previousWrap) viewCache.previousWrap.setOnClickListener(previousClickListener);
    if (viewCache.play) viewCache.play.setOnClickListener(playPauseClickListener);
    if (viewCache.playWrap) viewCache.playWrap.setOnClickListener(playPauseClickListener);
    if (viewCache.next) viewCache.next.setOnClickListener(nextClickListener);
    if (viewCache.nextWrap) viewCache.nextWrap.setOnClickListener(nextClickListener);
    if (viewCache.previous) viewCache.previous.setOnTouchListener(previousTouchListener);
    if (viewCache.play) viewCache.play.setOnTouchListener(playPauseTouchListener);
    if (viewCache.next) viewCache.next.setOnTouchListener(nextTouchListener);
  } catch (error) {
    log(`install_runtime_click_listeners_failed error=${error}`);
  }
}

function runOnMainAndWait(reason: string, action: () => void): void {
  let done = false;
  Java.scheduleOnMainThread(() => {
    try {
      action();
    } catch (error) {
      log(`main_action_failed reason=${reason} error=${error}`);
    } finally {
      done = true;
    }
  });
  try {
    const Thread = Java.use("java.lang.Thread");
    for (let i = 0; i < 200 && !done; i += 1) {
      Thread.sleep(20);
    }
  } catch (error) {
    log(`main_wait_failed reason=${reason} error=${error}`);
  }
  if (!done) log(`main_action_timeout reason=${reason}`);
}

function renderController(controller: any): void {
  if (!scanViews()) {
    const t = nowMs();
    if (t - lastLogTime > 5000) {
      lastLogTime = t;
      log("plugin_views_not_ready");
    }
    return;
  }

  const pkg = safeString(controller.getPackageName());
  const metadata = controller.getMetadata();
  let title = metadataString(metadata, "android.media.metadata.TITLE");
  const displayTitle = metadataString(metadata, "android.media.metadata.DISPLAY_TITLE") || metadataDescriptionText(metadata, "title");
  const artist = metadataString(metadata, "android.media.metadata.ARTIST")
    || metadataString(metadata, "android.media.metadata.ALBUM_ARTIST")
    || metadataDescriptionText(metadata, "subtitle");
  if (!title) title = displayTitle;
  const oneLineTitle = normalizeOneLineText(artist ? `${title} - ${artist}` : title);
  const duration = metadataLong(metadata, "android.media.metadata.DURATION");
  const state = controllerState(controller);
  const snapshot = controllerProgressSnapshot(controller);
  const position = snapshot.position;
  lastOneLineTitle = oneLineTitle || pkg;
  lastPosition = Math.min(Math.max(0, position), Math.max(0, duration || 2147483647));
  lastDuration = Math.max(0, duration || snapshot.duration);
  const bitmap = metadataBitmap(metadata);
  const uri = iconUri(metadata);
  const sourceKey = coverSourceKey(bitmap, uri);
  const renderKey = `${pkg}|${state}|${title}|${artist}|${duration}|${sourceKey}`;

  try {
    installProgressHook();
    installMarqueeHook();

    if (!isA13DockBarTree()) {
      const titleText = oneLineTitle || pkg;
      const titleKey = `${viewKey(viewCache.title)}|${titleText}`;
      if (titleKey !== lastTitleApplyKey) {
        setTextChar(viewCache.title, titleText);
        updateMarqueeTitleWidthCache(viewCache.title, titleText);
        lastTitleApplyKey = titleKey;
      }

      applyLyricWord(position);
    }

    // 保持原逻辑语义：封面、logo、播放按钮和进度每次渲染都按当前 MediaController 覆盖，
    // 不参与跑马灯差量策略，避免 OEM 自身刷新后封面/按钮状态错位。
    updateRuntimeMediaViews(controller);

    const listenerKey = [
      viewKey(viewCache.cover),
      viewKey(viewCache.mediaMain),
      viewKey(viewCache.mediaFun),
      viewKey(viewCache.previous),
      viewKey(viewCache.previousWrap),
      viewKey(viewCache.play),
      viewKey(viewCache.playWrap),
      viewKey(viewCache.next),
      viewKey(viewCache.nextWrap),
    ].join("|");
    if (listenerKey !== listenersApplyKey) {
      installRuntimeClickListeners();
      listenersApplyKey = listenerKey;
    }

    if (renderKey !== lastRenderedKey || nowMs() - lastLogTime > 5000) {
      lastRenderedKey = renderKey;
      lastLogTime = nowMs();
      log(`render mode=${viewTreeMode || "unknown"} pkg=${pkg} state=${state} title="${title}" artist="${artist}" duration=${duration} position=${position} hasBitmap=${!!bitmap} hasUri=${!!uri} logoPkg=${pkg}`);
    }
  } catch (error) {
    log(`render_failed pkg=${pkg} error=${error}`);
  }
}

function unregisterActiveControllerCallback(): void {
  if (activeController) {
    try {
      if (activeControllerCallback) activeController.unregisterCallback(activeControllerCallback);
    } catch (error) {
      log(`unregister_controller_callback_failed error=${error}`);
    }
  }
}

function resetRenderCache(): void {
  lastRenderedKey = "";
  lastTitleApplyKey = "";
  lastWordApplyKey = "";
  lastCoverApplyKey = "";
  lastLogoApplyKey = "";
  lastPlayStateApplyKey = "";
  listenersApplyKey = "";
  marqueeTitleText = "";
  marqueeTitleWidth = -1;
  marqueeTitleTextWidth = 0;
  marqueeTitleWider = false;
}

function restoreNativeWidget(): void {
  if (isA13DockBarTree()) return;
  Java.scheduleOnMainThread(() => {
    if (activeController) return;
    try {
      scanViews();
      const widgetView = viewCache.nativeWidget;
      if (!widgetView) {
        log("native_widget_restore_missing");
        return;
      }
      const className = safeString(widgetView.getClass().getName());
      const factory = Java.ClassFactory.get(widgetView.getClass().getClassLoader());
      const WidgetClass = factory.use(className);
      const widget = Java.cast(widgetView, WidgetClass);
      widget.refreshMediaSource();
      try { widget.invalidate(); } catch { /* ignore */ }
      log(`native_widget_restored class=${className}`);
    } catch (error) {
      log(`native_widget_restore_failed error=${error}`);
    }
  });
}

function clearActive(restoreNative = false): void {
  if (activeController) {
    unregisterActiveControllerCallback();
    try { activeController.$dispose(); } catch { /* ignore */ }
  }
  activeController = null;
  activeControllerKey = "";
  activePackage = "";
  activeState = -1;
  lyricTrackKey = "";
  lyricLines = [];
  lyricFetchKey = "";
  lyricFetchStartedAt = 0;
  lyricFetchFailedAt = 0;
  lastLyricText = "";
  resetRenderCache();
  try { if (isA13DockBarTree() && viewCache.cover) viewCache.cover.setClickable(false); } catch { /* ignore */ }
  try { if (customProgressView) customProgressView.setVisibility(8); } catch { /* ignore */ }
  if (restoreNative) restoreNativeWidget();
}

function scheduleRefresh(reason: string, delayMs = 0): void {
  if (refreshTimerPending) return;
  refreshTimerPending = true;
  setTimeout(() => {
    refreshTimerPending = false;
    refresh(reason);
  }, delayMs);
}

function ensureControllerCallback(): void {
  if (activeControllerCallback) return;
  const MediaControllerCallback = Java.use("android.media.session.MediaController$Callback");
  const suffix = `${STARTUP_ID}_controller`.replace(/[^A-Za-z0-9_]/g, "_");
  const CallbackClass = Java.registerClass({
    name: `com.lingfans.frida.SystemUiThirdPartyMusicCallback_${suffix}`,
    superClass: MediaControllerCallback,
    methods: {
      onMetadataChanged(metadata: any): void {
        scheduleRefresh("metadata_changed");
      },
      onPlaybackStateChanged(state: any): void {
        scheduleRefresh("playback_state_changed");
      },
      onSessionDestroyed(): void {
        scheduleRefresh("session_destroyed");
      },
    },
  });
  activeControllerCallback = CallbackClass.$new();
}

function registerActiveControllerCallback(controller: any): void {
  try {
    ensureControllerCallback();
    const Handler = Java.use("android.os.Handler");
    const Looper = Java.use("android.os.Looper");
    const handler = Handler.$new(Looper.getMainLooper());
    controller.registerCallback(activeControllerCallback, handler);
    log(`controller_callback_registered pkg=${safeString(controller.getPackageName())}`);
  } catch (error) {
    log(`register_controller_callback_failed error=${error}`);
  }
}

function refreshInJava(reason = "manual"): void {
  try {
    const controller = chooseActiveController();
    if (!controller) {
      if (activeController && hasActiveOemController()) {
        log(`third_party_inactive previous=${activePackage}; restoring_native_widget`);
        clearActive(true);
      } else if (activeController) {
        runOnMainAndWait("render_last_third_party", () => renderController(activeController));
      }
      return;
    }
    const pkg = safeString(controller.getPackageName());
    const controllerKey = controllerIdentityKey(controller);
    const state = controllerState(controller);
    if (!activeController || controllerKey !== activeControllerKey) {
      clearActive(false);
      activeController = Java.retain(controller);
      activeControllerKey = controllerKey;
      activePackage = pkg;
      activeState = state;
      registerActiveControllerCallback(activeController);
      resetRenderCache();
      log(`third_party_active pkg=${pkg} state=${state} reason=${reason}`);
    } else {
      activeState = state;
    }
    runOnMainAndWait("render", () => renderController(controller));
  } catch (error) {
    log(`refresh_failed error=${error}`);
  }
}

function refresh(reason = "timer"): void {
  Java.perform(() => refreshInJava(reason));
}

function dispatchControllerMediaKey(controller: any, keyCode: number): void {
  try {
    const KeyEvent = Java.use("android.view.KeyEvent");
    const SystemClock = Java.use("android.os.SystemClock");
    const eventTime = SystemClock.uptimeMillis();
    const down = KeyEvent.$new(eventTime, eventTime, 0, keyCode, 0);
    const up = KeyEvent.$new(eventTime, eventTime, 1, keyCode, 0);
    controller.dispatchMediaButtonEvent(down);
    controller.dispatchMediaButtonEvent(up);
  } catch (error) {
    log(`dispatch_controller_media_key_failed key=${keyCode} error=${error}`);
  }
}

function dispatchSystemMediaKey(keyCode: number): boolean {
  try {
    const KeyEvent = Java.use("android.view.KeyEvent");
    const SystemClock = Java.use("android.os.SystemClock");
    const eventTime = SystemClock.uptimeMillis();
    const down = KeyEvent.$new(eventTime, eventTime, 0, keyCode, 0);
    const up = KeyEvent.$new(eventTime, eventTime, 1, keyCode, 0);
    try {
      mediaSessionManager.dispatchMediaKeyEventAsSystemService(down);
      mediaSessionManager.dispatchMediaKeyEventAsSystemService(up);
      return true;
    } catch (firstError) {
      try {
        mediaSessionManager.dispatchMediaKeyEvent(down, false);
        mediaSessionManager.dispatchMediaKeyEvent(up, false);
        return true;
      } catch (secondError) {
        log(`dispatch_media_session_key_failed key=${keyCode} asSystem=${firstError} direct=${secondError}`);
      }
    }
    const AudioManager = Java.use("android.media.AudioManager");
    const audioManager = Java.cast(context.getSystemService("audio"), AudioManager);
    audioManager.dispatchMediaKeyEvent(down);
    audioManager.dispatchMediaKeyEvent(up);
    return true;
  } catch (error) {
    log(`dispatch_system_media_key_failed key=${keyCode} error=${error}`);
    return false;
  }
}

function controllerActions(controller: any): string {
  try {
    const state = controller.getPlaybackState();
    return state ? safeString(state.getActions()) : "no_state";
  } catch (error) {
    return `actions_error:${error}`;
  }
}

function controllerContentKey(controller: any): string {
  try {
    const metadata = controller.getMetadata();
    const title = metadataString(metadata, "android.media.metadata.TITLE")
      || metadataString(metadata, "android.media.metadata.DISPLAY_TITLE")
      || metadataDescriptionText(metadata, "title");
    const artist = metadataString(metadata, "android.media.metadata.ARTIST")
      || metadataString(metadata, "android.media.metadata.ALBUM_ARTIST")
      || metadataDescriptionText(metadata, "subtitle");
    return `${safeString(controller.getPackageName())}|${title}|${artist}|${metadataLong(metadata, "android.media.metadata.DURATION")}`;
  } catch {
    return "content_unknown";
  }
}

function dispatchSpecificMediaKey(controller: any, keyCode: number): void {
  dispatchSystemMediaKey(keyCode);
  dispatchControllerMediaKey(controller, keyCode);
}

function scheduleControlFallback(controller: any, action: string, beforeState: number, beforeContentKey: string): void {
  let retained: any = null;
  try { retained = Java.retain(controller); } catch { retained = controller; }
  setTimeout(() => {
    Java.perform(() => {
      try {
        const state = controllerState(retained);
        const contentKey = controllerContentKey(retained);
        if (action === "play_pause") {
          if (beforeState === 3 && state === 3) {
            dispatchSpecificMediaKey(retained, 127); // KEYCODE_MEDIA_PAUSE
            log(`control_fallback action=pause stateStill=${state}`);
          } else if (beforeState !== 3 && state !== 3) {
            dispatchSpecificMediaKey(retained, 126); // KEYCODE_MEDIA_PLAY
            dispatchControllerMediaKey(retained, 85); // KEYCODE_MEDIA_PLAY_PAUSE
            log(`control_fallback action=play stateStill=${state}`);
          }
        } else if (action === "next" && contentKey === beforeContentKey) {
          dispatchSpecificMediaKey(retained, 87);
          log(`control_fallback action=next contentUnchanged=true`);
        } else if (action === "previous" && contentKey === beforeContentKey) {
          dispatchSpecificMediaKey(retained, 88);
          log(`control_fallback action=previous contentUnchanged=true`);
        }
        scheduleRefresh(`control_fallback_${action}`, 250);
      } catch (error) {
        log(`control_fallback_failed action=${action} error=${error}`);
      } finally {
        try { if (retained && retained.$dispose) retained.$dispose(); } catch { /* ignore */ }
      }
    });
  }, 500);
}

function handleControl(action: string): void {
  Java.perform(() => {
    try {
      const controller = activeController || chooseActiveController();
      if (!controller) return;
      const pkg = safeString(controller.getPackageName());
      const state = controllerState(controller);
      const beforeContentKey = controllerContentKey(controller);
      const controls = controller.getTransportControls();
      if (action === "previous") {
        try { controls.skipToPrevious(); } catch (error) { log(`transport_previous_failed error=${error}`); dispatchSpecificMediaKey(controller, 88); }
        scheduleControlFallback(controller, action, state, beforeContentKey);
      } else if (action === "next") {
        try { controls.skipToNext(); } catch (error) { log(`transport_next_failed error=${error}`); dispatchSpecificMediaKey(controller, 87); }
        scheduleControlFallback(controller, action, state, beforeContentKey);
      } else if (action === "play_pause") {
        if (state === 3) {
          try { controls.pause(); } catch (error) { log(`transport_pause_failed error=${error}`); dispatchSpecificMediaKey(controller, 127); }
        } else {
          try { controls.play(); } catch (error) { log(`transport_play_failed error=${error}`); dispatchSpecificMediaKey(controller, 126); }
        }
        scheduleControlFallback(controller, action, state, beforeContentKey);
      }
      log(`control action=${action} pkg=${pkg} stateBefore=${state} actions=${controllerActions(controller)} transportFirst=true`);
      scheduleRefresh(`control_${action}`, 250);
    } catch (error) {
      log(`control_failed action=${action} error=${error}`);
    }
  });
}

function handleControlOnce(action: string, source: string): void {
  const currentTime = nowMs();
  if (lastControlDispatchAction === action && currentTime - lastControlDispatchTime < 300) {
    log(`control_duplicate_ignored action=${action} source=${source}`);
    return;
  }
  lastControlDispatchAction = action;
  lastControlDispatchTime = currentTime;
  log(`control_dispatch action=${action} source=${source}`);
  handleControl(action);
}

function launchActiveApp(): void {
  Java.perform(() => {
    try {
      const controller = activeController || chooseActiveController();
      if (!controller) return;
      const pkg = safeString(controller.getPackageName());
      try {
        const pendingIntent = controller.getSessionActivity();
        if (pendingIntent) {
          pendingIntent.send();
          log(`launch_by_session_activity pkg=${pkg}`);
          return;
        }
      } catch (error) {
        log(`session_activity_send_failed pkg=${pkg} error=${error}`);
      }
      const pm = context.getPackageManager();
      const intent = pm.getLaunchIntentForPackage(pkg);
      if (intent) {
        intent.addFlags(268435456); // FLAG_ACTIVITY_NEW_TASK
        context.startActivity(intent);
        log(`launch_by_package_intent pkg=${pkg}`);
      } else {
        log(`launch_intent_missing pkg=${pkg}`);
      }
    } catch (error) {
      log(`launch_failed error=${error}`);
    }
  });
}

function actionForView(view: any): string {
  const name = resourceName(view);
  if (!name) return "";
  if (name.endsWith("/btn_previous") || name.endsWith("/rl_previous") || name.endsWith("/media_previous_song")) return "previous";
  if (name.endsWith("/btn_next") || name.endsWith("/rl_next") || name.endsWith("/media_next_song")) return "next";
  if (name.endsWith("/btn_play_or_pause") || name.endsWith("/rl_play_or_pause") || name.endsWith("/media_pause_song")) return "play_pause";
  if (name.endsWith("/iv_cover") || name.endsWith("/media_main_view") || name.endsWith("/media_icon_cover") || name.endsWith("/media_fun") || name.endsWith("/rr_media_status")) return "launch";
  return "";
}

function isPointInsideView(view: any, rawX: number, rawY: number): boolean {
  if (!view) return false;
  try {
    if (Number(view.getVisibility()) !== 0 || !view.isShown()) return false;
    const location = Java.array("int", [0, 0]);
    view.getLocationOnScreen(location);
    const left = Number(location[0]);
    const top = Number(location[1]);
    const right = left + Number(view.getWidth());
    const bottom = top + Number(view.getHeight());
    return rawX >= left && rawX <= right && rawY >= top && rawY <= bottom;
  } catch {
    return false;
  }
}

function actionForDockBarTouch(event: any): string {
  if (!isA13DockBarTree()) return "";
  try {
    const rawX = Number(event.getRawX());
    const rawY = Number(event.getRawY());
    if (isPointInsideView(viewCache.previous, rawX, rawY)) return "previous";
    if (isPointInsideView(viewCache.play, rawX, rawY)) return "play_pause";
    if (isPointInsideView(viewCache.next, rawX, rawY)) return "next";
  } catch (error) {
    log(`dockbar_touch_hit_test_failed error=${error}`);
  }
  return "";
}

function installClickHook(): void {
  if (hookInstalled) return;
  const View = Java.use("android.view.View");
  const originalPerformClick = View.performClick.overload();
  originalPerformClick.implementation = function () {
    try {
      if (activeController) {
        const action = actionForView(this);
        if (action === "previous" || action === "next" || action === "play_pause") {
          handleControlOnce(action, "perform_click");
          return true;
        }
        if (action === "launch") {
          launchActiveApp();
          return true;
        }
      }
    } catch (error) {
      log(`perform_click_hook_error error=${error}`);
    }
    return originalPerformClick.call(this);
  };
  hookInstalled = true;
  log("performClick_hook_installed controls=previous,next,play_pause cover_launch");
}

function installDispatchTouchHook(): void {
  if (dispatchTouchHookInstalled) return;
  try {
    const View = Java.use("android.view.View");
    const originalDispatchTouchEvent = View.dispatchTouchEvent.overload("android.view.MotionEvent");
    originalDispatchTouchEvent.implementation = function (event: any) {
      const result = originalDispatchTouchEvent.call(this, event);
      try {
        if (activeController && Number(event.getAction()) === 1) {
          let action = actionForView(this);
          let source = "dispatch_touch_event";
          if (isA13DockBarTree() && action !== "previous" && action !== "next" && action !== "play_pause") {
            const dockBarAction = actionForDockBarTouch(event);
            if (dockBarAction) {
              action = dockBarAction;
              source = "dockbar_touch_hit_test";
            }
          } else if (!action) {
            action = actionForDockBarTouch(event);
            source = "dockbar_touch_hit_test";
          }
          if (action === "previous" || action === "next" || action === "play_pause") {
            handleControlOnce(action, source);
            return true;
          }
        }
      } catch (error) {
        log(`dispatch_touch_hook_error error=${error}`);
      }
      return result;
    };
    dispatchTouchHookInstalled = true;
    log("dispatchTouchEvent_hook_installed controls=previous,next,play_pause");
  } catch (error) {
    log(`install_dispatch_touch_hook_failed error=${error}`);
  }
}

function shouldRedirectIslandControl(): boolean {
  try {
    const controller = activeController || chooseActiveController();
    return !!(controller && isSupportedMediaController(controller));
  } catch {
    return false;
  }
}

function installIslandCardViewModelControlHook(): void {
  if (islandCardControlsHookInstalled) return;
  try {
    const IslandCardViewModel = Java.use("com.sgmw.dockbar.island.IslandCardViewModel");
    const originalPlayPause = IslandCardViewModel.onPlayAndPause.overload("android.view.View");
    const originalPrevious = IslandCardViewModel.onSkipToPrevious.overload("android.view.View");
    const originalNext = IslandCardViewModel.onSkipToNext.overload("android.view.View");

    originalPlayPause.implementation = function (view: any) {
      try {
        if (shouldRedirectIslandControl()) {
          handleControlOnce("play_pause", "island_view_model");
          return;
        }
      } catch (error) {
        log(`island_play_pause_redirect_failed error=${error}`);
      }
      return originalPlayPause.call(this, view);
    };

    originalPrevious.implementation = function (view: any) {
      try {
        if (shouldRedirectIslandControl()) {
          handleControlOnce("previous", "island_view_model");
          return;
        }
      } catch (error) {
        log(`island_previous_redirect_failed error=${error}`);
      }
      return originalPrevious.call(this, view);
    };

    originalNext.implementation = function (view: any) {
      try {
        if (shouldRedirectIslandControl()) {
          handleControlOnce("next", "island_view_model");
          return;
        }
      } catch (error) {
        log(`island_next_redirect_failed error=${error}`);
      }
      return originalNext.call(this, view);
    };

    islandCardControlsHookInstalled = true;
    log("island_card_view_model_control_hook_installed controls=previous,next,play_pause");
  } catch (error) {
    log(`install_island_card_view_model_control_hook_failed error=${error}`);
  }
}

function installActiveSessionsListener(): void {
  if (activeSessionsListener) return;
  try {
    const ListenerInterface = Java.use("android.media.session.MediaSessionManager$OnActiveSessionsChangedListener");
    const suffix = `${STARTUP_ID}_sessions`.replace(/[^A-Za-z0-9_]/g, "_");
    const ListenerClass = Java.registerClass({
      name: `com.lingfans.frida.SystemUiThirdPartyMusicSessions_${suffix}`,
      implements: [ListenerInterface],
      methods: {
        onActiveSessionsChanged(controllers: any): void {
          try {
            const size = controllers ? Number(controllers.size()) : 0;
            log(`active_sessions_changed count=${size}`);
          } catch { /* logging only */ }
          scheduleRefresh("active_sessions_changed");
        },
      },
    });
    activeSessionsListener = ListenerClass.$new();
    const Handler = Java.use("android.os.Handler");
    const Looper = Java.use("android.os.Looper");
    const handler = Handler.$new(Looper.getMainLooper());
    try {
      mediaSessionManager.addOnActiveSessionsChangedListener(activeSessionsListener, null, handler);
    } catch (firstError) {
      try {
        mediaSessionManager.addOnActiveSessionsChangedListener(activeSessionsListener, null);
      } catch (secondError) {
        throw new Error(`three_arg=${firstError}; two_arg=${secondError}`);
      }
    }
    log("active_sessions_listener_installed");
  } catch (error) {
    log(`install_active_sessions_listener_failed error=${error}`);
  }
}

Java.perform(() => {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    log(`agent_start id=${STARTUP_ID}`);
    log(`java_available android=${SystemProperties.get("ro.build.version.release", "")} sdk=${SystemProperties.get("ro.build.version.sdk", "")} pid=${Process.id}`);
    if (isSameProcessVersionInstalled(SystemProperties)) {
      markInstalled();
      log(`already_installed version=${HOOK_VERSION} pid=${Process.id}`);
      return;
    }

    const ActivityThread = Java.use("android.app.ActivityThread");
    try {
      const app = ActivityThread.currentApplication();
      if (app) context = app.getApplicationContext();
    } catch { /* use system context below */ }
    if (!context) context = ActivityThread.currentActivityThread().getSystemContext();
    log(`context_package=${safeString(context.getPackageName())}`);

    const MediaSessionManager = Java.use("android.media.session.MediaSessionManager");
    mediaSessionManager = Java.cast(context.getSystemService("media_session"), MediaSessionManager);
    installClickHook();
    installDispatchTouchHook();
    installIslandCardViewModelControlHook();
    installActiveSessionsListener();
    installProgressTicker();
    refreshInJava("startup");
    markInstalled();
    log(`hooks_installed version=${HOOK_VERSION} profile=${HOOK_PROFILE} pid=${Process.id}`);
  } catch (error) {
    log(`agent_start_failed error=${error}`);
  }
});

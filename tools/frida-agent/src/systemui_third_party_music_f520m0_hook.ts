import Java from "frida-java-bridge";
import { createIndependentArtworkRequester } from "./systemui_third_party_music_huaqin_artwork";

const TAG = "[LINGFANS_SYSTEMUI_3P_MUSIC_F520M0]";
const HOOK_VERSION = "__LINGFANS_RUNTIME_VERSION__";
const PROP_STATE = "debug.lf.systemui_3p_music_huaqin_state";
const PROP_PID = "debug.lf.systemui_3p_music_huaqin_pid";
const PROP_VERSION = "debug.lf.systemui_3p_music_huaqin_version";
const PROP_F520M0_STATE = "debug.lf.systemui_3p_music_f520m0_state";
const PROP_F520M0_PID = "debug.lf.systemui_3p_music_f520m0_pid";
const PROP_F520M0_VERSION = "debug.lf.systemui_3p_music_f520m0_version";
const OEM_PACKAGES = [
  "com.sgmw.lingos.music",
  "com.sgmw.local.media",
  "com.android.car.media.localmediaplayer",
  "com.android.server.telecom",
  "com.android.systemui",
  "com.android.systemui.plugin",
];

let context: any = null;
let mediaSessionManager: any = null;
let activeController: any = null;
let activeControllerKey = "";
let activeControllerCallback: any = null;
let activeSessionsListener: any = null;
let refreshPending = false;
let clickHookInstalled = false;
let coverTouchHookInstalled = false;
let coverGestureOwnerKey = "";
let nativeTextVisibilityHookInstalled = false;
let islandControlHookInstalled = false;
let tickerInstalled = false;
let views: Record<string, any> = {};
let progressOverlay: any = null;
let progressOverlayParentKey = "";
let titleOverlay: any = null;
let titleOverlayParentKey = "";
let titleOverlayParent: any = null;
let titleTicker: any = null;
let titleAnimator: any = null;
let titleAnimatorListener: any = null;
let titleOverlayText = "";
let titleOverlayLayoutKey = "";
let titleOverlayGeometryKey = "";
let titleOverlayGeometryLeft = 0;
let titleOverlayGeometryTop = 0;
let titleOverlayGeometryWidth = 0;
let titleOverlayGeometryHeight = 0;
let nativeCoverDrawable: any = null;
let nativeLogoDrawable: any = null;
let nativeCoverView: any = null;
let nativeLogoView: any = null;
let nativeArtworkSnapshotCaptured = false;
let renderedTrackKey = "";
let metadataArtworkTrackKey = "";
let lastSessionLogAt = 0;
let lastRenderLogAt = 0;
let lastControlAction = "";
let lastControlAt = 0;
let lastViewSnapshotKey = "";
const nativeVisibilitySnapshots: Array<{
  view: any; key: string; visibility: number; alpha: number; translationY: number; scaleY: number;
}> = [];

function log(message: string): void {
  console.log(`${TAG} ${message}`);
  try {
    Java.use("android.util.Log").i("LingFans3pMusic", message);
  } catch {
    // Java bridge may not be ready during early script evaluation.
  }
}

let artworkRequester: ReturnType<typeof createIndependentArtworkRequester> | null = null;

function safeString(value: unknown): string {
  if (value === null || value === undefined) return "";
  try { return String(value); } catch { return ""; }
}

function nowMs(): number {
  return Date.now();
}

function normalizeText(value: string): string {
  return safeString(value).replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ").trim();
}

function writeProp(name: string, value: string): void {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    SystemProperties.set(name, value);
    if (String(SystemProperties.get(name, "")) === value) return;
  } catch (error) {
    log(`mark_installed_failed name=${name} error=${error}`);
  }
  try {
    const Runtime = Java.use("java.lang.Runtime");
    const command = Java.array("java.lang.String", [
      "su", "-c", `setprop ${name} ${value}`
    ]);
    Runtime.getRuntime().exec(command).waitFor();
  } catch (error) {
    log(`mark_installed_root_fallback_failed name=${name} error=${error}`);
  }
}

function markInstalled(): void {
  writeProp(PROP_STATE, "installed");
  writeProp(PROP_PID, String(Process.id));
  writeProp(PROP_VERSION, HOOK_VERSION);
  writeProp(PROP_F520M0_STATE, "installed");
  writeProp(PROP_F520M0_PID, String(Process.id));
  writeProp(PROP_F520M0_VERSION, HOOK_VERSION);
  log("systemui-third-party-music-f520m0-v6");
}

function resourceName(view: any): string {
  try {
    const id = Number(view.getId());
    return id > 0 ? safeString(view.getResources().getResourceName(id)) : "";
  } catch {
    return "";
  }
}

function cacheView(view: any, name: string): void {
  if (name.endsWith("/media_icon_cover")) views.cover = view;
  else if (name.endsWith("/media_icon")) views.logo = view;
  else if (name.endsWith("/media_icon_bg")) views.progress = view;
  else if (name.endsWith("/media_song_name")) {
    if (!views.titleCandidates) views.titleCandidates = [];
    views.titleCandidates.push(view);
  } else if (name.endsWith("/media_singer_name")) {
    if (!views.artistCandidates) views.artistCandidates = [];
    views.artistCandidates.push(view);
  }
  else if (name.endsWith("/media_previous_song")) views.previous = view;
  else if (name.endsWith("/media_pause_song")) views.play = view;
  else if (name.endsWith("/media_next_song")) views.next = view;
  else if (name.endsWith("/media_error_text")) views.error = view;
  else if (name.endsWith("/media_fun")) views.mediaFun = view;
  else if (name.endsWith("/rr_media_status")) views.root = view;
}

function titleCandidateSnapshot(view: any, index: number): {
  view: any; index: number; shown: boolean; visibility: number;
  width: number; height: number; x: number; y: number; text: string; className: string;
} {
  let shown = false;
  let visibility = -1;
  let width = 0;
  let height = 0;
  let x = -1;
  let y = -1;
  let text = "";
  let className = "";
  try { shown = Boolean(view.isShown()); } catch { /* detached candidate */ }
  try { visibility = Number(view.getVisibility()); } catch { /* detached candidate */ }
  try { width = Number(view.getWidth()); } catch { /* detached candidate */ }
  try { height = Number(view.getHeight()); } catch { /* detached candidate */ }
  try {
    const location = Java.array("int", [0, 0]);
    view.getLocationOnScreen(location);
    x = Number(location[0]);
    y = Number(location[1]);
  } catch { /* detached candidate */ }
  try { text = normalizeText(safeString(view.getText())); } catch { /* custom text view */ }
  try { className = safeString(view.getClass().getName()); } catch { /* detached candidate */ }
  return { view, index, shown, visibility, width, height, x, y, text, className };
}

function scanDockBarViews(): boolean {
  try {
    const WindowManagerGlobal = Java.use("android.view.WindowManagerGlobal");
    const ViewGroup = Java.use("android.view.ViewGroup");
    const global = WindowManagerGlobal.getInstance();
    const roots = global.getViewRootNames();
    let dockRoot: any = null;

    function find(view: any): void {
      if (resourceName(view).endsWith("/rr_media_status")) {
        dockRoot = view;
        return;
      }
      try {
        const group = Java.cast(view, ViewGroup);
        for (let index = 0; index < Number(group.getChildCount()); index += 1) {
          find(group.getChildAt(index));
          if (dockRoot) return;
        }
      } catch { /* leaf view */ }
    }

    for (let index = 0; index < Number(roots.length) && !dockRoot; index += 1) {
      try { find(global.getRootView(roots[index])); } catch { /* detached root */ }
    }
    if (!dockRoot) return false;

    const fresh: Record<string, any> = {};
    views = fresh;
    function collect(view: any): void {
      const name = resourceName(view);
      if (name) cacheView(view, name);
      try {
        const group = Java.cast(view, ViewGroup);
        for (let index = 0; index < Number(group.getChildCount()); index += 1) {
          collect(group.getChildAt(index));
        }
      } catch { /* leaf view */ }
    }
    collect(dockRoot);
    const titleCandidates = views.titleCandidates || [];
    const titleSnapshots = titleCandidates.map((candidate: any, index: number) =>
      titleCandidateSnapshot(candidate, index));
    const laidOutTitles = titleSnapshots.filter((item: any) =>
      item.width > 0 && item.height > 0 && item.y >= 0);
    if (laidOutTitles.length > 0) {
      laidOutTitles.sort((left: any, right: any) =>
        right.y - left.y || right.width - left.width || right.index - left.index);
      views.title = laidOutTitles[0].view;
    }
    if (!views.title && titleCandidates.length > 0) views.title = titleCandidates[titleCandidates.length - 1];
    const artistCandidates = views.artistCandidates || [];
    views.artist = artistCandidates.length > 0 ? artistCandidates[artistCandidates.length - 1] : null;

    const viewSnapshotKey = titleSnapshots.map((item: any) =>
      `${item.index}:${item.visibility}:${item.width}x${item.height}@${item.x},${item.y}`).join("|");
    if (viewSnapshotKey !== lastViewSnapshotKey) {
      lastViewSnapshotKey = viewSnapshotKey;
      log(`view_snapshot titles=${viewSnapshotKey} selected=${viewKey(views.title)} artist_count=${artistCandidates.length}`);
    }
    return !!(views.cover && views.logo && views.title && views.artist
      && views.progress && views.previous && views.play && views.next);
  } catch (error) {
    log(`scan_views_failed error=${error}`);
    return false;
  }
}

function metadataString(metadata: any, key: string): string {
  try { return metadata ? safeString(metadata.getString(key)) : ""; } catch { return ""; }
}

function metadataLong(metadata: any, key: string): number {
  try { return metadata ? Number(metadata.getLong(key)) : 0; } catch { return 0; }
}

function descriptionText(metadata: any, field: "title" | "subtitle"): string {
  try {
    const description = metadata ? metadata.getDescription() : null;
    if (!description) return "";
    return normalizeText(safeString(field === "title"
      ? description.getTitle() : description.getSubtitle()));
  } catch {
    return "";
  }
}

function titleAndArtist(metadata: any, fallback: string): { title: string; artist: string } {
  const title = metadataString(metadata, "android.media.metadata.TITLE")
    || metadataString(metadata, "android.media.metadata.DISPLAY_TITLE")
    || descriptionText(metadata, "title") || fallback;
  const artist = metadataString(metadata, "android.media.metadata.ARTIST")
    || metadataString(metadata, "android.media.metadata.ALBUM_ARTIST")
    || descriptionText(metadata, "subtitle");
  return { title: normalizeText(title), artist: normalizeText(artist) };
}

function controllerState(controller: any): number {
  try {
    const state = controller.getPlaybackState();
    return state ? Number(state.getState()) : -1;
  } catch {
    return -1;
  }
}

function controllerSnapshot(controller: any): { position: number; duration: number; state: number } {
  let position = 0;
  let stateValue = -1;
  try {
    const state = controller.getPlaybackState();
    if (state) {
      position = Math.max(0, Number(state.getPosition()));
      stateValue = Number(state.getState());
      if (stateValue === 3) {
        const SystemClock = Java.use("android.os.SystemClock");
        const updateTime = Number(state.getLastPositionUpdateTime());
        const speed = Number(state.getPlaybackSpeed());
        if (updateTime > 0 && speed > 0) {
          position += Math.max(0, Number(SystemClock.elapsedRealtime()) - updateTime) * speed;
        }
      }
    }
  } catch { /* use zero */ }
  let duration = 0;
  try { duration = metadataLong(controller.getMetadata(), "android.media.metadata.DURATION"); } catch { /* use zero */ }
  return {
    position: Math.min(Math.floor(position), Math.max(0, duration || 2147483647)),
    duration: Math.max(0, Math.floor(duration)),
    state: stateValue,
  };
}

function isOemPackage(pkg: string): boolean {
  return OEM_PACKAGES.indexOf(pkg) >= 0;
}

function isSupportedController(controller: any): boolean {
  try {
    const pkg = safeString(controller.getPackageName());
    const state = controllerState(controller);
    if (!pkg || isOemPackage(pkg) || [1, 2, 3, 6, 8].indexOf(state) < 0) return false;
    const playback = controller.getPlaybackState();
    if (playback && normalizeText(safeString(playback.getErrorMessage()))) return false;
    return !!titleAndArtist(controller.getMetadata(), "").title;
  } catch {
    return false;
  }
}

function controllerKey(controller: any): string {
  try {
    const token = controller.getSessionToken();
    return `${safeString(controller.getPackageName())}|${token ? safeString(token.hashCode()) : "none"}`;
  } catch {
    return safeString(controller);
  }
}

function chooseActiveController(): any {
  try {
    const sessions = mediaSessionManager.getActiveSessions(null);
    const count = sessions ? Number(sessions.size()) : 0;
    let fallback: any = null;
    const shouldLog = nowMs() - lastSessionLogAt > 3000;
    if (shouldLog) {
      lastSessionLogAt = nowMs();
      log(`active_session_count=${count}`);
    }
    const MediaController = Java.use("android.media.session.MediaController");
    for (let index = 0; index < count; index += 1) {
      const controller = Java.cast(sessions.get(index), MediaController);
      const pkg = safeString(controller.getPackageName());
      const state = controllerState(controller);
      const metadata = controller.getMetadata();
      if (shouldLog) {
        log(`session_candidate index=${index} pkg=${pkg} state=${state} title="${titleAndArtist(metadata, "").title}" blocked=${isOemPackage(pkg)}`);
      }
      if (!isSupportedController(controller)) continue;
      if (state === 3) return controller;
      if (!fallback) fallback = controller;
    }
    return fallback;
  } catch (error) {
    log(`choose_controller_failed error=${error}`);
    return null;
  }
}

function rememberNativeVisibility(view: any): void {
  if (!view) return;
  const key = viewKey(view);
  if (nativeVisibilitySnapshots.some((item) => item.key === key)) return;
  try {
    nativeVisibilitySnapshots.push({
      view,
      key,
      visibility: Number(view.getVisibility()),
      alpha: Number(view.getAlpha()),
      translationY: Number(view.getTranslationY()),
      scaleY: Number(view.getScaleY()),
    });
  } catch { /* detached view */ }
}

function hideNativeTextNodes(): void {
  const titleCandidates = views.titleCandidates || [];
  const artistCandidates = views.artistCandidates || [];
  for (const candidate of titleCandidates) {
    rememberNativeVisibility(candidate);
    try { candidate.setVisibility(8); } catch { /* detached title */ }
    try { candidate.setAlpha(0); } catch { /* custom title */ }
    try { candidate.setTranslationY(200); } catch { /* custom title */ }
    try { candidate.setScaleY(0); } catch { /* custom title */ }
  }
  for (const candidate of artistCandidates) {
    rememberNativeVisibility(candidate);
    try { candidate.setVisibility(8); } catch { /* detached artist */ }
    try { candidate.setAlpha(0); } catch { /* custom artist */ }
    try { candidate.setTranslationY(200); } catch { /* custom artist */ }
    try { candidate.setScaleY(0); } catch { /* custom artist */ }
  }
  try { if (views.title) views.title.setVisibility(8); } catch { /* detached selected title */ }
  try { if (views.artist) views.artist.setVisibility(8); } catch { /* detached selected artist */ }
}

function restoreNativeTextNodes(): void {
  for (const snapshot of nativeVisibilitySnapshots) {
    try {
      snapshot.view.setAlpha(snapshot.alpha);
      snapshot.view.setTranslationY(snapshot.translationY);
      snapshot.view.setScaleY(snapshot.scaleY);
      snapshot.view.setVisibility(snapshot.visibility);
    } catch { /* detached view */ }
  }
  nativeVisibilitySnapshots.length = 0;
  try {
    if (titleAnimator) titleAnimator.cancel();
    if (titleOverlay) titleOverlay.setVisibility(8);
  } catch { /* detached overlay */ }
  titleAnimator = null;
  titleAnimatorListener = null;
  titleOverlayText = "";
  titleOverlayLayoutKey = "";
  titleOverlayGeometryKey = "";
}

function guardedNativeTextVisibility(view: any, requestedVisibility: number): number {
  if (!activeController || requestedVisibility !== 0) return requestedVisibility;
  const name = resourceName(view);
  if (name.endsWith("/media_song_name")) return 8;
  if (name.endsWith("/media_singer_name")) return 8;
  return requestedVisibility;
}

function installNativeTextVisibilityGuard(): void {
  if (nativeTextVisibilityHookInstalled) return;
  const setVisibility = Java.use("android.view.View").setVisibility.overload("int");
  setVisibility.implementation = function (visibility: number) {
    return setVisibility.call(this, guardedNativeTextVisibility(this, Number(visibility)));
  };
  nativeTextVisibilityHookInstalled = true;
  log("native_text_visibility_guard_installed inactive_path_preserved=true");
}

function ensureTitleOverlay(): any {
  const ViewGroup = Java.use("android.view.ViewGroup");
  const parent = Java.cast(views.mediaFun || views.root, ViewGroup);
  const parentKey = viewKey(parent);
  if (!titleOverlay || titleOverlayParentKey !== parentKey) {
    if (titleOverlay) {
      try { titleOverlay.setVisibility(8); } catch { /* detached overlay */ }
      try { if (titleOverlayParent) titleOverlayParent.removeView(titleOverlay); } catch { /* detached parent */ }
    }
    const FrameLayout = Java.use("android.widget.FrameLayout");
    const TextView = Java.use("android.widget.TextView");
    const Color = Java.use("android.graphics.Color");
    titleOverlay = FrameLayout.$new(context);
    titleOverlayParentKey = parentKey;
    titleOverlayParent = parent;
    titleOverlayText = "";
    titleOverlayLayoutKey = "";
    titleOverlayGeometryKey = "";
    titleOverlay.setClipChildren(true);
    titleOverlay.setBackgroundColor(Color.TRANSPARENT.value);
    titleTicker = TextView.$new(context);
    titleTicker.setSingleLine(true);
    titleTicker.setEllipsize(null);
    titleTicker.setHorizontallyScrolling(true);
    titleTicker.setTextColor(Color.WHITE.value);
    titleTicker.setTextSize(24);
    titleTicker.setGravity(16);
    titleTicker.setPadding(0, 0, 0, 0);
    titleTicker.setBackgroundColor(Color.TRANSPARENT.value);
    titleOverlay.addView(titleTicker);
    parent.addView(titleOverlay);
  }

  const RelativeLayoutParams = Java.use("android.widget.RelativeLayout$LayoutParams");
  const titleLocation = Java.array("int", [0, 0]);
  const parentLocation = Java.array("int", [0, 0]);
  views.title.getLocationOnScreen(titleLocation);
  parent.getLocationOnScreen(parentLocation);
  const measuredWidth = Math.max(1, Number(views.title.getWidth()) || 212);
  const measuredHeight = Math.max(1, Number(views.title.getHeight()) || 48);
  let nativeTranslationX = 0;
  let nativeTranslationY = 0;
  try { nativeTranslationX = Number(views.title.getTranslationX()) || 0; } catch { /* use zero */ }
  try { nativeTranslationY = Number(views.title.getTranslationY()) || 0; } catch { /* use zero */ }
  let left = Math.max(0, Number(titleLocation[0]) - Number(parentLocation[0]) - nativeTranslationX);
  let top = Math.max(0, Number(titleLocation[1]) - Number(parentLocation[1]) - nativeTranslationY - 10);
  let width = measuredWidth;
  let height = measuredHeight;
  const parentGeometryKey = `${parentKey}:${measuredWidth}x${measuredHeight}`;
  let transformedNativeTitle = false;
  try {
    transformedNativeTitle = Number(views.title.getAlpha()) < 0.5
      || Math.abs(Number(views.title.getTranslationY())) > 1
      || Math.abs(Number(views.title.getScaleY()) - 1) > 0.01;
  } catch { /* use current geometry */ }
  if (transformedNativeTitle && titleOverlayGeometryKey.startsWith(`${parentKey}:`)) {
    left = titleOverlayGeometryLeft;
    top = titleOverlayGeometryTop;
    width = titleOverlayGeometryWidth;
    height = titleOverlayGeometryHeight;
  } else {
    titleOverlayGeometryKey = parentGeometryKey;
    titleOverlayGeometryLeft = left;
    titleOverlayGeometryTop = top;
    titleOverlayGeometryWidth = width;
    titleOverlayGeometryHeight = height;
  }
  const layoutKey = `${parentKey}:${width}x${height}@${left},${top}`;
  let layoutChanged = false;
  if (layoutKey !== titleOverlayLayoutKey) {
    const params = RelativeLayoutParams.$new(width, height);
    params.leftMargin.value = left;
    params.topMargin.value = top;
    titleOverlay.setLayoutParams(params);
    titleOverlayLayoutKey = layoutKey;
    layoutChanged = true;
  }
  if (layoutChanged) titleOverlay.bringToFront();
  return titleOverlay;
}

function setText(view: any, value: string): void {
  if (!view) return;
  const text = normalizeText(value);
  try {
    const overlay = ensureTitleOverlay();
    if (text === titleOverlayText) {
      if (overlay.getVisibility() !== (text ? 0 : 8)) overlay.setVisibility(text ? 0 : 8);
      // OEM 每次媒体刷新都会重新显示原生标题；即使文本没变也必须持续压住它。
      hideNativeTextNodes();
      return;
    }
    const JString = Java.use("java.lang.String");
    const FrameLayoutParams = Java.use("android.widget.FrameLayout$LayoutParams");
    const ValueAnimator = Java.use("android.animation.ValueAnimator");
    const LinearInterpolator = Java.use("android.view.animation.LinearInterpolator");
    if (titleAnimator) titleAnimator.cancel();
    titleAnimator = null;
    titleAnimatorListener = null;
    const availableWidth = Math.max(1, Number(views.title.getWidth()) || 212);
    const textWidth = Math.ceil(Number(titleTicker.getPaint().measureText(text)));
    const metrics = context.getResources().getDisplayMetrics();
    const density = Number(metrics.density.value) || 1;
    const gap = Math.max(24, Math.round(density * 24));
    const spacer = "    ";
    const scrollable = Boolean(text && textWidth > availableWidth);
    const sequence = scrollable ? `${text}${spacer}${text}` : text;
    const sequenceWidth = Math.ceil(Number(titleTicker.getPaint().measureText(sequence)));
    const distance = Math.max(1, scrollable ? sequenceWidth - textWidth : 0);
    titleTicker.setText(JString.$new(sequence));
    titleTicker.setTranslationX(0);
    titleTicker.setVisibility(text ? 0 : 8);
    titleTicker.setLayoutParams(FrameLayoutParams.$new(Math.max(availableWidth, sequenceWidth), -1));
    if (scrollable) {
      const duration = Math.max(3500, Math.min(16000,
        Math.round(distance / (34 * density) * 1000)));
      const animator = ValueAnimator.ofFloat.overload("[F").call(
        ValueAnimator,
        Java.array("float", [0, distance]),
      );
      const UpdateListener = Java.registerClass({
        name: `com.lingfans.frida.HuaqinMusicTicker_${Process.id}_${nowMs()}`,
        implements: [Java.use("android.animation.ValueAnimator$AnimatorUpdateListener")],
        methods: {
          onAnimationUpdate(animation: any): void {
            const animatedValue = animation.getAnimatedValue();
            const progress = Number(animatedValue && animatedValue.value !== undefined
              ? animatedValue.value : animatedValue);
            if (!Number.isFinite(progress)) return;
            titleTicker.setTranslationX(-progress);
          },
        },
      });
      titleAnimatorListener = UpdateListener.$new();
      animator.addUpdateListener(titleAnimatorListener);
      animator.setDuration(duration);
      animator.setStartDelay(1200);
      animator.setInterpolator(LinearInterpolator.$new());
      animator.setRepeatCount(-1);
      animator.start();
      titleAnimator = animator;
    }
    overlay.setVisibility(text ? 0 : 8);
    titleOverlayText = text;
    hideNativeTextNodes();
  } catch (error) {
    log(`set_title_overlay_failed error=${error}`);
  }
}

function independentArtworkKey(pkg: string, title: string, artist: string): string {
  return `${pkg}|${normalizeText(title)}|${normalizeText(artist)}`;
}

function releaseNativeArtworkSnapshot(): void {
  for (const retained of [nativeCoverDrawable, nativeLogoDrawable, nativeCoverView, nativeLogoView]) {
    try { if (retained) retained.$dispose(); } catch { /* retained wrapper cleanup */ }
  }
  nativeCoverDrawable = null;
  nativeLogoDrawable = null;
  nativeCoverView = null;
  nativeLogoView = null;
  nativeArtworkSnapshotCaptured = false;
}

function restoreNativeArtwork(): void {
  if (!nativeArtworkSnapshotCaptured) return;
  const ImageView = Java.use("android.widget.ImageView");
  try {
    if (nativeCoverView) Java.cast(nativeCoverView, ImageView).setImageDrawable(nativeCoverDrawable);
  } catch (error) {
    log(`restore_native_cover_failed error=${error}`);
  }
  try {
    if (nativeLogoView) Java.cast(nativeLogoView, ImageView).setImageDrawable(nativeLogoDrawable);
  } catch (error) {
    log(`restore_native_logo_failed error=${error}`);
  }
  releaseNativeArtworkSnapshot();
  log("native_artwork_restored");
}

function captureNativeArtwork(): void {
  if (!views.cover || !views.logo) return;
  const coverKey = viewKey(views.cover);
  const logoKey = viewKey(views.logo);
  if (nativeArtworkSnapshotCaptured
      && viewKey(nativeCoverView) === coverKey
      && viewKey(nativeLogoView) === logoKey) return;
  if (nativeArtworkSnapshotCaptured) restoreNativeArtwork();

  const ImageView = Java.use("android.widget.ImageView");
  const cover = Java.cast(views.cover, ImageView);
  const logo = Java.cast(views.logo, ImageView);
  const coverDrawable = cover.getDrawable();
  const logoDrawable = logo.getDrawable();
  nativeCoverView = Java.retain(cover);
  nativeLogoView = Java.retain(logo);
  nativeCoverDrawable = coverDrawable ? Java.retain(coverDrawable) : null;
  nativeLogoDrawable = logoDrawable ? Java.retain(logoDrawable) : null;
  nativeArtworkSnapshotCaptured = true;
  log(`native_artwork_captured cover=${coverKey} logo=${logoKey}`);
}

function applyIndependentArtwork(expectedTrackKey: string, bitmap: any): void {
  const ImageView = Java.use("android.widget.ImageView");
  try {
    if (!activeController || !views.cover || metadataArtworkTrackKey === expectedTrackKey) return;
    const pkg = safeString(activeController.getPackageName());
    const split = titleAndArtist(activeController.getMetadata(), pkg);
    if (independentArtworkKey(pkg, split.title, split.artist) !== expectedTrackKey) return;
    Java.cast(views.cover, ImageView).setImageBitmap(bitmap);
  } catch (error) {
    log(`apply_independent_artwork_failed track=${expectedTrackKey} error=${error}`);
  }
}

function metadataArtwork(metadata: any): any {
  if (!metadata) return null;
  const keys = [
    "android.media.metadata.ALBUM_ART",
    "android.media.metadata.ART",
    "android.media.metadata.DISPLAY_ICON",
  ];
  for (const key of keys) {
    try {
      const bitmap = metadata.getBitmap(key);
      if (bitmap && Number(bitmap.getWidth()) > 0 && Number(bitmap.getHeight()) > 0) return bitmap;
    } catch { /* metadata key may not be a Bitmap */ }
  }
  return null;
}

function createDefaultCoverDrawable(pkg: string): any {
  const Bitmap = Java.use("android.graphics.Bitmap");
  const BitmapConfig = Java.use("android.graphics.Bitmap$Config");
  const BitmapDrawable = Java.use("android.graphics.drawable.BitmapDrawable");
  const Canvas = Java.use("android.graphics.Canvas");
  const Paint = Java.use("android.graphics.Paint");
  const Color = Java.use("android.graphics.Color");
  const bitmap = Bitmap.createBitmap(64, 64, BitmapConfig.ARGB_8888.value);
  const canvas = Canvas.$new(bitmap);
  const paint = Paint.$new(1);
  paint.setColor(Color.parseColor("#263238"));
  canvas.drawRoundRect(0, 0, 64, 64, 8, 8, paint);
  const icon = context.getPackageManager().getApplicationIcon(pkg);
  icon.setBounds(14, 14, 50, 50);
  icon.draw(canvas);
  return BitmapDrawable.$new(context.getResources(), bitmap);
}

function updateArtwork(pkg: string, title: string, artist: string, metadata: any): void {
  const ImageView = Java.use("android.widget.ImageView");
  try {
    captureNativeArtwork();
    Java.cast(views.logo, ImageView).setImageDrawable(context.getPackageManager().getApplicationIcon(pkg));
    if (!title || title === pkg) return;
    const key = independentArtworkKey(pkg, title, artist);
    const bitmap = metadataArtwork(metadata);
    if (key !== renderedTrackKey) {
      metadataArtworkTrackKey = "";
      if (bitmap) {
        Java.cast(views.cover, ImageView).setImageBitmap(bitmap);
        metadataArtworkTrackKey = key;
        log(`track_changed old=${renderedTrackKey || "none"} current=${key} artwork=metadata progress=reset`);
      } else {
        Java.cast(views.cover, ImageView).setImageDrawable(createDefaultCoverDrawable(pkg));
        log(`track_changed old=${renderedTrackKey || "none"} current=${key} artwork=placeholder progress=reset`);
      }
    } else if (bitmap && metadataArtworkTrackKey !== key) {
      Java.cast(views.cover, ImageView).setImageBitmap(bitmap);
      metadataArtworkTrackKey = key;
      log(`artwork_metadata_applied track=${key}`);
    }
    if (!bitmap && metadataArtworkTrackKey !== key && artworkRequester) {
      artworkRequester.request(key, title, artist, applyIndependentArtwork);
    }
  } catch (error) {
    log(`update_artwork_failed pkg=${pkg} error=${error}`);
  }
}

function viewKey(view: any): string {
  try { return view ? safeString(view.hashCode()) : "none"; } catch { return "unknown"; }
}

function updateProgress(position: number, duration: number, title: string): void {
  try {
    const JString = Java.use("java.lang.String");
    try { views.progress.setTotalDuration(JString.$new(title), duration); } catch { /* optional OEM method */ }
    try { views.progress.setPlaybackDuration(position); } catch { /* overlay remains authoritative */ }
    views.progress.setVisibility(0);
    const ViewGroup = Java.use("android.view.ViewGroup");
    const parent = Java.cast(views.mediaFun || views.root, ViewGroup);
    const parentKey = viewKey(parent);
    const RelativeParams = Java.use("android.widget.RelativeLayout$LayoutParams");
    if (!progressOverlay || progressOverlayParentKey !== parentKey) {
      const View = Java.use("android.view.View");
      const Color = Java.use("android.graphics.Color");
      progressOverlay = View.$new(context);
      progressOverlayParentKey = parentKey;
      progressOverlay.setBackgroundColor(Color.parseColor("#ff3b4f"));
      progressOverlay.setClickable(false);
      parent.addView(progressOverlay, RelativeParams.$new(1, 5));
    }
    const totalWidth = Math.max(1, Number(views.progress.getWidth()) || 200);
    const fillWidth = duration > 0 ? Math.max(2, Math.min(totalWidth, Math.floor(totalWidth * position / duration))) : 0;
    const params = RelativeParams.$new(Math.max(1, fillWidth), 5);
    const progressLocation = Java.array("int", [0, 0]);
    const parentLocation = Java.array("int", [0, 0]);
    views.progress.getLocationOnScreen(progressLocation);
    parent.getLocationOnScreen(parentLocation);
    params.leftMargin.value = Math.max(0, Number(progressLocation[0]) - Number(parentLocation[0]));
    params.topMargin.value = Math.max(0, Number(progressLocation[1]) - Number(parentLocation[1]));
    progressOverlay.setLayoutParams(params);
    progressOverlay.setVisibility(fillWidth > 0 ? 0 : 8);
    progressOverlay.bringToFront();
  } catch (error) {
    log(`update_progress_failed error=${error}`);
  }
}

function renderActiveController(): void {
  if (!activeController || !scanDockBarViews()) return;
  try {
    const pkg = safeString(activeController.getPackageName());
    const metadata = activeController.getMetadata();
    const split = titleAndArtist(metadata, pkg);
    const trackKey = independentArtworkKey(pkg, split.title, split.artist);
    const trackChanged = trackKey !== renderedTrackKey;
    const snapshot = controllerSnapshot(activeController);
    const nowPlayingText = split.artist ? `${split.title} - ${split.artist}` : split.title;
    setText(views.title, nowPlayingText);
    try { if (views.error) views.error.setVisibility(8); } catch { /* ignore */ }
    try { if (views.mediaFun) views.mediaFun.setVisibility(0); } catch { /* ignore */ }
    try { views.play.setSelected(snapshot.state === 3); } catch { /* ignore */ }
    updateProgress(trackChanged ? 0 : snapshot.position, snapshot.duration, split.title);
    updateArtwork(pkg, split.title, split.artist, metadata);
    renderedTrackKey = trackKey;
    if (nowMs() - lastRenderLogAt > 3000) {
      lastRenderLogAt = nowMs();
      log(`render pkg=${pkg} state=${snapshot.state} title="${split.title}" artist="${split.artist}" display="${nowPlayingText}" position=${snapshot.position} duration=${snapshot.duration} cover=true logo=true`);
    }
  } catch (error) {
    log(`render_failed error=${error}`);
  }
}

function unregisterControllerCallback(): void {
  try { if (activeController && activeControllerCallback) activeController.unregisterCallback(activeControllerCallback); } catch { /* ignore */ }
}

function clearActive(): void {
  unregisterControllerCallback();
  restoreNativeArtwork();
  try { if (activeController) activeController.$dispose(); } catch { /* ignore */ }
  activeController = null;
  activeControllerKey = "";
  renderedTrackKey = "";
  metadataArtworkTrackKey = "";
  if (artworkRequester) artworkRequester.reset();
  try { if (progressOverlay) progressOverlay.setVisibility(8); } catch { /* ignore */ }
  restoreNativeTextNodes();
  log("third_party_inactive original_listeners_preserved=true");
}

function ensureControllerCallback(): void {
  if (activeControllerCallback) return;
  const Callback = Java.use("android.media.session.MediaController$Callback");
  const CallbackClass = Java.registerClass({
    name: `com.lingfans.frida.HuaqinThirdPartyMusicCallback_${Process.id}_${nowMs()}`,
    superClass: Callback,
    methods: {
      onMetadataChanged(): void { scheduleRefresh("metadata_changed"); },
      onPlaybackStateChanged(): void { scheduleRefresh("playback_state_changed"); },
      onSessionDestroyed(): void { scheduleRefresh("session_destroyed"); },
    },
  });
  activeControllerCallback = CallbackClass.$new();
}

function registerControllerCallback(controller: any): void {
  try {
    ensureControllerCallback();
    const Handler = Java.use("android.os.Handler");
    const Looper = Java.use("android.os.Looper");
    controller.registerCallback(activeControllerCallback, Handler.$new(Looper.getMainLooper()));
  } catch (error) {
    log(`register_controller_callback_failed error=${error}`);
  }
}

function refresh(reason: string): void {
  Java.perform(() => {
    try {
      const selected = chooseActiveController();
      if (!selected) {
        if (activeController) clearActive();
        return;
      }
      const key = controllerKey(selected);
      if (!activeController || key !== activeControllerKey) {
        clearActive();
        activeController = Java.retain(selected);
        activeControllerKey = key;
        registerControllerCallback(activeController);
        log(`third_party_active pkg=${safeString(selected.getPackageName())} state=${controllerState(selected)} reason=${reason}`);
      }
      Java.scheduleOnMainThread(renderActiveController);
    } catch (error) {
      log(`refresh_failed reason=${reason} error=${error}`);
    }
  });
}

function scheduleRefresh(reason: string, delayMs = 0): void {
  if (refreshPending) return;
  refreshPending = true;
  setTimeout(() => {
    refreshPending = false;
    refresh(reason);
  }, delayMs);
}

function dispatchControl(action: string): void {
  const currentTime = nowMs();
  if (action === lastControlAction && currentTime - lastControlAt < 300) return;
  lastControlAction = action;
  lastControlAt = currentTime;
  Java.perform(() => {
    try {
      const controller = activeController || chooseActiveController();
      if (!controller) return;
      const state = controllerState(controller);
      const controls = controller.getTransportControls();
      if (action === "previous") controls.skipToPrevious();
      else if (action === "next") controls.skipToNext();
      else if (state === 3) controls.pause();
      else controls.play();
      log(`control action=${action} pkg=${safeString(controller.getPackageName())} stateBefore=${state}`);
      scheduleRefresh(`control_${action}`, 250);
    } catch (error) {
      log(`control_failed action=${action} error=${error}`);
    }
  });
}

function actionForView(view: any): string {
  const name = resourceName(view);
  if (name.endsWith("/media_previous_song")) return "previous";
  if (name.endsWith("/media_pause_song")) return "play_pause";
  if (name.endsWith("/media_next_song")) return "next";
  if (name.endsWith("/media_icon_cover") || name.endsWith("/media_fun") || name.endsWith("/rr_media_status")) return "launch";
  try {
    let parent = view;
    for (let depth = 0; depth < 4 && parent; depth += 1) {
      parent = parent.getParent();
      const parentName = resourceName(parent);
      if (parentName.endsWith("/media_icon_cover") || parentName.endsWith("/media_fun")
        || parentName.endsWith("/rr_media_status")) return "launch";
    }
  } catch { /* no parent */ }
  return "";
}

function isSameView(left: any, right: any): boolean {
  try { return !!left && !!right && Boolean(left.equals(right)); } catch { return false; }
}

function isCoverAncestor(view: any): boolean {
  if (!view || !views.cover) return false;
  try {
    let current = views.cover;
    while (current) {
      if (isSameView(current, view)) return true;
      current = current.getParent();
    }
  } catch { /* detached cover */ }
  return false;
}

function isPointInsideCover(event: any): boolean {
  if (!views.cover) return false;
  try {
    const location = Java.array("int", [0, 0]);
    views.cover.getLocationOnScreen(location);
    const left = Number(location[0]);
    const top = Number(location[1]);
    const right = left + Number(views.cover.getWidth());
    const bottom = top + Number(views.cover.getHeight());
    const x = Number(event.getRawX());
    const y = Number(event.getRawY());
    return right > left && bottom > top && x >= left && x < right && y >= top && y < bottom;
  } catch {
    return false;
  }
}

function launchActiveApp(): void {
  try {
    const controller = activeController || chooseActiveController();
    if (!controller) return;
    const pkg = safeString(controller.getPackageName());
    const intent = context.getPackageManager().getLaunchIntentForPackage(pkg);
    if (intent) {
      intent.addFlags(268435456);
      context.startActivity(intent);
      log(`launch_active_app pkg=${pkg} source=package_launch_intent`);
      return;
    }
    const pendingIntent = controller.getSessionActivity();
    if (pendingIntent) pendingIntent.send();
  } catch (error) {
    log(`launch_failed error=${error}`);
  }
}

function installClickHook(): void {
  if (clickHookInstalled) return;
  const View = Java.use("android.view.View");
  const original = View.performClick.overload();
  original.implementation = function () {
    try {
      if (activeController) {
        const action = actionForView(this);
        if (action === "launch") {
          launchActiveApp();
          return true;
        }
        if (action) {
          dispatchControl(action);
          return true;
        }
      }
    } catch (error) {
      log(`perform_click_failed error=${error}`);
    }
    return original.call(this);
  };
  clickHookInstalled = true;
}

function installCoverTouchHook(): void {
  if (coverTouchHookInstalled) return;
  function handleCoverTouch(view: any, event: any): boolean | null {
    if (!activeController || !isCoverAncestor(view)) return null;
    const action = Number(event.getActionMasked());
    const ownerKey = viewKey(view);
    if (action === 0 && isPointInsideCover(event)) {
      coverGestureOwnerKey = ownerKey;
      log(`cover_touch_captured pkg=${safeString(activeController.getPackageName())} owner=${ownerKey}`);
      return true;
    }
    if (coverGestureOwnerKey !== ownerKey) return null;
    if (action === 1) {
      coverGestureOwnerKey = "";
      launchActiveApp();
    } else if (action === 3) {
      coverGestureOwnerKey = "";
    }
    return true;
  }

  const ViewGroup = Java.use("android.view.ViewGroup");
  const groupDispatchTouchEvent = ViewGroup.dispatchTouchEvent.overload("android.view.MotionEvent");
  groupDispatchTouchEvent.implementation = function (event: any) {
    try {
      const handled = handleCoverTouch(this, event);
      if (handled !== null) return handled;
    } catch (error) {
      coverGestureOwnerKey = "";
      log(`cover_group_touch_failed error=${error}`);
    }
    return groupDispatchTouchEvent.call(this, event);
  };

  const View = Java.use("android.view.View");
  const viewDispatchTouchEvent = View.dispatchTouchEvent.overload("android.view.MotionEvent");
  viewDispatchTouchEvent.implementation = function (event: any) {
    try {
      const handled = handleCoverTouch(this, event);
      if (handled !== null) return handled;
    } catch (error) {
      coverGestureOwnerKey = "";
      log(`cover_view_touch_failed error=${error}`);
    }
    return viewDispatchTouchEvent.call(this, event);
  };
  coverTouchHookInstalled = true;
  log("cover_touch_installed original_path_preserved_when_inactive=true");
}

function installIslandControlHook(): void {
  if (islandControlHookInstalled) return;
  try {
    const ViewModel = Java.use("com.sgmw.dockbar.island.IslandCardViewModel");
    const play = ViewModel.onPlayAndPause.overload("android.view.View");
    const previous = ViewModel.onSkipToPrevious.overload("android.view.View");
    const next = ViewModel.onSkipToNext.overload("android.view.View");
    play.implementation = function (view: any) {
      if (activeController) return dispatchControl("play_pause");
      return play.call(this, view);
    };
    previous.implementation = function (view: any) {
      if (activeController) return dispatchControl("previous");
      return previous.call(this, view);
    };
    next.implementation = function (view: any) {
      if (activeController) return dispatchControl("next");
      return next.call(this, view);
    };
    islandControlHookInstalled = true;
    log("island_controls_installed original_path_preserved_when_inactive=true");
  } catch (error) {
    log(`install_island_controls_failed error=${error}`);
  }
}

function installActiveSessionsListener(): void {
  if (activeSessionsListener) return;
  try {
    const Listener = Java.use("android.media.session.MediaSessionManager$OnActiveSessionsChangedListener");
    const ListenerClass = Java.registerClass({
      name: `com.lingfans.frida.HuaqinThirdPartyMusicSessions_${Process.id}_${nowMs()}`,
      implements: [Listener],
      methods: { onActiveSessionsChanged(): void { scheduleRefresh("active_sessions_changed"); } },
    });
    activeSessionsListener = ListenerClass.$new();
    const Handler = Java.use("android.os.Handler");
    const Looper = Java.use("android.os.Looper");
    mediaSessionManager.addOnActiveSessionsChangedListener(activeSessionsListener, null, Handler.$new(Looper.getMainLooper()));
  } catch (error) {
    log(`install_sessions_listener_failed error=${error}`);
  }
}

function installTicker(): void {
  if (tickerInstalled) return;
  setInterval(() => refresh("progress_tick"), 1000);
  // OEM 车机标题会被自身刷新逻辑重新设为可见；在主线程短周期重压制，避免与自定义标题同时绘制。
  setInterval(() => {
    if (!activeController) return;
    Java.scheduleOnMainThread(() => {
      if (activeController) hideNativeTextNodes();
    });
  }, 100);
  tickerInstalled = true;
}

Java.perform(() => {
  try {
    const SystemProperties = Java.use("android.os.SystemProperties");
    log(`java_available android=${SystemProperties.get("ro.build.version.release", "")} sdk=${SystemProperties.get("ro.build.version.sdk", "")} pid=${Process.id}`);
    const ActivityThread = Java.use("android.app.ActivityThread");
    const app = ActivityThread.currentApplication();
    context = app ? app.getApplicationContext() : ActivityThread.currentActivityThread().getSystemContext();
    artworkRequester = createIndependentArtworkRequester(context, log);
    const MediaSessionManager = Java.use("android.media.session.MediaSessionManager");
    mediaSessionManager = Java.cast(context.getSystemService("media_session"), MediaSessionManager);
    installClickHook();
    installCoverTouchHook();
    installNativeTextVisibilityGuard();
    installIslandControlHook();
    installActiveSessionsListener();
    installTicker();
    refresh("startup");
    markInstalled();
    log(`hooks_installed version=${HOOK_VERSION} pid=${Process.id}`);
  } catch (error) {
    log(`agent_start_failed error=${error}`);
  }
});

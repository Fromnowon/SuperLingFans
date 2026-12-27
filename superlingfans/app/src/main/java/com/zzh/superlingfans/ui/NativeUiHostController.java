package com.zzh.superlingfans.ui;

import android.app.Activity;
import android.app.Dialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.graphics.Color;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.text.TextUtils;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.Switch;
import android.widget.TextView;
import android.widget.Toast;

import com.zzh.superlingfans.BuildConfig;
import com.zzh.superlingfans.disclaimer.DisclaimerCleanupCoordinator;
import com.zzh.superlingfans.runtime.SuperLingFansRuntime;
import com.zzh.superlingfans.startup.SuperLingFansGuardianService;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.function.Consumer;

/** 管理界面完全由 Android View 构成；业务仍只通过既有命令和 Runtime 执行。 */
public final class NativeUiHostController {
    static final List<String> GROUPS = Arrays.asList("应用与多窗口", "地图与导航", "界面与弹窗",
            "车辆功能与状态", "方向盘与按键", "语音与小菱", "网络与外设", "权限与维护");
    static final String GROUP_PERIPHERALS = "外设与钥匙";
    static final String FEATURE_BLE_KEY = "lingfen_ble_key";
    static final List<String> ATTENTION = Arrays.asList("FAILED", "SCRIPT_UNAVAILABLE",
            "PROCESS_RESTART_REQUIRED", "SYSTEM_RESTART_REQUIRED",
            "CLEAR_PENDING", "RESTORE_PENDING", "RESTART_REQUIRED", "WAITING_PROCESS",
            "RUNTIME_PRESENT", "RUNTIME_MISMATCH", "HANDOFF_PENDING", "RESUME_CONFIRMATION_REQUIRED",
            "CLEAR_REQUIRED", "REBOOT_REQUIRED", "WAITING_CONNECTION", "WAITING_TARGET", "STALE", "PENDING",
            "RUNNING_PARTIAL", "RESTARTING", "CLEARING", "RESTART_FAILED", "CLEAR_FAILED", "REAPPLY_REQUIRED",
            "VERIFICATION_FAILED", "INJECTOR_MISSING", "BLOCKED_PENDING_USER_ACTION", "INCOMPATIBLE");

    final Activity activity;
    final SuperLingFansRuntime runtime;
    final Handler main = new Handler(Looper.getMainLooper());
    final ExecutorService worker = Executors.newSingleThreadExecutor(r -> {
        Thread t = new Thread(r, "slf-native-ui"); t.setDaemon(true); return t;
    });
    final NativeCommandRouter router;
    final Map<String, Consumer<JSONObject>> callbacks = new ConcurrentHashMap<>();
    final AtomicBoolean refreshQueued = new AtomicBoolean();
    final Map<String, ScrollView> scrolls = new HashMap<>();
    final Map<String, Integer> scrollPositions = new HashMap<>();
    final VehicleWindowController windowController;
    final Runnable openDisclaimer;
    final SuperLingFansRuntime.StateListener runtimeListener = snapshot -> requestRender();
    NativeViews ui;
    NativeFeatureEditors editors;
    BleKeyPanel bleKeyPanel;
    FrameLayout root;
    LinearLayout page;
    JSONObject state = new JSONObject();
    List<JSONObject> features = Collections.emptyList();
    String category = "overview", selectedId = "", lastRender = "";
    boolean destroyed, visible, compact;
    volatile boolean refreshAgain;
    Dialog dialog;
    Runnable dialogCleanup;
    Runnable dialogRefresh;
    /** 弹窗底部固定操作区：不参与正文滚动，重绘时清空重建。 */
    LinearLayout dialogFooter;
    long pageStartedAt;
    String activeMutation = "";

    public NativeUiHostController(Activity activity, SuperLingFansRuntime runtime,
                                  VehicleWindowController windowController, Runnable openDisclaimer) {
        this.activity = activity; this.runtime = runtime;
        this.windowController = windowController; this.openDisclaimer = openDisclaimer;
        ui = new NativeViews(activity);
        router = new NativeCommandRouter(activity, runtime, new NativeCommandRouter.HostActions() {
            @Override public void openDisclaimer() { main.post(openDisclaimer); }
            @Override public JSONObject disableAndClear() {
                return DisclaimerCleanupCoordinator.run(activity.getApplicationContext());
            }
        });
        router.setCommandResultDispatcher((id, result) -> complete(id, parse(result)));
    }

    public void initialize() {
        pageStartedAt = android.os.SystemClock.elapsedRealtime();
        root = new FrameLayout(activity);
        root.setTag("native-root");
        page = ui.column();
        root.addView(page, new FrameLayout.LayoutParams(-1, -1));
        activity.setContentView(root);
        windowController.configureContentInsets(page);
        editors = new NativeFeatureEditors(this);
        bleKeyPanel = new BleKeyPanel(this);
        page.addOnLayoutChangeListener((v, l, t, r, b, ol, ot, or, ob) -> {
            boolean small = (r - l) / activity.getResources().getDisplayMetrics().density < 1500;
            if (compact != small) { compact = small; lastRender = ""; render(); }
        });
        render();
        runtime.addStateListener(runtimeListener);
        SuperLingFansGuardianService.start(activity, SuperLingFansGuardianService.REASON_ACTIVITY_OPEN);
        runtime.recordSystemLog(com.zzh.superlingfans.runtime.PluginDiagnosticLogStore.Level.NORMAL,
                "页面", "已打开原生管理页面");
        requestRender();
    }

    public FrameLayout contentRoot() { return root; }
    public View contentView() { return page; }

    public void onResume() { visible = true; requestRender(); }
    public void onPause() {
        visible = false;
        if (editors != null) editors.stopCapture();
    }
    public void onConfigurationChanged() {
        closeDialog();
        ui = new NativeViews(activity);
        if (bleKeyPanel != null) bleKeyPanel.invalidateTheme();
        lastRender = ""; render(); requestRender();
    }

    public boolean handleBack() {
        if (dialog != null && dialog.isShowing()) { dialog.cancel(); return true; }
        if (!"overview".equals(category)) { selectCategory("overview"); return true; }
        return false;
    }

    public void destroy() {
        destroyed = true; visible = false;
        closeDialog();
        if (bleKeyPanel != null) bleKeyPanel.destroy();
        main.removeCallbacksAndMessages(null);
        runtime.removeStateListener(runtimeListener);
        router.shutdown(); worker.shutdownNow(); callbacks.clear();
    }

    void requestRender() {
        if (destroyed || !visible) return;
        if (!refreshQueued.compareAndSet(false, true)) { refreshAgain = true; return; }
        worker.execute(() -> {
            JSONObject nextState = parse(runtime.getStateJson());
            JSONArray catalog = array(runtime.getFeatureCatalogJson());
            main.post(() -> {
                refreshQueued.set(false);
                if (destroyed) return;
                state = nextState;
                List<JSONObject> next = new ArrayList<>();
                for (int i = 0; i < catalog.length(); i++) {
                    JSONObject f = catalog.optJSONObject(i);
                    // 只展示本车真正支持的插件；不支持的直接隐藏，避免用户开启后无效。
                    if (f != null && f.optBoolean("supported")) next.add(f);
                }
                features = next;
                String signature = nextState + catalog.toString() + activeMutation;
                if (!signature.equals(lastRender)) { lastRender = signature; render(); }
                if (dialogRefresh != null) dialogRefresh.run();
                if (refreshAgain) { refreshAgain = false; requestRender(); }
            });
        });
    }

    void command(String action, JSONObject payload, Consumer<JSONObject> callback) {
        if (destroyed) return;
        String id = UUID.randomUUID().toString();
        callbacks.put(id, callback == null ? result -> {} : callback);
        worker.execute(() -> {
            NativeCommand cmd = NativeCommand.find(action);
            if (cmd == null) { complete(id, obj("ok", false, "message", "不支持该操作")); return; }
            String request = obj("apiVersion", 1, "requestId", id, "payload", payload).toString();
            String result = NativeCommandRouter.supportsAsyncCommand(cmd)
                    ? router.executeAsync(action, request)
                    : cmd.mutating ? router.execute(action, request) : router.query(action, request);
            JSONObject parsed = parse(result);
            if (!"PENDING".equals(parsed.optString("code"))) complete(id, parsed);
        });
    }

    private void complete(String id, JSONObject result) {
        Consumer<JSONObject> callback = callbacks.remove(id);
        main.post(() -> {
            if (destroyed) return;
            if (callback != null) callback.accept(result);
            requestRender();
        });
    }

    void mutate(String action, JSONObject payload) {
        if (!activeMutation.isEmpty()) { toast("上一操作仍在处理中"); return; }
        activeMutation = action; render();
        command(action, payload, result -> {
            activeMutation = "";
            JSONObject data = result.optJSONObject("data");
            boolean accepted = result.optBoolean("ok") && (data == null || data.optBoolean("accepted", true));
            String completion = data == null ? "" : data.optString("message");
            toast(accepted ? (completion.isEmpty() ? "请求已受理，请查看实际状态" : localizedCompletion(completion))
                    : operationFailureMessage(result));
            render();
        });
    }

    void render() {
        if (destroyed || page == null) return;
        for (Map.Entry<String, ScrollView> entry : scrolls.entrySet())
            scrollPositions.put(entry.getKey(), entry.getValue().getScrollY());
        scrolls.clear();
        if (!category.equals("overview") && !category.equals(GROUP_PERIPHERALS)) {
            JSONObject current = find(selectedId);
            if (inCategory(category).isEmpty() || current == null || !category.equals(current.optString("group"))) { category = "overview"; selectedId = ""; }
        }
        page.removeAllViews(); page.setBackgroundColor(ui.bg);
        renderHeader();
        JSONObject safety = object(state, "safetyMode");
        if (safety.optBoolean("active")) {
            LinearLayout banner = ui.row(); ui.pad(banner, 24, 6, 24, 6);
            banner.setBackgroundColor(ui.dark ? NativeViews.color("#402C2D") : NativeViews.color("#FFF3F2"));
            banner.addView(ui.label("安全模式：全部插件已暂停", 24, ui.danger, true), weight());
            banner.addView(ui.button("解除安全模式", true, () -> confirm("解除安全模式",
                    "解除后会恢复之前开启的插件。若问题再次出现，系统会再次暂停。",
                    () -> mutate("safetyMode.release", obj()))));
            page.addView(banner, new LinearLayout.LayoutParams(-1, ui.px(96)));
        }
        LinearLayout workspace = ui.row(); workspace.setGravity(Gravity.TOP);
        workspace.setTag("native-workspace"); ui.pad(workspace, 24, 16, 24, 24);
        page.addView(workspace, new LinearLayout.LayoutParams(-1, 0, 1));
        LinearLayout nav = ui.column(); ui.pad(nav, 0, 12, 0, 0);
        TextView navLabel = ui.label("功能分类", 18, ui.muted, true); ui.pad(navLabel, 10, 0, 0, 0);
        nav.addView(navLabel); ui.space(nav, 12);
        navButton(nav, "功能总览", "", "overview", category.equals("overview"), () -> selectCategory("overview"));
        for (String group : GROUPS) {
            List<JSONObject> items = inCategory(group);
            if (!items.isEmpty()) navButton(nav, group, String.valueOf(items.size()), group,
                    category.equals(group), () -> selectCategory(group));
        }
        navButton(nav, GROUP_PERIPHERALS, "1", GROUP_PERIPHERALS,
                category.equals(GROUP_PERIPHERALS), () -> selectCategory(GROUP_PERIPHERALS));
        workspace.addView(scroll("primary", nav), new LinearLayout.LayoutParams(ui.px(compact ? 212 : 252), -1));
        ui.gap(workspace, compact ? 20 : 24);
        if (category.equals("overview")) renderOverview(workspace);
        else if (category.equals(GROUP_PERIPHERALS)) {
            LinearLayout secondary = ui.column(); ui.pad(secondary, 12, 20, 12, 12);
            secondary.setBackground(ui.background(ui.surface, 6));
            secondary.setElevation(ui.px(1));
            secondary.addView(ui.label(GROUP_PERIPHERALS, 18, ui.muted, true)); ui.space(secondary, 12);
            navButton(secondary, "菱粉蓝牙钥匙", "", FEATURE_BLE_KEY, true, () -> selectCategory(GROUP_PERIPHERALS));
            workspace.addView(scroll("secondary-" + GROUP_PERIPHERALS, secondary),
                    new LinearLayout.LayoutParams(ui.px(compact ? 270 : 300), -1));
            ui.gap(workspace, compact ? 20 : 24);
            if (bleKeyPanel != null) bleKeyPanel.attachTo(workspace);
        } else {
            List<JSONObject> items = inCategory(category);
            if (find(selectedId) == null && !items.isEmpty()) selectedId = items.get(0).optString("id");
            LinearLayout secondary = ui.column(); ui.pad(secondary, 12, 20, 12, 12);
            secondary.setBackground(ui.background(ui.surface, 6));
            secondary.setElevation(ui.px(1));
            secondary.addView(ui.label(category, 18, ui.muted, true)); ui.space(secondary, 12);
            for (JSONObject f : items) {
                String id = f.optString("id");
                navButton(secondary, f.optString("title"), f.optBoolean("desiredEnabled") ? "●" : "",
                        id, selectedId.equals(id), () -> selectFeature(id));
            }
            workspace.addView(scroll("secondary-" + category, secondary),
                    new LinearLayout.LayoutParams(ui.px(compact ? 270 : 300), -1));
            ui.gap(workspace, compact ? 20 : 24);
            renderDetail(workspace, find(selectedId));
        }
    }

    private void renderHeader() {
        LinearLayout header = ui.row(); ui.pad(header, 28, 10, 28, 10);
        header.setTag("native-header");
        LinearLayout brand = ui.column();
        brand.addView(ui.label("超级菱粉", compact ? 30 : 32, ui.text, true)); ui.space(brand, 4);
        brand.addView(ui.label("车机增强中心", 18, ui.muted, false));
        header.addView(brand, new LinearLayout.LayoutParams(ui.px(compact ? 235 : 280), -2));
        String adb = state.optString("adbState");
        boolean connected = "connected".equalsIgnoreCase(adb);
        JSONObject device = object(state, "device");
        JSONObject profile = object(object(state, "hookRuntime"), "profile");
        String model = profile.optString("modelLabel", device.optString("modelLabel", ""));
        String version = profile.optString("display", device.optString("display", ""));
        boolean modelKnown = profile.optBoolean("known", false);
        LinearLayout connection = ui.row();
        TextView dot = ui.label("●", 15, connected ? ui.success : ui.warning, false);
        connection.addView(dot); ui.gap(connection, 10);
        TextView status = ui.label((connected ? "车机已连接" : "车机连接中"), 22,
                connected ? ui.text : ui.warning, true);
        connection.addView(status);
        if (!compact) {
            ui.gap(connection, 18);
            String metaLabel = modelKnown ? model : "识别中";
            TextView metadata = ui.label(metaLabel + (version.isEmpty() ? "" : " · " + version),
                    18, ui.muted, false);
            metadata.setMaxWidth(ui.px(260)); metadata.setMaxLines(1); metadata.setEllipsize(TextUtils.TruncateAt.END);
            connection.addView(metadata);
        }
        TextView edition = ui.label("独立版", 18, ui.success, true);
        edition.setGravity(Gravity.CENTER);
        edition.setMinHeight(ui.px(76));
        ui.pad(edition, 12, 0, 12, 0);
        ui.gap(connection, 18); connection.addView(edition);
        header.addView(connection, weight()); ui.gap(header, compact ? 10 : 18);
        header.addView(ui.button("设置", false, this::showSettings)); ui.gap(header, 12);
        NativeViews.ActionButton refresh = ui.button(activeMutation.equals("device.refresh") ? "正在刷新…" : "刷新状态",
                false, () -> mutate(connected ? "device.refresh" : "connection.connect", obj()));
        refresh.setEnabled(activeMutation.isEmpty()); header.addView(refresh);
        page.addView(header, new LinearLayout.LayoutParams(-1, ui.px(96)));
    }

    private boolean profileKnown() {
        return object(object(state, "hookRuntime"), "profile").optBoolean("known", false);
    }

    private void renderOverview(LinearLayout parent) {
        if (android.os.SystemClock.elapsedRealtime() - pageStartedAt < 20_000
                && !profileKnown()) {
            LinearLayout loading = ui.column();
            loading.setTag("native-overview-loading");
            loading.addView(ui.label("正在识别车机…", 30, ui.text, true)); ui.space(loading, 12);
            loading.addView(ui.label("车机连接完成后会自动加载可用功能", 20, ui.muted, false));
            LinearLayout.LayoutParams loadingParams = new LinearLayout.LayoutParams(-1, -1);
            loadingParams.topMargin = ui.px(48);
            parent.addView(loading, loadingParams);
            requestRender();
            return;
        }
        LinearLayout overview = ui.column(); overview.setTag("native-overview");
        parent.addView(overview, new LinearLayout.LayoutParams(0, -1, 1));
        LinearLayout heading = ui.row(); ui.pad(heading, 0, 8, 0, 24);
        LinearLayout title = ui.column();
        title.addView(ui.label("状态总览", 32, ui.text, true)); ui.space(title, 12);
        LinearLayout stats = ui.row();
        int[] counts = {features.size(), enabled().size(), attention().size()};
        String[] captions = {"可用功能", "已开启", "需要处理"};
        for (int i = 0; i < counts.length; i++) {
            if (i > 0) ui.gap(stats, compact ? 15 : 22);
            stats.addView(ui.label(String.valueOf(counts[i]), 28,
                    i == 2 && counts[i] > 0 ? ui.warning : ui.text, true)); ui.gap(stats, 6);
            stats.addView(ui.label(captions[i], 18,
                    i == 2 && counts[i] > 0 ? ui.warning : ui.muted, false));
        }
        title.addView(stats);
        heading.addView(title, weight());
        renderInjector(heading);
        overview.addView(heading, new LinearLayout.LayoutParams(-1, ui.px(124)));
        LinearLayout columns = ui.row(); columns.setGravity(Gravity.TOP); columns.setTag("overview-columns");
        overview.addView(columns, new LinearLayout.LayoutParams(-1, 0, 1));
        columns.addView(overviewCard(false), new LinearLayout.LayoutParams(0, -1, 1));
        ui.gap(columns, compact ? 20 : 24);
        columns.addView(overviewCard(true), new LinearLayout.LayoutParams(0, -1, 1));
    }

    private void renderInjector(LinearLayout heading) {
        JSONObject injector = object(state, "injector");
        String status = injector.optString("state", "WAITING_CONNECTION");
        String action = injector.optString("action", "REFRESH");
        boolean busy = action.equals("NONE") || Arrays.asList("CHECKING", "DOWNLOADING",
                "VERIFYING", "INSTALLING").contains(status);
        LinearLayout band = ui.row(); band.setTag("injector-status"); ui.pad(band, 0, 8, 0, 8);
        LinearLayout copy = ui.column();
        copy.addView(ui.label("lingfans 超级插件", 22, ui.text, true)); ui.space(copy, 8);
        TextView injectorState = ui.label("● " + injectorLabel(status)
                + (status.equals("READY") ? " · " + injector.optString("installedVersion") : ""),
                18, status.equals("FAILED") ? ui.danger : ui.muted, false);
        injectorState.setMaxLines(2);
        android.text.SpannableString styledState = new android.text.SpannableString(injectorState.getText());
        styledState.setSpan(new android.text.style.ForegroundColorSpan(status.equals("READY") ? ui.success : status.equals("FAILED") ? ui.danger : ui.warning), 0, 1, 0);
        styledState.setSpan(new android.text.style.RelativeSizeSpan(.65f), 0, 1, 0);
        injectorState.setText(styledState); copy.addView(injectorState);
        band.addView(copy, weight()); ui.gap(band, 18);
        int progress = injector.optInt("progressPercent");
        boolean indefinite = status.equals("CHECKING") || progress <= 0;
        String label = busy ? (status.equals("CHECKING") ? "正在检测…"
                : injectorLabel(status) + (indefinite ? "…" : " " + progress + "%"))
                : action.equals("INSTALL") ? "安装" : action.equals("UPDATE") ? "更新"
                : action.equals("RETRY") ? "重试" : "重新检测";
        NativeViews.ActionButton button = ui.button(label, true, () -> mutate(
                action.equals("REFRESH") ? "injector.refresh" : "injector.install", obj()));
        button.setTag("injector-action"); button.progress(label, busy, indefinite, progress);
        band.addView(button, new LinearLayout.LayoutParams(ui.px(164), ui.px(76)));
        heading.addView(band, new LinearLayout.LayoutParams(ui.px(compact ? 410 : 460), -2));
    }

    private View overviewCard(boolean needsAttention) {
        List<JSONObject> list = needsAttention ? attention() : enabled();
        LinearLayout card = ui.column(); card.setTag(needsAttention ? "overview-attention" : "overview-enabled");
        card.setBackground(ui.background(ui.surface, 6)); card.setElevation(ui.px(1)); card.setClipToOutline(true);
        LinearLayout head = ui.row(); ui.pad(head, 26, 0, 26, 0);
        head.addView(ui.label(needsAttention ? "△" : "✓", 25, needsAttention ? ui.warning : ui.success, false));
        ui.gap(head, 12); head.addView(ui.label(needsAttention ? "需要处理" : "已开启功能",
                24, ui.text, true));
        ui.gap(head, 12); TextView number = ui.label(String.valueOf(list.size()), 18,
                needsAttention ? ui.warning : ui.text, true);
        ui.pad(number, 8, 5, 8, 5); number.setBackground(ui.background(needsAttention ? NativeViews.color(ui.dark ? "#3B301D" : "#FBF3E2") : ui.raised, 4)); head.addView(number);
        card.addView(head, new LinearLayout.LayoutParams(-1, ui.px(84))); card.addView(ui.divider());
        LinearLayout content = ui.column(); ui.pad(content, compact ? 20 : 26, 0, compact ? 20 : 26, 0);
        if (list.isEmpty()) {
            content.setGravity(Gravity.CENTER);
            TextView icon = ui.label("✓", 29, ui.success, false); icon.setGravity(Gravity.CENTER);
            icon.setBackground(ui.background(NativeViews.color(ui.dark ? "#21372B" : "#E7F6F1"), 32));
            LinearLayout.LayoutParams iconParams = new LinearLayout.LayoutParams(ui.px(64), ui.px(64));
            iconParams.gravity = Gravity.CENTER_HORIZONTAL; content.addView(icon, iconParams); ui.space(content, 18);
            TextView emptyTitle = ui.label(needsAttention ? "当前无需处理" : "还没有开启的功能", 24, ui.text, true);
            emptyTitle.setGravity(Gravity.CENTER); content.addView(emptyTitle); ui.space(content, 10);
            TextView emptyMessage = ui.label(needsAttention ? "当前运行状态正常。" : "从左侧分类选择你需要的功能。", 20, ui.muted, false);
            emptyMessage.setGravity(Gravity.CENTER); content.addView(emptyMessage);
        } else for (JSONObject f : list) {
            LinearLayout row = ui.row(); ui.pad(row, 0, needsAttention ? 22 : 16, 0, needsAttention ? 22 : 16);
            LinearLayout copy = ui.column();
            copy.addView(ui.label(f.optString("title"), 24, ui.text, true)); ui.space(copy, 6);
            copy.addView(ui.label(needsAttention ? f.optString("message", stateLabel(f))
                    : "超级菱粉独立管理", 20, ui.muted, false));
            row.addView(copy, weight()); ui.gap(row, 18);
            String id = f.optString("id");
            if (needsAttention) row.addView(ui.button("查看处理", true, () -> selectFeature(id)));
            else {
                TextView status = ui.label(stateLabel(f) + " ›", 22, tone(f), false);
                status.setMaxWidth(ui.px(compact ? 180 : 280)); status.setMaxLines(2); row.addView(status);
                ui.clickable(row, Color.TRANSPARENT, 0, () -> selectFeature(id));
            }
            row.setMinimumHeight(ui.px(needsAttention ? 122 : 112));
            content.addView(row); content.addView(ui.divider());
        }
        card.addView(scroll(needsAttention ? "attention" : "enabled", content), new LinearLayout.LayoutParams(-1, 0, 1));
        return card;
    }

    private void renderDetail(LinearLayout parent, JSONObject f) {
        LinearLayout detail = ui.column(); detail.setTag("native-feature-detail");
        detail.setBackground(ui.background(ui.surface, 6));
        detail.setElevation(ui.px(1));
        detail.setClipToOutline(true);
        ui.pad(detail, compact ? 22 : 32, compact ? 20 : 28, compact ? 22 : 32, compact ? 16 : 22);
        parent.addView(detail, new LinearLayout.LayoutParams(0, -1, 1));
        if (f == null) { detail.addView(ui.label("正在确认适用功能", 28, ui.text, true)); return; }
        LinearLayout heading = ui.column(); heading.setTag("feature-heading"); ui.pad(heading, 0, 0, 0, 18);
        LinearLayout title = ui.row(); title.setMinimumHeight(ui.px(76)); title.setGravity(Gravity.CENTER_VERTICAL);
        TextView featureTitle = ui.label(f.optString("title"), 32, ui.text, true); featureTitle.setTag("feature-title");
        title.addView(featureTitle, weight()); ui.gap(title, 16);
        LinearLayout statusBox = ui.row(); statusBox.setGravity(Gravity.CENTER_VERTICAL);
        statusBox.addView(ui.label("●", 14, ui.control, false)); ui.gap(statusBox, 8);
        int stateColor = f.optString("state").equals("RUNNING") ? ui.accent : tone(f);
        TextView status = ui.label(stateLabel(f), 22, stateColor, true); status.setMaxWidth(ui.px(220));
        status.setMaxLines(2); statusBox.addView(status);
        if (showFeatureToggle(f)) { ui.gap(statusBox, 10); statusBox.addView(featureToggle(f)); }
        title.addView(statusBox);
        heading.addView(title);
        String intro = f.optString("intro", f.optString("description"));
        if (!intro.isEmpty()) {
            ui.space(heading, 10);
            heading.addView(ui.label(intro, 20, ui.muted, false));
        }
        detail.addView(heading, new LinearLayout.LayoutParams(-1, -2));
        LinearLayout content = ui.column(); ui.pad(content, 0, 0, 0, 0);
        LinearLayout access = ui.column(); access.setTag("feature-context");
        ui.pad(access, 20, 16, 20, 16);
        access.setBackground(ui.background(ui.dark ? NativeViews.color("#202A36") : NativeViews.color("#F4F8FF"), 6));
        LinearLayout accessHeader = ui.row(); access.addView(accessHeader, new LinearLayout.LayoutParams(-1, -2));
        accessHeader.setMinimumHeight(ui.px(44));
        LinearLayout accessCopy = ui.column();
        accessCopy.addView(ui.label("运行方式", 16, ui.muted, false));
        ui.space(accessCopy, 6);
        accessCopy.addView(ui.label("独立运行 · 本地插件", 22, ui.text, true));
        accessHeader.addView(accessCopy, weight());
        renderActions(access, accessHeader, f);
        content.addView(access); ui.space(content, 22);
        if (!f.optString("message").isEmpty() && !f.optString("message").equals(stateLabel(f)) && !f.optString("state").equals("RUNNING")) {
            content.addView(ui.label(f.optString("message"), 18, tone(f), false)); ui.space(content, 18);
        }
        JSONArray highlights = f.optJSONArray("highlights");
        if (highlights != null && highlights.length() > 0) {
            content.addView(ui.label("功能说明", 16, ui.muted, false)); ui.space(content, 10);
            LinearLayout chips = ui.row(); chips.setGravity(Gravity.TOP);
            for (int i = 0; i < highlights.length(); i++) {
                if (i > 0) ui.gap(chips, 28);
                TextView chip = ui.label("✓  " + highlights.optString(i), 18, ui.text, false);
                chips.addView(chip);
            }
            content.addView(chips); ui.space(content, 20);
        }
        String bestFor = f.optString("bestFor");
        if (!bestFor.isEmpty()) {
            LinearLayout fit = ui.row(); fit.setGravity(Gravity.TOP);
            fit.addView(ui.label("适合", 18, ui.text, true)); ui.gap(fit, 10);
            fit.addView(ui.label(bestFor, 18, ui.muted, false), weight());
            content.addView(fit); ui.space(content, 18);
        }
        String notice = f.optString("notice");
        if (!notice.isEmpty()) {
            LinearLayout tip = ui.row(); tip.setGravity(Gravity.CENTER_VERTICAL);
            ui.pad(tip, 14, 10, 14, 10);
            tip.setBackground(ui.background(ui.dark ? NativeViews.color("#3A3222") : NativeViews.color("#FFF8E8"), 4));
            tip.addView(ui.label("!", 16, ui.warning, true)); ui.gap(tip, 8);
            tip.addView(ui.label(notice, 16, ui.warning, false), weight());
            content.addView(tip); ui.space(content, 18);
        }
        if ("location_compare_panel".equals(f.optString("controlType"))) {
            // 效果示意图直接嵌在介绍页里，不单独弹窗
            LinearLayout panel = ui.column();
            LocationComparePanel.render(ui, content.getContext(), panel, f);
            content.addView(panel);
            ui.space(content, 18);
        }
        detail.addView(scroll("detail-" + selectedId, content), new LinearLayout.LayoutParams(-1, 0, 1));
    }

    private boolean showFeatureToggle(JSONObject f) {
        return !f.optString("controlType").equals("mode_selector");
    }

    Switch featureToggle(JSONObject f) {
        boolean saved = f.optBoolean("desiredEnabled");
        Switch toggle = ui.vehicleSwitch("", saved); toggle.setTag("feature-toggle");
        toggle.setContentDescription((saved ? "关闭" : "开启") + f.optString("title"));
        toggle.setEnabled(!featureBusy(f) && f.optBoolean("supported"));
        toggle.setOnCheckedChangeListener((button, checked) -> {
            if (checked == saved) return;
            // 请求/确认不等于已保存。状态回读前保留权威值，取消弹层无需纠正假开关。
            button.setChecked(saved);
            toggleFeature(f, checked);
        });
        return toggle;
    }

    private boolean featureBusy(JSONObject f) {
        return f.optBoolean("applying") || object(state, "pendingFeatureOperations").has(f.optString("id"))
                || !activeMutation.isEmpty();
    }

    private void renderActions(LinearLayout actions, LinearLayout accessHeader, JSONObject f) {
        String id = f.optString("id");
        boolean busy = featureBusy(f);
        String actual = f.optString("actualLabel").trim();
        if (!busy && !actual.isEmpty() && !actual.equals(stateLabel(f)) && !actual.equals(f.optString("message"))) {
            ui.space(actions, 8); actions.addView(ui.label(actual, 20, tone(f), false));
        }
        LinearLayout row = ui.row(); row.setTag("feature-actions"); row.setGravity(Gravity.END | Gravity.CENTER_VERTICAL);
        String type = f.optString("controlType");
        if (type.endsWith("_dialog")) {
            NativeViews.ActionButton config = ui.button(type.equals("app_select_dialog") ? "选择应用" : "配置", true, () -> editors.open(f));
            config.setEnabled(!busy); row.addView(config); ui.gap(row, 14);
        }
        if (id.equals("steering_key_hook")) {
            NativeViews.ActionButton mapping = ui.button("管理映射", true, editors::steering);
            mapping.setEnabled(!busy); row.addView(mapping); ui.gap(row, 14);
        }
        if (f.optBoolean("desiredEnabled")) {
            NativeViews.ActionButton reapply = ui.button("重新应用", false, () -> lifecycle(f, "REAPPLY")); reapply.setEnabled(!busy); row.addView(reapply); ui.gap(row, 14);
        } else if (f.optBoolean("restoreAvailable")) {
            NativeViews.ActionButton clear = ui.button("清除当前效果", false, () -> lifecycle(f, "CLEAR")); clear.setEnabled(!busy); row.addView(clear); ui.gap(row, 14);
        }
        if (row.getChildCount() > 0) { row.removeViewAt(row.getChildCount() - 1); accessHeader.addView(row); }
        if (type.equals("mode_selector") || type.equals("toggle_mode_selector")) {
            ui.space(actions, 14); LinearLayout modes = ui.row(); actions.addView(modes);
            JSONArray options = f.optJSONArray("options");
            if (options != null) for (int i = 0; i < options.length(); i++) {
                JSONObject option = options.optJSONObject(i); if (option == null) continue;
                NativeViews.ActionButton mode = ui.button(option.optString("label"),
                        option.optString("value").equals(f.optString("selectedValue")), () -> saveValue(f, option.optString("value")));
                mode.setEnabled(!busy); modes.addView(mode, new LinearLayout.LayoutParams(0, ui.px(76), 1)); ui.gap(modes, 8);
            }
        }
        if (type.equals("range_slider") && !id.equals("systemui_navbar_white_hook")) editors.range(actions, f, busy);
        if ("SCRIPT_UNAVAILABLE".equals(f.optString("state"))) {
            ui.space(actions, 12); // 这个状态通常会自己恢复，按钮只作兜底，不做主按钮
            actions.addView(ui.button("还没完成？立即重试", false, () -> mutate("feature.prepare.retry", obj("featureId", id))));
        }
    }

    void toggleFeature(JSONObject f, boolean enabled) {
        if (!enabled) { lifecycle(f, "CLEAR"); return; }
        String type = f.optString("controlType");
        if (type.endsWith("_dialog") && !type.equals("toggle_options_dialog")) {
            String saved = f.optString("selectedValue");
            if (!saved.isEmpty() && !saved.equals("off") && !saved.equals("none")) saveValue(f, saved); else editors.open(f); return;
        }
        if (type.equals("range_slider")) { saveValue(f, f.optString("initialValue", "10")); return; }
        if (f.optString("lifecycleScope").equals("BLUETOOTH_STACK_RESTART")) {
            confirm("启用并切换蓝牙模式", "手机通话和媒体蓝牙会暂时不可用，关闭此功能后将自动恢复。",
                    () -> mutate("feature.enable", obj("featureId", f.optString("id"), "enabled", true)));
        } else mutate("feature.enable", obj("featureId", f.optString("id"), "enabled", true));
    }

    void lifecycle(JSONObject f, String action) {
        mutate(action.equals("REAPPLY") ? "feature.reapply" : "feature.disableAndClear",
                obj("featureId", f.optString("id")));
    }

    void saveValue(JSONObject f, String value) {
        if (value.equals("off") && !f.optString("controlType").equals("toggle")) {
            mutate("feature.value.set", obj("featureId", f.optString("id"), "value", value));
            return;
        }
        if (f.optString("lifecycleScope").equals("BLUETOOTH_STACK_RESTART")) {
            confirm("切换蓝牙模式", "切换会重启蓝牙服务，连接可能短暂中断。",
                    () -> mutate("feature.value.set", obj("featureId", f.optString("id"), "value", value)));
        } else mutate("feature.value.set", obj("featureId", f.optString("id"), "value", value));
    }

    private void showSettings() {
        LinearLayout body = dialog("设置");
        body.addView(ui.label("超级菱粉 " + BuildConfig.VERSION_NAME, 24, ui.text, true));
        ui.space(body, 6);
        body.addView(ui.label("原生 Android 界面", 20, ui.body, false));
        ui.space(body, 14);
        settingsArea(body, "应用与诊断", false);
        settingsGrid(body,
                ui.button("导出日志", true, this::showDiagnosticExport));
        settingsArea(body, "显示与车型", true);
        settingsGrid(body,
                ui.button("车型设置", false, editors::vehicle),
                ui.button("界面避让", false, this::showDisplayInsets));
        settingsArea(body, "诊断与帮助", true);
        settingsGrid(body,
                ui.button("免责声明", false, () -> { closeDialog(); openDisclaimer.run(); }));
        settingsArea(body, "维护", true);
        settingsGrid(body,
                ui.button("停用并清理", false, () -> confirm("停用并清理",
                        "将关闭全部独立插件并按现有流程清理。部分效果需要重启车机才能恢复。",
                        () -> mutate("app.disableAndClear", obj()))));
    }

    /** 设置页区域标题：只靠留白和小标题分组，不画分隔线。 */
    private void settingsArea(LinearLayout parent, String title, boolean gap) {
        if (gap) ui.space(parent, 20);
        parent.addView(ui.label(title, 20, ui.muted, true));
        ui.space(parent, 10);
    }

    /** 两栏等宽按钮：大屏上单列按钮会拉到上千 dp，两栏刚好；最后一个落单时右侧留空保持列宽。 */
    private void settingsGrid(LinearLayout parent, View... buttons) {
        for (int start = 0; start < buttons.length; start += 2) {
            LinearLayout row = ui.row();
            row.addView(buttons[start], new LinearLayout.LayoutParams(0, -2, 1));
            ui.gap(row, 14);
            if (start + 1 < buttons.length) row.addView(buttons[start + 1], new LinearLayout.LayoutParams(0, -2, 1));
            else row.addView(new View(activity), new LinearLayout.LayoutParams(0, ui.px(1), 1));
            if (start > 0) ui.space(parent, 10);
            parent.addView(row, new LinearLayout.LayoutParams(-1, -2));
        }
    }

    /** 左侧避让：默认跟随车型（F510C 90dp、其它 0），可手动覆盖并立即生效。 */
    private static final int[] LEFT_INSET_OPTIONS_DP = {-1, 0, 30, 60, 90, 120, 150, 200};

    private void showDisplayInsets() {
        LinearLayout body = dialog("界面避让");
        int autoDp = VehicleWindowInsetsPolicy.autoLeftInsetDp(
                Build.VERSION.SDK_INT, DisplayInsetStore.readCarModel(activity));
        body.addView(ui.label("车机左侧系统栏会盖住页面。没有原车左侧栏的车机保持 0；"
                + "左侧被遮挡时调到刚好不遮住。", 17, ui.muted, false));
        ui.space(body, 14);
        LinearLayout choices = ui.row();
        body.addView(choices);
        final int[] selected = {DisplayInsetStore.overrideLeftInsetDp(activity)};
        final Runnable[] renderChoices = new Runnable[1];
        renderChoices[0] = () -> {
            choices.removeAllViews();
            for (int option : LEFT_INSET_OPTIONS_DP) {
                NativeViews.ActionButton item = ui.button(option < 0 ? "自动" : option + "dp",
                        option == selected[0], () -> {
                            selected[0] = option;
                            DisplayInsetStore.setLeftInsetDp(activity, option);
                            windowController.refreshContentInsets(contentView());
                            renderChoices[0].run();
                            toast(option < 0 ? "已跟随车型自动避让"
                                    : "左侧避让已设为 " + option + "dp");
                        });
                choices.addView(item);
                ui.gap(choices, 10);
            }
            if (choices.getChildCount() > 0) choices.removeViewAt(choices.getChildCount() - 1);
        };
        renderChoices[0].run();
        ui.space(body, 16);
        body.addView(ui.label("自动值：本机 " + autoDp + "dp", 17, ui.muted, false));
    }

    /** 现象选择：既给作者归档，也直接决定日志包里优先抓哪类证据。 */
    private static final String[][] LOG_SYMPTOMS = {
            {"no_effect", "功能没反应"}, {"keys", "按键不对"}, {"reboot", "系统重启"},
            {"lag", "卡顿"}, {"other", "其它"}};

    private void showDiagnosticExport() {
        final String[] symptom = {LOG_SYMPTOMS[0][0]};
        LinearLayout body = dialog("导出诊断日志");
        body.addView(ui.label("遇到什么问题？", 22, ui.text, true));
        ui.space(body, 12);
        LinearLayout choices = ui.row();
        body.addView(choices);
        final Runnable[] renderChoices = new Runnable[1];
        renderChoices[0] = () -> {
            choices.removeAllViews();
            for (String[] choice : LOG_SYMPTOMS) {
                NativeViews.ActionButton item = ui.button(choice[1], choice[0].equals(symptom[0]), () -> {
                    symptom[0] = choice[0];
                    renderChoices[0].run();
                });
                choices.addView(item);
                ui.gap(choices, 10);
            }
            if (choices.getChildCount() > 0) choices.removeViewAt(choices.getChildCount() - 1);
        };
        renderChoices[0].run();
        ui.space(body, 18);
        EditText note = editors.input(body, "补充说明（可不填，最多 256 字）", "", false);
        ui.space(body, 16);
        body.addView(ui.label("日志仅保存在本机应用目录，可随时导出后分享。包含最近运行记录、"
                + "车机日志、插件状态和车型环境信息。", 18, ui.muted, false));
        ui.space(body, 20);
        TextView status = ui.label("", 18, ui.muted, false);
        body.addView(status);
        ui.space(body, 12);
        final NativeViews.ActionButton[] exportRef = new NativeViews.ActionButton[1];
        NativeViews.ActionButton exportButton = ui.button("导出", true, () -> {
            String text = note.getText() == null ? "" : note.getText().toString().trim();
            if (text.length() > 256) text = text.substring(0, 256);
            exportRef[0].setEnabled(false);
            exportRef[0].progress("正在采集并导出…", true, true, 0);
            status.setText("正在采集车机日志，通常需要几秒。");
            command("diagnostic.export", obj("symptom", symptom[0], "note", text),
                    result -> showDiagnosticExportResult(body, result));
        });
        exportRef[0] = exportButton;
        body.addView(exportButton);
    }

    private void showDiagnosticExportResult(LinearLayout body, JSONObject result) {
        JSONObject data = object(result, "data");
        body.removeAllViews();
        if (!result.optBoolean("ok")) {
            body.addView(ui.label("导出失败", 26, ui.danger, true));
            ui.space(body, 12);
            body.addView(ui.label(operationFailureMessage(result), 20, ui.text, false));
            String localPath = data.optString("localPath");
            if (!localPath.isEmpty()) {
                ui.space(body, 12);
                body.addView(ui.label("本地备份：" + localPath, 18, ui.muted, false));
                ui.space(body, 12);
                body.addView(ui.button("复制本地路径", false,
                        () -> copyToClipboard("日志路径", localPath)));
            }
            ui.space(body, 20);
            body.addView(ui.button("重新导出", true, this::showDiagnosticExport));
            return;
        }
        String localPath = data.optString("localPath");
        body.addView(ui.label("已导出到本地", 26, ui.text, true));
        ui.space(body, 12);
        body.addView(ui.label("文件：" + localPath, 20, ui.text, false));
        ui.space(body, 8);
        body.addView(ui.label("日志已保存到本机应用目录。", 18, ui.muted, false));
        int failedSections = data.optInt("failedSections");
        if (failedSections > 0) {
            ui.space(body, 12);
            body.addView(ui.label("有 " + failedSections + " 项现场信息没取到（"
                    + data.optJSONArray("failedSectionNames") + "），已记录在包内。",
                    18, ui.muted, false));
        }
        ui.space(body, 20);
        body.addView(ui.button("复制本地路径", true, () -> copyToClipboard("日志路径", localPath)));
    }

    private void copyToClipboard(String label, String value) {
        if (value == null || value.isEmpty()) { toast("没有可复制的内容"); return; }
        ((ClipboardManager) activity.getSystemService(Context.CLIPBOARD_SERVICE))
                .setPrimaryClip(ClipData.newPlainText(label, value));
        toast("已复制");
    }

    LinearLayout dialog(String title) {
        closeDialog();
        Dialog next = new Dialog(activity); next.requestWindowFeature(Window.FEATURE_NO_TITLE);
        dialog = next;
        LinearLayout surface = ui.column(); ui.pad(surface, 28, 24, 28, 24); surface.setBackground(ui.background(ui.surface, 6));
        LinearLayout head = ui.row(); head.addView(ui.label(title, 32, ui.text, true), weight());
        head.addView(ui.button("关闭", false, this::closeDialog)); surface.addView(head); ui.space(surface, 20);
        LinearLayout content = ui.column();
        // 上下留白让滚动时卡片不贴窗边；右侧留出滚动条宽度，
        // 避免卡片描边被滚动条压住、看起来像被裁掉一角。
        ui.pad(content, 0, 2, 14, 20);
        surface.addView(ui.scroll(content), new LinearLayout.LayoutParams(-1, 0, 1));
        // 主操作固定在弹窗底部：正文再长也不用滑到底才能保存。
        dialogFooter = ui.column();
        ui.pad(dialogFooter, 0, 0, 14, 0);
        dialogFooter.setVisibility(View.GONE);
        surface.addView(dialogFooter, new LinearLayout.LayoutParams(-1, -2));
        next.setContentView(surface);
        next.setOnDismissListener(d -> {
            if (dialog != next) return;
            Runnable cleanup = dialogCleanup; dialog = null; dialogCleanup = null; dialogRefresh = null; dialogFooter = null;
            if (cleanup != null) cleanup.run();
        });
        next.show();
        Window window = next.getWindow();
        if (window != null) {
            window.setBackgroundDrawableResource(android.R.color.transparent);
            window.setLayout(Math.min(ui.px(1040), Math.max(ui.px(600), page.getWidth() - ui.px(100))),
                    Math.min(ui.px(720), Math.max(ui.px(400), page.getHeight() - ui.px(80))));
            window.setDimAmount(.42f);
        }
        return content;
    }

    /** 取弹窗底部固定操作区；正文重绘时先清空，避免上一次的按钮残留。 */
    LinearLayout dialogFooter() {
        if (dialogFooter == null) return null;
        dialogFooter.removeAllViews();
        ui.space(dialogFooter, 14);
        dialogFooter.addView(ui.divider());
        ui.space(dialogFooter, 16);
        dialogFooter.setVisibility(View.VISIBLE);
        return dialogFooter;
    }

    void closeDialog() {
        if (dialog == null) return;
        Dialog current = dialog;
        Runnable cleanup = dialogCleanup;
        dialog = null; dialogCleanup = null; dialogRefresh = null; dialogFooter = null;
        current.setOnDismissListener(null);
        current.dismiss();
        if (cleanup != null) cleanup.run();
    }

    void confirm(String title, String message, Runnable action) {
        LinearLayout body = dialog(title); section(body, "", message, 24);
        NativeViews.ActionButton confirm = ui.button("确认", true, () -> { closeDialog(); action.run(); });
        body.addView(confirm);
    }

    void showText(String title, String message) { section(dialog(title), "", message); }

    /** 自绘选择器：替代系统 Spinner 弹窗，配色和行高跟页面保持一致。 */
    void choose(String title, List<String> labels, int selected, Consumer<Integer> onPicked) {
        if (destroyed || labels.isEmpty()) return;
        Dialog picker = new Dialog(activity);
        picker.requestWindowFeature(Window.FEATURE_NO_TITLE);
        LinearLayout surface = ui.column();
        ui.pad(surface, 24, 18, 24, 20);
        surface.setBackground(ui.background(ui.surface, 6));
        LinearLayout head = ui.row();
        head.addView(ui.label(title.isEmpty() ? "选择" : title, 26, ui.text, true), weight());
        TextView cancel = ui.label("取消", 20, ui.control, false);
        ui.pad(cancel, 14, 8, 4, 8);
        cancel.setOnClickListener(view -> picker.dismiss());
        head.addView(cancel);
        surface.addView(head);
        ui.space(surface, 12);
        LinearLayout options = ui.column();
        for (int index = 0; index < labels.size(); index++) {
            boolean chosen = index == selected;
            LinearLayout row = ui.row();
            ui.pad(row, 16, 10, 16, 10);
            row.setMinimumHeight(ui.px(76));
            row.addView(ui.label(labels.get(index), 22, chosen ? ui.accent : ui.text, chosen), weight());
            if (chosen) row.addView(ui.label("✓", 20, ui.accent, true));
            int picked = index;
            ui.clickable(row, chosen ? ui.selected : Color.TRANSPARENT, 4, 2, () -> {
                onPicked.accept(picked);
                picker.dismiss();
            });
            options.addView(row);
            ui.space(options, 2);
        }
        surface.addView(ui.scroll(options), new LinearLayout.LayoutParams(-1, 0, 1));
        picker.setContentView(surface);
        picker.setCanceledOnTouchOutside(true);
        picker.show();
        Window window = picker.getWindow();
        if (window != null) {
            window.setBackgroundDrawableResource(android.R.color.transparent);
            window.setDimAmount(.32f);
            // 行数少时贴合内容，超过上限留滚动，避免小列表撑出一个大空框。
            window.setLayout(Math.min(ui.px(720), Math.max(ui.px(460), page.getWidth() - ui.px(160))),
                    Math.min(ui.px(660), ui.px(128) + labels.size() * ui.px(78)));
        }
    }

    void section(LinearLayout parent, String title, String copy) {
        section(parent, title, copy, 20);
    }

    void section(LinearLayout parent, String title, String copy, int bodySize) {
        if (copy.isEmpty()) return;
        if (!title.isEmpty()) { parent.addView(ui.label(title, 24, ui.text, true)); ui.space(parent, 10); }
        TextView text = ui.label(copy, bodySize, ui.body, false); text.setTextIsSelectable(true); parent.addView(text); ui.space(parent, 22);
    }

    private void navButton(LinearLayout parent, String label, String count, String tag, boolean selected, Runnable action) {
        LinearLayout row = ui.row(); ui.pad(row, 14, 12, 14, 12); row.setTag("nav-" + tag);
        row.setMinimumHeight(ui.px(76)); row.setContentDescription(label);
        TextView title = ui.label(label, 24, selected ? ui.accent : ui.text, selected);
        title.setMaxLines(2); title.setEllipsize(TextUtils.TruncateAt.END); row.addView(title, weight());
        if (!count.isEmpty()) { ui.gap(row, 8); row.addView(ui.label(count, 18, count.equals("●") ? ui.control : ui.muted, false)); }
        ui.clickable(row, selected ? (GROUPS.contains(tag) || tag.equals("overview") || tag.equals(GROUP_PERIPHERALS) ?
                (ui.dark ? ui.selected : NativeViews.color("#D7E6F9")) : ui.selected) : Color.TRANSPARENT, 4, 4, action); parent.addView(row); ui.space(parent, 0);
    }

    ScrollView scroll(String key, LinearLayout content) {
        ScrollView view = ui.scroll(content); scrolls.put(key, view); view.setTag("scroll-" + key);
        int position = scrollPositions.getOrDefault(key, 0); view.post(() -> view.scrollTo(0, position)); return view;
    }

    List<JSONObject> inCategory(String value) {
        List<JSONObject> result = new ArrayList<>();
        for (JSONObject f : features) if (value.equals(f.optString("group"))) result.add(f);
        result.sort((a, b) -> Boolean.compare(b.optBoolean("desiredEnabled"), a.optBoolean("desiredEnabled")));
        return result;
    }
    JSONObject find(String id) { for (JSONObject f : features) if (id.equals(f.optString("id"))) return f; return null; }
    List<JSONObject> enabled() { List<JSONObject> values = new ArrayList<>(); for (JSONObject f : features) if (f.optBoolean("desiredEnabled")) values.add(f); return values; }
    List<JSONObject> attention() {
        List<JSONObject> values = new ArrayList<>();
        for (JSONObject f : features) {
            // 正在自动准备/恢复中的功能不算"需要处理"，等它自己完成即可
            if (f.optBoolean("applying")) continue;
            if ("PENDING".equals(f.optString("state"))) continue;
            if (ATTENTION.contains(f.optString("state"))) values.add(f);
        }
        return values;
    }
    void selectCategory(String value) {
        category = value;
        if (GROUP_PERIPHERALS.equals(value)) {
            selectedId = FEATURE_BLE_KEY;
        } else {
            List<JSONObject> list = inCategory(value);
            selectedId = list.isEmpty() ? "" : list.get(0).optString("id");
        }
        render();
    }
    void selectFeature(String id) { JSONObject f = find(id); if (f == null) return; selectedId = id; category = f.optString("group"); render(); }
    int tone(JSONObject f) { return f.optString("state").equals("RUNNING") ? ui.success : ATTENTION.contains(f.optString("state")) ? ui.warning : ui.muted; }
    static String stateLabel(JSONObject f) {
        String label = f.optString("stateLabel"); if (!label.isEmpty()) return label;
        switch (f.optString("state")) {
            case "RUNNING": return "已启用"; case "READY": case "DISABLED": return "已关闭";
            case "WAITING_PROCESS": return "等待目标应用"; case "SYSTEM_RESTART_REQUIRED": return "需重启车机";
            case "UNSUPPORTED": return "当前车机不适用"; case "FAILED": return "执行失败";
            case "SCRIPT_UNAVAILABLE": return f.optBoolean("applying") ? "正在准备文件" : "待生效";
            default: return f.optBoolean("applying") ? "正在处理" : f.optBoolean("desiredEnabled") ? "待生效" : "已关闭";
        }
    }
    static String injectorLabel(String value) {
        switch (value) {
            case "READY": return "可使用"; case "CHECKING": return "检查中"; case "NOT_INSTALLED": return "未安装";
            case "DOWNLOADING": return "准备中"; case "VERIFYING": return "校验中"; case "INSTALLING": return "安装中";
            case "UPDATE_AVAILABLE": return "有更新"; case "FAILED": return "操作失败"; case "CORRUPT": return "文件异常";
            default: return "等待连接";
        }
    }
    private String operationFailureMessage(JSONObject result) {
        switch (result.optString("code")) {
            case "CONFLICT": return "设置已在另一界面改变，已刷新，请重新操作";
            case "RESULT_UNKNOWN": return "结果尚未确认，请查看实际状态，不要重复提交";
            case "REBOOT_REQUIRED": return "需要先重启车机清除旧运行效果";
            default: return result.optString("message", "操作未完成，请刷新状态后查看");
        }
    }
    private static String localizedCompletion(String message) {
        String value = message == null ? "" : message.trim();
        if (value.isEmpty()) return "请求已受理，请查看实际状态";
        String upper = value.toUpperCase(java.util.Locale.US);
        if (upper.equals("OK") || upper.equals("SUCCESS") || upper.equals("SUCCEEDED")
                || upper.equals("DONE") || upper.equals("COMPLETED")) return "已完成";
        if (upper.equals("ACCEPTED") || upper.equals("PENDING") || upper.equals("RUNNING")
                || upper.equals("APPLIED")) return "请求已受理，请查看实际状态";
        return value.matches(".*[\\u4e00-\\u9fff].*") ? value : "已完成";
    }

    void failure(JSONObject result) { toast(operationFailureMessage(result)); }
    void toast(String message) { if (!destroyed) Toast.makeText(activity, message.isEmpty() ? "已完成" : message, Toast.LENGTH_LONG).show(); }
    static LinearLayout.LayoutParams weight() { return new LinearLayout.LayoutParams(0, -2, 1); }
    static JSONObject parse(String value) { try { return new JSONObject(value); } catch (Exception e) { return new JSONObject(); } }
    static JSONArray array(String value) { try { return new JSONArray(value); } catch (Exception e) { return new JSONArray(); } }
    static JSONObject object(JSONObject parent, String key) { JSONObject result = parent.optJSONObject(key); return result == null ? new JSONObject() : result; }
    static JSONObject obj(Object... fields) {
        JSONObject value = new JSONObject(); try { for (int i = 0; i < fields.length; i += 2) value.put(String.valueOf(fields[i]), fields[i + 1]); } catch (Exception e) { throw new IllegalArgumentException(e); } return value;
    }
}

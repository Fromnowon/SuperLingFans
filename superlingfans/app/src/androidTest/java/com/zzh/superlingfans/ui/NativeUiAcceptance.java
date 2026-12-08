package com.zzh.superlingfans.ui;

import android.app.Activity;
import android.app.Instrumentation;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Rect;
import android.os.SystemClock;
import android.view.View;
import android.view.ViewGroup;
import android.widget.LinearLayout;
import android.widget.Switch;

import com.zzh.superlingfans.MainActivity;

import org.json.JSONArray;
import org.json.JSONObject;

import java.lang.reflect.Field;
import java.util.Arrays;
import java.util.concurrent.atomic.AtomicReference;

/** 原生展示与导航验收；可选共管开关闭环会恢复原始设置。 */
public final class NativeUiAcceptance {
    private static NativeUiHostController currentHost;
    public static JSONObject runToggle(Instrumentation instrumentation, Context context) throws Exception {
        JSONObject result = run(instrumentation, context);
        NativeUiHostController host = currentHost;
        String id = "lyra_tips_hook";
        awaitReady(instrumentation, host, id, true);
        boolean changed = false;
        try {
            clickToggle(instrumentation, host, id);
            awaitReady(instrumentation, host, id, false); changed = true;
            clickToggle(instrumentation, host, id);
            awaitReady(instrumentation, host, id, true); changed = false;
            result.put("sharedToggleSavedBothWays", true).put("originalSettingRestored", true);
        } finally {
            if (changed) {
                // 已确认关闭成功才恢复；不重放结果未知的旧请求。
                awaitReady(instrumentation, host, id, false);
                clickToggle(instrumentation, host, id); awaitReady(instrumentation, host, id, true);
            }
            instrumentation.runOnMainSync(() -> host.selectCategory("overview"));
        }
        return result;
    }

    private static void clickToggle(Instrumentation instrumentation, NativeUiHostController host, String id) {
        instrumentation.runOnMainSync(() -> {
            host.selectFeature(id);
            Switch toggle = host.root.findViewWithTag("feature-toggle");
            require(toggle != null && toggle.isEnabled(), "原生共管开关不可操作"); toggle.performClick();
        });
    }

    private static void awaitReady(Instrumentation instrumentation, NativeUiHostController host, String id, boolean enabled) {
        long deadline = SystemClock.uptimeMillis() + 20000;
        while (SystemClock.uptimeMillis() < deadline) {
            AtomicReference<Boolean> ready = new AtomicReference<>(false);
            instrumentation.runOnMainSync(() -> {
                JSONObject f = host.find(id);
                if (f == null || !f.has("sharedLite")) return;
                JSONObject shared = NativeUiHostController.object(f, "sharedLite");
                ready.set(f.optBoolean("desiredEnabled") == enabled && shared.optBoolean("manageable")
                        && !shared.optBoolean("busy") && host.activeMutation.isEmpty());
            });
            if (ready.get()) return;
            SystemClock.sleep(100);
        }
        throw new IllegalStateException("共管开关状态未在时限内确认：" + enabled);
    }

    private static NativeUiHostController start(Instrumentation instrumentation, Context context) throws Exception {
        Intent intent = new Intent(context, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        Activity activity = instrumentation.startActivitySync(intent);
        AtomicReference<NativeUiHostController> hostRef = new AtomicReference<>();
        long deadline = SystemClock.uptimeMillis() + 45000;
        while (SystemClock.uptimeMillis() < deadline) {
            instrumentation.runOnMainSync(() -> {
                try {
                    Field field = MainActivity.class.getDeclaredField("uiHostController"); field.setAccessible(true);
                    NativeUiHostController host = (NativeUiHostController) field.get(activity);
                    if (host != null && !host.features.isEmpty() && NativeUiHostController.object(
                            NativeUiHostController.object(host.state, "hookRuntime"), "profile").optBoolean("known")) hostRef.set(host);
                } catch (Exception error) { throw new IllegalStateException(error); }
            });
            if (hostRef.get() != null) break;
            SystemClock.sleep(250);
        }
        NativeUiHostController host = hostRef.get();
        require(host != null, "原生主界面未进入可用状态");
        currentHost = host;
        return host;
    }

    public static JSONObject captureDetail(Instrumentation instrumentation, Context context, String featureId) throws Exception {
        NativeUiHostController host = start(instrumentation, context);
        instrumentation.runOnMainSync(() -> { require(host.find(featureId) != null, "功能不存在"); host.selectFeature(featureId); });
        instrumentation.waitForIdleSync(); SystemClock.sleep(2000);
        Bitmap bitmap = instrumentation.getUiAutomation().takeScreenshot();
        require(bitmap != null, "无法取得实机截图");
        java.io.File path = new java.io.File(context.getCacheDir(), "native-detail-acceptance.png");
        try (java.io.FileOutputStream output = new java.io.FileOutputStream(path)) { bitmap.compress(Bitmap.CompressFormat.PNG, 100, output); }
        bitmap.recycle();
        instrumentation.runOnMainSync(() -> host.selectCategory("overview"));
        return new JSONObject().put("featureId", featureId).put("screenshot", path.getAbsolutePath());
    }

    /** 只验收展示，不提交功能开关、清理或重启操作。 */
    public static JSONObject runDetailPolish(Instrumentation instrumentation, Context context) throws Exception {
        NativeUiHostController host = start(instrumentation, context);
        AtomicReference<Throwable> failure = new AtomicReference<>();
        JSONObject result = new JSONObject();
        instrumentation.runOnMainSync(() -> {
            try {
                int switches = 0;
                String sampleId = "";
                for (JSONObject feature : host.features) {
                    host.selectFeature(feature.optString("id")); layout(host);
                    View heading = host.root.findViewWithTag("feature-heading");
                    View detail = host.root.findViewWithTag("native-feature-detail");
                    Switch toggle = host.root.findViewWithTag("feature-toggle");
                    require(heading != null && ((ViewGroup) detail).getChildCount() == 2, "详情仍包含固定底栏");
                    if (toggle != null) {
                        require(isDescendant(heading, toggle), "开关未置于标题区");
                        require(toggle.getWidth() >= host.ui.px(84) && toggle.getHeight() >= host.ui.px(76), "开关触摸区域过小");
                        require(toggle.getTrackDrawable().getIntrinsicWidth() == host.ui.px(58)
                                && toggle.getTrackDrawable().getIntrinsicHeight() == host.ui.px(32), "开关未采用桌面轨道尺寸");
                        Bitmap control = Bitmap.createBitmap(toggle.getWidth(), toggle.getHeight(), Bitmap.Config.ARGB_8888);
                        toggle.draw(new Canvas(control)); control.recycle();
                        require(toggle.getTrackDrawable().getBounds().width() == host.ui.px(58)
                                && toggle.getTrackDrawable().getBounds().height() == host.ui.px(32), "实际绘制的开关轨道被裁小");
                        int[] togglePos = new int[2], detailPos = new int[2];
                        toggle.getLocationOnScreen(togglePos); detail.getLocationOnScreen(detailPos);
                        require(togglePos[0] > detailPos[0] + detail.getWidth() / 2 && togglePos[1] < detailPos[1] + host.ui.px(100), "开关不在右上角");
                        switches++;
                    }
                    if (sampleId.isEmpty()) sampleId = feature.optString("id");
                }
                require(!sampleId.isEmpty(), "没有可验收的功能详情");
                result.put("headingSwitches", switches).put("noFixedFooter", true);
                // 只打开需确认的弹层，绝不点击确认，验证取消前后不显示未保存的开关。
                Switch pending = host.featureToggle(NativeUiHostController.obj("id", "native_acceptance", "title", "开关确认验收",
                        "desiredEnabled", false, "supported", true, "controlType", "toggle", "lifecycleScope", "BLUETOOTH_STACK_RESTART"));
                for (int attempt = 0; attempt < 2; attempt++) {
                    pending.performClick();
                    require(!pending.isChecked() && host.dialog != null && host.dialog.isShowing(), "未确认却提前改变开关");
                    host.closeDialog(); require(!pending.isChecked() && host.activeMutation.isEmpty(), "取消后开关状态错误或提交了操作");
                }
                result.put("cancelKeepsSavedSwitch", true);
                host.selectFeature(sampleId); layout(host);
                saveRoot(context, host, "native-polish-detail.png");
                result.put("sampleFeatureId", sampleId).put("businessMutations", 0);
            } catch (Throwable error) { failure.set(error); }
        });
        if (failure.get() != null) throw new IllegalStateException("原生细节验收失败", failure.get());
        return result;
    }

    private static void layout(NativeUiHostController host) {
        host.root.measure(View.MeasureSpec.makeMeasureSpec(host.root.getWidth(), View.MeasureSpec.EXACTLY),
                View.MeasureSpec.makeMeasureSpec(host.root.getHeight(), View.MeasureSpec.EXACTLY));
        host.root.layout(host.root.getLeft(), host.root.getTop(), host.root.getRight(), host.root.getBottom());
    }

    private static boolean isDescendant(View parent, View child) {
        if (parent == child) return true;
        if (parent instanceof ViewGroup) for (int i = 0; i < ((ViewGroup) parent).getChildCount(); i++)
            if (isDescendant(((ViewGroup) parent).getChildAt(i), child)) return true;
        return false;
    }

    private static void saveRoot(Context context, NativeUiHostController host, String name) throws Exception {
        Bitmap bitmap = Bitmap.createBitmap(host.root.getWidth(), host.root.getHeight(), Bitmap.Config.ARGB_8888);
        try {
            host.root.draw(new Canvas(bitmap));
            try (java.io.FileOutputStream output = new java.io.FileOutputStream(new java.io.File(context.getCacheDir(), name))) {
                bitmap.compress(Bitmap.CompressFormat.PNG, 100, output);
            }
        } finally { bitmap.recycle(); }
    }

    public static JSONObject run(Instrumentation instrumentation, Context context) throws Exception {
        NativeUiHostController host = start(instrumentation, context);
        Activity activity = host.activity;
        JSONObject result = new JSONObject();
        AtomicReference<Throwable> failure = new AtomicReference<>();
        instrumentation.runOnMainSync(() -> {
            try {
                host.selectCategory("overview");
                require(noBrowser(activity.getWindow().getDecorView()), "存在浏览器控件");
                View enabled = host.root.findViewWithTag("overview-enabled");
                View attention = host.root.findViewWithTag("overview-attention");
                require(enabled != null && attention != null, "总览双栏缺失");
                host.root.measure(View.MeasureSpec.makeMeasureSpec(host.root.getWidth(), View.MeasureSpec.EXACTLY),
                        View.MeasureSpec.makeMeasureSpec(host.root.getHeight(), View.MeasureSpec.EXACTLY));
                host.root.layout(host.root.getLeft(), host.root.getTop(), host.root.getRight(), host.root.getBottom());
                require(enabled.getLeft() < attention.getLeft(), "已开启必须在左侧");
                if (host.attention().isEmpty()) {
                    android.widget.TextView empty = findText(attention, "当前无需处理");
                    require(empty != null && (empty.getGravity() & android.view.Gravity.HORIZONTAL_GRAVITY_MASK) == android.view.Gravity.CENTER_HORIZONTAL, "空状态必须居中");
                }
                require(host.root.findViewWithTag("injector-status").getBackground() == null, "插件状态不应有卡片背景");
                int details = 0;
                for (JSONObject feature : host.features) {
                    host.selectFeature(feature.optString("id"));
                    require(host.root.findViewWithTag("native-feature-detail") != null, "详情缺失");
                    require(host.root.findViewWithTag("scroll-secondary-" + feature.optString("group")) != null, "详情三栏缺失");
                    details++;
                }
                int configs = 0;
                for (String type : Arrays.asList("multi_select_dialog", "app_select_dialog", "topbar_config_dialog",
                        "gesture_config_dialog", "ordered_items_dialog", "toggle_options_dialog")) {
                    JSONObject sample = NativeUiHostController.obj("id", "native_acceptance", "title", "原生配置验收",
                            "controlType", type, "optionsResolved", true, "options", new JSONArray(),
                            "selectedValue", type.equals("ordered_items_dialog") ? "{\"version\":1,\"items\":[]}" : "");
                    host.editors.open(sample); require(host.dialog != null && host.dialog.isShowing(), "配置弹层未显示");
                    require(noBrowser(host.dialog.getWindow().getDecorView()), "配置包含浏览器"); host.closeDialog(); configs++;
                }
                NativeViews.ActionButton progress = host.ui.button("下载中 50%", true, () -> {});
                progress.progress("下载中 50%", true, false, 50);
                progress.measure(View.MeasureSpec.makeMeasureSpec(200, View.MeasureSpec.EXACTLY), View.MeasureSpec.makeMeasureSpec(60, View.MeasureSpec.EXACTLY));
                progress.layout(0, 0, 200, 60);
                Bitmap bitmap = Bitmap.createBitmap(200, 60, Bitmap.Config.ARGB_8888); progress.draw(new Canvas(bitmap));
                require(bitmap.getPixel(20, 10) != bitmap.getPixel(180, 10), "按钮内进度未填充"); bitmap.recycle();
                require(host.activeMutation.isEmpty(), "验收不应提交业务操作");
                host.selectCategory("overview");
                result.put("nativeOnly", true).put("overviewOrder", "enabled,left;attention,right")
                        .put("detailPages", details).put("configEditors", configs).put("buttonProgress", true)
                        .put("uid", host.state.optString("superLingFansUid"))
                        .put("availableWidth", host.page.getWidth()).put("availableHeight", host.page.getHeight());
            } catch (Throwable error) { failure.set(error); }
        });
        if (failure.get() != null) throw new IllegalStateException("原生界面验收失败", failure.get());
        return result;
    }

    public static JSONObject runHierarchy(Instrumentation instrumentation, Context context) throws Exception {
        JSONObject result = run(instrumentation, context);
        NativeUiHostController host = currentHost;
        instrumentation.waitForIdleSync();
        checkOnMain(instrumentation, () -> { layout(host); checkTextLayout(host.root); });
        saveScreen(instrumentation, context, "hierarchy-overview.png");
        int details = 0, configs = 0;
        for (JSONObject feature : new java.util.ArrayList<>(host.features)) {
            instrumentation.runOnMainSync(() -> host.selectFeature(feature.optString("id")));
            instrumentation.waitForIdleSync();
            checkOnMain(instrumentation, () -> {
                layout(host); checkTextLayout(host.root);
                android.widget.TextView title = host.root.findViewWithTag("feature-title");
                require(title != null && Math.abs(title.getTextSize() / host.ui.px(1) - 32) < .1, "详情标题字号错误");
                View nav = host.root.findViewWithTag("nav-" + feature.optString("id"));
                android.widget.TextView menu = (android.widget.TextView) ((ViewGroup) nav).getChildAt(0);
                require(Math.abs(menu.getTextSize() / host.ui.px(1) - 24) < .1, "导航字号错误");
                require(((ViewGroup) host.root.findViewWithTag("native-feature-detail")).getChildCount() == 2, "出现固定空白底栏");
                Switch toggle = host.root.findViewWithTag("feature-toggle");
                if (toggle != null) require(toggle.getWidth() >= host.ui.px(84) && toggle.getHeight() >= host.ui.px(76), "开关触摸区域不足");
                require(host.activeMutation.isEmpty(), "排版验收不应提交业务操作");
            });
            if (feature.optString("id").equals("lyra_tips_hook")) saveScreen(instrumentation, context, "hierarchy-detail.png");
            details++;
        }
        for (String type : Arrays.asList("multi_select_dialog", "app_select_dialog", "topbar_config_dialog",
                "gesture_config_dialog", "ordered_items_dialog", "toggle_options_dialog")) {
            JSONArray options = new JSONArray();
            if (type.equals("topbar_config_dialog")) {
                for (String[] item : new String[][]{{"metric_power", "功率"}, {"metric_energy", "电量"}, {"metric_voltage", "电压"}})
                    options.put(NativeUiHostController.obj("value", item[0], "label", item[1], "group", "常驻数据"));
            } else if (type.equals("multi_select_dialog") || type.equals("app_select_dialog")) {
                options.put(NativeUiHostController.obj("value", "app_one", "label", "高德地图车机版"));
                options.put(NativeUiHostController.obj("value", "app_two", "label", "较长应用名称验收：导航与音乐应用的完整名称应自然换行显示，不应省略或挡住操作按钮"));
            }
            JSONObject sample = NativeUiHostController.obj("id", "native_acceptance", "title", "配置排版验收",
                    "controlType", type, "optionsResolved", true, "options", options,
                    "selectedValue", type.equals("ordered_items_dialog") ? "{\"version\":1,\"items\":[]}" : "");
            if (type.equals("topbar_config_dialog")) {
                JSONObject actual = host.find("systemui_topbar_config_hook");
                sample.put("title", "改造原车顶栏").put("behaviorKey", actual == null ? "topbar_config_f510c" : actual.optString("behaviorKey"));
                if (actual != null) sample.put("selectedValue", actual.optString("selectedValue"));
            }
            instrumentation.runOnMainSync(() -> host.editors.open(sample));
            instrumentation.waitForIdleSync();
            checkOnMain(instrumentation, () -> {
                require(host.dialog != null && host.dialog.isShowing(), "配置弹层没有显示");
                View decor = host.dialog.getWindow().getDecorView(); checkTextLayout(decor);
                require(noBrowser(decor), "配置出现浏览器控件");
                require(host.activeMutation.isEmpty(), "配置排版验收不应保存设置");
            });
            if (type.equals("topbar_config_dialog")) saveScreen(instrumentation, context, "hierarchy-config.png");
            instrumentation.runOnMainSync(host::closeDialog); configs++;
        }
        instrumentation.runOnMainSync(() -> {
            host.selectCategory("overview");
            android.widget.TextView settings = findText(host.root, "设置");
            require(settings != null, "设置入口缺失"); settings.performClick();
        });
        instrumentation.waitForIdleSync();
        checkOnMain(instrumentation, () -> {
            View decor = host.dialog.getWindow().getDecorView(); checkTextLayout(decor);
            android.widget.TextView last = findText(decor, "停用并清理");
            require(last != null, "设置底部入口缺失");
            android.view.ViewParent parent = last.getParent();
            while (parent != null && !(parent instanceof android.widget.ScrollView)) parent = parent.getParent();
            require(parent != null, "设置应独立滚动");
            ((android.widget.ScrollView) parent).fullScroll(View.FOCUS_DOWN);
        });
        instrumentation.waitForIdleSync();
        checkOnMain(instrumentation, () -> {
            android.widget.TextView last = findText(host.dialog.getWindow().getDecorView(), "停用并清理");
            Rect visible = new Rect(); require(last.getGlobalVisibleRect(visible) && visible.height() >= last.getHeight() - 1, "设置底部按钮不可完整滚动显示");
            host.closeDialog();
            android.content.res.Resources resources = host.activity.getResources();
            android.content.res.Configuration original = new android.content.res.Configuration(resources.getConfiguration());
            try {
                require(contrast(host.ui.body, host.ui.bg) >= 4.5, "日间正文对比不足");
                android.content.res.Configuration night = new android.content.res.Configuration(original);
                night.uiMode = (night.uiMode & ~android.content.res.Configuration.UI_MODE_NIGHT_MASK) | android.content.res.Configuration.UI_MODE_NIGHT_YES;
                resources.updateConfiguration(night, resources.getDisplayMetrics()); host.onConfigurationChanged(); layout(host);
                require(host.ui.dark && contrast(host.ui.body, host.ui.bg) >= 4.5, "夜间正文对比不足");
                checkTextLayout(host.root);
            } finally { resources.updateConfiguration(original, resources.getDisplayMetrics()); host.onConfigurationChanged(); layout(host); }
        });
        android.content.pm.PackageInfo installed = context.getPackageManager().getPackageInfo(context.getPackageName(), 0);
        return result.put("hierarchyDetailPages", details).put("hierarchyConfigEditors", configs)
                .put("titleDp", 32).put("navigationDp", 24).put("bodyDp", 24).put("buttonDp", 20)
                .put("noTextClipping", true).put("settingsScrollReachable", true).put("dayNightContrast", true)
                .put("businessMutations", 0).put("versionName", installed.versionName).put("versionCode", installed.getLongVersionCode());
    }

    private static void checkOnMain(Instrumentation instrumentation, Runnable check) {
        AtomicReference<Throwable> error = new AtomicReference<>();
        instrumentation.runOnMainSync(() -> { try { check.run(); } catch (Throwable failure) { error.set(failure); } });
        if (error.get() != null) throw new IllegalStateException("分层排版验收失败", error.get());
    }

    private static double contrast(int foreground, int background) {
        double front = luminance(foreground), back = luminance(background);
        return (Math.max(front, back) + .05) / (Math.min(front, back) + .05);
    }

    private static double luminance(int color) {
        double result = 0;
        double[] weights = {.2126, .7152, .0722};
        for (int i = 0; i < 3; i++) {
            double channel = ((color >> (16 - i * 8)) & 255) / 255d;
            result += weights[i] * (channel <= .04045 ? channel / 12.92 : Math.pow((channel + .055) / 1.055, 2.4));
        }
        return result;
    }

    private static void checkTextLayout(View view) {
        if (view.getVisibility() != View.VISIBLE) return;
        if (view instanceof android.widget.TextView && !(view instanceof android.widget.EditText)) {
            android.widget.TextView text = (android.widget.TextView) view;
            android.text.Layout layout = text.getLayout();
            if (text.getText().length() > 0 && layout != null) {
                for (int line = 0; line < layout.getLineCount(); line++)
                    require(layout.getEllipsisCount(line) == 0, "文字被省略：" + text.getText());
                require(layout.getHeight() <= text.getHeight() - text.getCompoundPaddingTop() - text.getCompoundPaddingBottom() + 1,
                        "文字高度被裁切：" + text.getText());
            }
            if (view instanceof NativeViews.ActionButton) {
                require(Math.abs(text.getTextSize() / text.getResources().getDisplayMetrics().density -
                        (text.getText().toString().startsWith("SL-") ? 18 : 20)) < .1, "按钮字号错误：" + text.getText());
                require(text.getHeight() >= Math.round(76 * text.getResources().getDisplayMetrics().density), "按钮触摸区域不足：" + text.getText());
            }
        }
        if (view instanceof ViewGroup) for (int i = 0; i < ((ViewGroup) view).getChildCount(); i++) checkTextLayout(((ViewGroup) view).getChildAt(i));
    }

    private static void saveScreen(Instrumentation instrumentation, Context context, String name) throws Exception {
        instrumentation.waitForIdleSync(); SystemClock.sleep(200);
        Bitmap bitmap = instrumentation.getUiAutomation().takeScreenshot(); require(bitmap != null, "无法取得排版验收截图");
        try (java.io.FileOutputStream output = new java.io.FileOutputStream(new java.io.File(context.getCacheDir(), name))) {
            bitmap.compress(Bitmap.CompressFormat.PNG, 100, output);
        } finally { bitmap.recycle(); }
    }

    private static android.widget.TextView findText(View view, String text) {
        if (view instanceof android.widget.TextView && text.contentEquals(((android.widget.TextView) view).getText())) return (android.widget.TextView) view;
        if (view instanceof ViewGroup) for (int i = 0; i < ((ViewGroup) view).getChildCount(); i++) {
            android.widget.TextView found = findText(((ViewGroup) view).getChildAt(i), text); if (found != null) return found;
        }
        return null;
    }

    private static boolean noBrowser(View view) {
        if (view.getClass().getName().startsWith("android.webkit.")) return false;
        if (view instanceof ViewGroup) for (int i = 0; i < ((ViewGroup) view).getChildCount(); i++)
            if (!noBrowser(((ViewGroup) view).getChildAt(i))) return false;
        return true;
    }
    private static void require(boolean condition, String message) { if (!condition) throw new IllegalStateException(message); }
}

package com.zzh.superlingfans.disclaimer;

import android.content.Context;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.InsetDrawable;
import android.os.SystemClock;
import android.view.Gravity;
import android.view.View;
import android.view.WindowInsets;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.ui.DisplayInsetStore;

/**
 * 原生免责声明页面，首次门禁独立于管理界面。
 * 视觉沿用主界面的 Flyme Auto 语言：浅蓝灰页面底、白色小圆角卡片、去描边，
 * 强调色只给关键状态，风险文案用警示色。
 */
public final class DisclaimerView extends LinearLayout {
    public interface Listener { void onAccepted(); void onDeclined(); void onClosed(); }
    private static final long REQUIRED_MILLIS = 30_000L;
    private static final int CARD_RADIUS = 8;
    private static final int BUTTON_RADIUS = 4;
    private static final int BUTTON_HEIGHT = 56;
    /** 按钮可见高度 56，上下各留 10 作为触摸区，与主界面按钮一致。 */
    private static final int BUTTON_TOUCH_HEIGHT = 76;
    /** 1080P 车机实测安全区兜底：状态栏 96、导航栏 102；左侧避让改读车型自动值与用户覆盖。 */
    private static final int TOP_SAFE_FALLBACK_1080P = 96;
    private static final int BOTTOM_SAFE_FALLBACK_1080P = 102;
    /** 1080P/720P 车机右侧系统竖条实测 30/20px，统一按 32px 避让。 */
    private static final int RIGHT_SAFE_FALLBACK = 32;
    /** 720P 车机安全区参考值，实际值仍优先取窗口 insets 与系统资源。 */
    private static final int TOP_SAFE_FALLBACK_720P = 80;
    private static final int BOTTOM_SAFE_FALLBACK_720P = 90;

    private final boolean night;
    private final int bg, surface, raised, lineColor, textColor, bodyColor,
            mutedColor, accentColor, successColor, warningColor, dangerColor;
    private final TextView countdown;
    private final TextView accept;
    private final TextView decline;
    private final TextView close;
    private final Listener listener;
    private long elapsed;
    private long lastStart;
    private boolean running;
    private final Runnable ticker = new Runnable() {
        @Override public void run() {
            if (!running) return;
            elapsed += SystemClock.elapsedRealtime() - lastStart;
            lastStart = SystemClock.elapsedRealtime();
            long left = Math.max(0L, REQUIRED_MILLIS - elapsed);
            updateAcceptButton(left);
            if (left > 0) postDelayed(this, 250L);
        }
    };

    /** 同意按钮随剩余时间联动：文字显示实际倒计时，读满后转成可点的强调色。 */
    private void updateAcceptButton(long leftMillis) {
        long seconds = (leftMillis + 999) / 1000;
        if (countdown != null && gateCountdown) {
            countdown.setText(leftMillis == 0
                    ? "已阅读满 30 秒" : "已阅读时间：还需 " + seconds + " 秒");
            countdown.setTextColor(leftMillis == 0 ? successColor : mutedColor);
        }
        if (accept == null) return;
        accept.setText(leftMillis == 0 ? "同意并继续" : "同意并继续（" + seconds + " 秒）");
        styleAccept(leftMillis == 0);
    }

    private boolean gateCountdown = true;

    public DisclaimerView(@NonNull Context context, boolean gate, @NonNull Listener listener) {
        super(context);
        this.listener = listener;
        night = (context.getResources().getConfiguration().uiMode
                & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        bg = color(night ? "#191E25" : "#EDF1F6");
        surface = color(night ? "#252C35" : "#FFFFFF");
        raised = color(night ? "#303945" : "#F0F3F7");
        lineColor = color(night ? "#3A4655" : "#DFE6EE");
        textColor = color(night ? "#F1F5FA" : "#151C25");
        bodyColor = color(night ? "#D4DEEB" : "#364352");
        mutedColor = color(night ? "#B2C0D2" : "#596879");
        accentColor = color(night ? "#90BDFF" : "#1765C5");
        successColor = color(night ? "#7FD6A9" : "#20754F");
        warningColor = color(night ? "#F1C278" : "#9A610D");
        dangerColor = color(night ? "#FF9C94" : "#C44343");

        setOrientation(VERTICAL);
        setBackgroundColor(bg);
        applySystemBarInsets();

        LinearLayout header = row();
        header.setMinimumHeight(dp(96));
        LinearLayout brand = column();
        brand.addView(text("超级菱粉", 36, textColor, true));
        TextView caption = text("免责声明 · 首次使用前请阅读并同意", 22, mutedColor, false);
        caption.setPadding(0, dp(4), 0, 0);
        brand.addView(caption);
        header.addView(brand, new LinearLayout.LayoutParams(-2, -2));
        header.addView(new View(context), new LinearLayout.LayoutParams(0, 1, 1));
        TextView risk = text("△ 风险提示", 24, warningColor, true);
        risk.setGravity(Gravity.CENTER_VERTICAL);
        header.addView(risk);
        addView(header, new LinearLayout.LayoutParams(-1, dp(96)));

        LinearLayout columns = new LinearLayout(context);
        columns.setOrientation(HORIZONTAL);
        Card summary = card("简略声明", accentColor, null);
        summary.content.addView(paragraph("本应用由非官方人员开发，不代表车辆厂商或车机系统官方。",
                24, bodyColor, true));
        summary.content.addView(paragraph("本应用可能通过 ADB、系统辅助能力和进程注入等方式修改或影响车机运行状态，",
                24, bodyColor, false));
        summary.content.addView(paragraph("存在车机功能异常、系统不稳定、应用崩溃甚至需要重启恢复的风险。",
                24, warningColor, true));
        summary.content.addView(paragraph("使用前请确认你能够承担相关风险。", 24, bodyColor, true));
        summary.content.addView(paragraph("若不再使用，请先停用并清理已开启的功能，再卸载应用并重启车机。",
                24, bodyColor, false));
        LinearLayout.LayoutParams summaryParams =
                new LinearLayout.LayoutParams(0, -1, 0.32f);
        summaryParams.rightMargin = dp(32);
        columns.addView(summary.scroll, summaryParams);

        Card formal = card("完整声明", textColor, "向下滑动查看全文");
        formal.content.addView(paragraph("1. 本应用为第三方非官方软件，与车辆厂商、车机系统厂商、车辆品牌及相关服务提供方不存在默认的官方授权、合作或担保关系。", 22, bodyColor, false));
        formal.content.addView(paragraph("2. 本应用部分功能依赖 ADB、系统权限、系统辅助能力、进程注入、系统设置读写及车机侧运行文件。不同车型、系统版本和运行环境可能导致功能异常、应用崩溃、服务重启、系统不稳定、功能失效、数据丢失或其他不可预见的问题。", 22, bodyColor, false));
        formal.content.addView(paragraph("3. 用户应充分了解功能用途和潜在影响，自行决定是否启用并承担风险。不得在驾驶过程中操作本应用。", 22, bodyColor, false));
        formal.content.addView(paragraph("4. 应用不会保证所有改动都能在卸载后自动恢复。部分系统设置、调试开关、按键映射或配置文件可能需要手动处理。", 22, bodyColor, false));
        formal.content.addView(paragraph("5. 如出现车机异常，应立即停止使用相关功能，进入应用执行“停用并清理”；如无法进入应用，应结束相关应用并重启车机。", 22, bodyColor, false));
        formal.content.addView(paragraph("6. 用户不得将本应用用于违反法律法规、车辆使用规定、系统安全策略或第三方服务协议的用途。", 22, bodyColor, false));
        formal.content.addView(paragraph("7. 本声明不构成对车辆安全、系统稳定性、功能可用性、数据完整性或特定用途适用性的任何保证。", 22, bodyColor, false));
        formal.content.addView(paragraph("8. 点击“同意并继续”即表示已阅读、理解并接受本声明；不同意的，应点击“不同意并退出”。", 22, bodyColor, false));
        columns.addView(formal.scroll, new LinearLayout.LayoutParams(0, -1, 0.68f));
        LinearLayout.LayoutParams columnsParams = new LinearLayout.LayoutParams(-1, 0, 1);
        columnsParams.topMargin = dp(12);
        addView(columns, columnsParams);

        LinearLayout footer = row();
        footer.setMinimumHeight(dp(BUTTON_TOUCH_HEIGHT));
        countdown = text("已阅读时间：还需 30 秒", 22, mutedColor, false);
        footer.addView(countdown, new LinearLayout.LayoutParams(0, -2, 1));

        if (gate) {
            decline = button("不同意并退出");
            decline.setOnClickListener(v -> listener.onDeclined());
            styleButton(decline, true);
            decline.setTextColor(dangerColor);
            footer.addView(decline, buttonParams());
            accept = button("同意并继续（30 秒）");
            accept.setOnClickListener(v -> listener.onAccepted());
            styleAccept(false);
            footer.addView(accept, buttonParams());
            close = null;
        } else {
            gateCountdown = false;
            decline = null;
            accept = null;
            close = button("关闭");
            countdown.setText("查看完毕后关闭即可");
            close.setOnClickListener(v -> listener.onClosed());
            styleSolid(close, true);
            footer.addView(close, buttonParams());
        }
        LinearLayout.LayoutParams footerParams = new LinearLayout.LayoutParams(-1, -2);
        footerParams.topMargin = dp(12);
        addView(footer, footerParams);
        updateAcceptButton(REQUIRED_MILLIS);
    }

    /** 主界面同款卡片：白底、8px 圆角、无描边，标题下一条细线。 */
    private Card card(String title, int titleColor, String hint) {
        ScrollView scroll = new ScrollView(getContext());
        scroll.setFillViewport(true);
        scroll.setClipToPadding(false);
        scroll.setOverScrollMode(View.OVER_SCROLL_IF_CONTENT_SCROLLS);
        GradientDrawable shape = new GradientDrawable();
        shape.setColor(surface);
        shape.setCornerRadius(dp(CARD_RADIUS));
        scroll.setBackground(shape);
        LinearLayout content = column();
        content.setPadding(dp(22), dp(16), dp(22), dp(16));
        LinearLayout head = row();
        head.addView(text(title, 28, titleColor, true), new LinearLayout.LayoutParams(0, -2, 1));
        if (hint != null) head.addView(text(hint, 20, mutedColor, false));
        content.addView(head);
        content.addView(divider());
        scroll.addView(content, new ScrollView.LayoutParams(-1, -2));
        return new Card(scroll, content);
    }

    /** 卡片标题下的 1px 分隔线，替代原来的卡片描边。 */
    private View divider() {
        View divider = new View(getContext());
        divider.setBackgroundColor(lineColor);
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(-1, dp(1));
        params.topMargin = dp(12);
        params.bottomMargin = dp(4);
        divider.setLayoutParams(params);
        return divider;
    }

    /** 主界面同款按钮：可见高 56、4px 圆角，强调态是浅蓝底 + 蓝字。 */
    private TextView button(String label) {
        TextView button = new TextView(getContext());
        button.setText(label);
        button.setTextSize(24);
        button.setTypeface(Typeface.create("sans-serif-medium", Typeface.NORMAL));
        button.setGravity(Gravity.CENTER);
        button.setIncludeFontPadding(false);
        button.setMinWidth(dp(180));
        button.setClickable(true);
        button.setFocusable(true);
        return button;
    }

    private LinearLayout.LayoutParams buttonParams() {
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(-2, dp(BUTTON_TOUCH_HEIGHT));
        params.leftMargin = dp(12);
        return params;
    }

    /** 读满前的同意按钮弱化；读满后实心强调色，车机上远看也能一眼找到。 */
    private void styleAccept(boolean enabled) { styleSolid(accept, enabled); }

    /** 实心强调色按钮：读满后的同意、复核页的关闭都用它，车机上远看也能一眼找到。 */
    private void styleSolid(TextView button, boolean enabled) {
        GradientDrawable shape = new GradientDrawable();
        shape.setCornerRadius(dp(BUTTON_RADIUS));
        if (enabled) {
            shape.setColor(accentColor);
            button.setTextColor(night ? color("#182331") : Color.WHITE);
        } else {
            shape.setColor(raised);
            button.setTextColor(mutedColor);
        }
        int boxInset = dp((BUTTON_TOUCH_HEIGHT - BUTTON_HEIGHT) / 2);
        button.setBackground(new InsetDrawable(shape, 0, boxInset, 0, boxInset));
        button.setEnabled(enabled);
        button.setAlpha(enabled ? 1f : .7f);
        button.setPadding(dp(32), 0, dp(32), 0);
    }

    private void styleButton(TextView button, boolean enabled) {
        int fill = raised;
        int ink = enabled ? textColor : mutedColor;
        GradientDrawable shape = new GradientDrawable();
        shape.setColor(fill);
        shape.setCornerRadius(dp(BUTTON_RADIUS));
        int inset = dp((BUTTON_TOUCH_HEIGHT - BUTTON_HEIGHT) / 2);
        button.setBackground(new InsetDrawable(shape, 0, inset, 0, inset));
        button.setTextColor(ink);
        button.setEnabled(enabled);
        button.setAlpha(enabled ? 1f : .7f);
        button.setPadding(dp(32), 0, dp(32), 0);
    }

    /** 避让车机系统顶栏、侧栏与导航栏，避免声明内容被遮挡。 */
    private void applySystemBarInsets() {
        setOnApplyWindowInsetsListener((view, insets) -> {
            int topFallback = isWideScreen()
                    ? TOP_SAFE_FALLBACK_1080P : TOP_SAFE_FALLBACK_720P;
            int bottomFallback = isWideScreen()
                    ? BOTTOM_SAFE_FALLBACK_1080P : BOTTOM_SAFE_FALLBACK_720P;
            int leftFallback = dp(DisplayInsetStore.resolveLeftInsetDp(getContext()));
            int left = insets.getSystemWindowInsetLeft() > 0
                    ? insets.getSystemWindowInsetLeft() : leftFallback;
            int top = Math.max(insets.getSystemWindowInsetTop(),
                    Math.max(systemBarHeight("status_bar_height"), dp(topFallback)));
            int right = Math.max(insets.getSystemWindowInsetRight(), dp(RIGHT_SAFE_FALLBACK));
            int bottom = Math.max(insets.getSystemWindowInsetBottom(),
                    Math.max(systemBarHeight("navigation_bar_height"), dp(bottomFallback)));
            setPadding(left + dp(28), top + dp(8), right + dp(28), bottom + dp(12));
            return insets;
        });
        requestApplyInsets();
    }

    private boolean isWideScreen() {
        return getResources().getConfiguration().screenWidthDp >= 1000;
    }

    private int systemBarHeight(String dimension) {
        int resourceId = getResources().getIdentifier(dimension, "dimen", "android");
        return resourceId > 0 ? getResources().getDimensionPixelSize(resourceId) : 0;
    }

    public void startClock() { if (accept == null || running) return; running = true; lastStart = SystemClock.elapsedRealtime(); post(ticker); }
    public void pauseClock() { if (!running) return; elapsed += SystemClock.elapsedRealtime() - lastStart; running = false; removeCallbacks(ticker); }
    public boolean isReadingComplete() {
        long total = elapsed + (running ? SystemClock.elapsedRealtime() - lastStart : 0L);
        return total >= REQUIRED_MILLIS;
    }

    private LinearLayout column() {
        LinearLayout view = new LinearLayout(getContext());
        view.setOrientation(VERTICAL);
        return view;
    }

    private LinearLayout row() {
        LinearLayout view = new LinearLayout(getContext());
        view.setOrientation(HORIZONTAL);
        view.setGravity(Gravity.CENTER_VERTICAL);
        return view;
    }

    private TextView text(String value, int size, int color, boolean bold) {
        TextView view = new TextView(getContext());
        view.setText(value);
        view.setTextSize(size);
        view.setTextColor(color);
        view.setTypeface(bold
                ? Typeface.create(Typeface.DEFAULT, Typeface.BOLD)
                : Typeface.create(Typeface.DEFAULT, Typeface.NORMAL));
        view.setIncludeFontPadding(false);
        view.setLineSpacing(dp(3), 1.45f);
        return view;
    }

    private TextView paragraph(String value, int size, int color, boolean bold) {
        TextView paragraph = text(value, size, color, bold);
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(-1, -2);
        params.topMargin = dp(8);
        paragraph.setLayoutParams(params);
        return paragraph;
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private static int color(String value) { return Color.parseColor(value); }

    /** 卡片滚动容器与可写内容区的组合。 */
    private static final class Card {
        final ScrollView scroll;
        final LinearLayout content;
        Card(ScrollView scroll, LinearLayout content) {
            this.scroll = scroll;
            this.content = content;
        }
    }
}

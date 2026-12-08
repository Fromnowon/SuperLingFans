package com.zzh.superlingfans.ui;

import android.app.Activity;
import android.content.res.ColorStateList;
import android.content.res.Configuration;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.PixelFormat;
import android.graphics.Rect;
import android.graphics.RectF;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.InsetDrawable;
import android.graphics.drawable.RippleDrawable;
import android.graphics.drawable.StateListDrawable;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.Switch;
import android.widget.TextView;

/** 原生页面共用的颜色、间距和按钮。尺寸对应原界面的 CSS 逻辑像素。 */
final class NativeViews {
    final Activity activity;
    final boolean dark;
    final int bg, surface, raised, selected, line, text, body, muted, accent, control, success, warning, danger;
    /** 需要白字的实心危险底面；danger 是浅色文字色，暗色主题下压不住白字。 */
    final int dangerFill;

    NativeViews(Activity activity) {
        this.activity = activity;
        dark = (activity.getResources().getConfiguration().uiMode
                & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        bg = color(dark ? "#191E25" : "#EDF1F6");
        surface = color(dark ? "#252C35" : "#FFFFFF");
        raised = color(dark ? "#303945" : "#F0F3F7");
        selected = color(dark ? "#233B5C" : "#E5EFFC");
        line = color(dark ? "#3A4655" : "#DFE6EE");
        text = color(dark ? "#F1F5FA" : "#151C25");
        body = color(dark ? "#D4DEEB" : "#364352");
        muted = color(dark ? "#B2C0D2" : "#596879");
        accent = color(dark ? "#90BDFF" : "#1765C5");
        control = color(dark ? "#8FB8F5" : "#5B8DEF");
        success = color(dark ? "#7FD6A9" : "#20754F");
        warning = color(dark ? "#F1C278" : "#9A610D");
        danger = color(dark ? "#FF9C94" : "#C44343");
        dangerFill = color(dark ? "#A8423C" : "#C44343");
    }

    int px(float value) {
        return Math.round(value * activity.getResources().getDisplayMetrics().density);
    }

    static int color(String value) { return Color.parseColor(value); }

    LinearLayout column() {
        LinearLayout view = new LinearLayout(activity);
        view.setOrientation(LinearLayout.VERTICAL);
        return view;
    }

    LinearLayout row() {
        LinearLayout view = new LinearLayout(activity);
        view.setOrientation(LinearLayout.HORIZONTAL);
        view.setGravity(Gravity.CENTER_VERTICAL);
        return view;
    }

    TextView label(String value, float size, int color, boolean bold) {
        TextView view = new TextView(activity);
        view.setText(value);
        view.setTextColor(color);
        view.setTextSize(TypedValue.COMPLEX_UNIT_DIP, size);
        view.setTypeface(Typeface.create(Typeface.DEFAULT, bold ? 500 : 400, false));
        view.setIncludeFontPadding(false);
        view.setLineSpacing(px(3), 1f);
        return view;
    }

    void pad(View view, int left, int top, int right, int bottom) {
        view.setPadding(px(left), px(top), px(right), px(bottom));
    }

    GradientDrawable background(int color, int radius) {
        GradientDrawable drawable = new GradientDrawable();
        drawable.setColor(color);
        drawable.setCornerRadius(px(radius));
        return drawable;
    }

    void clickable(View view, int background, int radius, Runnable action) {
        clickable(view, background, radius, 0, action);
    }

    void clickable(View view, int background, int radius, int verticalInset, Runnable action) {
        int left = view.getPaddingLeft(), top = view.getPaddingTop(), right = view.getPaddingRight(), bottom = view.getPaddingBottom();
        view.setBackground(new RippleDrawable(ColorStateList.valueOf(selected),
                new InsetDrawable(background(background, radius), 0, px(verticalInset), 0, px(verticalInset)), null));
        view.setPadding(left, top, right, bottom);
        view.setOnClickListener(v -> action.run());
        view.setFocusable(true);
    }

    ActionButton button(String title, boolean primary, Runnable action) {
        ActionButton button = new ActionButton(this, title, primary);
        button.setOnClickListener(v -> action.run());
        return button;
    }

    /** 与桌面设置一致的方形小圆角轨道；保留原生Switch的语义和触摸行为。 */
    Switch vehicleSwitch(String title, boolean checked) {
        Switch toggle = new Switch(activity);
        toggle.setText(title);
        toggle.setTextColor(text);
        toggle.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 24);
        toggle.setShowText(false);
        toggle.setSplitTrack(false);
        toggle.setSwitchMinWidth(px(58));
        toggle.setSwitchPadding(px(12));
        toggle.setThumbTextPadding(0);
        toggle.setThumbTintList(null);
        toggle.setTrackTintList(null);
        StateListDrawable track = new StateListDrawable();
        track.addState(new int[]{-android.R.attr.state_enabled}, switchShape(dark ? "#30363D" : "#F0F3F6", 58, 32, 4));
        track.addState(new int[]{android.R.attr.state_checked}, switchShape(dark ? "#6E9FE8" : "#5B8DEF", 58, 32, 4));
        track.addState(new int[]{}, switchShape(dark ? "#3D4752" : "#DDE5ED", 58, 32, 4));
        StateListDrawable thumb = new StateListDrawable();
        thumb.addState(new int[]{-android.R.attr.state_enabled}, switchThumb(dark ? "#59636E" : "#C3CBD3"));
        thumb.addState(new int[]{android.R.attr.state_checked}, switchThumb("#FFFFFF"));
        thumb.addState(new int[]{}, switchThumb(dark ? "#A0AEBC" : "#8A98A8"));
        toggle.setTrackDrawable(track);
        toggle.setThumbDrawable(thumb);
        toggle.setBackground(new RippleDrawable(ColorStateList.valueOf(selected), null, background(Color.WHITE, 4)));
        pad(toggle, 12, 0, 12, 0);
        toggle.setMinHeight(px(76));
        toggle.setMinimumWidth(px(84));
        toggle.setChecked(checked);
        return toggle;
    }

    private GradientDrawable switchShape(String color, int width, int height, int radius) {
        GradientDrawable shape = new GradientDrawable() {
            @Override public boolean getPadding(Rect padding) {
                padding.set(px(5), px(5), px(5), px(5)); return true;
            }
        };
        shape.setColor(color(color)); shape.setCornerRadius(px(radius));
        shape.setSize(px(width), px(height));
        return shape;
    }

    private Drawable switchThumb(String color) {
        // InsetDrawable会向Switch报告opticalInsets，导致轨道被二次裁小；仅报告内容padding。
        return new Drawable() {
            final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
            final RectF visible = new RectF();
            { paint.setColor(NativeViews.color(color)); }
            @Override public void draw(Canvas canvas) {
                Rect bounds = getBounds();
                visible.set(bounds.left + px(5), bounds.top + px(5), bounds.right - px(5), bounds.bottom - px(5));
                canvas.drawRoundRect(visible, px(2), px(2), paint);
            }
            @Override public boolean getPadding(Rect padding) {
                padding.set(px(5), px(5), px(5), px(5)); return true;
            }
            @Override public int getIntrinsicWidth() { return px(32); }
            @Override public int getIntrinsicHeight() { return px(32); }
            @Override public void setAlpha(int alpha) { paint.setAlpha(alpha); invalidateSelf(); }
            @Override public void setColorFilter(android.graphics.ColorFilter filter) { paint.setColorFilter(filter); invalidateSelf(); }
            @Override public int getOpacity() { return PixelFormat.TRANSLUCENT; }
        };
    }

    ScrollView scroll(LinearLayout content) {
        ScrollView scroll = new ScrollView(activity);
        scroll.setFillViewport(true);
        scroll.setClipToPadding(false);
        scroll.setOverScrollMode(View.OVER_SCROLL_IF_CONTENT_SCROLLS);
        scroll.addView(content, new ScrollView.LayoutParams(-1, -2));
        return scroll;
    }

    View divider() {
        View view = new View(activity);
        view.setBackgroundColor(line);
        view.setLayoutParams(new LinearLayout.LayoutParams(-1, px(1)));
        return view;
    }

    void space(LinearLayout parent, int height) {
        parent.addView(new View(activity), new LinearLayout.LayoutParams(1, px(height)));
    }

    void gap(LinearLayout parent, int width) {
        parent.addView(new View(activity), new LinearLayout.LayoutParams(px(width), 1));
    }

    static final class ActionButton extends TextView {
        private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final NativeViews ui;
        private boolean busy, indeterminate;
        private int progress;

        ActionButton(NativeViews ui, String title, boolean primary) {
            super(ui.activity);
            this.ui = ui;
            setText(title);
            setTextColor(primary ? Color.WHITE : ui.text);
            setTextSize(TypedValue.COMPLEX_UNIT_DIP, 20);
            setTypeface(Typeface.create("sans-serif-medium", Typeface.NORMAL));
            setGravity(Gravity.CENTER);
            setIncludeFontPadding(false);
            setMinHeight(ui.px(76));
            setMinWidth(ui.px(104));
            setBackground(new InsetDrawable(primary
                    ? ui.background(ui.control, 4)
                    : ui.background(ui.raised, 4),
                    0, ui.px(10), 0, ui.px(10)));
            ui.pad(this, 20, 10, 20, 10);
            setClickable(true);
            setFocusable(true);
        }

        void progress(String label, boolean busy, boolean indeterminate, int progress) {
            this.busy = busy;
            this.indeterminate = indeterminate;
            this.progress = Math.max(0, Math.min(100, progress));
            setText(label);
            setEnabled(!busy);
            setContentDescription(label);
            invalidate();
        }

        /** 一次性重设文案、底色、字色与忙碌动画；四个状态必须整组写，避免残留上一状态。 */
        void stage(String label, int fill, int labelColor, boolean busy) {
            this.busy = busy;
            this.indeterminate = busy;
            setText(label);
            setTextColor(labelColor);
            setBackground(new InsetDrawable(ui.background(fill, 4), 0, ui.px(10), 0, ui.px(10)));
            setEnabled(!busy);
            setContentDescription(label);
            invalidate();
        }

        @Override protected void onDraw(Canvas canvas) {
            if (busy) {
                int save = canvas.save();
                android.graphics.Path path = new android.graphics.Path();
                path.addRoundRect(0, ui.px(10), getWidth(), getHeight() - ui.px(10), ui.px(4), ui.px(4),
                        android.graphics.Path.Direction.CW);
                canvas.clipPath(path);
                paint.setColor(color(ui.dark ? "#4D8FB8F5" : "#4DFFFFFF"));
                if (indeterminate) {
                    float left = ((android.os.SystemClock.uptimeMillis() % 1600) / 1600f
                            * 1.35f - .35f) * getWidth();
                    canvas.drawRect(left, 0, left + getWidth() * .35f, getHeight(), paint);
                } else {
                    canvas.drawRect(0, 0, getWidth() * progress / 100f, getHeight(), paint);
                }
                canvas.restoreToCount(save);
                if (indeterminate && isShown()) postInvalidateOnAnimation();
            }
            super.onDraw(canvas);
        }

        @Override public CharSequence getAccessibilityClassName() {
            return android.widget.Button.class.getName();
        }
    }
}

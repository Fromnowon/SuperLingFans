package com.zzh.superlingfans.ui;

import android.content.Context;
import android.widget.Adapter;
import android.widget.Spinner;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

/**
 * 选项下拉：默认走系统 Spinner 弹窗，那是平台样式，和自绘界面不搭。
 * 这里只拦下点击，改成自己的选择器；setSelection、取值和选中监听语义全部保持不变。
 */
final class NativeChoiceSpinner extends Spinner {
    interface Picker {
        void pick(String title, List<String> labels, int selected, Consumer<Integer> onPicked);
    }

    private final Picker picker;

    NativeChoiceSpinner(Context context, Picker picker) {
        super(context, MODE_DIALOG);
        this.picker = picker;
    }

    @Override public boolean performClick() {
        Adapter adapter = getAdapter();
        if (!isEnabled() || adapter == null || adapter.getCount() == 0) return false;
        List<String> labels = new ArrayList<>(adapter.getCount());
        for (int index = 0; index < adapter.getCount(); index++) {
            labels.add(String.valueOf(adapter.getItem(index)));
        }
        CharSequence prompt = getPrompt();
        picker.pick(prompt == null ? "" : prompt.toString(), labels,
                getSelectedItemPosition(), this::setSelection);
        return true;
    }
}

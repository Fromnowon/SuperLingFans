package com.zzh.superlingfans.location;

import android.content.Context;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

/** A9 行驶跳点统计存储：只保存本机真实行程，不做任何示例填充。 */
public final class LocationJumpStore {
    private static final String FILE_NAME = "location_jumps.json";
    /** 只保留最近 20 段行程。 */
    private static final int MAX_TRIPS = 20;

    private LocationJumpStore() {
    }

    @NonNull
    private static File file(@NonNull Context context) {
        return new File(context.getApplicationContext().getFilesDir(), FILE_NAME);
    }

    /** 追加一段行程统计（最新在前）。 */
    public static synchronized void append(@NonNull Context context,
                                           @NonNull LocationJumpStats stats) {
        if (!stats.hasData) return;
        try {
            JSONArray trips = readTrips(context);
            JSONArray next = new JSONArray();
            next.put(stats.toJson());
            for (int i = 0; i < trips.length() && i < MAX_TRIPS - 1; i++) {
                next.put(trips.get(i));
            }
            write(context, next);
        } catch (Throwable ignored) {
        }
    }

    /** 最新一段行程；没有数据返回 null（页面据此显示空态，绝不画假数据）。 */
    @Nullable
    public static synchronized JSONObject latest(@NonNull Context context) {
        JSONArray trips = readTrips(context);
        return trips.length() == 0 ? null : trips.optJSONObject(0);
    }

    @NonNull
    private static JSONArray readTrips(@NonNull Context context) {
        File file = file(context);
        if (!file.isFile()) return new JSONArray();
        try (FileInputStream in = new FileInputStream(file)) {
            byte[] buffer = new byte[(int) file.length()];
            int read = in.read(buffer);
            if (read <= 0) return new JSONArray();
            return new JSONArray(new String(buffer, 0, read, StandardCharsets.UTF_8));
        } catch (Throwable ignored) {
            return new JSONArray();
        }
    }

    private static void write(@NonNull Context context, @NonNull JSONArray trips) {
        try (FileOutputStream out = new FileOutputStream(file(context), false)) {
            out.write(trips.toString().getBytes(StandardCharsets.UTF_8));
        } catch (Throwable ignored) {
        }
    }

    /** 读取跳点列表（时间戳, 距离）。 */
    @NonNull
    public static List<double[]> points(@NonNull JSONObject trip) {
        List<double[]> result = new ArrayList<>();
        JSONArray array = trip.optJSONArray("points");
        if (array == null) return result;
        for (int i = 0; i < array.length(); i++) {
            JSONArray item = array.optJSONArray(i);
            if (item == null || item.length() < 2) continue;
            result.add(new double[]{item.optDouble(0), item.optDouble(1)});
        }
        return result;
    }
}

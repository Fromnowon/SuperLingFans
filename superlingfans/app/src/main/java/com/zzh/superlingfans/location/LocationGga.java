package com.zzh.superlingfans.location;

import androidx.annotation.Nullable;

/** NMEA GGA 解析（只取经纬度与卫星数，插件不改 NMEA，因此这是"原始解"）。 */
public final class LocationGga {

    /** 解析结果：{lat, lon, satellites}。 */
    public static final class Fix {
        public final double lat;
        public final double lon;
        public final int satellites;

        Fix(double lat, double lon, int satellites) {
            this.lat = lat;
            this.lon = lon;
            this.satellites = satellites;
        }
    }

    private LocationGga() {
    }

    /** 例：$GNGGA,091732.00,2309.48701,N,10623.60341,E,1,29,0.72,766.5,M,,M,,*5A */
    @Nullable
    public static Fix parse(@Nullable String sentence) {
        if (sentence == null) {
            return null;
        }
        int index = sentence.indexOf("GGA,");
        if (index < 0) {
            return null;
        }
        // fields[0]=UTC 时间，[1]=纬度，[2]=N/S，[3]=经度，[4]=E/W，[5]=定位质量，[6]=卫星数
        String[] fields = sentence.substring(index + 4).split(",");
        if (fields.length < 7) {
            return null;
        }
        double lat = parseDdmm(fields[1]);
        double lon = parseDdmm(fields[3]);
        if (Double.isNaN(lat) || Double.isNaN(lon)) {
            return null;
        }
        if (fields[2].startsWith("S")) {
            lat = -lat;
        }
        if (fields[4].startsWith("W")) {
            lon = -lon;
        }
        if (lat == 0 && lon == 0) {
            return null;
        }
        int satellites = 0;
        try {
            satellites = Integer.parseInt(fields[6].trim());
        } catch (NumberFormatException ignored) {
        }
        return new Fix(lat, lon, satellites);
    }

    /** ddmm.mmmm / dddmm.mmmm → 十进制度。 */
    static double parseDdmm(String text) {
        if (text == null || text.isEmpty()) {
            return Double.NaN;
        }
        int dot = text.indexOf('.');
        if (dot < 3) {
            return Double.NaN;
        }
        try {
            double degrees = Double.parseDouble(text.substring(0, dot - 2));
            double minutes = Double.parseDouble(text.substring(dot - 2));
            return degrees + minutes / 60.0;
        } catch (RuntimeException error) {
            return Double.NaN;
        }
    }
}

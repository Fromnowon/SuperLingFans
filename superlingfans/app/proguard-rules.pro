-keep class com.zzh.superlingfans.adb.** { *; }

# 保留 ADB/原生 Hook 与状态接口的稳定类名，便于 logcat 诊断和本地验收。
-keep class com.zzh.superlingfans.** { *; }

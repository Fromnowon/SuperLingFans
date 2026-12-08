package com.zzh.superlingfans.hook;

import androidx.annotation.NonNull;

import com.zzh.superlingfans.adb.AdbShellClient;

/** Hook 运行时唯一远端传输入口。 */
public final class HookRuntimeTransport {
    private final AdbShellClient client;
    private boolean transientScriptsCleaned;

    public HookRuntimeTransport(@NonNull AdbShellClient client) {
        this.client = client;
    }

    public synchronized boolean connect() {
        if (!client.isConnected() && !client.connect()) return false;
        if (!transientScriptsCleaned) {
            String output = client.execute(
                    "rm -f /data/local/tmp/lf_superlingfans_*.js"
                            + " /data/local/tmp/lf_superlingfans_*.js.output"
                            + " /data/local/tmp/lf_superlingfans_*.js.diagnostic"
                            + " /data/local/tmp/lf_superlingfans_*.js.batch");
            if (output.startsWith("ADB_")) return false;
            transientScriptsCleaned = true;
        }
        return true;
    }
    @NonNull public String shell(@NonNull String command) { return client.execute(command); }
    public void pushScript(@NonNull byte[] plaintext, @NonNull String remote) throws Exception {
        if (!connect()) throw new IllegalStateException("ADB_NOT_CONNECTED");
        client.pushBytes(plaintext, remote);
    }
    public void pushText(@NonNull String text, @NonNull String remote) throws Exception {
        client.pushUtf8Text(text, remote);
    }
    public void deleteTransientScripts(@NonNull String... remotes) {
        if (remotes.length == 0) return;
        StringBuilder command = new StringBuilder("rm -f");
        for (String remote : remotes) {
            command.append(' ').append(shellArg(remote));
        }
        client.execute(command.toString());
    }

    @NonNull
    private static String shellArg(@NonNull String value) {
        return "'" + value.replace("'", "'\\''") + "'";
    }
}

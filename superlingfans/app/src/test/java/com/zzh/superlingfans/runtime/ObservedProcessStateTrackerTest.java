package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;

import org.junit.Test;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

public final class ObservedProcessStateTrackerTest {
    @Test
    public void initializesObservedProcessFromPidofAndPublishesProperties() {
        FakeShell shell = new FakeShell();
        shell.pidofOutput = "321 654";
        ObservedProcessStateTracker tracker = new ObservedProcessStateTracker(shell);

        tracker.updateObservedProcesses(
                Collections.singleton("com.autonavi.amapauto"), true);

        assertEquals("321 654", join(tracker.pids("com.autonavi.amapauto")));
        assertTrue(shell.commands.contains(
                "pidof 'com.autonavi.amapauto' 2>/dev/null"));
        assertTrue(shell.commands.contains(
                "setprop 'debug.lf.process.com_autonavi_amapauto.running' '1'; "
                        + "setprop 'debug.lf.process.com_autonavi_amapauto.pids' '321 654'"));
    }

    @Test
    public void processEventsUpdateOnlyObservedProcessProperties() {
        FakeShell shell = new FakeShell();
        ObservedProcessStateTracker tracker = new ObservedProcessStateTracker(shell);
        tracker.updateObservedProcesses(
                Collections.singleton("com.autonavi.amapauto"), false);

        assertTrue(tracker.onProcessEvent("com.autonavi.amapauto", 321, true));
        assertEquals("321", join(tracker.pids("com.autonavi.amapauto")));
        assertTrue(tracker.onProcessEvent("com.autonavi.amapauto", 321, false));
        assertEquals("", join(tracker.pids("com.autonavi.amapauto")));
        assertTrue(shell.commands.contains(
                "setprop 'debug.lf.process.com_autonavi_amapauto.running' '0'; "
                        + "setprop 'debug.lf.process.com_autonavi_amapauto.pids' ''"));
    }

    @NonNull
    private static String join(@NonNull Iterable<Integer> values) {
        StringBuilder joined = new StringBuilder();
        for (Integer value : values) {
            if (joined.length() > 0) joined.append(' ');
            joined.append(value);
        }
        return joined.toString();
    }

    private static final class FakeShell implements ObservedProcessStateTracker.Shell {
        final List<String> commands = new ArrayList<>();
        String pidofOutput = "";

        @Override
        public boolean isConnected() {
            return true;
        }

        @Override
        @NonNull
        public String execute(@NonNull String command) {
            commands.add(command);
            if (command.startsWith("pidof ")) return pidofOutput;
            return "";
        }
    }
}

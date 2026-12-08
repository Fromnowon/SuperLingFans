package com.zzh.superlingfans.adb;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertThrows;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.charset.StandardCharsets;

public class AdbShellClientTest {
    @Test
    public void recognizesLibraryRemoteCloseAsShellEof() {
        assertTrue(AdbShellClient.isRemoteShellClosed(new IOException("Stream closed.")));
        assertTrue(AdbShellClient.isRemoteShellClosed(new IOException("Stream closed")));
    }

    @Test
    public void doesNotHideOtherIoFailures() {
        assertFalse(AdbShellClient.isRemoteShellClosed(new IOException("Connection reset")));
        assertFalse(AdbShellClient.isRemoteShellClosed(new IOException()));
    }

    @Test
    public void framesCommandWithCompletionMarkerOnANewLine() {
        String framed = AdbShellClient.frameShellCommand("echo ready # comment");

        assertTrue(framed.startsWith("echo ready # comment\n"));
        assertTrue(framed.contains("LF_SUPERLINGFANS_SHELL_END_7F31"));
    }

    @Test
    public void stripsCompletionMarkerFromCommandOutput() {
        String output = "first\nsecond\nLF_SUPERLINGFANS_SHELL_END_7F31\n";

        assertEquals("first\nsecond", AdbShellClient.stripShellEndMarker(output));
    }

    @Test
    public void rootIdentityRequiresExactUidZeroRootToken() {
        assertTrue(AdbShellClient.isRootIdentity(
                "uid=0(root) gid=0(root) groups=0(root),1003(graphics)"));
        assertFalse(AdbShellClient.isRootIdentity(
                "uid=2000(shell) gid=2000(shell) groups=1003(graphics)"));
        assertFalse(AdbShellClient.isRootIdentity("uid=0(system) gid=0(root)"));
        assertFalse(AdbShellClient.isRootIdentity("message=uid=0(rooted)"));
    }

    @Test
    public void syncOkayResponseContainsNoLengthField() throws Exception {
        AdbShellClient.readSyncStatus(new ByteArrayInputStream(
                "OKAY".getBytes(StandardCharsets.US_ASCII)));
    }

    @Test
    public void syncFailResponseReadsBoundedMessage() {
        byte[] message = "permission denied".getBytes(StandardCharsets.UTF_8);
        ByteBuffer response = ByteBuffer.allocate(8 + message.length)
                .order(ByteOrder.LITTLE_ENDIAN)
                .put("FAIL".getBytes(StandardCharsets.US_ASCII))
                .putInt(message.length)
                .put(message);

        assertThrows(IllegalStateException.class, () ->
                AdbShellClient.readSyncStatus(new ByteArrayInputStream(response.array())));
    }

    @Test
    public void syncTruncatedAndUnknownResponsesAreRejected() {
        assertThrows(IllegalStateException.class, () ->
                AdbShellClient.readSyncStatus(new ByteArrayInputStream(
                        "OK".getBytes(StandardCharsets.US_ASCII))));
        assertThrows(IllegalStateException.class, () ->
                AdbShellClient.readSyncStatus(new ByteArrayInputStream(
                        "NOPE".getBytes(StandardCharsets.US_ASCII))));
    }

    @Test
    public void completeInjectionExitRequiresDigitAndNewline() {
        assertFalse(AdbShellClient.hasCompleteInjectionExit("LF_SUPERLINGFANS_EXIT:"));
        assertFalse(AdbShellClient.hasCompleteInjectionExit("LF_SUPERLINGFANS_EXIT:0"));
        assertTrue(AdbShellClient.hasCompleteInjectionExit("ok\nLF_SUPERLINGFANS_EXIT:0\n"));
        assertTrue(AdbShellClient.hasCompleteInjectionExit("LF_SUPERLINGFANS_EXIT:125\r\n"));
    }

    @Test
    public void wrapRootEnvelopeUsesTrapToPreventOrphanSleep() {
        String wrapped = AdbShellClient.wrapRootEnvelope("echo hi", 8000L);
        assertTrue(wrapped.contains("trap '\\''kill -9 $lf_v1_sp"));
        assertTrue(wrapped.contains("kill -TERM $lf_v1_td"));
    }
}

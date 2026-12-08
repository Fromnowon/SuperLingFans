package com.zzh.superlingfans.ui;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertThrows;
import static org.junit.Assert.assertTrue;

import org.json.JSONObject;
import org.junit.Test;

public final class NativeCommandProtocolTest {
    @Test
    public void parsesStrictVersionOneEnvelope() throws Exception {
        NativeCommandRequest request = NativeCommandRequest.parse(
                "{\"apiVersion\":1,\"requestId\":\"r-1\",\"payload\":{\"enabled\":true}}");
        request.requirePayloadFields("enabled");
        assertEquals("r-1", request.requestId);
    }

    @Test
    public void rejectsUnknownRootAndPayloadFields() throws Exception {
        assertProtocolCode("UNKNOWN_FIELD", () -> NativeCommandRequest.parse(
                "{\"apiVersion\":1,\"requestId\":\"r\",\"payload\":{},\"extra\":1}"));
        NativeCommandRequest request = NativeCommandRequest.parse(
                "{\"apiVersion\":1,\"requestId\":\"r\",\"payload\":{\"extra\":1}}");
        assertProtocolCode("UNKNOWN_FIELD", request::requirePayloadFields);
    }

    @Test
    public void rejectsUnsupportedVersionAndOversizedEnvelope() {
        assertProtocolCode("API_VERSION_UNSUPPORTED", () -> NativeCommandRequest.parse(
                "{\"apiVersion\":2,\"requestId\":\"r\",\"payload\":{}}"));
        StringBuilder oversized = new StringBuilder();
        while (oversized.length() <= NativeCommandRequest.MAX_JSON_CHARS) oversized.append('x');
        assertProtocolCode("PAYLOAD_TOO_LARGE",
                () -> NativeCommandRequest.parse(oversized.toString()));
    }

    @Test
    public void resultEnvelopePreservesStructuredData() throws Exception {
        JSONObject result = new JSONObject(NativeCommandResult.success(
                "r-2", "OK", new JSONObject().put("state", "connected")));
        assertTrue(result.getBoolean("ok"));
        assertEquals("r-2", result.getString("requestId"));
        assertEquals("connected", result.getJSONObject("data").getString("state"));
    }

    @Test
    public void removedAuthorizationAndUpdateCommandsAreNotAccepted() {
        assertNull(NativeCommand.find("commerce.order.create"));
        assertNull(NativeCommand.find("identity.refresh"));
        assertNull(NativeCommand.find("launcher.liteSettings.open"));
        assertNull(NativeCommand.find("shellUpdate.install"));
        assertNull(NativeCommand.find("update.check"));
    }

    @Test
    public void featureEnableUsesTheAsyncBridge() {
        assertTrue(NativeCommandRouter.supportsAsyncExecute(NativeCommand.FEATURE_ENABLE));
        assertFalse(NativeCommandRouter.supportsAsyncExecute(NativeCommand.FEATURE_VALUE_SET));
    }

    @Test
    public void vehicleAndUserStatusOperationsWaitOnTheAsyncBridge() {
        assertTrue(NativeCommandRouter.supportsAsyncExecute(NativeCommand.VEHICLE_MODEL_SET));
        assertTrue(NativeCommandRouter.supportsAsyncExecute(NativeCommand.CONNECTION_CONNECT));
        assertTrue(NativeCommandRouter.supportsAsyncExecute(NativeCommand.DEVICE_REFRESH));
        assertTrue(NativeCommandRouter.supportsAsyncExecute(
                NativeCommand.STEERING_RULES_REFRESH));
        assertTrue(NativeCommandRouter.supportsAsyncExecute(
                NativeCommand.STEERING_RULES_SAVE));
        assertTrue(NativeCommandRouter.supportsAsyncExecute(NativeCommand.DIAGNOSTIC_EXPORT));
    }

    @Test
    public void safetyModeReleaseUsesTheAsyncBridge() {
        assertTrue(NativeCommandRouter.supportsAsyncExecute(NativeCommand.SAFETY_MODE_RELEASE));
        assertFalse(NativeCommandRouter.supportsAsyncExecute(NativeCommand.SAFETY_MODE_GET));
    }

    @Test
    public void failureEnvelopeCanCarryUpdatedData() throws Exception {
        JSONObject data = new JSONObject().put("path", "/data/local/tmp/diagnostic.json");
        JSONObject result = new JSONObject(NativeCommandResult.failure(
                "r-3", "EXPORT_FAILED", "导出失败", data));
        assertFalse(result.getBoolean("ok"));
        assertEquals("/data/local/tmp/diagnostic.json",
                result.getJSONObject("data").getString("path"));
    }

    private static void assertProtocolCode(String expected, ThrowingRunnable runnable) {
        NativeCommandRequest.ProtocolException error = assertThrows(
                NativeCommandRequest.ProtocolException.class, runnable::run);
        assertEquals(expected, error.code);
    }

    private interface ThrowingRunnable {
        void run() throws Exception;
    }
}

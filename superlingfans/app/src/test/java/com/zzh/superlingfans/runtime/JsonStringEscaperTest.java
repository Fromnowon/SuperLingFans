package com.zzh.superlingfans.runtime;

import static org.junit.Assert.assertEquals;

import org.json.JSONObject;
import org.junit.Test;

public final class JsonStringEscaperTest {
    @Test
    public void escapesEveryJsonControlCharacter() throws Exception {
        String source = "uid\u0000\u000b\u001e\b\f\n\r\t\\\"尾";
        String json = "{\"uid\":\"" + JsonStringEscaper.escape(source) + "\"}";

        assertEquals(source, new JSONObject(json).getString("uid"));
    }
}

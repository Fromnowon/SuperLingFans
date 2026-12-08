package com.zzh.superlingfans.artwork;

import androidx.annotation.NonNull;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

public final class KugouArtworkFetcher implements MusicArtworkRequestCoordinator.ArtworkFetcher {
    private static final String SEARCH_ENDPOINT =
            "http://mobilecdn.kugou.com/api/v3/search/song";
    private static final String HTTP_DNS_ENDPOINT = "http://223.5.5.5/resolve";
    private static final int MAX_ARTWORK_BYTES = 5 * 1024 * 1024;
    private final Map<String, String> resolvedHosts = new HashMap<>();

    @NonNull
    @Override
    public byte[] fetch(@NonNull String title, @NonNull String artist,
                        @NonNull MusicArtworkRequestCoordinator.CancellationToken token)
            throws Exception {
        String keyword = URLEncoder.encode((title + " " + artist).trim(),
                StandardCharsets.UTF_8.name());
        String searchUrl = SEARCH_ENDPOINT + "?keyword=" + keyword + "&page=1&pagesize=1";
        JSONObject root = new JSONObject(new String(read(searchUrl, token, 512 * 1024),
                StandardCharsets.UTF_8));
        JSONObject data = root.optJSONObject("data");
        JSONArray songs = data == null ? null : data.optJSONArray("info");
        JSONObject song = songs == null || songs.length() == 0 ? null : songs.optJSONObject(0);
        JSONObject transParam = song == null ? null : song.optJSONObject("trans_param");
        String coverUrl = transParam == null ? "" : transParam.optString("union_cover", "");
        if (coverUrl.isEmpty()) {
            throw new IOException("cover not found");
        }
        coverUrl = coverUrl.replace("{size}", "400");
        if (coverUrl.startsWith("//")) {
            coverUrl = "https:" + coverUrl;
        }
        return read(coverUrl, token, MAX_ARTWORK_BYTES);
    }

    @NonNull
    private byte[] read(@NonNull String url,
                        @NonNull MusicArtworkRequestCoordinator.CancellationToken token,
                        int maxBytes) throws IOException {
        URL source = new URL(url);
        String host = source.getHost();
        String address = resolveHost(host, token);
        if (address.isEmpty()) {
            throw new java.net.UnknownHostException(host);
        }
        int port = source.getPort();
        String portText = port > 0 ? ":" + port : "";
        String resolvedUrl = "http://" + address + portText + source.getFile();
        return readOnce(resolvedUrl, host, token, maxBytes);
    }

    @NonNull
    private String resolveHost(@NonNull String host,
                               @NonNull MusicArtworkRequestCoordinator.CancellationToken token)
            throws IOException {
        String cached = resolvedHosts.get(host);
        if (cached != null) {
            return cached;
        }
        String query = URLEncoder.encode(host, StandardCharsets.UTF_8.name());
        byte[] response = readOnce(HTTP_DNS_ENDPOINT + "?name=" + query + "&type=A",
                "", token, 256 * 1024);
        try {
            JSONObject root = new JSONObject(new String(response, StandardCharsets.UTF_8));
            JSONArray answers = root.optJSONArray("Answer");
            if (root.optInt("Status", -1) != 0 || answers == null) {
                return "";
            }
            for (int index = 0; index < answers.length(); index++) {
                JSONObject answer = answers.optJSONObject(index);
                if (answer == null || answer.optInt("type", 0) != 1) continue;
                String address = answer.optString("data", "").trim();
                if (address.matches("\\d{1,3}(?:\\.\\d{1,3}){3}")) {
                    resolvedHosts.put(host, address);
                    return address;
                }
            }
            return "";
        } catch (org.json.JSONException invalidResponse) {
            throw new IOException("invalid HTTP DNS response", invalidResponse);
        }
    }

    @NonNull
    private static byte[] readOnce(@NonNull String url, @NonNull String hostOverride,
                                   @NonNull MusicArtworkRequestCoordinator.CancellationToken token,
                                   int maxBytes) throws IOException {
        if (token.isCancelled()) {
            throw new IOException("request cancelled");
        }
        HttpURLConnection connection = (HttpURLConnection) new URL(url).openConnection();
        MusicArtworkRequestCoordinator.Disconnectable disconnectable = connection::disconnect;
        token.attach(disconnectable);
        try {
            connection.setConnectTimeout(5000);
            connection.setReadTimeout(8000);
            connection.setRequestProperty("Accept-Encoding", "identity");
            connection.setRequestProperty("User-Agent", "Mozilla/5.0");
            if (!hostOverride.isEmpty()) {
                connection.setRequestProperty("Host", hostOverride);
            }
            int responseCode = connection.getResponseCode();
            if (responseCode < 200 || responseCode >= 300) {
                throw new IOException("HTTP " + responseCode);
            }
            try (InputStream input = connection.getInputStream();
                 ByteArrayOutputStream output = new ByteArrayOutputStream()) {
                byte[] buffer = new byte[8192];
                int total = 0;
                int read;
                while ((read = input.read(buffer)) != -1) {
                    if (token.isCancelled()) {
                        throw new IOException("request cancelled");
                    }
                    total += read;
                    if (total > maxBytes) {
                        throw new IOException("response too large");
                    }
                    output.write(buffer, 0, read);
                }
                return output.toByteArray();
            }
        } finally {
            token.detach(disconnectable);
            connection.disconnect();
        }
    }
}

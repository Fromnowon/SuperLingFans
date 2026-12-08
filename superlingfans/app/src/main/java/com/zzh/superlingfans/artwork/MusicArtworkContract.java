package com.zzh.superlingfans.artwork;

/** SystemUI 与超级菱粉之间的底栏封面请求协议。 */
public final class MusicArtworkContract {
    public static final String METHOD_REQUEST = "requestMusicArtwork";
    public static final String METHOD_GET = "getMusicArtwork";

    public static final String EXTRA_REQUEST_SERIAL = "requestSerial";
    public static final String EXTRA_TRACK_KEY = "trackKey";
    public static final String EXTRA_TITLE = "title";
    public static final String EXTRA_ARTIST = "artist";
    public static final String EXTRA_STATUS = "status";
    public static final String EXTRA_ARTWORK_FD = "artworkFd";

    public static final String STATUS_PENDING = "pending";
    public static final String STATUS_READY = "ready";
    public static final String STATUS_FAILED = "failed";
    public static final String STATUS_STALE = "stale";

    private MusicArtworkContract() {
    }
}

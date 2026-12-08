import Java from "frida-java-bridge";

const STATUS_URI = "content://com.zzh.superlingfans.status";
const METHOD_REQUEST = "requestMusicArtwork";
const METHOD_GET = "getMusicArtwork";
const POLL_INTERVAL_MS = 120;

type ArtworkLogger = (message: string) => void;
type ArtworkReceiver = (trackKey: string, bitmap: any) => void;

export type IndependentArtworkRequester = {
  request: (trackKey: string, title: string, artist: string, receiver: ArtworkReceiver) => void;
  reset: () => void;
};

function text(value: unknown): string {
  if (value === null || value === undefined) return "";
  try { return String(value).trim(); } catch { return ""; }
}

export function createIndependentArtworkRequester(context: any,
                                                   log: ArtworkLogger): IndependentArtworkRequester {
  const resolver = context.getContentResolver();
  const Uri = Java.use("android.net.Uri");
  const Bundle = Java.use("android.os.Bundle");
  const BitmapFactory = Java.use("android.graphics.BitmapFactory");
  const AutoCloseInputStream = Java.use("android.os.ParcelFileDescriptor$AutoCloseInputStream");
  const endpoint = Uri.parse(STATUS_URI);
  let currentTrackKey = "";
  let requestSerial = 0;
  let pollTimer: any = null;

  function cancelPoll(): void {
    if (pollTimer !== null) clearTimeout(pollTimer);
    pollTimer = null;
  }

  function readReadyBitmap(result: any): any {
    const descriptor = result.getParcelable("artworkFd");
    if (!descriptor) return null;
    let stream: any = null;
    try {
      stream = AutoCloseInputStream.$new(descriptor);
      return BitmapFactory.decodeStream(stream);
    } finally {
      try {
        if (stream) stream.close();
        else descriptor.close();
      } catch { /* descriptor already closed */ }
    }
  }

  function handleResult(result: any, serial: number, trackKey: string,
                        receiver: ArtworkReceiver): boolean {
    if (!result || serial !== requestSerial || trackKey !== currentTrackKey) return true;
    const echoedSerial = Number(result.getLong("requestSerial", -1));
    const echoedTrackKey = text(result.getString("trackKey", ""));
    if (echoedSerial !== serial || echoedTrackKey !== trackKey) {
      log(`artwork_stale_result_discarded serial=${echoedSerial} track=${echoedTrackKey}`);
      return true;
    }
    const status = text(result.getString("status", "failed"));
    if (status === "ready") {
      try {
        const bitmap = readReadyBitmap(result);
        if (bitmap) {
          const retained = Java.retain(bitmap);
          Java.scheduleOnMainThread(() => {
            try {
              if (serial === requestSerial && trackKey === currentTrackKey) {
                receiver(trackKey, retained);
                log(`artwork_ready_applied serial=${serial} track=${trackKey}`);
              }
            } finally {
              try { retained.$dispose(); } catch { /* retained wrapper cleanup */ }
            }
          });
        }
        else log(`artwork_decode_failed serial=${serial} track=${trackKey}`);
      } catch (error) {
        log(`artwork_decode_failed serial=${serial} track=${trackKey} error=${error}`);
      }
      return true;
    }
    if (status === "failed" || status === "stale") {
      log(`artwork_request_${status} serial=${serial} track=${trackKey}`);
      return true;
    }
    return false;
  }

  function poll(serial: number, trackKey: string, receiver: ArtworkReceiver): void {
    if (serial !== requestSerial || trackKey !== currentTrackKey) return;
    try {
      const extras = Bundle.$new();
      extras.putLong("requestSerial", serial);
      extras.putString("trackKey", trackKey);
      const result = resolver.call(endpoint, METHOD_GET, null, extras);
      if (handleResult(result, serial, trackKey, receiver)) return;
    } catch (error) {
      log(`artwork_poll_failed serial=${serial} track=${trackKey} error=${error}`);
    }
    pollTimer = setTimeout(() => {
      pollTimer = null;
      Java.perform(() => poll(serial, trackKey, receiver));
    }, POLL_INTERVAL_MS);
  }

  return {
    request(trackKey: string, title: string, artist: string,
            receiver: ArtworkReceiver): void {
      if (!trackKey || !title) return;
      if (trackKey === currentTrackKey) return;
      cancelPoll();
      currentTrackKey = trackKey;
      requestSerial += 1;
      const serial = requestSerial;
      try {
        const extras = Bundle.$new();
        extras.putLong("requestSerial", serial);
        extras.putString("trackKey", trackKey);
        extras.putString("title", title);
        extras.putString("artist", artist);
        const result = resolver.call(endpoint, METHOD_REQUEST, null, extras);
        if (handleResult(result, serial, trackKey, receiver)) return;
        poll(serial, trackKey, receiver);
      } catch (error) {
        log(`artwork_submit_failed serial=${serial} track=${trackKey} error=${error}`);
      }
    },
    reset(): void {
      cancelPoll();
      currentTrackKey = "";
      requestSerial += 1;
    },
  };
}

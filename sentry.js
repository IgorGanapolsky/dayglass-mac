// Lightweight, privacy-safe Sentry error reporter for dayglass.io (zero external SDK bloat).
// Runs only on dayglass.io, skips automated browsers and owner devices (?dg_owner=1),
// strips query strings/hashes and emails/tokens, and caps at 3 reports per page load.
(function () {
  try {
    var host = window.location.hostname;
    if (host !== "dayglass.io" && host !== "www.dayglass.io") return;
    if (navigator.webdriver === true) return;
    if (localStorage.getItem("dg_owner") === "1") return;
  } catch (e) {
    return;
  }

  var SENTRY_KEY = "383341a18357f6899793a3e7dc9275d7";
  var ENVELOPE_URL =
    "https://o4509329568235520.ingest.us.sentry.io/api/4512692794621952/envelope/?sentry_key=" +
    SENTRY_KEY +
    "&sentry_version=7";
  var RELEASE = "dayglass-site@2.4.7";
  var MAX_EVENTS = 3;
  var sent = 0;

  function scrub(text) {
    return String(text || "")
      .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "<email>")
      .replace(/\b(?:sk-[A-Za-z0-9_-]{10,}|gh[po]_[A-Za-z0-9]{10,}|DGPRO-[A-Za-z0-9-]+|Bearer\s+[A-Za-z0-9._-]{10,})\b/gi, "<redacted>")
      .slice(0, 400);
  }

  function cleanUrl(raw) {
    try {
      var u = new URL(raw || window.location.href, window.location.origin);
      return u.origin + u.pathname;
    } catch (e) {
      return window.location.origin + window.location.pathname;
    }
  }

  function uuidHex() {
    var out = "";
    for (var i = 0; i < 32; i++) out += Math.floor(Math.random() * 16).toString(16);
    return out;
  }

  function sendError(errType, message, filename, lineno, colno) {
    if (sent >= MAX_EVENTS) return;
    sent += 1;
    try {
      var eventId = uuidHex();
      var pageUrl = cleanUrl(window.location.href);
      var header = JSON.stringify({
        event_id: eventId,
        sent_at: new Date().toISOString(),
        sdk: { name: "dayglass-site.lite", version: "1.0.0" }
      });
      var itemHeader = JSON.stringify({ type: "event" });
      var payload = JSON.stringify({
        event_id: eventId,
        timestamp: Date.now() / 1000,
        platform: "javascript",
        level: "error",
        release: RELEASE,
        environment: "production",
        request: { url: pageUrl },
        tags: { site: "dayglass.io", path: window.location.pathname || "/" },
        exception: {
          values: [
            {
              type: scrub(errType || "Error"),
              value: scrub(message || "Unknown browser error"),
              stacktrace: filename
                ? {
                    frames: [
                      {
                        filename: cleanUrl(filename),
                        lineno: Number(lineno) || 0,
                        colno: Number(colno) || 0
                      }
                    ]
                  }
                : undefined
            }
          ]
        }
      });
      var body = header + "\n" + itemHeader + "\n" + payload;
      if (navigator.sendBeacon) {
        navigator.sendBeacon(ENVELOPE_URL, new Blob([body], { type: "text/plain;charset=UTF-8" }));
      } else if (window.fetch) {
        window.fetch(ENVELOPE_URL, {
          method: "POST",
          body: body,
          mode: "cors",
          keepalive: true
        }).catch(function () {});
      }
    } catch (e) {}
  }

  window.addEventListener("error", function (ev) {
    if (!ev) return;
    var err = ev.error;
    var name = (err && err.name) || "Error";
    var msg = (err && err.message) || ev.message || "Script error";
    sendError(name, msg, ev.filename, ev.lineno, ev.colno);
  });

  window.addEventListener("unhandledrejection", function (ev) {
    var reason = ev && ev.reason;
    var name = (reason && reason.name) || "UnhandledRejection";
    var msg = (reason && reason.message) || String(reason || "Promise rejected");
    sendError(name, msg, "", 0, 0);
  });
})();

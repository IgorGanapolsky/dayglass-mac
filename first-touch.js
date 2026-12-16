// First-touch referral tag for dayglass.io. A visitor who lands with ?utm_source=udonboost.com (or any utm_*)
// keeps that tag for 30 days, even after moving to other pages, so the checkout can carry it to Stripe.
// It stays in this browser (localStorage), is never sent anywhere by this file, and the first tag wins.
(function () {
  var KEY = "dg_first_touch";
  var TTL_MS = 30 * 24 * 60 * 60 * 1000;
  var clean = function (v) { return String(v || "").replace(/[^A-Za-z0-9._-]/g, "").slice(0, 60); };
  var tag = null;
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && saved.utm_source && typeof saved.at === "number" && Date.now() - saved.at < TTL_MS) tag = saved;
    if (!tag) {
      var q = new URLSearchParams(window.location.search);
      var source = clean(q.get("utm_source"));
      if (source) {
        tag = { utm_source: source, utm_medium: clean(q.get("utm_medium")), utm_campaign: clean(q.get("utm_campaign")), at: Date.now() };
        localStorage.setItem(KEY, JSON.stringify(tag));
      }
    }
  } catch (e) { /* private mode or blocked storage: no first-touch tag, checkout still works */ }
  window.DG_FIRST_TOUCH = tag ? { utm_source: tag.utm_source, utm_medium: tag.utm_medium, utm_campaign: tag.utm_campaign } : null;
})();

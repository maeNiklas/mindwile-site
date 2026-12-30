/* Mindwile visitor tracking for partner sites. Usage:
   <script async src="https://mindwile.com/mw.js"></script> */
(function () {
  if (window.__mwTracking) return;
  window.__mwTracking = true;
  var ENDPOINT = 'https://mindwile.com/api/e';
  var VISITOR_KEY = 'mw_visitor_id', SESSION_KEY = 'mw_session_id';
  var ID_RE = /^[A-Za-z0-9]{8,64}$/;

  function randomId() {
    try { return crypto.randomUUID().replace(/-/g, '').slice(0, 24); }
    catch (e) { return Math.random().toString(36).slice(2) + Date.now().toString(36); }
  }
  function stored(storage, key, preset) {
    try {
      var v = storage.getItem(key);
      if (!v) { v = preset || randomId(); storage.setItem(key, v); }
      return v;
    } catch (e) { return preset || randomId(); }
  }

  // A visitor arriving from mindwile.com keeps the same id (?mw_vid=…), if this browser has none yet.
  var url = new URL(location.href), carried = url.searchParams.get('mw_vid');
  if (carried) {
    url.searchParams.delete('mw_vid');
    try { history.replaceState(history.state, '', url.pathname + url.search + url.hash); } catch (e) {}
  }
  var visitorId = stored(localStorage, VISITOR_KEY, carried && ID_RE.test(carried) ? carried : null);
  var sessionId = stored(sessionStorage, SESSION_KEY, null);

  function cut(v, n) { return v ? String(v).slice(0, n) : null; }
  function send(type, label, email) {
    var body = JSON.stringify({
      visitor_id: visitorId, session_id: sessionId, event_type: type,
      path: cut(location.pathname + location.search, 280), label: cut(label, 200),
      referrer: cut(document.referrer, 500), screen: screen.width + 'x' + screen.height,
      language: cut(navigator.language, 32), email: cut(email, 254)
    });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'text/plain' }))) return;
    } catch (e) {}
    try { fetch(ENDPOINT, { method: 'POST', body: body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }); } catch (e) {}
  }

  var lastPath = null;
  function pageview() {
    var p = location.pathname + location.search;
    if (p === lastPath) return;
    lastPath = p;
    setTimeout(function () { send('pageview', document.title); }, 50);
  }
  ['pushState', 'replaceState'].forEach(function (m) {
    var orig = history[m];
    history[m] = function () { var r = orig.apply(this, arguments); pageview(); return r; };
  });
  addEventListener('popstate', pageview);

  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('a, button, [role="button"]') : null;
    if (!el) return;
    var text = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 120);
    var href = el.tagName === 'A' ? el.getAttribute('href') : null;
    // Carry the visitor id to mindwile.com so both visits join the same history.
    if (el.tagName === 'A' && el.href) {
      try {
        var target = new URL(el.href);
        if (/(^|\.)mindwile\.com$/.test(target.hostname)) { target.searchParams.set('mw_vid', visitorId); el.href = target.toString(); }
      } catch (err) {}
    }
    send('click', href ? (text || el.getAttribute('aria-label') || href) + ' → ' + href : (text || el.getAttribute('aria-label') || el.tagName.toLowerCase()));
  }, true);

  document.addEventListener('submit', function (e) {
    var form = e.target, email = null;
    if (!form || !form.elements) return;
    for (var i = 0; i < form.elements.length; i++) {
      var f = form.elements[i];
      if (f.tagName === 'INPUT' && (f.type === 'email' || /mail/i.test(f.name || '')) && f.value) email = f.value;
    }
    send('form_submit', form.getAttribute('name') || form.getAttribute('id') || 'Formulär', email);
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pageview); else pageview();
})();

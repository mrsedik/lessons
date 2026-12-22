/* Mr Sedik — API layer (Apps Script) */

var API_URL = 'https://script.google.com/macros/s/AKfycbzkkGt705ceeyKMJBWgCd7B0iH9IldkJ5Q4jzMsJbBd81j8saO1cUX3Hf63o7reNBnS/exec';

function api(action, data) {
  var payload = Object.assign({ action: action }, data || {});
  var body = JSON.stringify(payload);
  return fetchWithTimeout(body, 20000)
    .then(function (txt) { return JSON.parse(txt); })
    .catch(function () {
      return jsonp(payload).catch(function () {
        throw new Error('Cannot reach the server. Check your connection and try again.');
      });
    });
}

function fetchWithTimeout(body, ms) {
  return new Promise(function (resolve, reject) {
    var done = false;
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = setTimeout(function () {
      if (done) return;
      done = true;
      if (ctrl) { try { ctrl.abort(); } catch (e) {} }
      reject(new Error('timeout'));
    }, ms);
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: body,
      redirect: 'follow',
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      return res.text();
    }).then(function (t) {
      if (done) return;
      done = true; clearTimeout(timer); resolve(t);
    }).catch(function (e) {
      if (done) return;
      done = true; clearTimeout(timer); reject(e);
    });
  });
}

function jsonp(payload) {
  return new Promise(function (resolve, reject) {
    var cb = 'cb_' + Math.random().toString(36).slice(2);
    var script = document.createElement('script');
    var timer = setTimeout(function () {
      cleanup(); reject(new Error('timeout'));
    }, 25000);
    function cleanup() {
      clearTimeout(timer);
      delete window[cb];
      if (script.parentNode) script.parentNode.removeChild(script);
    }
    window[cb] = function (data) { cleanup(); resolve(data); };
    script.onerror = function () { cleanup(); reject(new Error('jsonp error')); };
    script.src = API_URL + '?callback=' + cb + '&payload=' + encodeURIComponent(JSON.stringify(payload));
    document.body.appendChild(script);
  });
}

/* ---------- helpers ---------- */
function el(id) { return document.getElementById(id); }

function cleanCode(v) {
  return String(v === null || v === undefined ? '' : v)
    .replace(/[\s\u200b-\u200f\u202a-\u202e\ufeff]/g, '')
    .toUpperCase();
}

function slowNotice(show, msg) {
  var s = el('login-status');
  if (!s) return;
  if (show) { s.textContent = msg || 'Connecting to the server... the first time can take 10 seconds.'; s.style.display = 'block'; }
  else { s.style.display = 'none'; s.textContent = ''; }
}

function esc(s) {
  return String(s === null || s === undefined ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function toast(msg) {
  var t = el('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(function () { t.classList.remove('show'); }, 2600);
}

function fmtDate(iso) {
  try {
    var d = new Date(iso);
    var p = function (n) { return n < 10 ? '0' + n : '' + n; };
    return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear();
  } catch (e) { return ''; }
}

function fmtDateTime(iso) {
  try {
    var d = new Date(iso);
    var p = function (n) { return n < 10 ? '0' + n : '' + n; };
    return fmtDate(iso) + ' - ' + p(d.getHours()) + ':' + p(d.getMinutes());
  } catch (e) { return ''; }
}

function ytId(input) {
  var s = String(input || '').trim();
  if (!s) return '';
  var m = s.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/);
  if (m) return m[1];
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  return s.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 11);
}

function pctColor(p) {
  if (p >= 85) return '#15803d';
  if (p >= 60) return '#0f766e';
  if (p >= 40) return '#d97706';
  return '#b91c1c';
}

function scoreMessage(p) {
  if (p >= 95) return 'Outstanding! 🎉';
  if (p >= 85) return 'Excellent! 👏';
  if (p >= 70) return 'Very good, keep it up 💪';
  if (p >= 50) return 'Good — a little revision needed 📚';
  return 'Do not worry — review the lesson and try again 🌱';
}

/* ---------- code entry helpers ---------- */
function codeField(id) { return document.getElementById(id); }

function syncSubmitState(inputId, btnId) {
  var i = codeField(inputId), b = document.getElementById(btnId);
  if (!i || !b) return;
  b.disabled = String(i.value || '').trim().length < 4;
}

function pasteCode(id) {
  var input = codeField(id);
  if (!input) return;
  if (navigator.clipboard && navigator.clipboard.readText) {
    navigator.clipboard.readText().then(function (t) {
      if (t) { input.value = t.trim(); input.dispatchEvent(new Event('input')); }
      input.focus();
      toast('Pasted');
    }).catch(function () {
      input.focus();
      toast('Press and hold the box, then choose Paste');
    });
  } else {
    input.focus();
    toast('Press and hold the box, then choose Paste');
  }
}

function promptCode(id) {
  var v = prompt('Type your code here:');
  if (v === null) return;
  var input = codeField(id);
  if (input) {
    input.value = v.trim();
    input.dispatchEvent(new Event('input'));
  }
}

function watchCodeField(inputId, btnId, fallbackId) {
  var input = codeField(inputId);
  if (!input) return;
  input.addEventListener('input', function () { syncSubmitState(inputId, btnId); });
  syncSubmitState(inputId, btnId);
  setTimeout(function () {
    var r = input.getBoundingClientRect();
    if (!r || r.height < 12 || r.width < 40) {
      var f = document.getElementById(fallbackId);
      if (f) { f.style.color = '#b91c1c'; f.style.fontSize = '14px'; }
    }
  }, 800);
}

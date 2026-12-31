/* صفحة الزبون بتقرأ القايمة من السحابة — قراءة بس.
   network-first مع كاش محلي: لو الشبكة ردّت بنحدّث ونحفظ،
   ولو فشلت أو اتأخرت بنعرض آخر نسخة محفوظة ونقول للعميل إنها قديمة شوية. */
(function () {
  "use strict";
  var C = (typeof CONFIG !== "undefined") ? CONFIG : null;
  if (!C || !window.SB) return;

  var keys = ["shop", "hours", "items", "zones", "addons", "offers", "categories", "texts", "photos"];
  var CACHE_KEY = "kw_menu_cache_v1:" + SB.cfg.restaurant;
  var NET_TIMEOUT = 6000;

  function readCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || !o.menu) return null;
      return o;
    } catch (e) { return null; }
  }

  function writeCache(menu, version) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ menu: menu, version: version || 0, savedAt: Date.now() }));
    } catch (e) { /* الحجم كبير أو التخزين مقفول — مش مشكلة */ }
  }


  function siteRoot(){var p=location.pathname,i=p.indexOf("/kawalis/");return i>=0?"/kawalis/":"/";}
  function absUrl(u){ if(!u||typeof u!=="string")return u; if(/^(https?:|data:|blob:|\/)/i.test(u))return u; return siteRoot()+u.replace(/^\.?\//,""); }
  function fixPathsIn(m){ try{ if(!m)return; if(m.shop&&m.shop.logo)m.shop.logo=absUrl(m.shop.logo);
    if(m.photos)Object.keys(m.photos).forEach(function(k){m.photos[k]=absUrl(m.photos[k]);});
    (m.items||[]).forEach(function(it){ if(it&&it.img)it.img=absUrl(it.img); }); }catch(e){} }
  function applyMenu(m, version) {
    if (!m) return false;
    fixPathsIn(m);
    keys.forEach(function (k) {
      if (m[k] === undefined || m[k] === null) return;
      if (k === "shop" && typeof m.shop === "object") {
        /* صفحة واحدة لكل المحلات: بنستبدل بيانات المحل كلها من الداتابيز
           عشان مفيش محل يورّث اسم أو ألوان أو مواعيد محل تاني */
        var base = { currency: (C.shop && C.shop.currency) || "ج.م" };
        Object.keys(m.shop).forEach(function (p) {
          var v = m.shop[p];
          if (v === "" || v === null || v === undefined) return;
          base[p] = v;
        });
        if (m.hours && m.hours.length) base.hours = m.hours;
        if (!base.modes || !base.modes.length) base.modes = ["delivery"];
        C.shop = base;
      } else {
        C[k] = m[k];
      }
    });
    if (typeof window.__refreshMenu === "function") window.__refreshMenu();
    document.body.classList.remove("kw-boot");
    if (typeof window.__demoBar === "function") window.__demoBar();
    document.documentElement.setAttribute("data-menu-version", String(version || 0));
    return true;
  }

  function ago(ts) {
    var mins = Math.round((Date.now() - ts) / 60000);
    if (mins < 2) return "من دقيقة";
    if (mins < 60) return "من " + mins + " دقيقة";
    var h = Math.round(mins / 60);
    if (h < 24) return "من " + h + " ساعة";
    return "من " + Math.round(h / 24) + " يوم";
  }

  function markStale(savedAt) {
    document.documentElement.setAttribute("data-menu-stale", "1");
    var el = document.getElementById("footNote");
    if (el && savedAt) {
      el.textContent = "مفيش نت دلوقتي — دي آخر نسخة محفوظة " + ago(savedAt) + ". الأسعار ممكن تكون اتغيرت.";
    }
  }

  function clearStale() {
    document.documentElement.removeAttribute("data-menu-stale");
  }

  // 1) أول حاجة: نرسم من الكاش فورًا لو موجود (العميل بيشوف الصفحة بدل شاشة فاضية)
  var cached = readCache();
  if (cached) {
    applyMenu(cached.menu, cached.version);
  }

  // 2) بعدين نحاول الشبكة — لو ردّت بنحدّث ونحفظ، لو فشلت بنسيب الكاش ونعلّمه قديم
  var done = false;
  var ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, NET_TIMEOUT);

  var url = SB.cfg.url + "/rest/v1/restaurant_menus?restaurant_id=eq." +
    encodeURIComponent(SB.cfg.restaurant) + "&select=menu,version,updated_at";

  fetch(url, {
    cache: "no-store",
    signal: ctrl ? ctrl.signal : undefined,
    headers: { apikey: SB.cfg.anon, Authorization: "Bearer " + SB.cfg.anon, "Cache-Control": "no-cache" }
  }).then(function (r) { return r.json(); }).then(function (rows) {
    done = true;
    clearTimeout(timer);
    if (!rows || !rows.length || !rows[0].menu) {
      if (!cached) document.body.classList.remove("kw-boot");
      else markStale(cached.savedAt);
      return;
    }
    var fresh = rows[0].menu;
    var version = rows[0].version || 0;
    var changed = !cached || cached.version !== version;
    applyMenu(fresh, version);
    writeCache(fresh, version);
    if (changed) clearStale();
    else if (cached) clearStale();
  }).catch(function () {
    done = true;
    clearTimeout(timer);
    if (cached) { markStale(cached.savedAt); }
    else { document.body.classList.remove("kw-boot"); }
  });
})();

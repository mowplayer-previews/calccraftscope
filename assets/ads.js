/* Google tag (Analytics) */
(function(w,d,id){w.dataLayer=w.dataLayer||[];function gtag(){w.dataLayer.push(arguments);}w.gtag=w.gtag||gtag;gtag('js',new Date());var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+id;(d.head||d.documentElement).appendChild(s);})(window,document,'GTM-WLQ3V3NV');
/* Advanced analytics events (Mowplayer sites) */
(function (w, d) {
  if (w.__mowTrack) return; w.__mowTrack = 1;
  w.dataLayer = w.dataLayer || [];
  function gtag() { w.dataLayer.push(arguments); }
  w.gtag = w.gtag || gtag;
  var ev = function (n, p) { try { w.gtag('event', n, p || {}); } catch (e) {} };
  var path = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/');
  var seg = path.split('/').filter(Boolean);
  var legal = /^(about|contact|privacy-policy|privacy|terms|disclaimer|editorial-policy)$/;
  var pageType = !seg.length ? 'home' : (d.title && /not found|404/i.test(d.title)) ? 'not_found' :
    legal.test(seg[0]) ? 'legal' : (seg.length === 1 && /\/$/.test(path)) ? 'category' :
    d.querySelector('form.calc,[data-calc]') ? 'tool' : seg.length === 1 ? 'page' : 'article';
  var group = seg.length > 1 ? seg[0] : (pageType === 'category' ? seg[0] : pageType);
  var main = d.querySelector('article,main') || d.body;
  var words = main ? (main.textContent || '').split(/\s+/).filter(Boolean).length : 0;
  var wb = words < 300 ? '<300' : words < 600 ? '300-599' : words < 1000 ? '600-999' : '1000+';
  var q = new URLSearchParams(location.search), clickType = '';
  [['gclid','google_ads'],['gbraid','google_ads'],['wbraid','google_ads'],['fbclid','meta'],['ttclid','tiktok'],
   ['msclkid','microsoft'],['tblci','taboola'],['obOrigUrl','outbrain'],['dicbo','outbrain'],['twclid','x'],
   ['li_fat_id','linkedin'],['epik','pinterest'],['sccid','snapchat'],['yclid','yandex']].forEach(function (c) {
    if (!clickType && q.get(c[0])) clickType = c[1]; });
  var ref = ''; try { ref = d.referrer ? new URL(d.referrer).hostname : ''; } catch (e) {}
  if (ref === location.hostname) ref = '';
  var ft = {}; try { ft = JSON.parse(localStorage.getItem('_mow_ft') || 'null') || {}; } catch (e) {}
  if (!ft.t) { ft = { t: Date.now(), src: q.get('utm_source') || clickType || ref || 'direct',
    med: q.get('utm_medium') || '', camp: q.get('utm_campaign') || '', land: path };
    try { localStorage.setItem('_mow_ft', JSON.stringify(ft)); } catch (e) {} }
  var visits = 1; try { visits = +(localStorage.getItem('_mow_v') || 0) + (sessionStorage.getItem('_mow_s') ? 0 : 1);
    localStorage.setItem('_mow_v', visits); sessionStorage.setItem('_mow_s', 1); } catch (e) {}
  w.gtag('set', { content_group: group, page_type: pageType, word_bucket: wb, click_id_type: clickType || '(none)',
    referrer_host: ref || '(none)', utm_content: q.get('utm_content') || '', utm_term: q.get('utm_term') || '' });
  w.gtag('set', 'user_properties', { first_source: ft.src, first_medium: ft.med || '(none)', first_campaign: ft.camp || '(none)',
    first_landing: ft.land, visit_number: visits > 9 ? '10+' : String(visits), device_theme: w.matchMedia && w.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' });
  if (pageType === 'not_found') ev('page_not_found', { page_path: path, referrer_host: ref || '(none)' });
  var marks = [25, 50, 75, 90, 100], hit = {};
  function onScroll() {
    var h = d.documentElement, max = h.scrollHeight - w.innerHeight; if (max <= 0) return;
    var pct = Math.round((w.scrollY / max) * 100);
    marks.forEach(function (m) { if (pct >= m && !hit[m]) { hit[m] = 1; ev('scroll_depth', { percent: m, page_type: pageType }); } });
  }
  w.addEventListener('scroll', function () { clearTimeout(w.__mowSc); w.__mowSc = setTimeout(onScroll, 200); }, { passive: true });
  var active = 0, steps = [10, 30, 60, 120, 300, 600], done = {};
  setInterval(function () {
    if (d.visibilityState !== 'visible') return; active += 5;
    steps.forEach(function (s) { if (active >= s && !done[s]) { done[s] = 1; ev('engaged_time', { seconds: s, page_type: pageType }); } });
  }, 5000);
  function area(el) {
    if (el.closest('header,nav,.nav,.topnav,.masthead')) return 'nav';
    if (el.closest('footer')) return 'footer';
    if (el.closest('.crumbs,[aria-label="Breadcrumb"]')) return 'breadcrumb';
    if (el.closest('aside,.sidebar,.pr-side,.sbox')) return 'sidebar';
    if (el.closest('[class*="related"],[class*="similar"],[class*="more"]')) return 'related';
    if (el.closest('[class*="card"],[class*="catbox"],[class*="grid"],[class*="tile"]')) return 'card';
    return 'content';
  }
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a,button'); if (!a) return;
    var txt = (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 80);
    if (a.tagName === 'A' && a.href) {
      var u; try { u = new URL(a.href); } catch (x) { return; }
      if (u.hostname === location.hostname) ev('internal_click', { link_area: area(a), link_text: txt, link_url: u.pathname, page_type: pageType });
      else if (/^mailto:/.test(a.href)) ev('email_click', { link_url: a.href.replace(/^mailto:/, '') });
    } else ev('button_click', { link_area: area(a), link_text: txt, page_type: pageType });
  }, true);
  var used = {};
  d.addEventListener('change', function (e) {
    var f = e.target.closest && e.target.closest('form,[data-calc],[id*="finder"],[class*="finder"],[class*="filter"]');
    var name = f ? (f.getAttribute('data-calc') || f.id || f.className || 'form').toString().slice(0, 60) : 'input';
    if (!used[name]) { used[name] = 1; ev('tool_use', { tool_name: name, page_type: pageType }); }
  }, true);
  d.addEventListener('submit', function (e) {
    var s = e.target.querySelector('input[type=search],input[name=q],input[name=s]');
    if (s) ev('search', { search_term: (s.value || '').slice(0, 100) });
  }, true);
  d.addEventListener('copy', function () { ev('copy_text', { page_type: pageType }); });
  var seen = {}, rendered = {};
  function slotName(el) { return (el.getAttribute('data-ad-slot') || el.id || el.className || 'slot').toString().slice(0, 60); }
  function watchAds() {
    var els = d.querySelectorAll('.ad,[data-ad-slot],.mow-slot,[id^="mow-display"],[id^="div-gpt-ad"]');
    els.forEach(function (el) {
      if (el.__mw) return; el.__mw = 1; var n = slotName(el), timer;
      if (!('IntersectionObserver' in w)) return;
      new IntersectionObserver(function (en) {
        en.forEach(function (x) {
          if (x.intersectionRatio >= 0.5) { timer = setTimeout(function () { if (!seen[n]) { seen[n] = 1; ev('ad_slot_view', { ad_slot: n, filled: !!el.querySelector('iframe'), page_type: pageType }); } }, 1000); }
          else clearTimeout(timer);
        });
      }, { threshold: [0, 0.5] }).observe(el);
    });
    els.forEach(function (el) { var n = slotName(el); if (!rendered[n] && el.querySelector('iframe')) { rendered[n] = 1; ev('ad_slot_filled', { ad_slot: n, page_type: pageType }); } });
  }
  setTimeout(watchAds, 1500); setTimeout(watchAds, 5000); setTimeout(watchAds, 12000);
  var vs = 0; d.addEventListener('play', function (e) { if (!vs && e.target && e.target.tagName === 'VIDEO') { vs = 1; ev('video_play', { page_type: pageType }); } }, true);
  try {
    var lcp = 0, cls = 0;
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { lcp = e.startTime; }); }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { if (!e.hadRecentInput) cls += e.value; }); }).observe({ type: 'layout-shift', buffered: true });
    var sent = 0; d.addEventListener('visibilitychange', function () {
      if (d.visibilityState === 'hidden' && !sent) { sent = 1;
        ev('web_vitals', { lcp_ms: Math.round(lcp), cls: Math.round(cls * 1000) / 1000, engaged_seconds: active, max_scroll: Math.max.apply(null, [0].concat(Object.keys(hit).map(Number))), page_type: pageType, transport_type: 'beacon' }); }
    });
  } catch (e) {}
  var errs = 0; w.addEventListener('error', function (e) { if (errs++ < 3) ev('js_error', { message: String(e.message || '').slice(0, 100), source: String(e.filename || '').split('/').pop().slice(0, 60) }); });
})(window, document);
/*
 * CalcCraftScope — ads setup
 * This file loads in the <head> of EVERY page. Edit only this file to change ad code site-wide.
 *
 * 1) Add your ad scripts (GPT, Prebid, Mowplayer, AdSense...) to `scripts` below.
 * 2) Put any extra inline setup inside `setup()`.
 * 3) Set `enabled: true` to show the ad slots on the page.
 *
 * Ad slot containers available (div ids):
 *   ccs-home-leaderboard   (home, 728x90)
 *   ccs-calc-incontent  (calculator pages, 300x250, below the calculator)
 *   ccs-calc-sidebar    (calculator pages, 300x600, sidebar)
 */
window.CCS_ADS = {
  enabled: false,
  scripts: [
    'https://ejs2.mowplayer.com/469064433350/mow.js',
    'https://ejs.mowplayer.com/js/player/mhRq2ktQdU.js',
    // 'https://securepubads.g.doubleclick.net/tag/js/gpt.js',
    // 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX',
  ],
  setup: function () {
    // Inline ad setup goes here (e.g. googletag.cmd.push(...), Prebid config).
  }
};

(function (cfg) {
  cfg.scripts.forEach(function (src) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    if (src.indexOf('adsbygoogle') > -1) s.crossOrigin = 'anonymous';
    document.head.appendChild(s);
  });
  if (cfg.enabled) document.documentElement.classList.add('ads-on');
  try { cfg.setup(); } catch (e) { console.error('CCS_ADS setup error', e); }
})(window.CCS_ADS);

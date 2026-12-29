// ═══════════════════════════════════════════════════════════════════════
// js/analytics.js — АНАЛИТИКА UMAMI: ПЛЕЕР, РАЗДЕЛЫ, КЛИКИ, УХОД
// Грузится: index.html, после всех js/* и до animations.js.
// Читает: getTrackConfigById, activeTrackId, trackAudioMap, глобальные
//         playPairAudio / pausePairAudio / switchDeckSource.
// Публичные (window): нет — модуль самодостаточный.
// Как работает: оборачивает глобальные функции плеера (оригинал первым) и
//         слушает клики/скролл; шлёт события в window.umami.track. Если скрипт
//         Umami не загрузился (блокировщик) — тихо ничего не делает.
//         Сам трекер подключает loadUmami(): index.html его не грузит.
// События (data — доп. свойства):
//   track_play / track_pause / track_source / track_listen (>=30 c) — плеер;
//   section_view — раздел в кадре; nav_click — клик по якорю;
//   cta_telegram / cta_vk / cta_email / cta_kb — внешние контакты;
//   cta_order_open / cta_calc_telegram / cta_calc_copy — заявка;
//   cta_copy_nick / cta_copy_promo — копирование;
//   about_open / contact_open — всплывающие разделы;
//   session_end — уход (секунды, глубина скролла, нижний раздел, трек).
// ═══════════════════════════════════════════════════════════════════════

(function () {
  'use strict';

  /* Отправка события: umami.track может отсутствовать (скрипт заблокирован) —
     тогда молчим, чтобы аналитика не ломала сайт. */
  function track(name, data) {
    try {
      if (!window.umami || typeof window.umami.track !== 'function') return;
      if (data) window.umami.track(name, data);
      else window.umami.track(name);
    } catch (e) {}
  }

  /* Трекер Umami подключаем сами, а не тегом в <head>: он сторонний, и его
     загрузка не должна задерживать наши скрипты. http-скрипт с defer в <head>
     встаёт ПЕРВЫМ в очередь defer — браузер не выполнит ни один следующий
     defer и не поднимет DOMContentLoaded, пока cloud.umami.is не ответит
     (заставка #nr-boot в это время висит, а её inline-страховка через 4 с
     открывает неинициализированную страницу). Здесь async: грузится
     параллельно, никого не ждёт; события до его появления track() пропускает.
     data-domains — считаем только боевой домен: локальные проверки в
     статистику не попадают. data-exclude-hash — хэши разделов (#player,
     #reviews…), которые пишет js/scroll.js, не плодят лишние просмотры:
     разделы считает наше событие section_view. */
  const UMAMI_SRC = 'https://cloud.umami.is/script.js';
  const UMAMI_WEBSITE_ID = 'e785c71a-0299-4444-9d23-e42bac97ae51';
  const UMAMI_DOMAINS = 'nickrisestudio.github.io';

  function loadUmami() {
    if (window.umami) return;   // уже есть (кэш/расширение) — второй раз не грузим
    const s = document.createElement('script');
    s.async = true;
    s.src = UMAMI_SRC;
    s.setAttribute('data-website-id', UMAMI_WEBSITE_ID);
    s.setAttribute('data-domains', UMAMI_DOMAINS);
    s.setAttribute('data-exclude-hash', 'true');
    document.head.appendChild(s);
  }

  /* Обёртка над глобальной функцией: оригинал первым и его результат наружу,
     событие — после; ошибка в событии не должна ломать оригинал. */
  function wrap(name, after) {
    const orig = window[name];
    if (typeof orig !== 'function') return;
    window[name] = function () {
      const res = orig.apply(this, arguments);
      try { after.apply(this, arguments); } catch (e) {}
      return res;
    };
  }

  // ── ПЛЕЕР ───────────────────────────────────────────────────────────────
  const listen = {}; // trackId → { ms, since, sent, timer }

  function trackInfo(trackId) {
    const tr = (typeof getTrackConfigById === 'function') ? getTrackConfigById(trackId) : null;
    if (!tr) return { track: trackId || '' };
    return { track: tr.id, lang: tr.lang || '', title: tr.title || '', artist: tr.artist || '', genre: tr.genre || '' };
  }

  function listenState(trackId) {
    if (!listen[trackId]) listen[trackId] = { ms: 0, since: 0, sent: false, timer: 0 };
    return listen[trackId];
  }

  /* Досчитывает отрезок «играет сейчас» в накопленное время. */
  function listenFlush(trackId) {
    const st = listen[trackId];
    if (!st || !st.since) return;
    st.ms += Date.now() - st.since;
    st.since = 0;
  }

  /* Отметка «слушал >= 30 c» — один раз на трек за загрузку страницы. */
  function listenMark(trackId) {
    const st = listen[trackId];
    if (!st || st.sent || st.ms < 30000) return;
    st.sent = true;
    track('track_listen', Object.assign(trackInfo(trackId), { sec: Math.round(st.ms / 1000) }));
  }

  wrap('playPairAudio', function (trackId) {
    const st = listenState(trackId);
    if (st.since) return;                 // уже играет — не считаем повторно
    st.since = Date.now();
    const item = (typeof trackAudioMap !== 'undefined' && trackAudioMap[trackId]) ? trackAudioMap[trackId] : null;
    track('track_play', Object.assign(trackInfo(trackId), { source: (item && item.source) || '' }));
    if (st.timer) clearTimeout(st.timer);
    st.timer = setTimeout(function () {
      st.timer = 0;
      listenFlush(trackId);
      listenMark(trackId);
    }, 30000);
  });

  wrap('pausePairAudio', function (trackId) {
    const st = listen[trackId];
    if (!st) return;
    if (st.timer) { clearTimeout(st.timer); st.timer = 0; }
    if (!st.since) return;                // трек не играл — паузу не считаем
    listenFlush(trackId);
    listenMark(trackId);
    track('track_pause', { track: trackId || '' });
  });

  /* Переключение BEFORE/AFTER: событие шлём только при реальной смене источника
     (оригинал молча выходит, если менять нечего). */
  const switchSourceOrig = window.switchDeckSource;
  if (typeof switchSourceOrig === 'function') {
    window.switchDeckSource = function (src) {
      const id = (typeof activeTrackId !== 'undefined' && activeTrackId) ? activeTrackId : '';
      const item = (id && typeof trackAudioMap !== 'undefined' && trackAudioMap[id]) ? trackAudioMap[id] : null;
      const prev = item ? item.source : '';
      const res = switchSourceOrig.apply(this, arguments);
      try {
        if (item && item.source !== prev) track('track_source', { track: id, source: item.source || '' });
      } catch (e) {}
      return res;
    };
  }

  // ── РАЗДЕЛЫ ─────────────────────────────────────────────────────────────
  const SECTION_IDS = ['hero', 'player', 'services', 'reviews', 'contacts', 'faq', 'kb'];
  const seenSections = {};
  let deepestIndex = -1;

  function initSections() {
    if (!('IntersectionObserver' in window)) return;
    /* Порог «по площади» (ratio) не годится: секция выше окна в ~2.8 раза и
       больше его никогда не наберёт. Ловим по входу в центральную часть экрана
       (rootMargin), порог 0 — сработает для секции любой высоты. */
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        if (!id || seenSections[id]) return;
        seenSections[id] = true;
        const idx = SECTION_IDS.indexOf(id);
        if (idx > deepestIndex) deepestIndex = idx;
        track('section_view', { section: id });
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '-20% 0px -20% 0px', threshold: 0 });

    const observeAll = function () {
      SECTION_IDS.forEach(function (id) {
        const el = document.getElementById(id);
        if (el) obs.observe(el);
      });
    };

    /* Заставка #nr-boot перекрывает страницу: hero не должен засчитаться, пока
       она видна. Ждём класс nr-boot-done (его ставит animations.js), страховка —
       таймаут на случай сбоя (inline-страховка гасит заставку через 4 с). */
    const boot = document.getElementById('nr-boot');
    if (!boot || boot.classList.contains('nr-boot-done') || typeof MutationObserver === 'undefined') {
      observeAll();
      return;
    }
    let started = false;
    const start = function () {
      if (started) return;
      started = true;
      observeAll();
    };
    const mo = new MutationObserver(function () {
      if (boot.classList.contains('nr-boot-done')) { mo.disconnect(); start(); }
    });
    mo.observe(boot, { attributes: true, attributeFilter: ['class'] });
    setTimeout(function () { mo.disconnect(); start(); }, 6000);
  }

  // ── КЛИКИ: НАВИГАЦИЯ, CTA, КОПИРОВАНИЕ ──────────────────────────────────
  function placeOf(el) {
    if (!el || !el.closest) return '';
    const sec = el.closest('section[id]');
    if (sec) return sec.id;
    const zones = [
      ['#mainHeader', 'header'], ['#mobileMenuDrawer', 'menu'],
      ['#nrSocialRail', 'social_rail'], ['#stickyPlayerBar', 'player_bar'],
      ['#priceCalcShowcase', 'calc'], ['#contactModal', 'contact_modal'],
      ['#aboutModal', 'about_modal'], ['#aboutShowcase', 'about']
    ];
    for (let i = 0; i < zones.length; i++) {
      if (el.closest(zones[i][0])) return zones[i][1];
    }
    return '';
  }

  function onClick(e) {
    const target = e.target;
    if (!target || !target.closest) return;
    const el = target.closest('a[href], button, [onclick], [data-copy-promo], [data-about-action]');
    if (!el) return;
    const place = placeOf(el);
    const href = el.getAttribute('href') || '';
    const onclick = el.getAttribute('onclick') || '';
    const aboutAction = el.getAttribute('data-about-action') || '';

    // Калькулятор: открытие, отправка заявки, копирование заявки.
    if (onclick.indexOf('openPriceCalcForService') !== -1) {
      const m = /openPriceCalcForService\(['"]([^'"]+)['"]\)/.exec(onclick);
      track('cta_order_open', { place: place, service: m ? m[1] : '' });
      return;
    }
    if (onclick.indexOf('openPriceCalc') !== -1) { track('cta_order_open', { place: place }); return; }
    if (onclick.indexOf('sendCalcOrderToTelegram') !== -1) { track('cta_calc_telegram', { place: place }); return; }
    if (onclick.indexOf('copyCalcOrder') !== -1) { track('cta_calc_copy', { place: place }); return; }

    // Всплывающие разделы.
    if (onclick.indexOf('openAboutModal') !== -1) { track('about_open', { place: place }); return; }
    if (onclick.indexOf('openContactModal') !== -1) { track('contact_open', { place: place }); return; }

    // Кнопки раздела «Обо мне» (обработчик в js/about.js).
    if (aboutAction) {
      if (aboutAction === 'calc') track('cta_order_open', { place: place });
      else if (aboutAction === 'copy-discount') track('cta_copy_promo', { place: place });
      else if (aboutAction === 'contact') track('contact_open', { place: place });
      return;
    }

    // Копирование ника (кнопки с copyText в onclick).
    if (onclick.indexOf('copyText') !== -1) { track('cta_copy_nick', { place: place }); return; }

    // Промокод (кнопка с data-copy-promo в FAQ и др.).
    if (el.hasAttribute('data-copy-promo') || (el.classList && el.classList.contains('promo-copy'))) {
      track('cta_copy_promo', { place: place });
      return;
    }

    if (!href) return;

    // Внешние контакты.
    if (href.indexOf('t.me/') !== -1) { track('cta_telegram', { place: place }); return; }
    if (href.indexOf('vk.com/') !== -1) { track('cta_vk', { place: place }); return; }
    if (href.indexOf('mailto:') === 0 || href.indexOf('mail.google.com') !== -1) { track('cta_email', { place: place }); return; }
    if (href.indexOf('kb/') !== -1) { track('cta_kb', { place: place }); return; }

    // Якорная навигация по разделам страницы.
    if (href.charAt(0) === '#' && href.length > 1) {
      track('nav_click', { target: href.slice(1), place: place });
    }
  }

  // ── УХОД СО СТРАНИЦЫ ────────────────────────────────────────────────────
  function initExit() {
    let sent = false;
    window.addEventListener('pagehide', function (ev) {
      if (ev && ev.persisted) return;     // уход в bfcache (назад/вперёд) — не уход
      if (sent) return;
      sent = true;
      const doc = document.documentElement;
      const h = Math.max(doc.scrollHeight, 1);
      const pct = Math.min(100, Math.round(((window.scrollY || 0) + window.innerHeight) / h * 100));
      const cur = (typeof activeTrackId !== 'undefined' && activeTrackId) ? activeTrackId : '';
      track('session_end', {
        sec: Math.round(performance.now() / 1000),
        scroll: pct,
        section: deepestIndex >= 0 ? SECTION_IDS[deepestIndex] : '',
        track: cur
      });
    });
  }

  function init() {
    loadUmami();
    initSections();
    initExit();
    document.addEventListener('click', onClick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


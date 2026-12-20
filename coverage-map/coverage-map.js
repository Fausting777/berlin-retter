(function () {
  var assetRoot = new URL('./', document.currentScript.src);
  var isRu = document.documentElement.lang === 'ru';
  var isEn = document.documentElement.lang === 'en';
  function text(de, ru, en) { return isRu ? ru : (isEn && en ? en : de); }
  var el = document.getElementById('einsatz-map');
  var dataEl = document.getElementById('einsatz-map-data');
  if (!el || !dataEl) return;

  var frame = el.parentElement;
  var skel = frame.querySelector('.zonemap-skel');
  var status = frame.querySelector('.zonemap-status');
  var controls = frame.querySelector('.zonemap-actions');
  var gesture = controls.querySelector('.zonemap-gesture');
  var reset = controls.querySelector('.zonemap-reset');
  var data;
  try {
    data = JSON.parse(dataEl.textContent);
  } catch (err) {
    fail(text('Kartendaten fehlerhaft', 'Данные карты повреждены', 'Invalid map data'));
    return;
  }

  var markersBySlug = Object.create(null);

  function fail(msg) {
    status.hidden = false;
    status.textContent = msg || text('Karte konnte nicht geladen werden', 'Не удалось загрузить карту', 'The map could not be loaded');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function boot() {
    if (el._mapBooted || !window.L) return;
    el._mapBooted = true;
    try {
      var center = [data.lat, data.lon];
      var touch = window.matchMedia('(pointer: coarse)');
      var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      var map = L.map(el, {
        dragging: !touch.matches,
        touchZoom: false,
        doubleClickZoom: !touch.matches,
        scrollWheelZoom: false,
        zoomControl: false,
        zoomSnap: 0.5,
        attributionControl: true
      });
      L.control.zoom({ position: 'bottomright', zoomInTitle: text('Vergr\u00F6\u00DFern', 'Увеличить', 'Zoom in'), zoomOutTitle: text('Verkleinern', 'Уменьшить', 'Zoom out') }).addTo(map);

      map.setView(center, 11);
      if (map.attributionControl) map.attributionControl.setPrefix(false);
      var bounds = L.latLngBounds([]);

      (data.places || []).forEach(function (p) {
        var icon = L.divIcon({
          className: 'zonemap-icon' + (p.hq ? ' hq' : p.zone ? ' zone' : ''),
          html: '<i aria-hidden="true"></i>',
          iconSize: p.hq ? [32, 38] : [28, 30],
          iconAnchor: p.hq ? [16, 34] : [14, 27],
          popupAnchor: p.hq ? [0, -31] : [0, -24]
        });
        bounds.extend([p.lat, p.lon]);
        var html = '<div class="zonemap-pop"><strong>' + escapeHtml(p.name) + '</strong><span>' +
          (p.zone ? text('Nahzone', 'Ближняя зона', 'Core service area') : text('Einsatzort', 'Район выезда', 'Service area')) +
          '</span><a href="' + escapeHtml(p.url) + '">' + text('Zur Ortsseite', 'Страница района', 'Area page') + '</a></div>';
        var m = L.marker([p.lat, p.lon], {
          icon: icon,
          title: p.name,
          zIndexOffset: p.hq ? 1000 : p.zone ? 100 : 0
        })
          .addTo(map)
          .bindPopup(html, { autoPanPaddingTopLeft: [16, 58], autoPanPaddingBottomRight: [52, 16] });
        markersBySlug[p.slug] = m;
      });

      function showCoverage() {
        map.stop().closePopup();
        map.fitBounds(bounds, { paddingTopLeft: [18, 50], paddingBottomRight: [18, 22], maxZoom: 12, animate: false });
      }

      showCoverage();
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        referrerPolicy: 'strict-origin-when-cross-origin',
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);

      function setGestures(active) {
        map.dragging[active || !touch.matches ? 'enable' : 'disable']();
        map.touchZoom[active ? 'enable' : 'disable']();
        map.doubleClickZoom[active || !touch.matches ? 'enable' : 'disable']();
        gesture.setAttribute('aria-pressed', String(active));
        gesture.textContent = active ? text('Karte verlassen', 'Закрыть управление картой', 'Stop moving map') : text('Karte bewegen', 'Перемещать карту', 'Move map');
      }

      gesture.addEventListener('click', function () {
        setGestures(gesture.getAttribute('aria-pressed') !== 'true');
      });
      touch.addEventListener('change', function () { setGestures(false); });
      reset.addEventListener('click', showCoverage);
      controls.hidden = false;
      frame.parentElement.querySelector('.zonemap-cap').hidden = false;
      if (skel) skel.hidden = true;

      if ('ResizeObserver' in window) {
        new ResizeObserver(function () {
          map.invalidateSize({ pan: false });
        }).observe(el);
      }

      document.querySelectorAll('[data-map-city]').forEach(function (button) {
        var m = markersBySlug[button.getAttribute('data-map-city')];
        if (!m) return;
        button.hidden = false;
        button.addEventListener('click', function () {
          map.stop().closePopup();
          map.setView(m.getLatLng(), 12, { animate: false });
          m.openPopup();
          el.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'nearest' });
        });
      });
    } catch (err) {
      el._mapBooted = false;
      fail();
      if (window.console && console.error) console.error('coverage-map', err);
    }
  }

  function loadLeaflet() {
    if (window.L) {
      boot();
      return;
    }
    if (document.getElementById('leaflet-js')) return;

    var css = document.createElement('link');
    css.id = 'leaflet-css';
    css.rel = 'stylesheet';
    css.href = new URL('leaflet/leaflet.css', assetRoot).href;
    document.head.appendChild(css);

    var js = document.createElement('script');
    js.id = 'leaflet-js';
    js.src = new URL('leaflet/leaflet.js', assetRoot).href;
    js.async = true;
    css.onerror = js.onerror = function () {
      fail();
    };
    js.onload = function () {
      if (css.sheet) boot();
    };
    css.onload = boot;
    document.head.appendChild(js);
  }

  // Load just in time, not during the initial page render.
  if ('IntersectionObserver' in window) {
    var nearMap = new IntersectionObserver(function (entries, observer) {
      if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
      observer.disconnect();
      loadLeaflet();
    }, { rootMargin: '320px 0px' });
    nearMap.observe(frame);
  } else {
    loadLeaflet();
  }
})();

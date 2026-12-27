//
// For more Support see: https://t.me/Deivid21Hub
//
// Copyright (C) 2017 - 2026 Deivid Ignacio Parra (Deivid21)
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//      http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
//

// ── Language (EN default, ES optional) ──────────────────
const I18N = JSON.parse(document.getElementById('i18n-data')?.textContent || '{}');

// A language picked with the EN/ES toggle wins; otherwise follow the system language
function systemLang() {
  const first = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  return first.slice(0, 2).toLowerCase() === 'es' ? 'es' : 'en';
}

function getLang() {
  try {
    const saved = localStorage.getItem('lang');
    return saved === 'es' || saved === 'en' ? saved : systemLang();
  } catch { return systemLang(); }
}

function t(key) {
  const lang = document.documentElement.lang;
  return (I18N[lang] && I18N[lang][key]) || (I18N.en && I18N.en[key]) || key;
}

function applyLang(lang, remember = true) {
  document.documentElement.lang = lang;
  if (remember) try { localStorage.setItem('lang', lang); } catch {}

  // Interface strings from _data/i18n.yml
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-label]').forEach(el => { const l = t(el.dataset.i18nLabel); el.title = l; el.setAttribute('aria-label', l); });

  // Per-item translations: data-es="…" (titles, notes, descriptions)
  document.querySelectorAll('[data-es]').forEach(el => {
    if (!el.dataset.en) el.dataset.en = el.textContent;
    el.textContent = lang === 'es' ? el.dataset.es : el.dataset.en;
  });
}

document.getElementById('lang-toggle')?.addEventListener('click', () => {
  applyLang(document.documentElement.lang === 'es' ? 'en' : 'es');
});

if (getLang() === 'es') applyLang('es', false);  // don't save it, so the system language keeps deciding

// Copy text to the clipboard and show a short confirmation on the button
function copyWithFeedback(btn, text, doneKey = 'copied', idleKey = 'copy') {
  if (!navigator.clipboard || !text) return;
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = t(doneKey);
    setTimeout(() => (btn.textContent = t(idleKey)), 1500);
  }, () => {});
}

// ── Theme: system (default) → light → dark ──────────────
(() => {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const order = ['auto', 'light', 'dark'];
  const current = () => document.documentElement.dataset.theme || 'auto';
  const label = () => { const l = t('theme_' + current()); btn.title = l; btn.setAttribute('aria-label', l); };
  // Browser/system bars (theme-color): both tags start with their scheme's color
  // (set in head.html); a picked theme paints both with that color
  const metas = [...document.querySelectorAll('meta[name="theme-color"]')];
  const schemeOf = m => (m.media.includes('dark') ? 'dark' : 'light');
  const bars = Object.fromEntries(metas.map(m => [schemeOf(m), m.content]));
  const paintBars = () => metas.forEach(m => {
    m.content = bars[current() === 'auto' ? schemeOf(m) : current()];
  });
  btn.addEventListener('click', () => {
    const next = order[(order.indexOf(current()) + 1) % order.length];
    if (next === 'auto') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = next;
    try { next === 'auto' ? localStorage.removeItem('theme') : localStorage.setItem('theme', next); } catch {}
    label();
    paintBars();
  });
  document.getElementById('lang-toggle')?.addEventListener('click', label);
  label();
  paintBars();
})();

// ── Devices finder: search, filters panel, sorting ──────
(() => {
  const search = document.getElementById('search');
  const panel = document.getElementById('filters-panel');
  if (!search || !panel) return;

  const cards = [...document.querySelectorAll('.device-card')];
  const groups = [...document.querySelectorAll('[data-common-group]')];
  const flat = document.getElementById('flat-grid');
  const empty = document.getElementById('no-results');
  const total = cards.length;
  const DEFAULTS = { q: '', common: 'all', android: 'all', rom: 'all', status: 'all', sort: 'common' };
  const state = { ...DEFAULTS };

  // Search ignores case, spaces and punctuation: "g52", "Moto G 52" and "moto-g52" all match
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9|]/g, '');
  cards.forEach(c => {
    c._home = c.parentElement;
    c._index = norm(c.dataset.search);
  });
  const matches = (card, q) => {
    if (!q.trim()) return true;
    const words = q.trim().split(/\s+/).map(norm).filter(Boolean);
    return words.every(w => card._index.includes(w)) || card._index.includes(norm(q));
  };

  const fmt = (key, vars) => t(key).replace(/\{(\w+)\}/g, (_, k) => vars[k]);
  const chipRows = [...panel.querySelectorAll('.chips[data-filter-key]')];
  const selects = [...panel.querySelectorAll('select[data-filter-key]')];

  function syncControls() {
    search.value = state.q;
    document.getElementById('search-clear').hidden = !state.q;
    selects.forEach(sel => { sel.value = state[sel.dataset.filterKey]; });
    chipRows.forEach(row => row.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c.dataset.value === state[row.dataset.filterKey])));
  }

  function labelFor(key) {
    const v = state[key];
    if (key === 'common') return panel.querySelector(`#f-common option[value="${CSS.escape(v)}"]`)?.textContent.replace(/\s*\(\d+\)$/, '') || v;
    if (key === 'android') return 'Android ' + v;
    if (key === 'sort') return t('sort_by') + ': ' + panel.querySelector(`#f-sort option[value="${v}"]`).textContent;
    const chip = panel.querySelector(`.chips[data-filter-key="${key}"] .chip[data-value="${v}"]`);
    return chip ? chip.firstChild.textContent.trim() : v;
  }

  function renderActive() {
    const box = document.getElementById('active-filters');
    box.innerHTML = '';
    const keys = ['common', 'android', 'rom', 'status', 'sort'].filter(k => state[k] !== DEFAULTS[k]);
    keys.forEach(k => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip chip-removable';
      b.textContent = labelFor(k) + ' ✕';
      b.addEventListener('click', () => { state[k] = DEFAULTS[k]; update(); });
      box.appendChild(b);
    });
    if (keys.length > 1) {
      const all = document.createElement('button');
      all.type = 'button';
      all.className = 'link-btn';
      all.textContent = t('clear_all');
      all.addEventListener('click', reset);
      box.appendChild(all);
    }
    const badge = document.getElementById('filters-badge');
    badge.hidden = !keys.length;
    badge.textContent = keys.length;
  }

  function apply() {
    const visible = cards.filter(c => {
      const show = matches(c, state.q)
        && (state.common === 'all' || c.dataset.common === state.common)
        && (state.android === 'all' || c.dataset.android === state.android)
        && (state.rom === 'all' || c.dataset.roms.split(',').includes(state.rom))
        && (state.status === 'all' || c.dataset.status === state.status);
      c.hidden = !show;
      return show;
    });

    if (state.sort === 'common') {
      cards.forEach(c => c._home.appendChild(c));  // back to their common tree, original order
      groups.forEach(g => { g.hidden = !g.querySelector('.device-card:not([hidden])'); });
      flat.hidden = true;
    } else {
      const sorted = [...cards].sort(state.sort === 'name'
        ? (a, b) => a.dataset.name.localeCompare(b.dataset.name, undefined, { numeric: true })
        : (a, b) => (b.dataset.date || '').localeCompare(a.dataset.date || '') || a.dataset.name.localeCompare(b.dataset.name));
      sorted.forEach(c => flat.appendChild(c));
      groups.forEach(g => { g.hidden = true; });
      flat.hidden = !visible.length;
    }

    empty.hidden = visible.length > 0;
    document.getElementById('results-count').textContent = fmt('results_count', { n: visible.length, total });
    document.getElementById('filters-show').textContent = fmt('show_results', { n: visible.length });
  }

  // Keep filters in the URL so a filtered view can be shared: /devices/?common=sm6375&rom=lineageos
  function writeUrl() {
    const params = new URLSearchParams();
    Object.keys(DEFAULTS).forEach(k => { if (state[k] !== DEFAULTS[k]) params.set(k, state[k]); });
    const qs = params.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
  }

  function update() {
    syncControls();
    renderActive();
    apply();
    writeUrl();
  }

  function reset() {
    Object.assign(state, DEFAULTS);
    update();
  }

  // Android chips are built from the cards, and rebuilt when cards learn their live version
  function buildAndroidChips() {
    const row = panel.querySelector('.chips[data-filter-key="android"]');
    const counts = {};
    cards.forEach(c => { if (c.dataset.android) counts[c.dataset.android] = (counts[c.dataset.android] || 0) + 1; });
    row.querySelectorAll('.chip:not([data-value="all"])').forEach(c => c.remove());
    Object.keys(counts).sort((a, b) => b - a).forEach(v => {
      const b = document.createElement('button');
      b.className = 'chip';
      b.type = 'button';
      b.dataset.value = v;
      b.innerHTML = `Android ${v} <span class="count">${counts[v]}</span>`;
      row.appendChild(b);
    });
    if (state.android !== 'all' && !(state.android in counts)) state.android = 'all';
  }

  // Counts on the ROM and status chips
  chipRows.filter(r => r.dataset.filterKey === 'rom' || r.dataset.filterKey === 'status').forEach(row => {
    const key = row.dataset.filterKey;
    row.querySelectorAll('.chip:not([data-value="all"])').forEach(chip => {
      const n = cards.filter(c => key === 'rom' ? c.dataset.roms.split(',').includes(chip.dataset.value) : c.dataset.status === chip.dataset.value).length;
      if (!n) { chip.remove(); return; }
      const span = document.createElement('span');
      span.className = 'count';
      span.textContent = n;
      chip.append(' ', span);
    });
  });

  // Events
  search.addEventListener('input', () => { state.q = search.value; document.getElementById('search-clear').hidden = !state.q; apply(); writeUrl(); });
  document.getElementById('search-clear').addEventListener('click', () => { state.q = ''; update(); search.focus(); });
  selects.forEach(sel => sel.addEventListener('change', () => { state[sel.dataset.filterKey] = sel.value; update(); }));
  chipRows.forEach(row => row.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state[row.dataset.filterKey] = chip.dataset.value;
    update();
  }));
  document.getElementById('filters-open').addEventListener('click', () => panel.showModal());
  document.getElementById('filters-clear').addEventListener('click', () => { const q = state.q; reset(); state.q = q; update(); });
  document.getElementById('no-results-clear').addEventListener('click', reset);
  panel.addEventListener('click', e => { if (e.target === panel) panel.close(); });  // tap outside closes
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement !== search && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); search.focus(); }
  });
  document.getElementById('lang-toggle')?.addEventListener('click', () => { renderActive(); apply(); });
  document.addEventListener('devices:android-updated', () => { buildAndroidChips(); update(); });

  // Initial state from the URL (?common=…&rom=…) or an old-style #sm6225 link
  const params = new URLSearchParams(location.search);
  Object.keys(DEFAULTS).forEach(k => { if (params.has(k)) state[k] = params.get(k); });
  const hash = location.hash.slice(1);
  if (hash && panel.querySelector(`#f-common option[value="${CSS.escape(hash)}"]`)) state.common = hash;
  buildAndroidChips();
  update();
})();

// ── Guides search ────────────────────────────────────────
(() => {
  const input = document.getElementById('guide-search');
  if (!input) return;
  const items = [...document.querySelectorAll('[data-guide]')];
  const clear = document.getElementById('guide-search-clear');
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
  items.forEach(li => { li._index = norm(li.dataset.search); });
  const fmt = (key, vars) => t(key).replace(/\{(\w+)\}/g, (_, k) => vars[k]);
  function apply() {
    const words = input.value.trim().split(/\s+/).map(norm).filter(Boolean);
    let n = 0;
    items.forEach(li => {
      const show = words.every(w => li._index.includes(w));
      li.hidden = !show;
      if (show) n++;
    });
    clear.hidden = !input.value;
    document.getElementById('guide-empty').hidden = n > 0;
    document.getElementById('guide-count').textContent = fmt('guides_count', { n, total: items.length });
  }
  input.addEventListener('input', apply);
  clear.addEventListener('click', () => { input.value = ''; apply(); input.focus(); });
  document.getElementById('lang-toggle')?.addEventListener('click', apply);
  apply();
})();

// ── Copy buttons: SHA256 hashes (data-copy) and code blocks ──
document.addEventListener('click', e => {
  const btn = e.target.closest('.copy');
  if (!btn) return;
  const code = btn.closest('pre')?.querySelector('code');
  copyWithFeedback(btn, btn.dataset.copy || (code && code.textContent.trim()));
});

// ── Live data of official builds (LineageOS / Evolution X) ──
// officialBuild[rom](codename, android) gives the newest build, or null if there is none.
// Used by the ROM cards on device pages and by the Builds page.
const officialBuild = (() => {
  const srcEl = document.getElementById('rom-sources');
  if (!srcEl) return {};
  const SRC = JSON.parse(srcEl.textContent || '{}');

  const cache = {};
  const get = (url, as = 'json') => (cache[url] ??= fetch(url).then(r => {
    if (!r.ok) throw new Error(r.status);
    return as === 'json' ? r.json() : r.text();
  }));
  const fmt = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_, k) => vars[k]);
  const lineageAndroid = v => String(parseInt(v, 10) - 7);  // lineage-24.0 → Android 17

  return {
    async lineageos(codename, android, withWiki = true) {
      const src = SRC.lineageos;
      // Wiki device data (maintainers): <codename>.yml, or <codename>_variant1.yml for devices with variants
      const wiki = !withWiki ? '' : get(fmt(src.wiki, { codename }), 'text')
        .catch(() => get(fmt(src.wiki, { codename: codename + '_variant1' }), 'text'))
        .catch(() => '');
      const [builds, targets, wikiYml] = await Promise.all([
        get(fmt(src.builds, { codename })).catch(() => []),
        get(src.targets, 'text').catch(() => ''),
        wiki,
      ]);
      const m = wikiYml.match(/^maintainers:\s*\[(.*)\]\s*$/m);
      const maintainers = m ? m[1].split(',').map(s => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean) : [];
      const target = targets.split('\n').map(l => l.trim().split(/\s+/)).find(f => f[0] === codename);
      const b = builds.filter(x => !android || lineageAndroid(x.version) === android)[0];
      if (!b && !target) return null;
      const file = b && b.files && b.files[0];
      return {
        maintainers,
        available: !!b,
        status: target ? 'active' : 'discontinued',
        android: b ? lineageAndroid(b.version) : lineageAndroid(target[2].replace('lineage-', '')),
        version: b && b.version,
        date: b && b.datetime * 1000,
        sha256: file && file.sha256,
        size: file && file.size,
      };
    },
    async 'evolution-x'(codename, android) {
      const src = SRC['evolution-x'];
      const [devices, versions] = await Promise.all([get(src.devices), get(src.versions)]);
      const dev = devices.find(d => d.codename === codename);
      if (!dev) return null;
      const androidOf = Object.fromEntries(versions.map(v => [v.branch, String(v.version).split('_')[0]]));
      // Newest branch with a build: the website's branch list can lag behind the OTA repo
      const branches = versions.map(v => v.branch)
        .filter(b => !b.endsWith('-vanilla') && (!android || androidOf[b] === android));
      let branch, r;
      for (branch of branches) {
        const data = await get(fmt(src.builds, { branch, codename })).catch(() => null);
        r = data && data.response && data.response[0];
        if (r) break;
      }
      if (!r) return null;
      return {
        available: true,
        status: r.currently_maintained ? 'active' : 'discontinued',
        android: androidOf[branch],
        version: r.version,
        date: r.timestamp * 1000,
        sha256: r.sha256,
        size: r.size,
        forum: r.forum,
      };
    },
  };
})();

// ── Official ROM cards on device pages ──────────────────
// Filled with live data from each project. If a request fails, the card keeps
// the values written in the device file. Cards with their own download link
// (older builds) stay as written.
(() => {
  const cards = document.querySelectorAll('details.rom[data-type="official"]:not(.rom-soon):not(.rom-archived):not([data-static])');
  if (!cards.length) return;

  // ROM banner by Android version (live cards learn their version here)
  const banners = (() => { try { return JSON.parse(document.getElementById('rom-banners').textContent); } catch { return {}; } })();
  function setBanner(card, android) {
    const fig = card.querySelector('[data-banner]');
    const map = banners[card.dataset.romName];
    const url = map && (map[String(android)] || map.default);
    if (!fig || !url) return;
    fig.querySelector('img').src = url;
    fig.hidden = false;
  }

  function fill(card, info) {
    const set = (field, value) => card.querySelectorAll(`[data-field="${field}"]`).forEach(el => { el.textContent = value; });
    const show = (sel, on = true) => card.querySelectorAll(sel).forEach(el => { el.hidden = !on; });
    if (info.available) {
      card.classList.remove('rom-soon');
      show('[data-field="soon"]', false);
      show('[data-field="actions"]');
    }
    if (info.android) { set('android', info.android); show('[data-field="android-tag"]'); setBanner(card, info.android); }
    if (info.version) set('version', info.version);
    if (info.date) set('date', new Date(info.date).toISOString().slice(0, 10));
    if (info.status) {
      const dd = card.querySelector('[data-field="status"]');
      dd.innerHTML = `<span class="dot dot-${info.status}"></span><span data-i18n="${info.status}"></span>`;
      dd.lastChild.textContent = t(info.status);
    }
    if (info.size) { set('size', (info.size / 1024 ** 3).toFixed(2) + ' GB'); show('[data-row="size"]'); }
    if (info.sha256) {
      set('sha256', info.sha256);
      card.querySelector('.copy').dataset.copy = info.sha256;
      show('[data-field="hash"]');
    }
    if (info.maintainers && info.maintainers.length) { set('maintainers', info.maintainers.join(', ')); show('[data-row="maintainers"]'); }
    if (info.forum) { card.querySelector('[data-field="forum"]').href = info.forum; show('[data-row="forum"]'); }
  }

  cards.forEach(card => {
    const load = officialBuild[card.dataset.rom];
    if (!load) return;
    card.classList.add('rom-loading');
    load(card.dataset.codename, card.dataset.android)
      .then(info => info && fill(card, info))
      .catch(() => {})
      .finally(() => card.classList.remove('rom-loading'));
  });
})();

// ── Builds page: search, filters panel, sorting ─────────
(() => {
  const box = document.getElementById('builds-list');
  if (!box) return;
  const rows = [...box.querySelectorAll('[data-build]')];
  const search = document.getElementById('builds-search');
  const clear = document.getElementById('builds-search-clear');
  const types = document.getElementById('builds-types');
  const panel = document.getElementById('builds-panel');
  const chipRows = [...panel.querySelectorAll('.chips[data-filter-key]')];
  const selects = [...panel.querySelectorAll('select[data-filter-key]')];
  const loading = document.getElementById('builds-loading');
  const DEFAULTS = { q: '', type: 'current', common: 'all', android: 'all', rom: 'all', sort: 'newest' };
  const state = { ...DEFAULTS };
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');

  // boot.js swaps failed photos, but it can't see them while their row is out of the page
  rows.forEach(r => {
    const img = r.querySelector('.build-img');
    img.addEventListener('error', () => { if (!img.src.endsWith(img.dataset.fallback)) img.src = img.dataset.fallback; });
  });

  // Common trees with builds, in the order of the Devices page
  const commonSelect = document.getElementById('b-common');
  [...commonSelect.options].forEach(o => { if (o.value !== 'all' && !rows.some(r => r.dataset.common === o.value)) o.remove(); });
  const commons = [...commonSelect.options].map(o => o.value);
  const commonName = id => [...commonSelect.options].find(o => o.value === id)?.textContent || id;

  // One entry per field, so "fogos" doesn't match "fogo" followed by "sm4375"
  const indexOf = r => [...r.dataset.index.split('|'), r.querySelector('[data-field="version"]').textContent, 'android' + r.dataset.android, 'a' + r.dataset.android].map(norm);

  const pending = new Set(rows.filter(r => 'live' in r.dataset && officialBuild[r.dataset.rom]));
  const inType = (r, type) => (type === 'current' ? r.dataset.group !== 'archived' : r.dataset.group === type);

  // One list per month (newest first, official builds without data last), per common tree, or a single one by name
  function draw() {
    const words = state.q.trim().split(/\s+/).map(norm).filter(Boolean);
    const base = rows.filter(r => !pending.has(r)
      && words.every(w => indexOf(r).some(f => f.includes(w)))
      && ['common', 'android', 'rom'].every(k => state[k] === 'all' || r.dataset[k] === state[k]));
    types.querySelectorAll('.chip').forEach(chip => {
      const on = chip.dataset.value === state.type;
      chip.classList.toggle('active', on);
      chip.setAttribute('aria-pressed', on);
      const count = chip.querySelector('.count') || chip.appendChild(Object.assign(document.createElement('span'), { className: 'count' }));
      count.textContent = ' ' + base.filter(r => inType(r, chip.dataset.value)).length;
    });
    const byDate = (a, b) => b.dataset.date.localeCompare(a.dataset.date);
    const byName = (a, b) => a.dataset.index.localeCompare(b.dataset.index, undefined, { numeric: true });
    const byCommon = (a, b) => commons.indexOf(a.dataset.common) - commons.indexOf(b.dataset.common);
    const order = { newest: [byDate, byName], common: [byCommon, byDate, byName], name: [byName, byDate] }[state.sort];
    const shown = base.filter(r => inType(r, state.type)).sort((a, b) => order.reduce((n, by) => n || by(a, b), 0));

    const month = new Intl.DateTimeFormat(document.documentElement.lang === 'es' ? 'es' : 'en', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    const groups = {
      newest: { key: r => r.dataset.date.slice(0, 7), title: k => (k ? month.format(new Date(k + '-01T00:00:00Z')) : t('builds_undated')) },
      common: { key: r => r.dataset.common, title: commonName },
      name: { key: () => '' },
    }[state.sort];
    const out = document.createDocumentFragment();
    let last, list;
    shown.forEach(r => {
      const key = groups.key(r);
      if (key !== last) {
        last = key;
        if (groups.title) out.append(Object.assign(document.createElement('h2'), { className: 'builds-month', textContent: groups.title(key) }));
        list = document.createElement('ul');
        list.className = 'builds';
        out.append(list);
      }
      list.append(r);
    });
    box.replaceChildren(out);
    document.getElementById('builds-count').textContent = shown.length === 1 ? t('builds_count_one') : t('builds_count').replace('{n}', shown.length);
    document.getElementById('builds-show').textContent = t('builds_show').replace('{n}', shown.length);
    document.getElementById('builds-empty').hidden = shown.length > 0 || pending.size > 0;
    loading.hidden = !pending.size;
    clear.hidden = !state.q;
  }

  // ROM and Android chips come from the builds themselves; Android is known once official builds load
  function fillChips() {
    const values = {
      rom: [...new Map(rows.map(r => [r.dataset.rom, r.dataset.romName]))].sort((a, b) => a[1].localeCompare(b[1])),
      android: [...new Set(rows.map(r => r.dataset.android).filter(Boolean))].sort((a, b) => b - a).map(v => [v, 'Android ' + v]),
    };
    chipRows.forEach(row => {
      const key = row.dataset.filterKey;
      row.querySelectorAll('.chip:not([data-value="all"])').forEach(c => c.remove());
      values[key].forEach(([value, text]) => {
        const chip = Object.assign(document.createElement('button'), { type: 'button', className: 'chip', textContent: text });
        chip.dataset.value = value;
        row.append(chip);
      });
      if (state[key] !== 'all' && !pending.size && !values[key].some(v => v[0] === state[key])) state[key] = 'all';
    });
  }

  function syncControls() {
    search.value = state.q;
    selects.forEach(sel => { sel.value = state[sel.dataset.filterKey]; });
    chipRows.forEach(row => row.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c.dataset.value === state[row.dataset.filterKey])));
  }

  // Filters in use, each one removable, and their number on the Filters button
  function renderActive() {
    const label = {
      common: commonName,
      android: v => 'Android ' + v,
      rom: v => rows.find(r => r.dataset.rom === v)?.dataset.romName || v,
      sort: v => t('sort_by') + ': ' + t('sort_' + v),
    };
    const keys = Object.keys(label).filter(k => state[k] !== DEFAULTS[k]);
    document.getElementById('builds-active').replaceChildren(...keys.map(k => {
      const b = Object.assign(document.createElement('button'), { type: 'button', className: 'chip chip-removable', textContent: label[k](state[k]) + ' ✕' });
      b.addEventListener('click', () => { state[k] = DEFAULTS[k]; update(); });
      return b;
    }));
    const badge = document.getElementById('builds-filters-badge');
    badge.hidden = !keys.length;
    badge.textContent = keys.length;
  }

  // Keep the filters in the URL, so a view can be shared: /builds/?type=test&common=sm6375
  function update() {
    syncControls();
    renderActive();
    const params = new URLSearchParams();
    Object.keys(DEFAULTS).forEach(k => { if (state[k] !== DEFAULTS[k]) params.set(k, state[k]); });
    history.replaceState(null, '', location.pathname + (params.toString() ? '?' + params : ''));
    draw();
  }

  search.addEventListener('input', () => { state.q = search.value; update(); });
  clear.addEventListener('click', () => { state.q = ''; update(); search.focus(); });
  types.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (chip) { state.type = chip.dataset.value; update(); }
  });
  selects.forEach(sel => sel.addEventListener('change', () => { state[sel.dataset.filterKey] = sel.value; update(); }));
  chipRows.forEach(row => row.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (chip) { state[row.dataset.filterKey] = chip.dataset.value; update(); }
  }));
  document.getElementById('builds-filters-open').addEventListener('click', () => panel.showModal());
  document.getElementById('builds-clear').addEventListener('click', () => { Object.assign(state, DEFAULTS, { q: state.q, type: state.type }); update(); });
  panel.addEventListener('click', e => { if (e.target === panel) panel.close(); });  // tap outside closes
  document.getElementById('builds-reset').addEventListener('click', () => { Object.assign(state, DEFAULTS); update(); });
  document.getElementById('lang-toggle')?.addEventListener('click', () => { renderActive(); draw(); });

  const params = new URLSearchParams(location.search);
  Object.keys(DEFAULTS).forEach(k => { if (params.has(k)) state[k] = params.get(k); });
  if (![...types.children].some(c => c.dataset.value === state.type)) state.type = DEFAULTS.type;
  selects.forEach(sel => { const k = sel.dataset.filterKey; if (![...sel.options].some(o => o.value === state[k])) state[k] = DEFAULTS[k]; });
  fillChips();
  update();

  // Official builds: six requests at a time, then added to the list together
  const set = (r, field, value) => { if (value) r.querySelector(`[data-field="${field}"]`).textContent = value; };
  async function load(r) {
    try {
      const info = await officialBuild[r.dataset.rom](r.dataset.codename, r.dataset.android, false);
      if (!info) return;
      if (info.android) {
        r.dataset.android = info.android;
        set(r, 'android', info.android);
        r.querySelector('[data-field="android-tag"]').hidden = false;
      }
      if (info.date) {
        r.dataset.date = new Date(info.date).toISOString().slice(0, 10);
        set(r, 'date', r.dataset.date);
      }
      if (info.size) set(r, 'size', (info.size / 1024 ** 3).toFixed(2) + ' GB');
      set(r, 'version', info.version);
      if (info.status === 'discontinued') r.dataset.group = 'archived';
    } catch { /* keep the row without a date */ }
  }
  const queue = [...pending];
  const refresh = () => { pending.clear(); fillChips(); update(); };
  const late = setTimeout(refresh, 8000);  // slow connection: show what there is
  Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await load(queue.shift()); }))
    .then(() => { clearTimeout(late); refresh(); });
})();

// ── Latest Android version on home page cards ──────────
// A card shows the newest Android version with a published build:
// official LineageOS (hudson build targets), official Evolution X
// (branches listed on its website) and builds in the device file.
(() => {
  const cards = document.querySelectorAll('.device-card[data-codename]');
  const srcEl = document.getElementById('rom-sources');
  if (!cards.length || !srcEl) return;
  const SRC = JSON.parse(srcEl.textContent || '{}');
  const grab = (url, as) => fetch(url).then(r => (r.ok ? r[as]() : null)).catch(() => null);

  Promise.all([
    grab(SRC.lineageos.targets, 'text'),
    grab(SRC['evolution-x'].devices, 'json'),
    grab(SRC['evolution-x'].versions, 'json'),
  ]).then(([targets, evoDevices, evoVersions]) => {
    if (!targets && !(evoDevices && evoVersions)) return;  // keep build-time values

    const lineage = {};
    (targets || '').split('\n').forEach(line => {
      const f = line.trim().split(/\s+/);
      if (f.length > 2 && !f[0].startsWith('#')) lineage[f[0]] = parseInt(f[2].replace('lineage-', ''), 10) - 7;
    });
    const evoAndroid = Object.fromEntries((evoVersions || []).map(v => [v.branch, parseInt(v.version, 10)]));
    const evo = {};
    (evoDevices || []).forEach(d => {
      const v = d.branches.map(b => evoAndroid[b]).filter(Boolean);
      if (v.length) evo[d.codename] = Math.max(...v);
    });

    cards.forEach(card => {
      const cn = card.dataset.codename;
      const roms = card.dataset.official.split(',');
      const found = [parseInt(card.dataset.androidKnown, 10) || 0];
      if (roms.includes('lineageos') && lineage[cn]) found.push(lineage[cn]);
      if (roms.includes('evolution-x') && evo[cn]) found.push(evo[cn]);
      const latest = Math.max(...found);
      if (!latest) return;  // nothing published yet: keep the planned version
      const v = String(latest);
      card.dataset.search = card.dataset.search.replace(/android \d+ a\d+/, `android ${v} a${v}`);
      card.dataset.android = v;
      const el = card.querySelector('[data-field="android"]');
      if (el) el.textContent = v;
    });
    document.dispatchEvent(new Event('devices:android-updated'));
  });
})();

// ── Add a copy button to each code block ─────────────────
document.querySelectorAll('pre.code').forEach(pre => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy';
  btn.dataset.i18n = 'copy';
  btn.textContent = t('copy');
  pre.appendChild(btn);
});

// ── Install guide: commands for the picked device ───────
(() => {
  const sel = document.getElementById('install-device');
  if (!sel) return;
  let data = {};
  try { data = JSON.parse(document.getElementById('install-data').textContent); } catch {}
  const show = codename => {
    const images = data[codename];
    document.querySelectorAll('[data-install-pick]').forEach(el => (el.hidden = !!images));
    document.querySelectorAll('[data-install-steps]').forEach(el => (el.hidden = !images));
    if (!images) return;
    // Flash every image, then reboot to recovery
    const lines = [
      'fastboot getvar max-sparse-size',
      'fastboot oem fb_mode_set',
      ...images.map(p => `fastboot flash ${p} ${p}.img`),
      'fastboot oem fb_mode_clear',
      'fastboot reboot-recovery',
    ];
    document.querySelectorAll('.install-cmds code').forEach(code => (code.textContent = lines.join('\n')));
    document.querySelectorAll('[data-install-files]').forEach(el => (el.textContent = images.map(p => p + '.img').join(', ')));
  };
  sel.addEventListener('change', () => {
    show(sel.value);
    history.replaceState(null, '', sel.value ? '#device=' + sel.value : location.pathname);
  });
  const m = location.hash.match(/device=([\w-]+)/);
  if (m && data[m[1]]) sel.value = m[1];
  show(sel.value);
})();

// ── Moto Camera: device search and setup for the picked device ──
(() => {
  const table = document.getElementById('mc-devices');
  if (!table) return;
  const rows = [...table.querySelectorAll('tbody tr')];
  const search = document.getElementById('mc-search');
  const empty = document.getElementById('mc-empty');
  const chips = [...document.querySelectorAll('.mc-repo-pick .chip')];
  const versionChips = [...document.querySelectorAll('.mc-version-pick .chip')];
  const state = { version: versionChips[0] ? versionChips[0].dataset.version : '17', repo: chips[0] && chips[0].dataset.repo };
  const repos = JSON.parse(document.getElementById('mc-repos').textContent);
  const selected = document.getElementById('mc-selected');
  const makefile = document.querySelector('#mc-makefile code');

  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    let n = 0;
    rows.forEach(r => { const ok = !q || r.dataset.search.includes(q); r.hidden = !ok; if (ok) n++; });
    empty.hidden = n > 0;
  });

  // Step 1 and 2 follow the picked Android version (branch) and platform repo
  function show() {
    const avail = chips.filter(c => c.dataset.versions.split(' ').includes(state.version));
    if (!avail.some(c => c.dataset.repo === state.repo)) state.repo = avail[0] && avail[0].dataset.repo;
    versionChips.forEach(c => c.classList.toggle('active', c.dataset.version === state.version));
    chips.forEach(c => { c.hidden = !avail.includes(c); c.classList.toggle('active', c.dataset.repo === state.repo); });
    document.querySelectorAll('[data-version-block]').forEach(b => { b.hidden = b.dataset.versionBlock !== state.version; });
    document.querySelectorAll('[data-repo-block]').forEach(b => {
      b.hidden = !(b.dataset.repoBlock === state.repo && b.dataset.version === state.version);
    });
  }
  function showRepo(name) { state.repo = name; show(); }
  chips.forEach(c => c.addEventListener('click', () => showRepo(c.dataset.repo)));
  versionChips.forEach(c => c.addEventListener('click', () => { state.version = c.dataset.version; show(); }));
  show();

  function pick(row, scroll) {
    rows.forEach(r => r.classList.toggle('selected', r === row));
    const { codename, repo, setting, name, android } = row.dataset;
    const repoInfo = repos.find(r => r.name === repo);
    const version = (setting.match(/TARGET_MOTCAMERA(\d)/) || [])[1];
    state.version = android;
    showRepo(repo);
    makefile.textContent = `# Moto Camera ${version}\n${setting}\n\n${repoInfo.inherit}`;
    selected.innerHTML = '';
    const label = document.createElement('span');
    label.dataset.i18n = 'mc_setup_for';
    label.textContent = t('mc_setup_for');
    selected.append(label, ` ${name} (${codename}) · ${repo} · Android ${android}`);
    selected.hidden = false;
    document.getElementById('mc-picked').hidden = true;
    history.replaceState(null, '', `#device=${codename}`);
    if (scroll) document.getElementById('setup').scrollIntoView({ behavior: 'smooth' });
  }
  rows.forEach(r => {
    r.addEventListener('click', e => { if (!e.target.closest('a')) pick(r, true); });
    r.addEventListener('keydown', e => { if (e.key === 'Enter') pick(r, true); });
  });

  // Deep link: /moto-camera/#device=<codename>
  const m = location.hash.match(/^#device=([\w-]+)/);
  const row = m && rows.find(r => r.dataset.codename === m[1]);
  if (row) pick(row, true);
})();

// ── Direct links to a ROM card: /devices/<codename>/#lineageos-test-a17 ──
(() => {
  const cards = document.querySelectorAll('details.rom[id]');
  if (!cards.length) return;
  function openFromHash(scroll) {
    const id = decodeURIComponent(location.hash.slice(1));
    const card = id && document.getElementById(id);
    if (!card || !card.matches('details.rom')) return;
    const group = card.closest('details.rom-archive');
    if (group) group.open = true;
    card.open = true;
    card.classList.add('rom-target');
    setTimeout(() => card.classList.remove('rom-target'), 2400);
    if (scroll) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  openFromHash(true);
  window.addEventListener('hashchange', () => openFromHash(true));
  document.addEventListener('click', e => {
    const btn = e.target.closest('.copy-link');
    if (!btn) return;
    history.replaceState(null, '', '#' + btn.dataset.anchor);
    copyWithFeedback(btn, location.origin + location.pathname + '#' + btn.dataset.anchor, 'link_copied', 'copy_link');
  });
})();

// ── Section links: a small link button next to section titles ──
// Copies the page URL with the section's anchor and shows a short "Link copied" notice
(() => {
  const heads = document.querySelectorAll('main .block > h2, article.prose h2');
  if (!heads.length) return;
  const used = new Set([...document.querySelectorAll('[id]')].map(el => el.id));
  const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
  const icon = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>';
  let toast, timer;
  const notify = () => {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = t('link_copied');
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 1800);
  };
  heads.forEach(h => {
    if (!h.id) {
      // A stable id: the i18n key when there is one, so it doesn't change with the language
      const key = h.dataset.i18n || h.querySelector('[data-lang="en"]')?.textContent || h.textContent;
      let id = slug(key.replace(/_/g, ' ')), n = 2;
      while (used.has(id)) id = slug(key.replace(/_/g, ' ')) + '-' + n++;
      h.id = id;
    }
    used.add(h.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'section-link';
    btn.innerHTML = icon;
    btn.title = t('copy_section_link');
    btn.setAttribute('aria-label', t('copy_section_link'));
    btn.dataset.i18nLabel = 'copy_section_link';
    btn.addEventListener('click', () => {
      history.replaceState(null, '', '#' + h.id);
      const url = location.origin + location.pathname + '#' + h.id;
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(notify, () => {});
    });
    h.classList.add('has-section-link');
    h.appendChild(btn);
  });
})();

// ── Side menu: opens from the right ─────────────────────
(() => {
  const menu = document.getElementById('site-menu');
  const toggle = document.getElementById('menu-toggle');
  const backdrop = document.querySelector('.menu-backdrop');
  if (!menu || !toggle) return;
  let closeTimer;
  const open = () => {
    clearTimeout(closeTimer);
    menu.hidden = backdrop.hidden = false;
    requestAnimationFrame(() => document.documentElement.classList.add('menu-open'));
    toggle.setAttribute('aria-expanded', 'true');
    menu.querySelector('.menu-links a')?.focus({ preventScroll: true });
  };
  const close = (focusBack = true) => {
    if (menu.hidden) return;
    document.documentElement.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
    closeTimer = setTimeout(() => { menu.hidden = backdrop.hidden = true; }, 250);
    if (focusBack) toggle.focus({ preventScroll: true });
  };
  toggle.addEventListener('click', () => (menu.hidden ? open() : close()));
  document.querySelectorAll('[data-menu-close]').forEach(el => el.addEventListener('click', () => close()));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  menu.addEventListener('click', e => { if (e.target.closest('.menu-links a')) close(false); });
})();

// ── Settings: theme and language, opened from the gear ──
(() => {
  const btn = document.querySelector('[data-settings-toggle]');
  const panel = document.getElementById('settings-panel');
  if (!btn || !panel) return;
  const set = open => { panel.hidden = !open; btn.setAttribute('aria-expanded', open); };
  btn.addEventListener('click', () => set(panel.hidden));
  document.addEventListener('click', e => { if (!e.target.closest('.settings')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
})();

// ── Site search: header button, "/" or Ctrl+K; searches /search.json ──
(() => {
  const box = document.querySelector('[data-site-search]');  // not data-search: the device cards use it
  if (!box) return;
  const input = box.querySelector('[data-search-input]');
  const list = box.querySelector('[data-search-results]');
  const empty = box.querySelector('[data-search-empty]');
  let index = null, loading = null, lastFocus = null, active = -1;

  // Lowercase, without accents or symbols: "g52" finds "Moto G52", "guia" finds "Guía"
  const fold = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const load = () => loading || (loading = fetch(box.dataset.index)
    .then(r => r.json())
    .then(data => { index = data.map(e => ({ ...e, ft: fold(e.t + ' ' + (e.te || '')), fs: fold((e.s || '') + ' ' + (e.se || '')), fx: fold(e.x) })); })
    .catch(() => { loading = null; }));

  const score = (e, terms) => {
    let total = 0;
    for (const term of terms) {
      if (e.ft.startsWith(term) || e.ft.includes(' ' + term)) total += 30;
      else if (e.ft.includes(term)) total += 20;
      else if (e.fs.includes(term)) total += 12;
      else if (e.fx.includes(term)) total += 3;
      else return 0;  // every word has to match somewhere
    }
    return total + (e.k === 'page' ? 2 : e.k === 'device' ? 1 : 0);
  };

  const render = () => {
    const terms = fold(input.value).split(/\s+/).filter(Boolean);
    const es = document.documentElement.lang === 'es';
    list.replaceChildren();
    active = -1;
    if (!terms.length || !index) { empty.hidden = true; return; }
    const hits = index.map(e => [score(e, terms), e]).filter(([s]) => s > 0)
      .sort((a, b) => b[0] - a[0]).slice(0, 30);
    empty.hidden = hits.length > 0;
    for (const [, e] of hits) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = e.u;
      if (/^https?:/.test(e.u)) { a.target = '_blank'; a.rel = 'noopener'; }
      const kind = document.createElement('span');
      kind.className = 'search-kind';
      kind.textContent = t('search_kind_' + e.k);
      const title = document.createElement('strong');
      title.textContent = (es && e.te) || e.t;
      a.append(kind, title);
      const sub = (es && e.se) || e.s;
      if (sub) { const small = document.createElement('small'); small.textContent = sub; a.append(small); }
      a.addEventListener('click', close);
      li.append(a);
      list.append(li);
    }
  };

  const move = step => {
    const links = [...list.querySelectorAll('a')];
    if (!links.length) return;
    active = (active + step + links.length) % links.length;
    links.forEach((l, i) => l.classList.toggle('is-active', i === active));
    links[active].scrollIntoView({ block: 'nearest' });
  };

  function open() {
    if (!box.hidden) return;
    lastFocus = document.activeElement;
    input.placeholder = t('site_search_placeholder');
    box.setAttribute('aria-label', t('search'));
    box.hidden = false;
    document.documentElement.classList.add('search-open');
    input.focus();
    input.select();
    load().then(render);
  }
  function close() {
    if (box.hidden) return;
    box.hidden = true;
    document.documentElement.classList.remove('search-open');
    lastFocus?.focus?.();
  }

  document.querySelectorAll('[data-search-open]').forEach(btn => btn.addEventListener('click', open));
  box.querySelector('[data-search-close]').addEventListener('click', close);
  box.addEventListener('click', e => { if (e.target === box) close(); });  // click outside the panel
  input.addEventListener('input', render);
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter') {
      const link = list.querySelectorAll('a')[Math.max(active, 0)];
      if (link) { e.preventDefault(); link.click(); }
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') return close();
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) {
      e.preventDefault();
      open();
    }
  });
})();

// ── Contact: the address is joined here, so bots don't find it in the HTML ──
(() => {
  const addressOf = el => el.dataset.mailUser + '@' + el.dataset.mailDomain;
  document.querySelectorAll('[data-mail-user]').forEach(el => {
    const address = addressOf(el);
    if (el.matches('a')) el.href = 'mailto:' + address;
    if (el.hasAttribute('data-mail-show')) el.textContent = address;
  });
  // "Write to me": opens the mail app with a subject and greeting in the current language
  document.addEventListener('click', e => {
    const compose = e.target.closest('[data-mail-compose]');
    if (compose) {
      compose.href = 'mailto:' + addressOf(compose) + '?subject=' + encodeURIComponent(t('contact_subject'))
        + '&body=' + encodeURIComponent(t('contact_body'));
      return;
    }
    const copy = e.target.closest('.copy-email');
    if (!copy || !navigator.clipboard) return;
    const label = copy.querySelector('span');
    navigator.clipboard.writeText(addressOf(copy)).then(() => {
      label.textContent = t('email_copied');
      copy.classList.add('copied');
      setTimeout(() => { label.textContent = t('copy_email'); copy.classList.remove('copied'); }, 1600);
    }, () => {});
  });
})();

// ── Intro: the big logo shrinks into the header logo, when arriving from outside the site ──
(() => {
  const root = document.documentElement;
  const overlay = document.querySelector('[data-intro]');
  if (!overlay || !root.classList.contains('intro')) { overlay?.remove(); return; }
  const logo = overlay.querySelector('.intro-logo');
  const target = document.querySelector('.brand img');
  const DURATION = 900;
  let state = 'waiting';

  // Hand over to the real logo: show it, fade the copy out on top of it, then remove the overlay
  const finish = () => {
    if (state === 'done') return;
    state = 'done';
    root.classList.remove('intro', 'intro-header');  // the page fades in (CSS)
    overlay.classList.add('is-leaving', 'is-done');
    setTimeout(() => overlay.remove(), 350);
    // A link to a section or a build (#…) stays on it, even if the layout moved during the intro
    const anchor = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (anchor) anchor.scrollIntoView({ block: 'start' });
  };

  // Moves the copy frame by frame, reading where the header logo is on every frame
  const shrink = () => {
    if (state !== 'waiting') return;
    if (!target) return finish();
    state = 'moving';
    logo.style.animation = 'none';  // stop the CSS entrance and the safety timers
    overlay.style.animation = 'none';
    const from = logo.getBoundingClientRect();
    overlay.classList.add('is-leaving');
    root.classList.add('intro-header');  // the header fades in as the logo heads for it
    const ease = x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const t0 = performance.now();
    const step = now => {
      if (state !== 'moving') return;
      const k = ease(Math.min((now - t0) / DURATION, 1));
      const to = target.getBoundingClientRect();
      const scale = 1 + (to.width / from.width - 1) * k;
      logo.style.transform = `translate(${(to.left - from.left) * k}px, ${(to.top - from.top) * k}px) scale(${scale})`;
      if (k < 1) requestAnimationFrame(step); else finish();
    };
    requestAnimationFrame(step);
  };

  // A tap or a key skips straight to the page
  overlay.addEventListener('click', finish);
  document.addEventListener('keydown', finish, { once: true });
  logo.addEventListener('error', finish, { once: true });

  // Start once the logo is shown and the fonts are in, so the header has its final layout
  const logoReady = logo.complete ? Promise.resolve() : new Promise(r => logo.addEventListener('load', r, { once: true }));
  // Fonts get 2 seconds at most, so a slow connection doesn't hold the page
  const fontsReady = document.fonts
    ? Promise.race([document.fonts.ready.catch(() => {}), new Promise(r => setTimeout(r, 2000))])
    : Promise.resolve();
  const minTime = new Promise(r => setTimeout(r, 1300));
  Promise.all([logoReady, fontsReady, minTime]).then(shrink);
})();

// ── Install as an app ───────────────────────────────────
// The service worker (sw.js) lets browsers offer installing; the "Install app" button in the
// menu shows only where that's possible, and on iPhone/iPad it explains how to do it by hand.
(() => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
  const buttons = document.querySelectorAll('[data-install]');
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (!buttons.length || standalone) return;

  const show = on => buttons.forEach(b => { b.hidden = !on; });
  let toast, timer;
  const notify = key => {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = t(key);
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 4000);
  };

  let prompt = null;
  // Chrome, Edge, Samsung Internet…: keep the browser's install prompt for the button
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    prompt = e;
    show(true);
  });
  window.addEventListener('appinstalled', () => {
    prompt = null;
    show(false);
    notify('install_done');
  });
  // Safari on iPhone/iPad has no prompt: the button explains the Share menu instead
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios) show(true);

  buttons.forEach(b => b.addEventListener('click', async () => {
    if (prompt) {
      prompt.prompt();
      const { outcome } = await prompt.userChoice;
      if (outcome === 'accepted') show(false);
      prompt = null;
    } else if (ios) {
      notify('install_ios');
    }
  }));
})();


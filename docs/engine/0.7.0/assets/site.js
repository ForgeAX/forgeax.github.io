(() => {
  const body = document.body;
  const root = body.dataset.root || '';
  const verRoot = body.dataset.verRoot || root;
  const langPrefix = body.dataset.langPrefix || '';
  const series = body.dataset.series || '';
  const channel = body.dataset.channel || 'dev';
  const currentArea = body.dataset.area || '';
  const currentPath = body.dataset.path || 'index.html';
  const product = body.dataset.product || 'ForgeAX Engine';

  const ui = {
    overview: 'Overview',
    whatChanged: 'What changed',
    copyForAi: 'Copy for AI',
    copying: 'Copying…',
    copied: 'Copied!',
    copyFailed: 'Copy failed',
    latestSuffix: ' (latest)',
    outdatedBanner: 'You are viewing {product} {version}. Latest is {latest}. ',
    openInLatest: 'Open in {latest}',
    prereleaseBanner: 'Pre-release documentation ({channel} channel: {version}). Generated directly from engine source.',
    returnToPage: 'Return to this page in {from}',
    browseHome: 'Browse {product} {version} home',
  };
  const fmt = (tpl, vars) => String(tpl).replace(/\{([a-zA-Z0-9_]+)\}/g, (_, k) => (vars[k] ?? ''));

  const fetchJson = (url) => fetch(url).then((r) => {
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  });

  // Theme toggle
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('forgeax-docs-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
      const effective = current || (prefersLight ? 'light' : 'dark');
      const next = effective === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('forgeax-docs-theme', next);
    });
  }

  // Copy Markdown / Copy for AI buttons
  for (const btn of document.querySelectorAll('.copy-md')) {
    btn.addEventListener('click', async () => {
      const mdPath = btn.getAttribute('data-md');
      if (!mdPath) return;
      const orig = btn.textContent;
      btn.textContent = ui.copying;
      try {
        const res = await fetch(mdPath);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const text = await res.text();
        await navigator.clipboard.writeText(text);
        btn.textContent = ui.copied;
      } catch {
        btn.textContent = ui.copyFailed;
      }
      setTimeout(() => { btn.textContent = orig; }, 1800);
    });
  }

  // Resolve whether a target version has the current page (preserving language if available)
  const resolveTargetPath = async (targetSeries, fromSeries) => {
    const cleanPath = currentPath === 'not-in-version.html'
      ? (new URLSearchParams(location.search).get('path') || 'index.html')
      : currentPath;
    const prefixes = langPrefix ? [langPrefix, ''] : [''];
    for (const pref of prefixes) {
      try {
        const nav = await fetchJson(verRoot + '../' + targetSeries + '/' + pref + 'nav.json');
        if (cleanPath === 'index.html') return pref + 'index.html';
        const known = new Set(['index.html', 'whats-changed/index.html', 'for-ai/index.html']);
        for (const a of nav.areas || []) {
          known.add(a.index);
          for (const p of a.pages || []) known.add(p[1]);
        }
        if (known.has(cleanPath)) return pref + cleanPath + location.hash;
        return pref + 'not-in-version.html?from=' + encodeURIComponent(fromSeries) + '&path=' + encodeURIComponent(cleanPath);
      } catch {}
    }
    return 'not-in-version.html?from=' + encodeURIComponent(fromSeries) + '&path=' + encodeURIComponent(cleanPath);
  };

  // Populate sidebar areas and active area tree from nav.json first (loads localized UI strings too)
  const navReady = fetchJson(root + 'nav.json').then((nav) => {
    if (nav && nav.ui) Object.assign(ui, nav.ui);
    const areasEl = document.querySelector('.area-list');
    const treeEl = document.getElementById('tree');
    if (!areasEl) return;
    areasEl.textContent = '';

    const addArea = (id, title, href, count, extra) => {
      const li = document.createElement('li');
      li.className = 'area' + (extra ? ' extra' : '') + (id === currentArea ? ' current' : '');
      const a = document.createElement('a');
      a.href = root + href;
      a.textContent = title;
      li.appendChild(a);
      if (count !== undefined) {
        const span = document.createElement('span');
        span.className = 'count';
        span.textContent = String(count);
        li.appendChild(span);
      }
      areasEl.appendChild(li);
    };

    addArea('', ui.overview, 'index.html', undefined, false);
    for (const area of nav.areas || []) {
      addArea(area.id, area.title, area.index, area.count, false);
    }
    addArea('whats-changed', ui.whatChanged, 'whats-changed/index.html', undefined, true);
    addArea('for-ai', ui.copyForAi, 'for-ai/index.html', undefined, true);
    addArea('llms', 'llms.txt', 'llms.txt', undefined, true);

    const active = (nav.areas || []).find((a) => a.id === currentArea);
    if (treeEl && active && Array.isArray(active.pages) && active.pages.length > 0) {
      const h = document.createElement('div');
      h.className = 'tree-heading';
      h.textContent = active.title;
      treeEl.appendChild(h);
      const ul = document.createElement('ul');
      for (const [title, href] of active.pages) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = root + href;
        a.textContent = title;
        if (href === currentPath) a.className = 'current';
        li.appendChild(a);
        ul.appendChild(li);
      }
      treeEl.appendChild(ul);
    }
  }).catch(() => {});

  // Populate version picker & outdated/prerelease banner from ../versions.json
  const picker = document.getElementById('version-picker');
  const banner = document.getElementById('version-banner');
  Promise.all([navReady, fetchJson(verRoot + '../versions.json').catch(() => [])]).then(([, versions]) => {
    if (!Array.isArray(versions) || versions.length === 0) return;
    if (picker) {
      picker.textContent = '';
      for (const v of versions) {
        const opt = document.createElement('option');
        opt.value = v.series;
        const suffix = v.latest ? ui.latestSuffix : (v.channel && v.channel !== 'stable' ? ' (' + v.channel + ')' : '');
        opt.textContent = v.version + suffix;
        opt.selected = v.series === series;
        picker.appendChild(opt);
      }
      picker.addEventListener('change', () => {
        const target = picker.value;
        resolveTargetPath(target, series).then((dest) => {
          location.href = verRoot + '../' + target + '/' + dest;
        });
      });
    }

    const latest = versions.find((v) => v.latest === true) || versions[0];
    if (banner && latest && latest.series !== series && currentPath !== 'not-in-version.html') {
      banner.textContent = fmt(ui.outdatedBanner, { product, version: body.dataset.version || series, latest: latest.version });
      const link = document.createElement('a');
      link.href = verRoot + '../' + latest.series + '/' + langPrefix + currentPath + location.hash;
      link.textContent = fmt(ui.openInLatest, { latest: latest.version });
      banner.appendChild(link);
      banner.hidden = false;
      resolveTargetPath(latest.series, series).then((dest) => {
        link.href = verRoot + '../' + latest.series + '/' + dest;
      });
    } else if (banner && (channel === 'dev' || channel === 'rc')) {
      banner.classList.add('prerelease');
      banner.textContent = fmt(ui.prereleaseBanner, { channel, version: body.dataset.version || series });
      banner.hidden = false;
    }
  }).catch(() => {});

  // not-in-version.html recovery links
  if (currentPath === 'not-in-version.html') {
    navReady.then(() => {
      const q = new URLSearchParams(location.search);
      const from = q.get('from') || '';
      const was = q.get('path') || '';
      const list = document.getElementById('niv-links');
      if (list) {
        const add = (href, text) => {
          const li = document.createElement('li');
          const a = document.createElement('a');
          a.href = href;
          a.textContent = text;
          li.appendChild(a);
          list.appendChild(li);
        };
        if (/^[a-zA-Z0-9._-]+$/.test(from) && /^[a-zA-Z0-9._/#-]+$/.test(was) && !was.includes('..')) {
          add(verRoot + '../' + from + '/' + langPrefix + was, fmt(ui.returnToPage, { from }));
        }
        add(root + 'index.html', fmt(ui.browseHome, { product, version: body.dataset.version || series }));
      }
    });
  }

  // Collapse sidebar on narrow viewports
  const fold = document.querySelector('.sidebar-toggle');
  if (fold && window.matchMedia) {
    const narrow = window.matchMedia('(max-width: 860px)');
    const sync = () => { fold.open = !narrow.matches; };
    sync();
    if (narrow.addEventListener) narrow.addEventListener('change', sync);
  }
})();

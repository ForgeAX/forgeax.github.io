(() => {
  const body = document.body;
  const root = body.dataset.root || '';
  const series = body.dataset.series || '';
  const channel = body.dataset.channel || 'dev';
  const currentArea = body.dataset.area || '';
  const currentPath = body.dataset.path || 'index.html';
  const product = body.dataset.product || 'ForgeAX Engine';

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
      btn.textContent = 'Copying…';
      try {
        const res = await fetch(mdPath);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const text = await res.text();
        await navigator.clipboard.writeText(text);
        btn.textContent = 'Copied!';
      } catch {
        btn.textContent = 'Copy failed';
      }
      setTimeout(() => { btn.textContent = orig; }, 1800);
    });
  }

  // Resolve whether a target version has the current page
  const pageIn = async (targetSeries, fromSeries) => {
    const cleanPath = currentPath === 'not-in-version.html'
      ? (new URLSearchParams(location.search).get('path') || 'index.html')
      : currentPath;
    if (cleanPath === 'index.html') return 'index.html';
    try {
      const nav = await fetchJson(root + '../' + targetSeries + '/nav.json');
      const known = new Set(['index.html', 'whats-changed/index.html', 'for-ai/index.html']);
      for (const a of nav.areas || []) {
        known.add(a.index);
        for (const p of a.pages || []) known.add(p[1]);
      }
      if (known.has(cleanPath)) return cleanPath + location.hash;
    } catch {}
    return 'not-in-version.html?from=' + encodeURIComponent(fromSeries) + '&path=' + encodeURIComponent(cleanPath);
  };

  // Populate version picker & outdated/prerelease banner from ../versions.json
  const picker = document.getElementById('version-picker');
  const banner = document.getElementById('version-banner');
  fetchJson(root + '../versions.json').then((versions) => {
    if (!Array.isArray(versions) || versions.length === 0) return;
    if (picker) {
      picker.textContent = '';
      for (const v of versions) {
        const opt = document.createElement('option');
        opt.value = v.series;
        const suffix = v.latest ? ' (latest)' : (v.channel && v.channel !== 'stable' ? ' (' + v.channel + ')' : '');
        opt.textContent = v.version + suffix;
        opt.selected = v.series === series;
        picker.appendChild(opt);
      }
      picker.addEventListener('change', () => {
        const target = picker.value;
        pageIn(target, series).then((dest) => {
          location.href = root + '../' + target + '/' + dest;
        });
      });
    }

    const latest = versions.find((v) => v.latest === true) || versions[0];
    if (banner && latest && latest.series !== series && currentPath !== 'not-in-version.html') {
      banner.textContent = 'You are viewing ' + product + ' ' + (body.dataset.version || series) + '. Latest is ' + latest.version + '. ';
      const link = document.createElement('a');
      link.href = root + '../' + latest.series + '/' + currentPath + location.hash;
      link.textContent = 'Open in ' + latest.version;
      banner.appendChild(link);
      banner.hidden = false;
      pageIn(latest.series, series).then((dest) => {
        link.href = root + '../' + latest.series + '/' + dest;
      });
    } else if (banner && (channel === 'dev' || channel === 'rc')) {
      banner.classList.add('prerelease');
      banner.textContent = 'Pre-release documentation (' + channel + ' channel: ' + (body.dataset.version || series) + '). Generated directly from engine source.';
      banner.hidden = false;
    }
  }).catch(() => {});

  // not-in-version.html recovery links
  if (currentPath === 'not-in-version.html') {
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
        add(root + '../' + from + '/' + was, 'Return to this page in ' + from);
      }
      add(root + 'index.html', 'Browse ' + product + ' ' + (body.dataset.version || series) + ' home');
    }
  }

  // Collapse sidebar on narrow viewports
  const fold = document.querySelector('.sidebar-toggle');
  if (fold && window.matchMedia) {
    const narrow = window.matchMedia('(max-width: 860px)');
    const sync = () => { fold.open = !narrow.matches; };
    sync();
    if (narrow.addEventListener) narrow.addEventListener('change', sync);
  }

  // Populate sidebar areas and active area tree from nav.json
  fetchJson(root + 'nav.json').then((nav) => {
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

    addArea('', 'Overview', 'index.html', undefined, false);
    for (const area of nav.areas || []) {
      addArea(area.id, area.title, area.index, area.count, false);
    }
    addArea('whats-changed', 'What changed', 'whats-changed/index.html', undefined, true);
    addArea('for-ai', 'Copy for AI', 'for-ai/index.html', undefined, true);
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
})();

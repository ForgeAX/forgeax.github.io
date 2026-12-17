(() => {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  if (!input || !results) return;
  const root = document.body.dataset.root || '';
  const emptyLabel = input.dataset.empty || 'No matching pages or symbols.';

  let indexPromise = null;
  const loadIndex = () => {
    if (!indexPromise) {
      indexPromise = fetch(root + 'search-index.json')
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => []);
    }
    return indexPromise;
  };

  const scoreItem = (item, terms) => {
    const title = (item.t || '').toLowerCase();
    const area = (item.a || '').toLowerCase();
    const summary = (item.s || '').toLowerCase();
    const keywords = (item.k || '').toLowerCase();
    let score = 0;
    for (const term of terms) {
      if (title === term) score += 100;
      else if (title.startsWith(term)) score += 60;
      else if (title.includes(term)) score += 35;
      else if (keywords.includes(term)) score += 20;
      else if (area.includes(term)) score += 12;
      else if (summary.includes(term)) score += 8;
      else return 0;
    }
    return score;
  };

  const render = (items) => {
    results.textContent = '';
    if (items.length === 0) {
      const div = document.createElement('div');
      div.className = 'sr-empty';
      div.textContent = emptyLabel;
      results.appendChild(div);
      results.hidden = false;
      return;
    }
    for (const item of items.slice(0, 14)) {
      const a = document.createElement('a');
      a.href = root + item.h;
      const t = document.createElement('div');
      t.className = 'sr-title';
      t.textContent = item.t;
      const m = document.createElement('div');
      m.className = 'sr-meta';
      m.textContent = item.a + (item.s ? ' · ' + item.s : '');
      a.appendChild(t);
      a.appendChild(m);
      results.appendChild(a);
    }
    results.hidden = false;
  };

  input.addEventListener('focus', () => { void loadIndex(); });
  input.addEventListener('input', async () => {
    const query = input.value.trim().toLowerCase();
    if (!query) {
      results.hidden = true;
      return;
    }
    const terms = query.split(/\s+/).filter(Boolean);
    const index = await loadIndex();
    const ranked = [];
    for (const item of index) {
      const s = scoreItem(item, terms);
      if (s > 0) ranked.push([s, item]);
    }
    ranked.sort((a, b) => b[0] - a[0] || a[1].t.localeCompare(b[1].t));
    render(ranked.map((r) => r[1]));
  });

  document.addEventListener('click', (ev) => {
    if (!results.contains(ev.target) && ev.target !== input) results.hidden = true;
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === '/' && document.activeElement !== input && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName || '')) {
      ev.preventDefault();
      input.focus();
    } else if (ev.key === 'Escape') {
      results.hidden = true;
      input.blur();
    }
  });
})();

// 站内搜索：读取 /index.json，客户端过滤标题、标签、分类与正文
(function () {
  const btn = document.getElementById('search-toggle');
  const modal = document.getElementById('search-modal');
  if (!btn || !modal) return;

  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  const closeBtn = document.getElementById('search-close');
  let index = null;
  let timer = null;

  const esc = (s) =>
    String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const highlight = (text, kw) => {
    const e = esc(text);
    if (!kw) return e;
    const k = esc(kw).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return e.replace(new RegExp('(' + k + ')', 'gi'), '<mark class="search-highlight">$1</mark>');
  };

  function openSearch() {
    if (!modal.open) modal.showModal();
    input.value = '';
    results.innerHTML = '';
    input.focus();
  }

  async function loadIndex() {
    if (index) return index;
    const res = await fetch('/index.json', { cache: 'no-cache' });
    index = await res.json();
    return index;
  }

  function render(q, hits) {
    if (!hits.length) {
      results.innerHTML = '<div class="search-hint">没有找到包含「' + esc(q) + '」的文章</div>';
      return;
    }
    results.innerHTML =
      '<ul class="search-results-list">' +
      hits
        .map((p) => {
          const meta = [p.date, (p.categories || []).join(' / ')].filter(Boolean).join(' · ');
          return (
            '<li class="search-result-item"><a class="search-result-link" href="' + esc(p.url) + '">' +
            '<div class="search-result-title">' + highlight(p.title, q) + '</div>' +
            '<div class="search-result-meta">' + esc(meta) + '</div>' +
            '<div class="search-result-snippet">' + highlight(p.content, q) + '</div>' +
            '</a></li>'
          );
        })
        .join('') +
      '</ul>';
  }

  async function search(q) {
    if (!q) {
      results.innerHTML = '';
      return;
    }
    const data = await loadIndex();
    const k = q.toLowerCase();
    const hits = data
      .filter((p) => {
        const hay = [p.title, p.content, (p.tags || []).join(' '), (p.categories || []).join(' ')]
          .join(' ')
          .toLowerCase();
        return hay.indexOf(k) !== -1;
      })
      .slice(0, 8);
    render(q, hits);
  }

  btn.addEventListener('click', openSearch);
  closeBtn.addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => search(input.value.trim()), 180);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.open) modal.close();
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      openSearch();
    }
  });
})();
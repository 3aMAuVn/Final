(function () {
  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  function normalisePath(pathname) {
    pathname = (pathname || '').split('?')[0].split('#')[0];
    if (pathname.endsWith('/')) pathname += 'index.html';
    return pathname.toLowerCase();
  }

  onReady(function () {
    const current = normalisePath(location.pathname);

    document.querySelectorAll('a[data-nav], .nav a[href]').forEach(function (a) {
      try {
        const href = a.getAttribute('href') || '';
        if (/^(mailto:|tel:|https?:|javascript:)/i.test(href)) return;
        const hrefPath = normalisePath(new URL(href, location.origin).pathname);
        if (hrefPath === current) {
          a.classList.add('active');
          a.classList.add('is-active');
          a.setAttribute('aria-current', 'page');
        }
      } catch (e) {}
    });

    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');
    const currentLangText = document.getElementById('currentLangText');
    const langOptions = document.querySelectorAll('.lang-option');

    if (!langBtn || !langDropdown || !currentLangText || !langOptions.length) return;

    const path = window.location.pathname.toLowerCase();
    const fileName = (path.split('/').pop() || 'index.html').toLowerCase();
    let currentCode = 'en';
    if (path.indexOf('/vi/') !== -1) currentCode = 'vi';
    else if (path.indexOf('/zh/') !== -1) currentCode = 'zh';
    else if (path.indexOf('/hi/') !== -1) currentCode = 'hi';
    else if (path.indexOf('/es/') !== -1) currentCode = 'es';

    langOptions.forEach(function (option) {
      const code = option.getAttribute('data-lang');
      const label = option.getAttribute('data-label');
      if (code === currentCode) {
        currentLangText.textContent = label;
        option.classList.add('active');
      }

      option.addEventListener('click', function () {
        let target = 'index.html';
        if (code === 'vi') target = 'vi/' + fileName;
        else if (code === 'zh') target = 'zh/' + fileName;
        else if (code === 'hi') target = 'hi/' + fileName;
        else if (code === 'es') target = 'es/' + fileName;

        if (currentCode !== 'en') {
          target = code === 'en' ? '../' + fileName : '../' + target;
        }

        window.location.href = target;
      });
    });

    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = !langDropdown.hasAttribute('hidden');
      if (isOpen) {
        langDropdown.setAttribute('hidden', '');
        langBtn.setAttribute('aria-expanded', 'false');
      } else {
        langDropdown.removeAttribute('hidden');
        langBtn.setAttribute('aria-expanded', 'true');
      }
    });

    langDropdown.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', function () {
      langDropdown.setAttribute('hidden', '');
      langBtn.setAttribute('aria-expanded', 'false');
    });
  });
})();

(function () {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const stored = null; // no localStorage in this environment fallback; respects system pref only
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  function setTheme(isDark) {
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    toggle.setAttribute('aria-pressed', String(isDark));
  }

  setTheme(prefersDark);

  toggle.addEventListener('click', function () {
    const isDark = root.getAttribute('data-theme') === 'dark';
    setTheme(!isDark);
  });

  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  navToggle.addEventListener('click', function () {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    mainNav.classList.toggle('nav-open');
  });
})();

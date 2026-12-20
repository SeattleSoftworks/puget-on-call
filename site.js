(function () {
  var KEY = 'poc-theme';
  var root = document.documentElement;
  var toggles = document.querySelectorAll('[data-theme-toggle]');

  function updateMeta() {
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) {
      m.setAttribute('content', root.getAttribute('data-theme') === 'dark' ? '#0D1A15' : '#1F3D33');
    }
  }

  function updateButtons() {
    var dark = root.getAttribute('data-theme') === 'dark';
    var text = dark ? 'Switch to day mode' : 'Switch to night mode';
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].setAttribute('aria-label', text);
      toggles[i].setAttribute('title', text);
      toggles[i].setAttribute('aria-pressed', dark ? 'true' : 'false');
    }
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem(KEY, theme); } catch (e) {}
    updateMeta();
    updateButtons();
  }

  for (var i = 0; i < toggles.length; i++) {
    toggles[i].addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  updateMeta();
  updateButtons();

  var year = document.getElementById('year');
  if (year) { year.textContent = new Date().getFullYear(); }
})();

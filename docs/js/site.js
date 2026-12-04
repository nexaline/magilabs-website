// MAGI Labs: theme switching (remembered), menu closing, quote form.
(function () {
  var root = document.documentElement;
  var link = document.getElementById('theme-css');
  var names = {};
  try { names = JSON.parse(document.getElementById('theme-names').textContent); } catch (e) {}

  function sync(id) {
    document.querySelectorAll('[data-set-theme]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-theme') === id));
    });
    var label = document.querySelector('[data-theme-label]');
    if (label && names[id]) label.textContent = names[id];
  }

  function apply(id) {
    if (!names[id]) return;
    root.setAttribute('data-theme', id);
    link.href = link.href.replace(/[^\/]+\.css$/, id + '.css');
    try { localStorage.setItem('magi-theme', id); } catch (e) {}
    sync(id);
  }

  sync(root.getAttribute('data-theme'));

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-set-theme]');
    if (btn) {
      apply(btn.getAttribute('data-set-theme'));
      var menu = btn.closest('details');
      if (menu) menu.open = false;
    }
    document.querySelectorAll('details.menu[open]').forEach(function (d) {
      if (!d.contains(e.target)) d.open = false;
    });
    var svc = e.target.closest('[data-service]');
    var msg = document.querySelector('.contact-form textarea');
    if (svc && msg && !msg.value) msg.value = svc.getAttribute('data-service') + ': ';
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('details.menu[open]').forEach(function (d) { d.open = false; });
  });

  // Quote form: opens the visitor's email app with the details filled in.
  var form = document.querySelector('.contact-form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var to = form.getAttribute('data-email');
    if (!to) { form.querySelector('[data-form-note]').hidden = false; return; }
    var f = form.elements;
    var body = 'Name: ' + f.name.value + '\nBusiness: ' + f.business.value + '\nLanguage: ' + f.language.value + '\n\n' + f.message.value;
    location.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Quote request: ' + (f.business.value || f.name.value)) + '&body=' + encodeURIComponent(body);
  });
})();

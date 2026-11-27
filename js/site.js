// Menu toggle for small screens.
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Looping videos: honour reduced motion by pausing and offering controls instead.
  var vids = document.querySelectorAll('video[autoplay]');
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    vids.forEach(function (v) { v.pause(); v.removeAttribute('autoplay'); v.controls = true; });
  } else {
    // Some browsers ignore the autoplay attribute; start each muted video ourselves,
    // play it while it is on screen and pause it when scrolled away to save battery.
    var start = function (v) { v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () { v.controls = true; }); };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) start(e.target); else e.target.pause(); });
      }, { threshold: 0.15 });
      vids.forEach(function (v) { io.observe(v); });
    } else {
      vids.forEach(start);
    }
  }

  // Contact form: the site is static, so the form opens the visitor's mail app
  // with the message filled in. Swap the action for a form service later if wanted.
  var form = document.getElementById('contact-form');
  if (!form) return;
  var to = form.getAttribute('data-to');
  function setError(field, msg) {
    var el = document.getElementById(field.id + '-err');
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (el) el.textContent = msg || '';
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name, email = form.elements.email, msg = form.elements.message;
    var ok = true;
    setError(name, ''); setError(email, ''); setError(msg, '');
    if (!name.value.trim()) { setError(name, 'Add your name so I know who is writing.'); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { setError(email, 'Enter an email address I can reply to.'); ok = false; }
    if (msg.value.trim().length < 10) { setError(msg, 'Write a short message, at least a sentence.'); ok = false; }
    if (!ok) { form.querySelector('[aria-invalid="true"]').focus(); return; }
    var subject = 'Website message from ' + name.value.trim();
    var body = msg.value.trim() + '\n\n' + name.value.trim() + '\n' + email.value.trim();
    window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    var done = document.getElementById('form-status');
    if (done) done.textContent = 'Your mail app should open with the message ready to send. If it does not, email ' + to + ' directly.';
  });
})();

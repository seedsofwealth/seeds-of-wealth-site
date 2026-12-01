// Seeds of Wealth - shared site behaviour (no dependencies)
(function () {
  'use strict';

  // ---- Mobile navigation ----
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');

  function setMenu(open) {
    if (!toggle || !links) return;
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      setMenu(!links.classList.contains('open'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
  }

  // ---- Forms that post to Google Forms ----
  // Each <form data-google-form> posts to a Google Form's formResponse endpoint.
  // Without JavaScript the browser submits normally; with JavaScript we send the
  // data in the background and show a confirmation on this page instead.
  var CONTACT_EMAIL = 'info@seedsofwealth.ca';

  function clearErrors(form) {
    form.querySelectorAll('.field-error').forEach(function (n) { n.remove(); });
    form.querySelectorAll('[aria-invalid]').forEach(function (n) {
      n.removeAttribute('aria-invalid');
      n.removeAttribute('aria-describedby');
    });
  }

  function showFieldError(field, message) {
    var id = field.id + '-error';
    var p = document.createElement('p');
    p.className = 'field-error';
    p.id = id;
    p.textContent = message;
    field.parentNode.appendChild(p);
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', id);
  }

  function validate(form) {
    clearErrors(form);
    var firstBad = null;
    form.querySelectorAll('input[required], textarea[required]').forEach(function (f) {
      var v = (f.value || '').trim();
      var msg = '';
      if (!v) {
        msg = 'Please fill in this field.';
      } else if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
        msg = 'Please enter a valid email address, like name@example.com.';
      }
      if (msg) {
        showFieldError(f, msg);
        if (!firstBad) firstBad = f;
      }
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  function showStatus(box, message, isError) {
    box.hidden = false;
    box.classList.toggle('is-error', !!isError);
    box.innerHTML = '';
    var p = document.createElement('p');
    p.textContent = message;
    box.appendChild(p);
    box.focus();
  }

  document.querySelectorAll('form[data-google-form]').forEach(function (form) {
    var box = document.getElementById(form.getAttribute('data-success-target'));
    var button = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (e) {
      if (!window.fetch || !window.FormData || !box) return; // plain browser submit fallback
      e.preventDefault();

      var trap = form.querySelector('input[name="website"]');
      if (trap && trap.value) return; // honeypot filled: silently ignore bots
      if (!validate(form)) return;

      var original = button.textContent;
      button.disabled = true;
      button.textContent = 'Sending…';

      var data = new FormData(form);
      data.delete('website');

      fetch(form.action, { method: 'POST', mode: 'no-cors', body: data })
        .then(function () {
          form.hidden = true;
          showStatus(box, 'Thank you! We received your message and will reply by email within 1–2 business days.', false);
          form.reset();
        })
        .catch(function () {
          button.disabled = false;
          button.textContent = original;
          showStatus(box, 'Sorry, something went wrong sending that. Please try again, or email us at ' + CONTACT_EMAIL + '.', true);
        });
    });
  });
})();

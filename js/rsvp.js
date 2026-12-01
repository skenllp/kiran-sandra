/* ============================================================
   rsvp.js — Send Wishes via WhatsApp
   Kiran Paul Victor & Sandra Shaju Wedding
   ============================================================ */
(function () {
  'use strict';

  /* ── WHATSAPP DESTINATION NUMBER (digits only, country code first) ── */
  var WHATSAPP_NUMBER = '447765684500';

  var form = document.getElementById('rsvpForm');
  var successBox = document.getElementById('rsvpSuccess');
  var whatsAppBtn = document.getElementById('rsvpWhatsAppBtn');

  if (!form) return;

  function markInvalid(input, invalid) {
    if (!input) return;
    input.classList.toggle('is-invalid', invalid);
  }

  function showErr(id, visible) {
    var el = document.getElementById(id);
    if (el) el.hidden = !visible;
  }

  function buildWhatsAppUrl(name, wish) {
    var lines = ['Wedding Wishes for Kiran & Sandra', '', 'From: ' + name];
    if (wish) {
      lines.push('Wish: ' + wish);
    }
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  function validate() {
    var nameEl = document.getElementById('rsvpName');
    var nameOk = nameEl && nameEl.value.trim().length >= 2;
    markInvalid(nameEl, !nameOk);
    showErr('errName', !nameOk);
    return !!nameOk;
  }

  /* Clear invalid state on any input change */
  form.addEventListener('input', clearErrors);
  form.addEventListener('change', clearErrors);
  function clearErrors(e) {
    var el = e.target;
    if (el.classList.contains('is-invalid')) {
      el.classList.remove('is-invalid');
    }
  }

  /* Submit directly to WhatsApp */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    showErr('errSubmit', false);

    if (!validate()) return;

    var name = document.getElementById('rsvpName').value.trim();
    var wish = (document.getElementById('rsvpWish').value || '').trim();
    var waUrl = buildWhatsAppUrl(name, wish);

    if (whatsAppBtn) {
      whatsAppBtn.href = waUrl;
      whatsAppBtn.hidden = false;
    }

    window.open(waUrl, '_blank', 'noopener,noreferrer');

    form.hidden = true;
    if (successBox) successBox.hidden = false;
  });

})();

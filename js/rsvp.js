/* ============================================================
   rsvp.js — Send RSVP & Wishes via WhatsApp
   Kiran Paul Victor & Sandra Shaju Wedding
   ============================================================ */
(function () {
  'use strict';

  /* ── WHATSAPP DESTINATION NUMBERS (digits only, country code first) ── */
  var WHATSAPP_RSVP = '447407647710';
  var WHATSAPP_WISH = '447765684500';

  var form = document.getElementById('rsvpForm');
  var successBox = document.getElementById('rsvpSuccess');
  var whatsAppBtn = document.getElementById('rsvpWhatsAppBtn');
  var whatsAppBtn2 = document.getElementById('rsvpWhatsAppBtn2');
  var formWaBtn2 = document.getElementById('rsvpWhatsapp2');

  if (!form) return;

  function markInvalid(input, invalid) {
    if (!input) return;
    input.classList.toggle('is-invalid', invalid);
  }

  function showErr(id, visible) {
    var el = document.getElementById(id);
    if (el) el.hidden = !visible;
  }

  function getFormData() {
    var attendingEl = form.querySelector('input[name="attending"]:checked');
    return {
      name: document.getElementById('rsvpName').value.trim(),
      attending: attendingEl ? attendingEl.value : 'Betrothal & Wedding',
      wish: (document.getElementById('rsvpWish').value || '').trim()
    };
  }

  function buildWhatsAppUrl(phoneNumber, mode, data) {
    var lines = mode === 'wish'
      ? [
          '*Wedding Wishes — Kiran & Sandra*',
          '',
          'From: ' + data.name,
          'Attending: ' + data.attending
        ]
      : [
          '*Wedding RSVP — Kiran & Sandra*',
          '',
          'Name: ' + data.name,
          'Attending: ' + data.attending
        ];

    if (data.wish) {
      lines.push((mode === 'wish' ? 'Wish: ' : 'Wishes: ') + data.wish);
    }
    return 'https://wa.me/' + phoneNumber + '?text=' + encodeURIComponent(lines.join('\n'));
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

  function sendViaWhatsApp(mode) {
    showErr('errSubmit', false);
    if (!validate()) return;

    var data = getFormData();
    var rsvpUrl = buildWhatsAppUrl(WHATSAPP_RSVP, 'rsvp', data);
    var wishUrl = buildWhatsAppUrl(WHATSAPP_WISH, 'wish', data);

    if (whatsAppBtn) whatsAppBtn.href = rsvpUrl;
    if (whatsAppBtn2) whatsAppBtn2.href = wishUrl;

    var chosenUrl = mode === 'wish' ? wishUrl : rsvpUrl;
    window.open(chosenUrl, '_blank', 'noopener,noreferrer');

    form.hidden = true;
    if (successBox) successBox.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    sendViaWhatsApp('rsvp');
  });

  if (formWaBtn2) {
    formWaBtn2.addEventListener('click', function () {
      sendViaWhatsApp('wish');
    });
  }

})();

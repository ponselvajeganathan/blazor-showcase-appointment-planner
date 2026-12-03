(function () {
  function markAndFocus() {
    var form = document.querySelector('.appt-form');
    if (!form) return;
    var bad = form.querySelectorAll('input.invalid, .e-error input, input.e-error, textarea.invalid, [aria-invalid="true"]');
    form.querySelectorAll('input, textarea').forEach(function (el) {
      var isBad = Array.prototype.indexOf.call(bad, el) >= 0;
      el.setAttribute('aria-invalid', isBad ? 'true' : 'false');
    });
    if (bad.length) bad[0].focus();
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.e-event-save')) setTimeout(markAndFocus, 150);
  });
})();
window.promoGetHidden = function () {
  var v = sessionStorage.getItem('promoHiddenUntil');
  return !!v && Date.now() < parseInt(v, 10);
};
window.promoHide = function (ms) { sessionStorage.setItem('promoHiddenUntil', String(Date.now() + ms)); };
window.apptIsMobile = function () { return window.innerWidth < 768; };

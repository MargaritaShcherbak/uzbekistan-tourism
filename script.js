// Бургер-меню
document.addEventListener('DOMContentLoaded', function () {
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () { nav.classList.toggle('open'); });
  }

  // Переключатель языков (заглушка)
  var lang = document.getElementById('lang');
  var langBtn = document.getElementById('langBtn');
  if (lang && langBtn) {
    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      lang.classList.toggle('open');
    });
    document.addEventListener('click', function () { lang.classList.remove('open'); });
  }

  // Цели Яндекс.Метрики на кнопках с data-goal
  document.querySelectorAll('[data-goal]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (typeof ym === 'function') {
        ym(114925182, 'reachGoal', el.getAttribute('data-goal'));
      }
    });
  });

  // Формы: без сервера — показываем подтверждение и отправляем цель «Заявка»
  ['lead-form', 'route-form'].forEach(function (id) {
    var form = document.getElementById(id);
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (typeof ym === 'function') {
        ym(114925182, 'reachGoal', 'request');
      }
      var ok = form.querySelector('.form-ok');
      if (ok) { ok.style.display = 'block'; }
      form.reset();
    });
  });
});

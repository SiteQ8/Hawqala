// The phrase stands on this page thirty-three times. Each press lights one more line, as the ring of the counter closes a little more.
(function () {
  'use strict';
  var ar = document.documentElement.lang === 'ar', box = document.getElementById('count'), said = document.getElementById('said'), again = document.getElementById('again');
  var lines = Array.prototype.slice.call(box.querySelectorAll('.line')), all = lines.length, n = 0;
  function show() {
    lines.forEach(function (l, i) { l.classList.toggle('wait', i >= n); });
    said.textContent = n === all ? (ar ? 'بلغت ' + all : 'You have reached ' + all) : n + (ar ? ' من ' : ' of ') + all;
    again.hidden = !n;
  }
  box.addEventListener('click', function () {
    if (n === all) return;
    n++;
    if (navigator.vibrate) navigator.vibrate(n === all ? [100, 50, 100] : 20);
    show();
  });
  again.addEventListener('click', function () { n = 0; show(); box.focus({ preventScroll: true }); });
  show();
})();

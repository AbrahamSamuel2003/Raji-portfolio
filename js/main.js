(function () {
  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', function () { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); });

  document.getElementById('yr').textContent = new Date().getFullYear();

  var el = document.getElementById('typed');
  var roles = ['an Android Developer', 'a Full Stack Developer'];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var r = 0, i = roles[0].length, del = true;
  function tick() {
    var word = roles[r];
    i += del ? -1 : 1;
    el.textContent = word.slice(0, i);
    var wait = del ? 45 : 90;
    if (!del && i === word.length) { del = true; wait = 1800; }
    else if (del && i === 0) { del = false; r = (r + 1) % roles.length; wait = 300; }
    setTimeout(tick, wait);
  }
  setTimeout(tick, 2200);
})();

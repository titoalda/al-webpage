// Reflejo suave sobre el logo del hero que sigue al puntero (solo raton real,
// sin "reducir movimiento"). El brillo llega con inercia, como luz y no como cursor.
(function(){
  var wrap = document.querySelector('.hero-logo-wrap');
  var hero = document.querySelector('.hero');
  if(!wrap || !hero) return;
  if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  if(window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var tx = 0, ty = 0, x = 0, y = 0, run = false, first = true;
  function frame(){
    x += (tx - x) * 0.09; y += (ty - y) * 0.09;
    wrap.style.setProperty('--mx', x.toFixed(1) + 'px');
    wrap.style.setProperty('--my', y.toFixed(1) + 'px');
    if(Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3) requestAnimationFrame(frame);
    else run = false;
  }
  hero.addEventListener('pointermove', function(e){
    if(e.pointerType && e.pointerType !== 'mouse') return;
    var r = wrap.getBoundingClientRect();
    tx = e.clientX - r.left; ty = e.clientY - r.top;
    if(first){ x = tx; y = ty; first = false; }
    wrap.style.setProperty('--sheen', '1');
    if(!run){ run = true; requestAnimationFrame(frame); }
  }, { passive:true });
  hero.addEventListener('pointerleave', function(){ wrap.style.setProperty('--sheen', '0'); });
})();

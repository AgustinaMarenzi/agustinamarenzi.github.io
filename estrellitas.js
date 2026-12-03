/* =========================================================
   ESTELA DE ESTRELLITAS QUE SIGUE AL MOUSE
   Las imágenes están en img/estrellitas/ (1.webp a 5.webp).
   ========================================================= */
const TAMANO      = 26;    // tamaño de cada estrellita en px
const SEPARACION  = 38;    // cada cuántos px de movimiento aparece una (más chico = más estrellitas)
const DURACION    = 900;   // cuánto tarda en desaparecer, en milisegundos
const CAIDA       = 26;    // cuánto "caen" mientras desaparecen, en px

(function () {
  // Solo en compu (con mouse) y si la persona no pidió menos animaciones
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const imagenes = [1, 2, 3, 4, 5].map(n => 'img/estrellitas/' + n + '.webp');
  imagenes.forEach(src => { new Image().src = src; });   // precarga

  let ultX = null, ultY = null, cual = 0;

  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    if (ultX !== null && Math.hypot(e.clientX - ultX, e.clientY - ultY) < SEPARACION) return;
    ultX = e.clientX; ultY = e.clientY;

    const img = document.createElement('img');
    img.src = imagenes[cual]; cual = (cual + 1) % imagenes.length;
    img.alt = ''; img.className = 'estrellita';
    const t = TAMANO * (0.8 + Math.random() * 0.4);
    img.style.width = t + 'px';
    img.style.left = (e.clientX - t / 2) + 'px';
    img.style.top = (e.clientY - t / 2) + 'px';
    document.body.appendChild(img);

    const giro = (Math.random() - 0.5) * 120;
    const anim = img.animate([
      { transform: 'scale(0.4) rotate(0deg)', opacity: 0 },
      { transform: 'scale(1) rotate(' + giro * 0.3 + 'deg)', opacity: 1, offset: 0.15 },
      { transform: 'translateY(' + CAIDA + 'px) scale(0.3) rotate(' + giro + 'deg)', opacity: 0 }
    ], { duration: DURACION, easing: 'ease-out' });
    anim.onfinish = () => img.remove();
  }, { passive: true });
})();

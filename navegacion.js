/* =========================================================
   MENÚ: al tocar un link (Sobre mí, Servicios, Portfolio...),
   la sección elegida queda centrada en la pantalla.
   Si la sección es más alta que la pantalla, queda pegada debajo del menú.
   ========================================================= */
(function () {
  const menu = document.querySelector('.menu');

  function irA(destino) {
    // se mide el contenido real de la sección (sin los márgenes internos de arriba y abajo)
    const caja = destino.getBoundingClientRect(), est = getComputedStyle(destino);
    const pt = parseFloat(est.paddingTop) || 0, pb = parseFloat(est.paddingBottom) || 0;
    const r = { top: caja.top + pt, height: caja.height - pt - pb };
    const altoMenu = menu ? menu.getBoundingClientRect().bottom + 12 : 0;
    const lugar = innerHeight - altoMenu;              // espacio visible debajo del menú
    let y;
    if (r.height < lugar) {
      y = scrollY + r.top - altoMenu - (lugar - r.height) / 2;   // centrada
    } else {
      y = scrollY + r.top - altoMenu;                            // arriba, debajo del menú
    }
    const suave = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: Math.max(0, y), behavior: suave ? 'smooth' : 'auto' });
  }

  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    if (!id) return;
    const destino = document.getElementById(id);
    if (!destino) return;                 // si la sección todavía no existe, no hace nada raro
    e.preventDefault();
    if (id === 'inicio') { scrollTo({ top: 0, behavior: 'smooth' }); }
    else irA(destino);
    history.replaceState(null, '', '#' + id);
  });
})();

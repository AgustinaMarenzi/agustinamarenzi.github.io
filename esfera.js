/* =========================================================
   POSICIÓN DE LA ESFERA DE SPLINE
   La esfera de Spline siempre se dibuja del mismo tamaño (≈372 px),
   así que para agrandarla usamos "zoom": el navegador la vuelve a
   dibujar más grande, nítida, sin pixelarse.
   ========================================================= */
const TAMANO_COMPU    = 0.36;  // ancho de la esfera en compu, como parte del ancho de la pantalla (0.34 = 34%)
const TAMANO_CELULAR  = 0.80;  // lo mismo pero en celular
const CUANTO_SE_VE    = 0.50;  // 0.5 = se ve la mitad de arriba; 0.7 = se ve más; 0.3 = se ve menos
const CORRER_DERECHA  = 0;     // en px: positivo la mueve a la derecha, negativo a la izquierda

(function () {
  const caja = document.querySelector('.esfera');
  const portada = document.querySelector('.inicio');
  const DIAMETRO_SPLINE = 372;   // tamaño original de la esfera dentro de Spline
  const LADO = 600;              // tamaño del cuadro (igual que en estilos.css)
  const AJUSTE_SPLINE = 0.17;    // la esfera no está exactamente en el centro de la escena de Spline

  function ubicar() {
    const W = portada.clientWidth, H = portada.clientHeight;
    const parte = W < 700 ? TAMANO_CELULAR : TAMANO_COMPU;
    const diametro = Math.max(260, W * parte);
    const z = diametro / DIAMETRO_SPLINE;
    const centroX = W / 2 + CORRER_DERECHA;
    const centroY = H + diametro * (0.5 - CUANTO_SE_VE - AJUSTE_SPLINE);
    caja.style.zoom = z;
    caja.style.left = (centroX / z - LADO / 2) + 'px';
    caja.style.top  = (centroY / z - LADO / 2) + 'px';
  }
  ubicar();
  addEventListener('resize', ubicar);
})();

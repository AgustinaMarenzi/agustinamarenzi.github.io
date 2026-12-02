/* =========================================================
   ESFERA INTERACTIVA (hecha a mano con Three.js, sin Spline)
   - Pasá el mouse: se abre.
   - Arrastrá: la girás.
   Se dibuja a la resolución real de la pantalla, así que no se pixela.
   Tamaño y posición: en estilos.css (--esfera-tamano y --esfera-se-ve).
   ========================================================= */
import * as THREE from './vendor/three.module.min.js';
THREE.ColorManagement.enabled = false;   // usar los colores tal cual se escriben

// ---------- Cosas que podés cambiar ----------
const COLOR_VIOLETA  = '#8a4fe3';
const COLOR_AMARILLO = '#ffd770';
const COLOR_DURAZNO  = '#f5b8a0';   // el tono intermedio entre los dos
const COLOR_CENTRO   = '#f6ecdf';   // la esfera crema del medio
const CANTIDAD       = 24;          // cuántas esferitas
const CUANTO_SE_ABRE = 0.55;        // 0 = no se abre, 1 = se abre muchísimo
const VELOCIDAD_GIRO = 0.12;        // giro automático (0 = quieta)
// ---------------------------------------------

const canvas = document.getElementById('esfera');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setClearColor(0x000000, 0);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
camera.position.set(0, 0, 9.6);

const grupo = new THREE.Group();
scene.add(grupo);

// Material: degradé violeta → amarillo con bordes suaves (como el de Spline)
const vertex = `
  varying vec3 vN; varying vec3 vV; varying vec3 vL;
  void main() {
    vL = normal;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;
const fragmentColor = `
  uniform vec3 cA; uniform vec3 cB; uniform vec3 cC; uniform float suave;
  varying vec3 vN; varying vec3 vV; varying vec3 vL;
  void main() {
    vec3 n = normalize(vN);
    float ndv = clamp(dot(n, normalize(vV)), 0.0, 1.0);
    float t = dot(normalize(vL), vec3(0.0, 1.0, 0.0)) * 0.5 + 0.5;   // degradé propio de cada esferita
    vec3 col = mix(cB, cA, smoothstep(0.45, 1.0, t));
    col = mix(col, cC, smoothstep(0.25, 0.6, t) * (1.0 - smoothstep(0.6, 0.95, t)) * 0.35);
    col = mix(col, vec3(1.0, 0.97, 0.9), (1.0 - ndv) * 0.18);         // borde más claro y suave
    float a = smoothstep(0.0, suave, ndv);
    gl_FragColor = vec4(col, a);
  }`;
const fragmentCentro = `
  uniform vec3 c; varying vec3 vN; varying vec3 vV;
  void main() {
    float ndv = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
    vec3 col = c * (0.94 + 0.06 * ndv);
    gl_FragColor = vec4(col, smoothstep(0.0, 0.25, ndv));
  }`;

const geo = new THREE.SphereGeometry(1, 64, 48);
const matColor = new THREE.ShaderMaterial({
  vertexShader: vertex, fragmentShader: fragmentColor, transparent: true, depthWrite: false,
  uniforms: { cA: { value: new THREE.Color(COLOR_VIOLETA) }, cB: { value: new THREE.Color(COLOR_AMARILLO) }, cC: { value: new THREE.Color(COLOR_DURAZNO) }, suave: { value: 0.62 } },
});
const matCentro = new THREE.ShaderMaterial({
  vertexShader: vertex, fragmentShader: fragmentCentro, transparent: true,
  uniforms: { c: { value: new THREE.Color(COLOR_CENTRO) } },
});

const centro = new THREE.Mesh(geo, matCentro);
centro.scale.setScalar(0.95);
centro.renderOrder = -1;
grupo.add(centro);

// Esferitas repartidas sobre una esfera (siempre en el mismo lugar)
let semilla = 7;
const azar = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
const bolitas = [];
for (let i = 0; i < CANTIDAD; i++) {
  const y = 1 - (i + 0.5) * 2 / CANTIDAD;
  const r = Math.sqrt(1 - y * y);
  const fi = i * Math.PI * (3 - Math.sqrt(5));
  const dir = new THREE.Vector3(Math.cos(fi) * r, y, Math.sin(fi) * r);
  const m = new THREE.Mesh(geo, matColor);
  const tam = 0.34 + azar() * 0.2;
  m.scale.setScalar(tam);
  m.rotation.set(azar() * 6.28, azar() * 6.28, azar() * 6.28);   // cada una con el violeta para otro lado
  m.userData = { dir, tam, fase: azar() * Math.PI * 2 };
  grupo.add(m);
  bolitas.push(m);
}

// ---------- Interacción ----------
let abierto = 0, objetivo = 0;
let arrastrando = false, ultX = 0, ultY = 0, velX = 0, velY = 0;

function sobreLaEsfera(e) {
  const b = canvas.getBoundingClientRect();
  const dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2);
  return Math.hypot(dx, dy) < b.width * 0.36;
}
canvas.addEventListener('pointermove', e => {
  objetivo = sobreLaEsfera(e) || arrastrando ? 1 : 0;
  if (!arrastrando) return;
  velY = (e.clientX - ultX) * 0.006; velX = (e.clientY - ultY) * 0.006;
  ultX = e.clientX; ultY = e.clientY;
});
canvas.addEventListener('pointerleave', () => { if (!arrastrando) objetivo = 0; });
canvas.addEventListener('pointerdown', e => {
  if (!sobreLaEsfera(e)) return;
  arrastrando = true; ultX = e.clientX; ultY = e.clientY; objetivo = 1;
  canvas.setPointerCapture(e.pointerId); canvas.classList.add('agarrando');
});
const soltar = () => { arrastrando = false; canvas.classList.remove('agarrando'); };
canvas.addEventListener('pointerup', soltar);
canvas.addEventListener('pointercancel', soltar);

// ---------- Tamaño nítido ----------
function ajustar() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(ajustar).observe(canvas);
ajustar();

// ---------- Animación ----------
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const eje = new THREE.Quaternion(), ejeX = new THREE.Vector3(1, 0, 0), ejeY = new THREE.Vector3(0, 1, 0);
let antes = performance.now(), visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

function cuadro(ahora) {
  requestAnimationFrame(cuadro);
  const dt = Math.min((ahora - antes) / 1000, 0.05); antes = ahora;
  if (!visible) return;

  abierto += (objetivo - abierto) * Math.min(1, dt * 5);
  if (!arrastrando) { velX *= 0.94; velY *= 0.94; }
  const auto = quieto ? 0 : VELOCIDAD_GIRO * dt;
  eje.setFromAxisAngle(ejeY, velY + auto); grupo.quaternion.premultiply(eje);
  eje.setFromAxisAngle(ejeX, velX); grupo.quaternion.premultiply(eje);

  const t = ahora / 1000;
  for (const b of bolitas) {
    const { dir, tam, fase } = b.userData;
    const flota = quieto ? 0 : Math.sin(t * 1.2 + fase) * 0.025;
    b.position.copy(dir).multiplyScalar(1.02 + abierto * CUANTO_SE_ABRE + flota);
    b.scale.setScalar(tam * (1 - abierto * 0.12));
  }
  centro.scale.setScalar(0.95 * (1 - abierto * 0.08));
  renderer.render(scene, camera);
}
requestAnimationFrame(cuadro);

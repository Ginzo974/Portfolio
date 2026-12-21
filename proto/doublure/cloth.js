// createFlip : la fiche se retourne sous le doigt, comme un pan de veste.
import * as T from '/assets/vendor/three/three.module.js';

const VERT = `varying vec2 vUv; varying vec3 vN; varying vec3 vP;
void main(){ vUv = uv; vN = normalize(normalMatrix * normal); vec4 p = modelViewMatrix * vec4(position, 1.); vP = p.xyz; gl_Position = projectionMatrix * p; }`;
// À plat, la lumière vaut exactement 1 : la texture a la couleur de la page et rien ne saute au début ni à la fin.
const FRAG = `uniform sampler2D front, back; varying vec2 vUv; varying vec3 vN; varying vec3 vP;
const vec3 L = normalize(vec3(-.42, .55, .9));
void main(){
  bool f = gl_FrontFacing; vec3 n = normalize(vN) * (f ? 1. : -1.);
  vec4 c = f ? texture2D(front, vUv) : texture2D(back, vec2(1. - vUv.x, vUv.y));
  float d = 1. + (dot(n, L) - L.z) * (f ? .62 : .5);
  vec3 h = normalize(L + normalize(-vP)), h0 = normalize(L + vec3(0., 0., 1.));
  float s = f ? 0. : pow(max(dot(n, h), 0.), 22.) - pow(h0.z, 22.);
  gl_FragColor = vec4(c.rgb / max(c.a, .001) * clamp(d, .3, 1.25) + max(s, 0.) * .34, c.a);
}`;
// ombre portée : quatorze voiles très légers, décalés, pour un bord doux
const SHADE = `varying vec2 vUv; void main(){ vec2 e = min(vUv, 1. - vUv); gl_FragColor = vec4(.16, .02, .04, .032 * smoothstep(0., .16, e.x) * smoothstep(0., .1, e.y)); }`;

const texOf = (canvas, gl) => { const t = new T.CanvasTexture(canvas); t.colorSpace = T.NoColorSpace; t.premultiplyAlpha = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = gl.capabilities.getMaxAnisotropy(); return t; };
function stage(canvas) {
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, premultipliedAlpha: false });
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 10, 6000);
  let W = 0, H = 0;
  // une unité = un pixel CSS dans le plan z = 0, origine en haut à gauche, y vers le bas
  function size() {
    const r = canvas.getBoundingClientRect(); W = canvas.clientWidth || r.width; H = canvas.clientHeight || r.height;
    gl.setPixelRatio(Math.min(devicePixelRatio, 2.5)); gl.setSize(W, H, false);
    cam.aspect = W / H; const z = H / 2 / Math.tan(15 * Math.PI / 180); cam.position.set(W / 2, -H / 2, z); cam.updateProjectionMatrix();
  }
  return { gl, scene, cam, size, render: () => gl.render(scene, cam) };
}
function sheetMesh(nx, ny) {
  const geo = new T.PlaneGeometry(1, 1, nx, ny);
  const uniforms = { front: { value: null }, back: { value: null } };
  const mesh = new T.Mesh(geo, new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, side: T.DoubleSide, transparent: true }));
  const sgeo = geo.clone();
  const veil = new T.ShaderMaterial({ vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: SHADE, side: T.DoubleSide, transparent: true, depthWrite: false, depthTest: false });
  const shades = Array.from({ length: 14 }, (_, k) => { const m = new T.Mesh(sgeo, veil); m.position.set((k - 6) * 2.2, (k - 6) * -1.6, 0); m.renderOrder = -1; m.frustumCulled = false; return m; });
  mesh.frustumCulled = false;
  return { mesh, shades, uniforms, pos: geo.attributes.position, spos: sgeo.attributes.position,
    commit() { // ombre portée : plus le tissu monte, plus elle s’éloigne
      const p = this.pos, s = this.spos; for (let i = 0; i < p.count; i++) { const z = Math.max(0, p.getZ(i)); s.setXYZ(i, p.getX(i) + z * .16, p.getY(i) - z * .24, 0); }
      p.needsUpdate = s.needsUpdate = true; geo.computeVertexNormals(); } };
}

export function createFlip(canvas) {
  const S = stage(canvas), nx = 72, ny = 10, M = sheetMesh(nx, ny);
  S.scene.add(...M.shades, M.mesh);
  let box = { x: 0, y: 0, w: 1, h: 1 };
  const ease = t => t * t * (3 - 2 * t);
  return {
    // box : place de la fiche dans le canvas ; front et back : ses deux faces, peintes en canvas
    load(front, back, b) {
      S.size(); box = b;
      for (const [k, c] of [['front', front], ['back', back]]) { M.uniforms[k].value && M.uniforms[k].value.dispose(); M.uniforms[k].value = texOf(c, S.gl); }
    },
    // Le bord tiré part en premier, le reste suit : l’angle varie le long du tissu, sa longueur jamais.
    set(p, dir = 1) {
      const { x, y, w, h } = box, lag = .85, st = w / nx;
      for (let j = 0; j <= ny; j++) {
        const v = j / ny, px = [0], pz = [0]; let X = 0, Z = 0;
        for (let i = 1; i <= nx; i++) {
          const u = (i - .5) / nx, lead = dir > 0 ? 1 - u : u;
          const t = Math.min(1, Math.max(0, p * (1 + lag) - lag * (lead * .82 + (1 - v) * .18)));
          const a = Math.PI * ease(t) * dir; X += Math.cos(a) * st; Z += Math.sin(a) * st; px.push(X); pz.push(Z);
        }
        const mid = (Math.min(...px) + Math.max(...px)) / 2, low = Math.min(...pz);
        for (let i = 0; i <= nx; i++) M.pos.setXYZ(j * (nx + 1) + i, x + w / 2 + px[i] - mid, -(y + v * h), pz[i] - low);
      }
      M.commit(); S.render();
    }
  };
}

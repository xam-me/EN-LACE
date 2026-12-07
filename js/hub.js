/* ==========================================================================
   EcoBusiness AI - Entrada 3D (pozo de pantallas)
   Bajas por la página y la cámara desciende; al fondo eliges una pieza y
   aparece su objeto 3D, que puedes girar 360° con el mouse.

   PARA EDITAR: la lista PIEZAS (textos y enlaces) y COLORES.
   ========================================================================== */
(function () {
  'use strict';
  const T = window.THREE;
  const $ = (s) => document.querySelector(s);

  /* ---------- Las seis piezas del proyecto ---------- */
  const PIEZAS = [
    { id: 'software', tag: 'Software', title: 'Software', sub: 'Predice ventas y simula precios', desc: 'El sistema principal: registra tus ventas, calcula cuánto comprar y simula a qué precio vender.', go: 'Abrir el software ↗', url: 'https://ecobusiness-ai-tzt4.onrender.com', c1: '#0050C5', c2: '#0B2A52' },
    { id: 'triptico', tag: 'Tríptico', title: 'Tríptico', sub: 'El proyecto en tres paneles', desc: 'El resumen del proyecto en formato tríptico, diseñado en Canva.', go: 'Ver el tríptico ↗', url: 'https://canva.link/3jafqvh9ra42j4u', c1: '#E8801A', c2: '#A84F00' },
    { id: 'banner', tag: 'Banner', title: 'Banner', sub: 'La imagen del proyecto', desc: 'El banner con la identidad de EcoBusiness AI, diseñado en Canva.', go: 'Ver el banner ↗', url: 'https://canva.link/slgiz7ugi19zl7l', c1: '#1F6FE0', c2: '#06182f' },
    { id: 'credencial', tag: 'Credencial', title: 'Credencial', sub: 'La identificación del proyecto', desc: 'La credencial del proyecto, diseñada en Canva.', go: 'Ver la credencial ↗', url: 'https://canva.link/ffg27578kf7ai25', c1: '#0B2A52', c2: '#0050C5' },
    { id: 'diapositivas', tag: 'Diapositivas', title: 'Diapositivas', sub: 'La presentación del proyecto', desc: 'La presentación para exponer el proyecto, diseñada en Canva.', go: 'Ver las diapositivas ↗', url: 'https://canva.link/atytydf73e2td1n', c1: '#E8801A', c2: '#0050C5' },
    { id: 'docs', tag: 'Documentación', title: 'Documentación', sub: 'El informe completo', desc: 'El documento con toda la documentación del proyecto (archivo .docx).', go: 'Descargar el documento ↓', url: 'docs/Documentacion-EcoBusiness-AI.docx', download: true, c1: '#0050C5', c2: '#E8801A' },
  ];
  const COLORES = { azul: '#0050C5', claro: '#B4CCE4', marino: '#0B2A52', naranja: '#E8801A', blanco: '#F5F9FF' };

  const fail = () => {
    document.body.classList.add('no3d');
    $('#fallback').innerHTML = PIEZAS.map((d) => `<li><a href="${d.url}" ${d.download ? 'download' : 'target="_blank" rel="noopener"'}>${d.title}<small>${d.sub}</small></a></li>`).join('');
  };
  if (!T) return fail();
  const canvas = $('#c');
  let renderer;
  try { renderer = new T.WebGLRenderer({ canvas, antialias: true }); } catch (e) { return fail(); }
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); fail(); });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- Textos dibujados ---------- */
  function cv(w, h, fn) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    fn(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
    return t;
  }
  const SERIF = 'Georgia, "Times New Roman", serif', SANS = 'system-ui, Arial, sans-serif';
  function fit(g, str, max, size, font) {
    g.font = `${font} ${size}px ${SERIF}`;
    const w = g.measureText(str).width;
    if (w > max) g.font = `${font} ${Math.floor(size * max / w)}px ${SERIF}`;
  }
  function icon(g, id, x, y, s) {
    g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(255,255,255,.92)';
    const R = (a, b, c, d, r) => { g.beginPath(); g.roundRect(a, b, c, d, r || 6); g.fill(); };
    if (id === 'software') { [50, 80, 40, 110, 90].forEach((h, i) => R(i * 34, 120 - h, 24, h)); g.fillStyle = '#E8801A'; R(170, 20, 24, 100); }
    if (id === 'triptico') { [0, 62, 124].forEach((a) => R(a, 10, 56, 110)); g.fillStyle = '#E8801A'; R(70, 24, 40, 8); }
    if (id === 'banner') { R(40, 0, 70, 130); g.fillStyle = '#E8801A'; R(48, 14, 54, 10); R(30, 128, 90, 8); }
    if (id === 'credencial') { R(30, 0, 90, 130, 10); g.fillStyle = '#0B2A52'; g.beginPath(); g.arc(75, 48, 22, 0, TAU); g.fill(); R(48, 86, 54, 8); R(55, 102, 40, 8); }
    if (id === 'diapositivas') { R(0, 10, 150, 96, 8); g.fillStyle = '#0B2A52'; R(14, 24, 70, 10); R(14, 44, 50, 8); g.fillStyle = '#E8801A'; R(100, 56, 36, 38); g.fillStyle = 'rgba(255,255,255,.92)'; R(60, 112, 30, 18); }
    if (id === 'docs') { R(20, 0, 110, 134, 8); g.fillStyle = '#0B2A52'; [20, 40, 60, 80].forEach((v) => R(38, v + 6, 74, 7, 3)); g.fillStyle = '#E8801A'; R(38, 104, 40, 10, 3); }
    g.restore();
  }
  function screenTex(d, n) {
    return cv(800, 450, (g) => {
      const gr = g.createLinearGradient(0, 0, 800, 450);
      gr.addColorStop(0, d.c1); gr.addColorStop(1, d.c2); g.fillStyle = gr; g.fillRect(0, 0, 800, 450);
      g.fillStyle = 'rgba(255,255,255,.14)';
      g.beginPath(); g.arc(680, 90, 210, 0, TAU); g.fill(); g.beginPath(); g.arc(780, 430, 150, 0, TAU); g.fill();
      icon(g, d.id, 520, 140, 1.6);
      g.fillStyle = 'rgba(255,255,255,.92)'; g.font = `700 22px ${SANS}`; g.fillText(`0${n + 1}  ·  ${d.tag.toUpperCase()}`, 48, 64);
      g.fillStyle = '#fff'; fit(g, d.title, 460, 84, 700); g.fillText(d.title, 48, 250);
      g.font = `400 28px ${SANS}`; g.globalAlpha = .9; g.fillText(d.sub, 48, 304); g.globalAlpha = 1;
      g.fillStyle = 'rgba(255,255,255,.7)'; g.font = `700 20px ${SANS}`; g.fillText('EcoBusiness AI', 48, 408);
    });
  }

  /* ---------- Escena: el pozo ---------- */
  const R = 9, RINGS = 8, GAP = 3.4, Y0 = 3.6, SH = 3.0, SLOTS = 8, SLEN = 0.78 * TAU / SLOTS;
  const TOP = Y0 + (RINGS - 1) * GAP + 4.5;
  const scene = new T.Scene();
  scene.background = new T.Color('#06182f');
  scene.fog = new T.Fog('#06182f', 16, 58);
  const camera = new T.PerspectiveCamera(58, 1, 0.1, 120);
  scene.add(new T.HemisphereLight('#ffffff', '#4a6ea8', 2.2));
  const sun = new T.DirectionalLight('#ffffff', 2); sun.position.set(-4, 8, 6); scene.add(sun);
  const warm = new T.DirectionalLight('#ffb36b', 1.2); warm.position.set(5, 3, -6); scene.add(warm);

  const wall = new T.Mesh(new T.CylinderGeometry(R + 0.6, R + 0.6, TOP + 6, 48, 1, true), new T.MeshBasicMaterial({ color: '#0a2342', side: T.BackSide }));
  wall.position.y = (TOP + 6) / 2 - 3; scene.add(wall);

  const floorTex = cv(512, 512, (g) => {
    const r = g.createRadialGradient(256, 256, 10, 256, 256, 256);
    r.addColorStop(0, '#5aa5ff'); r.addColorStop(.35, '#1F6FE0'); r.addColorStop(.75, '#0B2A52'); r.addColorStop(1, '#06182f');
    g.fillStyle = r; g.fillRect(0, 0, 512, 512);
  });
  const floor = new T.Mesh(new T.CircleGeometry(R + 0.6, 64), new T.MeshBasicMaterial({ map: floorTex }));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const ring = new T.Mesh(new T.RingGeometry(2.6, 2.7, 64), new T.MeshBasicMaterial({ color: COLORES.naranja, side: T.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02; scene.add(ring);
  new T.TextureLoader().load('img/logo.png', (t) => {
    t.colorSpace = T.SRGBColorSpace;
    const m = new T.Mesh(new T.CircleGeometry(2.4, 48), new T.MeshBasicMaterial({ map: t }));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.03; scene.add(m);
  });
  { // chispas flotando
    const n = 240, p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const a = Math.random() * TAU, r = 4 + Math.random() * (R - 5); p[i * 3] = Math.sin(a) * r; p[i * 3 + 1] = Math.random() * TOP; p[i * 3 + 2] = Math.cos(a) * r; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3));
    scene.add(new T.Points(g, new T.PointsMaterial({ color: '#cfe0ff', size: 0.05, transparent: true, opacity: 0.8, depthWrite: false, map: cv(32, 32, (c) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(16, 16, 14, 0, TAU); c.fill(); }), alphaTest: 0.2 })));
  }

  const texs = PIEZAS.map(screenTex);
  const meshes = [];
  const slotAz = (i, j) => j * TAU / SLOTS + (i % 2) * TAU / SLOTS / 2;
  for (let i = 0; i < RINGS; i++) for (let j = 0; j < SLOTS; j++) {
    const d = i === 0 ? j % 6 : (j + i * 2) % 6, a = slotAz(i, j);
    const t = texs[d].clone(); t.needsUpdate = true; t.wrapS = T.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1;
    const mesh = new T.Mesh(new T.CylinderGeometry(R, R, SH, 20, 1, true, a - SLEN / 2, SLEN), new T.MeshBasicMaterial({ map: t, side: T.BackSide }));
    mesh.position.y = Y0 + i * GAP; mesh.userData = { d, i, j, a };
    const frame = new T.Mesh(new T.CylinderGeometry(R + 0.05, R + 0.05, SH + 0.14, 20, 1, true, a - SLEN / 2 - 0.012, SLEN + 0.024), new T.MeshBasicMaterial({ color: COLORES.claro, side: T.BackSide }));
    frame.position.y = mesh.position.y;
    scene.add(frame, mesh); meshes.push(mesh);
  }

  /* ---------- Objetos 3D de cada pieza ---------- */
  const M = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.42, metalness: 0.15 }, o));
  const rounded = (w, h, r) => {
    const s = new T.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2);
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
  };
  const ext = (shape, depth, bev) => { const b = bev === undefined ? 0.03 : bev; const g = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: 3, curveSegments: 8 }); g.translate(0, 0, -depth / 2); return g; };
  const mesh = (geo, mat, x, y, z) => { const m = new T.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); return m; };
  const box = (w, h, d, mat, x, y, z) => mesh(new T.BoxGeometry(w, h, d), mat, x, y, z);
  function rod(a, b, r, mat) {
    const d = new T.Vector3().subVectors(b, a), m = mesh(new T.CylinderGeometry(r, r, d.length(), 10), mat);
    m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m;
  }
  const face = (tex) => new T.MeshStandardMaterial({ map: tex, roughness: 0.55 });
  const slab = (w, h, d, tex, body, back) => box(w, h, d, [body, body, body, body, face(tex), back ? face(back) : body]);
  const paper = (title, sub, bg, fg) => cv(360, 640, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg;
    g.fillRect(0, 0, w, 14); g.fillStyle = COLORES.naranja; g.fillRect(28, 56, 70, 8); g.fillStyle = fg;
    fit(g, title, w - 56, 52, 700); g.fillText(title, 28, 130);
    g.font = `400 22px ${SANS}`; g.globalAlpha = .75; g.fillText(sub, 28, 170); g.globalAlpha = 1;
    for (let i = 0; i < 4; i++) { g.globalAlpha = .18 + i * .1; g.fillRect(28 + i * 74, 560 - 60 - i * 38, 56, 60 + i * 38); } g.globalAlpha = 1;
    g.fillStyle = fg; g.font = `700 18px ${SANS}`; g.fillText('EcoBusiness AI', 28, 610);
  });

  const BUILD = {
    software() {
      const g = new T.Group(), blue = M(COLORES.azul, { roughness: 0.35 }), navy = M(COLORES.marino);
      const s = mesh(ext(rounded(4.1, 1.5, 0.22), 0.16), M(COLORES.claro)); s.rotation.x = -Math.PI / 2; s.position.y = -0.08; g.add(s);
      const hs = [0.7, 0.92, 0.62, 1.02, 0.86, 1.12, 0.82], pts = [];
      hs.forEach((h, i) => { const x = -1.55 + i * 0.46; g.add(mesh(ext(rounded(0.34, h, 0.07), 0.34), blue, x, h / 2, 0)); pts.push(new T.Vector3(x, h + 0.2, 0)); });
      pts.forEach((p, i) => { g.add(mesh(new T.SphereGeometry(0.065, 16, 12), navy, p.x, p.y, p.z)); if (i) g.add(rod(pts[i - 1], p, 0.028, navy)); });
      const glass = M(COLORES.naranja, { transparent: true, opacity: 0.78, roughness: 0.15 });
      g.add(mesh(ext(rounded(0.34, 1.05, 0.07), 0.34), glass, 1.62, 0.525, 0));
      for (let i = 0; i < 4; i++) g.add(rod(pts[6].clone().lerp(new T.Vector3(1.62, 1.28, 0), i / 4 + 0.03), pts[6].clone().lerp(new T.Vector3(1.62, 1.28, 0), i / 4 + 0.15), 0.03, glass));
      const tag = box(0.78, 0.36, 0.06, [M(COLORES.naranja), M(COLORES.naranja), M(COLORES.naranja), M(COLORES.naranja), face(cv(256, 128, (c) => { c.fillStyle = COLORES.naranja; c.fillRect(0, 0, 256, 128); c.fillStyle = '#fff'; c.font = `800 62px ${SANS}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Bs 10', 128, 68); })), M(COLORES.naranja)], -1.5, 1.55, 0.1);
      tag.rotation.z = 0.12; g.add(tag); return g;
    },
    triptico() {
      const g = new T.Group(), body = M(COLORES.claro);
      const tex = [paper('¿Qué es?', 'El problema y la idea', COLORES.blanco, COLORES.marino), paper('EcoBusiness AI', 'Ventas y precios', COLORES.azul, '#fff'), paper('Cómo funciona', 'Tres pasos simples', COLORES.blanco, COLORES.marino)];
      g.add(slab(1.0, 1.7, 0.03, tex[1], body, tex[1]));
      [-1, 1].forEach((s, i) => { const hinge = new T.Group(); hinge.position.set(s * 0.5, 0, 0); hinge.rotation.y = -s * 0.5; hinge.add(slab(1.0, 1.7, 0.03, tex[i === 0 ? 0 : 2], body, tex[1]).translateX(s * 0.5)); g.add(hinge); });
      return g;
    },
    banner() {
      const g = new T.Group(), dark = M(COLORES.marino, { metalness: 0.6, roughness: 0.3 });
      const tex = cv(400, 880, (c, w, h) => {
        const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0050C5'); gr.addColorStop(1, '#0B2A52'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
        c.fillStyle = COLORES.naranja; c.fillRect(0, 0, w, 18); c.fillRect(40, 200, 90, 10);
        c.fillStyle = '#fff'; c.font = `400 78px ${SERIF}`; c.fillText('Eco', 40, 300); c.fillText('Business', 40, 380); c.fillStyle = '#4a93ff'; c.font = `italic 400 86px ${SERIF}`; c.fillText('AI', 40, 470);
        c.fillStyle = '#cfe0ff'; c.font = `400 26px ${SANS}`; c.fillText('Cuánto comprar.', 40, 560); c.fillText('A qué precio vender.', 40, 600);
        icon(c, 'software', 70, 650, 1.1);
      });
      g.add(slab(1.1, 2.4, 0.03, tex, dark, tex).translateY(0.1));
      g.add(box(1.3, 0.16, 0.34, dark, 0, -1.18, 0.08)); g.add(mesh(new T.CylinderGeometry(0.035, 0.035, 2.6, 10), dark, 0, 0.1, -0.08));
      g.add(mesh(new T.CylinderGeometry(0.04, 0.04, 1.2, 10), dark, 0, 1.33, 0).rotateZ(Math.PI / 2)); return g;
    },
    credencial() {
      const g = new T.Group(), shape = rounded(0.86, 1.34, 0.08), hole = new T.Path(); hole.absarc(0, 0.56, 0.05, 0, TAU, true); shape.holes.push(hole);
      g.add(mesh(ext(shape, 0.03, 0.01), M('#ffffff', { roughness: 0.3 })));
      const tex = cv(430, 670, (c, w, h) => {
        c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = COLORES.azul; c.fillRect(0, 0, w, 210); c.fillStyle = COLORES.naranja; c.fillRect(0, 210, w, 12);
        c.fillStyle = '#fff'; c.font = `800 38px ${SANS}`; c.textAlign = 'center'; c.fillText('EcoBusiness AI', w / 2, 150);
        c.fillStyle = COLORES.claro; c.beginPath(); c.arc(w / 2, 340, 85, 0, TAU); c.fill(); c.fillStyle = COLORES.marino; c.beginPath(); c.arc(w / 2, 320, 30, 0, TAU); c.fill(); c.beginPath(); c.arc(w / 2, 410, 52, Math.PI, 0); c.fill();
        c.fillRect(110, 480, 210, 14); c.fillStyle = COLORES.claro; c.fillRect(140, 515, 150, 10);
        c.fillStyle = COLORES.naranja; c.font = `800 26px ${SANS}`; c.fillText('CREDENCIAL', w / 2, 610);
      });
      [1, -1].forEach((s) => { const p = mesh(new T.PlaneGeometry(0.86, 1.34), new T.MeshStandardMaterial({ map: tex, roughness: 0.4, side: T.FrontSide }), 0, 0, s * 0.0475); if (s < 0) p.rotation.y = Math.PI; g.add(p); });
      const strap = M(COLORES.naranja); g.add(rod(new T.Vector3(-0.38, 1.7, 0), new T.Vector3(0, 0.62, 0), 0.03, strap), rod(new T.Vector3(0.38, 1.7, 0), new T.Vector3(0, 0.62, 0), 0.03, strap));
      g.add(mesh(new T.TorusGeometry(0.07, 0.018, 10, 20), M('#cfd8e6', { metalness: 0.9, roughness: 0.2 }), 0, 0.6, 0)); return g;
    },
    diapositivas() {
      const g = new T.Group(), dark = M(COLORES.marino, { metalness: 0.5, roughness: 0.35 });
      const slide = (title, bg, fg, ic) => cv(800, 450, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = COLORES.naranja; c.fillRect(48, 70, 110, 10); c.fillStyle = fg; fit(c, title, 440, 70, 700); c.fillText(title, 48, 190); c.font = `400 26px ${SANS}`; c.fillText('EcoBusiness AI', 48, 240); c.globalAlpha = .9; icon(c, ic, 520, 130, 1.5); c.globalAlpha = 1; });
      const main = slide('Predice y decide', COLORES.blanco, COLORES.marino, 'software');
      g.add(slab(2.4, 1.35, 0.05, main, dark, null).translateY(0.35));
      g.add(mesh(new T.CylinderGeometry(0.07, 0.09, 0.6, 12), dark, 0, -0.55, -0.03)); g.add(box(0.9, 0.06, 0.5, dark, 0, -0.86, 0));
      [[-1.85, 0.25, -0.5, 0.35, 'Problema', COLORES.azul, '#fff', 'triptico'], [1.85, 0.25, -0.5, -0.35, 'Resultados', COLORES.naranja, '#fff', 'docs']].forEach(([x, y, z, r, t, bg, fg, ic]) => {
        const s = slab(1.5, 0.84, 0.04, slide(t, bg, fg, ic), dark, null); s.position.set(x, y, z); s.rotation.y = r; g.add(s);
      }); return g;
    },
    docs() {
      const g = new T.Group(), blue = M(COLORES.azul, { roughness: 0.5 }), pages = M('#f5f1e6', { roughness: 0.9 });
      const tex = cv(520, 700, (c, w, h) => {
        c.fillStyle = COLORES.azul; c.fillRect(0, 0, w, h); c.fillStyle = COLORES.naranja; c.fillRect(0, 430, w, 14);
        c.fillStyle = '#fff'; c.font = `400 64px ${SERIF}`; c.fillText('Documen-', 44, 200); c.fillText('tación', 44, 270);
        c.fillStyle = '#4a93ff'; c.font = `italic 400 36px ${SERIF}`; c.fillText('EcoBusiness AI', 44, 340);
        c.fillStyle = '#cfe0ff'; c.font = `400 22px ${SANS}`; c.fillText('Informe del proyecto', 44, 400); icon(c, 'software', 280, 470, 0.9);
      });
      g.add(slab(1.3, 1.75, 0.05, tex, blue, null).translateZ(0.17)); g.add(box(1.3, 1.75, 0.05, blue, 0, 0, -0.17)); g.add(box(0.07, 1.75, 0.4, M(COLORES.marino), -0.62, 0, 0));
      g.add(box(1.18, 1.65, 0.28, pages, 0.04, 0, 0)); return g;
    },
  };
  const objs = {};
  function getObj(i) {
    if (objs[i]) return objs[i];
    const holder = new T.Group(), spin = new T.Group(), g = BUILD[PIEZAS[i].id]();
    const b = new T.Box3().setFromObject(g), c = b.getCenter(new T.Vector3()), r = b.getBoundingSphere(new T.Sphere()).radius;
    g.position.sub(c); const w = new T.Group(); w.add(g); w.scale.setScalar(1.25 / r); spin.add(w); holder.add(spin); holder.visible = false; scene.add(holder);
    return (objs[i] = { holder, spin });
  }

  /* ---------- Interfaz ---------- */
  const el = { copy: $('#copy'), k: $('#k'), h: $('#h'), p: $('#p'), now: $('#now'), nowT: $('#now-t'), hint: $('#hint'), rail: $('#rail'), detail: $('#detail'), tools: $('#tools') };
  const BEATS = [
    { to: 0.17, k: 'EcoBusiness AI', h: 'Todo el proyecto,<br><span>en un solo lugar.</span>', p: 'Seis piezas colgadas en las paredes de un pozo. Baja para descender.' },
    { to: 0.42, k: '01', h: 'Cada pantalla<br><span>es una pieza.</span>', p: 'Software, tríptico, banner, credencial, diapositivas y documentación.' },
    { to: 0.68, k: '02', h: 'Baja, y el pozo<br><span>gira contigo.</span>', p: 'Cuanto más baja la cámara, más se acerca el muro.' },
    { to: 9, k: '03', h: 'Elige una<br><span>del muro.</span>', p: 'Toca una pantalla o usa el índice. Al fondo se abre la pieza.' },
  ];
  PIEZAS.forEach((d, i) => { const li = document.createElement('li'); li.innerHTML = `<button type="button">${d.title}</button>`; li.firstChild.addEventListener('click', () => select(i)); el.rail.appendChild(li); });
  const railBtns = [...el.rail.querySelectorAll('button')];
  $('#i-list').innerHTML = PIEZAS.map((d, i) => `<li><button type="button" data-i="${i}">${d.title}</button></li>`).join('');

  let sel = 0, beat = -1, active = false, wasActive = false, objT = 0, zoom = 1, drag = { x: 0, y: 0 }, mobile = false;
  let audio = null, soundOn = false, time = 0;
  function tone(f, d, v) {
    if (!soundOn || !audio) return;
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d);
  }
  $('#b-sound').addEventListener('click', (e) => {
    soundOn = !soundOn;
    if (soundOn) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) { audio = audio || new AC(); audio.resume(); } tone(660, 0.15, 0.07); }
    e.currentTarget.setAttribute('aria-pressed', String(soundOn));
  });
  const maxScroll = () => document.documentElement.scrollHeight - innerHeight;
  function select(i) {
    sel = (i + PIEZAS.length) % PIEZAS.length; objT = 0; drag = { x: 0, y: 0 }; zoom = 1; tone(520 + sel * 60, 0.2, 0.06);
    const d = PIEZAS[sel];
    $('#d-k').textContent = `0${sel + 1} / 0${PIEZAS.length}`; $('#d-t').textContent = d.title; $('#d-p').textContent = d.desc;
    const a = $('#d-go'); a.textContent = d.go; a.href = d.url;
    if (d.download) { a.setAttribute('download', ''); a.removeAttribute('target'); } else { a.removeAttribute('download'); a.target = '_blank'; }
    railBtns.forEach((b, n) => b.setAttribute('aria-current', String(n === sel)));
    if (scrollY < maxScroll() - 40) scrollTo({ top: maxScroll(), behavior: reduced ? 'auto' : 'smooth' });
  }
  select.bind(null);
  const index = $('#index');
  const openIndex = (v) => { index.hidden = !v; if (v) index.querySelector('button[data-i]').focus(); };
  $('#b-index').addEventListener('click', () => openIndex(true));
  $('#i-close').addEventListener('click', () => openIndex(false));
  $('#i-list').addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (b) { openIndex(false); select(+b.dataset.i); } });
  $('#d-up').addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));
  $('#z-in').addEventListener('click', () => { zoom = clamp(zoom * 1.2, 0.5, 2.4); });
  $('#z-out').addEventListener('click', () => { zoom = clamp(zoom / 1.2, 0.5, 2.4); });
  $('#z-home').addEventListener('click', () => { drag = { x: 0, y: 0 }; zoom = 1; });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') openIndex(false);
    if (!active || !index.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 'arrowright') select(sel + 1); else if (k === 'arrowleft') select(sel - 1);
    else if (k === 'arrowup' || k === 'w') { zoom = clamp(zoom * 1.12, 0.5, 2.4); e.preventDefault(); }
    else if (k === 'arrowdown' || k === 's') { zoom = clamp(zoom / 1.12, 0.5, 2.4); e.preventDefault(); }
  });

  /* ---------- Mouse: hover, clic y giro del objeto ---------- */
  const ray = new T.Raycaster(), ptr = new T.Vector2(2, 2);
  let hover = null, press = null, overObj = false;
  const setPtr = (e) => { const r = canvas.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); };
  const hitObj = () => { const o = objs[sel]; if (!o || !o.holder.visible) return false; ray.setFromCamera(ptr, camera); return ray.intersectObject(o.holder, true).length > 0; };
  canvas.addEventListener('pointermove', (e) => {
    setPtr(e);
    if (press && press.obj) { drag.x += (e.clientX - press.x) * 0.01; drag.y = clamp(drag.y + (e.clientY - press.y) * 0.008, -1.3, 1.3); press.x = e.clientX; press.y = e.clientY; press.moved = true; }
    else if (press) { if (Math.hypot(e.clientX - press.sx, e.clientY - press.sy) > 6) press.moved = true; }
  });
  canvas.addEventListener('pointerdown', (e) => {
    setPtr(e); press = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false, obj: active && hitObj() };
    if (press.obj) { try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* sin captura */ } canvas.style.cursor = 'grabbing'; }
  });
  addEventListener('pointerup', () => {
    if (press && !press.moved && !press.obj && hover) select(hover.userData.d);
    press = null; canvas.style.cursor = '';
  });
  canvas.addEventListener('pointerleave', () => { ptr.set(2, 2); });
  canvas.addEventListener('wheel', (e) => {
    if (!active || !overObj) return;
    zoom = clamp(zoom * Math.exp(-e.deltaY * 0.0012), 0.5, 2.4); e.preventDefault();
  }, { passive: false });

  /* ---------- Dibujar ---------- */
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    mobile = w < 821; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.fov = mobile ? 66 : 58; camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize);
  const cur = { az: 0, y: TOP + 3, pitch: -1.4 }, dir = new T.Vector3(), right = new T.Vector3(), up = new T.Vector3(), tmp = new T.Vector3(), wp = new T.Vector3();
  let last = performance.now(), sound1 = -1;

  function frame(ms) {
    const dt = Math.min(0.05, (ms - last) / 1000); last = ms; time += dt;
    const p = clamp(scrollY / Math.max(1, maxScroll()));
    active = p > 0.9;
    const t = clamp(p / 0.88);
    const k = reduced ? 1 : 1 - Math.pow(0.0008, dt);
    // objetivo de la cámara
    const azDesc = 0.4 + smooth(t) * TAU * 2.2;
    const selAz = sel * TAU / SLOTS;
    const blend = smooth((p - 0.8) / 0.1);
    let azT = azDesc; const diff = ((selAz - azDesc) % TAU + TAU * 1.5) % TAU - Math.PI;
    azT = azDesc + diff * blend;
    const yT = lerp(TOP + 3, 1.7, smooth(t));
    const pitchT = (p < 0.3 ? lerp(-1.4, -0.14, smooth(p / 0.3)) : lerp(-0.14, 0.2, smooth((p - 0.3) / 0.55)));
    cur.az += (azT - cur.az) * k; cur.y += (yT - cur.y) * k; cur.pitch += (pitchT - cur.pitch) * k;
    dir.set(Math.sin(cur.az) * Math.cos(cur.pitch), Math.sin(cur.pitch), Math.cos(cur.az) * Math.cos(cur.pitch));
    camera.position.set(0, cur.y, 0); camera.lookAt(tmp.copy(camera.position).add(dir)); camera.updateMatrixWorld();
    right.set(-Math.cos(cur.az), 0, Math.sin(cur.az)); up.crossVectors(right, dir).normalize();

    // textos
    const b = BEATS.findIndex((x) => p < x.to);
    if (b !== beat) { beat = b; el.copy.classList.add('out'); setTimeout(() => { const x = BEATS[beat]; el.k.textContent = x.k; el.h.innerHTML = x.h; el.p.textContent = x.p; el.copy.classList.remove('out'); }, beat < 0 ? 0 : 220); }
    el.copy.style.visibility = active ? 'hidden' : 'visible';
    el.now.style.opacity = el.hint.style.opacity = active ? 0 : 1;
    el.rail.classList.toggle('on', active); el.detail.hidden = el.tools.hidden = !active; canvas.classList.toggle('drag', active);
    if (active && !wasActive) { objT = 0; select(sel); }
    wasActive = active;

    // pantallas: brillo al pasar el mouse y al elegir
    ray.setFromCamera(ptr, camera);
    const hit = ptr.x > 1 ? null : ray.intersectObjects(meshes, false)[0];
    overObj = active && hitObj();
    hover = hit && !overObj ? hit.object : null;
    canvas.style.cursor = press && press.obj ? 'grabbing' : overObj ? 'grab' : hover ? 'pointer' : '';
    meshes.forEach((m) => {
      const isSel = active && m.userData.i === 0 && m.userData.j === sel, base = active ? (isSel ? 1.1 : 0.4) : 0.8;
      m.material.color.setScalar(lerp(m.material.color.r, m === hover ? 1.35 : base, 0.2));
    });
    // etiqueta "mostrando": la pantalla más cercana a donde mira la cámara
    if (!active) {
      const ly = cur.y + Math.tan(cur.pitch) * R; let best = null, bd = 1e9;
      meshes.forEach((m) => { const dd = Math.abs(m.position.y - ly) * 0.6 + Math.abs(Math.atan2(Math.sin(m.userData.a - cur.az), Math.cos(m.userData.a - cur.az))); if (dd < bd) { bd = dd; best = m; } });
      if (best) { const n = PIEZAS[best.userData.d].title; if (el.nowT.textContent !== n) el.nowT.textContent = n; }
    }

    // objeto 3D de la pieza elegida
    Object.keys(objs).forEach((n) => { objs[n].holder.visible = active && +n === sel; });
    if (active) {
      const o = getObj(sel); o.holder.visible = true;
      objT = clamp(objT + dt / (reduced ? 0.01 : 0.9));
      const e = 1 - Math.pow(1 - objT, 3);
      const base = camera.position.clone().addScaledVector(dir, mobile ? 4.4 : 4.2).addScaledVector(right, mobile ? 0 : 1.25).addScaledVector(up, mobile ? 1.15 : 0.15);
      const sa = sel * TAU / SLOTS; wp.set(Math.sin(sa) * (R - 0.4), Y0, Math.cos(sa) * (R - 0.4));
      o.holder.position.lerpVectors(wp, base, e);
      o.holder.scale.setScalar(Math.max(0.01, lerp(0.15, 1, e) * zoom * (mobile ? 0.85 : 1.25)));
      o.holder.quaternion.copy(camera.quaternion);
      o.spin.rotation.set(drag.y + 0.12, drag.x + (reduced ? 0 : Math.sin(time * 0.7) * 0.32) - 0.3, 0);
    }
    renderer.render(scene, camera);
  }
  function boot() { resize(); renderer.setAnimationLoop(frame); }
  document.addEventListener('visibilitychange', () => renderer.setAnimationLoop(document.hidden ? null : frame));
  window.__hub = { select };
  if (document.readyState === 'complete') boot(); else addEventListener('load', boot);
})();

/**
 * CodeMine — Crystal 3D Viewer
 * Procedural crystallographic geometries and physical rendering via Three.js
 * Soporta las 253 especies canónicas universitarias
 */

const CRYSTAL_COLORS = {
  // Tectosilicatos
  cuarzo: 0xb0d8f5, tridimita: 0xe2e8f0, cristobalita: 0xf1f5f9, calcedonia: 0x93c5fd, opalo: 0xe0f2fe,
  ortosa: 0xf5c9aa, microclina: 0x7cc5a2, sanidina: 0xd9e5eb, adularia: 0xf8fafc,
  albita: 0xf0f4f8, oligoclasa: 0xe2e8f0, andesina: 0xcfd8dc, labradorita: 0x38bdf8,
  bytownita: 0x94a3b8, anortita: 0xe2e8f0, nefelina: 0xc8d6af, leucita: 0xf1f5f9,
  sodalita: 0x1d4ed8, lazurita: 0x1e40af, cancrinita: 0xfef08a, analcima: 0xf8fafc,
  natrolita: 0xf1f5f9, estilbita: 0xfef3c7, heulandita: 0xfef9c3, chabazita: 0xf8fafc,
  clinoptilolita: 0xf1f5f9, mordenita: 0xf8fafc, escolecita: 0xf1f5f9, laumontita: 0xf8fafc,
  petalita: 0xf1f5f9, pollucita: 0xf8fafc, harmotoma: 0xfef9c3,

  // Filosilicatos
  moscovita: 0xe6dfc5, biotita: 0x3d2b1a, flogopita: 0x92400e, lepidolita: 0xd8b4fe,
  annita: 0x1c1917, margarita: 0xf1f5f9, clorita: 0x2e6b3e, antigorita: 0x166534,
  crisotilo: 0x86efac, lizardita: 0x22c55e, talco: 0xd8ece1, pirofilita: 0xe2e8f0,
  caolinita: 0xeeeeee, esmectita: 0xfef08a, illita: 0xd1d5db, glauconita: 0x15803d,
  nontronita: 0xca8a04, vermiculita: 0xa8a29e, sepiolita: 0xf8fafc, paligorskita: 0xf1f5f9,
  saponita: 0xe2e8f0, fenaquita: 0xf8fafc, prehnita: 0x86efac, crisocola: 0x06b6d4,

  // Inosilicatos
  enstatita: 0x78350f, hiperstena: 0x854d0e, diopsido: 0x599658, hedenbergita: 0x14532d,
  augita: 0x2c3328, pigeonita: 0x3f3f46, aegirina: 0x1e3a1e, jadeita: 0x4ade80,
  onfacita: 0x15803d, espodumena: 0xfbcfe8, rodonita: 0xf472b6, piroxmangita: 0xfb7185,
  wollastonita: 0xf8fafc, babingtonita: 0x1c1917, tremolita: 0xe2e8f0, actinolita: 0x3b7548,
  hornblenda: 0x1f2b20, glaucofana: 0x475569, riebeckita: 0x1e293b, antofilita: 0x713f12,
  cummingtonita: 0x52525b, grunerita: 0x3f3f46, holmquistita: 0x6366f1, richterita: 0xa16207,
  pargasita: 0x15803d, edenita: 0x86efac,

  // Nesosilicatos
  olivino: 0x65a30d, almandino: 0x881337, piropo: 0x991b1b, grosularia: 0x84cc16,
  andradita: 0xa16207, espesartina: 0xea580c, uvarovita: 0x15803d, circon: 0x9a3412,
  andalucita: 0xa8a29e, silimanita: 0xc2c7cb, cianita: 0x38bdf8, estaurolita: 0x78350f,
  cloritoide: 0x1e3a1e, topacio: 0xfef08a, titanita: 0xa16207, dumortierita: 0x1d4ed8,
  datolita: 0xa7f3d0, mullita: 0xf1f5f9, kornerupina: 0x65a30d, uranofana: 0xfacc15,
  condrodita: 0xd97706, humita: 0xb45309,

  // Sorosilicatos y Ciclosilicatos
  epidota: 0x84cc16, clinozoisita: 0xa3e635, zoisita: 0x60a5fa, allanita: 0x451a03,
  pumpellyita: 0x059669, lawsonita: 0x93c5fd, hemimorfita: 0xbae6fd, vesuvianita: 0x4d7c0f,
  turmalina_chorlo: 0x0f172a, turmalina_elbaita: 0xf43f5e, turmalina_dravita: 0x78350f,
  berilo: 0x34d399, cordierita: 0x6366f1, axinita: 0x78350f, benitoita: 0x1d4ed8,
  sugilita: 0x9333ea, eudialita: 0xe11d48,

  // Sulfuros y Sulfosales
  pirita: 0xd97706, marcasita: 0xca8a04, pirrotina: 0x854d0e, calcopirita: 0xeab308,
  covelina: 0x1e3a8a, calcosina: 0x475569, bornita: 0x7c3aed, esfalerita: 0x713f12,
  wurtzita: 0xa16207, galena: 0x64748b, molibdenita: 0x94a3b8, cinabrio: 0xdc2626,
  estibina: 0x94a3b8, arsenopirita: 0xd1d5db, rejalgar: 0xe11d48, oropimente: 0xfacc15,
  bismutina: 0x94a3b8, cobaltita: 0xfbcfe8, tetraedrita: 0x334155, tennantita: 0x475569,
  enargita: 0x334155, proustita: 0xb91c1c, pirargirita: 0x881337, pentlandita: 0xd97706,
  millerita: 0xeab308, niquelina: 0xe11d48, skutterudita: 0xd1d5db, cubanita: 0xca8a04,
  boulangerita: 0x64748b, jamesonita: 0x475569, bournonita: 0x334155, estannita: 0x52525b,
  germanita: 0x881337, polibasita: 0x1e293b, stephanita: 0x0f172a, calaverita: 0xfef08a,
  hessita: 0x64748b,

  // Óxidos e Hidróxidos
  magnetita: 0x18181b, hematita: 0x57534e, ilmenita: 0x27272a, rutilo: 0x7c2d12,
  anatasa: 0x1e3a8a, casiterita: 0x451a03, cromita: 0x1c1917, espinela: 0x991b1b,
  corindon: 0x2563eb, cuprita: 0x991b1b, tenorita: 0x18181b, zincita: 0xea580c,
  franklinita: 0x1c1917, perovskita: 0x27272a, taaffeita: 0xc084fc, pirolusita: 0x0f172a,
  manganita: 0x18181b, uraninita: 0x18181b, crisoberilo: 0xca8a04, columbita: 0x09090b,
  diasporo: 0xfef08a, boehmita: 0xf8fafc, brucita: 0xf1f5f9, goethita: 0x854d0e,
  limonita: 0xb45309, gibbsita: 0xf1f5f9,

  // Carbonatos
  calcita: 0xf5f5ea, dolomita: 0xebe8dc, aragonito: 0xede4d3, siderita: 0x78350f,
  ankerita: 0x854d0e, magnesita: 0xf8fafc, rodocrosita: 0xf43f5e, malaquita: 0x10b981,
  azurita: 0x1d4ed8, smithsonita: 0x38bdf8, cerusita: 0xf1f5f9, witherita: 0xf8fafc,
  estroncianita: 0xf1f5f9, hidrocincita: 0xf8fafc, auricalcita: 0x38bdf8,

  // Sulfatos, Wolframatos y Cromatos
  yeso: 0xf0fdf4, anhidrita: 0xdbeafe, baritina: 0xfef3c7, celestina: 0xbae6fd,
  anglesita: 0xf8fafc, alunita: 0xf1f5f9, jarosita: 0xeab308, calcantita: 0x0284c7,
  brocantita: 0x059669, antlerita: 0x10b981, linarita: 0x1d4ed8, epsomita: 0xf8fafc,
  copiapita: 0xfacc15, scheelita: 0xfef08a, wolframita: 0x18181b, ferberita: 0x09090b,
  hubnerita: 0x7c2d12, wulfenita: 0xf97316, crocoita: 0xe11d48,

  // Haluros
  halita: 0xf8fafc, fluorita: 0x818cf8, silvina: 0xf1f5f9, atacamita: 0x059669,
  carnalita: 0xfef08a, criolita: 0xf8fafc, clorargirita: 0xd1d5db,

  // Fosfatos, Arseniatos y Vanadatos
  apatito: 0x0284c7, monacita: 0xd97706, turquesa: 0x06b6d4, autunita: 0xa3e635,
  torbernita: 0x15803d, piromorfita: 0x65a30d, mimetita: 0xeab308, vanadinita: 0xe11d48,
  wavellita: 0x86efac, vivianita: 0x1e3a8a, escorodita: 0x059669, eritrina: 0xf43f5e,
  annabergita: 0x4ade80, ambligonita: 0xf8fafc, lazulita: 0x1d4ed8, carnotita: 0xfacc15,

  // Elementos Nativos y Aleaciones
  oro: 0xfacc15, electrum: 0xfef08a, plata: 0xe2e8f0, cobre: 0xea580c,
  platino: 0xd1d5db, osmio: 0x94a3b8, iridio: 0xe2e8f0, mercurio: 0xd1d5db,
  azufre: 0xfacc15, diamante: 0xbae6fd, grafito: 0x334155, bismuto: 0xfecdd3
};

class Crystal3DViewer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.crystal = null;
    this.wireframe = null;
    this.group = null;
    this.animId = null;
    this.isDragging = false;
    this.prevMouse = { x: 0, y: 0 };
    this.rotVel = { x: 0.003, y: 0.006 };
    this.mode = 'solid';
  }

  init(mineralId, color) {
    this.dispose();
    if (!this.container) return;

    const W = this.container.clientWidth || 420;
    const H = this.container.clientHeight || 420;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 100);
    this.camera.position.set(0, 0, 3.8);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(W, H);
    this.renderer.setClearColor(0x000000, 0);
    this.container.appendChild(this.renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    this.scene.add(ambient);

    const key = new THREE.DirectionalLight(0xffffff, 1.25);
    key.position.set(3, 4, 3);
    this.scene.add(key);

    const fill = new THREE.DirectionalLight(0x88ccff, 0.45);
    fill.position.set(-3, -2, 2);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight(0xffd700, 0.35);
    rim.position.set(0, -4, -3);
    this.scene.add(rim);

    const geo = this._buildGeometry(mineralId);
    const mat = this._buildMaterial(mineralId, color);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });

    this.crystal = new THREE.Mesh(geo, mat);
    this.wireframe = new THREE.Mesh(geo, wireMat);
    this.wireframe.visible = false;

    this.group = new THREE.Group();
    this.group.add(this.crystal);
    this.group.add(this.wireframe);
    this.scene.add(this.group);

    this._bindControls();
    this._animate();
    this._handleResize();
  }

  _buildGeometry(id) {
    switch (id) {
      // Prismas hexagonales / trigonales
      case 'cuarzo':
        return this._hexPrismPyramid(0.55, 1.3, 0.5);
      case 'berilo': case 'apatito': case 'piromorfita': case 'mimetita': case 'vanadinita': case 'nefelina': case 'cancrinita': case 'sugilita': case 'eudialita':
        return this._hexPrismPyramid(0.5, 1.4, 0.2);
      case 'turmalina_chorlo': case 'turmalina_elbaita': case 'turmalina_dravita':
        return this._trigonalColumn(0.45, 1.6);
      case 'corindon': case 'hematita': case 'ilmenita': case 'cinabrio': case 'chabazita': case 'fenaquita': case 'benitoita':
        return this._hexDipyramid(0.6, 1.4);

      // Romboedros
      case 'calcita': case 'dolomita': case 'siderita': case 'ankerita': case 'magnesita': case 'rodocrosita': case 'smithsonita': case 'brucita':
        return this._rhombohedron(0.9);

      // Cubos y piritoedros
      case 'halita': case 'silvina': case 'galena': case 'skutterudita':
        return new THREE.BoxGeometry(1.2, 1.2, 1.2);
      case 'pirita': case 'cobaltita':
        return this._pyritohedron(0.85);

      // Octaedros y Dodecaedros
      case 'fluorita': case 'magnetita': case 'cromita': case 'espinela': case 'franklinita': case 'diamante': case 'oro': case 'electrum': case 'plata': case 'cobre': case 'platino': case 'iridio': case 'cuprita': case 'perovskita':
        return new THREE.OctahedronGeometry(0.95);
      case 'almandino': case 'piropo': case 'grosularia': case 'andradita': case 'espesartina': case 'uvarovita': case 'sodalita': case 'lazurita': case 'pentlandita': case 'pollucita':
        return new THREE.DodecahedronGeometry(0.95);
      case 'leucita': case 'analcima':
        return this._trapezohedron(0.95);
      case 'tetraedrita': case 'tennantita': case 'germanita':
        return new THREE.TetrahedronGeometry(1.1);

      // Tetragonales
      case 'circon': case 'rutilo': case 'anatasa': case 'casiterita': case 'scheelita': case 'wulfenita': case 'vesuvianita': case 'calcopirita': case 'autunita': case 'torbernita': case 'pirolusita': case 'estannita':
        return this._tetragonalDipyramid(0.65, 1.4);

      // Ortorrómbicos
      case 'olivino': case 'andalucita': case 'topacio': case 'estaurolita': case 'baritina': case 'celestina': case 'anglesita': case 'anhidrita': case 'aragonito': case 'witherita': case 'estroncianita': case 'azufre': case 'estibina': case 'bismutina': case 'marcasita': case 'enstatita': case 'hiperstena': case 'antofilita': case 'holmquistita': case 'silimanita': case 'prehnita': case 'crisoberilo': case 'columbita': case 'diasporo': case 'boehmita': case 'goethita': case 'cerusita': case 'wavellita': case 'escorodita': case 'natrolita': case 'mordenita': case 'atacamita': case 'antlerita': case 'epsomita': case 'dumortierita': case 'enargita': case 'bornita': case 'cubanita': case 'bournonita': case 'stephanita': case 'zoisita': case 'lawsonita': case 'hemimorfita':
        return this._orthoPrism(0.8, 1.3, 0.65);

      // Láminas micáceas / Placas
      case 'moscovita': case 'biotita': case 'flogopita': case 'lepidolita': case 'annita': case 'margarita': case 'clorita': case 'talco': case 'pirofilita': case 'antigorita': case 'crisotilo': case 'lizardita': case 'esmectita': case 'illita': case 'glauconita': case 'nontronita': case 'vermiculita': case 'grafito': case 'molibdenita': case 'covelina': case 'wurtzita': case 'bismuto': case 'osmio':
        return this._plateletGeometry(1.1, 0.08);

      // Hojas aplanadas / Agujas
      case 'cianita': case 'millerita': case 'boulangerita': case 'jamesonita':
        return this._bladeGeometry(0.35, 1.7, 0.18);

      // Esferas / Botroidales / Líquido
      case 'opalo': case 'calcedonia': case 'limonita': case 'crisocola': case 'sepiolita': case 'paligorskita': case 'saponita': case 'hidrocincita': case 'auricalcita': case 'mercurio':
        return this._botryoidalCluster();

      // Monoclínicos y triclínicos generales
      default:
        return this._monoclinicPrism(0.7, 1.25, 0.65, 0.2);
    }
  }

  _buildMaterial(id, baseColor) {
    const isMetallic = [
      'pirita', 'marcasita', 'pirrotina', 'calcopirita', 'covelina', 'calcosina', 'bornita',
      'galena', 'molibdenita', 'estibina', 'arsenopirita', 'bismutina', 'cobaltita', 'tetraedrita',
      'tennantita', 'enargita', 'pentlandita', 'millerita', 'niquelina', 'skutterudita', 'cubanita',
      'boulangerita', 'jamesonita', 'bournonita', 'estannita', 'germanita', 'polibasita', 'stephanita',
      'calaverita', 'hessita', 'magnetita', 'hematita', 'ilmenita', 'pirolusita', 'manganita',
      'columbita', 'ferberita', 'oro', 'electrum', 'plata', 'cobre', 'platino', 'osmio', 'iridio',
      'mercurio', 'grafito', 'bismuto'
    ].includes(id);

    const isTranslucent = [
      'cuarzo', 'tridimita', 'cristobalita', 'opalo', 'calcedonia', 'sanidina', 'adularia',
      'calcita', 'dolomita', 'aragonito', 'yeso', 'halita', 'silvina', 'carnalita', 'criolita',
      'fluorita', 'berilo', 'topacio', 'diamante', 'esmeralda', 'benitoita', 'taaffeita',
      'apofilita', 'datolita'
    ].includes(id);

    if (isMetallic) {
      return new THREE.MeshStandardMaterial({
        color: baseColor,
        metalness: 0.94,
        roughness: 0.20,
        envMapIntensity: 1.6,
      });
    }

    if (isTranslucent) {
      return new THREE.MeshPhysicalMaterial({
        color: baseColor,
        metalness: 0.04,
        roughness: 0.08,
        transmission: 0.68,
        opacity: 0.92,
        transparent: true,
        ior: 1.54,
        reflectivity: 0.8,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
      });
    }

    return new THREE.MeshStandardMaterial({
      color: baseColor,
      metalness: 0.12,
      roughness: 0.35,
      flatShading: true,
    });
  }

  // GEOMETRÍAS PROCEDURALES
  _hexPrismPyramid(radius, height, pyramidHeight) {
    const geo = new THREE.BufferGeometry();
    const verts = [];
    const h2 = height / 2;
    const topCap = h2 + pyramidHeight;
    const botCap = -h2 - pyramidHeight;

    const ring = (y) => {
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius));
      }
      return pts;
    };

    const topRing = ring(h2);
    const botRing = ring(-h2);
    const apexTop = new THREE.Vector3(0, topCap, 0);
    const apexBot = new THREE.Vector3(0, botCap, 0);

    for (let i = 0; i < 6; i++) {
      const next = (i + 1) % 6;
      verts.push(...topRing[i].toArray(), ...botRing[i].toArray(), ...topRing[next].toArray());
      verts.push(...topRing[next].toArray(), ...botRing[i].toArray(), ...botRing[next].toArray());
      verts.push(...apexTop.toArray(), ...topRing[i].toArray(), ...topRing[next].toArray());
      verts.push(...apexBot.toArray(), ...botRing[next].toArray(), ...botRing[i].toArray());
    }

    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.computeVertexNormals();
    return geo;
  }

  _trigonalColumn(radius, height) {
    const geo = new THREE.CylinderGeometry(radius, radius, height, 3, 1);
    geo.computeVertexNormals();
    return geo;
  }

  _hexDipyramid(radius, height) {
    const geo = new THREE.BufferGeometry();
    const verts = [];
    const h2 = height / 2;
    const apexTop = new THREE.Vector3(0, h2, 0);
    const apexBot = new THREE.Vector3(0, -h2, 0);

    const midRing = [];
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      midRing.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }

    for (let i = 0; i < 6; i++) {
      const next = (i + 1) % 6;
      verts.push(...apexTop.toArray(), ...midRing[i].toArray(), ...midRing[next].toArray());
      verts.push(...apexBot.toArray(), ...midRing[next].toArray(), ...midRing[i].toArray());
    }

    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.computeVertexNormals();
    return geo;
  }

  _rhombohedron(size) {
    const geo = new THREE.BoxGeometry(size, size, size);
    const pos = geo.attributes.position;
    const shear = 0.35;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const z = pos.getZ(i);
      pos.setX(i, pos.getX(i) + y * shear);
      pos.setY(i, y + z * shear * 0.5);
    }
    geo.computeVertexNormals();
    return geo;
  }

  _pyritohedron(size) {
    const geo = new THREE.DodecahedronGeometry(size);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      pos.setX(i, pos.getX(i) * 1.08);
      pos.setY(i, pos.getY(i) * 0.95);
    }
    geo.computeVertexNormals();
    return geo;
  }

  _trapezohedron(size) {
    const geo = new THREE.IcosahedronGeometry(size, 0);
    geo.computeVertexNormals();
    return geo;
  }

  _tetragonalDipyramid(radius, height) {
    const geo = new THREE.BufferGeometry();
    const verts = [];
    const h2 = height / 2;
    const apexTop = new THREE.Vector3(0, h2, 0);
    const apexBot = new THREE.Vector3(0, -h2, 0);

    const midRing = [];
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      midRing.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }

    for (let i = 0; i < 4; i++) {
      const next = (i + 1) % 4;
      verts.push(...apexTop.toArray(), ...midRing[i].toArray(), ...midRing[next].toArray());
      verts.push(...apexBot.toArray(), ...midRing[next].toArray(), ...midRing[i].toArray());
    }

    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.computeVertexNormals();
    return geo;
  }

  _orthoPrism(w, h, d) {
    const geo = new THREE.BoxGeometry(w, h, d);
    geo.computeVertexNormals();
    return geo;
  }

  _bladeGeometry(w, h, d) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      if (y > 0) pos.setX(i, pos.getX(i) * 0.5);
    }
    geo.computeVertexNormals();
    return geo;
  }

  _plateletGeometry(radius, thickness) {
    const geo = new THREE.CylinderGeometry(radius, radius, thickness, 6);
    geo.computeVertexNormals();
    return geo;
  }

  _monoclinicPrism(w, h, d, shear = 0.22) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      pos.setZ(i, pos.getZ(i) + y * shear);
    }
    geo.computeVertexNormals();
    return geo;
  }

  _botryoidalCluster() {
    const geo = new THREE.DodecahedronGeometry(0.85, 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3(pos.getX(i), pos.getY(i), pos.getZ(i));
      const len = v.length();
      const n = Math.sin(v.x * 6) * Math.cos(v.y * 6) * 0.12;
      v.setLength(len + n);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }

  setMode(mode) {
    this.mode = mode;
    if (this.crystal) this.crystal.visible = (mode === 'solid');
    if (this.wireframe) this.wireframe.visible = (mode === 'wire');
  }

  _bindControls() {
    const dom = this.renderer.domElement;

    dom.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.prevMouse = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isDragging || !this.group) return;
      const dx = e.clientX - this.prevMouse.x;
      const dy = e.clientY - this.prevMouse.y;
      this.group.rotation.y += dx * 0.008;
      this.group.rotation.x += dy * 0.008;
      this.rotVel = { x: dy * 0.001, y: dx * 0.001 };
      this.prevMouse = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    dom.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.camera.position.z = Math.max(2.0, Math.min(6.5, this.camera.position.z + e.deltaY * 0.003));
    }, { passive: false });

    // Touch support
    dom.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        this.isDragging = true;
        this.prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    });

    window.addEventListener('touchmove', (e) => {
      if (!this.isDragging || !this.group || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - this.prevMouse.x;
      const dy = e.touches[0].clientY - this.prevMouse.y;
      this.group.rotation.y += dx * 0.008;
      this.group.rotation.x += dy * 0.008;
      this.prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    });

    window.addEventListener('touchend', () => {
      this.isDragging = false;
    });
  }

  _animate() {
    this.animId = requestAnimationFrame(() => this._animate());

    if (this.group && !this.isDragging) {
      this.group.rotation.y += this.rotVel.y;
      this.group.rotation.x += this.rotVel.x;
      this.rotVel.x *= 0.98;
      this.rotVel.y = this.rotVel.y * 0.98 + 0.005 * 0.02;
    }

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  _handleResize() {
    const onResize = () => {
      if (!this.container || !this.renderer || !this.camera) return;
      const W = this.container.clientWidth;
      const H = this.container.clientHeight;
      if (W === 0 || H === 0) return;
      this.camera.aspect = W / H;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(W, H);
    };
    window.addEventListener('resize', onResize);
  }

  dispose() {
    if (this.animId) cancelAnimationFrame(this.animId);
    if (this.renderer) {
      this.renderer.dispose();
      if (this.renderer.domElement && this.renderer.domElement.parentNode) {
        this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
      }
    }
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.crystal = null;
    this.wireframe = null;
    this.group = null;
  }
}

window.Crystal3DViewer = Crystal3DViewer;
window.CRYSTAL_COLORS = CRYSTAL_COLORS;

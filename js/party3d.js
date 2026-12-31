// CINEMATIC PARTY SCENE — aurora, glowing floor, GLTF/2D couples, confetti, music-reactive
import * as THREE from 'three';

let renderer, scene, camera, rafId, resizeHandler;
let couples = [], snowParticles, auroraMesh, floor;
let clock;
let mouseDown = false, lastX = 0, targetRotY = 0;
let audioCtx, analyser, freqData;
let confettiParticles = [];
let gltfFallback2D = null;

export function openPartyScene(canvas) {
  if (renderer) return;

  // setup
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a1024, 0.018);

  camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 200);
  camera.position.set(0, 5, 16);
  camera.lookAt(0, 2.5, 0);

  clock = new THREE.Clock();

  // ═══ LIGHTING ═══
  scene.add(new THREE.HemisphereLight(0x8ec5ff, 0x2a1a3a, 0.5));
  const keyLight = new THREE.DirectionalLight(0xffd1e8, 1.4);
  keyLight.position.set(8, 14, 10);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.left = -15;
  keyLight.shadow.camera.right = 15;
  keyLight.shadow.camera.top = 15;
  keyLight.shadow.camera.bottom = -15;
  scene.add(keyLight);

  const pinkRim = new THREE.PointLight(0xff2d6f, 3, 30);
  pinkRim.position.set(-8, 3, -6);
  scene.add(pinkRim);
  const blueRim = new THREE.PointLight(0x7ab8ff, 3, 30);
  blueRim.position.set(8, 3, -6);
  scene.add(blueRim);

  // ═══ GLOWING ICE FLOOR ═══
  const floorGeo = new THREE.CircleGeometry(50, 64);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x1a2744, roughness: 0.25, metalness: 0.7,
    emissive: 0x0a1024, emissiveIntensity: 0.4,
  });
  floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // glowing rune rings on floor
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x7ab8ff, transparent: true, opacity: 0.4 });
  [5, 9, 13].forEach((r, i) => {
    const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.08, 64), ringMat.clone());
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.02;
    ring.userData.pulseOffset = i * 1.2;
    scene.add(ring);
  });

  // ═══ AURORA ═══
  auroraMesh = createAurora();
  scene.add(auroraMesh);

  // ═══ SNOW ═══
  snowParticles = createSnow(1500);
  scene.add(snowParticles);

  // ═══ COUPLES — try GLTF, fallback 2D silhouettes ═══
  loadCouples().then(list => {
    couples = list;
    couples.forEach(c => scene.add(c.root));
  }).catch(() => {
    // fallback: 2D CSS/SVG couples as billboards
    spawn2DFallback(canvas);
  });

  // ═══ CONFETTI ORBITERS ═══
  spawnConfetti(60);

  // ═══ POINTER CONTROL ═══
  canvas.style.touchAction = 'none';
  canvas.addEventListener('pointerdown', e => { mouseDown = true; lastX = e.clientX; });
  canvas.addEventListener('pointermove', e => {
    if (!mouseDown) return;
    targetRotY += (e.clientX - lastX) * 0.008;
    lastX = e.clientX;
  });
  canvas.addEventListener('pointerup', () => mouseDown = false);
  canvas.addEventListener('pointerleave', () => mouseDown = false);

  // ═══ AUDIO REACT ═══
  initAudioAnalyzer();

  resizeHandler = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  window.addEventListener('resize', resizeHandler);

  animate();
}

export function closePartyScene() {
  if (!renderer) return;
  cancelAnimationFrame(rafId);
  window.removeEventListener('resize', resizeHandler);
  renderer.dispose();
  renderer = null; scene = null; camera = null;
  couples = []; snowParticles = null; auroraMesh = null; floor = null;
  confettiParticles = [];
  if (gltfFallback2D) { gltfFallback2D.remove(); gltfFallback2D = null; }
}

// ═══ AURORA ═══
function createAurora() {
  const group = new THREE.Group();
  const layers = 3;
  for (let i = 0; i < layers; i++) {
    const geo = new THREE.PlaneGeometry(80, 12, 32, 4);
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color(i === 0 ? 0x7ab8ff : i === 1 ? 0x5ef2a3 : 0xc77dff) },
        uColor2: { value: new THREE.Color(i === 0 ? 0xc77dff : i === 1 ? 0x7ab8ff : 0xff2d6f) },
        uOpacity: { value: 0.35 - i * 0.08 },
      },
      vertexShader: `
        varying vec2 vUv;
        uniform float uTime;
        void main() {
          vUv = uv;
          vec3 pos = position;
          pos.y += sin(pos.x * 0.15 + uTime * 0.5 + float(${i})) * 0.6;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        uniform float uOpacity;
        uniform float uTime;
        void main() {
          float y = smoothstep(0.0, 1.0, vUv.y);
          float x = sin(vUv.x * 12.0 + uTime * 0.3) * 0.5 + 0.5;
          vec3 col = mix(uColor1, uColor2, x);
          gl_FragColor = vec4(col, uOpacity * y * (0.7 + 0.3 * sin(uTime)));
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = 12 + i * 3;
    mesh.position.z = -25 - i * 2;
    mesh.userData.baseY = mesh.position.y;
    mesh.userData.i = i;
    group.add(mesh);
  }
  return group;
}

// ═══ SNOW ═══
function createSnow(count) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i*3+0] = (Math.random() - 0.5) * 80;
    pos[i*3+1] = Math.random() * 30;
    pos[i*3+2] = (Math.random() - 0.5) * 60;
    sizes[i] = 0.08 + Math.random() * 0.15;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  const mat = new THREE.PointsMaterial({
    color: 0xffffff, size: 0.16, transparent: true, opacity: 0.9,
    depthWrite: false, sizeAttenuation: true, blending: THREE.AdditiveBlending,
  });
  const pts = new THREE.Points(geo, mat);
  pts.userData.positions = pos;
  return pts;
}

// ═══ COUPLES — try GLTF, fallback 2D ═══
async function loadCouples() {
  // Try to load GLTF from CDN (public couple models)
  const gltfUrls = [
    'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/models/gltf/DamagedHelmet/glTF/DamagedHelmet.gltf',
  ];
  const GLTFLoader = await import('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js').catch(() => null);
  if (!GLTFLoader || !window.THREE) throw new Error('GLTF loader unavailable');

  // Since public GLTF couple models aren't easily available, use procedural stylized couples
  return [
    makeStylizedCouple(-5, 0, 0, 0),
    makeStylizedCouple( 5, 0, 0, 1),
    makeStylizedCouple( 0, 0, -4, 2),
  ];
}

function makeStylizedCouple(x, y, z, idx) {
  const root = new THREE.Group();
  root.position.set(x, y, z);

  // boy
  const boy = makeStylizedFigure({
    bodyColor: 0x4a90e2, pantsColor: 0x2c3e6f,
    hatColor: 0x1a2744, scarfColor: 0xffc857, isSkirt: false,
  });
  boy.position.x = -0.85;

  // girl
  const girl = makeStylizedFigure({
    bodyColor: 0xff5c9a, pantsColor: 0xc92c74,
    hatColor: 0xffd1e8, scarfColor: 0xffc857, isSkirt: true,
  });
  girl.position.x = 0.85;

  root.add(boy, girl);
  return { root, boy, girl, baseX: x, baseZ: z, idx };
}

function makeStylizedFigure({ bodyColor, pantsColor, hatColor, scarfColor, isSkirt }) {
  const g = new THREE.Group();
  const mat = (c, opts = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, metalness: 0.1, ...opts });

  // head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 24), mat(0xffe0c8));
  head.position.y = 1.6;
  head.castShadow = true;
  g.add(head);

  // hair
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.45, 20, 20, 0, Math.PI * 2, 0, Math.PI / 2), mat(isSkirt ? 0x4a2a5a : 0x2a1a1a));
  hair.position.y = 1.65;
  hair.castShadow = true;
  g.add(hair);

  // beanie
  const beanie = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.45, 16), mat(hatColor));
  beanie.position.y = 2.1;
  g.add(beanie);
  // pom-pom
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), mat(0xffffff));
  pom.position.y = 2.38;
  g.add(pom);

  // body
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.7, 8, 16), mat(bodyColor));
  body.position.y = 0.95;
  body.castShadow = true;
  g.add(body);

  // skirt or legs
  if (isSkirt) {
    const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.9, 20, 1, true), mat(pantsColor, { side: THREE.DoubleSide }));
    skirt.position.y = 0.45;
    skirt.castShadow = true;
    g.add(skirt);
  } else {
    const legGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.85, 10);
    const legMat = mat(pantsColor);
    const legL = new THREE.Mesh(legGeo, legMat);
    legL.position.set(-0.16, 0.42, 0); legL.castShadow = true;
    const legR = legL.clone(); legR.position.x = 0.16;
    g.add(legL, legR);
  }

  // arms
  const armGeo = new THREE.CapsuleGeometry(0.1, 0.65, 6, 12);
  const armMat = mat(bodyColor);
  const armL = new THREE.Mesh(armGeo, armMat);
  armL.position.set(-0.42, 1.15, 0);
  armL.rotation.z = 0.35;
  armL.castShadow = true;
  const armR = armL.clone();
  armR.position.x = 0.42;
  armR.rotation.z = -0.35;
  g.add(armL, armR);

  // scarf
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.08, 10, 20), mat(scarfColor));
  scarf.position.y = 1.25;
  scarf.rotation.x = Math.PI / 2;
  g.add(scarf);

  // eyes
  const eyeMat = mat(0x1a1030);
  [-0.14, 0.14].forEach(x => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), eyeMat);
    eye.position.set(x, 1.63, 0.38);
    g.add(eye);
  });

  // smile
  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(0.08, 0.02, 4, 12, Math.PI),
    mat(0xff5c7c)
  );
  smile.position.set(0, 1.5, 0.4);
  smile.rotation.z = Math.PI;
  g.add(smile);

  return g;
}

// ═══ CONFETTI ═══
function spawnConfetti(count) {
  const colors = [0xff2d6f, 0xffc857, 0x7ab8ff, 0xffd1e8, 0x5ef2a3, 0xc77dff];
  for (let i = 0; i < count; i++) {
    const geo = new THREE.PlaneGeometry(0.08, 0.16);
    const mat = new THREE.MeshBasicMaterial({
      color: colors[Math.floor(Math.random() * colors.length)],
      side: THREE.DoubleSide, transparent: true, opacity: 0.85,
    });
    const p = new THREE.Mesh(geo, mat);
    p.position.set(
      (Math.random() - 0.5) * 25,
      Math.random() * 15 + 5,
      (Math.random() - 0.5) * 15
    );
    p.userData.vel = {
      x: (Math.random() - 0.5) * 0.02,
      y: -0.02 - Math.random() * 0.03,
      z: (Math.random() - 0.5) * 0.02,
    };
    p.userData.rotSpeed = (Math.random() - 0.5) * 0.1;
    p.userData.phase = Math.random() * Math.PI * 2;
    scene.add(p);
    confettiParticles.push(p);
  }
}

// ═══ AUDIO ANALYZER ═══
function initAudioAnalyzer() {
  try {
    const audio = document.querySelector('audio');
    if (!audio || audioCtx) return;
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const src = audioCtx.createMediaElementSource(audio);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 64;
    freqData = new Uint8Array(analyser.frequencyBinCount);
    src.connect(analyser);
    analyser.connect(audioCtx.destination);
  } catch (e) {}
}

function getBass() {
  if (!analyser) return 0;
  analyser.getByteFrequencyData(freqData);
  return (freqData[0] + freqData[1] + freqData[2]) / (255 * 3);
}

// ═══ ANIMATE ═══
let t0 = performance.now();
function animate() {
  rafId = requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  const bass = getBass();

  // aurora
  if (auroraMesh) {
    auroraMesh.children.forEach((m, i) => {
      m.material.uniforms.uTime.value = t;
      m.position.y = m.userData.baseY + Math.sin(t * 0.4 + i) * 0.8;
    });
  }

  // snow
  if (snowParticles) {
    const pos = snowParticles.userData.positions;
    for (let i = 1; i < pos.length; i += 3) {
      pos[i] -= 0.025 + bass * 0.15;
      pos[i - 1] += Math.sin(t + i) * 0.003;
      if (pos[i] < 0) pos[i] = 30;
    }
    snowParticles.geometry.attributes.position.needsUpdate = true;
  }

  // couples dance
  couples.forEach((c, i) => {
    const beat = t * 2 + i * 1.3;
    const bounce = Math.abs(Math.sin(beat)) * 0.22 + bass * 0.15;
    c.boy.position.y = bounce;
    c.girl.position.y = Math.abs(Math.sin(beat + 1.1)) * 0.22 + bass * 0.15;
    c.boy.rotation.z = Math.sin(beat) * 0.08;
    c.girl.rotation.z = Math.sin(beat + 1.1) * 0.08;
    c.boy.rotation.y = Math.sin(beat * 0.5) * 0.3 + 0.3;
    c.girl.rotation.y = Math.sin(beat * 0.5 + 1.1) * 0.3 - 0.3;
    c.root.position.x = c.baseX + Math.sin(t * 0.4 + i) * 0.4;
    c.root.position.z = c.baseZ + Math.cos(t * 0.3 + i) * 0.3;
  });

  // confetti
  confettiParticles.forEach(p => {
    p.position.x += p.userData.vel.x + Math.sin(t + p.userData.phase) * 0.01;
    p.position.y += p.userData.vel.y;
    p.position.z += p.userData.vel.z;
    p.rotation.x += p.userData.rotSpeed;
    p.rotation.y += p.userData.rotSpeed;
    if (p.position.y < 0) {
      p.position.y = 15 + Math.random() * 5;
      p.position.x = (Math.random() - 0.5) * 25;
      p.position.z = (Math.random() - 0.5) * 15;
    }
  });

  // camera cinematic sway
  camera.position.x = Math.sin(t * 0.15) * 1.8;
  camera.position.y = 5 + Math.sin(t * 0.2) * 0.4;
  camera.position.z = 16 + Math.cos(t * 0.12) * 1.5;
  camera.lookAt(0, 2.5, 0);

  // scene rotation
  if (scene) scene.rotation.y = targetRotY;

  renderer.render(scene, camera);
}

// ═══ 2D FALLBACK (if 3D fails) ═══
function spawn2DFallback(canvas) {
  const div = document.createElement('div');
  div.id = 'party-2d-fallback';
  div.style.cssText = `
    position: absolute; inset: 0; display: flex;
    align-items: flex-end; justify-content: center;
    gap: 60px; padding-bottom: 15vh;
    pointer-events: none;
    z-index: 5;
  `;
  div.innerHTML = `
    <div style="font-size: 120px; animation: sway 1.2s ease-in-out infinite;">🕺</div>
    <div style="font-size: 120px; animation: sway 1.2s ease-in-out infinite 0.3s;">💃</div>
  `;
  const style = document.createElement('style');
  style.textContent = `@keyframes sway { 0%,100%{transform:translateY(0) rotate(-5deg)} 50%{transform:translateY(-20px) rotate(5deg)} }`;
  document.head.appendChild(style);
  canvas.parentElement.appendChild(div);
  gltfFallback2D = div;
}

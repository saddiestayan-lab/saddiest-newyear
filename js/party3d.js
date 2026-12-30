// language: JavaScript (ES module), file: js/party3d.js
// 3D couples dancing on the Snowman song

const THREE = window.THREE || (window.THREE = {});

let renderer, scene, camera, rafId, resizeHandler;
let couples = [];
let clock;

let audioCtx=null, analyser=null, freqData=null;
function initAudioReact(){
  try{
    const a=document.querySelector('audio');
    if(!a||audioCtx)return;
    audioCtx=new (window.AudioContext||window.webkitAudioContext)();
    const src=audioCtx.createMediaElementSource(a);
    analyser=audioCtx.createAnalyser(); analyser.fftSize=64;
    freqData=new Uint8Array(analyser.frequencyBinCount);
    src.connect(analyser); analyser.connect(audioCtx.destination);
  }catch(e){}
}
function getBass(){ if(!analyser)return 0; analyser.getByteFrequencyData(freqData); return freqData[0]/255; }

let mouseDown = false, lastX = 0, lastY = 0, targetRotY = 0;

export function openPartyScene(canvas) {
  initAudioReact();
  if (renderer) return;

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  renderer.shadowMap.enabled = true;

  scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0a1024, 25, 90);

  camera = new THREE.PerspectiveCamera(55, canvas.clientWidth / canvas.clientHeight, 0.1, 200);
  camera.position.set(0, 4, 16);

  clock = new THREE.Clock();

  const hemi = new THREE.HemisphereLight(0xb9d2ff, 0x2a1a3a, 0.9);
  scene.add(hemi);

  const dir = new THREE.DirectionalLight(0xffd1e8, 1.1);
  dir.position.set(6, 12, 8);
  dir.castShadow = true;
  scene.add(dir);

  const rim = new THREE.PointLight(0x7ab8ff, 1.6, 40);
  rim.position.set(-10, 6, -10);
  scene.add(rim);

  const groundGeo = new THREE.CircleGeometry(60, 64);
  const groundMat = new THREE.MeshStandardMaterial({ color: 0xdfe9ff, roughness: 0.95 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  addSnowfall(scene);

  couples = [
    makeCouple(-6, 0, 0),
    makeCouple( 6, 0, 0),
    makeCouple( 0, 0, -4),
  ];
  couples.forEach(c => scene.add(c.root));

  canvas.style.touchAction = 'none';
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointerleave', onPointerUp);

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
  couples = [];
}

function makeCouple(x, y, z) {
  const root = new THREE.Group();
  root.position.set(x, y, z);

  const boy  = makeCharacter({ body: 0x4a90e2, pants: 0x2c3e6f, hat: 0x1a2744, scarf: 0xffc857 });
  const girl = makeCharacter({ body: 0xff5c9a, pants: 0xc92c74, hat: 0xffd1e8, scarf: 0xffc857, skirt: true });

  boy.position.x  = -0.85;
  girl.position.x =  0.85;

  root.add(boy, girl);
  return { root, boy, girl, baseX: x, baseZ: z };
}

function makeCharacter({ body, pants, hat, scarf, skirt = false }) {
  const g = new THREE.Group();

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 20, 20),
    new THREE.MeshStandardMaterial({ color: 0xffe0c8, roughness: 0.7 })
  );
  head.position.y = 1.55;
  head.castShadow = true;
  g.add(head);

  const hatMesh = new THREE.Mesh(
    new THREE.ConeGeometry(0.45, 0.55, 16),
    new THREE.MeshStandardMaterial({ color: hat, roughness: 0.6 })
  );
  hatMesh.position.y = 2.08;
  hatMesh.castShadow = true;
  g.add(hatMesh);

  const bodyMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.42, 1.15, 16),
    new THREE.MeshStandardMaterial({ color: body, roughness: 0.65 })
  );
  bodyMesh.position.y = 0.85;
  bodyMesh.castShadow = true;
  g.add(bodyMesh);

  if (skirt) {
    const sk = new THREE.Mesh(
      new THREE.ConeGeometry(0.72, 1.0, 18, 1, true),
      new THREE.MeshStandardMaterial({ color: pants, roughness: 0.75, side: THREE.DoubleSide })
    );
    sk.position.y = 0.3;
    sk.castShadow = true;
    g.add(sk);
  } else {
    const legGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.85, 10);
    const legMat = new THREE.MeshStandardMaterial({ color: pants, roughness: 0.8 });
    const legL = new THREE.Mesh(legGeo, legMat);
    legL.position.set(-0.17, 0.42, 0);
    legL.castShadow = true;
    const legR = legL.clone();
    legR.position.x = 0.17;
    g.add(legL, legR);
  }

  const armGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.9, 10);
  const armMat = new THREE.MeshStandardMaterial({ color: body, roughness: 0.65 });
  const armL = new THREE.Mesh(armGeo, armMat);
  armL.position.set(-0.5, 1.05, 0);
  armL.rotation.z =  0.4;
  armL.castShadow = true;
  const armR = armL.clone();
  armR.position.x = 0.5;
  armR.rotation.z = -0.4;
  g.add(armL, armR);

  const scarfMesh = new THREE.Mesh(
    new THREE.TorusGeometry(0.35, 0.09, 8, 20),
    new THREE.MeshStandardMaterial({ color: scarf, roughness: 0.5 })
  );
  scarfMesh.position.y = 1.28;
  scarfMesh.rotation.x = Math.PI / 2;
  g.add(scarfMesh);

  return g;
}

function addSnowfall(parentScene) {
  const count = 800;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3 + 0] = (Math.random() - 0.5) * 60;
    positions[i * 3 + 1] = Math.random() * 25;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const mat = new THREE.PointsMaterial({
    color: 0xffffff, size: 0.16, transparent: true, opacity: 0.9,
    depthWrite: false, sizeAttenuation: true,
  });

  const pts = new THREE.Points(geo, mat);
  pts.userData.positions = positions;
  parentScene.add(pts);
  parentScene.userData = parentScene.userData || {};
  parentScene.userData.snow = pts;
}

function animate() {
  const bass = getBass();
  rafId = requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  const snow = scene.userData?.snow;
  if (snow) {
    const pos = snow.userData.positions;
    for (let i = 0; i < pos.length; i += 3) {
      pos[i + 1] -= 0.03 + bass * 0.25;
      if (pos[i + 1] < 0) pos[i + 1] = 25;
    }
    snow.geometry.attributes.position.needsUpdate = true;
  }

  couples.forEach((c, i) => {
    const beat = t * 2 + i * 1.3;
    c.boy.position.y  = Math.abs(Math.sin(beat))        * 0.18;
    c.girl.position.y = Math.abs(Math.sin(beat + 1.1))  * 0.18;
    c.boy.rotation.z  = Math.sin(beat)       * 0.09;
    c.girl.rotation.z = Math.sin(beat + 1.1) * 0.09;
    c.boy.rotation.y  = Math.sin(beat * 0.5)       * 0.35 + 0.4;
    c.girl.rotation.y = Math.sin(beat * 0.5 + 1.1) * 0.35 - 0.4;
    c.root.position.x = c.baseX + Math.sin(t * 0.5 + i) * 0.35;
    c.root.position.z = c.baseZ + Math.cos(t * 0.4 + i) * 0.35;
  });

  camera.position.x = Math.sin(t * 0.15) * 1.4;
  camera.position.y = 4 + Math.sin(t * 0.2) * 0.35;
  camera.lookAt(0, 2, 0);

  renderer.render(scene, camera);
}

function onPointerDown(e) { mouseDown = true; lastX = e.clientX; lastY = e.clientY; }
function onPointerMove(e) {
  if (!mouseDown) return;
  const dx = e.clientX - lastX;
  lastX = e.clientX; lastY = e.clientY;
  targetRotY += dx * 0.005;
  if (scene) scene.rotation.y = targetRotY;
}
function onPointerUp() { mouseDown = false; }

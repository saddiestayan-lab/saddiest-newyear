// shared lightweight 3D snowy background for wishes/princess pages
// (reuses three.js CDN loaded by page; full snowman scene only on index.html)
(function(){
  window.addEventListener('load', function(){
    if (!window.THREE) return;
    var container = document.getElementById('shared-bg-container');
    if (!container) return;

    var scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x04060f, 20, 80);

    var camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
    camera.position.set(0, 2, 12);

    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // lights
    var hemi = new THREE.HemisphereLight(0xb9d2ff, 0x2a1a3a, 0.8);
    scene.add(hemi);
    var dir = new THREE.DirectionalLight(0xffd1e8, 0.9);
    dir.position.set(6, 10, 6);
    scene.add(dir);

    // ground
    var ground = new THREE.Mesh(
      new THREE.CircleGeometry(50, 64),
      new THREE.MeshStandardMaterial({ color: 0xdfe9ff, roughness: 0.95 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // snow particles
    var count = 700;
    var geo = new THREE.BufferGeometry();
    var positions = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      positions[i*3+0] = (Math.random() - 0.5) * 60;
      positions[i*3+1] = Math.random() * 25;
      positions[i*3+2] = (Math.random() - 0.5) * 60;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    var snow = new THREE.Points(geo, new THREE.PointsMaterial({
      color: 0xffffff, size: 0.15, transparent: true, opacity: 0.9,
      depthWrite: false, sizeAttenuation: true
    }));
    snow.userData.positions = positions;
    scene.add(snow);

    // distant trees silhouettes (instanced simple cones)
    var treeMat = new THREE.MeshStandardMaterial({ color: 0x1a2744, roughness: 0.9 });
    for (var t = 0; t < 12; t++) {
      var tree = new THREE.Mesh(new THREE.ConeGeometry(1.4, 3.4, 8), treeMat);
      var angle = (t / 12) * Math.PI * 2;
      var radius = 14 + Math.random() * 8;
      tree.position.set(Math.cos(angle) * radius, 1.7, Math.sin(angle) * radius);
      scene.add(tree);
    }

    function animate(){
      requestAnimationFrame(animate);
      var pos = snow.userData.positions;
      for (var i = 1; i < pos.length; i += 3) {
        pos[i] -= 0.035;
        if (pos[i] < 0) pos[i] = 25;
      }
      snow.geometry.attributes.position.needsUpdate = true;
      camera.position.x = Math.sin(Date.now() * 0.00012) * 1.2;
      camera.lookAt(0, 2, 0);
      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', function(){
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  });
})();

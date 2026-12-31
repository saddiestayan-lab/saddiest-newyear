(function(){
  window.addEventListener('load', function(){
    if (!window.THREE) return;
    var container = document.getElementById('shared-bg-container');
    if (!container) return;

    var scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x04060f, 25, 90);

    var camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 200);
    camera.position.set(0, 4, 14);

    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xb9d2ff, 0x2a1a3a, 0.8));
    var dir = new THREE.DirectionalLight(0xffd1e8, 0.9);
    dir.position.set(6, 10, 6);
    scene.add(dir);

    // ground
    var ground = new THREE.Mesh(
      new THREE.CircleGeometry(60, 64),
      new THREE.MeshStandardMaterial({ color: 0xdfe9ff, roughness: 0.95 })
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    // snowman (same as full scene — smaller)
    var snowGroup = new THREE.Group();
    function addBall(radius, y, mat) {
      var ball = new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 24), mat);
      ball.position.y = y;
      ball.castShadow = true;
      snowGroup.add(ball);
    }
    var snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f7ff, roughness: 0.85 });
    addBall(0.95, 0.95, snowMat);
    addBall(0.70, 2.20, snowMat);
    addBall(0.50, 3.20, snowMat);
    // hat
    var hatMat = new THREE.MeshStandardMaterial({ color: 0x1a1030 });
    var hatBase = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.55, 0.12, 16), hatMat);
    hatBase.position.y = 3.70;
    snowGroup.add(hatBase);
    var hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.55, 16), hatMat);
    hatTop.position.y = 4.02;
    snowGroup.add(hatTop);
    // scarf
    var scarfMat = new THREE.MeshStandardMaterial({ color: 0xff2d6f });
    var scarf = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.10, 10, 24), scarfMat);
    scarf.position.y = 2.85;
    scarf.rotation.x = Math.PI / 2;
    snowGroup.add(scarf);
    // eyes + nose
    var eyeMat = new THREE.MeshStandardMaterial({ color: 0x1a1030 });
    [-0.15, 0.15].forEach(function(x) {
      var eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), eyeMat);
      eye.position.set(x, 3.30, 0.48);
      snowGroup.add(eye);
    });
    var carrot = new THREE.Mesh(
      new THREE.ConeGeometry(0.06, 0.28, 8),
      new THREE.MeshStandardMaterial({ color: 0xffa500 })
    );
    carrot.position.set(0, 3.22, 0.62);
    carrot.rotation.x = Math.PI / 2;
    snowGroup.add(carrot);

    snowGroup.position.set(-2.5, 0, -2);
    snowGroup.rotation.y = 0.35;
    scene.add(snowGroup);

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

    // trees
    var treeMat = new THREE.MeshStandardMaterial({ color: 0x1a2744, roughness: 0.9 });
    for (var t = 0; t < 14; t++) {
      var tree = new THREE.Mesh(new THREE.ConeGeometry(1.4, 3.4, 8), treeMat);
      var angle = (t / 14) * Math.PI * 2;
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
      camera.lookAt(0, 2.5, 0);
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

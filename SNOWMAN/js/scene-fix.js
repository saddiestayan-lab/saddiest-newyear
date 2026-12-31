// Force 3D scene to render — fixes canvas black issue
(function(){
  function ensureScene(){
    // check canvas + Three.js
    var cv = document.querySelector('canvas');
    if (!cv) return false;
    if (!window.THREE) return false;

    // force canvas size
    var w = window.innerWidth, h = window.innerHeight;
    if (cv.width !== w || cv.height !== h) {
      cv.width = w;
      cv.height = h;
    }
    cv.style.width = '100vw';
    cv.style.height = '100vh';
    cv.style.display = 'block';
    cv.style.position = 'fixed';
    cv.style.top = '0';
    cv.style.left = '0';
    cv.style.zIndex = '0';

    // check WebGL context alive
    try {
      var gl = cv.getContext('webgl2') || cv.getContext('webgl');
      if (gl && gl.isContextLost && gl.isContextLost()) {
        console.warn('[scene-fix] WebGL context lost, refreshing...');
        location.reload();
        return true;
      }
    } catch (e) {}

    // check render loop — if THREE.Scene exists in window
    if (window.scene && window.renderer && window.camera) {
      try {
        window.renderer.setSize(w, h);
        window.camera.aspect = w / h;
        window.camera.updateProjectionMatrix();
        window.renderer.render(window.scene, window.camera);
      } catch (e) {}
    }
    return true;
  }

  // run repeatedly until scene alive
  var attempts = 0;
  var timer = setInterval(function(){
    attempts++;
    if (ensureScene() || attempts > 20) {
      clearInterval(timer);
    }
  }, 300);

  // also on load
  window.addEventListener('load', function(){
    setTimeout(ensureScene, 100);
    setTimeout(ensureScene, 500);
    setTimeout(ensureScene, 1500);
    setTimeout(ensureScene, 3000);
  });

  // on resize
  window.addEventListener('resize', ensureScene);
})();

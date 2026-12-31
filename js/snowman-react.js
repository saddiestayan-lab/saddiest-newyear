// Snowman click reaction + camera fly-in
(function(){
  window.addEventListener('load', function(){
    setTimeout(function(){
      var cv = document.querySelector('canvas');
      if (!cv) return;

      cv.style.cursor = 'pointer';

      cv.addEventListener('click', function(e){
        // snow puff burst
        if (window.burstConfetti) {
          window.burstConfetti(e.clientX, e.clientY, ['#ffffff', '#dfe9ff', '#a8d4ff']);
        }
        // sound
        if (window.saddiestSound) window.saddiestSound.sparkle();
        // snowman jump — if access to snowman group
        if (window._snowmanGroup && window._snowmanGroup.scale) {
          var g = window._snowmanGroup;
          var s = g.scale.x;
          g.scale.set(s * 1.15, s * 1.15, s * 1.15);
          setTimeout(function(){ g.scale.set(s, s, s); }, 200);
        }
        // small toast
        if (window.showToast) {
          var msgs = ['❄️ brrr!', '✨ so cold!', '🎅 happy new year!', '❄ snowman says hi!'];
          window.showToast(msgs[Math.floor(Math.random() * msgs.length)], 'info');
        }
      });
    }, 2000);
  });
})();

// ═══ EASTER EGG: double tap snowman ═══
(function(){
  var taps = 0, timer = null;
  window.addEventListener('load', function(){
    setTimeout(function(){
      var cv = document.querySelector('canvas');
      if (!cv) return;
      cv.addEventListener('click', function(){
        taps++;
        if (taps === 2) {
          taps = 0;
          // secret message
          if (window.showToast) {
            window.showToast('❄ Secret: snowman loves you too ❤', 'success');
          }
          if (window.burstConfetti) {
            window.burstConfetti(window.innerWidth/2, window.innerHeight/2, ['#ff2d6f', '#ffc857', '#7ab8ff']);
          }
          if (window.saddiestSound) window.saddiestSound.sparkle();
        }
        clearTimeout(timer);
        timer = setTimeout(function(){ taps = 0; }, 600);
      });
    }, 2500);
  });
})();

// Music autoplay policy: "click to play" button + scene ready
(function(){
  document.addEventListener('DOMContentLoaded', function(){
    // create floating "click to play" button if audio not playing
    var tryPlay = function(){
      var audio = document.querySelector('audio');
      if (audio && audio.paused) {
        audio.loop = true;
        audio.volume = 0.5;
        audio.play().catch(function(){});
      }
    };

    // find the play button - click it to start music
    var btn = document.querySelector('.home-btn.primary, #btnStartStop');
    if (btn) btn.addEventListener('click', tryPlay, { once: true });

    // one-time "click anywhere" fallback
    document.addEventListener('click', tryPlay, { once: true });
    document.addEventListener('touchstart', tryPlay, { once: true });

    // loading screen: wait for scene
    var loader = document.getElementById('saddiest-loader');
    if (loader) {
      var checkScene = setInterval(function(){
        var cv = document.querySelector('canvas');
        if (cv && cv.width > 400 && window.THREE) {
          clearInterval(checkScene);
          setTimeout(function(){
            loader.classList.add('done');
            setTimeout(function(){ loader.remove(); }, 900);
          }, 400);
        }
      }, 300);
      // safety: remove loader after 8s
      setTimeout(function(){
        if (loader && !loader.classList.contains('done')) {
          loader.classList.add('done');
          setTimeout(function(){ loader.remove(); }, 900);
        }
      }, 8000);
    }
  });
})();

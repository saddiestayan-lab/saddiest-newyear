// Live wish wall + audio visualizer + wish-of-the-day
(function(){
  // ─── WISH WALL LIVE ───
  function renderWishWall(){
    var wall = document.getElementById('saddiest-wish-wall');
    if (!wall) return;
    var list = JSON.parse(localStorage.getItem('saddiest_public_wishes') || '[]');
    if (list.length === 0) {
      var seeds = [
        '🎉 happy new year from Mumbai!',
        '✨ wishing everyone love',
        '❄️ snowman says hi',
        '🎁 got my gift!',
        '💖 princess is the best',
      ];
      list = seeds.map(function(t){ return { text: t, at: Date.now() }; });
      localStorage.setItem('saddiest_public_wishes', JSON.stringify(list));
    }
    wall.innerHTML = '<div class="wall-title">Recent wishes</div>' +
      list.slice(0, 4).map(function(w){ return '<div class="wall-item">' + w.text + '</div>'; }).join('');
    wall.classList.add('show');
  }
  setTimeout(renderWishWall, 2500);
  // re-render every time new wish added
  window.addEventListener('storage', renderWishWall);
  setInterval(renderWishWall, 15000);

  // ─── AUDIO VISUALIZER ───
  var viz = document.getElementById('saddiest-visualizer');
  if (!viz) {
    viz = document.createElement('div');
    viz.id = 'saddiest-visualizer';
    for (var i = 0; i < 8; i++) {
      var b = document.createElement('div');
      b.className = 'bar';
      b.style.height = '4px';
      viz.appendChild(b);
    }
    document.body.appendChild(viz);
  }

  var audioCtx = null, analyser = null, dataArray = null;
  function initAnalyser(){
    try {
      var audio = document.querySelector('audio');
      if (!audio || audioCtx) return;
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      var src = audioCtx.createMediaElementSource(audio);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      dataArray = new Uint8Array(analyser.frequencyBinCount);
      src.connect(analyser);
      analyser.connect(audioCtx.destination);
    } catch (e) { /* may fail if audio already connected */ }
  }
  setTimeout(initAnalyser, 1500);

  function updateViz(){
    if (!viz) return;
    var bars = viz.querySelectorAll('.bar');
    if (analyser && dataArray) {
      analyser.getByteFrequencyData(dataArray);
      bars.forEach(function(bar, i) {
        var v = dataArray[i * 2] / 255;
        var h = Math.max(4, v * 28);
        bar.style.height = h + 'px';
      });
    } else {
      // idle bounce
      var t = Date.now() * 0.001;
      bars.forEach(function(bar, i) {
        var h = 4 + Math.sin(t * 2 + i) * 4 + 4;
        bar.style.height = h + 'px';
      });
    }
    requestAnimationFrame(updateViz);
  }
  updateViz();

  // ─── WISH OF THE DAY ───
  function wishOfDay(){
    var list = JSON.parse(localStorage.getItem('saddiest_public_wishes') || '[]');
    if (!list.length) return null;
    var day = Math.floor(Date.now() / 86400000);
    return list[day % list.length];
  }
  setTimeout(function(){
    var w = wishOfDay();
    if (w && window.showToast) {
      setTimeout(function(){
        window.showToast('💫 Wish of the day: ' + w.text, 'info');
      }, 8000);
    }
  }, 3000);
})();

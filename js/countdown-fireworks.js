// Fireworks burst when countdown hits 00:00:00
(function(){
  var fired = false;
  function checkZero(){
    if (fired) return;
    var d = document.getElementById('cd-days');
    var h = document.getElementById('cd-hours');
    var m = document.getElementById('cd-mins');
    var s = document.getElementById('cd-secs');
    if (!d || !h || !m || !s) return;
    if (d.textContent === '00' && h.textContent === '00' &&
        m.textContent === '00' && s.textContent === '00') {
      fired = true;
      fireworks();
    }
  }
  setInterval(checkZero, 1000);

  function fireworks(){
    // multiple bursts
    for (var i = 0; i < 8; i++) {
      setTimeout(function(){
        var x = Math.random() * window.innerWidth;
        var y = Math.random() * window.innerHeight * 0.6;
        if (window.burstConfetti) {
          window.burstConfetti(x, y, ['#ff2d6f', '#ffc857', '#7ab8ff', '#ffd1e8', '#fff']);
        }
      }, i * 250);
    }
    // banner
    var banner = document.createElement('div');
    banner.style.cssText = `
      position: fixed; top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      z-index: 99999;
      font-family: 'Orbitron', sans-serif;
      font-size: clamp(30px, 8vw, 72px);
      font-weight: 900;
      color: #fff;
      text-shadow: 0 0 40px #ff2d6f, 0 0 80px #ffc857;
      animation: banner-pop 3s ease both;
      pointer-events: none;
      text-align: center;
      letter-spacing: 6px;
    `;
    banner.textContent = 'HAPPY NEW YEAR 2027';
    document.body.appendChild(banner);
    setTimeout(function(){ banner.remove(); }, 3500);
  }
})();

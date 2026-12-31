// Princess note — heart + "I always love you" + break + love card
const heartStage = document.getElementById('heart-stage');
const alwaysText = document.getElementById('always-text');
const loveCard = document.getElementById('love-card');

function breakBurst(){
  for (let i = 0; i < 20; i++){
    const p = document.createElement('div');
    p.className = 'heart-break-burst';
    p.textContent = '❤';
    p.style.left = (Math.random() * window.innerWidth) + 'px';
    p.style.top = (window.innerHeight / 2) + 'px';
    p.style.setProperty('--dx', ((Math.random() - 0.5) * 300) + 'px');
    p.style.setProperty('--dr', ((Math.random() - 0.5) * 720) + 'deg');
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 2000);
  }
}

// heart click
if (heartStage) {
  heartStage.style.cursor = 'pointer';
  heartStage.addEventListener('click', () => {
    if (window.burstHearts) window.burstHearts(innerWidth/2, innerHeight/2);
    if (window.saddiestSound) window.saddiestSound.heart();
  });
}

// auto sequence on load
setTimeout(() => {
  if (!heartStage || !alwaysText || !loveCard) return;
  const letters = alwaysText.querySelectorAll('span');
  letters.forEach((s, i) => { s.style.animationDelay = (i * 45) + 'ms'; });

  // heart → text
  setTimeout(() => {
    heartStage.classList.add('hidden');
    alwaysText.classList.remove('hidden');
    letters.forEach((s, i) => {
      s.style.animation = 'none';
      void s.offsetWidth;
      s.style.animation = '';
      s.style.animationDelay = (i * 45) + 'ms';
    });
    if (window.saddiestSound) window.saddiestSound.heart();
  }, 1600);

  // text → break
  setTimeout(() => {
    letters.forEach((s) => {
      const dx = (Math.random() * 400 - 200).toFixed(0);
      const dr = (Math.random() * 720 - 360).toFixed(0);
      s.style.setProperty('--dx', `${dx}px`);
      s.style.setProperty('--dr', `${dr}deg`);
      s.style.animationDelay = (Math.random() * 300) + 'ms';
    });
    alwaysText.classList.add('fall');
    if (window.saddiestSound) window.saddiestSound.break();
    breakBurst();
  }, 3000);

  // show love card
  setTimeout(() => {
    alwaysText.classList.add('hidden');
    alwaysText.classList.remove('fall');
    loveCard.classList.remove('hidden');
    loveCard.classList.add('revealed');
    if (window.saddiestSound) window.saddiestSound.success();
  }, 4400);
}, 400);

function track(e,p){ if(window.plausible) window.plausible(e,{props:p}); }
import { burstHearts } from './particles.js';
// language: JavaScript (ES module), file: js/princess.js
// Flow B — princess password lock, 4×4 quotes hub, heart-break final note

const PASSWORD_DATE = { day: 19, month: 1, year: 2007 };

const ROMANTIC_QUOTES = [
  "You are my favourite notification ❤️",
  "Every snowflake reminds me of you ❄️",
  "My heart beats your name 💓",
  "You make the winter feel warm 🔥",
  "You're the aurora of my night ✨",
  "I fell for you, and I'm still falling 💫",
  "Your laugh is my favourite song 🎵",
  "You're my safe place 🏡",
  "With you, even silence is beautiful 🤍",
  "You are my forever person 💍",
  "You + me = home 🫶",
  "You light up my darkest days ☀️",
  "I love you more than yesterday 🌹",
  "You are my favourite chapter 📖",
  "You turn moments into memories 🌙",
  "Forever isn't enough with you ♾️",
];

const root        = document.getElementById('princess-root');
const btnOpen     = document.getElementById('btn-princess');
const btnClose    = document.getElementById('btn-princess-close');
const dSel        = document.getElementById('d-birth');
const mSel        = document.getElementById('m-birth');
const ySel        = document.getElementById('y-birth');
const btnUnlock   = document.getElementById('btn-unlock');
const lockError   = document.getElementById('lock-error');
const quoteGrid   = document.getElementById('quote-grid');
const btnNote     = document.getElementById('btn-note');

btnOpen.addEventListener('click', () => {
  root.classList.remove('hidden');
  showLayer('princess-lock');
  buildDateSelects();
});

btnClose.addEventListener('click', () => root.classList.add('hidden'));

function buildDateSelects() {
  if (dSel.options.length === 0) {
    for (let i = 1; i <= 31; i++) {
      const opt = document.createElement('option');
      opt.value = i; opt.textContent = String(i).padStart(2, '0');
      dSel.appendChild(opt);
    }
    for (let i = 1; i <= 12; i++) {
      const opt = document.createElement('option');
      opt.value = i; opt.textContent = String(i).padStart(2, '0');
      mSel.appendChild(opt);
    }
    for (let i = 1990; i <= 2015; i++) {
      const opt = document.createElement('option');
      opt.value = i; opt.textContent = i;
      ySel.appendChild(opt);
    }
    dSel.value = 1; mSel.value = 1; ySel.value = 2000;
  }
}

btnUnlock.addEventListener('click', () => {
  track('princess_unlock_attempt');
  const d = parseInt(dSel.value, 10);
  const m = parseInt(mSel.value, 10);
  const y = parseInt(ySel.value, 10);

  if (d === PASSWORD_DATE.day && m === PASSWORD_DATE.month && y === PASSWORD_DATE.year) {
    lockError.classList.add('hidden');
    buildHub();
    showLayer('princess-hub');
  } else {
    lockError.classList.remove('hidden');
    lockError.style.animation = 'none';
    void lockError.offsetWidth;
    lockError.style.animation = 'shake .35s ease';
  }
});

const style = document.createElement('style');
style.textContent = `@keyframes shake {
  0%,100%{ transform: translateX(0); }
  20%{ transform: translateX(-8px); }
  40%{ transform: translateX(8px); }
  60%{ transform: translateX(-5px); }
  80%{ transform: translateX(5px); }
}`;
document.head.appendChild(style);


// ═══ 3D tilt on quote cards ═══
function attachTilt(card){
  card.addEventListener('mousemove', function(e){
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    card.style.transform = `rotate(0deg) translateY(-6px) scale(1.04) perspective(800px) rotateY(${x/r.width*12}deg) rotateX(${-y/r.height*12}deg)`;
  });
  card.addEventListener('mouseleave', function(){
    card.style.transform = '';
  });
}

// ═══ heart click burst ═══
function attachHeartClick(){
  const heart = document.querySelector('.heart-stage');
  if (!heart) return;
  heart.style.cursor = 'pointer';
  heart.addEventListener('click', function(){
    if (window.burstHearts) window.burstHearts(innerWidth/2, innerHeight/2);
    if (window.saddiestSound) window.saddiestSound.heart();
    heart.style.animation = 'none';
    void heart.offsetWidth;
    heart.style.animation = 'beat 1.15s ease-in-out infinite';
  });
}

function buildHub() {
  quoteGrid.innerHTML = '';
  ROMANTIC_QUOTES.forEach((q) => {
    const card = document.createElement('div');
    card.className = 'quote-card';
    const rot = (Math.random() * 6 - 3).toFixed(1);
    const ty  = (Math.random() * 10 - 5).toFixed(0);
    card.style.setProperty('--rot', `${rot}deg`);
    card.style.setProperty('--ty', `${ty}px`);
    card.textContent = q;
    attachTilt(card); card.classList.add('reveal'); card.style.animationDelay = (i * 0.08) + 's';
    quoteGrid.appendChild(card);
  });
}

btnNote.addEventListener('click', (e) => {
  burstHearts(e.clientX||innerWidth/2, e.clientY||innerHeight/2);
  showLayer('princess-note');
  playNoteSequence();
});


// ═══ heart break visual burst ═══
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

function playNoteSequence() {
  const heartStage = document.getElementById('heart-stage');
  const alwaysText = document.getElementById('always-text');
  const loveCard   = document.getElementById('love-card');

  heartStage.classList.remove('hidden');
  alwaysText.classList.add('hidden');
  alwaysText.classList.remove('fall');
  loveCard.classList.add('hidden');

  const letters = alwaysText.querySelectorAll('span');
  letters.forEach((s, i) => { s.style.animationDelay = `${i * 45}ms`; });

  setTimeout(() => {
    heartStage.classList.add('hidden');
    alwaysText.classList.remove('hidden');
    letters.forEach((s, i) => {
      s.style.animation = 'none';
      void s.offsetWidth;
      s.style.animation = '';
      s.style.animationDelay = `${i * 45}ms`;
    });
  }, 1600);

  setTimeout(() => {
    letters.forEach((s) => {
      const dx = (Math.random() * 400 - 200).toFixed(0);
      const dr = (Math.random() * 720 - 360).toFixed(0);
      s.style.setProperty('--dx', `${dx}px`);
      s.style.setProperty('--dr', `${dr}deg`);
      s.style.animationDelay = `${Math.random() * 300}ms`;
    });
    alwaysText.classList.add('fall');
  }, 3000);

  setTimeout(() => {
    alwaysText.classList.add('hidden');
    alwaysText.classList.remove('fall');
    loveCard.classList.remove('hidden');
    loveCard.style.animation = 'layer-in .55s cubic-bezier(.2,.9,.3,1.2)';
  }, 4400);
}

function showLayer(id) {
  root.querySelectorAll('.wish-layer').forEach(l => l.classList.add('hidden'));
  const el = document.getElementById(id);
  if (el) el.classList.remove('hidden');
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !root.classList.contains('hidden')) root.classList.add('hidden');
});

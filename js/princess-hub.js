// Princess hub — quotes grid + tilt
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

const grid = document.getElementById('quote-grid');
if (grid) {
  grid.innerHTML = '';
  ROMANTIC_QUOTES.forEach((q, i) => {
    const card = document.createElement('div');
    card.className = 'quote-card reveal';
    const rot = (Math.random() * 6 - 3).toFixed(1);
    const ty  = (Math.random() * 10 - 5).toFixed(0);
    card.style.setProperty('--rot', `${rot}deg`);
    card.style.setProperty('--ty', `${ty}px`);
    card.style.animationDelay = (i * 0.06) + 's';
    card.textContent = q;
    // tilt
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      card.style.transform = `rotate(0deg) translateY(-6px) scale(1.04) perspective(800px) rotateY(${x/r.width*12}deg) rotateX(${-y/r.height*12}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    grid.appendChild(card);
  });
}

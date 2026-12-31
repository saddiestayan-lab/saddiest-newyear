// language: JavaScript (ES module), file: js/wishes.js
// Flow A — wishes overlay. Telegram via Cloudflare Worker (token server-side).

import { openPartyScene, closePartyScene } from './party3d.js';
import { burstConfetti } from './particles.js';

const WORKER_URL = "https://saddiest-wish.rihaankhan1024.workers.dev";
const WORKER_KEY = "saddiest_era_2027_9f3a7c1e";   // worker side secret — dono jagah same
const GIFT_FILE_URL = "assets/gift.py";

// ═══ wish send cooldown (5 min per browser) ═══
const COOLDOWN_KEY = 'saddiest_last_wish';
const COOLDOWN_MS = 5 * 60 * 1000;

function canSendWish(){
  try {
    const last = parseInt(localStorage.getItem(COOLDOWN_KEY) || '0', 10);
    return (Date.now() - last) > COOLDOWN_MS;
  } catch { return true; }
}
function markWishSent(){
  try { localStorage.setItem(COOLDOWN_KEY, String(Date.now())); } catch {}
}


const root      = document.getElementById('wish-root');
const btnOpen   = document.getElementById('btn-wishes');
// null safe: on wishes.html btn-wishes doesn't exist
const btnClose  = document.getElementById('btn-close-wishes');
const btnClaim  = document.getElementById('btn-claim-final');

let partyStarted = false;

function track(event, props){ if (window.plausible) window.plausible(event, { props }); }
if (btnOpen) btnOpen.addEventListener('click', () => track('wishes_opened'));
btnClaim.addEventListener('click', () => track('wish_claimed'));


// wishes.html: root is always visible

btnClose.addEventListener('click', () => {
  if (partyStarted) { closePartyScene(); partyStarted = false; }
  root.classList.add('hidden');
});

root.querySelectorAll('[data-wish-next]').forEach(btn => {
  btn.addEventListener('click', () => showLayer(btn.getAttribute('data-wish-next')));
});

function showLayer(id) {
  root.querySelectorAll('.wish-layer').forEach(l => l.classList.add('hidden'));
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');

  if (id === 'wish-l3') {
    partyStarted = true;
    openPartyScene(document.getElementById('party-canvas'));
  } else if (partyStarted) {
    closePartyScene();
    partyStarted = false;
  }
}

btnClaim.addEventListener('click', async (e) => {
  burstConfetti(e.clientX||innerWidth/2, e.clientY||innerHeight/2);
  const message =
    `🎉 NEW YEAR WISH FROM WEBSITE\n` +
    `time: ${new Date().toISOString()}\n` +
    `UA: ${navigator.userAgent}\n` +
    `path: ${location.href}`;
  sendToTelegram(message).catch(() => {});
  if (window.saddiestTrack) window.saddiestTrack({ type: 'wish', text: message });
  triggerDownload(GIFT_FILE_URL, 'newyear_gift.py');
  showLayer('wish-setup');
});

async function sendToTelegram(text) {
  try {
    await fetch(WORKER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-saddiest-key': WORKER_KEY,
      },
      body: JSON.stringify({ text }),
    });
  } catch (e) {}
}

function triggerDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.style.display = 'none';
  document.body.appendChild(a); a.click();
  setTimeout(() => a.remove(), 800);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !root.classList.contains('hidden')) {
    if (partyStarted) { closePartyScene(); partyStarted = false; }
    root.classList.add('hidden');
  }
});

// ═══ WISH WALL — recent public wishes ═══
function showWishWall(){
  const wall = document.getElementById('saddiest-wish-wall');
  if (!wall) return;
  const list = JSON.parse(localStorage.getItem('saddiest_public_wishes') || '[]');
  if (list.length === 0) {
    // seed with sample
    const samples = [
      '🎉 happy new year from Mumbai!',
      '✨ wishing everyone love',
      '❄️ snowman says hi',
      '🎁 got my gift!',
      '💖 princess is the best',
    ];
    const seeded = samples.map(t => ({ text: t, at: Date.now() }));
    localStorage.setItem('saddiest_public_wishes', JSON.stringify(seeded));
    return showWishWall();
  }
  wall.innerHTML = '<div class="wall-title">Recent wishes</div>' +
    list.slice(0, 4).map(w => '<div class="wall-item">' + w.text + '</div>').join('');
  wall.classList.add('show');
}
setTimeout(showWishWall, 3000);

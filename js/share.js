// language: JavaScript (ES module), file: js/share.js
// Share image generator + leaderboard + wish of the day

const SHARE_KEY = 'saddiest_share_count';
const WISHES_KEY = 'saddiest_public_wishes';

// ═══ share count ═══
function bumpShare(){
  const n = parseInt(localStorage.getItem(SHARE_KEY) || '0') + 1;
  localStorage.setItem(SHARE_KEY, String(n));
  return n;
}
function getShares(){ return parseInt(localStorage.getItem(SHARE_KEY) || '0'); }

// ═══ share image generator (canvas) ═══
export function generateShareImage(name = 'You'){
  const W = 1200, H = 630;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');

  // gradient bg
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#04060f');
  g.addColorStop(0.5, '#0a1024');
  g.addColorStop(1, '#1a1040');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // stars
  for (let i = 0; i < 200; i++){
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.7})`;
    ctx.beginPath(); ctx.arc(Math.random()*W, Math.random()*H, Math.random()*1.8, 0, Math.PI*2); ctx.fill();
  }

  // snowman silhouette
  ctx.fillStyle = '#f4f7ff';
  ctx.beginPath(); ctx.arc(950, 400, 90, 0, Math.PI*2); ctx.fill();  // bottom
  ctx.beginPath(); ctx.arc(950, 260, 70, 0, Math.PI*2); ctx.fill();  // middle
  ctx.beginPath(); ctx.arc(950, 140, 55, 0, Math.PI*2); ctx.fill();  // head
  // hat
  ctx.fillStyle = '#1a1030';
  ctx.fillRect(905, 70, 90, 30);
  ctx.fillRect(920, 30, 60, 45);
  // scarf
  ctx.fillStyle = '#ff2d6f';
  ctx.beginPath(); ctx.arc(950, 200, 62, 0.2, Math.PI - 0.2); ctx.fill();
  // eyes
  ctx.fillStyle = '#1a1030';
  ctx.beginPath(); ctx.arc(935, 130, 5, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(965, 130, 5, 0, Math.PI*2); ctx.fill();
  // carrot nose
  ctx.fillStyle = '#ffa500';
  ctx.beginPath(); ctx.moveTo(950, 145); ctx.lineTo(980, 150); ctx.lineTo(950, 158); ctx.closePath(); ctx.fill();

  // title text
  ctx.fillStyle = '#ffd1e8';
  ctx.font = 'bold 78px Orbitron, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SADDIEST ERA', W/2, 130);
  ctx.fillStyle = '#ffc857';
  ctx.font = 'bold 44px Orbitron, sans-serif';
  ctx.fillText('NEW YEAR 2027', W/2, 195);

  ctx.fillStyle = '#fff';
  ctx.font = '34px Rajdhani, sans-serif';
  ctx.fillText(`★ ${name} got a wish ★`, W/2, 460);

  ctx.fillStyle = '#a8d4ff';
  ctx.font = '24px Rajdhani, sans-serif';
  ctx.fillText('Open for your special New Year wish ↓', W/2, 520);

  ctx.fillStyle = '#ff2d6f';
  ctx.font = 'bold 22px Orbitron, sans-serif';
  ctx.fillText('saddiestayan-lab.github.io/saddiest-newyear', W/2, 590);

  return canvas;
}

// ═══ share button ═══
export function shareWish(name = 'You'){
  const canvas = generateShareImage(name);
  canvas.toBlob(async (blob) => {
    const file = new File([blob], 'saddiest-newyear.png', { type: 'image/png' });
    try {
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'SADDIEST ERA — Happy New Year 2027',
          text: 'Got a special New Year wish from SADDIEST ERA ✨',
          files: [file],
        });
      } else {
        // fallback: download image
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'saddiest-newyear.png';
        document.body.appendChild(a); a.click();
        setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 1000);
      }
    } catch (e) {}
    bumpShare();
  }, 'image/png');
}

// ═══ public wishes (leaderboard + wish of day) ═══
export function addPublicWish(text){
  const list = JSON.parse(localStorage.getItem(WISHES_KEY) || '[]');
  list.unshift({ text: String(text).slice(0, 200), at: Date.now() });
  if (list.length > 50) list.length = 50;
  localStorage.setItem(WISHES_KEY, JSON.stringify(list));
}

export function wishOfDay(){
  const list = JSON.parse(localStorage.getItem(WISHES_KEY) || '[]');
  if (!list.length) return null;
  // deterministic — based on day
  const day = Math.floor(Date.now() / 86400000);
  return list[day % list.length];
}

export function getLeaderboard(){
  const log = JSON.parse(localStorage.getItem('saddiest_wish_log') || '[]');
  return log.length;
}

// ═══ helper for wishes.js to call ═══
window.saddiestShare = shareWish;
window.saddiestAddWish = addPublicWish;

export function generateShareImageVariant(name, variant){
  // variant: 'newyear' | 'birthday' | 'anniversary'
  const W = 1200, H = 630;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');

  const palettes = {
    newyear:    ['#04060f', '#0a1024', '#1a1040', '#ff2d6f', '#ffc857'],
    birthday:   ['#1a0a2e', '#3d1a4a', '#6b2a6a', '#ffd166', '#ff7ab8'],
    anniversary:['#0f0a1e', '#2a1a3a', '#4a2a5a', '#ff8ab8', '#ffc857'],
  };
  const titles = {
    newyear:    ['SADDIEST ERA', 'NEW YEAR 2027'],
    birthday:   ['HAPPY BIRTHDAY', 'FROM SADDIEST ERA'],
    anniversary:['HAPPY ANNIVERSARY', 'FROM SADDIEST ERA'],
  };
  const palette = palettes[variant] || palettes.newyear;
  const title = titles[variant] || titles.newyear;

  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, palette[0]); g.addColorStop(0.5, palette[1]); g.addColorStop(1, palette[2]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 200; i++){
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.7})`;
    ctx.beginPath(); ctx.arc(Math.random()*W, Math.random()*H, Math.random()*1.8, 0, Math.PI*2); ctx.fill();
  }

  ctx.fillStyle = palette[3];
  ctx.font = 'bold 78px Orbitron, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title[0], W/2, 180);
  ctx.fillStyle = palette[4];
  ctx.font = 'bold 48px Orbitron, sans-serif';
  ctx.fillText(title[1], W/2, 260);
  ctx.fillStyle = '#fff';
  ctx.font = '32px Rajdhani, sans-serif';
  ctx.fillText(`★ ${name} ★`, W/2, 400);
  ctx.fillStyle = palette[4];
  ctx.font = 'bold 20px Orbitron, sans-serif';
  ctx.fillText('saddiestayan-lab.github.io/saddiest-newyear', W/2, 560);

  return canvas;
}

export function shareWishVariant(variant, name = 'SADDIEST'){
  const canvas = generateShareImageVariant(name, variant);
  canvas.toBlob(async (blob) => {
    const file = new File([blob], `saddiest-${variant}.png`, { type: 'image/png' });
    try {
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `SADDIEST ERA — ${variant}`,
          text: 'Got a special wish from SADDIEST ERA ✨',
          files: [file],
        });
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = `saddiest-${variant}.png`;
        document.body.appendChild(a); a.click();
        setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 1000);
      }
    } catch (e) {}
  }, 'image/png');
}

const ADMIN_SECRET = 'SADDIESTXNICK2027';
const STORAGE_KEY = 'saddiest_admin_data';
const LOG_KEY = 'saddiest_wish_log';
const DEFAULT_CONTENT = {
  wishL1Title: 'HAPPY NEW YEAR QT', wishL1Sub: 'HOPE YOU ENJOY THERE',
  wishL1Btn: 'SADDIEST ERA SPECIAL MEMBERS SUBSCRIPTION',
  wishL2Title: 'HAPPY NEW YEAR CUTIE',
  wishL2Body: 'HOPE YOU FULFILLED YOUR DREAMS IN THIS YEAR .\nGOD GAVE YOU JOY, HAPPYNESS , AND EVERY THING WHAT YOU WANT .\nAND THANK YOU FOR JOINING "SADDIEST ERA"\nFOR ME EVERY MEMEBER ÌS IMPORTANT OF THAT NETWORK, EMPIRE, CHANNEL, GROUP.\nWISH YOU VERY VERY HAPPY NEW YEAR.',
  wishL4Title: 'HAPPY NEW YEAR LORD NICK',
  wishL4Body: 'THIS YEARS BRING HAPPINESS LOVE AND JOY IN YOUR LIFE .\nAND GOD GAVE YOU STRENGTH AND BEAUTY MORE ..\nGOD DO COMPLETE YOUR ALL WISHES\nI\'M A SUBSCRIBER OF YOUR CHANNEL',
  princessNote: 'HAPPY NEW YEAR BABE\n\nI BORN IN 2009\nBUT I REALLY FEEL MY LIFE WHEN I MEET YOU\n\nTHANK YOU FOR ENTER MY LIFE\nMAKE MY LIFE BETTER JOYFULL AND LOVELY\n\nI ALWAYS LOVE YOU , CARE YOU, MISS YOU , HUG YOU , KISS YOU , WITH SEX YOU , AND ALSO MARRIAGE WITH YOU\n\nLOVE YOU SO MUCH'
};
function getContent(){ try{ const r=localStorage.getItem(STORAGE_KEY); return r?JSON.parse(r):{...DEFAULT_CONTENT}; }catch{ return {...DEFAULT_CONTENT}; } }
function saveContent(d){ localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); }
function calcStats(){
  const log = getLog();
  const now = Date.now();
  const today = log.filter(e => new Date(e.at).toDateString() === new Date().toDateString()).length;
  const week = log.filter(e => (now - new Date(e.at).getTime()) < 7*24*3600*1000).length;
  const shares = parseInt(localStorage.getItem('saddiest_share_count') || '0', 10);
  return { total: log.length, today, week, shares };
}
function getLog(){ try{ return JSON.parse(localStorage.getItem(LOG_KEY)||'[]'); }catch{ return []; } }
function addLog(e){ const l=getLog(); l.unshift({...e,at:new Date().toISOString()}); if(l.length>200)l.length=200; localStorage.setItem(LOG_KEY, JSON.stringify(l)); }
window.saddiestTrack = addLog;
window.saddiestGetContent = getContent;

function esc(s){ return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function applyContent(){
  const c = getContent();
  const t=(sel,v)=>{const el=document.querySelector(sel); if(el)el.textContent=v;};
  const h=(sel,lines)=>{const el=document.querySelector(sel); if(el)el.innerHTML=lines.split('\n').map(l=>`<p>${esc(l)}</p>`).join('');};
  t('#wish-l1 .layer-title', c.wishL1Title);
  t('#wish-l1 .layer-sub', c.wishL1Sub);
  t('#wish-l1 .big-btn', c.wishL1Btn);
  t('#wish-l2 .layer-title', c.wishL2Title);
  h('#wish-l2 .layer-body', c.wishL2Body);
  t('#wish-l4 .envelope-sheet h3', c.wishL4Title);
  const lc=document.querySelector('#love-card');
  if(lc){ const lines=c.princessNote.split('\n'); lc.innerHTML=`<h2>${esc(lines[0])}</h2>`+lines.slice(1).filter(Boolean).map(l=>`<p>${esc(l)}</p>`).join(''); }
}

function openDashboard(){
  const old=document.getElementById('saddiest-admin-dash'); if(old)old.remove();
  const dash=document.createElement('div');
  dash.id='saddiest-admin-dash';
  dash.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(4,6,15,0.97);color:#f4f7ff;font-family:Rajdhani,sans-serif;display:flex;flex-direction:column;overflow:hidden';
  const content=getContent(), log=getLog();
  dash.innerHTML=`
    <style>
      #saddiest-admin-dash .dh{padding:16px 24px;background:rgba(255,255,255,0.04);border-bottom:1px solid rgba(255,255,255,0.1);display:flex;justify-content:space-between;align-items:center}
      #saddiest-admin-dash .dt{padding:6px 14px;background:rgba(255,255,255,0.06);border:none;color:#f4f7ff;border-radius:8px;cursor:pointer;font-family:inherit;font-size:13px;letter-spacing:1px;margin-left:6px}
      #saddiest-admin-dash .dt.active{background:#ff2d6f;color:#fff}
      #saddiest-admin-dash .db{flex:1;overflow:auto;padding:24px}
      #saddiest-admin-dash .dp{display:none} #saddiest-admin-dash .dp.active{display:block}
      #saddiest-admin-dash label{display:block;margin:16px 0 6px;font-size:12px;letter-spacing:1.5px;color:#8fa8d0;text-transform:uppercase}
      #saddiest-admin-dash input,#saddiest-admin-dash textarea{width:100%;padding:12px 14px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.15);border-radius:10px;color:#fff;font-family:Rajdhani,sans-serif;font-size:14px;outline:none}
      #saddiest-admin-dash textarea{min-height:120px;resize:vertical}
      #saddiest-admin-dash .ds{margin-top:24px;padding:14px 26px;background:linear-gradient(135deg,#ff2d6f,#b0155c);border:none;color:#fff;border-radius:12px;font-family:Orbitron,sans-serif;letter-spacing:2px;cursor:pointer;font-weight:800}
      #saddiest-admin-dash .dc{background:rgba(255,255,255,0.08);border:none;color:#f4f7ff;padding:8px 16px;border-radius:8px;cursor:pointer}
    </style>
    <div class="dh">
      <div><strong>SADDIEST ADMIN</strong> · logged in</div>
      <div>
        <button class="dt active" data-tab="content">CONTENT</button>
        <button class="dt" data-tab="stats">STATS</button>
        <button class="dt" data-tab="log">WISH LOG</button>
        <button class="dc" id="dash-close" style="margin-left:10px">× CLOSE</button>
      </div>
    </div>
    <div class="db">
      <div class="dp active" data-panel="content">
        <h3>Edit texts (live)</h3>
        <label>Wish L1 Title</label><input data-key="wishL1Title" value="${esc(content.wishL1Title)}">
        <label>Wish L1 Subtitle</label><input data-key="wishL1Sub" value="${esc(content.wishL1Sub)}">
        <label>Wish L1 Button</label><input data-key="wishL1Btn" value="${esc(content.wishL1Btn)}">
        <label>Wish L2 Title</label><input data-key="wishL2Title" value="${esc(content.wishL2Title)}">
        <label>Wish L2 Body (line = paragraph)</label><textarea data-key="wishL2Body">${esc(content.wishL2Body)}</textarea>
        <label>Wish L4 Title</label><input data-key="wishL4Title" value="${esc(content.wishL4Title)}">
        <label>Wish L4 Body</label><textarea data-key="wishL4Body">${esc(content.wishL4Body)}</textarea>
        <label>Princess Note</label><textarea data-key="princessNote" style="min-height:200px">${esc(content.princessNote)}</textarea>
        <button class="ds" id="dash-save-content">SAVE &amp; APPLY</button>
      </div>
      <div class="dp" data-panel="stats">
        
<h3>Wish activity (7 days)</h3>
<div id="ad-chart" style="display:flex;align-items:flex-end;gap:8px;height:120px;margin:16px 0;padding:10px;background:rgba(255,255,255,0.04);border-radius:12px;">
  <!-- bars injected -->
</div>

        <h3>Stats</h3>
        
<h3>Analytics</h3>
<p style="font-size:14px;opacity:.8;margin-bottom:16px">
  <strong>Total wish clicks:</strong> <span id="ad-total">0</span><br>
  <strong>Today:</strong> <span id="ad-today">0</span><br>
  <strong>This week:</strong> <span id="ad-week">0</span><br>
  <strong>Total shares:</strong> <span id="ad-shares">0</span>
</p>

        <p style="font-size:24px;color:#ffc857"><strong>${log.length}</strong> wish clicks logged</p>
      </div>
      <div class="dp" data-panel="log">
        <h3>Recent wish log</h3>
        ${log.length===0?'<p style="opacity:.6">No wishes yet.</p>':log.map(e=>`<div style="padding:12px;border-bottom:1px solid rgba(255,255,255,0.08);font-size:13px"><strong>${new Date(e.at).toLocaleString()}</strong>${e.type?` <span style="opacity:.7">[${e.type}]</span>`:''}${e.text?`<br>${esc(e.text.slice(0,200))}`:''}</div>`).join('')}
        <button class="ds" id="dash-clear-log" style="background:#7a1038">CLEAR LOG</button>
      </div>
    </div>`;
  document.body.appendChild(dash);
  setTimeout(function(){
    var log = getLog();
    var chart = document.getElementById('ad-chart');
    if (chart) {
      var days = [];
      for (var i = 6; i >= 0; i--) {
        var d = new Date(Date.now() - i * 86400000);
        var dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
        var dayEnd = dayStart + 86400000;
        days.push(log.filter(function(e){ var t = new Date(e.at).getTime(); return t >= dayStart && t < dayEnd; }).length);
      }
      var max = Math.max.apply(null, days) || 1;
      chart.innerHTML = days.map(function(v, i){
        var h = Math.max(4, (v / max) * 100);
        return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px"><div style="width:100%;height:'+h+'%;background:linear-gradient(180deg,#ff2d6f,#7ab8ff);border-radius:4px;min-height:4px"></div><span style="font-size:9px;color:#8fa8d0">'+(6-i===0?'Today':'D-'+(6-i))+'</span></div>';
      }).join('');
    }
    var st = calcStats();
    ['ad-total','ad-today','ad-week','ad-shares'].forEach(function(id){
      var el = document.getElementById(id);
      if (el) el.textContent = st[id.split('-')[1]] || 0;
    });
  }, 100);
  dash.querySelectorAll('.dt').forEach(tab=>tab.addEventListener('click',()=>{
    dash.querySelectorAll('.dt').forEach(t=>t.classList.remove('active'));
    dash.querySelectorAll('.dp').forEach(p=>p.classList.remove('active'));
    tab.classList.add('active');
    dash.querySelector(`.dp[data-panel="${tab.dataset.tab}"]`).classList.add('active');
  }));
  dash.querySelector('#dash-save-content').addEventListener('click',()=>{
    const d={}; dash.querySelectorAll('[data-key]').forEach(el=>{ d[el.dataset.key]=el.value; });
    saveContent(d); applyContent(); alert('Saved & applied!');
  });
  dash.querySelector('#dash-clear-log').addEventListener('click',()=>{ localStorage.removeItem(LOG_KEY); openDashboard(); });
  dash.querySelector('#dash-close').addEventListener('click',()=>dash.remove());
}

window.openAdmin = function(pass){
  if(pass===ADMIN_SECRET){ localStorage.setItem('saddiest_admin','1'); document.body.classList.add('saddiest-admin'); openDashboard(); }
  else{ console.error('WRONG'); alert('WRONG PASSWORD'); }
};
window.closeAdmin = function(){ localStorage.removeItem('saddiest_admin'); document.body.classList.remove('saddiest-admin'); location.reload(); };
document.addEventListener('DOMContentLoaded', applyContent);


// auto-open dashboard if admin + ?dash
if (localStorage.getItem('saddiest_admin') === '1' && location.search.includes('dash')) {
  document.addEventListener('DOMContentLoaded', () => setTimeout(openDashboard, 500));
}

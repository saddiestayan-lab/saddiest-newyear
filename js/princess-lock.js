// Princess lock — unlock → princess-hub.html
const PASSWORD_DATE = { day: 19, month: 1, year: 2007 };

const dSel = document.getElementById('d-birth');
const mSel = document.getElementById('m-birth');
const ySel = document.getElementById('y-birth');
const btnUnlock = document.getElementById('btn-unlock');
const lockError = document.getElementById('lock-error');

// build dropdowns
if (dSel && dSel.options.length === 0) {
  for (let i = 1; i <= 31; i++) {
    const o = document.createElement('option');
    o.value = i; o.textContent = String(i).padStart(2, '0');
    dSel.appendChild(o);
  }
  for (let i = 1; i <= 12; i++) {
    const o = document.createElement('option');
    o.value = i; o.textContent = String(i).padStart(2, '0');
    mSel.appendChild(o);
  }
  for (let i = 1990; i <= 2015; i++) {
    const o = document.createElement('option');
    o.value = i; o.textContent = i;
    ySel.appendChild(o);
  }
  dSel.value = 1; mSel.value = 1; ySel.value = 2000;
}

// shake animation
const style = document.createElement('style');
style.textContent = `@keyframes shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-5px)} 80%{transform:translateX(5px)} }`;
document.head.appendChild(style);

if (btnUnlock) {
  btnUnlock.addEventListener('click', () => {
    const d = parseInt(dSel.value, 10);
    const m = parseInt(mSel.value, 10);
    const y = parseInt(ySel.value, 10);

    if (d === PASSWORD_DATE.day && m === PASSWORD_DATE.month && y === PASSWORD_DATE.year) {
      lockError.classList.add('hidden');
      if (window.saddiestSound) window.saddiestSound.success();
      // success transition
      document.body.style.transition = 'opacity 0.4s ease';
      document.body.style.opacity = '0';
      setTimeout(() => location.href = 'princess-hub.html', 400);
    } else {
      lockError.classList.remove('hidden');
      lockError.style.animation = 'none';
      void lockError.offsetWidth;
      lockError.style.animation = 'shake .35s ease';
      if (window.saddiestSound) window.saddiestSound.break();
    }
  });
}

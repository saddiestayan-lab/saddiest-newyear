// Princess lock — populate date dropdowns + unlock
(function(){
  var PASSWORD = { day: 19, month: 1, year: 2007 };

  var dSel = document.getElementById('d-birth');
  var mSel = document.getElementById('m-birth');
  var ySel = document.getElementById('y-birth');
  var btnUnlock = document.getElementById('btn-unlock');
  var lockError = document.getElementById('lock-error');

  if (!dSel || !mSel || !ySel) {
    console.log('[princess-lock] dropdowns not found');
    return;
  }

  // populate
  for (var i = 1; i <= 31; i++) {
    var o = document.createElement('option');
    o.value = i; o.textContent = String(i).padStart(2, '0');
    dSel.appendChild(o);
  }
  for (var j = 1; j <= 12; j++) {
    var o2 = document.createElement('option');
    o2.value = j; o2.textContent = String(j).padStart(2, '0');
    mSel.appendChild(o2);
  }
  for (var y = 1990; y <= 2015; y++) {
    var o3 = document.createElement('option');
    o3.value = y; o3.textContent = y;
    ySel.appendChild(o3);
  }

  dSel.value = 1; mSel.value = 1; ySel.value = 2000;
  console.log('[princess-lock] dropdowns populated');

  // shake animation
  var style = document.createElement('style');
  style.textContent = '@keyframes shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-5px)} 80%{transform:translateX(5px)} }';
  document.head.appendChild(style);

  if (btnUnlock) {
    btnUnlock.addEventListener('click', function(){
      var d = parseInt(dSel.value, 10);
      var m = parseInt(mSel.value, 10);
      var y = parseInt(ySel.value, 10);

      if (d === PASSWORD.day && m === PASSWORD.month && y === PASSWORD.year) {
        if (lockError) lockError.classList.add('hidden');
        if (window.saddiestSound) window.saddiestSound.success();
        document.body.style.transition = 'opacity 0.4s ease';
        document.body.style.opacity = '0';
        setTimeout(function(){ window.location.href = 'princess-hub.html'; }, 400);
      } else {
        if (lockError) {
          lockError.classList.remove('hidden');
          lockError.style.animation = 'none';
          void lockError.offsetWidth;
          lockError.style.animation = 'shake .35s ease';
        }
        if (window.saddiestSound) window.saddiestSound.break();
      }
    });
  }
})();

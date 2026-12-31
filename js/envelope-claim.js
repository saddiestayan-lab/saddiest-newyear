// A4 claim button — confirm, telegram send, redirect to setup
const btn = document.getElementById('btn-claim-final');
if (btn) {
  btn.addEventListener('click', async (e) => {
    e.preventDefault();

    // cooldown
    const COOLDOWN_MS = 5 * 60 * 1000;
    const last = parseInt(localStorage.getItem('saddiest_last_wish') || '0', 10);
    if (Date.now() - last < COOLDOWN_MS) {
      const ok = confirm('You already sent a wish recently.\nSend another? (5 min cooldown)');
      if (!ok) return;
    }

    const confirmed = confirm('Ready to send your New Year wish?\n\n' +
      '✓ Telegram notification to owner\n' +
      '✓ Your gift file ready next page');
    if (!confirmed) return;

    const message =
      `🎉 NEW YEAR WISH FROM WEBSITE\n` +
      `time: ${new Date().toISOString()}\n` +
      `UA: ${navigator.userAgent}\n` +
      `path: ${location.href}`;

    // sending feedback
    const orig = btn.textContent;
    btn.innerHTML = '<span class="sending-spinner"></span> Sending...';
    btn.style.pointerEvents = 'none';
    if (window.saddiestSound) window.saddiestSound.whoosh();

    // send to telegram via worker
    try {
      await fetch('https://saddiest-wish.rihaankhan1024.workers.dev', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-saddiest-key': 'saddiest_era_2027_9f3a7c1e',
        },
        body: JSON.stringify({ text: message }),
      });
    } catch (err) {}

    localStorage.setItem('saddiest_last_wish', String(Date.now()));
    if (window.saddiestTrack) window.saddiestTrack({ type: 'wish', text: message });

    setTimeout(function(){
      btn.innerHTML = '✓ Wish Sent!';
      if (window.saddiestSound) window.saddiestSound.success();
      setTimeout(function(){
        location.href = 'wishes-setup.html';
      }, 700);
    }, 700);
  });
}

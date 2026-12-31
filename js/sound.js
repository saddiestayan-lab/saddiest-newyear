// UI sounds using Web Audio API — no audio files needed
(function(){
  var audioCtx = null;
  function getCtx(){
    if (!audioCtx) {
      try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
      catch (e) { return null; }
    }
    return audioCtx;
  }
  function playTone(freq, dur, type, gain){
    var ctx = getCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    var osc = ctx.createOscillator();
    var g = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    g.gain.value = 0;
    g.gain.linearRampToValueAtTime(gain || 0.15, ctx.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + dur);
  }
  function playChord(freqs, dur){
    freqs.forEach(function(f){ playTone(f, dur, 'sine', 0.08); });
  }

  window.saddiestSound = {
    click:    function(){ playTone(880, 0.08, 'sine', 0.1); },
    success:  function(){ playChord([523, 659, 784], 0.4); },
    heart:    function(){ playTone(440, 0.15, 'sine', 0.12); playTone(660, 0.2, 'sine', 0.1); },
    break:    function(){ playTone(220, 0.3, 'sawtooth', 0.08); playTone(110, 0.5, 'sawtooth', 0.1); },
    sparkle:  function(){ playChord([784, 988, 1175], 0.3); },
    whoosh:   function(){ playTone(300, 0.2, 'triangle', 0.1); },
    pop:      function(){ playTone(660, 0.06, 'square', 0.08); }
  };
})();

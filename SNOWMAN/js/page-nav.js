// page-nav — safe link handling, no blocking
(function(){
  document.addEventListener('DOMContentLoaded', function(){
    // just mark links as working — no preventDefault
    document.querySelectorAll('a.big-btn, a.home-btn, a.glass-btn').forEach(a => {
      a.style.cursor = 'pointer';
    });
  });
})();

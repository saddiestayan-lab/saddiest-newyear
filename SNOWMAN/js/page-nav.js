// Shared page utilities
(function(){
  // mark current page in nav
  document.addEventListener('DOMContentLoaded', function(){
    // smooth page transition on link click
    document.querySelectorAll('a.big-btn, a.home-btn').forEach(a => {
      a.addEventListener('click', function(e){
        e.preventDefault();
        const href = a.getAttribute('href');
        document.body.style.transition = 'opacity 0.35s ease';
        document.body.style.opacity = '0';
        if (window.saddiestSound) window.saddiestSound.whoosh();
        setTimeout(function(){ location.href = href; }, 320);
      });
    });
  });
})();

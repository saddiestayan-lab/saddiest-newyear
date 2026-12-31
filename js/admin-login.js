// Hidden admin login: 5 taps on logo OR ?admin URL
(function(){
  var pass = 'saddiest_era_secret_2027';
  var clicks = 0, timer = null;

  function tryOpen(){
    if (window.openAdmin) {
      var p = prompt('Admin password?');
      if (p) window.openAdmin(p);
    }
  }

  // 5 taps on the SADDIEST ERA logo (home title)
  document.addEventListener('DOMContentLoaded', function(){
    var title = document.querySelector('.home-title');
    if (title) {
      title.addEventListener('click', function(){
        clicks++;
        if (clicks === 5) { clicks = 0; tryOpen(); }
        clearTimeout(timer);
        timer = setTimeout(function(){ clicks = 0; }, 2000);
      });
    }
    // ?admin URL trigger (still needs password)
    if (location.search.includes('admin')) {
      setTimeout(tryOpen, 500);
    }
  });
})();

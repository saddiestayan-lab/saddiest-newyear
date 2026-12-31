// FORCE NAVIGATION — explicit click handlers for all anchor buttons
(function(){
  document.addEventListener('DOMContentLoaded', function(){
    document.querySelectorAll('a[href]').forEach(function(a){
      // remove any existing handlers by cloning
      var clone = a.cloneNode(true);
      a.parentNode.replaceChild(clone, a);
      // add fresh click handler
      clone.addEventListener('click', function(e){
        e.preventDefault();
        e.stopImmediatePropagation();
        var href = clone.getAttribute('href');
        if (href && href !== '#' && !href.startsWith('javascript:')) {
          window.location.href = href;
        }
      });
      // also touch handler for mobile
      clone.addEventListener('touchend', function(e){
        e.preventDefault();
        var href = clone.getAttribute('href');
        if (href && href !== '#' && !href.startsWith('javascript:')) {
          window.location.href = href;
        }
      }, { passive: false });
    });
  });
})();

// Personalization: user name from localStorage / prompt
(function(){
  document.addEventListener('DOMContentLoaded', function(){
    var name = localStorage.getItem('saddiest_name');
    if (!name) {
      // check URL param ?name=
      var params = new URLSearchParams(location.search);
      name = params.get('name');
      if (name) localStorage.setItem('saddiest_name', name);
    }

    // replace dynamic spans if name set
    if (name) {
      document.querySelectorAll('[data-personalize]').forEach(function(el){
        el.textContent = el.textContent.replace('{name}', name);
      });
    }

    // add welcome toast if visited before
    var visits = parseInt(localStorage.getItem('saddiest_visits') || '0', 10);
    visits++;
    localStorage.setItem('saddiest_visits', String(visits));

    if (visits > 1 && window.showToast && name) {
      setTimeout(function(){
        window.showToast('👋 welcome back, ' + name + '!', 'success');
      }, 1500);
    }
  });
})();

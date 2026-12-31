// Global error boundary + loading state manager
(function(){
  // ─── loading state ───
  window.saddiestLoading = {
    show: function(text){
      if (document.getElementById('saddiest-loading')) return;
      var el = document.createElement('div');
      el.id = 'saddiest-loading';
      el.style.cssText = 'position:fixed;inset:0;background:rgba(4,6,15,0.85);z-index:999999;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:20px;backdrop-filter:blur(8px)';
      el.innerHTML = '<div style="width:40px;height:40px;border:4px solid rgba(255,255,255,0.2);border-top-color:#ff2d6f;border-radius:50%;animation:spin 0.8s linear infinite"></div><div style="font-family:Orbitron,sans-serif;color:#f4f7ff;font-size:14px;letter-spacing:3px">' + (text || 'LOADING') + '</div>';
      document.body.appendChild(el);
      var style = document.createElement('style');
      style.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
      document.head.appendChild(style);
    },
    hide: function(){
      var el = document.getElementById('saddiest-loading');
      if (el) el.remove();
    }
  };

  // ─── global error handler ───
  window.addEventListener('error', function(e){
    console.error('[saddiest]', e.message, e.filename, e.lineno);
    if (window.saddiestLoading) window.saddiestLoading.hide();
    if (window.showToast) window.showToast('⚠ Something went wrong', 'error');
  });
  window.addEventListener('unhandledrejection', function(e){
    console.error('[saddiest]', e.reason);
    if (window.saddiestLoading) window.saddiestLoading.hide();
  });

  // ─── network error UI ───
  window.addEventListener('offline', function(){
    if (window.showToast) window.showToast('📴 No internet connection', 'error');
  });
  window.addEventListener('online', function(){
    if (window.showToast) window.showToast('✓ Back online', 'success');
  });
})();

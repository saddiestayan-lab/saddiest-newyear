// error-boundary — safe, no click interception
(function(){
  window.addEventListener('error', function(e){ console.error(e.message); });
  window.addEventListener('unhandledrejection', function(e){ console.error(e.reason); });
})();

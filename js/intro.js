// Decides before first paint whether to play the opening (once per tab session, never with reduced motion).
(function(){
  try{
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    if(sessionStorage.getItem('mx-intro'))return;
    sessionStorage.setItem('mx-intro','1');
  }catch(e){}
  document.documentElement.classList.add('intro');
})();

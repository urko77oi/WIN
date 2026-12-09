/* Botón «Volver» para todas las páginas menos la principal.
   Vuelve a la página anterior de nuestra web (como el botón atrás del navegador)
   o, si se ha entrado directamente, a la portada. No aparece cuando la página
   se ve dentro de una vista previa de nuestra propia web. */
(function(){
  var me=document.currentScript,home=new URL('../index.html',me.src).href;
  try{ if(window.parent!==window && window.parent.document) return; }catch(e){}
  var fromUs=false;
  try{ fromUs=!!document.referrer && new URL(document.referrer).origin===location.origin; }catch(e){}
  var st=document.createElement('style');
  st.textContent='.wdw-back{position:fixed;right:16px;bottom:16px;z-index:9999;display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 18px;border-radius:999px;background:#0b0e1a;color:#fff;font:600 15px Inter,system-ui,sans-serif;text-decoration:none;box-shadow:0 12px 30px -10px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.16);cursor:pointer}'+
    '.wdw-back:hover{background:#ff4d2e}.wdw-back:focus-visible{outline:3px solid #7cc4ff;outline-offset:3px}'+
    '@media(max-width:600px){.wdw-back{right:10px;bottom:10px;min-height:42px;padding:0 14px;font-size:14px}html.has-volver .tmp-pill{bottom:62px!important}}';
  document.head.appendChild(st);
  var a=document.createElement('a');a.className='wdw-back';a.href=home;
  a.innerHTML='<span aria-hidden="true">←</span> Volver';
  a.setAttribute('aria-label',fromUs?'Volver a la página anterior':'Volver a la portada');
  a.addEventListener('click',function(e){ if(fromUs && history.length>1){ e.preventDefault(); history.back(); } });
  function add(){document.body.appendChild(a);document.documentElement.classList.add('has-volver')}
  if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
})();

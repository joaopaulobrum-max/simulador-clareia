/* Maquete: (a) tags de medição só depois da 1ª interação ou 3,5 s; (b) botão fixo de WhatsApp */
(function(){
  var ok=false;
  function tags(){ if(ok)return; ok=true;
    try{ if(window.__carregarFb) window.__carregarFb(); }catch(e){}
    try{ if(window.__carregarGtm) window.__carregarGtm(); }catch(e){}
  }
  ["scroll","pointerdown","keydown","touchstart"].forEach(function(ev){window.addEventListener(ev,tags,{once:true,passive:true})});
  window.addEventListener("load",function(){ setTimeout(tags,3500); });

  document.addEventListener("DOMContentLoaded",function(){
    var z=document.getElementById("zap-fixo"); if(!z)return;
    var v=document.getElementById("visita");
    if("IntersectionObserver" in window && v){
      new IntersectionObserver(function(en){ z.classList.toggle("some",en[0].isIntersecting); },{threshold:.25}).observe(v);
    }
  });
})();

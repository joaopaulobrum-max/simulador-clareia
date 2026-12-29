/* Clareia Barrinha · páginas de conteúdo (menu, WhatsApp e imobiliária parceira) */
(function(){
  var topo=document.querySelector(".topo"),b=document.querySelector(".burger");
  if(topo&&b){
    b.addEventListener("click",function(){var a=topo.classList.toggle("aberto");b.setAttribute("aria-expanded",a);});
    document.querySelectorAll(".gaveta a").forEach(function(a){a.addEventListener("click",function(){topo.classList.remove("aberto");b.setAttribute("aria-expanded",false);});});
  }
  var ZAP="5551998166452",ref="";
  try{var q=new URLSearchParams(location.search);var r=q.get("ref")||q.get("utm_source");if(r)sessionStorage.setItem("clareia-ref",r.slice(0,60));ref=sessionStorage.getItem("clareia-ref")||"";}catch(e){}

  function ligarZap(numero){
    document.querySelectorAll("[data-zap]").forEach(function(a){
      var t=a.getAttribute("data-zap")+(ref?" [origem: "+ref+"]":"");
      a.href="https://wa.me/"+numero+"?text="+encodeURIComponent(t);
      if(!a.dataset.ok){a.dataset.ok=1;a.addEventListener("click",function(){try{window.fbq&&fbq("track","Contact");}catch(_){}try{(window.dataLayer=window.dataLayer||[]).push({event:"whatsapp_click",origem:"pagina"});}catch(_){}});}
    });
  }
  ligarZap(ZAP);

  /* Imobiliária parceira (blog e páginas de conteúdo):
     link com ?ref=<chave> (ou ?imob=<chave>), ou cliente que veio da página da imobiliária nos últimos 30 dias.
     Mostra o logo dela e manda o WhatsApp para ela. A lista de imobiliárias é a mesma da home:
     PARCEIROS em js/home.js (lida daqui, para não manter duas listas). */
  var chave="",loja="",sem=false;
  try{
    var qq=new URLSearchParams(location.search);
    chave=(qq.get("imob")||ref||"").toLowerCase();
    var ml=/^aux-(grp|pdr|imb)(-|$)/.exec(chave);
    if(ml){loja=ml[1];chave="auxiliadora";}else chave=chave.split("-")[0];
    sem=/-sv$/.test(ref)||qq.get("valores")==="0";
    if(!chave){var s=JSON.parse(localStorage.getItem("clareia-parceiro")||"null");if(s&&Date.now()-s.t<30*864e5){chave=s.c;loja=s.l||"";}}
  }catch(e){}
  if(!chave||chave==="clareia")return;
  fetch("/js/home.js",{cache:"no-cache"}).then(function(r){return r.text();}).then(function(js){
    var i=js.indexOf("const PARCEIROS = {"); if(i<0)return;
    var j=js.indexOf("\n};",i); if(j<0)return;
    var lista=new Function("return "+js.slice(i+"const PARCEIROS = ".length,j+2))();
    if(!lista[chave]&&!(qq.get("imob")||qq.get("ref"))){
      try{var s2=JSON.parse(localStorage.getItem("clareia-parceiro")||"null");if(s2&&Date.now()-s2.t<30*864e5){chave=s2.c;loja=s2.l||"";}}catch(e){}
    }
    var p=lista[chave]; if(!p)return;
    var temLoja=!!(loja&&p.lojas&&p.lojas[loja]);
    var base="/"+chave+(temLoja?"/"+loja:"")+(sem?"/sv":"");
    try{localStorage.setItem("clareia-parceiro",JSON.stringify({c:chave,l:loja,t:Date.now()}));if(!ref){ref=loja?"aux-"+loja:chave;sessionStorage.setItem("clareia-ref",ref);}}catch(e){}
    ligarZap(p.zap||ZAP);
    /* links para a home levam à página da imobiliária (a home limpa esquece o parceiro) */
    document.querySelectorAll('a[href^="/#"],a[href="/"]').forEach(function(a){a.setAttribute("href",base+a.getAttribute("href"));});
    /* topo: logo da imobiliária no lugar do Clareia, como na página dela */
    var tl=document.querySelector(".topo .logo");
    if(tl){tl.src=p.logo;tl.alt=p.nome;tl.removeAttribute("width");tl.removeAttribute("height");
      tl.style.cssText="height:"+Math.min(p.h||56,64)+"px;width:auto;max-width:60vw;object-fit:contain";}
    /* rodapé: Clareia + imobiliária lado a lado */
    document.querySelectorAll(".rodape .logo").forEach(function(img){
      var box=document.createElement("span");box.style.cssText="display:inline-flex;align-items:center;gap:14px";
      img.replaceWith(box);box.appendChild(img);
      var e=document.createElement("img");e.src=p.logo;e.alt=p.nome;e.className="logo";
      e.style.cssText="height:"+(p.h?p.h+8:64)+"px;width:auto;max-width:44vw;object-fit:contain";
      box.appendChild(e);
    });
  }).catch(function(){});
})();

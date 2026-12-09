/* Clareia Barrinha · páginas de conteúdo (menu e WhatsApp) */
(function(){
  var topo=document.querySelector(".topo"),b=document.querySelector(".burger");
  if(topo&&b){
    b.addEventListener("click",function(){var a=topo.classList.toggle("aberto");b.setAttribute("aria-expanded",a);});
    document.querySelectorAll(".gaveta a").forEach(function(a){a.addEventListener("click",function(){topo.classList.remove("aberto");b.setAttribute("aria-expanded",false);});});
  }
  var ZAP="5551998166452",ref="";
  try{var q=new URLSearchParams(location.search);var r=q.get("ref")||q.get("utm_source");if(r)sessionStorage.setItem("clareia-ref",r.slice(0,60));ref=sessionStorage.getItem("clareia-ref")||"";}catch(e){}
  document.querySelectorAll("[data-zap]").forEach(function(a){
    var t=a.getAttribute("data-zap")+(ref?" [origem: "+ref+"]":"");
    a.href="https://wa.me/"+ZAP+"?text="+encodeURIComponent(t);
    a.addEventListener("click",function(){try{window.fbq&&fbq("track","Contact");}catch(_){}});
  });
})();

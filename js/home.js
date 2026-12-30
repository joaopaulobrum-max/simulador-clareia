/* Clareia Barrinha · página inicial (rolagem única) */

/* ====== CONFIGURAÇÃO (muda só aqui) ====== */
const EN = document.documentElement.lang === "en";
const CONFIG = {
  zap: "5551998166452",                          // WhatsApp do João (clientes)
  promoAte: "2027-01-10T23:59:59-03:00",         // fim da condição especial do mês (a faixa some sozinha)
  ping: { url:"https://docs.google.com/forms/d/e/1FAIpQLSf-tgRUET4vwoaaylmyX6LCZ3ajyTHoOhdr4oprSdi-77aDwg/formResponse",
          evento:"entry.1173936412", lote:"entry.1007517406" },
  // pedidos feitos nas páginas das imobiliárias: Forms do João + Imobtotal + cópia ao gestor (programa da Escala do Plantão)
  cadastro: "https://script.google.com/macros/s/AKfycbxo5IecVyM33m4xi9BVN6GxUOz5k_HBLpnus2c18lLIu8V9q1Tg4h_FT5fj7wlwTJoV7g/exec"
};

/* Páginas de imobiliárias parceiras: clareiabarrinhasc.com.br/<chave>/ troca o logo e o WhatsApp.
   Exemplo: auxiliadora: { nome:"Auxiliadora Predial", logo:"img/parceiros/auxiliadora.png", zap:"55489..." } */
/* Para esconder os valores dos lotes numa imobiliária: acrescentar  valores:false  na linha dela (sem a chave, mostra). */
const PARCEIROS = {
  auxiliadora: { nome:"Auxiliadora Predial", logo:"/img/parceiros/auxiliadora-claro.svg", zap:"5548991348765", semCaixa:true, lojas:{ grp:{ nome:"Auxiliadora Predial Garopaba", creci:"Auxiliadora Predial · Garopaba" }, pdr:{ nome:"Auxiliadora Predial Praia do Rosa", creci:"Auxiliadora Predial · Praia do Rosa" }, imb:{ nome:"Auxiliadora Predial Imbituba", creci:"Auxiliadora Predial · Imbituba" } } },   // Cássio Bivanco · zap vazio = WhatsApp do João
  villaz:      { nome:"Villaz Negócios Imobiliários", logo:"/img/parceiros/villaz-claro.png", zap:"5548992463532", semCaixa:true },   // WhatsApp (48) 99246-3532 desde 14/12 (antes: Zé Roberto Muniz, 51 99962-6234) ·   // logo do site da Villaz (426 px) em branco, sem quadrado
  costasul:    { nome:"Costa Sul Imóveis",   logo:"/img/parceiros/costasul.svg",     zap:"5548991341213", semCaixa:true },   // WhatsApp da empresa Costa Sul ·   // logo claro (branco + verde), sem quadrado
  soullar:     { nome:"Soul Lar Soluções Imobiliárias", logo:"/img/parceiros/soullar-claro.webp", zap:"5548991885758", semCaixa:true },   // WhatsApp do site deles (48) 99188-5758 · logo creme do site da Soul Lar, sem quadrado · confirmar o gerente
  azenha:      { nome:"Azenha Imóveis", logo:"/img/parceiros/azenha-claro.webp", zap:"5548991686805", semCaixa:true, creci:"Azenha Imóveis · CRECI-SC 2826-J" },   // Azenha Imóveis · Vendas Garopaba, (48) 99168-6805 · número e CRECI confirmados pelo João em 10/12 · logo branco + amarelo, sem quadrado
  ygara:       { nome:"Ygara Imóveis", logo:"/img/parceiros/ygara-claro.webp", zap:"5548991946918", semCaixa:true, creci:"Ygara Imóveis · CRECI-SC 11549J" },   // site deles (ygaraimobiliaria.com.br): (48) 99194-6918, CRECI 11549J · SC-434, 2525, Km 14 · logo branco do site deles, sem quadrado · confirmar o gerente
  one:         { nome:"ONE Imóveis de Luxo", logo:"/img/parceiros/one-claro.png?v=2", zap:"5551926340720", semCaixa:true, h:100, topo:124 },   // site deles (oneluxo.com.br): WhatsApp +55 51 92634-0720 (Porto Alegre) · logo dourado vertical (alto), por isso h = altura própria · CRECI não consta no site: não inventar
  litoral:     { nome:"Litoral Imóveis Class", logo:"/img/parceiros/litoral-claro.png", zap:"5551999945341", semCaixa:true, h:66 },   // Laisa Brum (Atlântida, Xangri-Lá) · logo empilhado (alto), por isso h = altura própria no topo
  carol:       { nome:"Carol Scorsin · Corretora de Imóveis", logo:"/img/parceiros/carol.png?v=6", zap:"5548996295888", semCaixa:true, h:68, topo:100, creci:"Carol Scorsin · CRECI-SC 42318F" },   // Carol Scorsin (CRECI-SC 42318F) · logo roxo sobre fundo creme já embutido na imagem
  mne:         { nome:"Meu Novo Endereço", logo:"/img/parceiros/mne-claro.svg", zap:"", semCaixa:true, h:34, semCorretor:true }   // site do João (Imobtotal) · zap vazio = WhatsApp do João
};

/* A imobiliária fica lembrada neste aparelho por 30 dias: se o cliente voltar depois pela home
   (Google, endereço digitado), continua vendo o logo e o WhatsApp dela. O último link usado vale.
   Para limpar: abrir clareiabarrinhasc.com.br/?imob=clareia */
const PARC_KEY = "clareia-parceiro", PARC_DIAS = 30;
const parceiro = (() => {
  const q = new URLSearchParams(location.search);
  const daUrl = (location.pathname.split("/").filter(Boolean)[0] || q.get("imob") || "").toLowerCase();
  try{
    if(PARCEIROS[daUrl]){ localStorage.setItem(PARC_KEY, JSON.stringify({ c:daUrl, t:Date.now() })); return { chave:daUrl, ...PARCEIROS[daUrl] }; }
    if(daUrl === "clareia"){ localStorage.removeItem(PARC_KEY); sessionStorage.removeItem("clareia-ref"); return null; }
    localStorage.removeItem(PARC_KEY);   // 05/12: o endereço limpo nunca mostra logo de imobiliária
  }catch(e){}
  return PARCEIROS[daUrl] ? { chave:daUrl, ...PARCEIROS[daUrl] } : null;
})();
/* LOJA da imobiliária: /auxiliadora/pdr/ (ou link com ?ref=aux-pdr-...) identifica a loja; o WhatsApp continua o do Cássio. */
const LOJA = (()=>{
  if(!parceiro || !parceiro.lojas) return "";
  const u = (location.pathname.split("/").filter(Boolean)[1] || "").toLowerCase();
  if(parceiro.lojas[u]) return u;
  const m = /^aux-(grp|pdr|imb)(-|$)/.exec(new URLSearchParams(location.search).get("ref") || "");
  return m ? m[1] : "";
})();
if(LOJA) Object.assign(parceiro, parceiro.lojas[LOJA]);
/* VALORES DOS LOTES nesta página: cada imobiliária escolhe (PARCEIROS[chave].valores = false esconde).
   Sem a chave, mostra. Também dá para forçar num link: ?valores=0 (esconde) ou ?valores=1 (mostra); vale na visita. */
const VALORES = (()=>{
  if(location.pathname.split("/").filter(Boolean).slice(1).some(x => x === "sv" || x === "sem-valor")) return false;   // /<imob>/sv/ (ou /sem-valor/, antigo) = versão sem valores (teste A/B)
  try{
    const q = new URLSearchParams(location.search).get("valores");
    if(q === "0" || q === "1") sessionStorage.setItem("clareia-valores", q);
    const g = sessionStorage.getItem("clareia-valores");
    if(g) return g === "1";
  }catch(e){}
  return !(parceiro && parceiro.valores === false);
})();
if(!VALORES){
  document.addEventListener("DOMContentLoaded", () => {
    const quem = parceiro ? parceiro.nome : "o Clareia";
    const lead = document.querySelector("#lotes .lead");
    if(lead) lead.textContent = "Restam 16. Toque em um dos lotes destacados no mapa: a planta e as medidas aparecem logo abaixo. A condição de pagamento está logo abaixo; o valor de cada lote, você combina com " + quem + " pelo WhatsApp.";
    /* a condição de pagamento (percentuais) fica à mostra; só o valor dos lotes some */
    const fp = document.getElementById("faixa-promo"); if(fp) fp.style.display = "none";
  });
}
const ZAP = parceiro?.zap || CONFIG.zap;
/* flyer exposto em cada estabelecimento: o QR (?ref=) escolhe o WhatsApp que atende (sem entrada = o da imobiliária) */
const ZAP_PONTO = { "villaz-zangabai":"5548991598998" };
const zapDaVisita = () => ZAP_PONTO[refAtual().replace(/-sv$/,"")] || ZAP;
const waLink = txt => `https://wa.me/${zapDaVisita()}?text=${encodeURIComponent(txt)}`;

/* de onde veio (anúncio, corretor): ?ref= / ?utm_source= ficam guardados nesta visita */
(function(){
  try{
    const q = new URLSearchParams(location.search);
    const r = q.get("ref") || q.get("utm_source") || (parceiro ? (LOJA ? "aux-" + LOJA : parceiro.chave) : "");
    if(r) sessionStorage.setItem("clareia-ref", (r.replace(/-sv$/,"") + (VALORES ? "" : "-sv")).slice(0,60));   // -sv = versão sem valor (separa os resultados do teste)
  }catch(e){}
})();
const refAtual = () => { try{ return sessionStorage.getItem("clareia-ref")||""; }catch(e){ return ""; } };

function ping(evento, extra){
  if(!CONFIG.ping.url) return;
  const b = new URLSearchParams();
  b.append(CONFIG.ping.evento, evento);
  b.append(CONFIG.ping.lote, extra||"");
  try{ fetch(CONFIG.ping.url,{method:"POST",mode:"no-cors",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:b}); }catch(e){}
}
ping(EN?"site:home-en":"site:home", refAtual());

/* topo: sem logo do Clareia (ele já está grande no centro); na página do parceiro, o logo do parceiro no canto */
(function(){
  const topoLogo = document.querySelector(".topo .logo"); if(!topoLogo) return;
  if(!parceiro){ topoLogo.classList.add("so-rolando"); return; }
  if(parceiro.topo) document.documentElement.style.setProperty('--h-header', parceiro.topo + 'px');
  topoLogo.src = parceiro.logo; topoLogo.alt = parceiro.nome;
  topoLogo.removeAttribute("width"); topoLogo.removeAttribute("height");
  topoLogo.style.cssText = parceiro.semCaixa
    ? "height:"+(parceiro.h||56)+"px;width:auto;max-width:60vw;object-fit:contain"
    : "background:#F4EEE3;padding:7px 10px;border-radius:2px;height:46px;width:auto;max-width:60vw;object-fit:contain";
})();

/* rodapé: Clareia + parceiro lado a lado */
if(parceiro){
  document.querySelectorAll(".rodape .logo").forEach(img => {
    const box = document.createElement("span");
    box.style.cssText = "display:inline-flex;align-items:center;gap:14px";
    img.replaceWith(box); box.appendChild(img);
    const p = document.createElement("img");
    p.src = parceiro.logo; p.alt = parceiro.nome; p.className = "logo";
    const alt = img.closest(".rodape") ? 52 : 40;
    p.style.cssText = parceiro.semCaixa
      ? "height:" + (parceiro.h ? parceiro.h + 8 : alt + 12) + "px;width:auto;max-width:44vw;object-fit:contain"
      : "background:#F4EEE3;padding:7px 10px;border-radius:2px;height:" + alt + "px;width:auto;max-width:44vw;object-fit:contain";
    box.appendChild(p);
  });
}

/* rodapé: nome e CRECI do corretor autônomo */
if(parceiro && parceiro.creci){
  document.querySelectorAll(".rodape .wrap").forEach(w => {
    const t = document.createElement("p");
    t.textContent = parceiro.creci;
    t.style.cssText = "margin:14px 0 0;font-size:13px;letter-spacing:.06em;opacity:.8";
    const n = w.querySelector("nav"); n ? w.insertBefore(t, n) : w.appendChild(t);
  });
}

/* página da imobiliária: "Área do corretor" (com senha) no menu, na gaveta e no rodapé */
if(parceiro && !parceiro.semCorretor){
  const url = "/" + parceiro.chave + (LOJA ? "/" + LOJA : "") + "/corretor/";
  document.querySelectorAll("a.corretor").forEach(a => { a.href = url; a.textContent = "Área do corretor"; });
  document.querySelectorAll(".rodape nav").forEach(nav => {
    const a = document.createElement("a"); a.href = url; a.textContent = "Área do corretor";
    nav.appendChild(a);
  });
}

/* "Login" no topo (todas as páginas): na página da imobiliária leva à área dela; na principal, à tela de senha */
(function(){
  const dest = (parceiro && !parceiro.semCorretor) ? "/" + parceiro.chave + (LOJA ? "/" + LOJA : "") + "/corretor/" : "/login/";
  const st = document.createElement("style");
  st.textContent = ".topo .menu a.login{border:1px solid currentColor;padding:7px 14px;border-radius:2px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;opacity:.9}"
    + ".gaveta a.login{color:var(--laranja)}"
    + ".barra-corretor{position:fixed;left:0;right:0;bottom:0;z-index:60;background:#273B3D;color:#F4EEE3;font:14px/1.3 Nexa,Jost,system-ui,sans-serif;padding:9px 14px;display:flex;gap:10px 14px;align-items:center;justify-content:center;flex-wrap:wrap}"
    + ".barra-corretor a{color:#FAA61A}"
    /* a faixa não pode cobrir o botão do WhatsApp nem a barra de botões: tudo sobe a altura dela */
    + ".tem-barra-corretor .barra,.tem-barra-corretor .zap-fixo{margin-bottom:var(--bc,0px)}.tem-barra-corretor body{margin-bottom:var(--bc,0px)}";
  document.head.appendChild(st);
  document.querySelectorAll(".topo .menu, .gaveta").forEach(nav => {
    const a = document.createElement("a"); a.className = "login"; a.href = dest; a.textContent = "Login";
    nav.appendChild(a);
  });
  /* corretor já logado nesta imobiliária: faixa mostrando a versão que está vendo e atalho para trocar */
  if(parceiro && !parceiro.semCorretor){
    let logado = false; try{ logado = !!localStorage.getItem("clareia-corretor-" + parceiro.chave + (LOJA ? "-" + LOJA : "")); }catch(e){}
    if(logado){
      const sv = !VALORES;
      const b = document.createElement("div"); b.className = "barra-corretor";
      b.innerHTML = "<span>Você está logado como corretor. Esta é a versão <b>" + (sv ? "sem valor" : "com valor") + "</b>.</span>"
        + '<a href="/' + parceiro.chave + (LOJA ? "/" + LOJA : "") + (sv ? "/" : "/sv/") + '">Ver ' + (sv ? "com valor" : "sem valor") + '</a>'
        + '<a href="/' + parceiro.chave + (LOJA ? "/" + LOJA : "") + '/corretor/#links">Links e escolha de valores</a>';
      document.body.appendChild(b);
      const raiz = document.documentElement, sobe = () => raiz.style.setProperty("--bc", b.offsetHeight + "px");
      raiz.classList.add("tem-barra-corretor"); sobe(); addEventListener("resize", sobe);
      if(document.fonts) document.fonts.ready.then(sobe);
    }
  }
})();

/* menu */
(function(){
  const topo = document.querySelector(".topo"); if(!topo) return;
  const burger = document.querySelector(".burger");
  const marca = () => topo.classList.toggle("solido", scrollY > 40);
  marca(); addEventListener("scroll", marca, {passive:true});
  burger.addEventListener("click", ()=>{
    const ab = topo.classList.toggle("aberto");
    burger.setAttribute("aria-expanded", ab);
  });
  document.querySelectorAll(".gaveta a").forEach(a=>a.addEventListener("click",()=>{ topo.classList.remove("aberto"); burger.setAttribute("aria-expanded", false); }));
})();

/* revelar ao rolar */
(function(){
  const els = document.querySelectorAll(".rev");
  if(!("IntersectionObserver" in window)){ els.forEach(e=>e.classList.add("vis")); return; }
  const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("vis"); io.unobserve(e.target);} }),{threshold:.12});
  els.forEach(e=>io.observe(e));
})();

/* faixa da condição do mês */
(function(){
  const f = document.getElementById("faixa-promo"); if(!f) return;
  const fim = new Date(CONFIG.promoAte);
  f.hidden = !(Date.now() <= fim.getTime());
  const d = document.getElementById("promo-data");
  if(d) d.textContent = fim.toLocaleDateString(EN?"en-US":"pt-BR",EN?{day:"numeric",month:"long",timeZone:"America/Sao_Paulo"}:{day:"2-digit",month:"2-digit",timeZone:"America/Sao_Paulo"});
})();

/* formulário de visita → WhatsApp */
(function(){
  const form = document.getElementById("form-visita"); if(!form) return;
  const campoCor = document.getElementById("campo-corretor");
  form.querySelectorAll("[name=atendido]").forEach(r=>r.addEventListener("change",()=>{
    campoCor.hidden = form.atendido.value !== "sim";
    if(!campoCor.hidden) form.corretor.focus();
  }));
  const erro = document.getElementById("erro");
  if(parceiro && !EN){
    const av = document.createElement("p");
    av.style.cssText = "font-size:.78rem;opacity:.75;margin:10px 0 0;line-height:1.4";
    av.textContent = `Ao enviar, seu nome e WhatsApp vão para a ${parceiro.nome} e para o Clareia Barrinha, só para atender o seu pedido.`;
    form.appendChild(av);
  }
  form.addEventListener("submit", e=>{
    e.preventDefault(); erro.textContent = "";
    const f = new FormData(form);
    if(f.get("site")) return;
    const nome = (f.get("nome")||"").trim();
    const zap = (f.get("zap")||"").replace(/\D/g,"");
    const atendido = f.get("atendido");
    const corretor = (f.get("corretor")||"").trim();
    if(nome.length < 3){ erro.textContent = EN?"Please tell us your name.":"Conta pra gente o seu nome."; form.nome.focus(); return; }
    if(zap.length < 10 || zap.length > 15){ erro.textContent = EN?"Please check your WhatsApp number, with country code.":"Confere o WhatsApp com DDD, por favor."; form.zap.focus(); return; }
    if(!atendido){ erro.textContent = EN?"Please tell us if you are already working with a broker.":"Marque se você já está sendo atendido por um corretor."; return; }
    if(atendido === "sim" && corretor.length < 2){ erro.textContent = EN?"What is your broker's name?":"Qual o nome do seu corretor?"; form.corretor.focus(); return; }
    const quando = f.get("quando");
    const ref = refAtual();
    let msg;
    if(EN){
      msg = `Hello! I'm ${nome} and I saw the Clareia website. I'd like to schedule a visit`;
      msg += quando ? ` (${quando.toLowerCase()}).` : ".";
      if(atendido === "sim") msg += ` I'm already working with broker ${corretor}.`;
      msg += ` My WhatsApp: ${f.get("zap").trim()}.`;
    } else {
    msg = `Olá! Sou ${nome} e vi o site do Clareia${parceiro ? ` (página da ${parceiro.nome})` : ""}. Quero agendar uma visita`;
    msg += quando ? ` (${quando.toLowerCase()}).` : ".";
    if(atendido === "sim") msg += ` Já estou sendo atendido pelo corretor ${corretor}.`;
    msg += ` Meu WhatsApp: ${f.get("zap").trim()}.`;
    }
    if(ref) msg += ` [origem: ${ref}]`;
    ping("site:pedido-visita", (atendido==="sim"?"corretor:"+corretor:"sem corretor") + (ref?" | "+ref:""));
    if(parceiro){
      try{ fetch(CONFIG.cadastro, { method:"POST", mode:"no-cors", keepalive:true, body: JSON.stringify({
        acao:"cliente", canal:"site", imo:parceiro.chave, nome, celular:f.get("zap").trim(),
        corretor: atendido==="sim" ? corretor : "", origem:(ref||parceiro.chave).slice(0,20), quando: quando||"",
        id:(Date.now().toString(36)+Math.random().toString(36).slice(2,10)) }) }); }catch(_){}
    }
    try{ window.fbq && fbq("track","Lead"); }catch(_){}
    try{ (window.dataLayer=window.dataLayer||[]).push({event:"generate_lead", origem:(ref||(parceiro?parceiro.chave:"direto")), imobiliaria:(parceiro?parceiro.chave:"")}); }catch(_){}
    setTimeout(()=>{ location.href = waLink(msg); }, 250);
  });
})();

/* botões de WhatsApp */
document.querySelectorAll("[data-zap]").forEach(a=>{
  const ref = refAtual();
  let txt = a.dataset.zap || (EN?"Hello! I saw the Clareia website and would like to know more.":"Olá! Vi o site do Clareia e quero saber mais.");
  if(parceiro && !EN) txt = txt.replace("Vi o site do Clareia", `Vim pela página do Clareia Barrinha (${parceiro.nome})`);
  a.href = waLink(txt + (ref ? ` [origem: ${ref}]` : ""));
  a.addEventListener("click", ()=>{
    ping("site:whatsapp", ref || "direto");
    try{ window.fbq && fbq("track","Contact"); }catch(_){}
    try{ (window.dataLayer=window.dataLayer||[]).push({event:"whatsapp_click", origem:(ref||"direto"), imobiliaria:(parceiro?parceiro.chave:"")}); }catch(_){}
  });
});

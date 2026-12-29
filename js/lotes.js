/* Clareia Barrinha · mapa de lotes da home (clique no mapa → ficha logo abaixo)
   A cada tabela nova: trocar DISP (valores), MENSAIS (quantidade de mensais), MES e, se houver, PROMO e PROMO_ATE. */
(function(){
const EN = document.documentElement.lang==="en";
const LOC = EN?"en-US":"pt-BR";
const MES = EN?"December 2026":"dezembro de 2026";
const MENSAIS = 10;
const PROMO_ATE = EN?"January 10":"10/01";
/* tabela dez/2026: lote,quadra,área,valor,entrada3x,mensal,anual,entrega,parcela36x */
const DISP=[[2,"A",450.77,1809000,150750,39798,325620,126630,16823.71],[4,"A",454.96,1820000,151666.67,40040,327600,127400,16926.01],[10,"A",469.30,1874000,156166.67,41228,337320,131180,17428.21],[12,"A",456.66,1936000,161333.33,42592,348480,135520,18004.81],[16,"A",528.28,2239000,186583.33,49258,403020,156730,20822.72],[25,"C",455.34,1926000,160500,42372,346680,134820,17911.81],[26,"C",540.00,2601000,216750,57222,468180,182070,24189.32],[27,"C",526.45,2529000,210750,55638,455220,177030,23519.72],[48,"E",642.54,2205000,183750,48510,396900,154350,20506.51],[49,"E",508.37,2445000,203750,53790,440100,171150,22738.52],[51,"F",454.55,1926000,160500,42372,346680,134820,17911.81],[60,"F",482.40,2039000,169916.67,44858,367020,142730,18962.71],[61,"F",538.50,2280000,190000,50160,410400,159600,21204.02],[63,"F",501.06,2122000,176833.33,46684,381960,148540,19734.61],[69,"G",578.92,2445000,203750,53790,440100,171150,22738.52],[70,"G",548.88,2320000,193333.33,51040,417600,162400,21576.02]];
/* condição especial: lote -> valor (mesma estrutura de pagamento da tabela) */
const PROMO={2:1430000,4:1500000,25:1530000};
/* reservados: aparecem em amarelo no mapa, sem ficha */
const RESERVADOS=[24];
/* medidas da planta de implantação: frente, fundos, lateral, lateral */
const MED={2:["16,20 m","17,65 m|divisa do condomínio","26,12 m|lote 1","27,33 m|lote 3"],4:["15,02 m","15,05 m|divisa do condomínio","29,24 m|lote 3","31,58 m|lote 5"],10:["15,03 m","13,63 m|divisa do condomínio","33,44 m|lote 9","32,13 m|lote 11"],12:["15,03 m","16,48 m|divisa do condomínio","30,18 m|lote 11","28,12 m|lote 13"],16:["15,02 m","23,06 m|divisa do condomínio","26,32 m|lote 15","30,00 m|lote 17"],24:["18,02 m","12,01 m|vegetação preservada","30,00 m|esquina com área verde","30,00 m|lote 25"],25:["18,35 m","12,00 m|vegetação preservada","30,00 m|lote 24","30,00 m|lote 26"],26:["24,00 m","12,00 m|vegetação preservada","30,00 m|lote 25","30,00 m|lote 27"],27:["23,09 m","12,00 m|vegetação preservada","30,00 m|lote 26","30,00 m|lote 28"],35:["30,17 m","formato irregular|fim de rua","27,67 m|lote 34","26,13 m de vegetação preservada|mais 13,54 m de área verde"],48:["41,18 m","50,49 m|divisa do condomínio","25,06 m|lote 47","formato em cunha|sem segundo vizinho"],49:["25,51 m","12,13 m|vegetação preservada","27,00 m|lote 50","27,50 m|área verde"],51:["20,53 m","13,14 m|vegetação preservada","27,00 m|lote 50","27,00 m|lote 52"],60:["19,90 m","12,12 m|vegetação preservada","28,43 m|lote 59","32,30 m|lote 61"],61:["20,28 m","12,12 m|vegetação preservada","32,30 m|lote 60","33,92 m|lote 62"],63:["20,05 m","12,12 m|vegetação preservada","32,96 m|lote 62","29,53 m|lote 64"],69:["15,00 m","24,68 m|vegetação preservada","29,01 m|lote 68","29,12 m|lote 70"],70:["15,00 m","23,40 m|vegetação preservada","29,12 m|lote 69","27,89 m|lote 71"]};
/* posição de cada lote no mapa do book (% da largura, % da altura) */
const POS="1:93.92,10.86;2:93.25,15.62;3:92.75,20.44;4:92.15,24.72;5:91.50,29.10;6:90.82,33.16;7:90.45,37.44;8:90.21,41.61;9:89.76,45.83;10:89.36,49.96;11:89.04,54.54;12:89.23,58.81;13:88.87,63.40;14:88.50,68.54;15:88.09,73.78;16:87.57,79.00;17:85.89,84.08;18:82.48,88.18;19:78.34,58.71;20:76.51,54.01;21:73.74,50.17;22:69.88,46.89;23:65.08,45.09;24:82.55,14.25;25:82.22,18.42;26:80.48,23.00;27:77.06,26.82;28:72.92,28.23;29:69.24,29.73;30:65.52,30.85;31:61.44,32.19;32:57.44,34.00;33:54.08,36.51;34:42.63,62.62;35:44.80,67.93;36:43.26,80.43;37:39.99,78.11;38:36.73,75.64;39:33.63,73.22;40:30.72,70.80;41:27.46,68.96;42:24.09,66.69;43:20.62,63.78;44:17.26,60.62;45:13.74,57.26;46:10.67,53.40;47:8.17,49.40;48:5.90,44.12;49:41.03,52.56;50:36.67,54.33;51:32.23,54.75;52:27.92,54.12;53:24.00,51.87;54:20.70,48.67;55:18.03,44.74;56:15.59,40.46;57:13.44,36.30;58:12.36,31.69;59:12.47,26.91;60:13.42,22.24;61:15.24,17.93;62:18.36,14.67;63:22.13,12.78;64:26.23,11.85;65:30.52,12.17;66:36.48,11.96;67:40.72,12.06;68:44.75,12.91;69:49.04,14.36;70:54.23,14.04;71:58.49,11.64;72:62.81,9.08";

const VAL = (typeof VALORES==="undefined") ? true : VALORES;   // false = esconder os valores (escolha da imobiliária, ver home.js)
const QUEM = (typeof parceiro!=="undefined" && parceiro) ? parceiro.nome : "o Clareia";
const mapa=document.getElementById("lt-mapa"), ficha=document.getElementById("lt-ficha");
if(!mapa||!ficha) return;
const brl=v=>"R$ "+v.toLocaleString(LOC,{minimumFractionDigits:2,maximumFractionDigits:2});
const brl0=v=>"R$ "+Math.round(v).toLocaleString(LOC);
const pct=(de,por)=>((de-por)/de*100).toFixed(1).replace(".",EN?".":",")+"%";
const m2=v=>v.toLocaleString(LOC,{minimumFractionDigits:2,maximumFractionDigits:2})+" m²";
const price36=pv=>pv*0.01/(1-Math.pow(1.01,-36));
const LOTE={};
DISP.forEach(([n,q,a,v,e3,men,an,en,p36])=>{const pr=PROMO[n]||0;
  LOTE[n]=pr?{n,q,a,de:v,v:pr,promo:true,e3:pr*.25/3,men:pr*.22/MENSAIS,an:pr*.18,en:pr*.07,p36:price36(pr*.28)}:{n,q,a,v,e3,men,an,en,p36}});
const TR=[["26,13 m de vegetação preservada","26.13 m of preserved vegetation"],["mais 13,54 m de área verde","plus 13.54 m of green area"],["esquina com área verde","corner with green area"],["divisa do condomínio","condominium boundary"],["vegetação preservada","preserved vegetation"],["formato irregular","irregular shape"],["fim de rua","end of street"],["formato em cunha","wedge shape"],["sem segundo vizinho","no second neighbor"],["área verde","green area"],["lote ","lot "]];
const tr=t=>{if(!EN)return t;TR.forEach(([a,b])=>{t=t.split(a).join(b)});return t.replace(/(\d+),(\d\d) m/g,"$1.$2 m")};
const med=s=>{const [a,b]=s.split("|");return tr(a)+(b?`<small>${tr(b)}</small>`:"")};
const pv=v=>VAL?", "+brl0(v):"";
/* a mensagem do lote leva o nome da imobiliária/loja e a origem, como os outros botões */
const marcar=txt=>{
  try{
    if(typeof parceiro!=="undefined" && parceiro) txt=txt.replace("Vi o site do Clareia","Vim pela página do Clareia Barrinha ("+parceiro.nome+")");
    const ref=(typeof refAtual==="function")?refAtual():"";
    if(ref) txt+=" [origem: "+ref+"]";
  }catch(e){}
  return txt;
};
const zapLink=txt=>(typeof waLink==="function")?waLink(marcar(txt)):"https://wa.me/5551998166452?text="+encodeURIComponent(txt);

POS.split(";").forEach(s=>{
  const [n,xy]=s.split(":");const [x,y]=xy.split(",");const l=LOTE[+n];
  const el=document.createElement(l?"button":"span");
  el.style.left=x+"%";el.style.top=y+"%";
  if(l){el.type="button";el.className="lt-pino"+(l.promo?" promo":"");el.dataset.lote=n;el.textContent=String(n).padStart(2,"0");
    el.setAttribute("aria-label",(EN?`${el.textContent}, lot ${l.q}${n}, ${l.promo?"special offer":"available"}, ${m2(l.a)}${pv(l.v)}`:`${el.textContent}, lote ${l.q}${n}, ${l.promo?"condição especial":"disponível"}, ${m2(l.a)}${pv(l.v)}`))}
  else if(RESERVADOS.includes(+n)){el.className="lt-res";el.textContent=n;el.title=EN?"Reserved":"Reservado";el.setAttribute("role","img");el.setAttribute("aria-label",(EN?"Lot "+n+", reserved":"Lote "+n+", reservado"))}
  else{el.className="lt-vend";el.setAttribute("aria-hidden","true")}
  mapa.appendChild(el);
});

let RATE=null;
function fx(){
  if(!EN) return;
  document.querySelectorAll(".lt-fx").forEach(e=>{
    if(!RATE){e.hidden=true;return;}
    const v=+e.dataset.brl, f=n=>Math.round(n/1000)*1000;
    e.hidden=false;
    e.textContent="≈ US$ "+f(v*RATE.USD).toLocaleString("en-US")+"  ·  ≈ € "+f(v*RATE.EUR).toLocaleString("en-US")+" at today's exchange rate (indicative only)";
  });
}
if(EN){
  try{ fetch("https://open.er-api.com/v6/latest/BRL").then(r=>r.json()).then(d=>{ if(d&&d.rates&&d.rates.USD&&d.rates.EUR){ RATE={USD:d.rates.USD,EUR:d.rates.EUR}; fx(); } }).catch(()=>{}); }catch(e){}
}
function abrir(n,rolar){
  const x=LOTE[n];if(!x)return;
  mapa.querySelectorAll(".lt-pino").forEach(p=>p.classList.toggle("sel",+p.dataset.lote===n));
  const [fr,fu,l1,l2]=MED[n];
  const msg=EN?`Hello! I saw the Clareia website and would like to know lot ${x.q}${x.n} (${m2(x.a)}${pv(x.v)}${x.promo?", special offer":""}).`:`Olá! Vi o site do Clareia e quero conhecer o lote ${x.q}${x.n} (${m2(x.a)}${pv(x.v)}${x.promo?" na condição especial":""}).`;
  const L=EN?{pl:"Floor plan of lot",pl2:"with the measurements of each boundary.",circ:"The circle marks the lot ID.",lot:"Lot",esp:"Special offer until ",disp:"Available",blk:"Block",fr:"Street frontage",fu:"Rear",la:"Side",area:"Private area",m2:"Price per m²",tab:"List price",esp2:"Special offer",val:"Lot price",below:"below list price",cond:"Direct payment plan with the developer",ent:"Down payment 25%",men:"Monthly until delivery 22%",anu:"Annual installment 18%",entr:"On delivery 7%",fin:"Direct financing 28%, with interest",cta:"I want to see this lot",nota:`Price list of ${MES}, adjusted monthly by the INCC (Brazilian construction cost index). The 36 installments include 1% monthly interest.${x.promo?" Special offer valid until "+PROMO_ATE+", 2027.":""} All prices in Brazilian reais (BRL). Measurements per the preliminary site plan, subject to registration. A reservation is a priority request, confirmed after the developer's review.`}:{pl:"Planta do lote",pl2:"com as medidas de cada divisa.",circ:"O círculo marca a identificação do lote.",lot:"Lote",esp:"Condição especial até ",disp:"Disponível",blk:"Quadra",fr:"Frente para a rua",fu:"Fundos",la:"Lateral",area:"Área privativa",m2:"Valor por m²",tab:"Valor de tabela",esp2:"Na condição especial",val:"Valor do lote",below:"abaixo da tabela",cond:"Condição direta com a loteadora",ent:"Entrada 25%",men:"Mensais até a entrega 22%",anu:"Parcela anual 18%",entr:"Na entrega 7%",fin:"Financiamento direto 28%, com juros",cta:"Quero conhecer este lote",nota:`Tabela de ${MES}, reajustada todo mês pelo INCC. As 36 parcelas incluem juros de 1% ao mês.${x.promo?" Condição especial válida até "+PROMO_ATE+"/2027.":""} Medidas conforme a planta de implantação (material preliminar), sujeitas ao registro. A reserva é uma solicitação de prioridade, confirmada depois da análise da loteadora.`};
  ficha.innerHTML=`
    <figure class="lt-planta">
      <div class="lt-quadro"><img src="/img/lotes/lote-${n}.jpg" alt="${L.pl} ${x.q}${n}" width="920" height="768"><span class="lt-alvo" aria-hidden="true"></span></div>
      <figcaption>${L.pl} ${x.q}${n}, ${L.pl2} ${L.circ}</figcaption>
    </figure>
    <div class="lt-info">
      <div class="lt-cab"><h3>${L.lot} ${x.q}${n}</h3><span class="lt-estado${x.promo?" esp":""}">${x.promo?L.esp+PROMO_ATE+` <b class="off-q">${Math.round((x.de-x.v)/x.de*100)}% off</b>`:L.disp}</span></div>
      <p class="lt-sub">${L.blk} ${x.q} · ${m2(x.a)}</p>
      <dl class="lt-dados">
        <div><dt>${L.fr}</dt><dd>${med(fr)}</dd></div>
        <div><dt>${L.fu}</dt><dd>${med(fu)}</dd></div>
        <div><dt>${L.la}</dt><dd>${med(l1)}</dd></div>
        <div><dt>${L.la}</dt><dd>${med(l2)}</dd></div>
        <div><dt>${L.area}</dt><dd>${m2(x.a)}</dd></div>
        ${VAL?`<div><dt>${L.m2}</dt><dd>${brl0(x.v/x.a)}</dd></div>`:""}
      </dl>
      ${VAL?`<div class="lt-valor">${x.promo?`<span>${L.tab}</span><s>${brl0(x.de)}</s><span>${L.esp2}</span>`:`<span>${L.val}</span>`}<b>${brl0(x.v)}</b>${EN?`<small class="lt-fx" data-brl="${x.v}"></small>`:""}${x.promo?`<em>${brl0(x.de-x.v)} ${L.below} · ${pct(x.de,x.v)} ${EN?"off":"de desconto"}</em>`:""}</div>`:`<div class="lt-valor"><span>${EN?"Price and payment plan":"Valor e condição de pagamento"}</span><b style="font-size:20px;line-height:1.3">${EN?"Ask "+QUEM+" on WhatsApp":"Combine com "+QUEM+" pelo WhatsApp"}</b></div>`}
      ${VAL?`
      <div>
        <p class="lt-rot">${L.cond}</p>
        <ul class="lt-fluxo">
          <li><span>${L.ent}</span><b>3x ${brl(x.e3)}</b></li>
          <li><span>${L.men}</span><b>${MENSAIS}x ${brl(x.men)}</b></li>
          <li><span>${L.anu}</span><b>1x ${brl(x.an)}</b></li>
          <li><span>${L.entr}</span><b>1x ${brl(x.en)}</b></li>
          <li><span>${L.fin}</span><b>36x ${brl(x.p36)}</b></li>
        </ul>
      </div>
      `:""}
      <div class="acoes" style="margin-top:0"><a class="btn" href="${zapLink(msg)}" target="_blank" rel="noopener">${L.cta}</a></div>
      <p class="lt-nota">${VAL?L.nota:(EN?"Measurements per the preliminary site plan, subject to registration. A reservation is a priority request, confirmed after the developer's review.":"Medidas conforme a planta de implantação (material preliminar), sujeitas ao registro. A reserva é uma solicitação de prioridade, confirmada depois da análise da loteadora.")}</p>
    </div>`;
  fx();
  if(typeof ping==="function"&&rolar) ping("site:lote", x.q+x.n);
  if(rolar) ficha.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"});
}
mapa.addEventListener("click",e=>{const b=e.target.closest("[data-lote]");if(b)abrir(+b.dataset.lote,true)});
abrir(2,false);
})();

/* Área do corretor — clareiabarrinhasc.com.br/<imobiliaria>/corretor/
   Cada página define window.AREA = { chave, nome, logo, cofre:{salt,iv,dados} }.
   O conteúdo (endereço da escala da imobiliária) vem CRIPTOGRAFADO (AES-GCM, chave tirada da senha).
   Senha: sem diferença entre maiúscula/minúscula, acento ou espaço. Gerado por gerar-corretor.mjs. */
(function () {
  "use strict";
  var A = window.AREA || {};
  var GERAL = A.chave === "corretores";                       // acesso geral: sem imobiliária (página /corretor/)
  var HOME = GERAL ? "/" : "/" + A.chave + (A.loja ? "/" + A.loja : "") + "/";
  var GUARDA = "clareia-corretor-" + A.chave + (A.loja ? "-" + A.loja : "");   // cada loja tem a sua senha
  // formulário da solicitação de prioridade (reserva), igual ao da tabela; efetivação sujeita à análise da Barraleve
  var FORM_PRIORIDADE = "https://forms.gle/ReutmvcE3A3dWbh27";

  var css = `
  :root{--fundo:#2B4042;--barra:#273B3D;--laranja:#FAA61A;--creme:#F4EEE3;--texto:#F4EEE3}
  *{box-sizing:border-box}
  html,body{margin:0;height:100%;background:var(--fundo);color:var(--texto);font-family:Jost,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
  a{color:inherit}
  .porta{min-height:100%;display:flex;align-items:center;justify-content:center;padding:32px 16px}
  .cx{width:100%;max-width:380px;text-align:center}
  .logos{display:flex;align-items:center;justify-content:center;gap:18px;flex-wrap:wrap;margin-bottom:28px}
  .logos img{height:44px;width:auto;max-width:44vw;object-fit:contain}
  .logos .sep{width:1px;height:36px;background:rgba(244,238,227,.35)}
  h1{font-weight:500;font-size:13px;letter-spacing:.22em;text-transform:uppercase;margin:0 0 6px;color:var(--laranja)}
  h2{font-family:"Lunema",Georgia,serif;font-weight:600;font-size:34px;margin:0 0 22px;line-height:1.1}
  label{display:block;text-align:left;font-size:14px;margin:0 0 6px;opacity:.85}
  input{width:100%;font:inherit;font-size:17px;padding:13px 14px;border:1px solid rgba(244,238,227,.35);background:rgba(0,0,0,.15);color:var(--texto);border-radius:2px;outline:none}
  input:focus{border-color:var(--laranja)}
  button{font:inherit;cursor:pointer}
  .entrar{width:100%;margin-top:14px;padding:14px;border:0;border-radius:2px;background:var(--laranja);color:#1E2B2C;font-weight:600;letter-spacing:.08em;text-transform:uppercase;font-size:14px}
  .links-senha{margin-top:16px;font-size:14px;display:flex;gap:10px;justify-content:center}
  .links-senha a{color:var(--creme);opacity:.8}
  .links-senha span{opacity:.4}
  .alt{margin-top:16px;text-align:left}
  .alt input{margin-bottom:12px}
  .erro{min-height:22px;margin-top:10px;color:#FFB4A2;font-size:14px}
  .voltar{display:inline-block;margin-top:18px;font-size:14px;opacity:.75}
  .area{display:flex;flex-direction:column;height:100%}
  .topo{display:flex;align-items:center;gap:12px;padding:10px 16px;background:var(--barra)}
  .topo img{height:30px;width:auto;max-width:34vw;object-fit:contain}
  .topo .tit{margin-left:auto;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--laranja);text-align:right}
  .abas{display:flex;gap:2px;background:var(--barra);padding:0 8px;overflow-x:auto}
  .abas button{flex:1 0 auto;padding:12px 14px;border:0;background:transparent;color:var(--texto);opacity:.7;font-size:15px;border-bottom:3px solid transparent;white-space:nowrap}
  .abas button[aria-selected=true]{opacity:1;border-bottom-color:var(--laranja);font-weight:500}
  .abas .sair{flex:0 0 auto;font-size:13px;opacity:.55}
  .barra2{display:flex;justify-content:flex-end;padding:6px 16px;font-size:13px;background:var(--fundo)}
  .barra2 a{opacity:.8}
  .quadro{flex:1;position:relative;background:#fff}
  .rodape{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap;padding:9px 16px;background:var(--barra);border-top:1px solid rgba(244,238,227,.15);font-size:13px}
  .rodape .txt{flex:1 1 220px;line-height:1.3}
  .rodape .txt b{display:block;font-weight:500;color:var(--laranja);letter-spacing:.06em;text-transform:uppercase;font-size:12px}
  .rodape .bt{padding:8px 13px;border:1px solid var(--laranja);background:transparent;color:var(--laranja);border-radius:2px;font-size:13px;text-decoration:none;white-space:nowrap}
  .rodape .bt.cheio{background:var(--laranja);color:#1E2B2C;font-weight:600}
  .quadro iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
  @media (max-width:520px){.topo .tit{display:none}.abas{padding:0 4px}.abas button{font-size:14px;padding:12px 8px}}
  `;
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var normaliza = function (s) { return window.SENHAS.limpa(A.chave, s); };   // distingue maiúscula de minúscula, menos nas senhas fixas
  var FIXA = window.SENHAS.fixa(A.chave);   // senha fixa: sem "Esqueci" nem "Alterar"
  var COFRE = A.cofre;                  // cofre vigente: o da página, ou o da senha trocada (vem do script do Google)
  async function abre(senha) { return window.SENHAS.abre(COFRE, normaliza(senha)); }

  function guarda(v) { try { v ? localStorage.setItem(GUARDA, v) : localStorage.removeItem(GUARDA); } catch (e) {} }
  function lida() { try { return localStorage.getItem(GUARDA) || ""; } catch (e) { return ""; } }

  var LOGO_CLAREIA = "/img/clareia-branco.png";
  var corpo = document.body;

  function porta(msg) {
    corpo.innerHTML =
      '<main class="porta"><div class="cx">' +
      '<div class="logos"><img src="' + LOGO_CLAREIA + '" alt="Clareia">' + (A.logo ? '<span class="sep"></span><img src="' + A.logo + '" alt="' + A.nome + '">' : '') + '</div>' +
      '<h1>Área do corretor</h1><h2>' + A.nome + '</h2>' +
      '<form id="f" autocomplete="off"><label for="s">Senha</label>' +
      '<input id="s" type="password" inputmode="text" autocapitalize="off" autocorrect="off" spellcheck="false" required>' +
      '<button class="entrar" type="submit">Entrar</button><div class="erro" id="erro">' + (msg || "") + '</div></form>' +
      (FIXA ? '' : '<div class="links-senha"><a href="#" id="esq-senha">Esqueci minha senha</a><span>·</span><a href="#" id="alt-senha">Alterar senha</a></div>') +
      '<form id="fa" class="alt" hidden autocomplete="off"><label for="sa">Senha atual</label><input id="sa" type="password" autocapitalize="off" autocorrect="off" spellcheck="false" required>' +
      '<label for="sn">Senha nova (mínimo 6 caracteres)</label><input id="sn" type="password" autocapitalize="off" autocorrect="off" spellcheck="false" required minlength="6">' +
      '<label for="sn2">Repita a senha nova</label><input id="sn2" type="password" autocapitalize="off" autocorrect="off" spellcheck="false" required>' +
      '<button class="entrar" type="submit">Salvar senha nova</button><div class="erro" id="erro2"></div></form>' +
      '<div class="erro" id="erro3" style="margin-top:10px"></div><a class="voltar" href="' + HOME + '">← Voltar ao site</a></div></main>';
    var f = document.getElementById("f"), s = document.getElementById("s"), erro = document.getElementById("erro");
    s.focus();
    if (!FIXA) document.getElementById("esq-senha").addEventListener("click", async function (ev) {
      ev.preventDefault(); var e3 = document.getElementById("erro3"); e3.style.color = ""; e3.textContent = "Gerando a senha nova…";
      try {
        var url = await window.SENHAS.redefinir(A.chave, A.cofre);
        e3.style.color = "#BFE8C0"; e3.innerHTML = 'Senha nova pronta. <a href="' + url + '" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">Toque aqui para receber no WhatsApp da ' + A.nome + '</a>';
      } catch (e) { e3.style.color = ""; e3.textContent = (e && e.message === "espere") ? "Já foi pedida uma senha nova agora há pouco. Espere 2 minutos e tente de novo." : "Não consegui gerar a senha nova agora. Tente de novo em instantes."; }
    });
    f.addEventListener("submit", async function (ev) {
      ev.preventDefault(); erro.textContent = "Conferindo…";
      try { var d = await abre(s.value); guarda(normaliza(s.value)); area(d); }
      catch (e) { erro.textContent = "Senha não confere. Tenta de novo."; s.select(); }
    });
  }

  function area(d) {
    var abas = [
      { id: "materiais", nome: "Materiais", url: "/materiais/" },
      { id: "diario", nome: "Diário", url: "/diario-corretor/?imob=" + A.chave + (A.loja ? "&loja=" + A.loja : "") },
      { id: "links", nome: "Links e valores", url: A.chave === "carol" ? "" : "/links-imob/?imob=" + A.chave + (A.loja ? "&loja=" + A.loja : "") },   // 1ª aba: é a que abre depois do login (corretor autônomo, Carol: sem esta aba)
      { id: "playbook", nome: "Playbook", url: A.chave === "carol" ? "" : "/playbook/?imob=" + A.chave },   // o playbook é das imobiliárias
      { id: "lotes", nome: "Tabela de lotes", url: "/lotes/" },
      { id: "simulador", nome: "Simulador", url: "/simulador/" },
      { id: "escala", nome: "Escala de plantão", url: d.escala }
    ].filter(function (a) { return a.url && !(GERAL && (a.id === "links" || a.id === "playbook" || a.id === "diario")); });   // acesso geral: só tabela e materiais (links com teste de valor e playbook são das imobiliárias)   // sem escala (corretor autônomo): só tabela de lotes
    var atual = (location.hash || "").slice(1);
    if (!abas.some(function (a) { return a.id === atual; })) atual = abas[0].id;

    corpo.innerHTML =
      '<div class="area"><header class="topo"><a href="' + HOME + '"><img src="' + LOGO_CLAREIA + '" alt="Clareia"></a>' + (A.logo ? '<img src="' + A.logo + '" alt="' + A.nome + '">' : '') + '<span class="tit">' + (GERAL ? 'Acesso geral dos corretores' : 'Área do corretor') + '</span></header>' +
      '<nav class="abas" role="tablist">' + abas.map(function (a) {
        return '<button role="tab" data-id="' + a.id + '">' + a.nome + '</button>';
      }).join("") + '<button class="sair" id="sair" title="Sair desta área neste aparelho">Sair</button></nav>' +
      '<div class="barra2"><a id="cheia" target="_blank" rel="noopener">Abrir em tela cheia ↗</a></div>' +
      '<div class="quadro"><iframe id="q" title="Conteúdo"></iframe></div>' +
      '<footer class="rodape"><div class="txt"><b>Solicitação de prioridade</b>Depois de definir o lote, mande este link para o cliente preencher. A reserva é analisada pela Barraleve.</div>' +
      '<button class="bt" id="copia-prio">Copiar link</button>' +
      '<a class="bt cheio" id="zap-prio" target="_blank" rel="noopener">Enviar por WhatsApp</a></footer></div>';

    var q = document.getElementById("q"), cheia = document.getElementById("cheia");
    function mostra(id) {
      var a = abas.filter(function (x) { return x.id === id; })[0];
      document.querySelectorAll(".abas [data-id]").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.id === id); });
      if (q.dataset.id !== id) { q.src = a.url; q.dataset.id = id; }
      cheia.href = a.url;
      history.replaceState(null, "", "#" + id);
    }
    document.querySelectorAll(".abas [data-id]").forEach(function (b) {
      b.addEventListener("click", function () { mostra(b.dataset.id); });
    });
    var msg = "Olá! Para solicitar a prioridade do lote que escolhemos no Clareia Barrinha, é só preencher este formulário: " + FORM_PRIORIDADE + " (a solicitação é analisada pela Barraleve, loteadora).";
    document.getElementById("zap-prio").href = "https://wa.me/?text=" + encodeURIComponent(msg);
    var cp = document.getElementById("copia-prio");
    cp.addEventListener("click", function () {
      function ok() { cp.textContent = "Copiado"; setTimeout(function () { cp.textContent = "Copiar link"; }, 1500); }
      function velho() { var t = document.createElement("textarea"); t.value = FORM_PRIORIDADE; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (e) {} t.remove(); ok(); }
      if (navigator.clipboard) navigator.clipboard.writeText(FORM_PRIORIDADE).then(ok, velho); else velho();
    });
    document.getElementById("sair").addEventListener("click", function () { guarda(""); history.replaceState(null, "", location.pathname); porta(); });
    mostra(atual);
  }

  (async function () {
    var est = await window.SENHAS.estado();                       // senha já trocada? usa o cofre novo
    if (!A.loja && est && est[A.chave] && est[A.chave].cofre) COFRE = est[A.chave].cofre;
    var salva = lida();
    if (salva) abre(salva).then(area, function () { guarda(""); porta(); });
    else porta();
  })();
})();

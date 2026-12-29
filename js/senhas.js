/* Senhas da área do corretor: troca feita pelo próprio corretor.
   A senha distingue maiúscula de minúscula (padrão: o nome da imobiliária, tudo minúsculo).
   Quem guarda a senha nova é um script do Google (Apps Script), configurado em URL_SCRIPT.
   Sem a URL (ou fora do ar), vale a senha padrão que vem na própria página. */
(function () {
  "use strict";
  var URL_SCRIPT = "https://script.google.com/macros/s/AKfycbw7S9vuHRB1MIfOa2VUwcVzJVQO96pU3WCrc9GzlCsPXAEYaocXaUio3b6Xgzqufjxiww/exec";
  /* senha fixa: vale sempre a padrão da página (nome em minúsculo), ninguém troca, e maiúscula digitada é aceita */
  var FIXAS = ["auxiliadora", "villaz", "costasul", "soullar", "azenha", "ygara", "one", "corretores"];
  function fixa(chave) { return FIXAS.indexOf(chave) >= 0; }
  function limpa(chave, s) { s = norm(s); return fixa(chave) ? s.toLowerCase() : s; }
  function norm(s) { return String(s || "").trim(); }
  function b64d(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }
  function b64e(u) { var t = ""; for (var i = 0; i < u.length; i++) t += String.fromCharCode(u[i]); return btoa(t); }
  async function sha(t) {
    var h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)));
    return Array.prototype.map.call(h, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
  }
  function prova(chave, senha) { return sha("clareia:" + chave + ":" + norm(senha)); }
  async function deriva(senha, salt, iter, uso) {
    var base = await crypto.subtle.importKey("raw", new TextEncoder().encode(norm(senha)), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt, iterations: iter, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, [uso]);
  }
  async function abre(c, senha) {
    var k = await deriva(senha, b64d(c.salt), c.iter || 150000, "decrypt");
    var claro = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(c.iv) }, k, b64d(c.dados));
    return JSON.parse(new TextDecoder().decode(claro));
  }
  async function cifra(senha, obj) {
    var salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), iter = 150000;
    var k = await deriva(senha, salt, iter, "encrypt");
    var d = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, k, new TextEncoder().encode(JSON.stringify(obj))));
    return { salt: b64e(salt), iv: b64e(iv), iter: iter, dados: b64e(d) };
  }
  /* senhas já trocadas: { chave: {cofre} }. null = script indisponível (vale a senha padrão da página) */
  async function estado() {
    if (!URL_SCRIPT || URL_SCRIPT.indexOf("__") === 0) return null;
    if (Object.keys(NOMES).every(fixa)) return null;       // todas fixas: não há troca para consultar
    try {
      var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 5000);
      var r = await fetch(URL_SCRIPT + "?acao=estado&t=" + Date.now(), { cache: "no-store", signal: ctl.signal });
      clearTimeout(t); var j = await r.json(); var est = j && j.estado ? j.estado : {};
      FIXAS.forEach(function (c) { delete est[c]; });   // ignora trocas antigas de quem tem senha fixa
      return est;
    } catch (e) { return null; }
  }
  /* troca: confere a senha atual abrindo o cofre vigente, regrava o conteúdo com a senha nova e manda ao script */
  async function trocar(chave, cofreVigente, atual, nova) {
    if (fixa(chave)) throw new Error("fixa");
    if (!URL_SCRIPT || URL_SCRIPT.indexOf("__") === 0) throw new Error("indisponivel");
    var conteudo = await abre(cofreVigente, atual);          // erro aqui = senha atual errada
    var novo = await cifra(nova, conteudo);
    var corpo = JSON.stringify({ acao: "trocar", chave: chave, provaAtual: await prova(chave, atual), provaNova: await prova(chave, nova), cofre: novo });
    var r = await fetch(URL_SCRIPT, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: corpo });
    var j = await r.json(); if (!j.ok) throw new Error(j.erro || "falhou");
    return true;
  }
  /* WhatsApp de cada imobiliária (o mesmo que aparece no site dela, em js/home.js) */
  var SENHA_PADRAO = { corretores: "corretor" };   // a senha padrão é o nome da imobiliária; o acesso geral usa "corretor"
  var ZAPS = { auxiliadora: "5548991348765", villaz: "5548992463532", costasul: "5548991341213", soullar: "5548991885758", azenha: "5548991686805", ygara: "5548991946918", one: "5551926340720", corretores: "5551998166452" };
  var NOMES = { auxiliadora: "Auxiliadora Predial", villaz: "Villaz", costasul: "Costa Sul", soullar: "Soul Lar", azenha: "Azenha Imóveis", ygara: "Ygara Imóveis", one: "ONE Imóveis de Luxo", corretores: "Acesso geral dos corretores" };
  /* esqueci: gera uma senha nova, grava no script e devolve o link do WhatsApp da imobiliária com a senha */
  async function redefinir(chave, cofrePadrao) {
    if (fixa(chave)) throw new Error("fixa");
    if (!URL_SCRIPT || URL_SCRIPT.indexOf("__") === 0) throw new Error("indisponivel");
    var conteudo = await abre(cofrePadrao, SENHA_PADRAO[chave] || chave);           // o cofre que vem na página abre com a senha padrão (nome em minúsculo)
    var alf = "abcdefghjkmnpqrstuvwxyz23456789", r = crypto.getRandomValues(new Uint8Array(8)), nova = "";
    for (var i = 0; i < 8; i++) nova += alf[r[i] % alf.length];
    var novo = await cifra(nova, conteudo);
    var corpo = JSON.stringify({ acao: "redefinir", chave: chave, provaNova: await prova(chave, nova), cofre: novo });
    var res = await fetch(URL_SCRIPT, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: corpo });
    var j = await res.json(); if (!j.ok) throw new Error(j.erro || "falhou");
    var msg = "Olá! Esta é a senha nova da área do corretor da " + NOMES[chave] + " (clareiabarrinhasc.com.br): " + nova + "\nDepois de entrar, você pode trocá-la em “Alterar senha”.";
    return "https://wa.me/" + ZAPS[chave] + "?text=" + encodeURIComponent(msg);
  }
  window.SENHAS = { norm: norm, fixa: fixa, limpa: limpa, abre: abre, estado: estado, trocar: trocar, redefinir: redefinir };
})();

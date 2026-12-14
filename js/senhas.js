/* Senhas da área do corretor: troca feita pelo próprio corretor.
   A senha distingue maiúscula de minúscula (padrão: o nome da imobiliária, tudo minúsculo).
   Quem guarda a senha nova é um script do Google (Apps Script), configurado em URL_SCRIPT.
   Sem a URL (ou fora do ar), vale a senha padrão que vem na própria página. */
(function () {
  "use strict";
  var URL_SCRIPT = "https://script.google.com/macros/s/AKfycbw7S9vuHRB1MIfOa2VUwcVzJVQO96pU3WCrc9GzlCsPXAEYaocXaUio3b6Xgzqufjxiww/exec";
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
    try {
      var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 5000);
      var r = await fetch(URL_SCRIPT + "?acao=estado&t=" + Date.now(), { cache: "no-store", signal: ctl.signal });
      clearTimeout(t); var j = await r.json(); return j && j.estado ? j.estado : {};
    } catch (e) { return null; }
  }
  /* troca: confere a senha atual abrindo o cofre vigente, regrava o conteúdo com a senha nova e manda ao script */
  async function trocar(chave, cofreVigente, atual, nova) {
    if (!URL_SCRIPT || URL_SCRIPT.indexOf("__") === 0) throw new Error("indisponivel");
    var conteudo = await abre(cofreVigente, atual);          // erro aqui = senha atual errada
    var novo = await cifra(nova, conteudo);
    var corpo = JSON.stringify({ acao: "trocar", chave: chave, provaAtual: await prova(chave, atual), provaNova: await prova(chave, nova), cofre: novo });
    var r = await fetch(URL_SCRIPT, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: corpo });
    var j = await r.json(); if (!j.ok) throw new Error(j.erro || "falhou");
    return true;
  }
  window.SENHAS = { norm: norm, abre: abre, estado: estado, trocar: trocar };
})();

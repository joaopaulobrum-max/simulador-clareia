/* botão de olho em todo campo de senha, para a pessoa ver o que está digitando */
(function () {
  "use strict";
  var ABERTO = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var RISCADO = ABERTO.replace("</svg>", '<path d="M4 4l16 16"/></svg>');
  function poe(i) {
    if (i.dataset.olho) return; i.dataset.olho = "1";
    var cx = document.createElement("span"); cx.style.cssText = "display:block;position:relative;margin-bottom:" + getComputedStyle(i).marginBottom;
    i.parentNode.insertBefore(cx, i); cx.appendChild(i); i.style.marginBottom = "0"; i.style.paddingRight = "50px";
    var b = document.createElement("button"); b.type = "button"; b.innerHTML = ABERTO; b.setAttribute("aria-label", "Mostrar a senha");
    b.style.cssText = "position:absolute;top:0;bottom:0;right:0;width:48px;margin:0;padding:0;border:0;background:transparent;color:inherit;opacity:.75;cursor:pointer;display:flex;align-items:center;justify-content:center";
    b.addEventListener("click", function () {
      var ver = i.type === "password"; i.type = ver ? "text" : "password";
      b.innerHTML = ver ? RISCADO : ABERTO; b.setAttribute("aria-label", ver ? "Esconder a senha" : "Mostrar a senha");
    });
    cx.appendChild(b);
  }
  function todos() { document.querySelectorAll("input[type=password]").forEach(poe); }
  todos(); new MutationObserver(todos).observe(document.body, { childList: true, subtree: true });
})();

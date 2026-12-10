(function(){
  const P = window.PrismOS;
  const D = (P && P.data) || window.PRISM_DATA || {};
  const id = +(D.appId || 24);
  window.PRISM_V5 = window.PRISM_V5 || {};
  const map = {24:"v5a", 25:"v5a", 26:"v5b", 27:"v5b", 28:"v5c", 29:"v5c"};
  const sub = map[id] || "v5a";
  const run = function(){
    if (window.PRISM_V5 && typeof window.PRISM_V5[id] === "function") {
      window.PRISM_V5[id](P, D);
    }
  };
  if (window.PRISM_V5[id]) { run(); return; }
  const s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/" + sub + ".js";
  s.onload = run;
  s.onerror = function(){ if (P && P.toast) P.toast("⚠️ 云端模块 " + sub + ".js 加载异常"); };
  document.head.appendChild(s);
})();

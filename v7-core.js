(function(){
  const P = window.PrismOS;
  const D = (P && P.data) || window.PRISM_DATA || {};
  const id = +(D.appId || 37);
  window.PRISM_V7 = window.PRISM_V7 || {};
  const sub = id === 38 ? "v7b-origin" : "v7a-dynamic";
  const run = function(){
    if (window.PRISM_V7 && typeof window.PRISM_V7[id] === "function") {
      window.PRISM_V7[id](P, D);
    }
  };
  if (window.PRISM_V7[id]) { run(); return; }
  const s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/" + sub + ".js";
  s.onload = run;
  s.onerror = function(){ if (P && P.toast) P.toast("⚠️ 云端模块 " + sub + ".js 加载异常"); };
  document.head.appendChild(s);
})();

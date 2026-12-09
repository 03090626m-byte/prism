(function(){
  const P = window.PrismOS;
  const D = (P && P.data) || window.PRISM_DATA || {};
  const id = +(D.appId || 13);
  window.PRISM_V3 = window.PRISM_V3 || {};
  const map = {13:"v3a", 14:"v3a", 15:"v3b", 16:"v3b", 17:"v3c"};
  const sub = map[id] || "v3a";
  const run = function(){
    if (window.PRISM_V3 && typeof window.PRISM_V3[id] === "function") {
      window.PRISM_V3[id](P, D);
    }
  };
  if (window.PRISM_V3[id]) { run(); return; }
  const s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/" + sub + ".js";
  s.onload = run;
  s.onerror = function(){ if (P && P.toast) P.toast("⚠️ 云端模块 " + sub + ".js 加载异常"); };
  document.head.appendChild(s);
})();

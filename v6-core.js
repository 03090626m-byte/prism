(function(){
  const P = window.PrismOS;
  const D = (P && P.data) || window.PRISM_DATA || {};
  const id = +(D.appId || 30);
  window.PRISM_V6 = window.PRISM_V6 || {};
  const map = {30:"v6a", 31:"v6a", 32:"v6b", 33:"v6b", 34:"v6c-clean", 35:"v6d", 36:"v6d"};
  const sub = map[id] || "v6a";
  const run = function(){
    if (window.PRISM_V6 && typeof window.PRISM_V6[id] === "function") {
      window.PRISM_V6[id](P, D);
    }
  };
  if (window.PRISM_V6[id]) { run(); return; }
  const s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/" + sub + ".js";
  s.onload = run;
  s.onerror = function(){ if (P && P.toast) P.toast("⚠️ 云端模块 " + sub + ".js 加载异常"); };
  document.head.appendChild(s);
})();

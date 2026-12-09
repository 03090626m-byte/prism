(function(){
  const P = window.PrismOS;
  const D = (P && P.data) || window.PRISM_DATA || {};
  const id = +(D.appId || 18);
  window.PRISM_V4 = window.PRISM_V4 || {};
  const map = {18:"v4a", 19:"v4a", 20:"v4b", 21:"v4b", 22:"v4c", 23:"v4c"};
  const sub = map[id] || "v4a";
  const run = function(){
    if (window.PRISM_V4 && typeof window.PRISM_V4[id] === "function") {
      window.PRISM_V4[id](P, D);
    }
  };
  if (window.PRISM_V4[id]) { run(); return; }
  const s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/" + sub + ".js";
  s.onload = run;
  s.onerror = function(){ if (P && P.toast) P.toast("⚠️ 云端模块 " + sub + ".js 加载异常"); };
  document.head.appendChild(s);
})();

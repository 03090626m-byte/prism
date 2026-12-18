(function() {
  const CDNS = [
    "https://cdn.jsdmirror.com/gh/03090626m-byte/prism@main/",
    "https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/",
    "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/"
  ];
  const get = (o, k) => (o !== undefined && o !== null ? Reflect.get(o, k) : undefined);

  const rawFetch = window.fetch;
  if (typeof rawFetch === "function" && !rawFetch.__v37CdnFixed) {
    window.fetch = async function(url, opts) {
      if (typeof url === "string" && url.includes("jsdelivr.net/gh/03090626m-byte/prism@main/")) {
        const fname = url.split("prism@main/").pop();
        for (const base of CDNS) {
          const ctrl = new AbortController(), tid = setTimeout(() => ctrl.abort(), 2500);
          try {
            const r = await rawFetch.call(this, base + fname, Object.assign({}, opts || {}, { signal: ctrl.signal }));
            clearTimeout(tid);
            if (r.ok) return r;
          } catch (e) { clearTimeout(tid); }
        }
      }
      return rawFetch.apply(this, arguments);
    };
    window.fetch.__v37CdnFixed = true;
  }

  function S(o, ...ks) {
    if (!o || typeof o !== "object") return "";
    for (let i = 0; i < ks.length; i++) {
      const v = get(o, ks.at(i));
      if (v !== undefined && v !== null && v !== "") return String(v);
    }
    return "";
  }

  function formatTrans(rawTxt, transTxt) {
    const main = String(rawTxt || ""), tr = String(transTxt || "").trim();
    if (!tr || main.includes(tr)) return main;
    return `${main}<div style="margin-top:4px;padding:4px 8px;border-radius:6px;background:rgba(29,155,240,.09);border-left:2.5px solid #07C160;font-size:11px;line-height:1.45;opacity:.92">🌐 译：${tr.replace(/^(?:🌐\s*)?(?:\[译\]|【译】|译文[:：]|译[:：])\s*/, "")}</div>`;
  }

  window.__v37Pre = function(D) {
    if (!D || typeof D !== "object" || D.__v37Applied) return;
    D.__v37Applied = true;
    const id = Number(D.appId || 1);
    const cName = String(D.charName || "他");

    // 同步更新顶部状态栏坐标与时间
    setTimeout(() => {
      const bar = document.querySelector(".p-env-bar");
      if (bar && (D.charCity || D.userCity)) {
        const cLoc = D.charCity || (cName + "所在空间");
        const uLoc = D.userCity || ((D.userName || "我") + "所在空间");
        bar.innerHTML = `<span>📍 ${cLoc}${D.charWeather ? " · " + D.charWeather : ""}</span><span style="color:#B993FF;font-weight:900">⇄</span><span>📍 ${uLoc}${D.userWeather ? " · " + D.userWeather : ""}</span>`;
      }
    }, 60);

    if (id === 3 && Array.isArray(D.feeds)) {
      D.feeds.forEach((f, i) => { if (f && typeof f === "object" && !f.id) f.id = i + 1; });
    }
    if (id === 14 && !D.priceTier) D.priceTier = "mid";

    if (id === 10) {
      [D.broGroup, D.famGroup].forEach(grp => {
        if (grp && Array.isArray(grp.msgs)) {
          grp.msgs.forEach(m => {
            if (!m || typeof m !== "object") return;
            const role = S(m, "role", "identity", "rel", "tag");
            const nm = S(m, "name", "user", "sender");
            if (role && nm && !nm.includes(role)) m.name = `${nm} (${role})`;
            const rawT = S(m, "t", "txt", "text", "msg");
            const trT = S(m, "tr", "trans", "cn");
            if (trT) m.t = formatTrans(rawT, trT);
          });
        }
      });
    }

    if (id === 11 && Array.isArray(D.msgs)) {
      D.msgs.forEach(m => {
        if (!m || typeof m !== "object") return;
        const rawT = S(m, "t", "txt", "text", "msg");
        const trT = S(m, "tr", "trans", "cn");
        if (trT) m.t = formatTrans(rawT, trT);
      });
    }

    if (id >= 40) {
      D.appTitle = S(D, "appTitle", "title", "name") || "全息专属终端";
      D.appDesc = S(D, "appDesc", "desc", "sub") || "实时同步当前剧情维度";
      D.themeColor = S(D, "themeColor", "color") || "#7E6B9E";
      const rawItems = Array.isArray(D.items || D.list || D.cards) ? (D.items || D.list || D.cards) : [];
      D.items = rawItems.map((it, idx) => typeof it === "string"
        ? { tab: "全部", tag: "✦ 焦点", title: `记录 #${idx + 1}`, desc: it, secret: `${cName} 留下的私密批注`, action: "查看详情", emoji: "✨" }
        : { tab: S(it, "tab", "cat", "type") || "全部", tag: S(it, "tag", "badge", "label") || "✦ 剧情", title: S(it, "title", "name", "tit") || `条目 #${idx + 1}`, desc: S(it, "desc", "text", "txt", "body", "detail") || "暂无描述", secret: S(it, "secret", "note", "whisper", "hidden") || "", action: S(it, "action", "btn") || "互动确认", emoji: S(it, "emoji", "icon") || "✨" });
      if (!Array.isArray(D.tabs) || !D.tabs.length) {
        const ex = Array.from(new Set(D.items.map(x => x.tab).filter(Boolean)));
        D.tabs = ex.length ? ex : ["精选", "详情"];
      }
    }
  };

  window.__v37LoadDays = function(P, D) {
    if (window.PRISM_V8 && typeof window.PRISM_V8[39] === "function") return window.PRISM_V8[39](P, D);
    (function ld(i) {
      if (i >= CDNS.length) return;
      const s = document.createElement("script");
      s.src = CDNS[i] + "v8-days-v2.js";
      s.onload = () => { if (window.PRISM_V8 && typeof window.PRISM_V8[39] === "function") window.PRISM_V8[39](P, D); };
      s.onerror = () => ld(i + 1);
      document.head.appendChild(s);
    })(0);
  };

  async function bootV37() {
    let txt = "";
    for (const base of CDNS) {
      const ctrl = new AbortController(), tid = setTimeout(() => ctrl.abort(), 3000);
      try {
        const r = await rawFetch(base + "prism-v31.js", { signal: ctrl.signal });
        clearTimeout(tid);
        if (r.ok) { txt = await r.text(); break; }
      } catch (e) { clearTimeout(tid); }
    }
    if (!txt) return;

    txt = txt
      .replace("stashAndPrepareV31(D);", "window.__v37Pre(D); if(Number(D.appId)===39){D.__prismRendered=true;return window.__v37LoadDays(P,D);} if(Number(D.appId)>12){stashAndPrepareV31(D);}")
      .replace("attachPostRenderFixes(P, D);", "attachPostRenderFixes(P, D); if(Number(D.appId)===27&&D.carModel){setTimeout(function(){var stg=document.getElementById('prism-stage');if(!stg)return;var wk=document.createTreeWalker(stg,NodeFilter.SHOW_TEXT,null),nd;while(nd=wk.nextNode()){if(/迈巴赫|MAYBACH/i.test(nd.nodeValue)){nd.nodeValue=nd.nodeValue.replace(/MAYBACH\\s*COCKPIT\\s*·\\s*迈巴赫座舱/gi,D.carModel).replace(/MAYBACH\\s*MACRO/gi,D.carModel).replace(/迈巴赫/g,D.carModel);}}},80);}")
      .replace(/targetArr\.unshift\(\.\.\.adapted\);/g, "targetArr.splice(0, targetArr.length, ...adapted);")
      .replace(/targetArr\.unshift\(\.\.\.conv\);/g, "targetArr.splice(0, targetArr.length, ...conv);")
      .replace(/targetArr\.unshift\(\.\.\.aiList\);/g, "targetArr.splice(0, targetArr.length, ...aiList);");

    const s = document.createElement("script");
    s.textContent = txt;
    document.head.appendChild(s);
  }
  bootV37();
})();

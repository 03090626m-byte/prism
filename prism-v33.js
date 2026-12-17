(function() {
  const CDNS = [
    "https://cdn.jsdmirror.com/gh/03090626m-byte/prism@main/",
    "https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/",
    "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/"
  ];
  const get = (o, k) => (o !== undefined && o !== null ? Reflect.get(o, k) : undefined);

  const rawFetch = window.fetch;
  if (typeof rawFetch === "function" && !rawFetch.__v33CdnFixed) {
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
    window.fetch.__v33CdnFixed = true;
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

  function applyV33Pre(D) {
    if (!D || typeof D !== "object" || D.__v33Applied) return;
    D.__v33Applied = true;
    const id = Number(D.appId || 1);
    const cName = String(D.charName || "他");

    // 核心修复：01~12号社媒/通讯终端，彻底跳过 v31 的硬编码假数据注入，100% 依剧情渲染
    if (id <= 12) {
      D.__v31PreDone = true;
      if (id === 3 && Array.isArray(D.feeds)) {
        D.feeds.forEach((f, i) => {
          if (f && typeof f === "object" && !f.id) f.id = i + 1;
        });
      }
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
  }

  function loadScriptFast(fname, cb, idx) {
    const i = idx || 0;
    if (i >= CDNS.length) return;
    const s = document.createElement("script");
    s.src = CDNS[i] + fname;
    s.onload = cb;
    s.onerror = () => loadScriptFast(fname, cb, i + 1);
    document.head.appendChild(s);
  }

  loadScriptFast("prism-v31.js", function() {
    const prevDev = window.PRISM_DEV;
    window.PRISM_DEV = function(P, D) {
      applyV33Pre(D);
      const id = Number((D && D.appId) || 1);
      if (id === 39) {
        if (D) D.__prismRendered = true;
        if (window.PRISM_V8 && typeof window.PRISM_V8[39] === "function") {
          return window.PRISM_V8[39](P, D);
        }
        return loadScriptFast("v8-days.js", () => {
          if (window.PRISM_V8 && typeof window.PRISM_V8[39] === "function") window.PRISM_V8[39](P, D);
        });
      }
      const res = typeof prevDev === "function" ? prevDev(P, D) : undefined;
      if (id === 27 && D && D.carModel) {
        const t27 = setInterval(() => {
          const hd = document.querySelector(".p27-title, .c27-title, h3");
          if (!hd) return;
          clearInterval(t27);
          if (hd.textContent.includes("迈巴赫")) hd.textContent = hd.textContent.replace(/迈巴赫[^·\s]*/g, D.carModel);
        }, 60);
        setTimeout(() => clearInterval(t27), 4000);
      }
      return res;
    };
  });
})();

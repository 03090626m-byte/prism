(function() {
  const CDNS = Array.of(
    "https://cdn.jsdmirror.com/gh/03090626m-byte/prism@main/",
    "https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/",
    "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/"
  );
  const get = (o, k) => (o !== undefined && o !== null ? Reflect.get(o, k) : undefined);
  const normTp = (s) => { const c = String(s || "").replace(/['"`#]/g, "").trim(); return c ? ("#" + c + "#") : ""; };

  const rawFetch = window.fetch;
  if (typeof rawFetch === "function" && !rawFetch.__v43CdnFixed) {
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
    window.fetch.__v43CdnFixed = true;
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

  function toTuple8(arr, pfx, defCat, defIcon) {
    if (!Array.isArray(arr)) return Array.of();
    return arr.map((it, idx) => {
      if (Array.isArray(it) && it.length >= 5) return it;
      if (it && typeof it === "object") {
        return Array.of(String(it.id || (pfx + (idx + 1))), String(it.cat || defCat), String(it.name || it.title || "单品"), String(it.desc || it.sub || ""), Number(it.price) || 58, String(it.tag || "推荐"), String(it.icon || it.emoji || defIcon), String(it.sales || "好评"));
      }
      return null;
    }).filter(Boolean);
  }

  function toTuple9(arr, pfx, defCat, defIcon) {
    if (!Array.isArray(arr)) return Array.of();
    return arr.map((it, idx) => {
      if (Array.isArray(it) && it.length >= 7) return it;
      if (it && typeof it === "object") {
        const specs = Array.isArray(it.specs) && it.specs.length ? it.specs : Array.of("标准款");
        return Array.of(String(it.id || (pfx + (idx + 1))), String(it.cat || defCat), String(it.name || it.title || "商品"), String(it.desc || it.sub || ""), Number(it.price) || 299, String(it.tag || "甄选"), String(it.icon || it.emoji || defIcon), specs, Number(it.stock) || 99);
      }
      return null;
    }).filter(Boolean);
  }

  function updateBar(D) {
    const bar = document.querySelector(".p-env-bar");
    if (!bar || !(D.charCity || D.userCity)) return;
    const cName = String(D.charName || "他");
    const cLoc = D.charCity || (cName + "所在空间");
    const uLoc = D.userCity || ((D.userName || "我") + "所在空间");
    bar.innerHTML = `<span>📍 ${cLoc}${D.charWeather ? " · " + D.charWeather : ""}</span><span style="color:#B993FF;font-weight:900">⇄</span><span>📍 ${uLoc}${D.userWeather ? " · " + D.userWeather : ""}</span>`;
  }

  window.__v43Pre = function(D) {
    if (!D || typeof D !== "object" || D.__v43Applied) return;
    D.__v43Applied = true;
    const id = Number(D.appId || 1);
    const cName = String(D.charName || "他");

    setTimeout(() => updateBar(D), 60);
    setTimeout(() => updateBar(D), 300);

    if (id === 1) {
      if (!D.posts && (D.moments || D.feeds)) D.posts = D.moments || D.feeds;
      if (Array.isArray(D.posts)) D.posts.forEach((p, i) => { if (p && typeof p === "object") { if (!p.id) p.id = i + 1; if (!p.cmts && p.comments) p.cmts = p.comments; } });
    }
    if (id === 2) { if (!D.notes && D.posts) D.notes = D.posts; if (!D.dms && D.messages) D.dms = D.messages; }
    if (id === 3) {
      D.trends = D.trends || D.hotList || Array.of();
      D.feeds = D.feeds || D.posts || D.weibos || Array.of();
      D.trends = D.trends.map((t, i) => typeof t === "string" ? { rank: i + 1, topic: normTp(t), heat: `${500 - i * 32}万`, tag: i < 2 ? "爆" : (i < 5 ? "热" : "新"), cat: "全部" } : t);
      const seen = new Set();
      D.trends = D.trends.filter(t => {
        if (!t) return false;
        const key = String(t.topic || t.title || "").replace(/[#\s]/g, "");
        if (!key || seen.has(key)) return false;
        seen.add(key);
        return true;
      }).map((t, i) => Object.assign({ rank: i + 1, heat: `${500 - i * 32}万`, tag: "", cat: "全部" }, t, { rank: i + 1, topic: normTp(t.topic || t.title || "") }));
      D.feeds.forEach((f, i) => {
        if (!f || typeof f !== "object") return;
        if (!f.id) f.id = i + 1;
        if (!f.cmts && f.comments) f.cmts = f.comments;
        let tp = normTp(f.topic);
        if (tp && !D.trends.some(tr => tr.topic === tp)) {
          const cf = tp.replace(/#/g, "");
          const fz = D.trends.find(tr => { const ct = tr.topic.replace(/#/g, ""); return ct.includes(cf) || cf.includes(ct); });
          if (fz) tp = fz.topic;
        }
        f.topic = tp;
      });
    }
    if (id === 4) { if (!D.tweets && D.posts) D.tweets = D.posts; }
    if (id === 5) { if (!D.posts && (D.igPosts || D.feeds)) D.posts = D.igPosts || D.feeds; }
    if (id === 6) { if (!D.deepThreads && D.threads) D.deepThreads = D.threads; }
    if (id === 7) { if (!D.wvPosts && D.posts) D.wvPosts = D.posts; if (!D.bubbles && D.dms) D.bubbles = D.dms; }
    if (id === 8) { if (!D.playlists && D.songLists) D.playlists = D.songLists; }
    if (id === 9) { if (!D.tracks && D.songs) D.tracks = D.songs; if (!D.chatLogs && D.msgs) D.chatLogs = D.msgs; }

    if (id === 10) {
      if (!D.broGroup && (D.friendGroup || D.friendsGroup)) D.broGroup = D.friendGroup || D.friendsGroup;
      if (!D.famGroup && D.familyGroup) D.famGroup = D.familyGroup;
      Array.of(D.broGroup, D.famGroup).forEach(grp => {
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

    if (id === 11) {
      if (!D.msgs && (D.messages || D.chats || D.chatLogs)) D.msgs = D.messages || D.chats || D.chatLogs;
      if (Array.isArray(D.msgs)) {
        D.msgs.forEach(m => {
          if (!m || typeof m !== "object") return;
          const rawT = S(m, "t", "txt", "text", "msg");
          const trT = S(m, "tr", "trans", "cn");
          if (trT) m.t = formatTrans(rawT, trT);
        });
      }
    }

    if (id === 12) {
      if (D.cash !== undefined) {
        const cs = String(D.cash).trim(), cn = parseFloat(cs.replace(/[^\d.-]/g, ""));
        if (!isNaN(cn)) D.cash = /[亿]/.test(cs) ? Math.round(cn * 10000) : (cn >= 100000 && !/[万wW]/.test(cs) ? Math.round(cn / 10000) : Math.round(cn));
      }
      if (Array.isArray(D.markets)) D.markets.forEach((mk, mi) => { if (mk && typeof mk === "object") { mk.name = S(mk, "name", "title", "code") || `核心指数0${mi + 1}`; mk.code = S(mk, "code", "name", "title"); } });
    }

    if (id === 13) {
      if (D.customFoods || D.foods) D.customFoods = toTuple8(D.customFoods || D.foods, "cf", "main", "🍲");
      if (D.customSecrets || D.secrets) D.customSecrets = toTuple8(D.customSecrets || D.secrets, "cs", "hot", "🌹");
    }
    if (id === 14) {
      if (!D.priceTier) D.priceTier = "mid";
      if (D.customGoods || D.goods) D.customGoods = toTuple9(D.customGoods || D.goods, "cg", "couture", "🛍️");
    }

    if (id >= 40) {
      D.appTitle = S(D, "appTitle", "title", "name") || "全息专属终端";
      D.appDesc = S(D, "appDesc", "desc", "sub") || "实时同步当前剧情维度";
      D.themeColor = S(D, "themeColor", "color") || "#7E6B9E";
      const rawItems = Array.isArray(D.items || D.list || D.cards) ? (D.items || D.list || D.cards) : Array.of();
      D.items = rawItems.map((it, idx) => typeof it === "string"
        ? { tab: "全部", tag: "✦ 焦点", title: `记录 #${idx + 1}`, desc: it, secret: `${cName} 留下的私密批注`, action: "查看详情", emoji: "✨" }
        : { tab: S(it, "tab", "cat", "type") || "全部", tag: S(it, "tag", "badge", "label") || "✦ 剧情", title: S(it, "title", "name", "tit") || `条目 #${idx + 1}`, desc: S(it, "desc", "text", "txt", "body", "detail") || "暂无描述", secret: S(it, "secret", "note", "whisper", "hidden") || "", action: S(it, "action", "btn") || "互动确认", emoji: S(it, "emoji", "icon") || "✨" });
      if (!Array.isArray(D.tabs) || !D.tabs.length) {
        const ex = Array.from(new Set(D.items.map(x => x.tab).filter(Boolean)));
        D.tabs = ex.length ? ex : Array.of("精选", "详情");
      }
    }
  };

  function loadExtMod(fname, checkFn, runFn, D, tries) {
    const t = tries || 0;
    if (checkFn()) return runFn();
    if (t >= 3) { if (D) D.__prismRendered = false; return; }
    (function ld(i) {
      if (i >= CDNS.length) { setTimeout(() => loadExtMod(fname, checkFn, runFn, D, t + 1), 400); return; }
      const s = document.createElement("script");
      s.src = CDNS.at(i) + fname;
      s.onload = () => { if (checkFn()) runFn(); };
      s.onerror = () => ld(i + 1);
      document.head.appendChild(s);
    })(0);
  }

  window.__v43LoadWb = (P, D) => loadExtMod("v1-wb-pro.js", () => typeof window.PRISM_WB3 === "function", () => window.PRISM_WB3(P, D), D, 0);
  window.__v43LoadDays = (P, D) => loadExtMod("v8-days-v2.js", () => window.PRISM_V8 && typeof window.PRISM_V8[39] === "function", () => window.PRISM_V8[39](P, D), D, 0);

  async function bootV43() {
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

    // 1. 接入 03(v1-wb-pro) / 39(v8-days-v2) / 27动态车型 / 01~12跳过v31假数据
    txt = txt
      .replace("stashAndPrepareV31(D);", "window.__v43Pre(D); if(Number(D.appId)===3){D.__prismRendered=true;return window.__v43LoadWb(P,D);} if(Number(D.appId)===39){D.__prismRendered=true;return window.__v43LoadDays(P,D);} if(Number(D.appId)>12){stashAndPrepareV31(D);}")
      .replace("attachPostRenderFixes(P, D);", "attachPostRenderFixes(P, D); if(Number(D.appId)===27&&D.carModel){setTimeout(function(){var stg=document.getElementById('prism-stage');if(!stg)return;var wk=document.createTreeWalker(stg,NodeFilter.SHOW_TEXT,null),nd;while(nd=wk.nextNode()){if(/迈巴赫|MAYBACH/i.test(nd.nodeValue)){nd.nodeValue=nd.nodeValue.replace(/MAYBACH\\s*COCKPIT\\s*·\\s*迈巴赫座舱/gi,D.carModel).replace(/MAYBACH\\s*MACRO/gi,D.carModel).replace(/迈巴赫/g,D.carModel);}}},80);}");

    // 2. 彻底禁用 13/14 号写死的顶豪假商品与假账单(罗曼尼康帝/斐济群岛/1.38亿粉钻)
    txt = txt
      .replace("if ((id === 13 || id === 14) && isUltraRich(D)) {", "if (false) {")
      .replace("window.__prismMerge13 = function(customArr, baseArr, isSec, tier, mustIds) {", "window.__prismMerge13 = function(customArr, baseArr, isSec, tier, mustIds) { return Array.isArray(customArr)&&customArr.length?customArr.slice():(baseArr||Array.of());")
      .replace("window.__prismMerge14 = function(customArr, baseArr, tier, mustIds) {", "window.__prismMerge14 = function(customArr, baseArr, tier, mustIds) { return Array.isArray(customArr)&&customArr.length?customArr.slice():(baseArr||Array.of());");

    // 3. 18号手账与 15~36号全舱：清空旧预设，100% 全量替换为剧情数据
    txt = txt
      .replace("D.__nativeSpreadDiaries=${hasSpread};", "D.__nativeSpreadDiaries=false;")
      .replace("D.__diariesInjected=true,D.__ai.charDiaries", "Array.of()")
      .replace("if (!D.__diariesInjected && !D.__nativeSpreadDiaries) prependTuples(", "prependTuples(")
      .replace("D.__ensureTopicFeeds = (rawTp) => {", "D.__ensureTopicFeeds = (rawTp) => { return;")
      .replace(/targetArr\.unshift\(\.\.\.adapted\);/g, "targetArr.splice(0, targetArr.length, ...adapted);")
      .replace(/targetArr\.unshift\(\.\.\.conv\);/g, "targetArr.splice(0, targetArr.length, ...conv);")
      .replace(/targetArr\.unshift\(\.\.\.aiList\);/g, "targetArr.splice(0, targetArr.length, ...aiList);");

    const s = document.createElement("script");
    s.textContent = txt;
    document.head.appendChild(s);
  }
  bootV43();
})();

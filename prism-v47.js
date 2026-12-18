(function() {
  const CDNS = Array.of(
    "https://cdn.jsdmirror.com/gh/03090626m-byte/prism@main/",
    "https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/",
    "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/"
  );
  const get = (o, k) => (o !== undefined && o !== null ? Reflect.get(o, k) : undefined);
  const normTp = (s) => { const c = String(s || "").replace(/['"`#]/g, "").trim(); return c ? ("#" + c + "#") : ""; };

  function stripV12Presets(code) {
    return String(code || "")
      .replace(/\.length\s*>=\s*(?:2|3|4|5)\b/g, ".length >= 1")
      .replace(/\.length\s*<\s*4\b/g, ".length < 1")
      .replace(/while\s*\(baseFloors\.length\s*<\s*6\)/g, "while (false)");
  }

  const rawFetch = window.fetch;
  if (typeof rawFetch === "function" && !rawFetch.__v47CdnFixed) {
    window.fetch = async function(url, opts) {
      if (typeof url === "string" && url.includes("jsdelivr.net/gh/03090626m-byte/prism@main/")) {
        const fname = url.split("prism@main/").pop();
        for (const base of CDNS) {
          const ctrl = new AbortController(), tid = setTimeout(() => ctrl.abort(), 2500);
          try {
            const r = await rawFetch.call(this, base + fname, Object.assign({}, opts || {}, { signal: ctrl.signal }));
            clearTimeout(tid);
            if (r.ok) {
              if (fname.startsWith("v12-pro.js")) {
                return new Response(stripV12Presets(await r.text()), { status: r.status, statusText: r.statusText, headers: r.headers });
              }
              return r;
            }
          } catch (e) { clearTimeout(tid); }
        }
      }
      return rawFetch.apply(this, arguments);
    };
    window.fetch.__v47CdnFixed = true;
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
    const cName = String(D.ownerName || D.charName || "TA");
    const cLoc = D.charCity || (cName + "所在空间");
    const uLoc = D.userCity || ((D.userName || "我") + "所在空间");
    bar.innerHTML = `<span>📍 ${cLoc}${D.charWeather ? " · " + D.charWeather : ""}</span><span style="color:#B993FF;font-weight:900">⇄</span><span>📍 ${uLoc}${D.userWeather ? " · " + D.userWeather : ""}</span>`;
  }

  function isNonCouple(D) {
    if (D && D.nonCouple === true) return true;
    const rel = String((D && (D.relation || D.relType || D.charRole)) || "");
    return /亲哥|哥哥|亲姐|姐姐|弟弟|妹妹|父|母|家人|亲人|亲戚|兄妹|姐弟|朋友|死党|闺蜜|同学|同事|师徒|上下级|敌人|死对头|陌生/.test(rel);
  }

  window.__v47PostUiClean = function(D) {
    const id = Number((D && D.appId) || 1);
    const nonC = isNonCouple(D);
    const carLabel = S(D, "carModel", "carName", "vehicle") || "当前座驾";
    if (id !== 21 && id !== 25 && id !== 27) return;
    const run = () => {
      const stg = document.getElementById("prism-stage"); if (!stg) return;
      const wk = document.createTreeWalker(stg, NodeFilter.SHOW_TEXT, null);
      let nd;
      while ((nd = wk.nextNode())) {
        let v = nd.nodeValue || "";
        if (id === 27 && /迈巴赫|MAYBACH/i.test(v)) {
          v = v.replace(/MAYBACH\s*COCKPIT\s*·\s*迈巴赫座舱/gi, carLabel).replace(/MAYBACH\s*MACRO/gi, carLabel).replace(/迈巴赫/g, carLabel);
        }
        if (nonC) {
          if (id === 27) v = v.replace(/留唇印/g, "车内细节").replace(/副驾交互台/g, "座舱交互台");
          if (id === 25) v = v.replace(/偷穿男友白衬衫/g, "试穿衣物").replace(/印唇印/g, "整理衣领").replace(/侍衣留香/g, "穿搭整理");
          if (id === 21) v = v.replace(/伴侣监督处方/g, "健康监督医嘱").replace(/逼他签字/g, "确认医嘱");
        }
        if (v !== nd.nodeValue) nd.nodeValue = v;
      }
    };
    setTimeout(run, 80);
    setTimeout(run, 350);
  };

  window.__v47WipeEmpty = function(arr) {
    if (!Array.isArray(arr) || !arr.length) return;
    const s = arr.at(0);
    if (s && typeof s === "object" && !Array.isArray(s)) {
      const ph = {};
      Object.keys(s).forEach(k => {
        const sv = Reflect.get(s, k);
        if (typeof sv === "boolean") Reflect.set(ph, k, false);
        else if (typeof sv === "number") Reflect.set(ph, k, 0);
        else if (Array.isArray(sv)) Reflect.set(ph, k, Array.of());
        else if (/^(cat|dept|sub|zone|type|folder|color)$/i.test(k)) Reflect.set(ph, k, sv);
        else if (/^(name|title|tit|wish|q|place|loc)$/i.test(k)) Reflect.set(ph, k, "暂无当前剧情记录");
        else if (/^(desc|doc|detail|brief|body|story|fullDesc|live|text|txt|secret|note|back|surface|hidden|react|surf|z1|z4|z8|layer|smell|play|steal|uv)$/i.test(k)) Reflect.set(ph, k, "当前剧情中暂无相关记录，随剧情推进自动生成。");
        else if (/^(icon|emoji)$/i.test(k)) Reflect.set(ph, k, "📄");
        else if (/^(id)$/i.test(k)) Reflect.set(ph, k, "empty_0");
        else Reflect.set(ph, k, "");
      });
      arr.splice(0, arr.length, ph);
    } else {
      arr.splice(0, arr.length);
    }
  };

  window.__v47Pre = function(D) {
    if (!D || typeof D !== "object" || D.__v47Applied) return;
    D.__v47Applied = true;
    const id = Number(D.appId || 1);
    const cName = String(D.ownerName || D.charName || "TA");

    setTimeout(() => updateBar(D), 60);
    setTimeout(() => updateBar(D), 300);

    // 01朋友圈：清零默认情侣访客与状态
    if (id === 1) {
      if (!D.posts && (D.moments || D.feeds)) D.posts = D.moments || D.feeds;
      if (!Array.isArray(D.footprints)) D.footprints = Array.of();
      if (!D.statusBubble) D.statusBubble = "● 在线";
      if (!D.coverSign) D.coverSign = "";
      if (Array.isArray(D.posts)) D.posts.forEach((p, i) => { if (p && typeof p === "object") { if (!p.id) p.id = i + 1; if (!p.cmts && p.comments) p.cmts = p.comments; } });
    }
    // 02小红书：清零默认情侣潜伏雷达
    if (id === 2) {
      if (!D.notes && D.posts) D.notes = D.posts;
      if (!D.dms && D.messages) D.dms = D.messages;
      if (!Array.isArray(D.dms)) D.dms = Array.of();
      if (!D.momoRadar) D.momoRadar = { id: "", bio: "暂无记录", zoomCnt: 0, folderName: "收藏夹", savedTitles: Array.of(), searches: Array.of() };
    }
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
    }
    if (id === 4) { if (!D.tweets && D.posts) D.tweets = D.posts; }
    // 05 INS：防默认情侣笔记/快拍/九宫格
    if (id === 5) {
      if (!D.posts && (D.igPosts || D.feeds)) D.posts = D.igPosts || D.feeds;
      if (!Array.isArray(D.notesBar) || !D.notesBar.length) D.notesBar = Array.of({ user: cName, note: "暂无状态" });
      if (!Array.isArray(D.stories) || !D.stories.length) D.stories = Array.of({ user: cName, green: false, slides: Array.of("当前暂无24h快拍") });
      if (!Array.isArray(D.dms) || !D.dms.length) D.dms = Array.of({ from: "char", time: "刚刚", txt: "暂无新私信" });
      if (!Array.isArray(D.reels) || !D.reels.length) D.reels = Array.of({ user: D.charHandle || cName, views: "0", likes: 0, music: "原声", desc: "暂无短视频动态" });
    }
    if (id === 6) { if (!D.deepThreads && D.threads) D.deepThreads = D.threads; }
    if (id === 7) { if (!D.wvPosts && D.posts) D.wvPosts = D.posts; if (!D.bubbles && D.dms) D.bubbles = D.dms; }
    if (id === 8) { if (!D.playlists && D.songLists) D.playlists = D.songLists; }
    if (id === 9) { if (!D.tracks && D.songs) D.tracks = D.songs; if (!D.chatLogs && D.msgs) D.chatLogs = D.msgs; }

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
        ? { tab: "全部", tag: "✦ 焦点", title: `记录 #${idx + 1}`, desc: it, secret: "", action: "查看详情", emoji: "✨" }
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

  window.__v47LoadWb = (P, D) => loadExtMod("v1-wb-pro-v3.js", () => typeof window.PRISM_WB3 === "function", () => window.PRISM_WB3(P, D), D, 0);
  window.__v47LoadGrp = (P, D) => loadExtMod("v2-group-pro.js", () => typeof window.PRISM_GRP10 === "function", () => window.PRISM_GRP10(P, D), D, 0);
  window.__v47LoadMemo = (P, D) => loadExtMod("v4-memo-pro.js", () => typeof window.PRISM_MEMO18 === "function", () => window.PRISM_MEMO18(P, D), D, 0);
  window.__v47LoadDays = (P, D) => loadExtMod("v8-days-v2.js", () => window.PRISM_V8 && typeof Reflect.get(window.PRISM_V8, 39) === "function", () => Reflect.get(window.PRISM_V8, 39)(P, D), D, 0);

  async function bootV47() {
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

    // 1. 接入 03(微博v3) / 10(双群零预设) / 18(备忘录零预设) / 39(倒数日v2) / 01~12跳过v31假数据
    txt = txt
      .replace("stashAndPrepareV31(D);", "window.__v47Pre(D); if(Number(D.appId)===3){D.__prismRendered=true;return window.__v47LoadWb(P,D);} if(Number(D.appId)===10){D.__prismRendered=true;return window.__v47LoadGrp(P,D);} if(Number(D.appId)===18){D.__prismRendered=true;return window.__v47LoadMemo(P,D);} if(Number(D.appId)===39){D.__prismRendered=true;return window.__v47LoadDays(P,D);} if(Number(D.appId)>12){stashAndPrepareV31(D);}")
      .replace("attachPostRenderFixes(P, D);", "attachPostRenderFixes(P, D); window.__v47PostUiClean(D);");

    // 2. 彻底清理 v31 里写死的暗昧物品互动文案与 16号情侣忌口默认文案
    txt = txt
      .replace(/🌿 凑近轻嗅：萦绕着 \$\{cName\} 熟悉的清冽冷香与体温。/g, "🌿 细看这件物品的状态与质感。")
      .replace(/🤏 把玩「\$\{mainName\}」时，\$\{cName\} 目光微暗低声问：“翻到什么了？拿来我看看。”/g, "🤏 拿起「${mainName}」仔细查看了一遍。")
      .replace(/🫣 你悄悄把「\$\{mainName\}」顺进自己兜里，\$\{cName\} 假装没看见却勾起了唇角。/g, "🫣 随手把「${mainName}」暂时收了起来。")
      .replace(/🔦 UV紫光显影：「\$\{mainName\}」内侧留有常年摩挲的指痕与你们的名字缩写。/g, "🔦 仔细检查：「${mainName}」表面留有日常使用痕迹。")
      .replace(/Array\.of\("不吃香菜与重甜腻奶油", "偏爱家乡私房菜与威士忌", "熬夜冰美式会被你没收换温茶"\)/g, 'Array.of("依当前剧情饮食习惯")')
      .replace(/Array\.of\("生理期严禁碰冰水与生冷", "吃虾蟹懒得剥壳（主厨剥好喂）", "最爱甜品、剥壳甜虾与热汤锅"\)/g, 'Array.of("依当前剧情饮食习惯")');

    // 3. 禁用 13/14 顶豪假商品池
    txt = txt
      .replace("if ((id === 13 || id === 14) && isUltraRich(D)) {", "if (false) {")
      .replace("window.__prismMerge13 = function(customArr, baseArr, isSec, tier, mustIds) {", "window.__prismMerge13 = function(customArr, baseArr, isSec, tier, mustIds) { return Array.isArray(customArr)&&customArr.length?customArr.slice():(baseArr||Array.of());")
      .replace("window.__prismMerge14 = function(customArr, baseArr, tier, mustIds) {", "window.__prismMerge14 = function(customArr, baseArr, tier, mustIds) { return Array.isArray(customArr)&&customArr.length?customArr.slice():(baseArr||Array.of());");

    // 4. 15~36号全舱清零旧预设
    txt = txt
      .replace("D.__ensureTopicFeeds = (rawTp) => {", "D.__ensureTopicFeeds = (rawTp) => { return;")
      .replace(/if \(!Array\.isArray\(targetArr\) \|\| !Array\.isArray\(aiList\) \|\| !aiList\.length\) return;/g, "if (!Array.isArray(targetArr)) return; if (!Array.isArray(aiList) || !aiList.length) { window.__v47WipeEmpty(targetArr); return; }")
      .replace(/targetArr\.unshift\(\.\.\.adapted\);/g, "targetArr.splice(0, targetArr.length, ...adapted);")
      .replace(/targetArr\.unshift\(\.\.\.conv\);/g, "targetArr.splice(0, targetArr.length, ...conv);")
      .replace(/targetArr\.unshift\(\.\.\.aiList\);/g, "targetArr.splice(0, targetArr.length, ...aiList);");

    const s = document.createElement("script");
    s.textContent = txt;
    document.head.appendChild(s);
  }
  bootV47();
})();

(function() {
  const CDN_A = "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/";
  const CDN_B = "https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/";

  function extractClock(str, fallback) {
    const s = String(str || "");
    const m1 = s.match(/\b([01]?\d|2[0-3]):[0-5]\d\b/);
    if (m1) return m1.at(0);
    const m2 = s.match(/([子丑寅卯辰巳午未申酉戌亥]时(?:[一二三四]刻)?|[一二三四五]更)/);
    if (m2) return m2.at(0);
    return fallback;
  }

  function stripClock(str) {
    return String(str || "")
      .replace(/\b([01]?\d|2[0-3]):[0-5]\d\b/g, "")
      .replace(/([子丑寅卯辰巳午未申酉戌亥]时(?:[一二三四]刻)?|[一二三四五]更)/g, "")
      .trim();
  }

  function updateTopEnvBar(D) {
    const bar = document.querySelector(".p-env-bar");
    if (!bar) return;
    const cClock = D.charTime || extractClock(D.charCity, "22:30");
    const uClock = D.userTime || extractClock(D.userCity, cClock);
    const cLoc = stripClock(D.charCity) || ((D.charName || "他") + "所在空间");
    const uLoc = stripClock(D.userCity) || ((D.userName || "我") + "所在空间");
    const cWea = D.charWeather ? (" · " + D.charWeather) : "";
    const uWea = D.userWeather ? (" · " + D.userWeather) : "";
    bar.innerHTML =
      "<span>📍 " + cLoc + cWea + " · " + cClock + "</span>" +
      "<span style=\"color:#B993FF;font-weight:900\">⇄</span>" +
      "<span>📍 " + uLoc + uWea + " · " + uClock + "</span>";
  }

  function normalizeInfinite(D) {
    D.title = D.title || D.appTitle || D.appName || "PrismOS 专属全息视界";
    D.subtitle = D.subtitle || D.appDesc || ((D.charName || "他") + " ⇄ " + (D.userName || "我") + " · 实时交互终端");
    function mapItem(it) {
      const nm = it.name || it.title || it.tit || "交互条目";
      const ac = it.act || it.action || it.btn || "点击触发互动";
      return {
        name: nm,
        tag: it.tag || it.badge || "",
        desc: it.desc || it.body || it.text || it.content || "",
        secret: it.secret || it.hidden || it.scratch || "",
        act: ac,
        emoji: it.emoji || "✨",
        log: it.log || (ac + "：【" + nm + "】")
      };
    }
    const rawItems = Array.isArray(D.items) ? D.items : Array.of();
    if (Array.isArray(D.tabs) && D.tabs.length > 0) {
      if (typeof D.tabs.at(0) === "string") {
        const strTabs = D.tabs.slice();
        D.tabs = strTabs.map(function(tName, idx) {
          const matched = rawItems.filter(function(x) { return x.tab === tName; });
          const fallbackSlice = matched.length ? matched : (idx === 0 ? rawItems : Array.of());
          return { title: tName, items: fallbackSlice.map(mapItem) };
        });
      } else {
        D.tabs = D.tabs.map(function(tb) {
          return {
            title: tb.title || tb.name || "分区",
            items: (tb.items || Array.of()).map(mapItem)
          };
        });
      }
    } else {
      D.tabs = Array.of({ title: "✦ 核心视界", items: rawItems.map(mapItem) });
    }
  }

  function normalizeData(D) {
    if (!D || D.__hubV3Done) return D;
    D.__hubV3Done = true;
    const id = +(D.appId || 1);
    const cName = D.charName || "他";
    const uName = D.userName || "我";
    D.charName = cName;
    D.userName = uName;
    D.chips = D.chips || D.QuickCapsules || Array.of();
    D.charTime = D.charTime || extractClock(D.charCity, "22:30");
    D.userTime = D.userTime || extractClock(D.userCity, D.charTime);

    if (id === 1) {
      D.footprints = D.footprints || D.visitors || Array.of(
        { time: "刚刚 (停留10分钟)", act: "反复点开你的最新照片放大查看，顺手把你设为了置顶特别关心" },
        { time: "25分钟前", act: "翻看你过往动态，逐一排查评论区里出现的陌生互动名单" },
        { time: "今日稍早", act: "截图了你随口提过想吃的东西，私信叮嘱提前备好" }
      );
      D.posts = (D.posts || D.moments || Array.of()).map(function(p, idx) {
        const cmts = (p.cmts || p.comments || p.replies || Array.of()).map(function(c) {
          return { u: c.u || c.user || c.author || "好友", r: c.r || c.replyTo || "", t: c.t || c.txt || c.text || c.content || "❤️" };
        });
        let pol = p.polaroid;
        if (typeof pol === "string" || (!pol && (p.polaroidBack || p.back))) {
          pol = { scene: typeof pol === "string" ? pol : "📸 定格瞬间", back: p.polaroidBack || p.back || ("—— " + cName) };
        }
        return Object.assign({}, p, {
          id: idx + 1,
          who: p.who || (p.isChar ? "char" : (p.name === uName ? "user" : "npc")),
          name: p.name || p.user || p.author || (p.isChar ? cName : "好友"),
          text: p.text || p.body || p.content || p.desc || p.txt || p.t || "",
          revoked: p.revoked || p.recalled || p.recalledComment || "",
          polaroid: pol || null,
          likes: (Array.isArray(p.likes) && p.likes.length) ? p.likes : Array.of(cName, "共同死党", "头号闺蜜"),
          cmts: cmts
        });
      });
    } else if (id === 2) {
      D.notes = (D.notes || D.posts || Array.of()).map(function(n, idx) {
        return Object.assign({}, n, {
          id: idx + 1,
          author: n.author || n.user || n.u || uName,
          desc: n.desc || n.body || n.content || n.text || "",
          likes: n.likes || "3.8w",
          cmts: (n.cmts || n.comments || n.replies || Array.of()).map(function(c, ci) {
            return { id: ci + 1, u: c.u || c.user || c.author || "小红薯", isMomo: !!(c.isMomo || c.isChar), lk: Number(c.lk || c.likes) || (360 + ci * 90), ip: c.ip || "同城", t: c.t || c.txt || c.text || "太好磕了！！" };
          })
        });
      });
      const rawDms = D.dms || D.messages || Array.of();
      D.dms = rawDms.length ? rawDms.map(function(m, i) {
        return Object.assign({}, m, { id: i + 1, from: (m.from === "me" || m.who === "me" || m.who === "user") ? "me" : (m.from || m.u || m.user || "momo"), txt: m.txt || m.t || m.text || m.msg || "" });
      }) : Array.of(
        { id: 1, from: D.momoName || "momo (他的潜水小号)", time: "刚刚", txt: "刚看到你发的新笔记了……拍得很好看，外头风大记得穿好外套。" },
        { id: 2, from: "互动通知 · 赞和收藏", time: "5分钟前", txt: "用户 " + (D.momoName || "momo") + " 刚刚点赞并收藏了你主页的全部日常笔记！" }
      );
    } else if (id === 3) {
      D.trends = (D.trends || D.hotList || Array.of()).map(function(t, i) {
        return Object.assign({ rank: i + 1, topic: t.topic || t.title || "#实时热议#", heat: t.heat || "350.2万", tag: t.tag || "热", tc: t.tc || "#FF2D55" }, t);
      });
      D.feeds = (D.feeds || D.posts || Array.of()).map(function(f, idx) {
        const lkNum = parseInt(String(f.lk || f.likes || 36800).replace(/[^0-9]/g, ""), 10) || 36800;
        return Object.assign({}, f, {
          id: idx + 1, user: f.user || f.author || "认证大V", text: f.text || f.body || f.content || "", lk: lkNum, likes: lkNum,
          rp: parseInt(String(f.rp || f.reposts || 4200).replace(/[^0-9]/g, ""), 10) || 4200,
          cmts: (f.cmts || f.comments || f.replies || Array.of()).map(function(c) {
            return { u: c.u || c.user || "网友", ip: c.ip || "同城", lk: Number(c.lk || c.likes) || 680, t: c.t || c.txt || c.text || "前排！！", sub: Array.isArray(c.sub) ? c.sub : Array.of() };
          })
        });
      });
    } else if (id === 4) {
      D.tweets = (D.tweets || D.posts || Array.of()).map(function(t, idx) {
        return Object.assign({}, t, {
          id: idx + 1, tab: t.tab || (idx % 3 === 2 ? "following" : "forYou"), name: t.name || t.user || (t.isChar ? cName : "Global Insider"),
          handle: t.handle || (t.isChar ? (D.charHandle || "@official_him") : "@insider_news"),
          raw: t.raw || t.rawText || t.text || "", text: t.text || t.rawText || t.raw || "", trans: t.trans || t.transText || "",
          lk: parseInt(String(t.lk || t.likes || 52000).replace(/[^0-9]/g, ""), 10) || 52000,
          rp: parseInt(String(t.rp || t.retweets || 6400).replace(/[^0-9]/g, ""), 10) || 6400,
          cmts: (t.cmts || t.comments || t.replies || Array.of()).map(function(c) {
            return { n: c.n || c.name || c.u || "User", h: c.h || c.handle || "@user", t: c.t || c.txt || c.text || "🔥", isCatch: !!c.isCatch, isAlt: !!c.isAlt };
          })
        });
      });
    } else if (id === 7) {
      D.wvPosts = (D.wvPosts || D.artistPosts || D.posts || Array.of()).map(function(p, idx) {
        return Object.assign({}, p, {
          id: idx + 1, author: p.author || p.user || cName, text: p.text || p.body || p.content || "", likes: Number(p.likes || p.lk) || 88000,
          cmts: (p.cmts || p.comments || p.replies || Array.of()).map(function(c) { return { u: c.u || c.user || "粉丝", isRep: !!(c.isRep || c.isChar), t: c.t || c.txt || c.text || "❤️" }; })
        });
      });
      D.bubbles = (D.bubbles || D.bubbleMsgs || D.dms || Array.of()).map(function(b) {
        return Object.assign({}, b, { from: (b.from === "me" || b.who === "me" || b.who === "user") ? "me" : "char", txt: b.txt || b.t || b.text || b.msg || "" });
      });
      if (Array.isArray(D.moments)) D.moments.forEach(function(m, i) { m.id = i + 1; });
      if (Array.isArray(D.myCards)) D.myCards.forEach(function(c, i) { c.id = i + 1; });
    } else if (id === 10) {
      if (Array.isArray(D.broMsgs) && !D.broGroup) {
        D.broGroup = { name: D.groupName || "死党无内鬼私密群 (5)", revokedSecret: D.revokedSecret || D.recalledSecret, msgs: D.broMsgs };
      }
      if (D.recalledSecret && !D.revokedSecret) D.revokedSecret = D.recalledSecret;
      if (Array.isArray(D.famMsgs) && !D.famGroup) {
        D.famGroup = { name: "相亲相爱一家人 (8)", msgs: D.famMsgs };
      }
      Array.of(D.broGroup, D.famGroup).forEach(function(g) {
        if (g && Array.isArray(g.msgs)) {
          g.msgs.forEach(function(m) {
            m.who = (m.who === "char" || m.isChar) ? "char" : (m.who === "sys" || m.type === "sys" ? "sys" : "other");
            m.t = m.t || m.txt || m.text || m.msg || "";
            if (m.red && typeof m.red === "object") {
              g.redPacket = Object.assign({
                title: m.red.title || m.red.note || "专属封口费红包",
                total: m.red.total || m.red.amt || "8,888",
                myTake: m.red.myTake || "6,666",
                list: Array.of("死党A：抢到 1,222 元", "死党B：抢到 1,000 元 (嘴已焊死🤐)")
              }, g.redPacket || {});
              m.red = true;
            }
          });
        }
      });
    } else if (id === 11) {
      D.msgs = (D.msgs || D.messages || Array.of()).map(function(m, idx) {
        const copy = Object.assign({}, m, { id: idx + 1, t: m.t || m.txt || m.text || m.msg || "" });
        if (copy.live || copy._liveStatic) {
          const stTxt = copy._liveStatic || (typeof copy.live === "object" ? (copy.live.scene || copy.live.front || copy.live.title) : String(copy.live));
          const dyTxt = copy._liveDynamic || (typeof copy.live === "object" ? (copy.live.motion || copy.live.act || copy.live.desc || copy.live.detail || stTxt) : stTxt);
          copy.live = Object.assign({
            tag: "◎ LIVE 实况", cover: stTxt, front: stTxt, static: stTxt, scene: stTxt, title: stTxt, tit: stTxt,
            motion: dyTxt, act: dyTxt, dyn: dyTxt, dynamic: dyTxt, play: dyTxt, desc: dyTxt, detail: dyTxt, txt: dyTxt, t: dyTxt, text: dyTxt, sub: dyTxt, note: dyTxt, secret: dyTxt
          }, typeof copy.live === "object" ? copy.live : {});
        }
        return copy;
      });
    } else if (id === 12) {
      const upPts = "40,48,55,63,72,84,95".split(",").map(Number);
      const dnPts = "92,76,58,41,25,14,6".split(",").map(Number);
      if (Array.isArray(D.markets)) {
        D.markets.forEach(function(mk) { if (!Array.isArray(mk.pts) || mk.pts.length < 3) mk.pts = (mk.chg >= 0 ? upPts : dnPts); });
      }
      if (Array.isArray(D.articles)) {
        D.articles.forEach(function(a, i) {
          a.id = i + 1; a.body = a.body || a.content || a.text || "";
          a.cmts = (a.cmts || a.comments || a.replies || Array.of()).map(function(c) { return { u: c.u || c.user || "读者", t: c.t || c.txt || c.text || "已阅" }; });
        });
      }
      if (Array.isArray(D.timeline)) {
        D.timeline = D.timeline.map(function(tl, idx) {
          const tm = tl.time || tl.tm || tl.date || ("阶段 0" + (idx + 1));
          const pub = tl.pub || tl.surf || tl.surface || tl.title || tl.tit || tl.t || tl.evt || tl.head || "关键线索节点";
          const sec = tl.secret || tl.sec || tl.hid || tl.hidden || tl.truth || tl.desc || tl.detail || tl.d || tl.sub || tl.txt || tl.body || pub;
          return Object.assign({}, tl, {
            id: idx + 1, time: tm, tm: tm, date: tm,
            title: pub, tit: pub, t: pub, pub: pub, surf: pub, surface: pub, evt: pub, head: pub,
            secret: sec, sec: sec, hid: sec, hidden: sec, truth: sec, desc: sec, detail: sec, d: sec, sub: sec, txt: sec, body: sec
          });
        });
      }
    } else if (id === 18) {
      D.userNotes = D.userNotes || D.userMemos || Array.of();
    }
    return D;
  }

  function attachApp01Hooks(P, D) {
    const timer = setInterval(function() {
      if (!window.M1) return;
      clearInterval(timer);
      window.M1.toggleLike = function(pid) {
        const p = (D.posts || Array.of()).find(function(x) { return x.id == pid; });
        if (!p) return;
        p.likes = p.likes || Array.of();
        const u = D.userName || "我", idx = p.likes.indexOf(u);
        if (idx === -1) {
          p.likes.unshift(u); P.vibrate(18); P.burst("❤️", "rise", 8); P.toast("❤️ 已点赞！");
          P.log("在朋友圈给「" + (p.who === "char" ? D.charName : (p.name || u)) + "」的动态点了赞");
        } else { p.likes.splice(idx, 1); P.vibrate(10); P.toast("已取消点赞"); }
        const curOn = document.querySelector(".m1-fbar .on");
        const tTxt = curOn ? curOn.textContent : "";
        window.M1.setTab(tTxt.includes("只看") ? "char" : (tTxt.includes("仅我") ? "only" : (tTxt.includes("相册") ? "me" : "all")));
      };
      function bindLikes() {
        document.querySelectorAll(".m1-row").forEach(function(row) {
          const cmtBtn = row.querySelector("button.m1-btn[onclick*='M1.cmt']");
          if (!cmtBtn) return;
          const m = (cmtBtn.getAttribute("onclick") || "").match(/M1\.cmt\(([^)]+)\)/);
          if (!m) return;
          const pid = m.at(1), p = (D.posts || Array.of()).find(function(x) { return x.id == pid; });
          if (!p) return;
          const liked = (p.likes || Array.of()).includes(D.userName || "我");
          const lkLine = row.querySelector(".m1-lkline");
          if (lkLine && !lkLine.dataset.bound) {
            lkLine.dataset.bound = "1"; lkLine.style.cursor = "pointer";
            lkLine.onclick = function() { window.M1.toggleLike(pid); setTimeout(bindLikes, 30); };
          }
          const metaBox = row.querySelector(".m1-meta > div");
          if (metaBox && !metaBox.querySelector(".m1-like-pill")) {
            const btn = document.createElement("span");
            btn.className = "m1-like-pill";
            btn.style.cssText = "padding:2px 8px;border-radius:6px;cursor:pointer;font-size:10.5px;font-weight:800;background:" + (liked ? "#FFE4E6" : "var(--sub)") + ";color:" + (liked ? "#E11D48" : "var(--lnk)");
            btn.innerHTML = liked ? "❤️ 已赞" : "🤍 赞";
            btn.onclick = function() { window.M1.toggleLike(pid); setTimeout(bindLikes, 30); };
            metaBox.prepend(btn);
          }
        });
      }
      bindLikes();
      P.stage().addEventListener("click", function() { setTimeout(bindLikes, 40); });
    }, 70);
  }

  function attachApp03Hooks(P, D) {
    const timer = setInterval(function() {
      if (!window.WB) return;
      clearInterval(timer);
      const origLike = window.WB.like;
      window.WB.like = function(fid) {
        const f = (D.feeds || Array.of()).find(function(x) { return x.id == fid; });
        if (f) {
          const wasLiked = !!f.liked;
          if (origLike) origLike(fid);
          if (f.liked === wasLiked) f.liked = !wasLiked;
          const delta = f.liked ? 1 : -1;
          if (typeof f.lk === "number") f.lk += delta;
          if (typeof f.likes === "number") f.likes += delta;
        } else if (origLike) { origLike(fid); }
        setTimeout(syncDom, 25);
      };
      function syncDom() {
        document.querySelectorAll(".wb-card").forEach(function(card) {
          const inp = card.querySelector("input[id^='wbc-']");
          const fid = inp ? inp.id.replace("wbc-", "") : null;
          const f = fid ? (D.feeds || Array.of()).find(function(x) { return x.id == fid; }) : null;
          if (f) {
            card.querySelectorAll("[onclick*='WB.like']").forEach(function(btn) {
              btn.innerHTML = (f.liked ? "❤️ 已赞 " : "🤍 赞 ") + (f.lk || f.likes || 1);
              if (f.liked) btn.style.color = "#FF2D55";
            });
          }
        });
      }
      syncDom();
      P.stage().addEventListener("click", function() { setTimeout(syncDom, 35); });
    }, 70);
  }

  function loadFast(file, cb) {
    let done = false;
    function finish() {
      if (done) return;
      done = true;
      if (cb) cb();
    }
    const s1 = document.createElement("script");
    s1.src = CDN_A + file + ".js";
    s1.onload = finish;
    const fbTimer = setTimeout(function() {
      if (done) return;
      const s2 = document.createElement("script");
      s2.src = CDN_B + file + ".js";
      s2.onload = finish;
      document.head.appendChild(s2);
    }, 1800);
    s1.onerror = function() {
      clearTimeout(fbTimer);
      if (done) return;
      const s2 = document.createElement("script");
      s2.src = CDN_B + file + ".js";
      s2.onload = finish;
      document.head.appendChild(s2);
    };
    document.head.appendChild(s1);
  }

  async function fetchTextFast(file) {
    try {
      const r = await fetch(CDN_A + file + ".js");
      if (r.ok) return await r.text();
    } catch (e) {}
    const r2 = await fetch(CDN_B + file + ".js");
    return await r2.text();
  }

  async function loadRestoredPod(P, D, id, ns, file, pairStr) {
    const pairIds = pairStr.split(",");
    if (!Reflect.get(window, ns)) Reflect.set(window, ns, {});
    const nsObj = Reflect.get(window, ns);
    if (typeof Reflect.get(nsObj, String(id)) !== "function") {
      try {
        let code = await fetchTextFast(file);
        if (file === "v5c") code = code.replace(/1993\s*格兰多纳/g, "传世珍藏 格兰多纳");
        if (file === "v3b" && (D.charTaboo || D.userTaboo)) {
          const pos = Math.max(0, code.indexOf("charTaboo"));
          const seg = code.slice(pos, pos + 280);
          if (/charTaboo\s*\|\|\s*\[/.test(seg) && !Array.isArray(D.charTaboo)) {
            D.charTaboo = String(D.charTaboo).split(/[·,，；;]+/).map(function(s) { return s.trim(); }).filter(Boolean);
            D.userTaboo = String(D.userTaboo || "").split(/[·,，；;]+/).map(function(s) { return s.trim(); }).filter(Boolean);
          } else if (!/charTaboo\s*\|\|\s*\[/.test(seg) && Array.isArray(D.charTaboo)) {
            D.charTaboo = D.charTaboo.join(" · ");
            D.userTaboo = (D.userTaboo || Array.of()).join(" · ");
          }
        }
        const re = new RegExp("window\\." + ns + "\\s*=\\s*function", "g");
        let idx = 0;
        code = code.replace(re, function() {
          const k = pairIds.at(idx) || pairIds.at(0);
          idx += 1;
          return "window." + ns + '["' + k + '"] = function';
        });
        const sc = document.createElement("script");
        sc.textContent = code;
        document.head.appendChild(sc);
      } catch (e) {}
    }
    const fn = Reflect.get(Reflect.get(window, ns), String(id));
    if (typeof fn === "function") fn(P, D);
  }

  window.PRISM_DEV = function(P, D) {
    normalizeData(D);
    updateTopEnvBar(D);
    setTimeout(function() { updateTopEnvBar(D); }, 60);

    const id = +(D.appId || 1);
    if ((D.universalMode === true && id >= 38) || id >= 39 || id < 1) {
      normalizeInfinite(D);
      return P.renderInfinite(D);
    }
    if (id === 5 || id === 6 || id === 8 || id === 9) {
      return loadFast("v12-pro", function() {
        if (window.PRISM_PRO && typeof Reflect.get(window.PRISM_PRO, id) === "function") Reflect.get(window.PRISM_PRO, id)(P, D);
      });
    }
    if (id <= 7) {
      return loadFast("v1-router", function() {
        if (id === 1) attachApp01Hooks(P, D);
        if (id === 3) attachApp03Hooks(P, D);
      });
    }
    if (id === 10 || id === 11) {
      if (id === 11) {
        fetchTextFast("v2b").then(function(code) {
          const allKeys = Array.from(new Set((code.match(/\.([a-zA-Z0-9_]+)/g) || Array.of()).map(function(x) { return x.slice(1); }))).filter(function(k) { return k.length < 16; });
          (D.msgs || Array.of()).forEach(function(m) {
            if (m.live && typeof m.live === "object") {
              const dyn = m.live.motion || m.live.desc || m.live.scene || "实况动态画面";
              allKeys.forEach(function(k) {
                if (Reflect.get(m.live, k) === undefined && !/^(map|join|slice|find|push|includes|length|style|src|img|url)$/.test(k)) Reflect.set(m.live, k, dyn);
              });
            }
          });
          loadFast("v2b");
        }).catch(function() { loadFast("v2b"); });
        return;
      }
      return loadFast("v2b");
    }
    if (id === 12) {
      fetchTextFast("v2c").then(function(code) {
        const tlKeys = Array.from(new Set((code.match(/\btl\.([a-zA-Z0-9_]+)/g) || Array.of()).map(function(x) { return x.slice(3); })));
        (D.timeline || Array.of()).forEach(function(it) {
          tlKeys.forEach(function(k) { if (Reflect.get(it, k) === undefined) Reflect.set(it, k, it.secret || it.title || ""); });
        });
        loadFast("v2c");
      }).catch(function() { loadFast("v2c"); });
      return;
    }
    if (id <= 17) {
      if (id === 16 && (D.charTaboo || D.userTaboo)) return loadRestoredPod(P, D, id, "PRISM_V3", "v3b", "15,16");
      return loadFast("pod-3");
    }
    if (id <= 23) {
      const v4Cfg = { "18":{f:"v4a",p:"18,19"}, "19":{f:"v4a",p:"18,19"}, "20":{f:"v4b",p:"20,21"}, "21":{f:"v4b",p:"20,21"}, "22":{f:"v4c",p:"22,23"}, "23":{f:"v4c",p:"22,23"} };
      const c4 = Reflect.get(v4Cfg, String(id));
      return loadRestoredPod(P, D, id, "PRISM_V4", c4.f, c4.p);
    }
    if (id <= 29) {
      const v5Cfg = { "24":{f:"v5a",p:"24,25"}, "25":{f:"v5a",p:"24,25"}, "26":{f:"v5b",p:"26,27"}, "27":{f:"v5b",p:"26,27"}, "28":{f:"v5c",p:"28,29"}, "29":{f:"v5c",p:"28,29"} };
      const c5 = Reflect.get(v5Cfg, String(id));
      return loadRestoredPod(P, D, id, "PRISM_V5", c5.f, c5.p);
    }
    if (id <= 36) {
      const v6Map = { "30":"v6a", "31":"v6a", "32":"v6b", "33":"v6b", "34":"v6c-clean", "35":"v6d", "36":"v6d" };
      return loadFast(Reflect.get(v6Map, String(id)), function() {
        if (window.PRISM_V6 && typeof Reflect.get(window.PRISM_V6, id) === "function") Reflect.get(window.PRISM_V6, id)(P, D);
      });
    }
    if (id <= 38) {
      const v7File = id === 38 ? "v7b-origin" : "v7a-dynamic";
      return loadFast(v7File, function() {
        if (window.PRISM_V7 && typeof Reflect.get(window.PRISM_V7, id) === "function") Reflect.get(window.PRISM_V7, id)(P, D);
      });
    }
    normalizeInfinite(D);
    return P.renderInfinite(D);
  };

  if (window.PrismOS && document.getElementById("prism-stage")) {
    window.PRISM_DEV(window.PrismOS, window.PrismOS.data || window.PRISM_DATA || {});
  }
})();

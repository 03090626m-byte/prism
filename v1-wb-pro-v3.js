window.PRISM_WB3 = function(P, D) {
  const cName = String(D.charName || "他"), uName = String(D.userName || "我");
  const get = (o, k) => (o !== undefined && o !== null ? Reflect.get(o, k) : undefined);

  function pick(o, ...ks) {
    if (!o || typeof o !== "object") return "";
    for (let i = 0; i < ks.length; i++) {
      const v = get(o, ks.at(i));
      if (v !== undefined && v !== null && String(v).trim() !== "") return String(v);
    }
    return "";
  }

  function pickNum(o, ...ks) {
    if (!o || typeof o !== "object") return 0;
    for (let i = 0; i < ks.length; i++) {
      const v = get(o, ks.at(i));
      if (v === undefined || v === null || v === "") continue;
      if (typeof v === "number" && !isNaN(v)) return Math.round(v);
      const s = String(v).trim();
      const n = parseFloat(s.replace(/[^\d.-]/g, ""));
      if (!isNaN(n)) return /[万wW]/.test(s) ? Math.round(n * 10000) : Math.round(n);
    }
    return 0;
  }

  const localCity = String(D.userCity || D.charCity || "").split(/[·\s,，-]/).at(0).replace(/^中国/, "").trim();

  const feeds = (Array.isArray(D.feeds) ? D.feeds : Array.of()).map((x, idx) => {
    if (!x || typeof x !== "object") return null;
    const rawText = pick(x, "text", "content", "body", "txt", "t", "desc", "msg", "raw");
    const ipStr = pick(x, "ip", "loc", "location", "city", "region");
    const tabTag = pick(x, "tab", "cat", "channel", "zone");
    const tpFound = rawText.match(/#[^#]+#/);
    const topicStr = pick(x, "topic", "hashtag") || (tpFound ? tpFound.at(0) : "");
    const rawCmts = x.cmts || x.comments || x.replies || Array.of();
    const cmts = (Array.isArray(rawCmts) ? rawCmts : Array.of()).map(c => {
      if (typeof c === "string") return { u: "网友", ip: "", lk: 0, t: c, tr: "", sub: Array.of() };
      const rawSub = c.sub || c.subs || c.replies || Array.of();
      const sub = (Array.isArray(rawSub) ? rawSub : Array.of()).map(s => {
        if (typeof s === "string") return s;
        const su = pick(s, "u", "user", "author", "name");
        const stxt = pick(s, "t", "text", "txt", "content", "msg");
        const str = pick(s, "tr", "trans", "cn");
        return { t: su ? `${su}：${stxt}` : stxt, tr: str };
      });
      return {
        u: pick(c, "u", "user", "author", "name", "nick", "username") || "微博网友",
        ip: pick(c, "ip", "loc", "city", "region"),
        lk: pickNum(c, "lk", "likes", "like", "attitudes"),
        t: pick(c, "t", "text", "txt", "content", "body", "msg"),
        tr: pick(c, "tr", "trans", "translation", "cn"),
        sub: sub
      };
    });
    const rawImgs = x.imgs || x.images || x.pics || x.photos || Array.of();
    const imgs = Array.isArray(rawImgs) ? rawImgs.filter(u => typeof u === "string" && u.trim()) : Array.of();
    const isLoc = Boolean(x.isLocal || /local|同城/i.test(tabTag) || (localCity && ipStr.includes(localCity)));
    const isSup = Boolean(x.isSuper || /super|超话/i.test(tabTag));
    const isFol = Boolean(x.followed || x.isFollow || /follow|关注/i.test(tabTag));
    const safeId = String(x.id || (idx + 1)).replace(/[^a-zA-Z0-9_-]/g, "") || ("f" + (idx + 1));
    return {
      id: safeId,
      isMe: Boolean(x.isMe),
      followed: isFol,
      isLocal: isLoc,
      isSuper: isSup,
      user: pick(x, "user", "author", "name", "u", "nick", "username", "sender") || "微博网友",
      vip: pick(x, "vip", "badge", "verify"),
      vtag: pick(x, "vtag", "tag", "label", "role"),
      time: pick(x, "time", "createdAt", "date") || "刚刚",
      from: pick(x, "from", "source", "device"),
      ip: ipStr,
      topic: topicStr,
      text: rawText,
      tr: pick(x, "tr", "trans", "translation", "cn"),
      quote: pick(x, "quote", "retweet"),
      imgs: imgs,
      poll: x.poll || null,
      rp: pickNum(x, "rp", "reposts", "repost", "shares", "forwards", "rt"),
      lk: pickNum(x, "lk", "likes", "like", "likeCount", "attitudes"),
      liked: Boolean(x.liked),
      faved: Boolean(x.faved),
      cmts: cmts
    };
  }).filter(Boolean);

  const trends = (Array.isArray(D.trends) ? D.trends : Array.of()).map((x, i) => {
    if (typeof x === "string") return { topic: x, heat: "", tag: "", cat: "全部" };
    return {
      topic: pick(x, "topic", "title", "name", "word") || `热点 #${i + 1}`,
      heat: pick(x, "heat", "hot", "num", "score"),
      tag: pick(x, "tag", "badge", "label"),
      cat: pick(x, "cat", "category", "type") || "全部"
    };
  });

  const videos = (Array.isArray(D.videos) ? D.videos : Array.of()).map(v => {
    const rawDm = v.danmakus || v.danmaku || v.bullets || Array.of();
    return {
      user: pick(v, "user", "author", "name", "u") || "视频博主",
      time: pick(v, "time", "date") || "刚刚",
      views: pick(v, "views", "plays", "watch"),
      dur: pick(v, "dur", "duration", "len"),
      title: pick(v, "title", "name", "topic"),
      scene: pick(v, "scene", "desc", "text", "content", "txt"),
      danmakus: Array.isArray(rawDm) ? rawDm.map(d => typeof d === "string" ? d : pick(d, "t", "text", "txt")) : (typeof rawDm === "string" ? Array.of(rawDm) : Array.of())
    };
  });

  const drafts = (Array.isArray(D.drafts) ? D.drafts : Array.of()).map(d => ({
    time: pick(d, "time", "date") || "草稿",
    text: pick(d, "text", "content", "body", "txt", "t"),
    img: pick(d, "img", "image", "pic")
  }));

  const groups = (Array.isArray(D.groups) ? D.groups : Array.of()).map(g => ({
    name: pick(g, "name", "title") || "兴趣群",
    members: pick(g, "members", "count", "online") || "99+",
    desc: pick(g, "desc", "bio", "intro", "text"),
    joined: Boolean(g.joined)
  }));

  const visitors = (Array.isArray(D.visitors) ? D.visitors : Array.of()).map(v => typeof v === "string"
    ? { u: v, time: "近期", act: "访问了你的主页" }
    : {
        u: pick(v, "u", "user", "name", "author", "visitor", "nick", "username") || "匿名访客",
        time: pick(v, "time", "date") || "近期",
        act: pick(v, "act", "desc", "action", "text", "txt", "detail", "note", "behavior") || "查看了你的主页"
      });

  const shopItems = (Array.isArray(D.shopItems) ? D.shopItems : Array.of()).map(it => ({
    name: pick(it, "name", "title"),
    price: pickNum(it, "price", "amt")
  }));

  const normNotif = (arr) => (Array.isArray(arr) ? arr : Array.of()).map(n => typeof n === "string"
    ? { u: "系统提醒", time: "刚刚", txt: n }
    : {
        u: pick(n, "u", "user", "name", "author", "nick") || "微博用户",
        time: pick(n, "time", "date") || "刚刚",
        txt: pick(n, "txt", "text", "t", "content", "msg", "desc")
      });

  const rawN = D.notifications || {};
  const notifications = {
    at: normNotif(rawN.at || rawN.mentions),
    cmt: normNotif(rawN.cmt || rawN.comments),
    like: normNotif(rawN.like || rawN.likes)
  };

  const papaRaw = D.paparazzi || {};
  const papaObj = {
    from: pick(papaRaw, "from", "user", "name", "author", "sender"),
    price: pick(papaRaw, "price", "amt", "cost"),
    preview: pick(papaRaw, "preview", "text", "txt", "t", "content", "desc", "msg")
  };

  const hisLikes = (Array.isArray(D.hisSecretLikes) ? D.hisSecretLikes : Array.of()).map(l => ({
    time: pick(l, "time", "date") || "近期",
    topic: pick(l, "topic", "tag", "title"),
    post: pick(l, "post", "text", "txt", "t", "content", "desc")
  }));

  const calcUnread = () => notifications.at.length + notifications.cmt.length + notifications.like.length + (papaObj.from && st.papaStatus === 0 ? 1 : 0) + hisLikes.length;

  const st = {
    bTab: "home", hTab: "rec", skin: "light", onlineStatus: "● 在线",
    unreadCleared: false, walletBal: Number(D.walletBal) || 0,
    historyIds: Array.of(), hotFull: false, hotCat: "全部",
    topicView: null, searchKw: "", openCmtId: null, replyTarget: {},
    vidPlaying: null, subPage: null, modal: null, repostId: null,
    lightboxUrl: "", editDraftIdx: null, papaStatus: 0
  };

  const tagColors = { "爆": "#E11D48", "沸": "#FF6600", "热": "#FF8200", "新": "#FF4D8D", "娱": "#F59E0B", "火热": "#3B82F6", "荐": "#F59E0B" };

  function fmtTr(txt, tr) {
    const s = String(txt || "");
    if (!tr || s.includes(tr)) return s;
    return `${s}<div class="wb-tr">🌐 译：${String(tr).replace(/^(?:🌐\s*)?(?:译[:：]|\[译\]|【译】)\s*/, "")}</div>`;
  }

  function recordHistory(f) {
    if (!f) return;
    st.historyIds = Array.of(f.id).concat(st.historyIds.filter(x => String(x) !== String(f.id))).slice(0, 30);
  }

  const css = `#prism-stage{padding:0!important;overflow:hidden!important}
.wb-root{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--w-bg);color:var(--w-txt);font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;overflow:hidden;transition:background .2s,color .2s}
.wb-light{--w-bg:#F3F4F6;--w-card:#FFFFFF;--w-sub:#F7F7F8;--w-txt:#1A1A1A;--w-mut:#888;--w-line:#EFEFEF;--w-acc:#FF8200;--w-lnk:#3B6EAA;--w-inp:#F2F2F2}
.wb-dark{--w-bg:#0D0E12;--w-card:#16181F;--w-sub:#1F222B;--w-txt:#F3F4F6;--w-mut:#9CA3AF;--w-line:#262933;--w-acc:#FF8C1A;--w-lnk:#60A5FA;--w-inp:#232630}
.wb-pink{--w-bg:#FFF5F7;--w-card:#FFFFFF;--w-sub:#FFF0F3;--w-txt:#2B1920;--w-mut:#9D7180;--w-line:#FDE2E8;--w-acc:#EC4899;--w-lnk:#BE185D;--w-inp:#FCE7F3}
.wb-gold{--w-bg:#14120F;--w-card:#1E1B16;--w-sub:#28231C;--w-txt:#F5EFE6;--w-mut:#A89A85;--w-line:#332C22;--w-acc:#D97706;--w-lnk:#FBBF24;--w-inp:#2B261E}
.wb-scroll{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding-bottom:18px}
.wb-top{background:var(--w-card);border-bottom:1px solid var(--w-line);padding:9px 13px 8px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;gap:8px}
.wb-ch-logo{font-size:12.5px;font-weight:900;color:var(--w-acc);border:1.5px solid var(--w-acc);border-radius:6px;padding:1px 6px;cursor:pointer;white-space:nowrap}
.wb-ch-logo.on{background:var(--w-acc);color:#FFF}
.wb-htabs{display:flex;gap:16px;font-size:15px;color:var(--w-mut);font-weight:700}
.wb-htabs span{position:relative;padding-bottom:4px;cursor:pointer}
.wb-htabs span.on{color:var(--w-txt);font-weight:900}
.wb-htabs span.on::after{content:"";position:absolute;left:15%;right:15%;bottom:-2px;height:3.5px;border-radius:2px;background:var(--w-acc)}
.wb-plus{width:25px;height:25px;border-radius:50%;background:var(--w-acc);color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:16px;cursor:pointer;flex-shrink:0}
.wb-hotbar{background:rgba(59,130,246,.08);padding:8px 13px;font-size:12px;color:var(--w-lnk);font-weight:700;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--w-line);cursor:pointer}
.wb-card{background:var(--w-card);margin-bottom:8px;padding:13px 14px;border-bottom:1px solid var(--w-line)}
.wb-ch{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;gap:8px}
.wb-ch-l{display:flex;align-items:center;gap:9px;min-width:0;flex:1}
.wb-ava{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#FF8200,#FF2D55);color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:14.5px;position:relative;flex-shrink:0}
.wb-vdot{position:absolute;right:-1px;bottom:-1px;width:14px;height:14px;border-radius:50%;background:#E6162D;color:#FFF;font-size:9px;display:flex;align-items:center;justify-content:center;border:1.5px solid var(--w-card);font-weight:900}
.wb-uname{font-size:13.5px;font-weight:800;color:var(--w-acc);display:flex;align-items:center;gap:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wb-vip{font-size:9.5px;background:linear-gradient(90deg,#F59E0B,#EF4444);color:#FFF;padding:0 4px;border-radius:3px;font-weight:900;flex-shrink:0}
.wb-meta{font-size:10.5px;color:var(--w-mut);margin-top:2px;display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.wb-vtag{border:1px solid rgba(255,130,0,.45);color:var(--w-acc);font-size:9.5px;padding:0 4px;border-radius:3px}
.wb-fbtn{padding:4px 10px;border-radius:99px;font-size:11px;font-weight:800;cursor:pointer;flex-shrink:0;border:1px solid var(--w-acc);color:var(--w-acc);background:transparent}
.wb-fbtn.ed{border-color:var(--w-line);color:var(--w-mut);background:var(--w-sub)}
.wb-body{font-size:14px;line-height:1.65;color:var(--w-txt);margin-bottom:8px;white-space:pre-wrap;word-break:break-word}
.wb-tr{margin-top:5px;padding:5px 8px;border-radius:6px;background:rgba(59,130,246,.09);border-left:2.5px solid var(--w-lnk);font-size:11.5px;line-height:1.5;color:var(--w-txt);opacity:.9}
.wb-tp{color:var(--w-lnk);font-weight:700;cursor:pointer}
.wb-quote{background:var(--w-sub);border-radius:8px;padding:8px 10px;margin-bottom:8px;font-size:12.5px;color:var(--w-mut);border-left:3px solid var(--w-acc)}
.wb-imgs{display:grid;gap:5px;margin-bottom:9px}
.wb-imgs.c1{grid-template-columns:1fr}.wb-imgs.c2{grid-template-columns:1fr 1fr}.wb-imgs.c3{grid-template-columns:repeat(3,1fr)}
.wb-imgbox{border-radius:8px;overflow:hidden;background:#111;max-height:200px;cursor:pointer}
.wb-imgbox img{width:100%;height:100%;object-fit:cover;display:block}
.wb-poll{background:var(--w-sub);border-radius:10px;padding:10px;margin-bottom:9px;border:1px solid var(--w-line)}
.wb-popt{margin-top:6px;padding:7px 10px;border-radius:7px;background:var(--w-card);border:1px solid var(--w-line);font-size:12px;display:flex;justify-content:space-between;cursor:pointer}
.wb-popt.on{border-color:var(--w-acc);background:rgba(255,130,0,.1);font-weight:800}
.wb-acts{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--w-line);padding-top:9px;text-align:center;font-size:12px;color:var(--w-mut)}
.wb-acts span{cursor:pointer;display:flex;align-items:center;justify-content:center;gap:3px}
.wb-acts span.on{color:#FF2D55;font-weight:800}
.wb-cmts{margin-top:9px;background:var(--w-sub);border-radius:10px;padding:9px 10px}
.wb-cmt{font-size:12.5px;line-height:1.58;margin-bottom:8px;color:var(--w-txt);padding-bottom:7px;border-bottom:1px dashed var(--w-line)}
.wb-cmt:last-of-type{border-bottom:none;margin-bottom:3px}
.wb-cmt-hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:2px}
.wb-cmt b{color:var(--w-lnk);font-weight:700;cursor:pointer}
.wb-clk{font-size:11px;color:var(--w-mut);cursor:pointer;padding:1px 6px;border-radius:99px}
.wb-clk.on{color:#FF2D55;font-weight:800;background:rgba(255,45,85,.1)}
.wb-sub{margin-top:5px;padding:6px 8px;background:var(--w-card);border-radius:6px;font-size:11.8px;color:var(--w-txt);opacity:.88;line-height:1.5;border-left:2px solid var(--w-line)}
.wb-cinp-row{display:flex;gap:6px;margin-top:8px}
.wb-cinp{flex:1;padding:7px 10px;border-radius:16px;border:1px solid var(--w-line);font-size:12px;outline:none;background:var(--w-card);color:var(--w-txt)}
.wb-cbtn{padding:6px 12px;border-radius:16px;border:none;background:var(--w-acc);color:#FFF;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap}
.wb-disc-s{background:var(--w-card);padding:9px 12px;display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--w-line);flex-shrink:0}
.wb-sbox{flex:1;background:var(--w-inp);border-radius:18px;padding:7px 12px;display:flex;align-items:center;gap:6px}
.wb-sbox input{border:none;background:transparent;outline:none;font-size:12.5px;flex:1;color:var(--w-txt)}
.wb-hot2{background:var(--w-card);margin:8px 0;padding:12px 14px}
.wb-hot2-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;margin-top:10px}
.wb-h2-item{font-size:12.8px;color:var(--w-txt);font-weight:600;display:flex;align-items:center;gap:4px;cursor:pointer;overflow:hidden}
.wb-h2-item span.t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wb-tag{font-size:9.5px;padding:1px 4px;border-radius:3px;color:#FFF;font-weight:800;flex-shrink:0}
.wb-overlay{position:absolute;inset:0;z-index:60;background:var(--w-bg);display:flex;flex-direction:column;overflow:hidden}
.wb-hotfull-hd{background:linear-gradient(135deg,#FF9900 0%,#FF4F00 100%);color:#FFF;padding:14px 14px 16px;text-align:center;position:relative;flex-shrink:0}
.wb-hf-back{position:absolute;left:12px;top:14px;font-size:13px;font-weight:800;cursor:pointer;background:rgba(0,0,0,.18);padding:4px 10px;border-radius:12px}
.wb-hf-tabs{background:var(--w-card);display:flex;justify-content:space-around;padding:9px 4px;border-bottom:1px solid var(--w-line);font-size:13px;color:var(--w-mut);font-weight:700;flex-shrink:0}
.wb-hf-tabs span{cursor:pointer;padding-bottom:3px}
.wb-hf-tabs span.on{color:var(--w-txt);font-weight:900;border-bottom:2.5px solid var(--w-acc)}
.wb-hf-row{background:var(--w-card);padding:11px 14px;border-bottom:1px solid var(--w-line);display:flex;align-items:center;gap:10px;cursor:pointer}
.wb-msg-row{background:var(--w-card);padding:12px 14px;border-bottom:1px solid var(--w-line);display:flex;align-items:center;gap:12px;cursor:pointer}
.wb-micon{width:40px;height:40px;border-radius:50%;color:#FFF;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.wb-badge{background:#EF4444;color:#FFF;font-size:10px;font-weight:800;padding:1px 6px;border-radius:99px}
.wb-me-card{background:var(--w-card);margin:9px 11px;border-radius:12px;padding:13px;border:1px solid var(--w-line)}
.wb-me-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px 4px;text-align:center;font-size:11px;color:var(--w-txt)}
.wb-me-grid>div{cursor:pointer;padding:4px 0;border-radius:8px}
.wb-bnav{flex-shrink:0;background:var(--w-card);border-top:1px solid var(--w-line);display:grid;grid-template-columns:repeat(5,1fr);padding:6px 0 7px;text-align:center;font-size:10px;color:var(--w-mut);z-index:40}
.wb-bnav div{cursor:pointer;position:relative;display:flex;flex-direction:column;align-items:center;gap:1px}
.wb-bnav div.on{color:var(--w-txt);font-weight:900}
.wb-bnav i{font-style:normal;font-size:17.5px;line-height:1.1}
.wb-bdot{position:absolute;top:-2px;right:12px;background:#EF4444;color:#FFF;font-size:9px;padding:0 4px;border-radius:99px;font-weight:800}
.wb-modal{position:absolute;inset:0;background:rgba(0,0,0,.62);z-index:95;display:flex;align-items:flex-end;justify-content:center}
.wb-sheet{background:var(--w-card);color:var(--w-txt);width:100%;border-radius:16px 16px 0 0;padding:14px;max-height:80%;overflow-y:auto}`;

  window.WB3 = {
    setBTab(t) { st.bTab = t; st.hotFull = false; st.topicView = null; st.subPage = null; P.vibrate(10); draw(); },
    setHTab(t) { st.hTab = t; P.vibrate(10); draw(); },
    openHotFull() { st.hotFull = true; P.vibrate(12); draw(); },
    closeHotFull() { st.hotFull = false; P.vibrate(10); draw(); },
    setHotCat(c) { st.hotCat = c; draw(); },
    openTopicEnc(enc) {
      let clean = "";
      try { clean = decodeURIComponent(enc).trim(); } catch (e) { clean = String(enc || "").trim(); }
      if (!clean) return;
      if (!clean.startsWith("#")) clean = "#" + clean + "#";
      st.topicView = { topic: clean, sub: "hot" };
      st.openCmtId = null;
      P.vibrate(12); P.log(`在微博点开了热搜词条 ${clean} 浏览讨论`, true);
      draw();
    },
    closeTopic() { st.topicView = null; P.vibrate(10); draw(); },
    setTopicSub(s) { if (st.topicView) { st.topicView.sub = s; draw(); } },
    refreshFeeds(scopeLabel) {
      if (feeds.length > 1) {
        const first = feeds.shift();
        feeds.push(first);
      }
      P.vibrate(20);
      const tp = st.topicView ? st.topicView.topic : (scopeLabel || "首页推荐");
      P.toast("🔄 已刷新排序！点底部【一键秒拷回执】发给AI即可刷出下一批全新微博");
      P.log(`在微博「${tp}」点击了刷新，请基于当前最新剧情为该页面生成全新一批 6~10 条不重复网友的微博与热评`);
      draw();
    },
    setSearch(v) { st.searchKw = v; draw(); },
    openSub(p) { st.subPage = p; P.vibrate(12); draw(); },
    closeSub() { st.subPage = null; P.vibrate(10); draw(); },
    clearUnread() { st.unreadCleared = true; P.vibrate(15); P.toast("🧹 已清空未读红点"); draw(); },
    setSkin(sk) { st.skin = sk; P.vibrate(15); P.toast("🎨 皮肤已切换"); draw(); },
    openStatusModal() { st.modal = "status"; draw(); },
    setOnline(s) { st.onlineStatus = s; st.modal = null; P.vibrate(12); P.toast("状态已更新：" + s); P.log(`将微博在线状态改为「${s}」`, true); draw(); },
    toggleFollowById(fid) {
      const target = feeds.find(x => String(x.id) === String(fid)); if (!target) return;
      const user = target.user; const nextState = !target.followed;
      feeds.forEach(f => { if (f.user === user) f.followed = nextState; });
      P.vibrate(15); P.toast(nextState ? `✓ 已关注 ${user}` : `已取消关注 ${user}`);
      P.log(`在微博${nextState ? "关注了" : "取关了"}博主「${user}」`);
      draw();
    },
    toggleLike(id) {
      const f = feeds.find(x => String(x.id) === String(id)); if (!f) return;
      recordHistory(f); f.liked = !f.liked; f.lk = (f.lk || 0) + (f.liked ? 1 : -1);
      P.vibrate(15); if (f.liked) { P.burst("👍", "rise", 6); P.log(`在微博给「${f.user}」的博文点了赞`); }
      draw();
    },
    toggleFav(id) {
      const f = feeds.find(x => String(x.id) === String(id)); if (!f) return;
      recordHistory(f); f.faved = !f.faved;
      P.vibrate(14); P.toast(f.faved ? "⭐ 已收藏" : "已取消收藏");
      if (f.faved) P.log(`在微博收藏了「${f.user}」的帖子`);
      draw();
    },
    openRepost(id) { st.repostId = String(id); st.modal = "repost"; P.vibrate(12); draw(); },
    confirmRepost() {
      const f = feeds.find(x => String(x.id) === String(st.repostId)); if (!f) return;
      const qTxt = (document.getElementById("wb-rp-inp")?.value || "").trim() || "转发微博";
      f.rp = (f.rp || 0) + 1;
      feeds.unshift({
        id: String(Date.now()), isMe: true, followed: true, isLocal: false, isSuper: false,
        user: uName, vip: "VIP", vtag: "", time: "刚刚", from: "iPhone",
        ip: localCity || "本地", topic: f.topic || "", text: qTxt, tr: "",
        quote: `@${f.user}：${String(f.text || "").slice(0, 80)}...`, imgs: Array.of(), poll: null, rp: 0, lk: 0, liked: false, faved: false, cmts: Array.of()
      });
      st.modal = null; P.vibrate(20); P.burst("↻", "rise", 8); P.toast("↻ 已转发到主页");
      P.log(`在微博转发了「${f.user}」的帖子，附言：“${qTxt}”`);
      draw();
    },
    votePoll(fid, oi) {
      const f = feeds.find(x => String(x.id) === String(fid)); if (!f || !f.poll || f.poll.voted !== undefined) return;
      const opt = f.poll.opts.at(oi); if (!opt) return;
      f.poll.voted = oi; opt.n = (opt.n || 0) + 1;
      P.vibrate(18); P.toast(`📊 已投票：${opt.t}`);
      P.log(`在微博投票《${f.poll.q}》中投给了「${opt.t}」`);
      draw();
    },
    toggleCmt(id) {
      const sid = String(id);
      const f = feeds.find(x => String(x.id) === sid);
      recordHistory(f);
      st.openCmtId = (String(st.openCmtId || "") === sid ? null : sid);
      P.vibrate(10);
      draw();
    },
    likeCmt(fid, ci) {
      const f = feeds.find(x => String(x.id) === String(fid)); const c = f && f.cmts.at(ci); if (!c) return;
      c.liked = !c.liked; c.lk = (c.lk || 0) + (c.liked ? 1 : -1);
      P.vibrate(12); draw();
    },
    setReplyIdx(fid, ci) {
      const sid = String(fid);
      const f = feeds.find(x => String(x.id) === sid); const c = f && f.cmts.at(ci); if (!c) return;
      st.openCmtId = sid;
      st.replyTarget[sid] = c.u; P.vibrate(10); P.toast(`回复 @${c.u}`); draw();
      setTimeout(() => { const el = document.getElementById("wbc-" + sid); if (el) el.focus(); }, 40);
    },
    sendCmt(id) {
      const sid = String(id);
      const el = document.getElementById("wbc-" + sid); if (!el) return;
      const raw = el.value.trim(); if (!raw) { P.toast("写点什么再发吧"); return; }
      const f = feeds.find(x => String(x.id) === sid); if (!f) return;
      const repU = st.replyTarget[sid];
      const full = repU ? `回复 @${repU}：${raw}` : raw;
      f.cmts.unshift({ u: uName, ip: localCity || "本地", lk: 0, t: full, tr: "", sub: Array.of() });
      delete st.replyTarget[sid];
      P.vibrate(20); P.toast("💬 评论已发布");
      P.log(`在微博「${f.user}」的帖子下评论：“${full}”`);
      draw();
    },
    openLightboxEnc(enc) { try { st.lightboxUrl = decodeURIComponent(enc); } catch (e) { st.lightboxUrl = enc; } st.modal = "lightbox"; draw(); },
    closeModal() { st.modal = null; st.editDraftIdx = null; draw(); },
    openComposer(prefEnc, draftIdx) {
      st.modal = "composer"; st.editDraftIdx = (draftIdx !== undefined ? draftIdx : null);
      let pref = "";
      if (prefEnc) { try { pref = decodeURIComponent(prefEnc); } catch (e) { pref = prefEnc; } }
      st._prefTopic = pref || (st.topicView ? st.topicView.topic + " " : "");
      draw();
    },
    saveDraft() {
      const txt = (document.getElementById("wb-pub-txt")?.value || "").trim();
      const img = (document.getElementById("wb-pub-img")?.value || "").trim();
      if (!txt) { P.toast("空内容无法存草稿"); return; }
      const obj = { time: "刚刚保存", text: txt, img: img };
      if (st.editDraftIdx !== null) drafts.splice(st.editDraftIdx, 1, obj); else drafts.unshift(obj);
      st.modal = null; st.editDraftIdx = null;
      P.vibrate(15); P.toast("📝 已存入草稿箱"); draw();
    },
    pubWeibo() {
      const txt = (document.getElementById("wb-pub-txt")?.value || "").trim();
      const img = (document.getElementById("wb-pub-img")?.value || "").trim();
      if (!txt) { P.toast("请输入微博正文"); return; }
      const tpMatch = txt.match(/#[^#]+#/);
      if (st.editDraftIdx !== null) drafts.splice(st.editDraftIdx, 1);
      feeds.unshift({
        id: String(Date.now()), isMe: true, followed: true, isLocal: false, isSuper: false,
        user: uName, vip: "VIP", vtag: "", time: "刚刚", from: "iPhone",
        ip: localCity || "本地", topic: tpMatch ? tpMatch.at(0) : (st.topicView ? st.topicView.topic : ""),
        text: txt, tr: "", quote: "", imgs: img ? Array.of(img) : Array.of(), poll: null, rp: 0, lk: 0, liked: false, faved: false, cmts: Array.of()
      });
      st.modal = null; st.editDraftIdx = null;
      P.vibrate(25); P.burst("✨", "rise", 8); P.toast("✅ 微博已发布");
      P.log(`发布了新微博：“${txt}”${img ? `（配图：${img}）` : ""}`); draw();
    },
    delDraft(i) { drafts.splice(i, 1); P.toast("已删除草稿"); draw(); },
    toggleVidPlay(vi) { st.vidPlaying = (st.vidPlaying === vi ? null : vi); P.vibrate(12); draw(); },
    sendDanmaku(vi) {
      const el = document.getElementById("wb-dm-" + vi); if (!el) return;
      const t = el.value.trim(); if (!t) return;
      const v = videos.at(vi); if (!v) return;
      v.danmakus.unshift(uName + "：" + t);
      P.vibrate(15); P.toast("💬 弹幕已发送"); P.log(`在微博视频《${v.title}》发弹幕：“${t}”`); draw();
    },
    handlePapa(act) {
      st.papaStatus = act; P.vibrate(25);
      if (act === 1) { P.toast("💸 已买断底片"); P.log(`在微博私信买断了「${papaObj.from}」手里的底片`); }
      else { P.toast("🔥 已截图转发给 " + cName); P.log(`在微博私信无视敲诈，将截图发给了 ${cName}`); }
      draw();
    },
    teaseHisLike(idx) {
      const l = hisLikes.at(idx); if (!l) return;
      P.vibrate(20); P.burst("👀", "rise", 8); P.toast("📸 已截屏留证");
      P.log(`在微博动向发现 ${cName} 浏览/点赞了 ${l.topic || "某条动态"}，截屏留证`);
    },
    joinGroup(idx) {
      const g = groups.at(idx); if (!g) return;
      g.joined = !g.joined; P.vibrate(18);
      P.toast(g.joined ? `✅ 已加入「${g.name}」` : `已退出「${g.name}」`);
      if (g.joined) P.log(`在微博加入了兴趣群「${g.name}」`); draw();
    },
    boostTopic() {
      if (st.walletBal < 100) { P.toast("余额不足"); return; }
      st.walletBal -= 100; P.vibrate(25); P.burst("🔥", "rise", 10);
      P.toast("🔥 已为当前热搜买粉条加热");
      P.log(`在微博钱包花 ¥100 给当前热搜词条买了推广加热`); draw();
    }
  };

  function renderFeedCard(f) {
    const rawTxt = fmtTr(f.text, f.tr);
    const htmlTxt = rawTxt.replace(/(#[^#]+#)/g, m => `<span class="wb-tp" onclick="WB3.openTopicEnc('${encodeURIComponent(m)}')">${m}</span>`);
    const imgs = f.imgs || Array.of();
    const cCls = imgs.length === 1 ? "c1" : (imgs.length === 2 ? "c2" : "c3");
    const cmts = f.cmts || Array.of();
    const showCmt = (String(st.openCmtId || "") === String(f.id));
    const repHint = st.replyTarget[f.id] ? `回复 @${st.replyTarget[f.id]}...` : "写评论...";
    let pollHtml = "";
    if (f.poll && Array.isArray(f.poll.opts)) {
      const tot = f.poll.opts.reduce((a, b) => a + (b.n || 0), 0) || 1;
      pollHtml = `<div class="wb-poll"><b style="font-size:12.5px">📊 ${f.poll.q}</b>${f.poll.opts.map((o, oi) => {
        const pct = Math.round((o.n || 0) / tot * 100);
        return `<div class="wb-popt ${f.poll.voted === oi ? 'on' : ''}" onclick="WB3.votePoll('${f.id}',${oi})"><span>${o.t}</span><span>${f.poll.voted !== undefined ? pct + '% (' + o.n + ')' : '投票'}</span></div>`;
      }).join("")}</div>`;
    }
    const cmtPreviewHtml = (!showCmt && cmts.length) ? `<div class="wb-cmts" onclick="WB3.toggleCmt('${f.id}')" style="cursor:pointer">
      ${cmts.slice(0, 2).map(c => `<div class="wb-cmt" style="margin-bottom:5px;padding-bottom:4px"><b>${c.u}：</b>${fmtTr(c.t, c.tr)}</div>`).join("")}
      <div style="font-size:11.5px;color:var(--w-lnk);font-weight:700;padding-top:2px">展开全部 ${cmts.length} 条评论 / 参与回复 ›</div>
    </div>` : "";

    return `<div class="wb-card">
      <div class="wb-ch">
        <div class="wb-ch-l">
          <div class="wb-ava">${(f.user || "微").slice(0, 1)}${f.vip ? `<span class="wb-vdot">V</span>` : ""}</div>
          <div style="min-width:0">
            <div class="wb-uname"><span>${f.user}</span>${f.vip ? `<span class="wb-vip">👑 ${f.vip}</span>` : ""}</div>
            <div class="wb-meta">${f.vtag ? `<span class="wb-vtag">${f.vtag}</span>` : ""}<span>${f.time}</span>${f.from ? `<span>来自 ${f.from}</span>` : ""}${f.ip ? `<span>· ${f.ip}</span>` : ""}</div>
          </div>
        </div>
        ${!f.isMe ? `<button class="wb-fbtn ${f.followed ? 'ed' : ''}" onclick="WB3.toggleFollowById('${f.id}')">${f.followed ? "✓ 已关注" : "+ 关注"}</button>` : ""}
      </div>
      ${htmlTxt ? `<div class="wb-body">${htmlTxt}</div>` : ""}
      ${f.quote ? `<div class="wb-quote">${f.quote}</div>` : ""}
      ${imgs.length ? `<div class="wb-imgs ${cCls}">${imgs.map(u => `<div class="wb-imgbox" onclick="WB3.openLightboxEnc('${encodeURIComponent(u)}')"><img src="${u}"></div>`).join("")}</div>` : ""}
      ${pollHtml}
      <div class="wb-acts">
        <span onclick="WB3.openRepost('${f.id}')">↻ ${f.rp}</span>
        <span class="${showCmt ? 'on' : ''}" onclick="WB3.toggleCmt('${f.id}')">💬 ${cmts.length}</span>
        <span class="${f.liked ? 'on' : ''}" onclick="WB3.toggleLike('${f.id}')">${f.liked ? "👍" : "🤍"} ${f.lk}</span>
        <span class="${f.faved ? 'on' : ''}" onclick="WB3.toggleFav('${f.id}')">${f.faved ? "⭐" : "☆"}</span>
      </div>
      ${cmtPreviewHtml}
      ${showCmt ? `<div class="wb-cmts">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;font-size:11.5px;color:var(--w-mut)"><span>全部 ${cmts.length} 条热评</span><span onclick="WB3.toggleCmt('${f.id}')" style="color:var(--w-lnk);font-weight:700;cursor:pointer">收起 ▲</span></div>
        ${cmts.map((c, ci) => `<div class="wb-cmt">
          <div class="wb-cmt-hd">
            <div><b onclick="WB3.setReplyIdx('${f.id}',${ci})">${c.u}</b>${c.ip ? `<span style="color:var(--w-mut);font-size:10.5px"> · ${c.ip}</span>` : ""}</div>
            <span class="wb-clk ${c.liked ? 'on' : ''}" onclick="WB3.likeCmt('${f.id}',${ci})">👍 ${c.lk}</span>
          </div>
          <div onclick="WB3.setReplyIdx('${f.id}',${ci})">${fmtTr(c.t, c.tr)}</div>
          ${c.sub && c.sub.length ? `<div class="wb-sub">${c.sub.map(s => `<div>${typeof s === 'object' ? fmtTr(s.t, s.tr) : s}</div>`).join("")}</div>` : ""}
        </div>`).join("")}
        <div class="wb-cinp-row"><input id="wbc-${f.id}" class="wb-cinp" placeholder="${repHint}"><button class="wb-cbtn" onclick="WB3.sendCmt('${f.id}')">发送</button></div>
      </div>` : ""}
    </div>`;
  }

  function renderMain() {
    const unread = st.unreadCleared ? 0 : calcUnread();
    if (st.bTab === "home") {
      let list = feeds;
      if (st.hTab === "follow") list = feeds.filter(f => f.followed);
      else if (st.hTab === "local") list = feeds.filter(f => f.isLocal);
      else if (st.hTab === "super") list = feeds.filter(f => f.isSuper);
      else {
        const rec = feeds.filter(f => !f.isSuper);
        list = rec.length ? rec : feeds;
      }
      const topTrend = trends.at(0);
      return `<div class="wb-top">
        <div class="wb-ch-logo ${st.hTab === 'super' ? 'on' : ''}" onclick="WB3.setHTab('super')">超话</div>
        <div class="wb-htabs">
          <span class="${st.hTab === 'rec' ? 'on' : ''}" onclick="WB3.setHTab('rec')">推荐</span>
          <span class="${st.hTab === 'follow' ? 'on' : ''}" onclick="WB3.setHTab('follow')">关注</span>
          <span class="${st.hTab === 'local' ? 'on' : ''}" onclick="WB3.setHTab('local')">同城</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <span onclick="WB3.refreshFeeds('${st.hTab}')" style="font-size:15px;cursor:pointer" title="刷新">🔄</span>
          <div class="wb-plus" onclick="WB3.openComposer('')">＋</div>
        </div>
      </div>
      <div class="wb-scroll">
        ${topTrend ? `<div class="wb-hotbar" onclick="WB3.openTopicEnc('${encodeURIComponent(topTrend.topic)}')"><span>🔥 ${topTrend.topic.replace(/#/g, "")}</span><span>查看热议 ›</span></div>` : ""}
        ${st.hTab === "super" && D.superTopic ? `<div class="wb-card" style="background:rgba(255,130,0,.07)"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:15px;color:var(--w-acc)">💎 ${D.superTopic.name || "超话社区"}</b><button class="wb-cbtn" onclick="P.toast('✅ 超话签到成功');P.log('在超话完成了每日签到')">签到</button></div><div style="font-size:11.5px;color:var(--w-mut);margin-top:4px">${D.superTopic.fans || ""} ${D.superTopic.desc || ""}</div></div>` : ""}
        ${list.length ? list.map(renderFeedCard).join("") : `<div style="padding:40px 16px;text-align:center;color:var(--w-mut);font-size:13px">暂无相关动态</div>`}
        <div style="padding:10px 14px;text-align:center"><button class="wb-fbtn" style="width:100%;padding:8px;font-size:12px" onclick="WB3.refreshFeeds('${st.hTab}')">🔄 刷新换一批动态</button></div>
      </div>`;
    }

    if (st.bTab === "video") {
      return `<div class="wb-top"><b style="font-size:15.5px">视频</b><span style="font-size:11.5px;color:var(--w-mut)">实时热点直击</span></div>
      <div class="wb-scroll">
        ${videos.length ? videos.map((v, vi) => `<div class="wb-card">
          <div onclick="WB3.toggleVidPlay(${vi})" style="border-radius:10px;background:#111;color:#FFF;padding:15px 14px;min-height:145px;display:flex;flex-direction:column;justify-content:space-between;margin-bottom:8px;cursor:pointer">
            <div style="display:flex;justify-content:space-between;font-size:11px;color:#FDE047"><span>${st.vidPlaying === vi ? "⏸ 播放中..." : "▶ 点击播放"} ${v.views ? "· " + v.views + "观看" : ""}</span><span>${v.dur}</span></div>
            <div style="font-size:13px;line-height:1.6;margin:10px 0">${v.scene}</div>
            <div style="font-size:11px;opacity:.82">@${v.user} · ${v.time}</div>
          </div>
          <div style="font-size:13.5px;font-weight:800;margin-bottom:6px">${v.title}</div>
          <div style="font-size:11.5px;color:var(--w-mut);margin-bottom:7px">${v.danmakus.map(d => `<span style="display:inline-block;background:var(--w-sub);padding:2px 7px;border-radius:99px;margin:2px 4px 2px 0">${d}</span>`).join("")}</div>
          <div class="wb-cinp-row"><input id="wb-dm-${vi}" class="wb-cinp" placeholder="发条弹幕..."><button class="wb-cbtn" onclick="WB3.sendDanmaku(${vi})">弹幕</button></div>
        </div>`).join("") : `<div style="padding:40px 16px;text-align:center;color:var(--w-mut);font-size:13px">暂无关联热点视频</div>`}
      </div>`;
    }

    if (st.bTab === "discover") {
      const kw = st.searchKw.trim();
      const resFeeds = kw ? feeds.filter(f => (f.text + f.user + f.topic).includes(kw)) : feeds.slice(0, 6);
      const topT = trends.at(0);
      return `<div class="wb-disc-s">
        <div class="wb-sbox"><span>🔍</span><input value="${st.searchKw}" oninput="WB3.setSearch(this.value)" placeholder="大家正在搜：${topT ? topT.topic.replace(/#/g, '') : '实时热搜'}">${kw ? `<span onclick="WB3.setSearch('')" style="cursor:pointer;color:var(--w-mut)">✕</span>` : ""}</div>
        <span style="color:var(--w-acc);font-weight:800;font-size:13px;cursor:pointer" onclick="WB3.openHotFull()">搜索</span>
      </div>
      <div class="wb-scroll">
        <div class="wb-hot2">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <b style="font-size:15px">🔍 微博热搜</b>
            <span style="font-size:12px;color:var(--w-mut);cursor:pointer" onclick="WB3.openHotFull()">热搜雷达 ›</span>
          </div>
          <div class="wb-hot2-grid">
            ${trends.slice(0, 11).map(t => `<div class="wb-h2-item" onclick="WB3.openTopicEnc('${encodeURIComponent(t.topic)}')">
              <span class="t">${t.topic.replace(/#/g, "")}</span>
              ${t.tag ? `<span class="wb-tag" style="background:${tagColors[t.tag] || '#FF8200'}">${t.tag}</span>` : ""}
            </div>`).join("")}
            <div class="wb-h2-item" style="color:var(--w-acc);font-weight:800" onclick="WB3.openHotFull()">更多热搜 ›</div>
          </div>
        </div>
        <div style="padding:4px 14px 6px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;font-weight:800;color:var(--w-mut)">
          <span>${kw ? `搜索「${kw}」的结果（${resFeeds.length}）` : "热点"}</span>
          <span onclick="WB3.refreshFeeds('发现页热点')" style="color:var(--w-acc);cursor:pointer">🔄 刷新</span>
        </div>
        ${resFeeds.length ? resFeeds.map(renderFeedCard).join("") : `<div style="padding:30px;text-align:center;color:var(--w-mut);font-size:12.5px">没有搜到相关微博</div>`}
      </div>`;
    }

    if (st.bTab === "msg") {
      const topT = trends.at(0);
      return `<div class="wb-top">
        <span onclick="WB3.openSub('groups')" style="font-size:13px;color:var(--w-txt);font-weight:700;cursor:pointer">发现群</span>
        <b style="font-size:15.5px;border-bottom:3px solid var(--w-acc);padding-bottom:2px">消息 ${unread ? `<span class="wb-badge">${unread}</span>` : ""}</b>
        <span onclick="WB3.clearUnread()" style="font-size:16px;cursor:pointer">🧹</span>
      </div>
      <div class="wb-scroll">
        <div class="wb-msg-row" onclick="WB3.openSub('at')"><div class="wb-micon" style="background:#56B4E9">@</div><div style="flex:1;font-size:14px;font-weight:600">@我的</div>${!st.unreadCleared && notifications.at.length ? `<span class="wb-badge">${notifications.at.length}</span>` : ""}<span style="color:var(--w-mut)">›</span></div>
        <div class="wb-msg-row" onclick="WB3.openSub('cmt')"><div class="wb-micon" style="background:#34C759">💬</div><div style="flex:1;font-size:14px;font-weight:600">评论</div>${!st.unreadCleared && notifications.cmt.length ? `<span class="wb-badge">${notifications.cmt.length}</span>` : ""}<span style="color:var(--w-mut)">›</span></div>
        <div class="wb-msg-row" onclick="WB3.openSub('like')"><div class="wb-micon" style="background:#FF9500">👍</div><div style="flex:1;font-size:14px;font-weight:600">赞</div>${!st.unreadCleared && notifications.like.length ? `<span class="wb-badge">${notifications.like.length}</span>` : ""}<span style="color:var(--w-mut)">›</span></div>
        ${papaObj.from ? `<div class="wb-msg-row" onclick="WB3.openSub('papa')">
          <div class="wb-micon" style="background:#1F2937">🕵️</div>
          <div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between"><b style="font-size:13.5px">${papaObj.from}</b><span style="font-size:11px;color:var(--w-mut)">未关注人私信</span></div><div style="font-size:12px;color:var(--w-mut);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px">${papaObj.preview}</div></div>
          ${st.papaStatus === 0 ? `<span class="wb-badge">1</span>` : `<span style="font-size:11px;color:#10B981">已处理</span>`}
        </div>` : ""}
        ${hisLikes.length ? `<div class="wb-msg-row" onclick="WB3.openSub('his')">
          <div class="wb-micon" style="background:#EC4899">👀</div>
          <div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between"><b style="font-size:13.5px">特别关注 · ${cName}的动向</b><span style="font-size:11px;color:var(--w-mut)">近期</span></div><div style="font-size:12px;color:var(--w-mut);margin-top:2px">监测到 ${hisLikes.length} 条近期浏览/点赞动态</div></div>
          ${!st.unreadCleared ? `<span class="wb-badge">${hisLikes.length}</span>` : ""}
        </div>` : ""}
        <div class="wb-msg-row" onclick="WB3.openHotFull()">
          <div class="wb-micon" style="background:#F59E0B">📰</div>
          <div style="flex:1"><b style="font-size:13.5px">热搜简报</b><div style="font-size:12px;color:var(--w-mut);margin-top:2px">${topT ? "微博热搜：" + topT.topic.replace(/#/g, '') : '点击查看最新榜单'}</div></div>
        </div>
      </div>`;
    }

    const folCnt = feeds.filter(f => f.followed).length;
    const myPosts = feeds.filter(f => f.isMe);
    return `<div class="wb-scroll">
      <div class="wb-me-card" style="display:flex;align-items:center;gap:12px">
        <div class="wb-ava" style="width:54px;height:54px;font-size:20px">${uName.slice(0, 1)}</div>
        <div style="flex:1">
          <div style="font-size:16.5px;font-weight:900">${uName} <span class="wb-vip">VIP</span></div>
          <div style="font-size:11.5px;color:var(--w-mut);margin-top:2px">简介：${D.userBio || "暂无简介"}</div>
          <span onclick="WB3.openStatusModal()" style="display:inline-block;margin-top:5px;font-size:10.5px;background:rgba(16,185,129,.12);color:#10B981;padding:2px 9px;border-radius:99px;font-weight:700;cursor:pointer">${st.onlineStatus} ›</span>
        </div>
      </div>
      <div class="wb-me-card" style="display:grid;grid-template-columns:repeat(4,1fr);text-align:center">
        <div onclick="P.toast('向下滑动查看原创微博')" style="cursor:pointer"><b style="font-size:16px">${myPosts.length}</b><div style="font-size:11px;color:var(--w-mut)">微博</div></div>
        <div onclick="WB3.setBTab('home');WB3.setHTab('follow')" style="cursor:pointer"><b style="font-size:16px">${folCnt}</b><div style="font-size:11px;color:var(--w-mut)">关注</div></div>
        <div onclick="P.toast('当前共 ${D.fansCount || 0} 位粉丝')" style="cursor:pointer"><b style="font-size:16px">${D.fansCount || 0}</b><div style="font-size:11px;color:var(--w-mut)">粉丝</div></div>
        <div onclick="WB3.openSub('visitors')" style="cursor:pointer"><b style="font-size:16px;color:#EF4444">${visitors.length}</b><div style="font-size:11px;color:var(--w-mut)">访客</div></div>
      </div>
      <div class="wb-me-card">
        <div class="wb-me-grid">
          <div onclick="WB3.openSub('album')"><div style="font-size:20px">🖼️</div>我的相册</div>
          <div onclick="WB3.openSub('favs')"><div style="font-size:20px">⭐</div>赞/收藏</div>
          <div onclick="WB3.openSub('history')"><div style="font-size:20px">🕒</div>浏览记录</div>
          <div onclick="WB3.openSub('drafts')"><div style="font-size:20px">📝</div>草稿(${drafts.length})</div>
          <div onclick="WB3.openSub('wallet')"><div style="font-size:20px">💰</div>我的钱包</div>
          <div onclick="WB3.openSub('shop')"><div style="font-size:20px">🛍️</div>微博购</div>
          <div onclick="WB3.openSub('creator')"><div style="font-size:20px">💡</div>创作中心</div>
          <div onclick="WB3.openSub('skin')"><div style="font-size:20px">👕</div>个性皮肤</div>
        </div>
      </div>
      ${myPosts.length ? myPosts.map(renderFeedCard).join("") : `<div style="text-align:center;color:var(--w-mut);font-size:12px;padding:18px">暂无原创微博</div>`}
    </div>`;
  }

  function renderOverlays() {
    let html = "";
    if (st.hotFull) {
      const cats = Array.of("全部", "文娱", "社会", "同城");
      let list = st.hotCat === "全部" ? trends : trends.filter(t => t.cat === st.hotCat);
      if (!list.length) list = trends;
      html += `<div class="wb-overlay">
        <div class="wb-hotfull-hd">
          <span class="wb-hf-back" onclick="WB3.closeHotFull()">‹ 返回</span>
          <div style="font-size:22px;font-weight:900;font-style:italic;letter-spacing:1px">微博热搜</div>
          <div style="font-size:11px;opacity:.92;margin-top:2px">懂你的热点雷达 · 实时更新</div>
        </div>
        <div class="wb-hf-tabs">${cats.map(c => `<span class="${st.hotCat === c ? 'on' : ''}" onclick="WB3.setHotCat('${c}')">${c}</span>`).join("")}</div>
        <div class="wb-scroll">
          ${list.map((t, i) => `<div class="wb-hf-row" onclick="WB3.openTopicEnc('${encodeURIComponent(t.topic)}')">
            <b style="width:22px;text-align:center;font-size:14.5px;font-style:italic;color:${i < 3 ? '#EF4444' : '#F59E0B'}">${i + 1}</b>
            <div style="flex:1;font-size:13.8px;font-weight:600">${t.topic.replace(/#/g, "")} <span style="font-size:11px;color:var(--w-mut);font-weight:400;margin-left:4px">${t.heat}</span></div>
            ${t.tag ? `<span class="wb-tag" style="background:${tagColors[t.tag] || '#FF8200'}">${t.tag}</span>` : ""}
          </div>`).join("")}
        </div>
      </div>`;
    }

    if (st.topicView) {
      const clean = st.topicView.topic.replace(/#/g, "");
      let tFeeds = feeds.filter(f => (f.topic || "").includes(clean) || (f.text || "").includes(clean));
      if (st.topicView.sub === "new") tFeeds = tFeeds.slice().reverse();
      html += `<div class="wb-overlay" style="z-index:70">
        <div class="wb-top">
          <span onclick="WB3.closeTopic()" style="font-size:14px;font-weight:800;cursor:pointer;color:var(--w-acc)">‹ 返回</span>
          <b style="font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:56%">${st.topicView.topic}</b>
          <button class="wb-cbtn" onclick="WB3.openComposer('${encodeURIComponent(st.topicView.topic + " ")}')">参与发博</button>
        </div>
        <div class="wb-hf-tabs">
          <span class="${st.topicView.sub === 'hot' ? 'on' : ''}" onclick="WB3.setTopicSub('hot')">综合热门</span>
          <span class="${st.topicView.sub === 'new' ? 'on' : ''}" onclick="WB3.setTopicSub('new')">实时最新</span>
        </div>
        <div class="wb-scroll">
          ${tFeeds.length ? tFeeds.map(renderFeedCard).join("") : `<div style="padding:36px 16px;text-align:center;color:var(--w-mut);font-size:13px">该词条下暂无收录博文</div>`}
          <div style="padding:12px 14px;text-align:center">
            <button class="wb-fbtn" style="width:100%;padding:9px;font-size:12.5px" onclick="WB3.refreshFeeds('${st.topicView.topic}')">🔄 刷新该话题更多实时讨论</button>
          </div>
        </div>
      </div>`;
    }

    if (st.subPage) {
      const titleMap = { at: "@我的", cmt: "收到的评论", like: "收到的赞", papa: "未关注人私信", his: `${cName}的动向`, groups: "发现兴趣群", album: "我的相册", favs: "赞与收藏", history: "浏览记录", drafts: "草稿箱", wallet: "我的钱包", shop: "微博购", creator: "创作中心", skin: "个性皮肤", visitors: "主页访客" };
      let body = "";
      if (st.subPage === "papa" && papaObj.from) {
        body = `<div class="wb-card"><b style="color:#E11D48;font-size:14px">📩 ${papaObj.from}</b><div style="font-size:13px;line-height:1.65;margin:10px 0">${papaObj.preview}</div>${papaObj.price ? `<div style="font-size:12.5px;font-weight:800;color:var(--w-acc);margin-bottom:10px">要价：${papaObj.price}</div>` : ""}<div style="display:flex;gap:8px"><button class="wb-cbtn" style="flex:1;background:#111" onclick="WB3.handlePapa(1)">💸 买断底片</button><button class="wb-cbtn" style="flex:1;background:#E11D48" onclick="WB3.handlePapa(2)">🔥 截图发给${cName}</button></div></div>`;
      } else if (st.subPage === "his") {
        body = hisLikes.map((l, i) => `<div class="wb-card"><div style="font-size:11.5px;color:var(--w-mut)">${l.time} · <span class="wb-tp" onclick="WB3.closeSub();WB3.openTopicEnc('${encodeURIComponent(l.topic)}')">${l.topic}</span></div><div style="font-size:13.5px;line-height:1.6;margin:6px 0">${l.post}</div><button class="wb-fbtn" onclick="WB3.teaseHisLike(${i})">📸 截屏留证</button></div>`).join("");
      } else if (st.subPage === "groups") {
        body = groups.length ? groups.map((g, gi) => `<div class="wb-card" style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div><b style="font-size:14px">${g.name}</b><div style="font-size:11.5px;color:var(--w-mut);margin-top:3px">${g.members} 人在线 · ${g.desc}</div></div><button class="wb-fbtn ${g.joined ? 'ed' : ''}" onclick="WB3.joinGroup(${gi})">${g.joined ? "✓ 已加群" : "+ 加入"}</button></div>`).join("") : `<div style="padding:36px;text-align:center;color:var(--w-mut);font-size:13px">暂无推荐群聊</div>`;
      } else if (st.subPage === "at" || st.subPage === "cmt" || st.subPage === "like") {
        const arr = get(notifications, st.subPage) || Array.of();
        body = arr.length ? arr.map(n => `<div class="wb-card"><b style="color:var(--w-lnk)">${n.u}</b> <span style="font-size:11px;color:var(--w-mut)">${n.time}</span><div style="font-size:13px;margin-top:5px;line-height:1.5">${n.txt}</div></div>`).join("") : `<div style="padding:32px;text-align:center;color:var(--w-mut);font-size:12.5px">暂无新记录</div>`;
      } else if (st.subPage === "favs") {
        const fList = feeds.filter(x => x.liked || x.faved);
        body = fList.length ? fList.map(renderFeedCard).join("") : `<div style="padding:36px;text-align:center;color:var(--w-mut);font-size:13px">暂无点赞或收藏记录</div>`;
      } else if (st.subPage === "history") {
        const hList = st.historyIds.map(id => feeds.find(x => String(x.id) === String(id))).filter(Boolean);
        body = hList.length ? hList.map(renderFeedCard).join("") : `<div style="padding:36px;text-align:center;color:var(--w-mut);font-size:13px">暂无浏览记录</div>`;
      } else if (st.subPage === "drafts") {
        body = drafts.length ? drafts.map((dr, di) => `<div class="wb-card"><div style="font-size:11px;color:var(--w-mut)">${dr.time}</div><div style="font-size:13.5px;margin:6px 0">${dr.text}</div><div style="display:flex;gap:8px"><button class="wb-cbtn" onclick="WB3.closeSub();WB3.openComposer('',${di})">继续编辑</button><button class="wb-fbtn ed" onclick="WB3.delDraft(${di})">删除</button></div></div>`).join("") : `<div style="padding:36px;text-align:center;color:var(--w-mut);font-size:13px">草稿箱为空</div>`;
      } else if (st.subPage === "wallet") {
        body = `<div class="wb-card" style="text-align:center"><div style="font-size:12px;color:var(--w-mut)">微博钱包可用余额</div><div style="font-size:32px;font-weight:900;color:var(--w-acc);margin:8px 0">¥ ${st.walletBal.toFixed(2)}</div><button class="wb-cbtn" onclick="WB3.boostTopic()">🔥 给当前热搜买推广加热</button></div>`;
      } else if (st.subPage === "skin") {
        const skins = Array.of({ k: "light", n: "☀️ 经典纯白" }, { k: "dark", n: "🌙 暗夜护眼" }, { k: "pink", n: "🌸 樱花粉韵" }, { k: "gold", n: "✨ 黑金典雅" });
        body = `<div class="wb-card" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${skins.map(s => `<button class="wb-fbtn ${st.skin === s.k ? '' : 'ed'}" style="padding:12px;font-size:13px" onclick="WB3.setSkin('${s.k}')">${s.n}</button>`).join("")}</div>`;
      } else if (st.subPage === "visitors") {
        body = visitors.length ? visitors.map(v => `<div class="wb-card"><div style="display:flex;justify-content:space-between"><b style="color:var(--w-lnk)">${v.u}</b><span style="font-size:11px;color:var(--w-mut)">${v.time}</span></div><div style="font-size:12.5px;margin-top:4px;color:var(--w-mut)">${v.act}</div></div>`).join("") : `<div style="padding:36px;text-align:center;color:var(--w-mut);font-size:13px">暂无访客记录</div>`;
      } else if (st.subPage === "album") {
        const allImgs = feeds.filter(f => f.imgs && f.imgs.length).flatMap(f => f.imgs);
        body = allImgs.length ? `<div class="wb-card"><div class="wb-imgs c3">${allImgs.map(u => `<div class="wb-imgbox" onclick="WB3.openLightboxEnc('${encodeURIComponent(u)}')"><img src="${u}"></div>`).join("")}</div></div>` : `<div style="padding:36px;text-align:center;color:var(--w-mut);font-size:13px">暂无相册图片</div>`;
      } else if (st.subPage === "creator") {
        body = `<div class="wb-card"><b style="font-size:14px">📊 今日互动数据</b><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px;text-align:center"><div style="background:var(--w-sub);padding:10px;border-radius:8px"><b>${feeds.reduce((a, b) => a + (b.lk || 0), 0)}</b><div style="font-size:11px;color:var(--w-mut)">全站互动</div></div><div style="background:var(--w-sub);padding:10px;border-radius:8px"><b>${visitors.length}</b><div style="font-size:11px;color:var(--w-mut)">主页访客</div></div><div style="background:var(--w-sub);padding:10px;border-radius:8px"><b>${feeds.filter(f => f.isMe).length}</b><div style="font-size:11px;color:var(--w-mut)">原创微博</div></div></div></div>`;
      } else if (st.subPage === "shop") {
        body = shopItems.length ? shopItems.map(it => `<div class="wb-card" style="display:flex;justify-content:space-between;align-items:center"><div><b>${it.name}</b><div style="font-size:12px;color:var(--w-acc);margin-top:3px">¥${it.price}</div></div><button class="wb-fbtn" onclick="P.toast('🛒 已加入心愿单')">想要</button></div>`).join("") : `<div style="padding:36px;text-align:center;color:var(--w-mut);font-size:13px">当前暂无关联商品</div>`;
      }
      html += `<div class="wb-overlay" style="z-index:75">
        <div class="wb-top"><span onclick="WB3.closeSub()" style="font-size:14px;font-weight:800;cursor:pointer;color:var(--w-acc)">‹ 返回</span><b style="font-size:15px">${get(titleMap, st.subPage) || "详情"}</b><span></span></div>
        <div class="wb-scroll">${body}</div>
      </div>`;
    }

    if (st.modal === "composer") {
      const dr = st.editDraftIdx !== null ? drafts.at(st.editDraftIdx) : null;
      html += `<div class="wb-modal" onclick="WB3.closeModal()"><div class="wb-sheet" onclick="event.stopPropagation()">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><span onclick="WB3.closeModal()" style="color:var(--w-mut);font-size:13px;cursor:pointer">取消</span><b>写微博</b><div style="display:flex;gap:6px"><button class="wb-fbtn ed" onclick="WB3.saveDraft()">存草稿</button><button class="wb-cbtn" onclick="WB3.pubWeibo()">发布</button></div></div>
        <textarea id="wb-pub-txt" rows="4" placeholder="分享新鲜事，带上 #话题# 可进入对应讨论..." style="width:100%;border:1px solid var(--w-line);border-radius:10px;padding:8px;outline:none;font-size:13.5px;background:var(--w-sub);color:var(--w-txt)">${dr ? dr.text : (st._prefTopic || "")}</textarea>
        <input id="wb-pub-img" class="wb-cinp" style="width:100%;margin-top:8px;border-radius:8px" value="${dr ? dr.img : ''}" placeholder="可选：粘贴配图直链 (https://...)">
      </div></div>`;
    } else if (st.modal === "repost") {
      html += `<div class="wb-modal" onclick="WB3.closeModal()"><div class="wb-sheet" onclick="event.stopPropagation()">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><span onclick="WB3.closeModal()" style="color:var(--w-mut);font-size:13px;cursor:pointer">取消</span><b>转发微博</b><button class="wb-cbtn" onclick="WB3.confirmRepost()">确认转发</button></div>
        <textarea id="wb-rp-inp" rows="3" placeholder="说说你的看法..." style="width:100%;border:1px solid var(--w-line);border-radius:10px;padding:8px;outline:none;font-size:13.5px;background:var(--w-sub);color:var(--w-txt)"></textarea>
      </div></div>`;
    } else if (st.modal === "status") {
      const opts = Array.of("● 在线", "🍉 吃瓜中", "🌙 勿扰模式", "💤 隐身潜水");
      html += `<div class="wb-modal" onclick="WB3.closeModal()"><div class="wb-sheet" onclick="event.stopPropagation()"><b style="font-size:14px;display:block;margin-bottom:10px">切换在线状态</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${opts.map(o => `<button class="wb-fbtn ${st.onlineStatus === o ? '' : 'ed'}" style="padding:10px" onclick="WB3.setOnline('${o}')">${o}</button>`).join("")}</div></div></div>`;
    } else if (st.modal === "lightbox") {
      html += `<div class="wb-modal" style="align-items:center;background:rgba(0,0,0,.9)" onclick="WB3.closeModal()"><img src="${st.lightboxUrl}" style="max-width:94%;max-height:85%;border-radius:10px"></div>`;
    }
    return html;
  }

  function draw() {
    const unread = st.unreadCleared ? 0 : calcUnread();
    P.stage().innerHTML = `<style>${css}</style><div class="wb-root wb-${st.skin}">
      ${renderMain()}
      <div class="wb-bnav">
        <div class="${st.bTab === 'home' ? 'on' : ''}" onclick="WB3.setBTab('home')"><i>🏠</i><span>首页</span></div>
        <div class="${st.bTab === 'video' ? 'on' : ''}" onclick="WB3.setBTab('video')"><i>▶️</i><span>视频</span></div>
        <div class="${st.bTab === 'discover' ? 'on' : ''}" onclick="WB3.setBTab('discover')"><i>🔍</i><span>发现</span></div>
        <div class="${st.bTab === 'msg' ? 'on' : ''}" onclick="WB3.setBTab('msg')"><i>✉️</i><span>消息</span>${unread ? `<span class="wb-bdot">${unread}</span>` : ""}</div>
        <div class="${st.bTab === 'me' ? 'on' : ''}" onclick="WB3.setBTab('me')"><i>👤</i><span>我</span></div>
      </div>
      ${renderOverlays()}
    </div>`;
  }

  window.__PRISM_RERENDER = draw;
  draw();
};

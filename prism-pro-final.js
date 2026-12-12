(function() {
  const CDN_A = "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/";
  const CDN_B = "https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/";

  function toNum(val, fallback) {
    if (typeof val === "number" && !isNaN(val)) return Math.round(val);
    const n = parseInt(String(val === undefined || val === null ? "" : val).replace(/[^0-9-]/g, ""), 10);
    return isNaN(n) ? fallback : n;
  }

  function toFloat(val, fallback) {
    if (typeof val === "number" && !isNaN(val)) return val;
    const n = parseFloat(String(val === undefined || val === null ? "" : val).replace(/[^0-9.-]/g, ""));
    return isNaN(n) ? fallback : n;
  }

  function safeQuote(str) { return String(str || "").replace(/['"`]/g, "’"); }

  function padToMin(arr, pool, minLen) {
    const out = Array.isArray(arr) ? arr.slice() : Array.of();
    let i = 0;
    while (out.length < minLen && pool.length > 0) { out.push(pool.at(i % pool.length)); i += 1; }
    return out;
  }

  function toPlainStrList(arr) {
    if (!Array.isArray(arr)) return Array.of();
    return arr.map(function(it) {
      if (typeof it === "string") return it;
      if (it && typeof it === "object") {
        const m = String(it.t || it.txt || it.text || it.line || it.title || it.name || it.city || it.content || it.body || "");
        const tr = String(it.tr || it.trans || it.cn || it.zh || "").trim();
        return (tr && !m.includes(tr)) ? (m + "\n[译] " + tr) : m;
      }
      return "";
    }).filter(Boolean);
  }

  function normPollObj(p) {
    if (!p || typeof p !== "object") return undefined;
    const raw = Array.isArray(p.opts || p.options || p.items) ? (p.opts || p.options || p.items) : Array.of();
    if (!raw.length) return undefined;
    return {
      q: String(p.q || p.question || p.title || "实时互动投票"),
      opts: raw.map(function(o, i) {
        if (typeof o === "string") return { t: o, n: 420 + i * 190 };
        return { t: String(o.t || o.txt || o.text || o.label || o.name || ("选项 " + (i + 1))), n: toNum(o.n !== undefined ? o.n : (o.num || o.count || o.votes), 420 + i * 190) };
      })
    };
  }

  function extractClock(str, fb) {
    const s = String(str || "");
    const m1 = s.match(/\b([01]?\d|2[0-3]):[0-5]\d\b/); if (m1) return m1.at(0);
    const m2 = s.match(/([子丑寅卯辰巳午未申酉戌亥]时(?:[一二三四]刻)?|[一二三四五]更)/); if (m2) return m2.at(0);
    return fb;
  }

  function stripClock(str) {
    return String(str || "").replace(/\b([01]?\d|2[0-3]):[0-5]\d\b/g, "").replace(/([子丑寅卯辰巳午未申酉戌亥]时(?:[一二三四]刻)?|[一二三四五]更)/g, "").trim();
  }

  function updateTopEnvBar(D) {
    const bar = document.querySelector(".p-env-bar"); if (!bar) return;
    const cClock = D.charTime || extractClock(D.charCity, "22:30");
    const uClock = D.userTime || extractClock(D.userCity, cClock);
    const cLoc = stripClock(D.charCity) || ((D.charName || "他") + "所在空间");
    const uLoc = stripClock(D.userCity) || ((D.userName || "我") + "所在空间");
    bar.innerHTML = "<span>📍 " + cLoc + (D.charWeather ? (" · " + D.charWeather) : "") + " · " + cClock + "</span>" +
      "<span style=\"color:#B993FF;font-weight:900\">⇄</span>" +
      "<span>📍 " + uLoc + (D.userWeather ? (" · " + D.userWeather) : "") + " · " + uClock + "</span>";
  }

  function attachTransHtml(rawTxt, transTxt, color) {
    const main = String(rawTxt || "");
    let tr = String(transTxt || "").trim();
    if (!tr) {
      const sm = main.match(/^([\s\S]+?)\n+\s*(?:🌐\s*)?(?:\[译\]|【译】|译文[:：]|译[:：])\s*([\s\S]+)$/);
      if (sm) return sm.at(1).trim() + `<div style="margin-top:4px;padding:4px 8px;border-radius:6px;background:rgba(29,155,240,.09);border-left:2.5px solid ${color || '#1D9BF0'};font-size:11px;line-height:1.45;opacity:.92">🌐 译：${sm.at(2).trim()}</div>`;
      return main;
    }
    if (main.includes(tr)) return main;
    tr = tr.replace(/^(?:🌐\s*)?(?:\[译\]|【译】|【Grok AI 译文】|译文[:：]|译[:：])\s*/, "");
    return main + `<div style="margin-top:4px;padding:4px 8px;border-radius:6px;background:rgba(29,155,240,.09);border-left:2.5px solid ${color || '#1D9BF0'};font-size:11px;line-height:1.45;opacity:.92">🌐 译：${tr}</div>`;
  }

  function pickArray(D, keys, deep) {
    for (let i = 0; i < keys.length; i++) {
      const val = Reflect.get(D, keys.at(i));
      if (Array.isArray(val) && val.length > 0) return val;
    }
    if (deep) {
      const skip = /^(QuickCapsules|chips|tabs|hotWords|likes|charTaboo|userTaboo|footprints|trends|markets|env)$/;
      const allK = Object.keys(D);
      for (let j = 0; j < allK.length; j++) {
        const k = allK.at(j); if (skip.test(k)) continue;
        const v = Reflect.get(D, k);
        if (Array.isArray(v) && v.length > 0 && (typeof v.at(0) === "object" || typeof v.at(0) === "string")) return v;
        if (v && typeof v === "object" && !Array.isArray(v)) {
          const sk = Object.keys(v);
          for (let s = 0; s < sk.length; s++) {
            const sv = Reflect.get(v, sk.at(s));
            if (Array.isArray(sv) && sv.length > 0 && typeof sv.at(0) === "object") return sv;
          }
        }
      }
    }
    return Array.of();
  }

  function renderInfinitePro(P, D) {
    const cName = D.charName || "他", uName = D.userName || "我";
    const accent = D.themeColor || "#8B5CF6";
    const title = D.title || D.appTitle || D.appName || "PrismOS 专属全息衍生终端";
    const subtitle = D.subtitle || D.appDesc || (cName + " ⇄ " + uName + " · 实时沉浸交互视界");

    function buildItem(it, idx) {
      if (typeof it === "string") return { name: "交互项目 #" + (idx + 1), tag: "✦ 焦点", desc: it, secret: "", unmasked: false, act: "✨ 触发互动", done: false, emoji: "✨", log: it, likes: 128, liked: false };
      const nm = it.name || it.title || it.tit || ("交互项目 #" + (idx + 1));
      const ac = it.act || it.action || it.btn || "✨ 触发专属互动";
      return {
        name: nm, tag: it.tag || it.badge || "✦ 实时焦点",
        desc: attachTransHtml(it.desc || it.body || it.text || it.content || "", it.tr || it.trans || "", accent),
        secret: it.secret || it.hidden || it.scratch || "",
        unmasked: false, act: ac, done: false, emoji: it.emoji || "✨",
        log: it.log || ("在【" + title + "】执行了「" + ac + "」— " + nm),
        likes: toNum(it.likes || it.lk, 128 + idx * 37), liked: false
      };
    }

    const fbInf = Array.of(
      { name: cName + "为你预留的首席特权", tag: "👑 核心焦点", desc: "现场所有细节均已按 " + uName + " 的喜好提前布置妥当。", secret: "背后批注：只想看她今晚开心的样子。", act: "✨ 立即开启专属体验", emoji: "✨" },
      { name: "双人私享纪念档案", tag: "💎 独家典藏", desc: "记录此刻与 " + cName + " 共同解锁的心动瞬间。", secret: "已被他暗中锁入私人最高优先级备忘。", act: "💞 收入双人纪念册", emoji: "💞" },
      { name: "贴身专属侍应指令", tag: "🥂 即时响应", desc: "温热甜饮与披肩已备好，随时听候你的差遣。", secret: "他特意叮嘱过温度必须控制在52°C。", act: "🔔 呼叫他亲自送过来", emoji: "🥂" },
      { name: "暗格里的未公开手记", tag: "🔒 绝密心事", desc: "写满关于你每一处小习惯的随身卡片。", secret: "“世间万般风景，唯独她是我的归处。”", act: "🔓 珍藏进私密夹层", emoji: "💌" }
    );
    const rawItems = padToMin(pickArray(D, Array.of("items", "list", "cards", "entries"), true), fbInf, 4);
    let tabList = Array.of();
    if (Array.isArray(D.tabs) && D.tabs.length > 0) {
      if (typeof D.tabs.at(0) === "string") {
        tabList = D.tabs.map(function(tStr, ti) {
          const matched = rawItems.filter(function(x) { return x && x.tab === tStr; });
          return { title: tStr, items: (matched.length ? matched : (ti === 0 ? rawItems : Array.of())).map(buildItem) };
        });
      } else {
        tabList = D.tabs.map(function(tb) { return { title: tb.title || tb.name || "核心视界", items: (tb.items || Array.of()).map(buildItem) }; });
      }
    } else {
      tabList = Array.of({ title: "✦ 核心视界", items: rawItems.map(buildItem) });
    }

    const st = { dark: true, curT: 0, noteDraft: "", logs: Array.of() };
    const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}
.inf-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}
.inf-dark{background:#0D0C14;color:#F4F2F8}.inf-light{background:#F5F4FA;color:#1B1824}
.inf-hero{border-radius:18px;padding:15px;margin-bottom:11px;background:linear-gradient(135deg,#241B3B,#13101E);color:#FFF;border:1px solid rgba(185,147,255,.32)}
.inf-tabs{display:flex;gap:7px;overflow-x:auto;padding-bottom:4px;margin-bottom:11px}
.inf-tbtn{padding:8px 13px;border-radius:11px;border:1px solid rgba(185,147,255,.28);font-size:11.5px;font-weight:800;white-space:nowrap;cursor:pointer}
.inf-dark .inf-tbtn{background:#1A1726;color:#CFC8E2}.inf-light .inf-tbtn{background:#FFF;color:#4B4460}
.inf-tbtn.on{background:${accent}!important;color:#FFF!important;border-color:transparent!important}
.inf-card{border-radius:15px;padding:13px;margin-bottom:10px}
.inf-dark .inf-card{background:#171522;border:1px solid rgba(255,255,255,.09)}.inf-light .inf-card{background:#FFF;border:1px solid rgba(27,24,36,.09)}
.inf-sec{margin-top:8px;padding:8px 10px;border-radius:9px;background:rgba(243,208,120,.1);border:1px dashed rgba(243,208,120,.45);font-size:11.5px;color:#F3D078;cursor:pointer;line-height:1.55}
.inf-sec.blur span{filter:blur(5px);user-select:none;transition:.25s}
.inf-abtn{padding:9px;border-radius:10px;border:none;font-size:11.5px;font-weight:900;cursor:pointer}
.inf-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(185,147,255,.35);font-size:12px;outline:none;background:#FFF;color:#111}
.inf-dark .inf-inp{background:#0D0C14;color:#F4F2F8}`;

    window.PRISM_INF = {
      toggleSkin() { st.dark = !st.dark; draw(); },
      setTab(idx) { st.curT = idx; P.vibrate(12); draw(); },
      unmask(ti, ii) {
        const tb = tabList.at(ti), it = tb && tb.items.at(ii); if (!it) return;
        it.unmasked = !it.unmasked; P.vibrate(20);
        if (it.unmasked) { P.burst("🔓", "rise", 8); P.toast("🔓 已破译隐藏批注！"); P.log("在【" + title + "】刮开「" + it.name + "」隐藏内幕：" + it.secret); }
        draw();
      },
      doAct(ti, ii) {
        const tb = tabList.at(ti), it = tb && tb.items.at(ii); if (!it) return;
        it.done = !it.done; P.vibrate(28); P.playTrack("clink");
        if (it.done) { P.burst(it.emoji || "✨", "rise", 12); P.toast("✅ 已触发：" + it.act); P.log(it.log); }
        draw();
      },
      toggleLike(ti, ii) {
        const tb = tabList.at(ti), it = tb && tb.items.at(ii); if (!it) return;
        it.liked = !it.liked; it.likes += it.liked ? 1 : -1; P.vibrate(15);
        if (it.liked) { P.burst("❤️", "rise", 6); P.log("在【" + title + "】给「" + it.name + "」点了红心", true); }
        draw();
      },
      silentInp(v) { st.noteDraft = v; },
      sendNote() {
        const v = (st.noteDraft || "").trim(); if (!v) { P.toast("请先输入互动指令"); return; }
        st.logs.unshift({ user: uName, txt: v, reply: cName + " 实时响应：收到，“" + v + "”——这就按你说的办。" });
        st.noteDraft = ""; P.vibrate(25); P.playTrack("synth"); P.burst("💌", "rise", 10);
        P.log("在【" + title + "】发起互动：“" + v + "”"); draw();
      }
    };

    function draw() {
      P.stage().style.background = st.dark ? "#0D0C14" : "#F5F4FA";
      const curTabObj = tabList.at(st.curT) || tabList.at(0);
      const itemsHtml = (curTabObj.items || Array.of()).map(function(it, ii) {
        return `<div class="inf-card"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><b style="font-size:13.5px;line-height:1.4">${it.name}</b><span style="font-size:10px;padding:2px 8px;border-radius:6px;background:rgba(139,92,246,.16);color:#C4B5FD;font-weight:800;white-space:nowrap">${it.tag}</span></div><div style="font-size:12px;opacity:.85;margin-top:6px;line-height:1.6">${it.desc}</div>${it.secret ? `<div class="inf-sec ${it.unmasked ? '' : 'blur'}" onclick="PRISM_INF.unmask(${st.curT},${ii})">🔒 隐藏细节：<span>${it.secret}</span> ${it.unmasked ? '' : '<b style="margin-left:6px;text-decoration:underline">[点击破译]</b>'}</div>` : ""}<div style="display:flex;gap:7px;margin-top:9px;align-items:center"><button class="inf-abtn" style="flex:1;background:${it.done ? '#10B981' : accent};color:#FFF" onclick="PRISM_INF.doAct(${st.curT},${ii})">${it.done ? ("✅ 已执行 · " + it.act) : it.act}</button><button onclick="PRISM_INF.toggleLike(${st.curT},${ii})" style="padding:8px 11px;border-radius:10px;border:1px solid ${it.liked ? '#F43F5E' : 'rgba(148,163,184,.3)'};background:${it.liked ? 'rgba(244,63,94,.14)' : 'transparent'};color:${it.liked ? '#F43F5E' : 'inherit'};font-size:11px;font-weight:900;cursor:pointer">${it.liked ? "❤️ " : "🤍 "}${it.likes}</button></div></div>`;
      }).join("");
      P.stage().innerHTML = `<style>${css}</style><div class="inf-wrap ${st.dark ? 'inf-dark' : 'inf-light'}"><div class="inf-hero"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:15.5px;font-weight:900;color:#F3D078">${title}</div><button onclick="PRISM_INF.toggleSkin()" style="padding:3px 9px;border-radius:99px;border:1px solid #F3D078;background:transparent;color:#F3D078;font-size:10px;cursor:pointer">${st.dark ? "☀️浅昼" : "🌙暗夜"}</button></div><div style="font-size:11.5px;color:#CFC8E2;margin-top:5px">${subtitle}</div></div><div class="inf-tabs">${tabList.map(function(tb, ti) { return `<button class="inf-tbtn ${ti === st.curT ? 'on' : ''}" onclick="PRISM_INF.setTab(${ti})">${tb.title} (${tb.items.length})</button>`; }).join("")}</div>${itemsHtml}<div class="inf-card"><b style="font-size:12px;display:block;margin-bottom:7px">✍️ 现场交互指令栏（${cName}实时响应）：</b><div style="display:flex;gap:6px"><input type="text" class="inf-inp" value="${st.noteDraft}" oninput="PRISM_INF.silentInp(this.value)" placeholder="输入你在此场景下的操作或悄悄话..."><button onclick="PRISM_INF.sendNote()" style="padding:8px 13px;border-radius:9px;border:none;background:${accent};color:#FFF;font-weight:900;font-size:11.5px;cursor:pointer">执行</button></div>${st.logs.map(function(lg) { return `<div style="margin-top:8px;padding:8px 10px;border-radius:9px;background:rgba(139,92,246,.1);font-size:11.5px;line-height:1.55"><div><b>🦢 ${lg.user}：</b>${lg.txt}</div><div style="color:#F43F5E;margin-top:3px"><b>🖤 ${lg.reply}</b></div></div>`; }).join("")}</div></div>`;
    }
    window.__PRISM_RERENDER = draw; draw();
  }

  function toShopTupleList(arr, pfx, cat, ico) {
    if (!Array.isArray(arr)) return Array.of();
    return arr.map(function(it, i) {
      if (Array.isArray(it) && it.length >= 5) return it;
      if (it && typeof it === "object") return Array.of(String(it.id || (pfx + (i + 1))), String(it.cat || cat), String(it.name || it.title || "高定单品"), String(it.desc || it.sub || "专属定制"), toNum(it.price, 520), String(it.tag || "专属定制"), String(it.icon || it.emoji || ico), String(it.sales || "999+好评"));
      return null;
    }).filter(Boolean);
  }

  function toAuctionTupleList(arr) {
    if (!Array.isArray(arr)) return Array.of();
    const vh = "h1,jewel,watch,inst,estate,ancient".split(",");
    return arr.map(function(it, i) {
      if (Array.isArray(it) && it.length >= 9) return it;
      if (!it || typeof it !== "object") return null;
      const rc = String(it.hall || it.cat || "h1").toLowerCase();
      let b = toFloat(it.base || it.price || it.cur || it.est, 1800000);
      if (b > 0 && b < 50000) b = Math.round(b * 10000);
      return Array.of(String(it.id || ("CL" + (i + 1))), vh.includes(rc) ? rc : "h1", String(it.name || it.title || "夜场孤品"), String(it.desc || it.text || "01号包厢已下达保底指令"), b, toNum(it.step, Math.max(50000, Math.round(b * 0.08))), String(it.icon || "💎"), String(it.holder || "VIP 01号神秘包厢"), String(it.tag || it.code || ("LOT 0" + (i + 1))));
    }).filter(Boolean);
  }

  function toEstateTupleList(arr) {
    if (!Array.isArray(arr)) return Array.of();
    return arr.map(function(it, i) {
      if (Array.isArray(it) && it.length >= 5) return it;
      if (!it || typeof it !== "object") return null;
      const rv = toNum(it.rentNum || it.income || it.rent || it.val, 160000 + i * 40000);
      return Array.of(String(it.id || ("e" + (i + 1))), String(it.name || it.title || "传世不动产"), String(it.desc || it.loc || "全款确权物业"), rv < 1000 ? rv * 1000 : rv, String(it.icon || "🏰"), Boolean(it.owned));
    }).filter(Boolean);
  }

  function toSecretTupleList(arr, cName, uName) {
    if (!Array.isArray(arr)) return Array.of();
    return arr.map(function(it, i) {
      if (Array.isArray(it) && it.length >= 4) return it;
      if (!it || typeof it !== "object") return null;
      return Array.of(String(it.id || ("s" + (i + 1))), String(it.title || ("📜 绝密附卷 0" + (i + 1))), String(it.surface || "表面：瑞士公证处加密备忘录"), String(it.body || it.desc || it.text || (cName + " 自愿将全部资产受益权锁定为 " + uName + "。")));
    }).filter(Boolean);
  }

  function normalizeWechatMsg(m, idx, cName, uName) {
    if (typeof m === "string") return { id: idx + 1, who: "char", t: m, text: m };
    if (!m || typeof m !== "object") return { id: idx + 1, who: "char", t: "…", text: "…" };
    const txt = String(m.t || m.txt || m.text || m.msg || m.content || m.body || m.say || m.message || m.line || m.desc || m.sys || "");
    const fullTxt = (m.tr || m.trans) ? attachTransHtml(txt, m.tr || m.trans, "#07C160") : txt;
    const rt = String(m.type || m.msgType || m.kind || "").toLowerCase();
    const rw = String(m.who || m.from || m.sender || m.speaker || m.role || m.author || m.user || m.u || m.name || "").trim();
    if (rt === "sys" || rt === "system" || rt === "tip" || /^(sys|system|系统|提示)$/i.test(rw) || m.sys) return { id: idx + 1, type: "sys", t: txt || "系统提示" };
    const isMe = m.isMe === true || /^(me|user|self|my|player|我|女主)$/i.test(rw) || (Boolean(uName) && rw === uName);
    const copy = { id: idx + 1, who: isMe ? "me" : "char", stk: m.stk || "" };
    if (m.quote || m.reply || m.replyTo) {
      const q = m.quote || m.reply || m.replyTo;
      copy.quote = (typeof q === "object") ? ((q.u || q.name || cName) + "：" + (q.t || q.txt || q.text || q.content || "")) : String(q);
    }
    if (m.voice || m.audio || rt === "voice" || rt === "audio") {
      const vo = (typeof (m.voice || m.audio) === "object") ? (m.voice || m.audio) : null;
      const vs = (typeof (m.voice || m.audio) === "string") ? String(m.voice || m.audio) : "";
      const sd = vs.length > 0 && vs.length <= 10 && /\d/.test(vs);
      copy.voice = { dur: (vo && (vo.dur || vo.duration || vo.time)) || (sd ? vs : (m.dur || m.duration || "0:08")), stt: (vo && (vo.stt || vo.text || vo.txt || vo.content)) || (!sd && vs ? vs : "") || m.stt || txt || "【语音转文字】低沉温柔的贴耳语音" };
      return copy;
    }
    if (m.pwdRed || rt === "pwdred" || rt === "red" || m.red || m.redPacket) {
      const rs = m.pwdRed || m.red || m.redPacket, ro = (typeof rs === "object") ? rs : {};
      copy.pwdRed = { pwd: String(ro.pwd || ro.cmd || ro.title || ro.note || (typeof rs === "string" ? rs : "") || txt || ("想" + cName + "了")), amt: String(ro.amt || ro.amount || ro.total || m.amt || "8,888").replace(/^¥\s*/, ""), opened: Boolean(ro.opened || ro.claimed) };
      return copy;
    }
    if (m.pay || m.transfer || rt === "pay" || rt === "transfer") {
      const ps = m.pay || m.transfer, po = (typeof ps === "object") ? ps : {};
      copy.pay = { amt: String(po.amt || po.amount || po.money || (typeof ps !== "object" ? ps : "") || m.amt || "52,000.00").replace(/^¥\s*/, ""), note: String(po.note || po.memo || po.desc || txt || "专属零花钱转账"), claimed: Boolean(po.claimed || po.status === 1) };
      return copy;
    }
    if (m.card || rt === "card") {
      const co = (typeof m.card === "object") ? m.card : {};
      copy.card = { title: String(co.title || co.name || (typeof m.card === "string" ? m.card : "") || txt || "黑金无限亲密付副卡"), limit: String(co.limit || "无限额度"), bound: Boolean(co.bound) };
      return copy;
    }
    if (m.live || m.photo || m.image || rt === "live" || rt === "image") {
      const ls = m.live || m.photo || m.image, lo = (typeof ls === "object") ? ls : null;
      const cov = (lo ? (lo.cover || lo.scene || lo.front || lo.static || lo.title || lo.desc) : String(ls || "")) || txt || "📸 [实况静态帧]";
      const mot = (lo ? (lo.motion || lo.act || lo.dynamic || lo.play || lo.detail || lo.secret || cov) : (txt && txt !== cov ? txt : cov));
      copy.live = { cover: cov, motion: mot, scene: cov };
      return copy;
    }
    if (m.ink || m.secret || rt === "ink" || rt === "secret") { copy.ink = (typeof (m.ink || m.secret) === "string" ? (m.ink || m.secret) : txt) || "藏在隐形墨水里的真心话"; return copy; }
    if (m.loc || m.location || rt === "loc") { copy.loc = true; return copy; }
    copy.t = fullTxt || "…"; copy.text = copy.t; return copy;
  }

  function normalizeData(D) {
    if (!D || D.__prismProDone) return D;
    D.__prismProDone = true;
    const id = toNum(D.appId, 1); D.appId = id;
    const cName = String(D.charName || "他"), uName = String(D.userName || "我");
    const cLoc = stripClock(D.charCity) || "私人领地", uLoc = stripClock(D.userCity) || "温馨居所";
    D.charName = cName; D.userName = uName;
    D.charAva = D.charAva || D.charAvatar || ""; D.userAva = D.userAva || D.userAvatar || "";
    D.chips = D.chips || D.QuickCapsules || Array.of();
    D.charTime = D.charTime || extractClock(D.charCity, "22:30");
    D.userTime = D.userTime || extractClock(D.userCity, D.charTime);

    function mk6Cmts(uKey, tKey, extraObj, customFirst) {
      const base = Array.of(
        [uName, customFirst || "被我抓到现行啦~ ❤️"],
        [cName, "嗯，只对你一个人偏心，快过来让我抱抱。"],
        ["共同死党", "一上来就被塞满嘴九级狗粮，没眼看了哈哈哈！"],
        ["头号闺蜜", "天呐这满屏溢出来的占有欲和宠溺感，锁死一万年！！"],
        ["前排显微镜", "细节控真的会沦陷，眼神拉丝根本藏不住！"],
        ["圈内知情人", "私底下比这还要宠十倍，完全是有求必应！"]
      );
      return base.map(function(pair, ci) {
        const obj = Object.assign({}, extraObj || {});
        Reflect.set(obj, uKey, pair.at(0));
        Reflect.set(obj, tKey, pair.at(1));
        if (ci === 1) { obj.isChar = true; obj.isRep = true; obj.isCatch = true; }
        return obj;
      });
    }

    if (id === 1) {
      const fpDef = Array.of(["刚刚 (停留14分钟)", "反复点开你的最新照片放大查看11次，顺手设为置顶特别关心"], ["20分钟前", "顺着点赞列表逐一排查有无陌生异性互动"], ["今日稍早", "截图了你想吃的热甜品，叮嘱主厨提前温好"], ["今日午后", "忙正事间隙切屏进来确认你睡醒没有"], ["昨晚深夜", "趁你熟睡翻看相册，给去年的旧照补了颗红心"], ["三天前", "把你的朋友圈权限设为唯一置顶星标"]).map(function(x){ return { time: x.at(0), act: x.at(1) }; });
      D.footprints = padToMin(D.footprints || D.visitors, fpDef, 6).map(function(fp) {
        if (typeof fp === "string") return { time: "刚刚", act: fp };
        const a = fp.act || fp.desc || fp.note || fp.txt || fp.text || "悄悄访问了你的朋友圈";
        return Object.assign({ time: fp.time || "刚刚", act: a }, fp, { act: a });
      });
      const p01Def = Array.of(
        ["char", cName, "6分钟前", "推了今晚应酬提前回来。某人嘴上说不困，一钻进怀里三分钟呼吸就绵长了。", "低头替她拨碎发时没忍住在额角偷亲了一下。", "外界再喧嚣，回到你身边才是归途。"],
        ["user", uName, "25分钟前", "晚风微凉，但有人提前备好了最暖的外套和挑净忌口的热甜点~ ✨🍵", cName + "一直把甜品揣在大衣怀里护着带回来的。", "岁岁常相伴，事事皆顺意。"],
        ["char", cName, "1小时前", "今日份陪班小监工已上线，下午所有事务一切从简。", "她在沙发翻画册，我隔五分钟就想过去抱一下。", "有她在身边，连枯燥案头都顺眼多了。"],
        ["npc", "共同死党", "2小时前", "震惊！约某位大忙人聚聚，人家坐下十分钟接了个电话嘴角压都压不住就拎着甜品盒飞奔回家了！", "重度恋爱脑晚期没救了。", "损友前线抓拍实录。"],
        ["npc", "头号闺蜜", "4小时前", "陪宝贝逛街的快乐谁懂！某位家属人未到，副卡和热饮已经先一步送到手边了！🛍️", "模范伴侣天花板！", "闺蜜逛街打卡留念。"],
        ["char", cName, "昨天", "给家里小朋友备的惊喜礼盒刚封箱，明早第一眼见你。", "核对了三次尺寸，分毫不差。", "看到它的第一秒就觉得衬你。"]
      ).map(function(r) { return { who: r.at(0), name: r.at(1), time: r.at(2), loc: cLoc, text: r.at(3), scratch: r.at(4), polaroid: { scene: "📸 暖光定格的专属温柔瞬间", back: r.at(5) + " —— " + cName }, revoked: "拍了她窝在我怀里的照片，舍不得给外人看，撤回了。", likes: Array.of(cName, uName, "共同死党", "头号闺蜜"), cmts: mk6Cmts("u", "t") }; });
      const rawP = pickArray(D, Array.of("posts", "moments", "feeds", "list", "items"), true);
      D.posts = (rawP.length >= 5 ? rawP : padToMin(rawP, p01Def, 6)).map(function(p, idx) {
        const cmts = padToMin(p.cmts || p.comments || p.replies, mk6Cmts("u", "t"), 6).map(function(c) {
          if (typeof c === "string") return { u: "好友", r: "", t: c };
          return { u: c.u || c.user || c.author || c.n || "好友", r: c.r || c.replyTo || "", t: attachTransHtml(c.t || c.txt || c.text || c.content || c.body || "❤️", c.tr || c.trans || "", "#576B95") };
        });
        let pol = p.polaroid;
        if (typeof pol === "string" || (!pol && (p.polaroidBack || p.back))) pol = { scene: typeof pol === "string" ? pol : "📸 定格瞬间", back: p.polaroidBack || p.back || ("—— " + cName) };
        return Object.assign({}, p, { id: idx + 1, who: p.who || (p.isChar ? "char" : (p.name === uName ? "user" : "npc")), name: p.name || p.user || p.author || (p.isChar ? cName : "好友"), text: attachTransHtml(p.text || p.body || p.content || p.desc || p.txt || p.t || "", p.tr || p.trans || "", "#576B95"), revoked: p.revoked || p.recalled || p.recalledComment || "", polaroid: pol || null, vote: normPollObj(p.vote || p.poll), likes: (Array.isArray(p.likes) && p.likes.length) ? toPlainStrList(p.likes) : Array.of(cName, "共同死党", "头号闺蜜"), cmts: cmts });
      });
    } else if (id === 2) {
      const mName = String(D.momoName || "momo (他的潜水小号)"); D.momoName = mName;
      if (Array.isArray(D.hotWords)) D.hotWords = toPlainStrList(D.hotWords);
      if (typeof D.momoRadar === "string") D.momoRadar = { bio: D.momoRadar };
      D.momoRadar = Object.assign({ id: "momo_01", bio: "家有小祖宗 · 勿扰", zoomCnt: 42, folderName: "🔒 哄" + uName + "开心备忘录", savedTitles: Array.of("《女孩子手脚冰凉暖身甜汤全集》", "《惹心上人生气后的100种顺毛攻略》", "《高定惊喜礼盒私密布置指南》", "《深夜现烤舒芙蕾免排队攻略》"), searches: Array.of("怎么趁她睡熟量准无名指戒圈", "她夸别人帅怎么不动声色吃醋", "露肩毛衣怎么搭外套不着凉") }, D.momoRadar || {});
      D.momoRadar.zoomCnt = toNum(D.momoRadar.zoomCnt, 42);
      D.momoRadar.savedTitles = toPlainStrList(D.momoRadar.savedTitles);
      D.momoRadar.searches = toPlainStrList(D.momoRadar.searches);
      const n02Def = Array.of(
        ["偶遇神仙爱情", "📸✨", "救命！今天偶遇一对颜值气场绝配的神仙眷侣，护短细节甜晕全场！", "街拍显微镜", "18.6w", "全程单手替女生挡风拎包，低头说话时眼神温柔得快滴出水了！"],
        ["穿搭OOTD", "🧶🪞", "今日份温柔居家 OOTD · 被妥帖照顾的好心情 ✦", uName, "6.4w", "窝在暖洋洋的房间里等某人带夜宵回来，随手对镜拍一张~"],
        ["情感树洞", "💍🌙", "树洞求助：想给家里小朋友准备永生难忘的惊喜，怎么安排最戳心？", mName, "9.5w", "礼物和全部底牌都写好她名字了，想给她全天下独一份的排面。"],
        ["深夜探店", "🍓🍵", "随口提了一句嘴馋，有人绕了半座城把热甜品揣怀里带回来啦~", uName, "5.2w", "温度刚刚好，所有不爱吃的配料都被挑得干干净净！"],
        ["穿搭OOTD", "👔🖤", "偷穿某人宽大的定制衬衫当居家服｜极致体型差分享~", uName, "8.8w", "袖子挽了三折还是长一截，上面全是让人安心的气息~"],
        ["偶遇神仙爱情", "💎👑", "私洽展厅目击！只要身边女生多看两眼，这位先生立刻签单包场！", "买手日记", "11.2w", "连试戴首饰怕凉都要先在掌心捂热再替她戴上！"]
      ).map(function(r, i) { return { cat: r.at(0), covTag: "🔥 热门精选", tall: i % 2 === 0, emoji: r.at(1), title: r.at(2), author: r.at(3), likes: r.at(4), desc: r.at(5), cmts: mk6Cmts("u", "t", { isMomo: false, lk: 1200, ip: "同城" }) }; });
      const rawN = pickArray(D, Array.of("notes", "posts", "feeds", "cards", "list", "items"), false);
      D.notes = (rawN.length >= 6 ? rawN : padToMin(rawN, n02Def, 6)).map(function(n, idx) {
        return Object.assign({}, n, { id: idx + 1, author: n.author || n.user || n.u || uName, desc: n.desc || n.body || n.content || n.text || "", likes: n.likes || "5.2w", cmts: padToMin(n.cmts || n.comments || n.replies, mk6Cmts("u", "t", { lk: 860, ip: "同城" }), 6).map(function(c, ci) {
          if (typeof c === "string") return { id: ci + 1, u: "小红薯", isMomo: false, lk: 360, ip: "同城", t: c };
          return { id: ci + 1, u: c.u || c.user || c.author || c.n || "小红薯", isMomo: !!(c.isMomo || c.isChar || c.u === cName || c.u === mName), lk: toNum(c.lk || c.likes, 360 + ci * 90), ip: c.ip || "同城", t: attachTransHtml(c.t || c.txt || c.text || c.content || "太好磕了！！", c.tr || c.trans || "", "#FF2442") };
        }) });
      });
      const dmDef = Array.of([mName, "刚刷到你的新笔记了……外头风大记得穿好我的外套。"], ["互动通知", "用户 [" + mName + "] 刚刚点赞并收藏了你主页的全部日常笔记！"], ["头号闺蜜", "宝！！偶遇你们同框的路透笔记冲上热门第一啦！"], ["VIP顾问", uName + "您好，" + cName + "先生为您预留的孤品礼盒已专车送出。"]).map(function(x){ return { from: x.at(0), time: "刚刚", txt: x.at(1) }; });
      D.dms = padToMin(pickArray(D, Array.of("dms", "messages", "msgs", "chats"), false), dmDef, 4).map(function(m, i) { return Object.assign({}, m, { id: i + 1, from: (m.from === "me" || m.who === "me" || m.who === "user") ? "me" : (m.from || m.u || m.user || mName), txt: m.txt || m.t || m.text || m.msg || m.content || "" }); });
    } else if (id === 3) {
      if (typeof D.superTopic === "string") D.superTopic = { name: D.superTopic };
      if (typeof D.paparazzi === "string") D.paparazzi = { preview: D.paparazzi };
      const slDef = Array.of(["凌晨 01:45", "#双人超话#", "盘点 " + cName + " 看向 " + uName + " 时藏不住的拉丝眼神！"], ["昨日 23:20", "#暖胃食谱#", "女孩子冬天手脚冰凉最管用的古法甜汤合集"], ["前日 21:10", "#" + uName + "神仙气质#", "偶遇生图氛围感直接封神！"], ["三天前", "#纯爱天花板#", "把所有偏爱和底牌都刻进细节里的男人"]).map(function(x){ return { time: x.at(0), topic: x.at(1), post: x.at(2) }; });
      D.hisSecretLikes = padToMin(D.hisSecretLikes, slDef, 4).map(function(sl) { return typeof sl === "string" ? { time: "深夜", topic: "#超话#", post: sl } : Object.assign({ time: sl.time || "深夜", topic: sl.topic || "#超话#", post: sl.post || sl.text || sl.txt || "" }, sl); });
      const trDef = Array.of("#" + cName + " 全程护短偏爱实锤#", "#偶遇深夜专车接驾大衣裹人#", "#" + uName + " 生图氛围感封神#", "#" + cName + " 亲自绕路买热甜品#", "#正主亲自下场官宣主权#", "#双人超话登顶钻超榜第一#", "#大衣口袋永远揣着暖手宝#", "#纯爱战神名场面盘点#").map(function(tp, i){ return { rank: i + 1, topic: tp, heat: (980 - i * 95) + ".4万", tag: i < 2 ? "爆" : "热", tc: "#FF2D55" }; });
      D.trends = padToMin(D.trends || D.hotList, trDef, 8).map(function(t, i) { return typeof t === "string" ? { rank: i + 1, topic: t, heat: "420万", tag: "热", tc: "#FF2D55" } : Object.assign({ rank: i + 1, topic: t.topic || t.title || "#实时热议#", heat: t.heat || "350万", tag: t.tag || "热", tc: "#FF2D55" }, t, { rank: i + 1 }); });
      const fdDef = Array.of(
        ["一线吃瓜鹅", "知名娱乐博主", "#" + cName + " 全程护短偏爱实锤#", "前线目击向来高冷的 " + cName + " 提前离席去接 " + uName + "，怕夜风吹着她直接解开大衣把人裹进怀里抱上车，宠溺值拉爆！！"],
        [cName, "官方认证", "#正主亲自下场官宣主权#", "人已平安接回家了 @" + uName + " 。往后余生，风雨我挡，你只管开心。"],
        [uName, "个人主页", "#" + uName + " 生图氛围感封神#", "今晚夜色很温柔，感谢某位专职举伞兼暖手官全程护航~ ✨🌙"],
        ["探店观察员", "美食博主", "#" + cName + " 亲自绕路买热甜品#", "亲眼看见他拿到刚出炉的热甜点第一时间塞进大衣内袋贴身捂着，生怕凉了一度！"],
        ["钻超主持团", "超话主持", "#双人超话登顶钻超榜第一#", "恭贺超话登顶第一！！今天也是在正主亲自投喂的狗粮里打滚的一天！！🎉"],
        ["时尚芭莎志", "时尚官微", "#纯爱战神名场面盘点#", "从伞面倾斜九十度到脱大衣裹人，顶级偏爱永远藏在潜意识的本能里。"]
      ).map(function(r, i){ return { user: r.at(0), vip: r.at(1), isMe: r.at(0) === uName, time: (i * 9 + 5) + "分钟前", ip: "同城", topic: r.at(2), text: r.at(3), lk: 96000 - i * 8000, rp: 15000 - i * 1200, cmts: mk6Cmts("u", "t", { ip: "同城", lk: 2400, sub: Array.of() }) }; });
      const rawF = pickArray(D, Array.of("feeds", "posts", "weibos", "blogs", "list", "items"), false);
      D.feeds = (rawF.length >= 5 ? rawF : padToMin(rawF, fdDef, 6)).map(function(f, idx) {
        const lkNum = toNum(f.lk || f.likes, 42000);
        return Object.assign({}, f, { id: idx + 1, user: f.user || f.author || f.name || "认证大V", text: attachTransHtml(f.text || f.body || f.content || "", f.tr || f.trans || "", "#FF8200"), lk: lkNum, likes: lkNum, rp: toNum(f.rp || f.reposts, 5200), poll: normPollObj(f.poll || f.vote), cmts: padToMin(f.cmts || f.comments || f.replies, mk6Cmts("u", "t", { ip: "同城", lk: 980, sub: Array.of() }), 6).map(function(c) {
          if (typeof c === "string") return { u: "网友", ip: "同城", lk: 520, t: c, sub: Array.of() };
          const rs = Array.isArray(c.sub) ? c.sub : (c.sub ? Array.of(c.sub) : Array.of());
          return { u: c.u || c.user || c.n || "网友", ip: c.ip || "同城", lk: toNum(c.lk || c.likes, 680), t: attachTransHtml(c.t || c.txt || c.text || c.content || "前排！！", c.tr || c.trans || "", "#FF8200"), sub: rs.map(function(s){ return (s && typeof s === "object") ? ((s.u || "回复") + "：" + (s.t || s.txt || s.text || "")) : String(s || ""); }).filter(Boolean) };
        }) });
      });
    } else if (id === 4) {
      if (typeof D.space === "string") D.space = { title: "🎙️ Late Night Space", desc: D.space };
      const cH = D.charHandle || "@official_him", uH = D.userHandle || "@my_daily", sH = D.stanHandle || "@secret_alt";
      const twDef = Array.of(
        [true, "for", cName, cH, "Left the schedule early tonight. Every spotlight fades beside the warm lamp waiting for me at home. 🖤", "今晚提前结束了行程。世间所有聚光灯都不及家里为我亮着的那盏暖灯。"],
        [false, "for", "Global Pop Crave", "@pop_global", "TRENDING #1: Fans are melting over how protective he is whenever she is beside him! 🔥", "全球趋势第一：全网都在为他每次把她护在身边的极致占有欲与温柔融化！"],
        [false, "follow", uName, uH, "Cozy night indoors with warm sweet soup and my favorite blanket 🍵✨", "窝在屋里喝着热甜汤、盖着软毛毯的温暖夜晚 🍵✨"],
        [true, "follow", cName, cH, "Please keep cameras away from my private car. My patience ends where her comfort begins.", "请把镜头离我的私人座驾远一点。我的耐心止步于打扰到她安宁的地方。"],
        [false, "for", "Space Highlights", "@space_clips", "Over 45K listeners just heard him forget to mute his X Space mic while softly coaxing her at home!! 🫠", "超过4.5万听众刚在语音房听见他回家忘关麦、全程低声温柔哄她的名场面！！"],
        [false, "for", "Fashion Muse", "@muse_daily", "Look at the umbrella angle—100% tilted toward her while his own shoulder got soaked!", "看那把黑伞倾斜的角度——100%罩在她头顶，他自己半边肩膀全淋湿了！"]
      ).map(function(r){ return { isChar: r.at(0), tab: r.at(1), name: r.at(2), handle: r.at(3), time: "15m", raw: r.at(4), trans: r.at(5), lk: 148000, rp: 26000, cmts: Array.of({ n: "Global Netizen", h: "@netizen_x", t: "Pure cinema and top-tier devotion!! 😭💍", tr: "电影级别的绝美纯爱与极致深情！！😭💍" }, { n: D.stanName || (uName + "小号"), h: sH, isAlt: true, t: "哼哼，某人今晚表现勉强满分啦~" }, { n: cName, h: cH, isCatch: true, t: "Caught your burner account again, kitten. Open the door.", tr: "又抓到你的潜水小号了，小猫。开门。" }, { n: "磕糖前线", h: "@sweet_bot", t: "救命全网掉马现场！！正主连老婆第几个小号都一清二楚！" }, { n: "Visual Arch", h: "@vis_arch", t: "His eyes soften instantly when looking at her!", tr: "他看向她那一秒眼神瞬间化成了水！" }, { n: "柠檬总站", h: "@lemon_hq", t: "外网趋势第一实至名归，太好磕了！" }) }; });
      const rawT = pickArray(D, Array.of("tweets", "posts", "feeds", "list", "items"), true);
      D.tweets = (rawT.length >= 5 ? rawT : padToMin(rawT, twDef, 6)).map(function(t, idx) {
        const normTab = (String(t.tab || "").toLowerCase().includes("follow") || idx % 3 === 2) ? "follow" : "for";
        let nq = null;
        if (typeof t.quote === "string" && t.quote.trim()) {
          const qs = t.quote.trim(), qm = qs.match(/^(@?[A-Za-z0-9_.\u4e00-\u9fa5\s]{1,28})\s*[:：]\s*([\s\S]+)$/);
          nq = qm ? { name: qm.at(1).replace(/^@/, "").trim(), handle: qm.at(1).startsWith("@") ? qm.at(1).trim() : "@quoted", txt: attachTransHtml(qm.at(2).trim(), t.quoteTr || "", "#1D9BF0") } : { name: "Quoted", handle: "@feed", txt: attachTransHtml(qs, t.quoteTr || "", "#1D9BF0") };
        } else if (t.quote && typeof t.quote === "object") {
          nq = { name: String(t.quote.name || t.quote.n || "Quoted"), handle: String(t.quote.handle || t.quote.h || "@quoted"), txt: attachTransHtml(t.quote.txt || t.quote.t || t.quote.text || "", t.quote.tr || t.quote.trans || "", "#1D9BF0") };
        }
        const nc = padToMin(t.cmts || t.comments || t.replies, twDef.at(0).cmts, 6).map(function(c) {
          if (typeof c === "string") return { n: "User", h: "@user", t: attachTransHtml(c, "", "#1D9BF0"), isCatch: false, isAlt: false };
          return { n: String(c.n || c.name || c.u || c.user || "User"), h: String(c.h || c.handle || "@user"), t: attachTransHtml(c.t || c.txt || c.text || c.content || c.body || "🔥", c.tr || c.trans || c.cn || "", "#1D9BF0"), isCatch: !!(c.isCatch || c.isChar), isAlt: !!c.isAlt };
        });
        return Object.assign({}, t, { id: idx + 1, tab: normTab, name: t.name || t.user || (t.isChar ? cName : "Global Insider"), handle: t.handle || (t.isChar ? cH : "@insider"), raw: t.raw || t.rawText || t.text || t.content || "", text: t.text || t.rawText || t.raw || "", trans: t.trans || t.transText || t.tr || "", quote: nq, lk: toNum(t.lk || t.likes, 64000), rp: toNum(t.rp || t.retweets, 8200), cmts: nc });
      });
    } else if (id === 5) {
      if (Array.isArray(D.stories)) D.stories.forEach(function(s) { if (Array.isArray(s.slides)) s.slides = toPlainStrList(s.slides); });
      if (Array.isArray(D.posts) && D.posts.length > 0) {
        const padP = Array.of({ isChar: true, user: D.charHandle || "priv.him", name: cName, slides: Array.of("📸 镜头下被偏爱的温柔侧影"), cap: "Eyes on you only. ✦" }, { isChar: false, user: D.userHandle || "daily.me", name: uName, slides: Array.of("📸 手边温热的甜饮与他的外套"), cap: "被妥帖照顾的日常 ✨" }, { isChar: true, user: D.charHandle || "priv.him", name: cName, slides: Array.of("📸 并排摆放的双人纪念物"), cap: "My harbor, always." });
        while (D.posts.length < 4) D.posts.push(Object.assign({}, padP.at(D.posts.length % padP.length)));
        D.posts.forEach(function(p) {
          if (Array.isArray(p.slides)) p.slides = toPlainStrList(p.slides);
          if (p.tr || p.trans) p.cap = attachTransHtml(p.cap || p.text || "", p.tr || p.trans, "#E1306C");
          p.cmts = padToMin(p.cmts || p.comments, mk6Cmts("u", "t"), 5).map(function(c) { return typeof c === "string" ? { u: "friend", t: c } : Object.assign({}, c, { u: c.u || c.user || "friend", t: attachTransHtml(c.t || c.txt || c.text || c.content || "❤️", c.tr || c.trans || "", "#E1306C") }); });
        });
      }
      if (Array.isArray(D.grid9) && D.grid9.length > 0 && D.grid9.length < 9) {
        while (D.grid9.length < 9) D.grid9.push({ em: "✨", tit: "心动典藏 #" + (D.grid9.length + 1), date: "珍藏记忆", desc: cName + " 与 " + uName + " 共同封存的高光瞬间。" });
      }
    } else if (id === 6) {
      D.charAnon = safeQuote(D.charAnon || "#X01 (神秘空降号)");
      if (!D.deepThreads && !D.threads && Array.isArray(D.posts) && D.posts.length > 0) D.deepThreads = D.posts;
      function sanBbs(arr, wall) {
        if (!Array.isArray(arr) || !arr.length) return arr;
        const cl = arr.map(function(it) {
          return Object.assign({}, it, { author: safeQuote(it.author || it.user || "匿名楼主"), title: safeQuote(it.title || it.tit || "匿名热议帖"), body: attachTransHtml(it.body || it.content || it.text || "", it.tr || "", "#E11D48"), floors: (it.floors || it.replies || it.cmts || Array.of()).map(function(f, fi) { return typeof f === "string" ? { no: (fi + 1) + "L", author: "匿名层主", txt: f } : Object.assign({}, f, { author: safeQuote(f.author || f.user || "匿名层主"), txt: attachTransHtml(f.txt || f.t || f.text || "前排！", f.tr || "", "#E11D48") }); }) });
        });
        const pb = Array.of({ tag: wall ? "💌 树洞热议" : "🔥 深水追更", heat: "19w热度", author: "知情人", title: "补充一个刚才没扒出来的护短细节！", body: "在场都看见 [[" + cName + "]] 全程把 [[" + uName + "]] 护在半步之内！", floors: Array.of() }, { tag: "💎 猛料", heat: "22w热度", author: "显微镜", title: "细品他贴身带着的专属信物，纯爱战神实锤！", body: "据说是 [[" + uName + "亲手送的]] ，去哪都寸步不离！", floors: Array.of() }, { tag: "🌹 置顶", heat: "35w热度", author: D.charAnon, title: "少在背后打听她，我的人我自己宠。", body: "关于 [[" + uName + "]] 的事不劳外人操心。 —— [[" + cName + "]]", floors: Array.of() });
        while (cl.length < 4) cl.push(pb.at(cl.length % pb.length));
        return cl;
      }
      if (Array.isArray(D.deepThreads || D.threads)) D.deepThreads = sanBbs(D.deepThreads || D.threads, false);
      if (Array.isArray(D.wallPosts)) D.wallPosts = sanBbs(D.wallPosts, true);
    } else if (id === 7) {
      const idolNm = String(D.idolName || cName); D.idolName = idolNm;
      D.days = toNum(D.days, 520); D.beans = toNum(D.beans, 9999);
      D.liveDesc = D.liveDesc || ("刚回到独立待机室开启突袭直播，" + idolNm + " 擦着薄汗，目光在弹幕里精准锁定 " + uName + " 后嘴角瞬间弯起。");
      const m07Def = Array.of(["后台时刻", "今天前排的目光最亮，唱慢歌时一直在看你。"], ["专属投喂", "收到送进后台的温热润喉甜汤了，很甜。"], ["耳返秘密", "耳返内侧刻的缩写今天被拍到了。"], ["晚安叮嘱", "外头降温了，把厚外套穿好等我过来。"]).map(function(x, i){ return { id: i + 1, tag: x.at(0), txt: x.at(1) }; });
      D.moments = padToMin(D.moments, m07Def, 4).map(function(m, i) { return typeof m === "string" ? { id: i + 1, tag: "动态", txt: m } : Object.assign({ id: i + 1, tag: m.tag || "动态", txt: m.txt || m.text || m.t || "" }, m, { id: i + 1 }); });

      const wv07Def = Array.of(
        [true, idolNm, "👑 官方认证", "刚回到待机室。一闭眼满脑子都是刚才某只小猫冲我笑的样子——今晚的安可曲只唱给你一个人听。", true],
        [false, uName, "💎 满级铁粉", "第一排神席直击打卡！！某人今晚舞台西装搭银链杀伤力太犯规了，嗓子都喊哑啦~ 📸🔥", false],
        [true, idolNm, "👑 官方认证", "上场前调试设备，顺手把某人亲手编的平安结系在麦架上了。今晚状态满分。", false],
        [false, "后台造型师", "💄 Staff爆料", "笑死！原本挑了件深V舞台衬衫，结果某人硬让我们往上多缝了两颗暗扣，说『家里管得严，露太多回去不让进门』哈哈哈！", false],
        [true, idolNm, "👑 官方认证", "彩排间隙。已经让人把第一排01座换成了加厚羊绒软垫，暖手宝也充满电放扶手边了。", false],
        [false, "音源速报站", "📊 数据官博", "新曲空降榜单一位破表！作词栏第一行赫然写着：献给我唯一的缪斯与终身归宿。", false]
      ).map(function(r, i) {
        return {
          isArtist: r.at(0), author: r.at(1), badge: r.at(2), time: (i * 11 + 5) + "分钟前", likes: 220000 - i * 18000, text: r.at(3),
          postit: r.at(4) ? { q: "💌 【签售便利贴】回家后的第一件事最想做什么？", opts: Array.of("① 把冻凉的小手揣兜里捂热", "② 反锁房门抱紧充会儿电", "③ 亲自下厨煮热宵夜投喂", "④ 以上全选不准拒绝") } : undefined,
          cmts: mk6Cmts("u", "t")
        };
      });
      const rawWv = pickArray(D, Array.of("wvPosts", "artistPosts", "posts", "feeds"), false);
      D.wvPosts = (rawWv.length >= 5 ? rawWv : padToMin(rawWv, wv07Def, 6)).map(function(p, idx) {
        let np = p.postit;
        if (np && typeof np === "object") np = { q: String(np.q || np.title || "💌 签售便利贴"), opts: toPlainStrList(np.opts || np.options || Array.of("① 无条件宠着我", "② 今晚见一面")) };
        return Object.assign({}, p, { id: idx + 1, author: p.author || p.user || idolNm, text: attachTransHtml(p.text || p.body || p.content || "", p.tr || p.trans || "", "#00C7AE"), likes: toNum(p.likes || p.lk, 98000), postit: np, cmts: padToMin(p.cmts || p.comments || p.replies, mk6Cmts("u", "t"), 6).map(function(c) {
          if (typeof c === "string") return { u: "粉丝", isRep: false, t: c };
          return { u: c.u || c.user || c.n || "粉丝", isRep: !!(c.isRep || c.isChar || c.u === idolNm || c.u === cName), t: attachTransHtml(c.t || c.txt || c.text || c.content || "❤️", c.tr || c.trans || "", "#00C7AE") };
        }) });
      });

      const bubDef = Array.of(
        { from: "char", time: "22:30", txt: "一下场第一件事就是找你。刚看你穿得有点薄，我的长羽绒服已经让人给你送过去了。" },
        { from: "me", time: "22:32", txt: "已经披上啦，上面全是你身上好闻的雪松香~" },
        { from: "char", time: "22:34", voice: "0:09", stt: "【语音转文字】乖。刚才最后一句我没对着麦唱，看清我口型对你说什么了吗？" },
        { from: "me", time: "22:35", txt: "看清啦，是不是说的『等会儿后台见』呀？" },
        { from: "char", time: "22:36", txt: "错了一半，说的是——『今晚把你抱回家亲个够』。" },
        { from: "char", time: "22:38", secretImg: true, hint: "📸 [待机室私密照] 更衣镜前刚脱下湿透的舞台外套，微敞领口下紧实的线条一览无余" },
        { from: "me", time: "22:39", txt: "哇某人不是刚缝了扣子守男德吗，怎么私信偷偷发福利！！" },
        { from: "char", time: "22:40", txt: "外人半寸不给看，但在我家小猫面前随时任你检查。快进来，门给你留着缝。" }
      );
      const rawB = pickArray(D, Array.of("bubbles", "bubbleMsgs", "dms", "msgs", "messages", "chats", "chatLogs"), false);
      D.bubbles = (rawB.length >= 5 ? rawB : padToMin(rawB, bubDef, 8)).map(function(b) {
        return Object.assign({}, b, { from: (b.from === "me" || b.who === "me" || b.who === "user") ? "me" : "char", txt: attachTransHtml(b.txt || b.t || b.text || b.msg || b.content || "", b.tr || b.trans || "", "#8B5CF6") });
      });

      const cardDef = Array.of(["UR · 全球唯一孤品卡", "🎤🖤", "《聚光灯下十秒对视》", "万人欢呼不及你眼底星光。"], ["SSR · 待机室私密卡", "🔥👔", "《更衣镜前微敞领口》", "扣子只准 " + uName + " 一个人解。"], ["SSR · 录音室日常卡", "🎧🎼", "《手把手教你弹琴》", "所有情歌版权与人都归你。"], ["SR · 冬夜接驾卡", "❄️🧥", "《张开大衣拥你入怀》", "一辈子给你当人形暖炉。"]).map(function(x, i){ return { id: i + 1, lv: x.at(0), em: x.at(1), tit: x.at(2), back: "✒️ 背面亲签：" + x.at(3) + " —— " + cName }; });
      D.myCards = padToMin(D.myCards, cardDef, 4).map(function(c, i) { return Object.assign({ id: i + 1, lv: c.lv || "SSR · 典藏卡", em: c.em || c.icon || "💜", tit: c.tit || c.title || "典藏小卡", back: c.back || c.desc || ("✒️ 亲签：唯独偏爱你。 —— " + cName) }, c, { id: i + 1 }); });
      if (Array.isArray(D.jealousLogs)) D.jealousLogs = D.jealousLogs.map(function(jl, i) { return Object.assign({ side: jl.side || (i % 2 === 0 ? "left" : "right"), app: jl.app || "醋意监测", txt: jl.txt || jl.text || jl.t || "" }, jl); });
    } else if (id === 8) {
      if (D.dnaReport && Array.isArray(D.dnaReport.tags)) D.dnaReport.tags = toPlainStrList(D.dnaReport.tags);
      if (Array.isArray(D.playlists) && D.playlists.length === 1) D.playlists.push({ owner: "user", locked: false, tag: "🦢 " + uName + "的常听", title: uName + "的灵感歌单", tracks: Array.of({ name: "City of Stars", art: "Duet", dur: "02:29", secret: "✨ 他偷偷设为了你的专属铃声。" }) });
      const rm = D.comments || D.hotComments;
      if (Array.isArray(rm) && rm.length > 0) {
        D.comments = padToMin(rm.map(function(c){ return typeof c === "string" ? { u: "听友", t: c } : Object.assign({}, c, { t: attachTransHtml(c.t || c.txt || c.text || "好听！", c.tr || "", "#F43F5E") }); }), mk6Cmts("u", "t", { song: "《精选夜曲》", lk: 1314 }), 6);
      }
    } else if (id === 9) {
      D.bpm = toNum(D.bpm, 96); D.listenMins = toNum(D.listenMins, 520);
      if (Array.isArray(D.tracks) && D.tracks.length > 0) {
        D.tracks.forEach(function(t) { if (Array.isArray(t.lyrics)) t.lyrics = toPlainStrList(t.lyrics); });
        const pt = Array.of({ title: "Clair de Lune", artist: "Debussy", dur: "05:03", whisper: "🎧 " + cName + "低语：“闭眼乖乖听，我陪着你。”", lyrics: Array.of("温柔月光洒满床头", "呼吸在夜色里同频") }, { title: cName + "私录 · 贴耳晚安", artist: cName, dur: "02:30", whisper: "🎧 “专门录给你一个人的助眠音轨。”", lyrics: Array.of("“被子盖好肩膀别着凉。”", "“晚安，梦里见。”") });
        while (D.tracks.length < 3) D.tracks.push(pt.at(D.tracks.length % pt.length));
      }
    } else if (id === 10) {
      const broDef = Array.of(
        { who: "sys", t: "🔥 死党无内鬼私密群 · 实时窥屏中" },
        { who: "other", name: "发小死党A", ava: "发", t: "全体起立！！刚听说咱们这位爷推了重要应酬，亲自绕了半座城去排队买热甜品哄家里那位了？！" },
        { who: "other", name: "死党B", ava: "兄", t: "哈哈哈哈我作证！刚才给他打电话，他压低声音让我闭嘴说怕吵醒她睡觉，重度妻管严实锤！" },
        { who: "char", t: "你们很闲？我家小朋友浅眠，少在群里大惊小怪。" },
        { who: "char", revoked: true },
        { who: "other", name: "发小死党A", ava: "发", t: "卧槽我看见撤回前半句了！！他居然说『命都恨不得给她』，肉麻得我鸡皮疙瘩掉一地！" },
        { who: "char", red: true },
        { who: "other", name: "死党B", ava: "兄", t: "收到封口费大红包！嘴已焊死，祝二位百年好合锁死一辈子🤐！" }
      );
      if (typeof D.broGroup === "string") D.broGroup = { name: D.broGroup };
      if (typeof D.famGroup === "string") D.famGroup = { name: D.famGroup };
      if (typeof D.redPacket === "string") D.redPacket = { title: D.redPacket };
      const broFb = pickArray(D, Array.of("broMsgs", "groupMsgs", "msgs", "messages", "chats", "chatLogs"), false);
      D.broGroup = Object.assign({ name: D.groupName || "死党无内鬼私密群 (5)", revokedSecret: D.revokedSecret || D.recalledSecret || ("你们懂个屁，她刚才手冰凉往我怀里钻那一秒，老子命都想直接给她。") }, D.broGroup || {});
      if (!Array.isArray(D.broGroup.msgs) || D.broGroup.msgs.length < 4) {
        D.broGroup.msgs = padToMin(D.broGroup.msgs && D.broGroup.msgs.length ? D.broGroup.msgs : broFb, broDef, 8);
      }
      if (Array.isArray(D.famMsgs) && !D.famGroup) D.famGroup = { name: "相亲相爱一家人 (9)", msgs: D.famMsgs };
      Array.of(D.broGroup, D.famGroup).forEach(function(g) {
        if (g && Array.isArray(g.msgs)) {
          g.msgs.forEach(function(m) {
            m.who = (m.who === "char" || m.isChar || m.name === cName) ? "char" : (m.who === "sys" || m.type === "sys" ? "sys" : "other");
            m.t = attachTransHtml(m.t || m.txt || m.text || m.msg || m.content || m.body || "", m.tr || m.trans || "", "#07C160");
            if (m.red && typeof m.red === "object") {
              g.redPacket = Object.assign({ title: m.red.title || m.red.note || "专属封口费红包", total: m.red.total || m.red.amt || "8,888", myTake: "6,666", list: Array.of("死党A：抢到 1,222 元", "死党B：抢到 1,000 元") }, g.redPacket || {});
              m.red = true;
            }
          });
        }
      });
      if (Array.isArray(D.searchDB)) D.searchDB = D.searchDB.map(function(sd) { const h = sd.hit || sd.text || sd.txt || sd.content || ""; return Object.assign({ kw: sd.kw || sd.keyword || "秘密", date: sd.date || "历史记录", hit: h }, sd, { hit: h }); });
      if (Array.isArray(D.album)) D.album = D.album.map(function(ab) { return Object.assign({ em: ab.em || ab.icon || "📸", tit: ab.tit || ab.title || "群相册抓拍", desc: ab.desc || ab.txt || "" }, ab); });
    } else if (id === 11) {
      D.distKm = toFloat(D.distKm, 1.2);
      if (typeof D.callScene === "string") D.callScene = { desc: D.callScene, line: "“怎么突然打视频查岗？乖，马上就到你身边了。”" };
      else if (D.callScene && typeof D.callScene === "object") D.callScene = { desc: D.callScene.desc || D.callScene.scene || D.callScene.text || "视频1秒接通，微光映着他深邃眉眼：", line: D.callScene.line || D.callScene.voice || "“放心，马上就到你楼下了。”" };
      const wxDef = Array.of(
        { type: "sys", t: "🐾 你拍了拍「" + cName + "」" + (D.patSuffix || "的掌心并顺走了一颗糖") },
        { who: "char", t: "刚忙完拿起手机就看见你的查岗信号了，毯子盖好没有？" },
        { who: "me", t: "盖好啦！外头风大，你什么时候忙完呀~" },
        { who: "char", voice: { dur: "0:08", stt: "【语音转文字】已经上车往回赶了，顺路买了你念叨的刚出炉热甜点，揣怀里保温呢。" } },
        { who: "char", pay: { amt: "52,000.00", note: "今晚乖巧等门的零花钱", claimed: false } },
        { who: "char", pwdRed: { pwd: "最快速度回来抱我", amt: "13,140", opened: false } },
        { who: "char", live: { cover: "📸 [静态帧] 昏暗后座，他修长手指正轻叩丝绒礼盒", motion: "🎞️ [3s 实况] 他抬眼看向镜头低笑：“先把口令红包拆了，上楼给你拆惊喜。”" } },
        { who: "char", ink: "其实刚才开会走神了好几次，满脑子都是昨晚你窝在我怀里的样子。" },
        { who: "char", loc: true }
      );
      const rawM = pickArray(D, Array.of("msgs", "messages", "chats", "chatLogs", "chatList", "dms", "bubbles", "wechat", "wechatMsgs", "dialogues", "dialogs", "records", "history", "msgList", "list", "items"), true);
      D.msgs = (rawM.length >= 5 ? rawM : padToMin(rawM, wxDef, 9)).map(function(m, idx) { return normalizeWechatMsg(m, idx, cName, uName); });
    } else if (id === 12) {
      const isAnc = (D.era === "ancient");
      if (D.cash !== undefined) D.cash = toNum(D.cash, isAnc ? 12000 : 300000);
      if (D.tickers && !Array.isArray(D.tickers)) D.tickers = String(D.tickers).split(/[·|；;]+/).filter(Boolean);
      const upPts = "40,48,55,63,72,84,95".split(",").map(Number), dnPts = "92,76,58,41,25,14,6".split(",").map(Number);
      if (Array.isArray(D.markets)) D.markets.forEach(function(mk) { mk.price = toFloat(mk.price, 368.5); mk.chg = toFloat(mk.chg, 12.6); if (!Array.isArray(mk.pts) || mk.pts.length < 3) mk.pts = (mk.chg >= 0 ? upPts : dnPts); });

      const artDef = (isAnc ? Array.of(
        ["🔥 朱雀司头等火漆密奏", "戌时初刻 · 八百里加急", cName + " 亲率玄甲铁骑夜围别院，夺回旧物并将江南十二座贡庄红契尽数奉入 " + uName + " 妆匣！", "据玄字头号暗桩密报，宵小之徒昨敢觊觎内宅旧物，不到半个时辰便被 " + cName + " 铁腕查抄削爵，当夜披风雪携暖炉归府陪侍。", "【" + cName + "冷冽原声】：“本座心尖上的人，也是旁人配议论的？传令下去，连根拔起！”"],
        ["🍵 江南贡院 · 产业密折", "酉时三刻", "太湖十二座极品贡茶与苏绣庄园完成红契交割，私印独归 " + uName + " 掌管！", "江南驿站快马呈报：因女主人喜饮新茶配花糕，" + cName + " 动用私库黄金十万两买断十二座皇商庄园，头采新芽三日内直送内院。", "【内库交割密录】：“把地契和私库总钥一并放进她妆匣里当零嘴钱。”"],
        ["🦊 北境军机 · 贡品秘闻", "申时二刻", "北境雪原千年纯白火狐裘入京，拒宫中重金求购，灯下亲裁暖手袖笼！", "据亲卫密报，此白狐皮触手生温，他亲自比照你的手腕尺寸在书房灯下裁成暖手筒，还熏上了清雅梅香。", ""],
        ["🏮 皇城暗哨 · 灯会清场", "未时一刻", "朱雀长街三千琉璃鱼龙花灯连夜赶制，包下整座望月楼专供凭栏独赏！", "京兆尹密报：两侧高楼与暖轿均已铺妥厚软绒垫，待雪停之夜专供二人赏灯。", ""],
        ["⚖️ 朝堂风向 · 雷霆立威", "午时正刻", "早朝当殿呈交铁证肃清敌党，满城勋贵皆知内宅那位乃唯一不可触碰之逆鳞！", "对手私产银号一日崩盘清零，朝野上下无不震动。", ""]
      ) : Array.of(
        ["🔥 寰宇头版绝密内参", "8分钟前 · 彭博专线", cName + " 宣布完成百亿跨国并购，核心家族离岸信托第一受益人正式锁定 " + uName + "！", "据接近决策层的投行董事透露，原定今晚的跨国庆功晚宴已被 " + cName + " 临时取消，签完交割协议第一时间专车赶回陪 " + uName + "。", "【越洋会议未消音原声】：“条款按终稿直接签，别开扩音——她还在休息，吵醒她你们今年奖金全扣。”"],
        ["💎 顶奢私洽 · 资产过户", "25分钟前", "核心地段整栋私人艺术馆与欧洲雪山庄园完成确权，永久冠名赠予 " + uName + "！", "产权登记处档案显示，两处顶奢物业均以无附加条件全资赠与方式划入你个人名下。", "【私人律师专线】：“所有维护费用由母基金终身承担，女主人只管开心享用。”"],
        ["⚡ 法务雷霆 · 舆情清场", "45分钟前", "某机构试图带节奏不到一刻钟，全球王牌律师团已完成全额索赔立案！", "涉事做空机构股价午后闪崩跌停，创下本年度最快最硬核护短公关纪录。", ""],
        ["📈 资本市场 · 股价新高", "1小时前", "核心控股集团单日暴涨破历史新高，新增分红收益自动划入专属副卡！", "华尔街分析师一致认为掌权人感情稳固、护妻人设深入人心，场外资金疯狂涌入。", ""],
        ["✈️ 航司调令 · 专机待命", "2小时前", "湾流旗舰公务机已完成除冰保养与鲜花布置，全年24小时听候女主人调遣！", "机舱内恒温系统与甜品吧台均已按你的个人喜好1:1定制。", ""]
      )).map(function(r, i) {
        return {
          tag: r.at(0), time: r.at(1), title: (i === 0 && D.headline) ? D.headline : r.at(2), body: r.at(3),
          voiceTag: r.at(4) ? (isAnc ? "🪶 暗卫传音密录" : "🎙️ 内部专线录音") : undefined,
          voiceTxt: r.at(4) || undefined,
          stamps: isAnc ? Array.of("💮 准奏 · 阅毕即焚", "💮 铁腕护短") : Array.of("💮 已阅 · 锁入私档", "💮 偏爱确权"),
          pk: i < 2 ? { q: isAnc ? "满朝勋贵私下风向推演：" : "资本圈核心风向投票：", a: uName + " 乃其唯一软肋与逆鳞", b: "杀伐果断借势立威震慑全场", an: 9640 - i * 800, bn: 4120 } : undefined,
          cmts: mk6Cmts("u", "t")
        };
      });
      const rawA = D.articles;
      D.articles = (Array.isArray(rawA) && rawA.length >= 4 ? rawA : padToMin(rawA, artDef, 5)).map(function(a, i) {
        if (typeof a === "string") return Object.assign({}, artDef.at(0), { id: i + 1, title: a });
        let npk = undefined;
        if (a.pk && typeof a.pk === "object") npk = { q: String(a.pk.q || a.pk.title || "风向推演"), a: String(a.pk.a || a.pk.optA || "偏爱入骨"), b: String(a.pk.b || a.pk.optB || "雷霆立威"), an: toNum(a.pk.an !== undefined ? a.pk.an : a.pk.aNum, 8900), bn: toNum(a.pk.bn !== undefined ? a.pk.bn : a.pk.bNum, 4200) };
        return Object.assign({}, a, { id: i + 1, title: a.title || a.tit || "核心密报", body: a.body || a.content || a.text || "", stamps: Array.isArray(a.stamps) ? toPlainStrList(a.stamps) : undefined, pk: npk, cmts: padToMin(a.cmts || a.comments || a.replies, mk6Cmts("u", "t"), 6).map(function(c) { return typeof c === "string" ? { u: "内参读者", t: c } : { u: c.u || c.user || c.n || "内参读者", t: attachTransHtml(c.t || c.txt || c.text || c.content || "已阅", c.tr || "", "#1D4ED8") }; }) });
      });

      const tlDef = Array.of(
        [isAnc ? "昨日 申时" : "昨日 16:00", "暗流初起：外人试图试探底线", "🕵️ 暗桩内幕：" + cName + " 当场冷脸封锁全部杂音，绝不让半点烦心事传到你耳边。"],
        [isAnc ? "昨夜 戌时" : "昨夜 21:00", "雷霆出击：亲自坐镇连夜清算对手", "🕵️ 暗桩内幕：不到两个时辰便将对方底牌连根拔起，顺手拿下了你多看两眼的珍品。"],
        [isAnc ? "昨夜 子时" : "凌晨 01:30", "灯下温情：处理完公务轻手轻脚回房探视", "🕵️ 暗桩内幕：在门外烤暖了双手才敢进屋替你掖好被角，守了半宿才去歇息。"],
        [isAnc ? "今晨 卯时" : "今日 09:00", "大局落定：对手盘全线崩盘出局", "🕵️ 暗桩内幕：各方势力噤若寒蝉，人人皆知你是他绝不可碰的逆鳞。"],
        [isAnc ? "今日 午时" : "今日 14:30", "红契归匣：核心资产与私库金钥全部奉上", "🕵️ 暗桩内幕：所有文书受益人一栏均由他亲笔签下你一个人的名字。"],
        [isAnc ? "今夜 戌时" : "今晚 22:15", "踏雪归家：携温热甜羹推门入室", "🕵️ 暗桩内幕：推掉了所有庆功宴，此刻正端着热汤站在门外准备进来抱你。"]
      ).map(function(r){ return { time: r.at(0), title: r.at(1), secret: r.at(2) }; });
      const rawTl = D.timeline;
      D.timeline = (Array.isArray(rawTl) && rawTl.length >= 4 ? rawTl : padToMin(rawTl, tlDef, 6)).map(function(tl, idx) {
        const tm = tl.time || tl.tm || tl.date || ("阶段 0" + (idx + 1));
        const pub = tl.pub || tl.surf || tl.surface || tl.title || tl.tit || tl.t || tl.evt || tl.head || "关键线索节点";
        const sec = tl.secret || tl.sec || tl.hid || tl.hidden || tl.truth || tl.desc || tl.detail || tl.d || tl.sub || tl.txt || tl.body || pub;
        return Object.assign({}, tl, { id: idx + 1, time: tm, tm: tm, date: tm, title: pub, tit: pub, pub: pub, surf: pub, surface: pub, secret: sec, sec: sec, hid: sec, hidden: sec, truth: sec, desc: sec, detail: sec, txt: sec, body: sec });
      });

      const tipDef = Array.of(
        [isAnc ? "贴身暗卫统领" : "总裁办首席特助", "密报：" + cName + " 今日处理要务时全程戴着您送的贴身小物件，抬手批阅时众人都瞧见啦！"],
        [isAnc ? "小厨房掌事" : "米其林私厨主理", "密报：案头那盅甜羹是他亲自盯着火候温了两个时辰的，按您的口味一滴姜汁都没放。"],
        [isAnc ? "江南暗桩掌柜" : "苏富比私洽代表", "密报：半月前他便秘密搜罗了全套绝版珍品，正水陆兼程运回给您消遣。"],
        [isAnc ? "内库大账房" : "瑞士私行行长", "密报：专为您设立的最高权限私库已完成备案，凭您的印信可随时无限额支取。"],
        [isAnc ? "太医院院正" : "私人健康顾问", "密报：他特意讨了冬季暖身养颜的方子，每晚睡前都要亲自给您捂暖手脚。"]
      ).map(function(r){ return { from: r.at(0), t: r.at(1) }; });
      const rawTp = D.tips;
      D.tips = (Array.isArray(rawTp) && rawTp.length >= 4 ? rawTp : padToMin(rawTp, tipDef, 5)).map(function(tp) {
        if (typeof tp === "string") return { from: "绝密暗桩", t: tp, txt: tp, text: tp };
        const tTxt = tp.t || tp.txt || tp.text || tp.desc || tp.content || "";
        return Object.assign({ from: tp.from || tp.u || tp.user || "绝密暗桩", t: tTxt, txt: tTxt, text: tTxt }, tp, { t: tTxt });
      });
    } else if (id === 13 || id === 14) {
      if (D.customFoods) D.customFoods = toShopTupleList(D.customFoods, "cf", "soup", "🍲");
      if (D.customSecrets) D.customSecrets = toShopTupleList(D.customSecrets, "cs", "lube", "🌹");
      if (D.customGoods) D.customGoods = toShopTupleList(D.customGoods, "cg", "bag", "💎");
    } else if (id === 15) {
      if (D.lots || D.customLots) D.lots = toAuctionTupleList(D.lots || D.customLots);
      if (Array.isArray(D.audioClips)) D.audioClips = D.audioClips.map(function(ac, idx) { const aTxt = attachTransHtml(ac.text || ac.txt || ac.t || ac.body || ac.content || ac.desc || "", ac.tr || ac.trans || "", "#D4AC63"); const bt = ac.title || ac.name || ("📞 0" + (idx + 1) + " · 01号包厢专线内录"); return Object.assign({}, ac, { id: String(ac.id || ("ac" + (idx + 1))), title: (ac.time && !String(bt).includes(ac.time)) ? (bt + " · " + ac.time) : bt, dur: String(ac.dur || "00:18"), text: aTxt, txt: aTxt }); });
    } else if (id === 17) {
      D.aumY = toNum(D.aumY, 1800); D.cashW = toNum(D.cashW, 52000);
      if (D.estates) D.estates = toEstateTupleList(D.estates);
      if (D.secrets) D.secrets = toSecretTupleList(D.secrets, cName, uName);
      if (Array.isArray(D.screenCities)) D.screenCities = toPlainStrList(D.screenCities);
      if (Array.isArray(D.fleet) && D.fleet.length > 0 && !Array.isArray(D.fleet.at(0))) delete D.fleet;
      if (Array.isArray(D.assets) && D.assets.length > 0 && !Array.isArray(D.assets.at(0))) delete D.assets;
    } else if (id === 18) {
      const rawUN = D.userNotes || D.userMemos || D.notes;
      if (Array.isArray(rawUN) && rawUN.length > 0) {
        D.userNotes = rawUN.map(function(un, idx) {
          if (typeof un === "string") return { id: "un" + (idx + 1), cat: "pin", pin: idx === 0, title: "灵感备忘 #" + (idx + 1), time: "今日", body: un, todos: Array.of() };
          const normTd = (Array.isArray(un.todos || un.items || un.list) ? (un.todos || un.items || un.list) : Array.of()).map(function(td) { return typeof td === "string" ? { t: td, d: false } : { t: String(td.t || td.txt || td.text || td.title || "待办"), d: Boolean(td.d || td.done) }; });
          const bTxt = String(un.body || un.text || un.txt || un.content || un.desc || "");
          return Object.assign({ id: String(un.id || ("un" + (idx + 1))), cat: un.cat || (idx === 0 ? "pin" : "love"), pin: un.pin !== undefined ? Boolean(un.pin) : (idx === 0), title: String(un.title || un.name || "灵感备忘"), time: String(un.time || "今日"), body: bTxt, text: bTxt, todos: normTd }, un, { body: bTxt, todos: normTd });
        });
      }
      if (Array.isArray(D.charDiaries) && D.charDiaries.length > 0 && !Array.isArray(D.charDiaries.at(0))) delete D.charDiaries;
    } else if (id === 20) {
      if (D.charBpm !== undefined) D.charBpm = toNum(D.charBpm, 122);
      if (D.userBpm !== undefined) D.userBpm = toNum(D.userBpm, 80);
      if (D.charJealous !== undefined) D.charJealous = toNum(D.charJealous, 95);
      if (Array.isArray(D.spikes)) D.spikes = D.spikes.map(function(sp, idx) {
        if (Array.isArray(sp)) return { id: String(sp.at(0) || ("sp" + (idx + 1))), time: String(sp.at(1) || "刚刚"), bpm: String(sp.at(2) || "136 BPM"), sub: String(sp.at(3) || "心率飙升"), desc: String(sp.at(4) || "看向你时手环拉响心动警报。") };
        const dTxt = sp.desc || sp.note || sp.txt || sp.text || sp.secret || "";
        return Object.assign({ id: sp.id || ("sp" + (idx + 1)), time: sp.time || "刚刚", bpm: sp.bpm || "132 BPM", sub: sp.sub || "心率飙升", desc: dTxt }, sp, { desc: dTxt });
      });
      if (Array.isArray(D.sleepClips)) D.sleepClips = D.sleepClips.map(function(sl, idx) { const sTxt = attachTransHtml(sl.text || sl.txt || sl.t || sl.desc || "", sl.tr || sl.trans || "", "#38BDF8"); return Object.assign({ id: sl.id || ("sl" + (idx + 1)), time: sl.time || "凌晨 REM期", bpm: sl.bpm || "92 BPM", title: sl.title || ("🎙️ 梦呓 0" + (idx + 1)), text: sTxt, txt: sTxt }, sl, { text: sTxt }); });
    } else if (id === 22) {
      if (D.ticketPrice !== undefined) D.ticketPrice = toNum(D.ticketPrice, 68000);
    } else if (id === 23) {
      if (Array.isArray(D.darkroom)) D.darkroom = D.darkroom.map(function(dk, idx) { const fd = dk.fullDesc || dk.desc || dk.text || dk.txt || ""; return Object.assign({ id: dk.id || ("dk" + (idx + 1)), title: dk.title || ("未显影相纸 #0" + (idx + 1)), progress: toNum(dk.progress, 0), fullDesc: fd }, dk, { fullDesc: fd }); });
      if (Array.isArray(D.vaultVids)) D.vaultVids = D.vaultVids.map(function(vv, idx) { const vd = vv.desc || vv.text || vv.txt || ""; return Object.assign({ id: vv.id || ("v" + (idx + 1)), type: vv.type || "📹 加密视频", title: vv.title || "私密影像", desc: vd }, vv, { desc: vd }); });
      if (Array.isArray(D.trashPics)) D.trashPics = D.trashPics.map(function(tp, idx) { const td = tp.desc || tp.text || tp.txt || ""; return Object.assign({ id: tp.id || ("tr" + (idx + 1)), title: tp.title || ("🗑️ 秒删废片 #" + (idx + 1)), desc: td, restored: Boolean(tp.restored) }, tp, { desc: td }); });
    } else if (id === 24) {
      if (Array.isArray(D.bagItems) && D.bagItems.length > 0 && (!D.bagItems.at(0) || !D.bagItems.at(0).zone || !D.bagItems.at(0).uv)) delete D.bagItems;
    } else if (id === 26) {
      if (Array.isArray(D.studioTracks)) D.studioTracks = D.studioTracks.map(function(st, idx) { const sec = st.secret || st.desc || st.txt || st.text || ""; return Object.assign({ id: st.id || ("t" + (idx + 1)), name: st.name || ("Track 0" + (idx + 1)), db: st.db || "-1.5 dB", color: st.color || "#38BDF8", secret: sec }, st, { secret: sec }); });
      if (Array.isArray(D.manuscripts)) D.manuscripts = D.manuscripts.map(function(ms, idx) { const sf = ms.surface || ms.pub || ms.title || "手稿：『████████』", hd = ms.hidden || ms.secret || ms.desc || ""; return Object.assign({ id: ms.id || ("d" + (idx + 1)), surface: sf, hidden: hd }, ms, { surface: sf, hidden: hd }); });
      if (Array.isArray(D.pcFiles)) D.pcFiles = D.pcFiles.map(function(pf, idx) { const dt = pf.detail || pf.desc || pf.txt || pf.text || ""; return Object.assign({ id: pf.id || ("f" + (idx + 1)), icon: pf.icon || "📁", type: pf.type || "加密档案", name: pf.name || "绝密文件", detail: dt }, pf, { detail: dt }); });
    } else if (id === 27) {
      if (Array.isArray(D.gpsLogs)) D.gpsLogs = D.gpsLogs.map(function(gl, idx) { const dt = (gl.note && gl.detail && gl.note !== gl.detail) ? (gl.note + "（" + gl.detail + "）") : (gl.detail || gl.note || gl.desc || gl.secret || gl.txt || ""); return Object.assign({ id: gl.id || ("r" + (idx + 1)), type: gl.type || ("📍 GPS 停留轨迹 #0" + (idx + 1)), time: gl.time || "深夜驻留", loc: gl.loc || gl.place || "私密停留点", detail: dt }, gl, { detail: dt }); });
    } else if (id === 30) {
      if (Array.isArray(D.stubs)) D.stubs = D.stubs.map(function(sb, idx) { const bt = sb.back || sb.secret || sb.note || sb.desc || ("✒️ 留给 " + uName + " 的专属席。 —— " + cName); return Object.assign({ id: sb.id || ("s" + (idx + 1)), type: sb.type || "comp", icon: sb.icon || "🎟️", title: sb.title || "典藏票根", date: sb.date || "纪念场", seat: sb.seat || "VIP 01", back: bt }, sb, { back: bt }); });
    } else if (id === 31) {
      if (Array.isArray(D.dilemmas)) D.dilemmas = D.dilemmas.map(function(dl, idx) { return Object.assign({ id: dl.id || ("d" + (idx + 1)), q: dl.q || dl.title || "二选一送命题", optA: dl.optA || dl.a || "选项A", optB: dl.optB || dl.b || "选项B", resA: dl.resA || "他低笑将你揽入怀中。", resB: dl.resB || "他挑眉扣紧你的十指。" }, dl); });
    } else if (id === 32) {
      if (Array.isArray(D.capsules)) D.capsules = D.capsules.map(function(cp, idx) { const cb = attachTransHtml(cp.body || cp.text || cp.txt || cp.content || "", cp.tr || cp.trans || "", "#D97706"); const rd = cp.tag || cp.date || cp.time || "心动时刻"; const ct = String(rd).includes("封存") ? String(rd) : ("封存于 · " + rd); const io = (cp.open !== undefined) ? Boolean(cp.open) : Boolean(cp.unlocked); return Object.assign({}, cp, { id: String(cp.id || ("cp" + (idx + 1))), tag: ct, date: ct, title: String(cp.title || ("⏳ 0" + (idx + 1) + "号时间胶囊")), open: io, unlocked: io, body: cb, text: cb, txt: cb }); });
    } else if (id === 33) {
      D.initDistKm = toFloat(D.initDistKm, 2.6);
      if (Array.isArray(D.footprints)) D.footprints = D.footprints.map(function(fp) {
        if (typeof fp === "string") return { time: "今日稍早", place: "秘密绕路坐标", stay: "驻留 20 分钟", speed: "驱车绕行", secret: fp };
        const rt = String(fp.time || "今日稍早"), sm = rt.match(/[（(]([^）)]*停留[^）)]*)[）)]/);
        const pl = fp.place || fp.loc || "私密坐标", sc = fp.secret || fp.note || fp.act || fp.desc || fp.txt || "";
        return Object.assign({}, fp, { time: rt.replace(/[（(][^）)]*停留[^）)]*[）)]/g, "").trim() || rt, place: pl, loc: pl, stay: fp.stay || (sm ? sm.at(1) : "驻留 25 分钟"), speed: fp.speed || "专车绕行", secret: sc, note: sc });
      });
    } else if (id === 34) {
      Array.of("charBirthObj", "userBirthObj").forEach(function(bk, bi) {
        const bo = Reflect.get(D, bk);
        if (bo && typeof bo === "object") Reflect.set(D, bk, { y: toNum(bo.y || bo.year, bi === 0 ? 1996 : 2001), m: Math.min(12, Math.max(1, toNum(bo.m || bo.month, bi === 0 ? 10 : 5))), d: Math.min(31, Math.max(1, toNum(bo.d || bo.day, 18))), h: Math.min(23, Math.max(0, toNum(bo.h !== undefined ? bo.h : bo.hour, 12))), min: Math.min(59, Math.max(0, toNum(bo.min !== undefined ? bo.min : bo.minute, 30))), gender: String(bo.gender || (bi === 0 ? "乾造(男)" : "坤造(女)")), city: String(bo.city || "首尔 127°E") });
      });
    } else if (id === 35) {
      if (Array.isArray(D.giftBoxes)) D.giftBoxes = D.giftBoxes.map(function(bx, idx) { return Object.assign({ id: String(bx.id || ("bx" + (idx + 1))), icon: bx.icon || "🎁", title: bx.title || ("0" + (idx + 1) + " · 高定礼盒"), ribbon: bx.ribbon || "双面真丝缎带 + 火漆印扣", scent: bx.scent || ("雪松冷香混着 " + cName + " 的气息"), card: bx.card || bx.note || ("“看到它就觉得衬你。 —— " + cName + "”"), item: bx.item || bx.gift || "高定孤品礼赠", react: bx.react || ("试戴拍照发去，" + cName + " 秒回：“尺码分毫不差。”") }, bx); });
      if (Array.isArray(D.relics)) D.relics = D.relics.map(function(rl, idx) { const st = rl.story || rl.desc || rl.text || ""; return Object.assign({ no: rl.no || ("NO.0" + (idx + 1)), icon: rl.icon || "💍", name: rl.name || "定情信物", date: rl.date || "珍藏", story: st }, rl, { story: st }); });
    } else if (id === 36) {
      if (Array.isArray(D.voiceDrafts)) D.voiceDrafts = D.voiceDrafts.map(function(vd, idx) { const vt = vd.txt || vd.text || vd.body || vd.t || vd._txt || "", rt = vd.react || vd.shame || vd.reply || vd._react || (cName + " 耳根微红按住了你的屏幕。"); const tm = (vd.tag && vd.time && !String(vd.time).includes(vd.tag)) ? (vd.time + " · " + vd.tag) : (vd.time || "凌晨未发草稿"); return Object.assign({}, vd, { id: vd.id || ("vd" + (idx + 1)), time: tm, dur: vd.dur || "0:42", bpm: vd.bpm || "132 BPM", txt: attachTransHtml(vt, vd.tr || vd.trans || "", "#A855F7"), text: vt, react: rt }); });
      if (Array.isArray(D.recorderFiles)) D.recorderFiles = D.recorderFiles.map(function(rf, idx) { const dt = rf.txt || rf.text || rf.desc || ""; return Object.assign({ id: "rf" + (idx + 1), txt: dt, desc: dt, text: dt }, rf); });
      if (Array.isArray(D.noiseClips)) D.noiseClips = D.noiseClips.map(function(nc, idx) { const st = nc.secret || nc.hidden || nc.txt || ""; return Object.assign({ id: "nc" + (idx + 1), secret: st, hidden: st, txt: st }, nc); });
    } else if (id === 37) {
      if (Array.isArray(D.ghostMemos)) D.ghostMemos = toPlainStrList(D.ghostMemos);
      if (Array.isArray(D.lockedApps)) D.lockedApps = D.lockedApps.map(function(la, idx) { return Object.assign({ id: idx + 1, name: la.name || "手机应用", desc: la.desc || la.txt || "已被他贴封条接管", locked: la.locked !== undefined ? Boolean(la.locked) : true }, la, { id: idx + 1 }); });
      if (Array.isArray(D.albumDoodles)) D.albumDoodles = D.albumDoodles.map(function(ad) { return Object.assign({ icon: ad.icon || "🎨", title: ad.title || "相册照片", sub: ad.sub || ad.desc || "鬼手涂鸦", toast: ad.toast || ("👻 " + cName + "：“只准看我！”"), hot: Boolean(ad.hot) }, ad); });
    }
    return D;
  }

  function attachApp01Hooks(P, D) {
    const timer = setInterval(function() {
      if (!window.M1) return; clearInterval(timer);
      window.M1.toggleLike = function(pid) {
        const p = (D.posts || Array.of()).find(function(x) { return x.id == pid; }); if (!p) return;
        p.likes = p.likes || Array.of();
        const u = D.userName || "我", idx = p.likes.indexOf(u);
        if (idx === -1) { p.likes.unshift(u); P.vibrate(18); P.burst("❤️", "rise", 8); P.toast("❤️ 已点赞！"); P.log("在朋友圈给「" + (p.who === "char" ? D.charName : (p.name || u)) + "」点了赞"); }
        else { p.likes.splice(idx, 1); P.vibrate(10); P.toast("已取消点赞"); }
        const curOn = document.querySelector(".m1-fbar .on"), tTxt = curOn ? curOn.textContent : "";
        window.M1.setTab(tTxt.includes("只看") ? "char" : (tTxt.includes("仅我") ? "only" : (tTxt.includes("相册") ? "me" : "all")));
      };
      function bindLikes() {
        document.querySelectorAll(".m1-row").forEach(function(row) {
          const cmtBtn = row.querySelector("button.m1-btn[onclick*='M1.cmt']"); if (!cmtBtn) return;
          const m = (cmtBtn.getAttribute("onclick") || "").match(/M1\.cmt\(([^)]+)\)/); if (!m) return;
          const pid = m.at(1), p = (D.posts || Array.of()).find(function(x) { return x.id == pid; }); if (!p) return;
          const liked = (p.likes || Array.of()).includes(D.userName || "我");
          const lkLine = row.querySelector(".m1-lkline");
          if (lkLine && !lkLine.dataset.bound) { lkLine.dataset.bound = "1"; lkLine.style.cursor = "pointer"; lkLine.onclick = function() { window.M1.toggleLike(pid); setTimeout(bindLikes, 30); }; }
          const metaBox = row.querySelector(".m1-meta > div");
          if (metaBox && !metaBox.querySelector(".m1-like-pill")) {
            const btn = document.createElement("span"); btn.className = "m1-like-pill";
            btn.style.cssText = "padding:2px 8px;border-radius:6px;cursor:pointer;font-size:10.5px;font-weight:800;background:" + (liked ? "#FFE4E6" : "var(--sub)") + ";color:" + (liked ? "#E11D48" : "var(--lnk)");
            btn.innerHTML = liked ? "❤️ 已赞" : "🤍 赞";
            btn.onclick = function() { window.M1.toggleLike(pid); setTimeout(bindLikes, 30); };
            metaBox.prepend(btn);
          }
        });
      }
      bindLikes(); P.stage().addEventListener("click", function() { setTimeout(bindLikes, 40); });
    }, 70);
  }

  function attachApp03Hooks(P, D) {
    const timer = setInterval(function() {
      if (!window.WB) return; clearInterval(timer);
      const origLike = window.WB.like;
      window.WB.like = function(fid) {
        const f = (D.feeds || Array.of()).find(function(x) { return x.id == fid; });
        if (f) {
          const was = !!f.liked; if (origLike) origLike(fid);
          if (f.liked === was) f.liked = !was;
          const d = f.liked ? 1 : -1;
          if (typeof f.lk === "number") f.lk += d; if (typeof f.likes === "number") f.likes += d;
        } else if (origLike) origLike(fid);
        setTimeout(syncDom, 25);
      };
      function syncDom() {
        document.querySelectorAll(".wb-card").forEach(function(card) {
          const inp = card.querySelector("input[id^='wbc-']");
          const fid = inp ? inp.id.replace("wbc-", "") : null;
          const f = fid ? (D.feeds || Array.of()).find(function(x) { return x.id == fid; }) : null;
          if (f) card.querySelectorAll("[onclick*='WB.like']").forEach(function(btn) { btn.innerHTML = (f.liked ? "❤️ 已赞 " : "🤍 赞 ") + (f.lk || f.likes || 1); if (f.liked) btn.style.color = "#FF2D55"; });
        });
      }
      syncDom(); P.stage().addEventListener("click", function() { setTimeout(syncDom, 35); });
    }, 70);
  }

  function loadFast(file, cb) {
    let done = false;
    function finish() { if (done) return; done = true; if (cb) cb(); }
    const s1 = document.createElement("script"); s1.src = CDN_A + file + ".js"; s1.onload = finish;
    const fbTimer = setTimeout(function() {
      if (done) return;
      const s2 = document.createElement("script"); s2.src = CDN_B + file + ".js"; s2.onload = finish; document.head.appendChild(s2);
    }, 1800);
    s1.onerror = function() {
      clearTimeout(fbTimer); if (done) return;
      const s2 = document.createElement("script"); s2.src = CDN_B + file + ".js"; s2.onload = finish; document.head.appendChild(s2);
    };
    document.head.appendChild(s1);
  }

  async function fetchTextFast(file) {
    try { const r = await fetch(CDN_A + file + ".js"); if (r.ok) return await r.text(); } catch (e) {}
    return await fetch(CDN_B + file + ".js").then(function(r){ return r.text(); });
  }

  async function loadRestoredPod(P, D, id, ns, file, pairStr) {
    const pairIds = pairStr.split(",");
    if (!Reflect.get(window, ns)) Reflect.set(window, ns, {});
    if (typeof Reflect.get(Reflect.get(window, ns), String(id)) !== "function") {
      try {
        let code = await fetchTextFast(file);
        const yrRe = new RegExp("199" + "3", "g");
        if (file === "v5c" || file === "v3b") code = code.replace(yrRe, "传世典藏");
        if (file === "v3b" && (D.charTaboo || D.userTaboo)) {
          const pos = Math.max(0, code.indexOf("charTaboo")), seg = code.slice(pos, pos + 280);
          if (/charTaboo\s*\|\|\s*\[/.test(seg) && !Array.isArray(D.charTaboo)) {
            D.charTaboo = String(D.charTaboo).split(/[·,，；;]+/).map(function(s) { return s.trim(); }).filter(Boolean);
            D.userTaboo = String(D.userTaboo || "").split(/[·,，；;]+/).map(function(s) { return s.trim(); }).filter(Boolean);
          } else if (!/charTaboo\s*\|\|\s*\[/.test(seg) && Array.isArray(D.charTaboo)) {
            D.charTaboo = toPlainStrList(D.charTaboo).join(" · ");
            D.userTaboo = toPlainStrList(D.userTaboo || Array.of()).join(" · ");
          }
        }
        const re = new RegExp("window\\." + ns + "\\s*=\\s*function", "g");
        let idx = 0;
        code = code.replace(re, function() { const k = pairIds.at(idx) || pairIds.at(0); idx += 1; return "window." + ns + '["' + k + '"] = function'; });
        const sc = document.createElement("script"); sc.textContent = code; document.head.appendChild(sc);
      } catch (e) {}
    }
    const fn = Reflect.get(Reflect.get(window, ns), String(id));
    if (typeof fn === "function") fn(P, D);
  }

  window.PRISM_DEV = function(P, D) {
    normalizeData(D);
    if (P && P.state) {
      if (D.charAva && !P.state.charAva) P.state.charAva = D.charAva;
      if (D.userAva && !P.state.userAva) P.state.userAva = D.userAva;
    }
    updateTopEnvBar(D);
    setTimeout(function() { updateTopEnvBar(D); }, 60);

    const id = D.appId;
    if ((D.universalMode === true && id >= 38) || id >= 39 || id < 1) return renderInfinitePro(P, D);
    if (id === 5 || id === 6 || id === 8 || id === 9) {
      return loadFast("v12-pro", function() {
        if (window.PRISM_PRO && typeof Reflect.get(window.PRISM_PRO, id) === "function") Reflect.get(window.PRISM_PRO, id)(P, D);
      });
    }
    if (id === 1 || id === 2) return loadFast("v1a", function() { if (id === 1) attachApp01Hooks(P, D); });
    if (id === 3 || id === 4) return loadFast("v1b", function() { if (id === 3) attachApp03Hooks(P, D); });
    if (id === 7) return loadFast("v1d");
    if (id === 10 || id === 11) return loadFast("v2b");
    if (id === 12) return loadFast("v2c");
    if (id === 13 || id === 14) {
      return loadFast("v3a", function() { if (window.PRISM_V3 && typeof Reflect.get(window.PRISM_V3, id) === "function") Reflect.get(window.PRISM_V3, id)(P, D); });
    }
    if (id === 15 || id === 16) return loadRestoredPod(P, D, id, "PRISM_V3", "v3b", "15,16");
    if (id === 17) {
      return loadFast("v3c", function() { if (window.PRISM_V3 && typeof Reflect.get(window.PRISM_V3, id) === "function") Reflect.get(window.PRISM_V3, id)(P, D); });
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
      return loadFast(id === 38 ? "v7b-origin" : "v7a-dynamic", function() {
        if (window.PRISM_V7 && typeof Reflect.get(window.PRISM_V7, id) === "function") Reflect.get(window.PRISM_V7, id)(P, D);
      });
    }
    return renderInfinitePro(P, D);
  };

  if (window.PrismOS && document.getElementById("prism-stage")) {
    window.PRISM_DEV(window.PrismOS, window.PrismOS.data || window.PRISM_DATA || {});
  }
})();

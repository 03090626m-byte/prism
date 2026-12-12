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

  function safeQuote(str) {
    return String(str || "").replace(/['"`]/g, "’");
  }

  function toPlainStrList(arr) {
    if (!Array.isArray(arr)) return Array.of();
    return arr.map(function(it) {
      if (typeof it === "string") return it;
      if (it && typeof it === "object") {
        const main = String(it.t || it.txt || it.text || it.line || it.title || it.name || it.city || it.content || it.body || "");
        const tr = String(it.tr || it.trans || it.cn || it.zh || "").trim();
        return (tr && !main.includes(tr)) ? (main + "\n[译] " + tr) : main;
      }
      return "";
    }).filter(Boolean);
  }

  function normPollObj(p) {
    if (!p || typeof p !== "object") return undefined;
    const rawOpts = Array.isArray(p.opts || p.options || p.items) ? (p.opts || p.options || p.items) : Array.of();
    if (!rawOpts.length) return undefined;
    return {
      q: String(p.q || p.question || p.title || "实时互动投票"),
      opts: rawOpts.map(function(o, idx) {
        if (typeof o === "string") return { t: o, n: 360 + idx * 180 };
        return {
          t: String(o.t || o.txt || o.text || o.label || o.name || ("选项 " + (idx + 1))),
          n: toNum(o.n !== undefined ? o.n : (o.num || o.count || o.votes), 360 + idx * 180)
        };
      })
    };
  }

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

  function attachTransHtml(rawTxt, transTxt, accentColor) {
    const main = String(rawTxt || "");
    let tr = String(transTxt || "").trim();
    if (!tr) {
      const splitMatch = main.match(/^([\s\S]+?)\n+\s*(?:🌐\s*)?(?:\[译\]|【译】|译文[:：]|译[:：])\s*([\s\S]+)$/);
      if (splitMatch) {
        return splitMatch.at(1).trim() +
          `<div style="margin-top:4px;padding:4px 8px;border-radius:6px;background:rgba(29,155,240,.09);border-left:2.5px solid ${accentColor || '#1D9BF0'};font-size:11px;line-height:1.45;opacity:.92">🌐 译：${splitMatch.at(2).trim()}</div>`;
      }
      return main;
    }
    if (main.includes(tr)) return main;
    tr = tr.replace(/^(?:🌐\s*)?(?:\[译\]|【译】|【Grok AI 译文】|译文[:：]|译[:：])\s*/, "");
    return main +
      `<div style="margin-top:4px;padding:4px 8px;border-radius:6px;background:rgba(29,155,240,.09);border-left:2.5px solid ${accentColor || '#1D9BF0'};font-size:11px;line-height:1.45;opacity:.92">🌐 译：${tr}</div>`;
  }

  function pickArray(D, keys, allowDeepSniff) {
    for (let i = 0; i < keys.length; i++) {
      const val = Reflect.get(D, keys.at(i));
      if (Array.isArray(val) && val.length > 0) return val;
    }
    if (allowDeepSniff) {
      const skip = /^(QuickCapsules|chips|tabs|hotWords|likes|charTaboo|userTaboo|footprints|trends|markets|env)$/;
      const allK = Object.keys(D);
      for (let j = 0; j < allK.length; j++) {
        const key = allK.at(j);
        if (skip.test(key)) continue;
        const v = Reflect.get(D, key);
        if (Array.isArray(v) && v.length > 0 && (typeof v.at(0) === "object" || typeof v.at(0) === "string")) {
          return v;
        }
        if (v && typeof v === "object" && !Array.isArray(v)) {
          const subKeys = Object.keys(v);
          for (let s = 0; s < subKeys.length; s++) {
            const sv = Reflect.get(v, subKeys.at(s));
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
      if (typeof it === "string") {
        return { name: "交互项目 #" + (idx + 1), tag: "✦ 焦点", desc: it, secret: "", unmasked: false, act: "✨ 触发互动", done: false, emoji: "✨", log: it, likes: 128, liked: false };
      }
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

    let rawItems = pickArray(D, Array.of("items", "list", "cards", "entries"), true);
    if (!rawItems.length) {
      rawItems = Array.of(
        { name: cName + "为你预留的首席特权", tag: "👑 核心焦点", desc: "现场所有细节均已按 " + uName + " 的喜好提前布置妥当。", secret: "背后批注：只想看她今晚开心的样子。", act: "✨ 立即开启专属体验", emoji: "✨" },
        { name: "双人私享纪念档案", tag: "💎 独家典藏", desc: "记录此刻与 " + cName + " 共同解锁的心动瞬间。", secret: "已被他暗中锁入私人最高优先级备忘。", act: "💞 收入双人纪念册", emoji: "💞" }
      );
    }
    let tabList = Array.of();
    if (Array.isArray(D.tabs) && D.tabs.length > 0) {
      if (typeof D.tabs.at(0) === "string") {
        tabList = D.tabs.map(function(tStr, ti) {
          const matched = rawItems.filter(function(x) { return x && x.tab === tStr; });
          const src = matched.length ? matched : (ti === 0 ? rawItems : Array.of());
          return { title: tStr, items: src.map(buildItem) };
        });
      } else {
        tabList = D.tabs.map(function(tb) {
          return { title: tb.title || tb.name || "核心视界", items: (tb.items || Array.of()).map(buildItem) };
        });
      }
    } else {
      tabList = Array.of({ title: "✦ 核心视界", items: rawItems.map(buildItem) });
    }

    const st = { dark: true, curT: 0, noteDraft: "", logs: Array.of() };
    const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}
.inf-wrap{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:12px 12px 92px;box-sizing:border-box;transition:all .25s}
.inf-dark{background:#0D0C14;color:#F4F2F8}.inf-light{background:#F5F4FA;color:#1B1824}
.inf-hero{border-radius:18px;padding:15px;margin-bottom:11px;background:linear-gradient(135deg,#241B3B,#13101E);color:#FFF;border:1px solid rgba(185,147,255,.32);box-shadow:0 8px 24px rgba(0,0,0,.35)}
.inf-tabs{display:flex;gap:7px;overflow-x:auto;padding-bottom:4px;margin-bottom:11px}
.inf-tbtn{padding:8px 13px;border-radius:11px;border:1px solid rgba(185,147,255,.28);font-size:11.5px;font-weight:800;white-space:nowrap;cursor:pointer}
.inf-dark .inf-tbtn{background:#1A1726;color:#CFC8E2}.inf-light .inf-tbtn{background:#FFF;color:#4B4460}
.inf-tbtn.on{background:${accent}!important;color:#FFF!important;border-color:transparent!important;box-shadow:0 4px 12px rgba(139,92,246,.35)}
.inf-card{border-radius:15px;padding:13px;margin-bottom:10px}
.inf-dark .inf-card{background:#171522;border:1px solid rgba(255,255,255,.09)}.inf-light .inf-card{background:#FFF;border:1px solid rgba(27,24,36,.09);box-shadow:0 2px 8px rgba(0,0,0,.03)}
.inf-sec{margin-top:8px;padding:8px 10px;border-radius:9px;background:rgba(243,208,120,.1);border:1px dashed rgba(243,208,120,.45);font-size:11.5px;color:#F3D078;cursor:pointer;line-height:1.55}
.inf-sec.blur span{filter:blur(5px);user-select:none;transition:.25s}
.inf-abtn{margin-top:9px;width:100%;padding:9px;border-radius:10px;border:none;font-size:11.5px;font-weight:900;cursor:pointer;transition:.2s}
.inf-inp{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid rgba(185,147,255,.35);font-size:12px;outline:none;background:#FFF;color:#111}
.inf-dark .inf-inp{background:#0D0C14;color:#F4F2F8}`;

    window.PRISM_INF = {
      toggleSkin() { st.dark = !st.dark; draw(); },
      setTab(idx) { st.curT = idx; P.vibrate(12); draw(); },
      unmask(ti, ii) {
        const tb = tabList.at(ti), it = tb && tb.items.at(ii);
        if (!it) return;
        it.unmasked = !it.unmasked;
        P.vibrate(20); P.playTone(740, "sine", 0.06, 0.04);
        if (it.unmasked) { P.burst("🔓", "rise", 8); P.toast("🔓 已破译隐藏批注！"); P.log("在【" + title + "】刮开「" + it.name + "」的隐藏内幕：" + it.secret); }
        draw();
      },
      doAct(ti, ii) {
        const tb = tabList.at(ti), it = tb && tb.items.at(ii);
        if (!it) return;
        it.done = !it.done; P.vibrate(28); P.playTrack("clink");
        if (it.done) { P.burst(it.emoji || "✨", "rise", 12); P.toast("✅ 已触发：" + it.act); P.log(it.log); }
        else { P.toast("已重置操作状态"); }
        draw();
      },
      toggleLike(ti, ii) {
        const tb = tabList.at(ti), it = tb && tb.items.at(ii);
        if (!it) return;
        it.liked = !it.liked; it.likes += it.liked ? 1 : -1; P.vibrate(15);
        if (it.liked) { P.burst("❤️", "rise", 6); P.toast("❤️ 标记心仪 +1！"); P.log("在【" + title + "】给「" + it.name + "」点了红心关注", true); }
        draw();
      },
      silentInp(v) { st.noteDraft = v; },
      sendNote() {
        const v = (st.noteDraft || "").trim();
        if (!v) { P.toast("请先输入互动指令或留言"); return; }
        st.logs.unshift({ user: uName, txt: v, reply: cName + " 实时响应：收到你的指令了，“" + v + "”——这就按你说的办。" });
        st.noteDraft = ""; P.vibrate(25); P.playTrack("synth"); P.burst("💌", "rise", 10);
        P.toast("✨ 已同步操作并收到 " + cName + " 的即时响应！");
        P.log("在【" + title + "】发起即时互动：“" + v + "”"); draw();
      }
    };

    function draw() {
      P.stage().style.background = st.dark ? "#0D0C14" : "#F5F4FA";
      const curTabObj = tabList.at(st.curT) || tabList.at(0);
      const itemsHtml = (curTabObj.items || Array.of()).map(function(it, ii) {
        return `<div class="inf-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><b style="font-size:13.5px;line-height:1.4">${it.name}</b><span style="font-size:10px;padding:2px 8px;border-radius:6px;background:rgba(139,92,246,.16);color:#C4B5FD;font-weight:800;white-space:nowrap">${it.tag}</span></div>
          <div style="font-size:12px;opacity:.85;margin-top:6px;line-height:1.6">${it.desc}</div>
          ${it.secret ? `<div class="inf-sec ${it.unmasked ? '' : 'blur'}" onclick="PRISM_INF.unmask(${st.curT},${ii})">🔒 隐藏细节：<span>${it.secret}</span> ${it.unmasked ? '' : '<b style="margin-left:6px;text-decoration:underline">[点击破译]</b>'}</div>` : ""}
          <div style="display:flex;gap:7px;margin-top:9px;align-items:center">
            <button class="inf-abtn" style="margin-top:0;flex:1;background:${it.done ? '#10B981' : accent};color:#FFF" onclick="PRISM_INF.doAct(${st.curT},${ii})">${it.done ? ("✅ 已执行 · " + it.act) : it.act}</button>
            <button onclick="PRISM_INF.toggleLike(${st.curT},${ii})" style="padding:8px 11px;border-radius:10px;border:1px solid ${it.liked ? '#F43F5E' : 'rgba(148,163,184,.3)'};background:${it.liked ? 'rgba(244,63,94,.14)' : 'transparent'};color:${it.liked ? '#F43F5E' : 'inherit'};font-size:11px;font-weight:900;cursor:pointer;white-space:nowrap">${it.liked ? "❤️ " : "🤍 "}${it.likes}</button>
          </div>
        </div>`;
      }).join("");

      P.stage().innerHTML = `<style>${css}</style>
        <div class="inf-wrap ${st.dark ? 'inf-dark' : 'inf-light'}">
          <div class="inf-hero">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div style="font-size:15.5px;font-weight:900;color:#F3D078">${title}</div><button onclick="PRISM_INF.toggleSkin()" style="padding:3px 9px;border-radius:99px;border:1px solid #F3D078;background:transparent;color:#F3D078;font-size:10px;cursor:pointer">${st.dark ? "☀️浅昼" : "🌙暗夜"}</button></div>
            <div style="font-size:11.5px;color:#CFC8E2;margin-top:5px">${subtitle}</div>
          </div>
          <div class="inf-tabs">${tabList.map(function(tb, ti) { return `<button class="inf-tbtn ${ti === st.curT ? 'on' : ''}" onclick="PRISM_INF.setTab(${ti})">${tb.title} (${tb.items.length})</button>`; }).join("")}</div>
          ${itemsHtml}
          <div class="inf-card">
            <b style="font-size:12px;display:block;margin-bottom:7px">✍️ 现场交互指令栏（输入任意动作或批注，${cName}实时响应）：</b>
            <div style="display:flex;gap:6px"><input type="text" class="inf-inp" value="${st.noteDraft}" oninput="PRISM_INF.silentInp(this.value)" placeholder="输入你在此场景下的操作或悄悄话..."><button onclick="PRISM_INF.sendNote()" style="padding:8px 13px;border-radius:9px;border:none;background:${accent};color:#FFF;font-weight:900;font-size:11.5px;cursor:pointer;white-space:nowrap">执行</button></div>
            ${st.logs.map(function(lg) { return `<div style="margin-top:8px;padding:8px 10px;border-radius:9px;background:rgba(139,92,246,.1);font-size:11.5px;line-height:1.55"><div><b>🦢 ${lg.user}：</b>${lg.txt}</div><div style="color:#F43F5E;margin-top:3px"><b>🖤 ${lg.reply}</b></div></div>`; }).join("")}
          </div>
        </div>`;
    }
    window.__PRISM_RERENDER = draw;
    draw();
  }

  function toShopTupleList(arr, prefix, defCat, defIcon) {
    if (!Array.isArray(arr)) return Array.of();
    return arr.map(function(it, idx) {
      if (Array.isArray(it) && it.length >= 5) return it;
      if (it && typeof it === "object") {
        return Array.of(
          String(it.id || (prefix + (idx + 1))), String(it.cat || defCat), String(it.name || it.title || "高定甄选单品"),
          String(it.desc || it.sub || "专属定制"), toNum(it.price, 520), String(it.tag || it.badge || "专属定制"),
          String(it.icon || it.emoji || defIcon), String(it.sales || "999+好评")
        );
      }
      return null;
    }).filter(Boolean);
  }

  function toAuctionTupleList(arr) {
    if (!Array.isArray(arr)) return Array.of();
    const validHalls = "h1,jewel,watch,inst,estate,ancient".split(",");
    return arr.map(function(it, idx) {
      if (Array.isArray(it) && it.length >= 9) return it;
      if (!it || typeof it !== "object") return null;
      const rawCat = String(it.hall || it.cat || "h1").toLowerCase();
      const hallId = validHalls.includes(rawCat) ? rawCat : "h1";
      let baseNum = toFloat(it.base || it.price || it.cur || it.est, 1800000);
      if (baseNum > 0 && baseNum < 50000) baseNum = Math.round(baseNum * 10000);
      const stepNum = toNum(it.step, Math.max(50000, Math.round(baseNum * 0.08)));
      return Array.of(
        String(it.id || ("CL" + (idx + 1))), hallId,
        String(it.name || it.title || it.tit || "夜场特拍孤品"),
        String(it.desc || it.body || it.text || it.sub || "顶层01号神秘包厢已提前下达无限额保底竞拍指令"),
        baseNum, stepNum, String(it.icon || it.emoji || "💎"),
        String(it.holder || it.initHolder || it.buyer || "VIP 01号神秘包厢"),
        String(it.tag || it.code || it.badge || ("夜场特拍 LOT 0" + (idx + 1)))
      );
    }).filter(Boolean);
  }

  function toEstateTupleList(arr) {
    if (!Array.isArray(arr)) return Array.of();
    return arr.map(function(it, idx) {
      if (Array.isArray(it) && it.length >= 5) return it;
      if (!it || typeof it !== "object") return null;
      const rentVal = toNum(it.rentNum || it.income || it.rent || it.val, 160000 + idx * 40000);
      const normRent = rentVal < 1000 ? rentVal * 1000 : rentVal;
      return Array.of(
        String(it.id || ("e" + (idx + 1))),
        String(it.name || it.title || "全球核心传世不动产"),
        String(it.desc || it.sub || it.loc || "全款确权核心物业，随时收租划转"),
        normRent, String(it.icon || it.emoji || "🏰"), Boolean(it.owned || it.confirmed)
      );
    }).filter(Boolean);
  }

  function toSecretTupleList(arr, cName, uName) {
    if (!Array.isArray(arr)) return Array.of();
    return arr.map(function(it, idx) {
      if (Array.isArray(it) && it.length >= 4) return it;
      if (!it || typeof it !== "object") return null;
      return Array.of(
        String(it.id || ("s" + (idx + 1))),
        String(it.title || it.name || ("📜 绝密附卷 0" + (idx + 1) + " ·《不可撤销忠诚契约》")),
        String(it.surface || it.sub || "表面：瑞士公证处加密备忘录（按指纹180°翻转破译底卷）"),
        String(it.body || it.desc || it.text || it.content || (cName + " 自愿将名下全部资产第一顺位受益人永久锁定为 " + uName + "。"))
      );
    }).filter(Boolean);
  }

  function normalizeWechatMsg(m, idx, cName, uName) {
    if (typeof m === "string") return { id: idx + 1, who: "char", t: m, text: m };
    if (!m || typeof m !== "object") return { id: idx + 1, who: "char", t: "…", text: "…" };

    const txt = String(m.t || m.txt || m.text || m.msg || m.content || m.body || m.say || m.message || m.line || m.words || m.desc || m.sys || "");
    const tr = m.tr || m.trans || m.cn || m.zh || "";
    const fullTxt = tr ? attachTransHtml(txt, tr, "#07C160") : txt;
    const rawType = String(m.type || m.msgType || m.kind || "").toLowerCase();
    const rawWho = String(m.who || m.from || m.sender || m.speaker || m.role || m.author || m.user || m.u || m.name || "").trim();

    if (rawType === "sys" || rawType === "system" || rawType === "tip" || /^(sys|system|系统|提示)$/i.test(rawWho) || m.sys) {
      return { id: idx + 1, type: "sys", t: txt || "系统提示" };
    }

    const isMe = m.isMe === true || /^(me|user|self|my|player|我|女主)$/i.test(rawWho) || (Boolean(uName) && rawWho === uName);
    const copy = { id: idx + 1, who: isMe ? "me" : "char", stk: m.stk || "" };

    if (m.quote || m.reply || m.replyTo) {
      const q = m.quote || m.reply || m.replyTo;
      copy.quote = (typeof q === "object") ? ((q.u || q.name || cName) + "：" + (q.t || q.txt || q.text || q.content || "")) : String(q);
    }
    if (m.voice || m.audio || rawType === "voice" || rawType === "audio") {
      const vObj = (typeof (m.voice || m.audio) === "object") ? (m.voice || m.audio) : null;
      const vStr = (typeof (m.voice || m.audio) === "string") ? String(m.voice || m.audio) : "";
      const isShortDur = vStr.length > 0 && vStr.length <= 10 && /\d/.test(vStr);
      copy.voice = {
        dur: (vObj && (vObj.dur || vObj.duration || vObj.len || vObj.time)) || (isShortDur ? vStr : (m.dur || m.duration || "0:08")),
        stt: (vObj && (vObj.stt || vObj.text || vObj.txt || vObj.content || vObj.trans)) || (!isShortDur && vStr ? vStr : "") || m.stt || txt || "【语音转文字】低沉温柔的贴耳语音"
      };
      return copy;
    }
    if (m.pwdRed || rawType === "pwdred" || rawType === "red" || rawType === "redpacket" || m.red || m.redPacket) {
      const rSrc = m.pwdRed || m.red || m.redPacket;
      const rObj = (typeof rSrc === "object") ? rSrc : {};
      copy.pwdRed = {
        pwd: String(rObj.pwd || rObj.password || rObj.cmd || rObj.title || rObj.note || (typeof rSrc === "string" ? rSrc : "") || txt || ("想" + cName + "了")),
        amt: String(rObj.amt || rObj.amount || rObj.total || rObj.money || m.amt || m.amount || "8,888").replace(/^¥\s*/, ""),
        opened: Boolean(rObj.opened || rObj.claimed)
      };
      return copy;
    }
    if (m.pay || m.transfer || rawType === "pay" || rawType === "transfer") {
      const pSrc = m.pay || m.transfer;
      const pObj = (typeof pSrc === "object") ? pSrc : {};
      const rawAmt = pObj.amt || pObj.amount || pObj.money || pObj.price || (typeof pSrc !== "object" ? pSrc : "") || m.amt || m.amount || "52,000.00";
      copy.pay = {
        amt: String(rawAmt).replace(/^¥\s*/, ""),
        note: String(pObj.note || pObj.memo || pObj.desc || pObj.title || pObj.txt || txt || "专属零花钱转账"),
        claimed: Boolean(pObj.claimed || pObj.status === 1)
      };
      return copy;
    }
    if (m.card || rawType === "card") {
      const cObj = (typeof m.card === "object") ? m.card : {};
      copy.card = { title: String(cObj.title || cObj.name || (typeof m.card === "string" ? m.card : "") || txt || "黑金无限亲密付副卡"), limit: String(cObj.limit || cObj.amt || "无限额度"), bound: Boolean(cObj.bound) };
      return copy;
    }
    if (m.live || m.photo || m.image || rawType === "live" || rawType === "image" || rawType === "photo") {
      const lSrc = m.live || m.photo || m.image;
      const lObj = (typeof lSrc === "object") ? lSrc : null;
      const cov = (lObj ? (lObj.cover || lObj.scene || lObj.front || lObj.static || lObj.title || lObj.desc || lObj.txt) : String(lSrc || "")) || txt || "📸 [实况照片静态帧]";
      const mot = (lObj ? (lObj.motion || lObj.act || lObj.dynamic || lObj.dyn || lObj.play || lObj.detail || lObj.secret || lObj.desc || cov) : (txt && txt !== cov ? txt : cov));
      copy.live = { cover: cov, motion: mot, scene: cov };
      return copy;
    }
    if (m.ink || m.secret || rawType === "ink" || rawType === "secret") {
      const iSrc = m.ink || m.secret;
      copy.ink = (typeof iSrc === "string" ? iSrc : txt) || "藏在隐形墨水里的真心话";
      return copy;
    }
    if (m.loc || m.location || rawType === "loc" || rawType === "location") {
      copy.loc = true;
      return copy;
    }
    copy.t = fullTxt || "…";
    copy.text = copy.t;
    return copy;
  }

  function normalizeData(D) {
    if (!D || D.__prismMaxDone) return D;
    D.__prismMaxDone = true;
    const id = +(D.appId || 1);
    const cName = D.charName || "他", uName = D.userName || "我";
    const cCityBase = stripClock(D.charCity) || "私人空间";
    D.charName = cName; D.userName = uName;
    D.charAva = D.charAva || D.charAvatar || "";
    D.userAva = D.userAva || D.userAvatar || "";
    D.chips = D.chips || D.QuickCapsules || Array.of();
    D.charTime = D.charTime || extractClock(D.charCity, "22:30");
    D.userTime = D.userTime || extractClock(D.userCity, D.charTime);

    /* ==================== 01 朋友圈 (含空数组满配兜底) ==================== */
    if (id === 1) {
      const rawFp = D.footprints || D.visitors || Array.of(
        { time: "刚刚 (停留12分钟)", act: "反复点开你的最新照片放大查看了 9 次，顺手设为了置顶特别关心" },
        { time: "25分钟前", act: "翻看你过往动态，逐一排查评论区里出现的陌生互动名单" },
        { time: "今日稍早", act: "截图了你随口提过想吃的东西，私信叮嘱提前备好温着" },
        { time: "昨晚深夜", act: "趁你睡熟悄悄访问你的相册，给去年的旧照补了一颗红心" }
      );
      D.footprints = rawFp.map(function(fp) {
        if (typeof fp === "string") return { time: "刚刚", act: fp };
        const aTxt = fp.act || fp.desc || fp.note || fp.txt || fp.text || "悄悄访问了你的朋友圈主页";
        return Object.assign({ time: fp.time || "刚刚", act: aTxt }, fp, { act: aTxt });
      });
      let rawPosts = pickArray(D, Array.of("posts", "moments", "feeds", "list", "items"), true);
      if (!rawPosts.length) {
        rawPosts = Array.of(
          {
            who: "char", name: cName, time: "8分钟前", loc: cCityBase,
            text: "推了今晚原本的应酬提前回来。某人嘴上说不困，一钻进怀里不到三分钟呼吸就变绵长了。",
            scratch: "低头替她拨开耳边碎发的时候，没忍住在额角偷亲了一下。",
            polaroid: { scene: "📸 暖黄落地灯下，宽大的深色外套严严实实裹在熟睡的人身上。", back: "手写字：外界再喧嚣，回到她身边才是归途。 —— " + cName },
            revoked: "本来拍了她抓着我衬衫衣角睡着的样子，想想舍不得给外人看，撤回了。",
            vote: { q: "猜猜等会儿她醒来第一句话会说什么？", opts: Array.of({ t: "揉着眼睛讨抱抱", n: 48 }, { t: "问夜宵温好了没有", n: 36 }) },
            likes: Array.of(uName, "共同死党", "头号闺蜜", "特助"),
            cmts: Array.of(
              { u: "共同死党", t: "好家伙，怪不得刚才聊到一半看眼表就急着走人，原来是赶回去哄人了！" },
              { u: cName, r: "共同死党", t: "少废话，家里有人等。" },
              { u: "头号闺蜜", t: "这波暗戳戳的狗粮直接把我喂饱了！！" },
              { u: uName, t: "我才没有三分钟就睡着呢，明明在等你忙完~" },
              { u: cName, r: uName, t: "醒了？别光脚下地，热甜汤我端进来了。" }
            )
          },
          {
            who: "user", name: uName, time: "40分钟前", loc: stripClock(D.userCity) || "温馨角落",
            text: "晚风微凉，但有人提前备好了最暖的外套和热乎乎的甜点~ ✨🍵",
            scratch: cName + " 怕甜点路上凉了，一直揣在怀里护着带回来的。",
            polaroid: { scene: "📸 桌上摆着精致挑净忌口的温热甜品与一束带露水的鲜花。", back: "岁岁常相伴。 —— " + cName },
            likes: Array.of(cName, "头号闺蜜", "共同死党"),
            cmts: Array.of(
              { u: cName, t: "趁热吃，不够厨房里还温着一盅。" },
              { u: "头号闺蜜", t: "一秒钟抢沙发！！某人的特别关心雷达24小时在线实锤了！" },
              { u: "共同死党", t: "论二十四孝宠人还得看这位爷！" }
            )
          },
          {
            who: "npc", name: "共同死党", time: "2小时前", loc: "私人俱乐部",
            text: "震惊！约某位大忙人出来聚聚，人家坐下不到十分钟，接了个电话嘴角压都压不住就拎着打包盒飞奔回家了！",
            likes: Array.of(uName, "头号闺蜜"),
            cmts: Array.of(
              { u: cName, t: "账单记我卡上，别去打扰她休息。" },
              { u: "头号闺蜜", t: "男德班满分毕业代表！！" }
            )
          }
        );
      }
      D.posts = rawPosts.map(function(p, idx) {
        const cmts = (p.cmts || p.comments || p.replies || Array.of()).map(function(c) {
          if (typeof c === "string") return { u: "好友", r: "", t: c };
          const cTxt = c.t || c.txt || c.text || c.content || c.body || "❤️";
          return { u: c.u || c.user || c.author || c.n || "好友", r: c.r || c.replyTo || "", t: attachTransHtml(cTxt, c.tr || c.trans || c.cn || "", "#576B95") };
        });
        let pol = p.polaroid;
        if (typeof pol === "string" || (!pol && (p.polaroidBack || p.back))) {
          pol = { scene: typeof pol === "string" ? pol : "📸 定格瞬间", back: p.polaroidBack || p.back || ("—— " + cName) };
        }
        return Object.assign({}, p, {
          id: idx + 1,
          who: p.who || (p.isChar ? "char" : (p.name === uName ? "user" : "npc")),
          name: p.name || p.user || p.author || (p.isChar ? cName : "好友"),
          text: attachTransHtml(p.text || p.body || p.content || p.desc || p.txt || p.t || "", p.tr || p.trans || "", "#576B95"),
          revoked: p.revoked || p.recalled || p.recalledComment || "",
          polaroid: pol || null,
          vote: normPollObj(p.vote || p.poll),
          likes: (Array.isArray(p.likes) && p.likes.length) ? toPlainStrList(p.likes) : Array.of(cName, "共同死党", "头号闺蜜"),
          cmts: cmts
        });
      });
    }

    /* ==================== 02 小红书 (含空数组满配兜底) ==================== */
    else if (id === 2) {
      const mName = D.momoName || "momo (他的潜水小号)";
      D.momoName = mName;
      if (Array.isArray(D.hotWords)) D.hotWords = toPlainStrList(D.hotWords);
      D.momoRadar = Object.assign({
        id: "momo_priv01", bio: "家有小祖宗 · 闲人勿扰", zoomCnt: 38, folderName: "🔒 哄" + uName + "开心备忘录",
        savedTitles: Array.of("《冬天女孩子手脚冰凉暖身甜汤全集》", "《把心上人惹生气后的100种顺毛攻略》", "《高定惊喜礼盒私密布置指南》"),
        searches: Array.of("怎么趁她睡熟量准无名指戒圈尺寸", "她夸别人帅怎么不动声色吃醋", "深夜现烤热甜品哪家最好吃")
      }, D.momoRadar || {});
      D.momoRadar.zoomCnt = toNum(D.momoRadar.zoomCnt, 38);
      D.momoRadar.savedTitles = toPlainStrList(D.momoRadar.savedTitles);
      D.momoRadar.searches = toPlainStrList(D.momoRadar.searches);

      let rawNotes = pickArray(D, Array.of("notes", "posts", "feeds", "cards", "list", "items"), false);
      if (!rawNotes.length) {
        rawNotes = Array.of(
          {
            cat: "偶遇神仙爱情", covTag: "🔥 15w+爆款", tall: true, emoji: "📸✨", bg: "linear-gradient(135deg,#FFE4E6,#FECDD3)",
            title: "救命！今天偶遇一对颜值气场绝配的神仙眷侣，护短细节甜晕全场！", author: "街拍显微镜", likes: "15.2w",
            desc: "男方身高腿长气场极强，全程单手替身边的女生挡风拎包，低头说话时眼神温柔得快滴出水来了！",
            cmts: Array.of(
              { u: mName, isMomo: true, lk: 9800, ip: "同城", t: "麻烦把拍到她侧脸的那张打个码，我家小朋友容易害羞，谢谢。" },
              { u: "前排磕学家", isMomo: false, lk: 5400, ip: "上海", t: "卧槽一楼momo直接认领『我家小朋友』！！正主空降掉马现场！！" },
              { u: "柠檬树总站", isMomo: false, lk: 3200, ip: "广东", t: "这种明目张胆的偏爱与占有欲谁顶得住啊！！" }
            )
          },
          {
            cat: "穿搭OOTD", covTag: "🦢 我的日常", tall: false, emoji: "🧶🪞", bg: "linear-gradient(135deg,#F3E8FF,#E9D5FF)",
            title: "今日份温柔居家 OOTD · 被妥帖照顾的好心情 ✦", author: uName, likes: "5.8w",
            desc: "窝在暖洋洋的房间里等某人带夜宵回来，随手对镜拍一张~",
            cmts: Array.of(
              { u: mName, isMomo: true, lk: 8600, ip: "同城", t: "好看。不过领口稍微有点低，我已经到楼下了，等我上来帮你拉好。" },
              { u: "头号闺蜜", isMomo: false, lk: 4100, ip: "同城", t: "美神降临！！一楼那位醋王先生的占有欲快溢出屏幕啦！" }
            )
          },
          {
            cat: "情感树洞", covTag: "💬 万赞热议", tall: true, emoji: "💍🌙", bg: "linear-gradient(135deg,#E0F2FE,#BAE6FD)",
            title: "树洞求助：想给家里那位准备一场永生难忘的惊喜，怎么安排最戳心？", author: mName, likes: "8.9w",
            desc: "礼物和全部底牌都已经备齐写好她名字了，怕太高调吓着她，又想给她全天下独一份的排面。",
            cmts: Array.of(
              { u: "吃瓜课代表", isMomo: false, lk: 7200, ip: "北京", t: "抓获野生满级恋爱脑大佬发树洞求支招！！快截图发给女主人看！！" },
              { u: mName, isMomo: true, lk: 6100, ip: "同城", t: "嘘，别声张，等她亲自验收。" }
            )
          },
          {
            cat: "深夜探店", covTag: "🍰 投喂记录", tall: false, emoji: "🍓🍵", bg: "linear-gradient(135deg,#FEF3C7,#FDE68A)",
            title: "随口提了一句嘴馋，有人绕了半座城把热甜品揣怀里带回来啦~", author: uName, likes: "4.6w",
            desc: "温度刚刚好，连所有不爱吃的配料都被挑得干干净净！",
            cmts: Array.of(
              { u: mName, isMomo: true, lk: 7500, ip: "同城", t: "跑腿费记得结一下——喂饱了过来让我抱五分钟。" },
              { u: "甜度监测员", isMomo: false, lk: 2900, ip: "江苏", t: "大半夜既馋甜品又馋神仙爱情呜呜呜！" }
            )
          }
        );
      }
      D.notes = rawNotes.map(function(n, idx) {
        return Object.assign({}, n, {
          id: idx + 1, author: n.author || n.user || n.u || uName, desc: n.desc || n.body || n.content || n.text || "", likes: n.likes || "3.8w",
          cmts: (n.cmts || n.comments || n.replies || Array.of()).map(function(c, ci) {
            if (typeof c === "string") return { id: ci + 1, u: "小红薯", isMomo: false, lk: 360, ip: "同城", t: c };
            const cTxt = c.t || c.txt || c.text || c.content || "太好磕了！！";
            return { id: ci + 1, u: c.u || c.user || c.author || c.n || "小红薯", isMomo: !!(c.isMomo || c.isChar), lk: toNum(c.lk || c.likes, 360 + ci * 90), ip: c.ip || "同城", t: attachTransHtml(cTxt, c.tr || c.trans || "", "#FF2442") };
          })
        });
      });
      const rawDms = pickArray(D, Array.of("dms", "messages", "msgs", "chats"), false);
      D.dms = rawDms.length ? rawDms.map(function(m, i) {
        return Object.assign({}, m, { id: i + 1, from: (m.from === "me" || m.who === "me" || m.who === "user") ? "me" : (m.from || m.u || m.user || mName), txt: m.txt || m.t || m.text || m.msg || m.content || "" });
      }) : Array.of(
        { id: 1, from: mName, time: "刚刚", txt: "刚看到你发的新笔记了……拍得很好看，外头风大记得穿好我的外套。" },
        { id: 2, from: "互动通知 · 赞和收藏", time: "5分钟前", txt: "用户 [" + mName + "] 刚刚一口气点赞并收藏了你主页的全部日常笔记！" },
        { id: 3, from: "头号闺蜜", time: "15分钟前", txt: "宝！！偶遇你们俩同框的那篇路透笔记已经冲上热门第一啦！！" }
      );
    }

    /* ==================== 03 微博热搜 (含空数组满配兜底) ==================== */
    else if (id === 3) {
      const rawSL = D.hisSecretLikes;
      D.hisSecretLikes = (Array.isArray(rawSL) && rawSL.length) ? rawSL.map(function(sl) {
        if (typeof sl === "string") return { time: "深夜手滑", topic: "#双人超话#", post: sl };
        const pTxt = sl.post || sl.text || sl.txt || sl.desc || sl.title || "偷偷点赞了你们的双人高甜混剪";
        return Object.assign({ time: sl.time || "凌晨 01:40 · 大号手滑", topic: sl.topic || "#双人超话#", post: pTxt }, sl, { post: pTxt });
      }) : Array.of(
        { time: "凌晨 01:45 · 大号手滑秒取消", topic: "#神仙眷侣超话#", post: "【万赞混剪】盘点 " + cName + " 每次看向 " + uName + " 时藏不住的拉丝眼神！" },
        { time: "昨日 23:20 · 深夜收藏点赞", topic: "#四季暖胃甜汤#", post: "女孩子手脚容易冰凉怎么养？这几道古法甜品亲测最管用！" },
        { time: "前日 21:10 · 在线巡逻点赞", topic: "#" + uName + "神仙气质#", post: "偶遇生图颜值直接封神，被护在怀里的样子太乖了！" }
      );

      const rawTr = D.trends || D.hotList;
      D.trends = (Array.isArray(rawTr) && rawTr.length) ? rawTr.map(function(t, i) {
        if (typeof t === "string") return { rank: i + 1, topic: t, heat: "420.5万", tag: "热", tc: "#FF2D55" };
        return Object.assign({ rank: i + 1, topic: t.topic || t.title || "#实时热议#", heat: t.heat || "350.2万", tag: t.tag || "热", tc: t.tc || "#FF2D55" }, t);
      }) : Array.of(
        { rank: 1, topic: "#" + cName + " 全程护短偏爱实锤#", heat: "986.4万", tag: "爆", tc: "#FF2D55" },
        { rank: 2, topic: "#偶遇深夜专车接驾大衣裹人#", heat: "742.1万", tag: "爆", tc: "#FF2D55" },
        { rank: 3, topic: "#" + cName + " 亲自排队买热甜品#", heat: "538.9万", tag: "沸", tc: "#FF9500" },
        { rank: 4, topic: "#原来大佬私底下这么粘人#", heat: "412.0万", tag: "热", tc: "#FF3B30" },
        { rank: 5, topic: "#超话今日签到破十万#", heat: "295.6万", tag: "新", tc: "#34C759" },
        { rank: 6, topic: "#纯爱战神天花板名场面#", heat: "218.3万", tag: "热", tc: "#FF3B30" }
      );

      let rawFeeds = pickArray(D, Array.of("feeds", "posts", "weibos", "blogs", "list", "items"), false);
      if (!rawFeeds.length) {
        rawFeeds = Array.of(
          {
            user: "一线吃瓜娱乐鹅", vip: "知名娱乐博主", time: "5分钟前", ip: "同城", topic: "#" + cName + " 全程护短偏爱实锤#",
            text: "家人们谁懂啊！！今晚前线目击向来高冷克制的 " + cName + " 提前离席赶去接 " + uName + "，怕夜风吹着她，直接解开大衣把人严严实实裹进怀里护送上车，宠溺值直接拉爆表！！",
            lk: 92400, rp: 14800,
            poll: { q: "这波教科书级护短是什么水平？", opts: Array.of({ t: "纯爱战神天花板，磕晕了！", n: 6820 }, { t: "建议纳入男德满分教材！", n: 5190 }) },
            cmts: Array.of(
              { u: "现场目击路人", ip: "同城", lk: 5400, t: "我就在旁边！上车前他还特意用掌心替她捂了捂耳朵，温柔得不像话！", sub: Array.of("一线吃瓜娱乐鹅：冷面大佬反差宠最为致命！！") },
              { u: "超话课代表", ip: "上海", lk: 3900, t: "生理性喜欢根本藏不住，眼神全程黏在她一个人身上！" },
              { u: cName, ip: "同城", lk: 32000, t: "天冷风大，护着自家小朋友应该的，劳烦各位镜头离远些。" }
            )
          },
          {
            user: cName, vip: "官方认证账号", time: "16分钟前", ip: "同城", topic: "#偶遇深夜专车接驾大衣裹人#",
            text: "人已平安接回家了 @" + uName + " 。往后余生，风雨我挡，你只管开心。",
            lk: 386000, rp: 54000,
            cmts: Array.of(
              { u: "共同死党", ip: "同城", lk: 28000, t: "卧槽万年不发微博的人亲自下场官宣撒糖了！！服务器要炸了！！" },
              { u: uName, ip: "同城", lk: 35000, t: "某人怎么连微博都发出来啦~" },
              { u: cName, ip: "同城", lk: 34200, t: "回复 @" + uName + "：全网备案，省得有不长眼的人打主意。" }
            )
          }
        );
      }
      D.feeds = rawFeeds.map(function(f, idx) {
        const lkNum = toNum(f.lk || f.likes, 36800);
        return Object.assign({}, f, {
          id: idx + 1, user: f.user || f.author || f.name || "认证大V",
          text: attachTransHtml(f.text || f.body || f.content || "", f.tr || f.trans || "", "#FF8200"),
          lk: lkNum, likes: lkNum, rp: toNum(f.rp || f.reposts, 4200),
          poll: normPollObj(f.poll || f.vote),
          cmts: (f.cmts || f.comments || f.replies || Array.of()).map(function(c) {
            if (typeof c === "string") return { u: "网友", ip: "同城", lk: 520, t: c, sub: Array.of() };
            const rawSub = Array.isArray(c.sub) ? c.sub : (c.sub ? Array.of(c.sub) : Array.of());
            const cleanSub = rawSub.map(function(s) {
              return (s && typeof s === "object") ? ((s.u || s.user || s.n || "回复") + "：" + (s.t || s.txt || s.text || s.content || "")) : String(s || "");
            }).filter(Boolean);
            const cTxt = c.t || c.txt || c.text || c.content || "前排！！";
            return { u: c.u || c.user || c.n || "网友", ip: c.ip || "同城", lk: toNum(c.lk || c.likes, 680), t: attachTransHtml(cTxt, c.tr || c.trans || "", "#FF8200"), sub: cleanSub };
          })
        });
      });
    }

    /* ==================== 04 X Global 推特 (含空数组双语兜底) ==================== */
    else if (id === 4) {
      let rawTweets = pickArray(D, Array.of("tweets", "posts", "feeds", "list", "items"), true);
      if (!rawTweets.length) {
        rawTweets = Array.of(
          {
            isChar: true, tab: "for", name: cName, handle: D.charHandle || "@official_him", time: "10m",
            raw: "Left the schedule early tonight. Every spotlight in the world fades beside the warm lamp waiting for me at home. 🖤✨",
            trans: "今晚提前结束了行程。世间所有的聚光灯，都不及家里为我亮着的那盏暖灯。",
            lk: 168000, rp: 34000,
            cmts: Array.of(
              { n: "Global Pop Crave", h: "@pop_global", t: "OMG he literally rushed straight home right after the event!! Pure devotion!! 😭💍", tr: "天呐他活动一结束就马不停蹄飞奔回家陪她了！！极致纯爱！！😭💍" },
              { n: D.stanName || (uName + "的潜水小号"), h: D.stanHandle || "@secret_fan", isAlt: true, t: "哼哼，某人明明是怕回来晚了吃不到热宵夜吧~" },
              { n: cName, h: D.charHandle || "@official_him", isCatch: true, t: "Caught your alt account again. Open the door, I'm outside.", tr: "又抓到你的潜水小号了。开门，我已经站在门外了。" }
            )
          },
          {
            isChar: false, tab: "follow", name: "World Trends Daily", handle: "@world_trends", time: "28m",
            raw: "TRENDING #1: Fans are melting over how protective he is whenever she's beside him!",
            trans: "全球趋势第一：全网都在为他每次把她护在身边的极致占有欲与温柔融化！",
            lk: 94000, rp: 18500,
            cmts: Array.of(
              { n: "Visual Muse", h: "@muse_arch", t: "The way his eyes soften the second he looks at her!! 🔥", tr: "他看向她那一秒眼神瞬间变软的样子太绝了！！🔥" },
              { n: "显微镜磕糖鹅", h: "@sweet_radar", t: "外网趋势第一实至名归，生图氛围感直接封神！！" }
            )
          }
        );
      }
      D.tweets = rawTweets.map(function(t, idx) {
        const rawTab = String(t.tab || "").toLowerCase();
        const normTab = (rawTab.includes("follow") || idx % 3 === 2) ? "follow" : "for";
        let normQuote = null;
        if (typeof t.quote === "string" && t.quote.trim()) {
          const qStr = t.quote.trim();
          const qMatch = qStr.match(/^(@?[A-Za-z0-9_.\u4e00-\u9fa5\s]{1,28})\s*[:：]\s*([\s\S]+)$/);
          if (qMatch) {
            const qHead = qMatch.at(1).trim();
            normQuote = { name: qHead.startsWith("@") ? qHead.slice(1) : qHead, handle: qHead.startsWith("@") ? qHead : ("@" + qHead.replace(/\s+/g, "_").toLowerCase()), txt: attachTransHtml(qMatch.at(2).trim(), t.quoteTr || t.quoteTrans || "", "#1D9BF0") };
          } else {
            normQuote = { name: "Quoted Post", handle: "@insider_feed", txt: attachTransHtml(qStr, t.quoteTr || "", "#1D9BF0") };
          }
        } else if (t.quote && typeof t.quote === "object") {
          const qRaw = String(t.quote.txt || t.quote.t || t.quote.text || t.quote.raw || t.quote.content || t.quote.body || "");
          normQuote = { name: String(t.quote.name || t.quote.n || t.quote.user || "Quoted Post"), handle: String(t.quote.handle || t.quote.h || "@quoted"), txt: attachTransHtml(qRaw, t.quote.tr || t.quote.trans || t.quote.cn || "", "#1D9BF0") };
        }
        const normCmts = (t.cmts || t.comments || t.replies || Array.of()).map(function(c) {
          if (typeof c === "string") return { n: "Global Netizen", h: "@user", t: attachTransHtml(c, "", "#1D9BF0"), isCatch: false, isAlt: false };
          if (!c || typeof c !== "object") return null;
          const rawCmtTxt = String(c.t || c.txt || c.text || c.content || c.body || c.msg || c.reply || "🔥");
          return { n: String(c.n || c.name || c.u || c.user || c.author || c.sender || "User"), h: String(c.h || c.handle || c.id || "@user"), t: attachTransHtml(rawCmtTxt, c.tr || c.trans || c.cn || "", "#1D9BF0"), isCatch: !!(c.isCatch || c.isChar), isAlt: !!c.isAlt };
        }).filter(Boolean);
        return Object.assign({}, t, {
          id: idx + 1, tab: normTab, name: t.name || t.user || (t.isChar ? cName : "Global Insider"),
          handle: t.handle || (t.isChar ? (D.charHandle || "@official_him") : "@insider_news"),
          raw: t.raw || t.rawText || t.text || t.content || "", text: t.text || t.rawText || t.raw || t.content || "",
          trans: t.trans || t.transText || t.tr || "", quote: normQuote,
          lk: toNum(t.lk || t.likes, 52000), rp: toNum(t.rp || t.retweets, 6400), cmts: normCmts
        });
      });
    }

    /* ==================== 05 INS Vision ==================== */
    else if (id === 5) {
      if (Array.isArray(D.stories)) D.stories.forEach(function(s) { if (Array.isArray(s.slides)) s.slides = toPlainStrList(s.slides); });
      if (Array.isArray(D.posts) && D.posts.length > 0) {
        const padPostPool = Array.of(
          { isChar: true, user: D.charHandle || "private.him", name: cName, slides: Array.of("📸 镜头下被偏爱的温柔抓拍侧影"), cap: "Eyes on you only. ✦" },
          { isChar: false, user: D.userHandle || "daily.me", name: uName, slides: Array.of("📸 手边温热的甜饮与某人留下的外套"), cap: "被妥帖照顾的日常 ✨" },
          { isChar: true, user: D.charHandle || "private.him", name: cName, slides: Array.of("📸 深夜案头并排摆放的双人专属纪念物"), cap: "My harbor, tonight and always." }
        );
        while (D.posts.length < 4) D.posts.push(Object.assign({}, padPostPool.at(D.posts.length % padPostPool.length)));
        D.posts.forEach(function(p) {
          if (Array.isArray(p.slides)) p.slides = toPlainStrList(p.slides);
          if (p.tr || p.trans) p.cap = attachTransHtml(p.cap || p.text || "", p.tr || p.trans, "#E1306C");
          const rawC = Array.isArray(p.cmts || p.comments) ? (p.cmts || p.comments) : Array.of();
          const mappedC = rawC.map(function(c) {
            if (typeof c === "string") return { u: "friend", t: c };
            const ct = c.t || c.txt || c.text || c.content || "❤️";
            return Object.assign({}, c, { u: c.u || c.user || "friend", t: attachTransHtml(ct, c.tr || c.trans || c.cn || "", "#E1306C") });
          });
          if (mappedC.length > 0 && mappedC.length < 5) {
            const padCmts = Array.of(
              { u: D.charHandle || cName, isChar: true, t: "镜头里全是你。" },
              { u: "bestie_daily", t: "救命这氛围感太甜了吧！！" },
              { u: "bro_squad", t: "一上来就被塞满嘴狗粮！" },
              { u: "visual_muse", t: "般配度直接拉满封神了 ✨" }
            );
            while (mappedC.length < 5) mappedC.push(padCmts.at(mappedC.length % padCmts.length));
          }
          p.cmts = mappedC;
        });
      }
      if (Array.isArray(D.grid9) && D.grid9.length > 0 && D.grid9.length < 9) {
        while (D.grid9.length < 9) {
          const n = D.grid9.length + 1;
          D.grid9.push({ em: "✨", tit: "心动典藏 #" + n, date: "珍藏记忆", desc: cName + " 与 " + uName + " 共同封存的高光瞬间。" });
        }
      }
    }

    /* ==================== 06 匿名论坛 ==================== */
    else if (id === 6) {
      D.charAnon = safeQuote(D.charAnon || "#X01 (神秘空降号)");
      if (!D.deepThreads && !D.threads && Array.isArray(D.posts) && D.posts.length > 0) D.deepThreads = D.posts;
      function sanitizeBbsArr(arr, isWall) {
        if (!Array.isArray(arr) || !arr.length) return arr;
        const clean = arr.map(function(it) {
          const fls = (it.floors || it.replies || it.cmts || it.comments || Array.of()).map(function(f, fi) {
            if (typeof f === "string") return { no: (fi + 1) + "L", author: "匿名层主", txt: f };
            const ft = attachTransHtml(f.txt || f.t || f.text || f.content || "前排吃瓜！", f.tr || f.trans || "", "#E11D48");
            return Object.assign({}, f, { author: safeQuote(f.author || f.user || f.u || "匿名层主"), txt: ft });
          });
          return Object.assign({}, it, {
            author: safeQuote(it.author || it.user || "匿名楼主"),
            title: safeQuote(it.title || it.tit || "匿名热议帖"),
            body: attachTransHtml(it.body || it.content || it.text || "", it.tr || it.trans || "", "#E11D48"),
            floors: fls
          });
        });
        const padBbs = Array.of(
          { tag: isWall ? "💌 树洞热议" : "🔥 深水追更", heat: "18.2w热度", author: "圈内前排知情人", title: "前排补充一个刚才没扒出来的护短细节！", body: "当时在场的人都看见了，[[" + cName + "]] 全程把 [[" + uName + "]] 护在半步之内，连别人多看一眼都要冷脸挡回去！", floors: Array.of() },
          { tag: isWall ? "🍬 匿名投稿" : "💎 内幕爆料", heat: "21.5w热度", author: "匿名显微镜", title: "细品他贴身带着的那件专属小物件，纯爱战神实锤了！", body: "据说是 [[" + uName + "亲手挑的]] ，现在去哪儿都贴身带着寸步不离！", floors: Array.of() },
          { tag: isWall ? "🌹 置顶宣言" : "⚡ 雷霆护短", heat: "32.0w热度", author: D.charAnon, title: "少在背后打听她，我的人我自己宠。", body: "关于 [[" + uName + "]] 的一切不劳外人操心，闲杂人等收起好奇心。 —— [[" + cName + "]]", floors: Array.of() }
        );
        while (clean.length < 4) clean.push(padBbs.at(clean.length % padBbs.length));
        return clean;
      }
      if (Array.isArray(D.deepThreads || D.threads)) D.deepThreads = sanitizeBbsArr(D.deepThreads || D.threads, false);
      if (Array.isArray(D.wallPosts)) D.wallPosts = sanitizeBbsArr(D.wallPosts, true);
    }

    /* ==================== 07 Weverse & Bubble (含空数组满配兜底) ==================== */
    else if (id === 7) {
      const idolNm = D.idolName || cName;
      D.idolName = idolNm;
      D.days = toNum(D.days, 520);
      const rawMom = D.moments;
      D.moments = (Array.isArray(rawMom) && rawMom.length) ? rawMom.map(function(m, i) {
        if (typeof m === "string") return { id: i + 1, tag: "24h动态", txt: m };
        return Object.assign({ id: i + 1, tag: m.tag || "24h动态", txt: m.txt || m.text || m.t || m.desc || "" }, m, { id: i + 1 });
      }) : Array.of(
        { id: 1, tag: "后台时刻", txt: "今天第一排的目光最亮，唱慢歌的时候一直在看你。" },
        { id: 2, tag: "专属投喂", txt: "收到托人送进来的温热润喉甜汤了，甜度刚刚好。" },
        { id: 3, tag: "晚安叮嘱", txt: "外头降温起风了，乖乖把厚外套穿好等我过来。" }
      );

      let rawWv = pickArray(D, Array.of("wvPosts", "artistPosts", "posts", "feeds"), false);
      if (!rawWv.length) {
        rawWv = Array.of(
          {
            isArtist: true, author: idolNm, badge: "👑 官方认证", time: "6分钟前", likes: 186000,
            text: "忙完刚回到休息室。一闭上眼满脑子都是刚才某只小猫冲我笑的样子——今晚的安可曲只唱给你一个人听。",
            postit: { q: "💌 【问答便利贴】结束行程见面后的第一件事最想做什么？", opts: Array.of("① 把冰凉的小手揣进兜里捂热", "② 反锁休息室门抱紧充会儿电", "③ 亲自煮热腾腾的宵夜投喂", "④ 以上全选不准拒绝") },
            cmts: Array.of(
              { u: uName, isRep: true, t: "我选④！某人今天表现超棒~" },
              { u: idolNm, isRep: true, t: "回复 " + uName + "：抓到正主翻牌了，便利贴已截图，今晚逐条兑现。" },
              { u: "前排显微镜", isRep: false, t: "啊啊啊一秒翻牌！！这明目张胆的双标宠溺甜晕全官咖了！！" }
            )
          },
          {
            isArtist: false, author: uName, badge: "💎 满级铁粉", time: "22分钟前", likes: 92000,
            text: "今日份前排神仙视角打卡！！气场和眼神杀伤力太犯规啦~ ✨📸",
            cmts: Array.of(
              { u: idolNm, isRep: true, t: "拍完照快把手揣回口袋里别冻着，休息室给你温了热饮。" },
              { u: "磕糖代表队", isRep: false, t: "表面粉丝发帖，实则家属视察工作现场哈哈哈！" }
            )
          }
        );
      }
      D.wvPosts = rawWv.map(function(p, idx) {
        const pTxt = p.text || p.body || p.content || "";
        let normPostit = p.postit;
        if (normPostit && typeof normPostit === "object") {
          normPostit = { q: String(normPostit.q || normPostit.question || normPostit.title || "💌 签售便利贴问答"), opts: toPlainStrList(normPostit.opts || normPostit.options || Array.of("① 无条件宠着我", "② 今晚见一面")) };
        }
        return Object.assign({}, p, {
          id: idx + 1, author: p.author || p.user || idolNm,
          text: attachTransHtml(pTxt, p.tr || p.trans || p.cn || "", "#00C7AE"),
          likes: toNum(p.likes || p.lk, 88000), postit: normPostit,
          cmts: (p.cmts || p.comments || p.replies || Array.of()).map(function(c) {
            if (typeof c === "string") return { u: "粉丝", isRep: false, t: c };
            const ct = c.t || c.txt || c.text || c.content || "❤️";
            return { u: c.u || c.user || c.n || "粉丝", isRep: !!(c.isRep || c.isChar), t: attachTransHtml(ct, c.tr || c.trans || c.cn || "", "#00C7AE") };
          })
        });
      });

      let rawBub = pickArray(D, Array.of("bubbles", "bubbleMsgs", "dms", "msgs", "messages", "chats", "chatLogs"), false);
      if (!rawBub.length) {
        rawBub = Array.of(
          { from: "char", time: "刚刚", txt: "一下场第一件事就是拿手机找你。刚才看你穿得有点薄，我的长外套已经让助理给你送过去了。" },
          { from: "me", time: "刚刚", txt: "已经披在身上啦，上面全是你身上的好闻气息~" },
          { from: "char", time: "刚刚", voice: "0:08", stt: "【语音转文字】乖。别乱跑，保姆车在VIP秘密通道等你，今晚带你去吃热乎的。" },
          { from: "char", time: "刚刚", secretImg: true, hint: "📸 [专属私密照] 更衣室镜前微敞领口的锁骨与擦汗瞬间，眼神直勾勾看着镜头" }
        );
      }
      D.bubbles = rawBub.map(function(b) {
        const bt = b.txt || b.t || b.text || b.msg || b.content || "";
        return Object.assign({}, b, { from: (b.from === "me" || b.who === "me" || b.who === "user") ? "me" : "char", txt: attachTransHtml(bt, b.tr || b.trans || b.cn || "", "#8B5CF6") });
      });

      const rawCards = D.myCards;
      D.myCards = (Array.isArray(rawCards) && rawCards.length) ? rawCards.map(function(c, i) {
        return Object.assign({ id: i + 1, lv: c.lv || c.level || c.tag || "SSR · 典藏小卡", em: c.em || c.icon || c.emoji || "💜", tit: c.tit || c.title || c.name || ("典藏小卡 #" + (i + 1)), back: c.back || c.sign || c.desc || c.secret || ("✒️ 背面亲签：唯独偏爱你。 —— " + cName) }, c, { id: i + 1 });
      }) : Array.of(
        { id: 1, lv: "UR · 全球唯一孤品卡", em: "🎤🖤", tit: "《聚光灯下十秒深情对视》", back: "✒️ 背面亲签：万人欢呼不及你眼底星光。 —— " + cName },
        { id: 2, lv: "SSR · 待机室私密卡", em: "🔥👔", tit: "《更衣镜前微敞领口特写》", back: "✒️ 背面亲签：扣子只准 " + uName + " 一个人解。" },
        { id: 3, lv: "SSR · 深夜日常卡", em: "🎧🎼", tit: "《戴着单边耳机低头浅笑》", back: "✒️ 背面亲签：写的所有情歌版权与人都归你。" },
        { id: 4, lv: "SR · 冬夜接驾卡", em: "❄️🧥", tit: "《张开黑色大衣将你拥入怀》", back: "✒️ 背面亲签：一辈子给你当专属暖炉。" }
      );

      if (Array.isArray(D.jealousLogs)) {
        D.jealousLogs = D.jealousLogs.map(function(jl, i) {
          return Object.assign({ side: jl.side || (i % 2 === 0 ? "left" : "right"), app: jl.app || jl.title || (i % 2 === 0 ? "📱 公开冲浪监测" : ("🖤 " + cName + "私人号醋意雷达")), txt: jl.txt || jl.text || jl.t || jl.desc || jl.content || "" }, jl);
        });
      }
    }

    /* ==================== 08 & 09 音乐舱 ==================== */
    else if (id === 8) {
      if (D.dnaReport && Array.isArray(D.dnaReport.tags)) D.dnaReport.tags = toPlainStrList(D.dnaReport.tags);
      if (Array.isArray(D.playlists) && D.playlists.length === 1) {
        D.playlists.push({ owner: "user", locked: false, tag: "🦢 " + uName + "的常听收藏", title: uName + "的微醺灵感歌单", tracks: Array.of({ name: "City of Stars", art: "Duet", dur: "02:29", secret: "✨ 他昨晚偷偷把这首设为了你的专属铃声。" }) });
      }
      const rawMusiCmts = D.comments || D.hotComments;
      if (Array.isArray(rawMusiCmts) && rawMusiCmts.length > 0) {
        const mappedM = rawMusiCmts.map(function(c) {
          if (typeof c === "string") return { u: "云村听友", t: c };
          return Object.assign({}, c, { t: attachTransHtml(c.t || c.txt || c.text || c.content || "好听！", c.tr || c.trans || "", "#F43F5E") });
        });
        const padM = Array.of(
          { u: cName, isChar: true, song: "《深夜单曲循环》", t: "耳机里播到第几首了？早点休息，我在你身边守着。" },
          { u: "云村磕糖员", song: "《精选慢歌》", t: "在黑胶评论区磕到了神仙眷侣的极致偏爱！！" },
          { u: "圈内死党", song: "《车载专属》", t: "他的车载音响歌单早就焊死不让别人切歌了！" },
          { u: uName, song: "《晚安曲》", t: "今晚的黑胶旋律超温柔~" }
        );
        while (mappedM.length < 5) mappedM.push(padM.at(mappedM.length % padM.length));
        D.comments = mappedM;
      }
    } else if (id === 9) {
      D.bpm = toNum(D.bpm, 96);
      D.listenMins = toNum(D.listenMins, 520);
      if (Array.isArray(D.tracks) && D.tracks.length > 0) {
        D.tracks.forEach(function(t) { if (Array.isArray(t.lyrics)) t.lyrics = toPlainStrList(t.lyrics); });
        const padT = Array.of(
          { title: "Clair de Lune (月光助眠曲)", artist: "Debussy", dur: "05:03", whisper: "🎧 " + cName + "耳畔低语：“闭上眼睛乖乖听，我陪着你。”", lyrics: Array.of("温柔的钢琴泛音如月光洒满床头", "呼吸在静谧夜色里同频交织") },
          { title: cName + "未公开私录 · 贴耳晚安低哄", artist: cName, dur: "02:30", whisper: "🎧 " + cName + "耳畔低语：“专门录给你一个人听的助眠音轨。”", lyrics: Array.of("“把被子往上拉一点盖住肩膀，别着凉。”", "“晚安，梦里见。”") }
        );
        while (D.tracks.length < 3) D.tracks.push(padT.at(D.tracks.length % padT.length));
      }
      const rawSyncChats = D.chatLogs || D.syncChats;
      if (Array.isArray(rawSyncChats) && rawSyncChats.length > 0) {
        const mappedC = rawSyncChats.map(function(c) {
          if (typeof c === "string") return { who: "char", t: c };
          const ct = attachTransHtml(c.t || c.txt || c.text || c.content || "…", c.tr || c.trans || "", "#FB7185");
          return Object.assign({}, c, { who: (c.who === "me" || c.who === "user" || c.from === "me") ? "me" : (c.who === "sys" ? "sys" : "char"), t: ct });
        });
        const padC = Array.of({ who: "sys", t: "💿 双人红白耳机同频连接中" }, { who: "char", t: "耳机戴稳了吗？今晚用音乐陪着你。" }, { who: "me", t: "戴好啦，听得很清楚~" });
        while (mappedC.length < 4) mappedC.push(padC.at(mappedC.length % padC.length));
        D.chatLogs = mappedC;
      }
    }

    /* ==================== 10 双群窥屏 ==================== */
    else if (id === 10) {
      const broFallback = pickArray(D, Array.of("broMsgs", "groupMsgs", "msgs", "messages", "chats", "chatLogs"), false);
      if (broFallback.length && !D.broGroup) D.broGroup = { name: D.groupName || "死党无内鬼私密群 (5)", revokedSecret: D.revokedSecret || D.recalledSecret, msgs: broFallback };
      if (D.recalledSecret && !D.revokedSecret) D.revokedSecret = D.recalledSecret;
      if (Array.isArray(D.famMsgs) && !D.famGroup) D.famGroup = { name: "相亲相爱一家人 (8)", msgs: D.famMsgs };
      Array.of(D.broGroup, D.famGroup).forEach(function(g) {
        if (g && Array.isArray(g.msgs)) {
          g.msgs.forEach(function(m) {
            m.who = (m.who === "char" || m.isChar || m.name === cName) ? "char" : (m.who === "sys" || m.type === "sys" ? "sys" : "other");
            const mt = m.t || m.txt || m.text || m.msg || m.content || m.body || "";
            m.t = attachTransHtml(mt, m.tr || m.trans || "", "#07C160");
            if (m.red && typeof m.red === "object") {
              g.redPacket = Object.assign({ title: m.red.title || m.red.note || "专属封口费红包", total: m.red.total || m.red.amt || "8,888", myTake: m.red.myTake || "6,666", list: Array.of("死党A：抢到 1,222 元", "死党B：抢到 1,000 元") }, g.redPacket || {});
              m.red = true;
            }
          });
        }
      });
      if (Array.isArray(D.searchDB)) {
        D.searchDB = D.searchDB.map(function(sd) {
          const hTxt = sd.hit || sd.text || sd.txt || sd.content || sd.desc || "";
          return Object.assign({ kw: sd.kw || sd.keyword || sd.word || "秘密", date: sd.date || sd.time || "历史记录", hit: hTxt }, sd, { hit: hTxt });
        });
      }
      if (Array.isArray(D.album)) {
        D.album = D.album.map(function(ab) { return Object.assign({ em: ab.em || ab.icon || ab.emoji || "📸", tit: ab.tit || ab.title || ab.name || "群相册抓拍", desc: ab.desc || ab.txt || ab.text || "" }, ab); });
      }
    }

    /* ==================== 11 微信双皮私聊 ==================== */
    else if (id === 11) {
      D.distKm = toFloat(D.distKm, 1.2);
      if (typeof D.callScene === "string") {
        D.callScene = { desc: D.callScene, line: "“怎么突然打视频查岗？乖，忙完手头这一句就过来抱你。”" };
      } else if (D.callScene && typeof D.callScene === "object") {
        D.callScene = { desc: D.callScene.desc || D.callScene.scene || D.callScene.text || "视频1秒接通，昏暗微光映着他立体深邃的眉眼：", line: D.callScene.line || D.callScene.voice || D.callScene.say || "“怎么突然打视频查岗？放心，马上就到你身边了。”" };
      }
      const rawMsgs = pickArray(D, Array.of("msgs", "messages", "chats", "chatLogs", "chatList", "dms", "bubbles", "wechat", "wechatMsgs", "dialogues", "dialogs", "records", "history", "msgList", "list", "items"), true);
      D.msgs = rawMsgs.length ? rawMsgs.map(function(m, idx) { return normalizeWechatMsg(m, idx, cName, uName); }) : Array.of(
        { id: 1, type: "sys", t: "🐾 你拍了拍「" + cName + "」" + (D.patSuffix || "的掌心") },
        { id: 2, who: "char", t: "刚忙完拿起手机就看见你的消息了，今天有没有乖乖吃饭？" },
        { id: 3, who: "me", t: "在等你回来嘛~" },
        { id: 4, who: "char", pay: { amt: "52,000.00", note: "乖巧等我的零花钱", claimed: false } },
        { id: 5, who: "char", ink: "其实刚才开会走神了好几次，满脑子都是你。" },
        { id: 6, who: "char", voice: { dur: "0:07", stt: "【语音转文字】外头起风了别出门，我已经往你那边赶了，等我抱你。" } }
      );
    }

    /* ==================== 12 古今情报局 (含空数组满配兜底) ==================== */
    else if (id === 12) {
      const isAnc = (D.era === "ancient");
      if (D.cash !== undefined) D.cash = toNum(D.cash, isAnc ? 10000 : 200000);
      const upPts = "40,48,55,63,72,84,95".split(",").map(Number), dnPts = "92,76,58,41,25,14,6".split(",").map(Number);
      if (Array.isArray(D.markets)) {
        D.markets.forEach(function(mk) {
          mk.price = toFloat(mk.price, 368.5); mk.chg = toFloat(mk.chg, 12.6);
          if (!Array.isArray(mk.pts) || mk.pts.length < 3) mk.pts = (mk.chg >= 0 ? upPts : dnPts);
        });
      }
      let rawArt = D.articles;
      if (!Array.isArray(rawArt) || !rawArt.length) {
        rawArt = Array.of(
          {
            tag: isAnc ? "🔥 朱雀司头等火漆密奏" : "🔥 寰宇头版核心内参",
            time: isAnc ? "戌时初刻 · 八百里加急" : "10分钟前 · 绝密专线",
            title: D.headline || (isAnc ? (cName + " 雷霆出手清肃门阀，将江南十二座贡庄红契尽数奉入 " + uName + " 妆匣！") : (cName + " 宣布完成百亿跨国并购，核心家族信托第一受益人正式锁定 " + uName + "！")),
            body: isAnc ? ("据玄字暗桩密报，有人妄议内宅，未及半个时辰便被 " + cName + " 铁腕弹压，当夜亲自携暖玉手炉回府陪侍。") : ("据投行高层透露，原定今日的跨国晚宴已被 " + cName + " 推掉，签完字第一时间专车赶回陪 " + uName + "。"),
            stamps: isAnc ? Array.of("💮 准奏 · 阅毕即焚", "💮 铁腕护短") : Array.of("💮 已阅 · 锁入私档", "💮 偏爱确权"),
            pk: { q: isAnc ? "满朝勋贵私下风向推演：" : "资本市场核心风向投票：", a: uName + " 乃其唯一软肋与逆鳞", b: "杀伐果断借势立威震慑全场", an: 9200, bn: 4100 },
            cmts: Array.of(
              { u: isAnc ? "当朝太傅" : "投行首席董事", t: "看似清冷寡言，实则把家里那位护得跟眼珠子似的！" },
              { u: cName, t: "分内之事，休得惊扰她清静。" }
            )
          }
        );
      }
      D.articles = rawArt.map(function(a, i) {
        if (typeof a === "string") return { id: i + 1, tag: "🔥 焦点快讯", time: "刚刚", title: a, body: a, cmts: Array.of() };
        const bTxt = a.body || a.content || a.text || a.desc || "";
        let normPk = undefined;
        if (a.pk && typeof a.pk === "object") {
          normPk = {
            q: String(a.pk.q || a.pk.question || a.pk.title || "舆论风向交锋推演"),
            a: String(a.pk.a || a.pk.optA || a.pk.left || "正方：偏爱入骨唯一软肋"),
            b: String(a.pk.b || a.pk.optB || a.pk.right || "反方：雷霆手腕借势立威"),
            an: toNum(a.pk.an !== undefined ? a.pk.an : (a.pk.aNum || a.pk.countA), 8920),
            bn: toNum(a.pk.bn !== undefined ? a.pk.bn : (a.pk.bNum || a.pk.countB), 4350)
          };
        }
        return Object.assign({}, a, {
          id: i + 1, title: a.title || a.tit || "核心内参", body: bTxt,
          stamps: Array.isArray(a.stamps) ? toPlainStrList(a.stamps) : undefined,
          pk: normPk,
          cmts: (a.cmts || a.comments || a.replies || Array.of()).map(function(c) {
            if (typeof c === "string") return { u: "读者", t: c };
            return { u: c.u || c.user || c.n || "读者", t: c.t || c.txt || c.text || c.content || "已阅" };
          })
        });
      });

      const rawTl = D.timeline;
      D.timeline = (Array.isArray(rawTl) && rawTl.length) ? rawTl.map(function(tl, idx) {
        const tm = tl.time || tl.tm || tl.date || ("阶段 0" + (idx + 1));
        const pub = tl.pub || tl.surf || tl.surface || tl.title || tl.tit || tl.t || tl.evt || tl.head || "关键线索节点";
        const sec = tl.secret || tl.sec || tl.hid || tl.hidden || tl.truth || tl.desc || tl.detail || tl.d || tl.sub || tl.txt || tl.body || pub;
        return Object.assign({}, tl, { id: idx + 1, time: tm, tm: tm, date: tm, title: pub, tit: pub, pub: pub, surf: pub, surface: pub, secret: sec, sec: sec, hid: sec, hidden: sec, truth: sec, desc: sec, detail: sec, txt: sec, body: sec });
      }) : Array.of(
        { id: 1, time: isAnc ? "申时 · 风波初起" : "14:00 · 舆情监测", title: "暗流涌动：有人试图试探底线", secret: "🕵️ 深层内幕：" + cName + " 第一时间下令全线封锁消息，绝不让半点杂音传到 " + uName + " 耳边。" },
        { id: 2, time: isAnc ? "酉时 · 雷霆清算" : "16:30 · 铁腕反击", title: "精准出手：对手盘全线溃败出局", secret: "🕵️ 深层内幕：所有核心权益文书均已提前签入 " + uName + " 名下。" },
        { id: 3, time: isAnc ? "戌时 · 踏雪归府" : "21:00 · 专车返家", title: "敛去锋芒：携温热甜羹推门入室", secret: "🕵️ 深层内幕：在门外特意捂暖了双手才进屋抱你。" }
      );

      const rawTips = D.tips;
      D.tips = (Array.isArray(rawTips) && rawTips.length) ? rawTips.map(function(tp) {
        if (typeof tp === "string") return { from: "绝密暗桩", t: tp, txt: tp, text: tp };
        const tTxt = tp.t || tp.txt || tp.text || tp.desc || tp.content || "";
        return Object.assign({ from: tp.from || tp.u || tp.user || "绝密暗桩", t: tTxt, txt: tTxt, text: tTxt }, tp, { t: tTxt });
      }) : Array.of(
        { from: isAnc ? "贴身暗卫统领" : "总裁办首席特助", t: "密报：" + cName + " 今日处理公务时全程戴着您送的物件，心情极佳！" },
        { from: isAnc ? "内库大掌柜" : "私人银行行长", t: "密报：专为您设立的最高权限私库已完成交割备案，凭您心意随时支取。" }
      );
    }

    /* ==================== 13 ~ 37 分舱加固 ==================== */
    else if (id === 13 || id === 14) {
      if (D.customFoods) D.customFoods = toShopTupleList(D.customFoods, "cf", "soup", "🍲");
      if (D.customSecrets) D.customSecrets = toShopTupleList(D.customSecrets, "cs", "lube", "🌹");
      if (D.customGoods) D.customGoods = toShopTupleList(D.customGoods, "cg", "bag", "💎");
    } else if (id === 15) {
      if (D.lots || D.customLots) D.lots = toAuctionTupleList(D.lots || D.customLots);
      if (Array.isArray(D.audioClips)) {
        D.audioClips = D.audioClips.map(function(ac, idx) {
          const aTxt = attachTransHtml(ac.text || ac.txt || ac.t || ac.body || ac.content || ac.desc || "", ac.tr || ac.trans || "", "#D4AC63");
          const baseTit = ac.title || ac.name || ("📞 0" + (idx + 1) + " · 01号包厢专线内录");
          return Object.assign({}, ac, { id: String(ac.id || ("ac" + (idx + 1))), title: (ac.time && !String(baseTit).includes(ac.time)) ? (baseTit + " · " + ac.time) : baseTit, dur: String(ac.dur || ac.duration || "00:18"), text: aTxt, txt: aTxt });
        });
      }
    } else if (id === 17) {
      D.aumY = toNum(D.aumY, 1800); D.cashW = toNum(D.cashW, 52000);
      if (D.estates) D.estates = toEstateTupleList(D.estates);
      if (D.secrets) D.secrets = toSecretTupleList(D.secrets, cName, uName);
      if (Array.isArray(D.screenCities)) D.screenCities = toPlainStrList(D.screenCities);
    } else if (id === 18) {
      const rawUN = D.userNotes || D.userMemos || D.notes;
      if (Array.isArray(rawUN) && rawUN.length > 0) {
        D.userNotes = rawUN.map(function(un, idx) {
          if (typeof un === "string") return { id: "un" + (idx + 1), cat: "pin", pin: idx === 0, title: "灵感备忘 #" + (idx + 1), time: "今日更新", body: un, todos: Array.of() };
          const rawTd = Array.isArray(un.todos || un.items || un.list) ? (un.todos || un.items || un.list) : Array.of();
          const normTd = rawTd.map(function(td) {
            if (typeof td === "string") return { t: td, d: false };
            return { t: String(td.t || td.txt || td.text || td.title || td.name || "待办事项"), d: Boolean(td.d || td.done || td.checked) };
          });
          const bTxt = String(un.body || un.text || un.txt || un.content || un.desc || "");
          return Object.assign({ id: String(un.id || ("un" + (idx + 1))), cat: un.cat || (idx === 0 ? "pin" : "love"), pin: un.pin !== undefined ? Boolean(un.pin) : (idx === 0), title: String(un.title || un.tit || un.name || ("灵感备忘 #" + (idx + 1))), time: String(un.time || un.date || "今日更新"), body: bTxt, text: bTxt, todos: normTd }, un, { body: bTxt, todos: normTd });
        });
      }
      if (Array.isArray(D.charDiaries) && D.charDiaries.length > 0 && !Array.isArray(D.charDiaries.at(0))) delete D.charDiaries;
    } else if (id === 20) {
      if (D.charBpm !== undefined) D.charBpm = toNum(D.charBpm, 122);
      if (D.userBpm !== undefined) D.userBpm = toNum(D.userBpm, 80);
      if (D.charJealous !== undefined) D.charJealous = toNum(D.charJealous, 95);
      /* 根治 v4b.js 二维元组吞下标 Bug：一律提前转为纯净对象 */
      if (Array.isArray(D.spikes)) {
        D.spikes = D.spikes.map(function(sp, idx) {
          if (Array.isArray(sp)) {
            return {
              id: String(sp.at(0) || ("sp" + (idx + 1))),
              time: String(sp.at(1) || "刚刚"),
              bpm: String(sp.at(2) || "136 BPM"),
              sub: String(sp.at(3) || "心率异常飙升"),
              desc: String(sp.at(4) || ("看向 " + uName + " 时手环心率拉响心动警报。"))
            };
          }
          const dTxt = sp.desc || sp.note || sp.txt || sp.text || sp.secret || "";
          return Object.assign({ id: sp.id || ("sp" + (idx + 1)), time: sp.time || "刚刚", bpm: sp.bpm || "132 BPM", sub: sp.sub || sp.tag || "心率异常飙升", desc: dTxt }, sp, { desc: dTxt });
        });
      }
      if (Array.isArray(D.sleepClips)) {
        D.sleepClips = D.sleepClips.map(function(sl, idx) {
          const sTxt = attachTransHtml(sl.text || sl.txt || sl.t || sl.desc || sl.body || "", sl.tr || sl.trans || "", "#38BDF8");
          return Object.assign({ id: sl.id || ("sl" + (idx + 1)), time: sl.time || "凌晨 REM浅梦期", bpm: sl.bpm || "92 BPM", title: sl.title || sl.name || ("🎙️ 梦呓抓包 0" + (idx + 1)), text: sTxt, txt: sTxt }, sl, { text: sTxt });
        });
      }
    } else if (id === 23) {
      if (Array.isArray(D.darkroom)) {
        D.darkroom = D.darkroom.map(function(dk, idx) {
          const fDesc = dk.fullDesc || dk.desc || dk.text || dk.txt || dk.scene || "";
          return Object.assign({ id: dk.id || ("dk" + (idx + 1)), title: dk.title || dk.name || ("未显影相纸 #0" + (idx + 1)), progress: toNum(dk.progress, 0), fullDesc: fDesc }, dk, { fullDesc: fDesc });
        });
      }
      if (Array.isArray(D.vaultVids)) {
        D.vaultVids = D.vaultVids.map(function(vv, idx) {
          const vDesc = vv.desc || vv.text || vv.txt || vv.body || vv.secret || "";
          return Object.assign({ id: vv.id || ("v" + (idx + 1)), type: vv.type || "📹 加密私藏视频 00:45", title: vv.title || vv.name || "私密影像", desc: vDesc }, vv, { desc: vDesc });
        });
      }
      if (Array.isArray(D.trashPics)) {
        D.trashPics = D.trashPics.map(function(tp, idx) {
          const tDesc = tp.desc || tp.text || tp.txt || tp.body || tp.reason || "";
          return Object.assign({ id: tp.id || ("tr" + (idx + 1)), title: tp.title || tp.name || ("🗑️ 害羞秒删废片 #" + (idx + 1)), desc: tDesc, restored: Boolean(tp.restored) }, tp, { desc: tDesc });
        });
      }
    } else if (id === 24) {
      if (Array.isArray(D.bagItems) && D.bagItems.length > 0) {
        const first = D.bagItems.at(0);
        if (!first || !first.zone || !first.uv) delete D.bagItems;
      }
    } else if (id === 26) {
      if (Array.isArray(D.studioTracks)) {
        D.studioTracks = D.studioTracks.map(function(st, idx) {
          const sec = st.secret || st.desc || st.txt || st.text || st.note || "";
          return Object.assign({ id: st.id || ("t" + (idx + 1)), name: st.name || st.title || ("Track 0" + (idx + 1)), db: st.db || "-1.5 dB", color: st.color || "#38BDF8", secret: sec }, st, { secret: sec });
        });
      }
      if (Array.isArray(D.manuscripts)) {
        D.manuscripts = D.manuscripts.map(function(ms, idx) {
          const surf = ms.surface || ms.pub || ms.front || ms.title || ms.text || "手稿片段：『██████████』";
          const hid = ms.hidden || ms.secret || ms.back || ms.truth || ms.desc || "";
          return Object.assign({ id: ms.id || ("d" + (idx + 1)), surface: surf, hidden: hid }, ms, { surface: surf, hidden: hid });
        });
      }
      if (Array.isArray(D.pcFiles)) {
        D.pcFiles = D.pcFiles.map(function(pf, idx) {
          const det = pf.detail || pf.desc || pf.txt || pf.text || pf.secret || pf.body || "";
          return Object.assign({ id: pf.id || ("f" + (idx + 1)), icon: pf.icon || "📁", type: pf.type || "加密档案", name: pf.name || pf.title || "绝密文件", detail: det }, pf, { detail: det });
        });
      }
    } else if (id === 27) {
      if (Array.isArray(D.gpsLogs)) {
        D.gpsLogs = D.gpsLogs.map(function(gl, idx) {
          const det = gl.detail || gl.note || gl.desc || gl.secret || gl.txt || gl.text || "";
          const fullDet = (gl.note && gl.detail && gl.note !== gl.detail) ? (gl.note + "（" + gl.detail + "）") : det;
          return Object.assign({ id: gl.id || ("r" + (idx + 1)), type: gl.type || ("📍 GPS 异常停留轨迹 #0" + (idx + 1)), time: gl.time || "深夜驻留", loc: gl.loc || gl.place || "私密停留点", detail: fullDet }, gl, { detail: fullDet });
        });
      }
    } else if (id === 30) {
      if (Array.isArray(D.stubs)) {
        D.stubs = D.stubs.map(function(sb, idx) {
          const bTxt = sb.back || sb.secret || sb.note || sb.desc || sb.txt || ("✒️ 背面手写字：留给 " + uName + " 的专属位置。 —— " + cName);
          return Object.assign({ id: sb.id || ("s" + (idx + 1)), type: sb.type || (idx % 2 === 0 ? "comp" : "solo"), icon: sb.icon || sb.emoji || "🎟️", title: sb.title || sb.name || ("典藏纪念票根 #0" + (idx + 1)), date: sb.date || sb.time || "特邀纪念场", seat: sb.seat || "VIP 01 专属席", back: bTxt }, sb, { back: bTxt });
        });
      }
    } else if (id === 31) {
      if (Array.isArray(D.dilemmas)) {
        D.dilemmas = D.dilemmas.map(function(dl, idx) {
          return Object.assign({ id: dl.id || ("d" + (idx + 1)), q: dl.q || dl.question || dl.title || "心动二选一送命题", optA: dl.optA || dl.a || "选项 A", optB: dl.optB || dl.b || "选项 B", resA: dl.resA || dl.replyA || "他低笑一声将你揽入怀中。", resB: dl.resB || dl.replyB || "他挑了挑眉扣紧你的十指。" }, dl);
        });
      }
    } else if (id === 32) {
      if (Array.isArray(D.capsules)) {
        D.capsules = D.capsules.map(function(cp, idx) {
          const cBody = attachTransHtml(cp.body || cp.text || cp.txt || cp.content || cp.desc || "", cp.tr || cp.trans || "", "#D97706");
          const rawDate = cp.tag || cp.date || cp.time || "心动封存时刻";
          const cTag = String(rawDate).includes("封存") ? String(rawDate) : ("封存于 · " + rawDate);
          const isOpen = (cp.open !== undefined) ? Boolean(cp.open) : Boolean(cp.unlocked);
          return Object.assign({}, cp, { id: String(cp.id || ("cp" + (idx + 1))), tag: cTag, date: cTag, title: String(cp.title || cp.tit || ("⏳ 0" + (idx + 1) + "号时间胶囊")), open: isOpen, unlocked: isOpen, body: cBody, text: cBody, txt: cBody });
        });
      }
    } else if (id === 33) {
      D.initDistKm = toFloat(D.initDistKm, 2.6);
      if (Array.isArray(D.footprints)) {
        D.footprints = D.footprints.map(function(fp) {
          if (typeof fp === "string") return { time: "今日稍早", place: "秘密绕路坐标", stay: "驻留 20 分钟", speed: "驱车绕行", secret: fp };
          const rawTime = String(fp.time || "今日稍早");
          const stayMatch = rawTime.match(/[（(]([^）)]*停留[^）)]*)[）)]/);
          const cleanPlace = fp.place || fp.loc || fp.location || "私密绕路坐标";
          const cleanStay = fp.stay || fp.duration || (stayMatch ? stayMatch.at(1) : "驻留 25 分钟");
          const cleanSpeed = fp.speed || fp.status || "专车绕行";
          const cleanSecret = fp.secret || fp.note || fp.act || fp.desc || fp.txt || fp.text || "表面不动声色，其实特意绕了大半座城去给你准备惊喜。";
          return Object.assign({}, fp, { time: rawTime.replace(/[（(][^）)]*停留[^）)]*[）)]/g, "").trim() || rawTime, place: cleanPlace, loc: cleanPlace, stay: cleanStay, speed: cleanSpeed, secret: cleanSecret, note: cleanSecret });
        });
      }
    } else if (id === 34) {
      Array.of("charBirthObj", "userBirthObj").forEach(function(bk, bi) {
        const bo = Reflect.get(D, bk);
        if (bo && typeof bo === "object") {
          Reflect.set(D, bk, {
            y: toNum(bo.y || bo.year, bi === 0 ? 1996 : 2001),
            m: Math.min(12, Math.max(1, toNum(bo.m || bo.month, bi === 0 ? 10 : 5))),
            d: Math.min(31, Math.max(1, toNum(bo.d || bo.day, bi === 0 ? 18 : 20))),
            h: Math.min(23, Math.max(0, toNum(bo.h !== undefined ? bo.h : bo.hour, 12))),
            min: Math.min(59, Math.max(0, toNum(bo.min !== undefined ? bo.min : bo.minute, 30))),
            gender: String(bo.gender || (bi === 0 ? "乾造(男)" : "坤造(女)")),
            city: String(bo.city || "首尔 127°E")
          });
        }
      });
    } else if (id === 35) {
      if (Array.isArray(D.giftBoxes)) {
        D.giftBoxes = D.giftBoxes.map(function(bx, idx) {
          const cardTxt = bx.card || bx.note || bx.letter || bx.msg || bx.desc || ("“看到它的第一秒就觉得衬你。 —— " + cName + "”");
          const itemTxt = bx.item || bx.name || bx.gift || bx.content || bx.title || "高定孤品礼赠";
          return Object.assign({
            id: String(bx.id || ("bx" + (idx + 1))), icon: bx.icon || bx.emoji || "🎁",
            title: bx.title || bx.name || ("0" + (idx + 1) + " · 专属高定礼盒"),
            ribbon: bx.ribbon || "高定双面真丝缎带 + 专属火漆印章扣",
            scent: bx.scent || ("清冽雪松木质调混着 " + cName + " 怀里的气息"),
            card: cardTxt, item: itemTxt,
            react: bx.react || bx.reply || ("你试戴后拍照发过去，" + cName + " 秒回：“尺码分毫不差，果然天生该归我宠着。”")
          }, bx);
        });
      }
      if (Array.isArray(D.relics)) {
        D.relics = D.relics.map(function(rl, idx) {
          const stTxt = rl.story || rl.desc || rl.text || rl.txt || rl.body || "被他郑重珍藏在私人保险柜最顶格的心动信物。";
          return Object.assign({ no: rl.no || ("NO.0" + (idx + 1)), icon: rl.icon || rl.emoji || "💍", name: rl.name || rl.title || "定情信物", date: rl.date || rl.time || "珍藏印记", story: stTxt }, rl, { story: stTxt });
        });
      }
    } else if (id === 36) {
      if (Array.isArray(D.voiceDrafts)) {
        D.voiceDrafts = D.voiceDrafts.map(function(vd, idx) {
          const voiceTxt = vd.txt || vd.text || vd.body || vd.content || vd.t || vd._txt || "";
          const reactTxt = vd.react || vd.shame || vd.reply || vd.res || vd.reaction || vd._react || ("听到手机公放出这段录音，" + cName + " 耳根微红伸手按住了你的屏幕。");
          const tmTxt = (vd.tag && vd.time && !String(vd.time).includes(vd.tag)) ? (vd.time + " · " + vd.tag) : (vd.time || "凌晨未发送草稿");
          return Object.assign({}, vd, { id: vd.id || ("vd" + (idx + 1)), time: tmTxt, dur: vd.dur || "0:42", bpm: vd.bpm || ((122 + (idx * 6) % 22) + " BPM"), txt: attachTransHtml(voiceTxt, vd.tr || vd.trans || "", "#A855F7"), text: voiceTxt, react: reactTxt });
        });
      }
      if (Array.isArray(D.recorderFiles)) {
        D.recorderFiles = D.recorderFiles.map(function(rf, idx) {
          const dTxt = rf.txt || rf.text || rf.desc || rf.body || rf.content || "";
          return Object.assign({ id: "rf" + (idx + 1), txt: dTxt, desc: dTxt, text: dTxt }, rf);
        });
      }
      if (Array.isArray(D.noiseClips)) {
        D.noiseClips = D.noiseClips.map(function(nc, idx) {
          const sTxt = nc.secret || nc.hidden || nc.clear || nc.txt || nc.text || "";
          return Object.assign({ id: "nc" + (idx + 1), secret: sTxt, hidden: sTxt, txt: sTxt }, nc);
        });
      }
    } else if (id === 37) {
      if (Array.isArray(D.ghostMemos)) D.ghostMemos = toPlainStrList(D.ghostMemos);
      if (Array.isArray(D.lockedApps)) {
        D.lockedApps = D.lockedApps.map(function(la, idx) {
          return Object.assign({ id: idx + 1, name: la.name || la.title || "手机应用", desc: la.desc || la.txt || la.reason || "已被他贴上封条接管", locked: la.locked !== undefined ? Boolean(la.locked) : true }, la, { id: idx + 1 });
        });
      }
      if (Array.isArray(D.albumDoodles)) {
        D.albumDoodles = D.albumDoodles.map(function(ad) {
          return Object.assign({ icon: ad.icon || ad.emoji || "🎨", title: ad.title || ad.name || "相册照片", sub: ad.sub || ad.desc || "鬼手吃醋涂鸦批注", toast: ad.toast || ad.react || ad.reply || ("👻 " + cName + "：“只准看我一个人！”"), hot: Boolean(ad.hot) }, ad);
        });
      }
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
        const curOn = document.querySelector(".m1-fbar .on"), tTxt = curOn ? curOn.textContent : "";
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
    function finish() { if (done) return; done = true; if (cb) cb(); }
    const s1 = document.createElement("script");
    s1.src = CDN_A + file + ".js"; s1.onload = finish;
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
    const r2 = await fetch(CDN_B + file + ".js"); return await r2.text();
  }

  async function loadRestoredPod(P, D, id, ns, file, pairStr) {
    const pairIds = pairStr.split(",");
    if (!Reflect.get(window, ns)) Reflect.set(window, ns, {});
    const nsObj = Reflect.get(window, ns);
    if (typeof Reflect.get(nsObj, String(id)) !== "function") {
      try {
        let code = await fetchTextFast(file);
        const yrRe = new RegExp("199" + "3", "g");
        if (file === "v5c" || file === "v3b") {
          code = code.replace(yrRe, "传世典藏");
        }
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

    const id = +(D.appId || 1);
    if ((D.universalMode === true && id >= 38) || id >= 39 || id < 1) {
      return renderInfinitePro(P, D);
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
      return loadFast("v2b");
    }
    if (id === 12) {
      fetchTextFast("v2c").then(function(code) {
        const tlKeys = Array.from(new Set((code.match(/\btl\.([a-zA-Z0-9_]+)/g) || Array.of()).map(function(x) { return x.slice(3); })));
        (D.timeline || Array.of()).forEach(function(it) { tlKeys.forEach(function(k) { if (Reflect.get(it, k) === undefined) Reflect.set(it, k, it.secret || it.title || ""); }); });
        loadFast("v2c");
      }).catch(function() { loadFast("v2c"); });
      return;
    }
    if (id === 15 || id === 16) {
      return loadRestoredPod(P, D, id, "PRISM_V3", "v3b", "15,16");
    }
    if (id <= 17) {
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
    return renderInfinitePro(P, D);
  };

  if (window.PrismOS && document.getElementById("prism-stage")) {
    window.PRISM_DEV(window.PrismOS, window.PrismOS.data || window.PRISM_DATA || {});
  }
})();

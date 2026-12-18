window.PRISM_GRP10 = function(P, D) {
  const owner = String(D.ownerName || D.targetName || D.charName || "TA");
  const uName = String(D.userName || "我");
  const get = (o, k) => (o !== undefined && o !== null ? Reflect.get(o, k) : undefined);

  function pick(o, ...ks) {
    if (!o || typeof o !== "object") return "";
    for (let i = 0; i < ks.length; i++) {
      const v = get(o, ks.at(i));
      if (v !== undefined && v !== null && String(v).trim() !== "") return String(v);
    }
    return "";
  }

  function fmtTr(txt, tr) {
    const s = String(txt || "");
    if (!tr || s.includes(tr)) return s;
    return `${s}<div class="g10-tr">🌐 译：${String(tr).replace(/^(?:🌐\s*)?(?:译[:：]|\[译\]|【译】)\s*/, "")}</div>`;
  }

  function normGroup(raw, fallbackTitle) {
    const g = (raw && typeof raw === "object") ? raw : {};
    const rawMsgs = Array.isArray(g.msgs || g.messages) ? (g.msgs || g.messages) : Array.of();
    const msgs = rawMsgs.map((m, i) => {
      if (!m || typeof m !== "object") return null;
      const isSys = m.type === "sys" || m.who === "sys";
      const isOwner = !isSys && (m.who === "char" || m.who === "owner" || m.isChar || m.name === owner);
      return {
        id: String(m.id || ("m_" + (i + 1))),
        isSys,
        isOwner,
        name: isOwner ? owner : (pick(m, "name", "user", "sender") || "群成员"),
        role: pick(m, "role", "identity", "rel", "relation", "tag"),
        time: pick(m, "time", "date"),
        t: pick(m, "t", "txt", "text", "msg", "content"),
        tr: pick(m, "tr", "trans", "translation", "cn"),
        revoked: Boolean(m.revoked),
        secret: pick(m, "secret", "revokedSecret", "origin") || pick(g, "revokedSecret", "recalledSecret"),
        unmasked: false,
        voice: m.voice || null,
        voiceOpen: false,
        red: m.red || null,
        img: pick(m, "img", "photo")
      };
    }).filter(Boolean);

    const rawMems = Array.isArray(g.members) ? g.members : Array.of();
    const memMap = new Map();
    memMap.set(owner, { name: owner, role: "机主本人", isOwner: true });
    rawMems.forEach(mm => {
      const nm = typeof mm === "string" ? mm : pick(mm, "name", "user");
      const rl = typeof mm === "object" ? pick(mm, "role", "rel", "relation", "identity") : "";
      if (nm && !memMap.has(nm)) memMap.set(nm, { name: nm, role: rl, isOwner: nm === owner });
    });
    msgs.forEach(m => {
      if (!m.isSys && m.name && !memMap.has(m.name)) memMap.set(m.name, { name: m.name, role: m.role, isOwner: m.isOwner });
    });

    return {
      name: pick(g, "name", "title") || fallbackTitle,
      notice: pick(g, "notice", "desc"),
      redPacket: g.redPacket || null,
      msgs,
      members: Array.from(memMap.values())
    };
  }

  const broG = normGroup(D.broGroup || D.friendGroup || D.friendsGroup, `${owner}的朋友群`);
  const famG = normGroup(D.famGroup || D.familyGroup, `${owner}的家族亲人群`);
  const searchDB = (Array.isArray(D.searchDB || D.searchHistory) ? (D.searchDB || D.searchHistory) : Array.of()).map(s => ({
    kw: pick(s, "kw", "keyword", "tag"),
    date: pick(s, "date", "time"),
    hit: pick(s, "hit", "text", "txt", "content"),
    tr: pick(s, "tr", "trans")
  })).filter(x => x.hit);
  const album = (Array.isArray(D.album) ? D.album : Array.of()).map(a => ({
    em: pick(a, "em", "icon") || "🖼️",
    tit: pick(a, "tit", "title", "name") || "群相册记录",
    desc: pick(a, "desc", "text", "txt"),
    img: pick(a, "img", "url")
  }));

  const st = {
    which: (!broG.msgs.length && famG.msgs.length) ? "fam" : "bro",
    sub: "chat",
    dark: false,
    searchKw: "",
    redModal: null,
    takenRed: {}
  };

  const css = `#prism-stage{padding:0!important;overflow:hidden!important}
.g10-root{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--g-bg);color:var(--g-txt);font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;overflow:hidden}
.g10-light{--g-bg:#EDEDED;--g-hd:#F7F7F7;--g-cd:#FFFFFF;--g-me:#95EC69;--g-met:#111;--g-txt:#191919;--g-mut:#888;--g-ln:#E2E2E2;--g-ac:#07C160;--g-inp:#FFF}
.g10-dark{--g-bg:#111215;--g-hd:#1A1C20;--g-cd:#262930;--g-me:#2B8A3E;--g-met:#F8FAFC;--g-txt:#F1F5F9;--g-mut:#94A3B8;--g-ln:#2A2E37;--g-ac:#07C160;--g-inp:#1E2026}
.g10-top{background:var(--g-hd);border-bottom:1px solid var(--g-ln);padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-shrink:0}
.g10-sw{display:flex;background:var(--g-bg);border-radius:9px;padding:3px;border:1px solid var(--g-ln)}
.g10-sw span{padding:5px 10px;border-radius:7px;font-size:12px;font-weight:800;cursor:pointer;color:var(--g-mut);white-space:nowrap}
.g10-sw span.on{background:var(--g-ac);color:#FFF}
.g10-subnav{background:var(--g-hd);border-bottom:1px solid var(--g-ln);display:grid;grid-template-columns:repeat(4,1fr);text-align:center;font-size:12px;color:var(--g-mut);font-weight:700;flex-shrink:0}
.g10-subnav div{padding:8px 0;cursor:pointer;position:relative}
.g10-subnav div.on{color:var(--g-ac);font-weight:900}
.g10-subnav div.on::after{content:"";position:absolute;left:22%;right:22%;bottom:0;height:2.5px;background:var(--g-ac);border-radius:2px}
.g10-scroll{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 12px 18px}
.g10-sys{text-align:center;font-size:11px;color:var(--g-mut);margin:10px 0;padding:3px 10px}
.g10-row{display:flex;align-items:flex-start;gap:9px;margin-bottom:13px}
.g10-row.me{flex-direction:row-reverse}
.g10-ava{width:38px;height:38px;border-radius:6px;background:linear-gradient(135deg,#3B82F6,#6366F1);color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:14px;flex-shrink:0}
.g10-row.me .g10-ava{background:linear-gradient(135deg,#10B981,#059669)}
.g10-col{max-width:76%;display:flex;flex-direction:column}
.g10-row.me .g10-col{align-items:flex-end}
.g10-name{font-size:11px;color:var(--g-mut);margin-bottom:4px;display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.g10-role{font-size:9.5px;padding:1px 5px;border-radius:4px;background:rgba(59,130,246,.12);color:#3B82F6;font-weight:800}
.g10-role.fam{background:rgba(245,158,11,.14);color:#D97706}
.g10-bub{background:var(--g-cd);color:var(--g-txt);padding:9px 12px;border-radius:8px;font-size:13.8px;line-height:1.58;word-break:break-word;box-shadow:0 1px 2px rgba(0,0,0,.04)}
.g10-row.me .g10-bub{background:var(--g-me);color:var(--g-met)}
.g10-tr{margin-top:5px;padding:4px 7px;border-radius:5px;background:rgba(0,0,0,.06);border-left:2.5px solid var(--g-ac);font-size:11.5px;line-height:1.45}
.g10-rev{background:rgba(128,128,128,.14);color:var(--g-mut);font-size:11.5px;padding:6px 11px;border-radius:8px;text-align:center;margin:8px auto;max-width:88%;cursor:pointer}
.g10-rev-open{background:rgba(244,63,94,.09);border:1px dashed #F43F5E;color:var(--g-txt);text-align:left;padding:9px 11px;border-radius:9px;font-size:12.5px;line-height:1.55;margin:8px 0}
.g10-red{background:linear-gradient(135deg,#FA9D3B,#F58220);color:#FFF;border-radius:8px;padding:10px 12px;width:210px;cursor:pointer;box-shadow:0 2px 6px rgba(245,130,32,.25)}
.g10-red-ft{margin-top:8px;padding-top:5px;border-top:1px solid rgba(255,255,255,.22);font-size:10px;opacity:.9}
.g10-voice{display:inline-flex;align-items:center;gap:6px;cursor:pointer;min-width:90px}
.g10-foot{background:var(--g-hd);border-top:1px solid var(--g-ln);padding:8px 10px;display:flex;gap:7px;align-items:center;flex-shrink:0}
.g10-inp{flex:1;padding:8px 11px;border-radius:7px;border:1px solid var(--g-ln);background:var(--g-inp);color:var(--g-txt);font-size:13px;outline:none}
.g10-send{padding:8px 14px;border-radius:7px;border:none;background:var(--g-ac);color:#FFF;font-size:12.5px;font-weight:800;cursor:pointer;white-space:nowrap}
.g10-card{background:var(--g-cd);border:1px solid var(--g-ln);border-radius:11px;padding:12px;margin-bottom:9px}
.g10-mgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.g10-mitem{background:var(--g-cd);border:1px solid var(--g-ln);border-radius:10px;padding:10px 6px;text-align:center}
.g10-modal{position:absolute;inset:0;background:rgba(0,0,0,.62);z-index:90;display:flex;align-items:center;justify-content:center;padding:18px}
.g10-redbox{background:#FFF;color:#222;width:100%;max-width:320px;border-radius:16px;overflow:hidden;box-shadow:0 12px 30px rgba(0,0,0,.4)}`;

  function curGrp() { return st.which === "fam" ? famG : broG; }

  window.APP10 = {
    setWhich(w) { st.which = w; st.sub = "chat"; P.vibrate(10); draw(); },
    setSub(s) { st.sub = s; P.vibrate(10); draw(); },
    toggleDark() { st.dark = !st.dark; draw(); },
    unmaskRev(mid) {
      const m = curGrp().msgs.find(x => x.id === mid); if (!m) return;
      m.unmasked = true; P.vibrate(20); P.toast("🔓 已破译撤回消息原话");
      P.log(`在「${curGrp().name}」破译了 ${m.name} 撤回的消息：“${m.secret}”`);
      draw();
    },
    toggleVoice(mid) {
      const m = curGrp().msgs.find(x => x.id === mid); if (!m) return;
      m.voiceOpen = !m.voiceOpen; P.vibrate(12); draw();
    },
    openRed(mid) {
      const g = curGrp();
      const m = g.msgs.find(x => x.id === mid);
      const rp = (m && typeof m.red === "object" && m.red) ? m.red : (g.redPacket || { title: "群专属红包", total: "", list: Array.of() });
      st.redModal = Object.assign({ id: mid, sender: m ? m.name : owner }, rp);
      P.vibrate(18); draw();
    },
    grabRed() {
      if (!st.redModal) return;
      st.takenRed[st.redModal.id] = true;
      P.vibrate(25); P.burst("🧧", "rise", 10);
      P.toast(`🧧 已替 ${owner} 点开红包`);
      P.log(`拿着 ${owner} 的手机在「${curGrp().name}」点开了红包「${st.redModal.title}」`);
      draw();
    },
    closeRed() { st.redModal = null; draw(); },
    setSearch(v) { st.searchKw = v; draw(); },
    pickKw(k) { st.searchKw = k; draw(); },
    sendAsOwner() {
      const el = document.getElementById("g10-inp"); if (!el) return;
      const txt = el.value.trim(); if (!txt) { P.toast("输入要发送的消息"); return; }
      const g = curGrp();
      g.msgs.push({ id: "u_" + Date.now(), isSys: false, isOwner: true, name: owner, role: "机主", t: txt, tr: "" });
      P.vibrate(22); P.toast(`💬 已用 ${owner} 的账号发入群聊`);
      P.log(`趁机用 ${owner} 的手机在「${g.name}」里发了一条消息：“${txt}”`);
      draw();
      setTimeout(() => { const sc = document.querySelector(".g10-scroll"); if (sc) sc.scrollTop = sc.scrollHeight; }, 30);
    }
  };

  function renderBody() {
    const g = curGrp();
    const isFam = st.which === "fam";
    if (st.sub === "chat") {
      if (!g.msgs.length) return `<div style="padding:48px 16px;text-align:center;color:var(--g-mut);font-size:13px">暂无当前剧情群聊记录</div>`;
      return (g.notice ? `<div class="g10-card" style="font-size:11.5px;color:var(--g-mut);padding:8px 11px">📢 群公告：${g.notice}</div>` : "") +
        g.msgs.map(m => {
          if (m.isSys) return `<div class="g10-sys">${m.t}</div>`;
          if (m.revoked) {
            return m.unmasked
              ? `<div class="g10-rev-open"><b style="color:#E11D48">🔓 已破译 ${m.name} 撤回的原话：</b><div style="margin-top:4px">${fmtTr(m.secret || "（无撤回记录）", m.tr)}</div></div>`
              : `<div class="g10-rev" onclick="APP10.unmaskRev('${m.id}')">「${m.name}」撤回了一条消息 · <span style="color:#E11D48;font-weight:800">点击破译</span></div>`;
          }
          let inner = "";
          if (m.red) {
            const rp = (typeof m.red === "object") ? m.red : (g.redPacket || { title: "微信红包" });
            inner = `<div class="g10-red" onclick="APP10.openRed('${m.id}')">
              <div style="display:flex;align-items:center;gap:9px"><span style="font-size:26px">🧧</span><div><div style="font-size:13.5px;font-weight:800">${rp.title || rp.note || "微信红包"}</div><div style="font-size:11px;opacity:.9;margin-top:2px">${st.takenRed[m.id] ? "已领取" : "点击查看红包"}</div></div></div>
              <div class="g10-red-ft">微信红包</div>
            </div>`;
          } else if (m.voice) {
            const dur = typeof m.voice === "object" ? (m.voice.dur || "0:08") : m.voice;
            const stt = typeof m.voice === "object" ? (m.voice.stt || m.t) : m.t;
            inner = `<div class="g10-bub g10-voice" onclick="APP10.toggleVoice('${m.id}')"><span>🔊</span><span>${dur}</span><span style="font-size:10.5px;opacity:.65">${m.voiceOpen ? "收起" : "转文字"}</span></div>` +
              (m.voiceOpen ? `<div class="g10-bub" style="margin-top:5px;font-size:12px;opacity:.9">${fmtTr(stt, m.tr)}</div>` : "");
          } else {
            inner = `<div class="g10-bub">${fmtTr(m.t, m.tr)}${m.img ? `<img src="${m.img}" style="max-width:100%;border-radius:6px;margin-top:6px;display:block">` : ""}</div>`;
          }
          return `<div class="g10-row ${m.isOwner ? 'me' : ''}">
            <div class="g10-ava">${m.name.slice(0, 1)}</div>
            <div class="g10-col">
              <div class="g10-name"><span>${m.name}</span>${m.role ? `<span class="g10-role ${isFam ? 'fam' : ''}">${m.role}</span>` : ""}${m.time ? `<span>${m.time}</span>` : ""}</div>
              ${inner}
            </div>
          </div>`;
        }).join("");
    }

    if (st.sub === "members") {
      return `<div class="g10-card" style="font-size:12px;color:var(--g-mut)">${isFam ? `👨👩👧👦 ${owner} 的血缘家人与亲戚` : `🤝 ${owner} 的真实好友 / 死党 / 同伴`}（共 ${g.members.length} 人）</div>
      <div class="g10-mgrid">${g.members.map(mm => `<div class="g10-mitem">
        <div class="g10-ava" style="margin:0 auto 6px;${mm.isOwner ? 'background:linear-gradient(135deg,#10B981,#059669)' : ''}">${mm.name.slice(0, 1)}</div>
        <div style="font-size:12.5px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${mm.name}</div>
        <div style="font-size:10px;color:var(--g-mut);margin-top:2px">${mm.role || "群成员"}</div>
      </div>`).join("")}</div>`;
    }

    if (st.sub === "search") {
      const kw = st.searchKw.trim();
      const hits = searchDB.filter(x => !kw || (x.kw + x.hit).includes(kw));
      const msgHits = kw ? g.msgs.filter(m => !m.isSys && (m.t + m.name).includes(kw)) : Array.of();
      return `<input class="g10-inp" style="width:100%;box-sizing:border-box;margin-bottom:9px" value="${st.searchKw}" oninput="APP10.setSearch(this.value)" placeholder="🔍 搜人名或关键词查聊天记录...">
      ${searchDB.length ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">${searchDB.map(x => `<span onclick="APP10.pickKw('${x.kw}')" style="padding:3px 9px;border-radius:99px;background:var(--g-cd);border:1px solid var(--g-ln);font-size:11px;cursor:pointer">${x.kw}</span>`).join("")}</div>` : ""}
      ${hits.map(h => `<div class="g10-card"><div style="display:flex;justify-content:space-between;font-size:11px;color:var(--g-mut)"><b>#${h.kw}</b><span>${h.date}</span></div><div style="font-size:13px;margin-top:5px;line-height:1.55">${fmtTr(h.hit, h.tr)}</div></div>`).join("")}
      ${msgHits.map(m => `<div class="g10-card"><div style="font-size:11px;color:var(--g-mut)"><b>${m.name}</b> · 当前群聊匹配</div><div style="font-size:13px;margin-top:4px">${fmtTr(m.t, m.tr)}</div></div>`).join("")}
      ${(!hits.length && !msgHits.length) ? `<div style="padding:32px;text-align:center;color:var(--g-mut);font-size:12.5px">暂无匹配聊天记录</div>` : ""}`;
    }

    return album.length ? album.map(a => `<div class="g10-card"><div style="font-size:14px;font-weight:800">${a.em} ${a.tit}</div>${a.desc ? `<div style="font-size:12.5px;color:var(--g-mut);margin-top:5px;line-height:1.5">${a.desc}</div>` : ""}${a.img ? `<img src="${a.img}" style="width:100%;border-radius:8px;margin-top:8px">` : ""}</div>`).join("") : `<div style="padding:40px;text-align:center;color:var(--g-mut);font-size:12.5px">暂无群相册图片</div>`;
  }

  function draw() {
    const g = curGrp();
    P.stage().innerHTML = `<style>${css}</style>
      <div class="g10-root ${st.dark ? 'g10-dark' : 'g10-light'}">
        <div class="g10-top">
          <div class="g10-sw">
            <span class="${st.which === 'bro' ? 'on' : ''}" onclick="APP10.setWhich('bro')">🤝 朋友/兄弟群</span>
            <span class="${st.which === 'fam' ? 'on' : ''}" onclick="APP10.setWhich('fam')">🏠 家族亲人群</span>
          </div>
          <span onclick="APP10.toggleDark()" style="font-size:15px;cursor:pointer">${st.dark ? "☀️" : "🌙"}</span>
        </div>
        <div style="background:var(--g-hd);padding:4px 12px 6px;font-size:12px;font-weight:800;text-align:center;color:var(--g-txt)">${g.name}</div>
        <div class="g10-subnav">
          <div class="${st.sub === 'chat' ? 'on' : ''}" onclick="APP10.setSub('chat')">💬 聊天</div>
          <div class="${st.sub === 'members' ? 'on' : ''}" onclick="APP10.setSub('members')">👥 成员(${g.members.length})</div>
          <div class="${st.sub === 'search' ? 'on' : ''}" onclick="APP10.setSub('search')">🔍 搜记录</div>
          <div class="${st.sub === 'album' ? 'on' : ''}" onclick="APP10.setSub('album')">🖼️ 相册</div>
        </div>
        <div class="g10-scroll">${renderBody()}</div>
        ${st.sub === "chat" ? `<div class="g10-foot">
          <input id="g10-inp" class="g10-inp" placeholder="冒充 ${owner} 在「${g.name}」发消息...">
          <button class="g10-send" onclick="APP10.sendAsOwner()">发送</button>
        </div>` : ""}
        ${st.redModal ? `<div class="g10-modal" onclick="APP10.closeRed()"><div class="g10-redbox" onclick="event.stopPropagation()">
          <div style="background:linear-gradient(135deg,#E14737,#C83226);color:#FDE68A;padding:22px 16px;text-align:center">
            <div style="font-size:13px">${st.redModal.sender} 的红包</div>
            <div style="font-size:16px;font-weight:900;color:#FFF;margin:6px 0">${st.redModal.title || "群专属红包"}</div>
            ${st.redModal.total ? `<div style="font-size:26px;font-weight:900;margin-top:4px">¥ ${st.redModal.total}</div>` : ""}
            ${!st.takenRed[st.redModal.id] ? `<button onclick="APP10.grabRed()" style="margin-top:12px;padding:7px 22px;border-radius:99px;border:none;background:#FDE047;color:#991B1B;font-weight:900;font-size:13px;cursor:pointer">🧧 替${owner}点开</button>` : `<div style="margin-top:10px;font-size:12px;color:#FFF">✅ 已点开查看</div>`}
          </div>
          <div style="padding:12px 14px;font-size:12px;color:#555">
            ${(st.redModal.list || Array.of()).length ? st.redModal.list.map(x => `<div style="padding:5px 0;border-bottom:1px solid #F3F4F6">${x}</div>`).join("") : `<div style="text-align:center;color:#999">等待群成员领取中...</div>`}
          </div>
        </div></div>` : ""}
      </div>`;
  }
  window.__PRISM_RERENDER = draw;
  draw();
};

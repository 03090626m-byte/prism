window.PRISM_MEMO18 = function(P, D) {
  const cName = String(D.charName || "TA"), uName = String(D.userName || "我");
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
    return `${s}<div class="m18-tr">🌐 译：${String(tr).replace(/^(?:🌐\s*)?(?:译[:：]|\[译\]|【译】)\s*/, "")}</div>`;
  }

  function normList(raw, isChar) {
    if (!Array.isArray(raw)) return Array.of();
    return raw.map((it, idx) => {
      if (typeof it === "string") {
        return {
          id: (isChar ? "c_" : "u_") + (idx + 1),
          cat: isChar ? "私密记录" : "随手记",
          pin: false,
          locked: false,
          title: `备忘 #${idx + 1}`,
          time: "近期",
          body: it,
          tr: "",
          todos: Array.of(),
          comment: ""
        };
      }
      if (Array.isArray(it)) {
        return {
          id: String(it.at(0) || ((isChar ? "c_" : "u_") + (idx + 1))),
          cat: String(it.at(1) || (isChar ? "记录" : "日常")),
          pin: false,
          locked: Boolean(it.at(5)),
          title: String(it.at(2) || `备忘 #${idx + 1}`),
          time: String(it.at(3) || "近期"),
          body: String(it.at(4) || ""),
          tr: "",
          todos: Array.of(),
          comment: String(it.at(6) || "")
        };
      }
      if (!it || typeof it !== "object") return null;
      const rawTodos = it.todos || it.tasks || it.checklist || Array.of();
      const todos = (Array.isArray(rawTodos) ? rawTodos : Array.of()).map(td => typeof td === "string"
        ? { t: td, d: false }
        : { t: pick(td, "t", "text", "txt", "title", "name"), d: Boolean(td.d || td.done || td.checked) }
      ).filter(x => x.t);
      return {
        id: String(it.id || ((isChar ? "c_" : "u_") + (idx + 1))),
        cat: pick(it, "cat", "folder", "tag", "type") || (isChar ? "备忘" : "日常"),
        pin: Boolean(it.pin || it.pinned),
        locked: Boolean(it.locked || it.lock),
        title: pick(it, "title", "tit", "name") || `备忘 #${idx + 1}`,
        time: pick(it, "time", "date") || "近期",
        body: pick(it, "body", "content", "text", "txt", "desc", "secret"),
        tr: pick(it, "tr", "trans", "translation", "cn"),
        todos: todos,
        comment: pick(it, "comment", "note", "reply")
      };
    }).filter(Boolean);
  }

  const rawUser = D.userNotes || D.userMemos || D.myNotes || D.myMemos || (D.defaultMode !== "char" ? (D.notes || D.memos) : Array.of());
  const rawChar = D.charDiaries || D.diaries || D.hisDiaries || D.charNotes || D.charMemos || D.hisNotes || D.hisMemos || D.secretDiaries || D.secretNotes || (D.defaultMode === "char" ? (D.notes || D.memos) : Array.of());

  const userList = normList(rawUser, false);
  const charList = normList(rawChar, true);

  const st = {
    mode: (D.defaultMode === "char" || (!userList.length && charList.length)) ? "char" : "user",
    skin: "light", // light | dark | paper
    cat: "全部",
    search: "",
    charUnlocked: !charList.some(x => x.locked),
    unlockedIds: {},
    openId: null,
    composerOpen: false,
    cmtDraft: {}
  };

  const css = `#prism-stage{padding:0!important;overflow:hidden!important}
.m18-root{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--m-bg);color:var(--m-txt);font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;overflow:hidden}
.m18-light{--m-bg:#F4F5F7;--m-card:#FFFFFF;--m-sub:#F8F9FA;--m-txt:#18181B;--m-mut:#71717A;--m-line:#E4E4E7;--m-acc:#EAB308;--m-acc2:#CA8A04}
.m18-dark{--m-bg:#0F1117;--m-card:#181B24;--m-sub:#202430;--m-txt:#F4F4F5;--m-mut:#9CA3AF;--m-line:#272B36;--m-acc:#F59E0B;--m-acc2:#FBBF24}
.m18-paper{--m-bg:#F5EFE6;--m-card:#FFFDF8;--m-sub:#EFE7DA;--m-txt:#2C241B;--m-mut:#7C6E5D;--m-line:#E2D6C3;--m-acc:#B45309;--m-acc2:#92400E}
.m18-top{background:var(--m-card);border-bottom:1px solid var(--m-line);padding:10px 13px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-shrink:0}
.m18-sw{display:flex;background:var(--m-sub);border-radius:10px;padding:3px;border:1px solid var(--m-line)}
.m18-sw span{padding:5px 11px;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;color:var(--m-mut)}
.m18-sw span.on{background:var(--m-acc);color:#FFF}
.m18-btn{padding:5px 10px;border-radius:8px;border:1px solid var(--m-line);background:var(--m-sub);color:var(--m-txt);font-size:11.5px;font-weight:800;cursor:pointer}
.m18-bar{background:var(--m-card);padding:8px 13px;border-bottom:1px solid var(--m-line);flex-shrink:0}
.m18-sinp{width:100%;box-sizing:border-box;padding:7px 11px;border-radius:10px;border:1px solid var(--m-line);background:var(--m-sub);color:var(--m-txt);font-size:12.5px;outline:none}
.m18-cats{display:flex;gap:6px;overflow-x:auto;margin-top:8px;padding-bottom:2px}
.m18-cat{padding:4px 10px;border-radius:99px;font-size:11px;font-weight:800;background:var(--m-sub);color:var(--m-mut);border:1px solid var(--m-line);white-space:nowrap;cursor:pointer}
.m18-cat.on{background:var(--m-acc);color:#FFF;border-color:var(--m-acc)}
.m18-scroll{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:10px 12px 24px}
.m18-card{background:var(--m-card);border:1px solid var(--m-line);border-radius:14px;padding:13px;margin-bottom:10px;box-shadow:0 2px 6px rgba(0,0,0,.03)}
.m18-card.pin{border-color:var(--m-acc)}
.m18-hd{display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px}
.m18-tit{font-size:14.5px;font-weight:900;line-height:1.4;color:var(--m-txt)}
.m18-meta{font-size:11px;color:var(--m-mut);margin-bottom:8px;display:flex;gap:8px;align-items:center}
.m18-tag{padding:1px 6px;border-radius:5px;background:var(--m-sub);border:1px solid var(--m-line);font-size:10px;font-weight:700;color:var(--m-acc2)}
.m18-body{font-size:13.5px;line-height:1.68;color:var(--m-txt);white-space:pre-wrap;word-break:break-word}
.m18-tr{margin-top:6px;padding:6px 8px;border-radius:6px;background:rgba(59,130,246,.08);border-left:2.5px solid #3B82F6;font-size:11.5px;line-height:1.5}
.m18-lockbox{padding:16px 12px;border-radius:10px;background:var(--m-sub);border:1px dashed var(--m-line);text-align:center;cursor:pointer}
.m18-todo{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:8px;background:var(--m-sub);margin-top:6px;font-size:12.5px;cursor:pointer}
.m18-todo.done{text-decoration:line-through;opacity:.55}
.m18-cmtbox{margin-top:10px;padding-top:9px;border-top:1px dashed var(--m-line)}
.m18-modal{position:absolute;inset:0;background:rgba(0,0,0,.58);z-index:90;display:flex;align-items:flex-end}
.m18-sheet{background:var(--m-card);color:var(--m-txt);width:100%;border-radius:16px 16px 0 0;padding:14px;max-height:82%;overflow-y:auto}`;

  window.APP18 = {
    setMode(m) { st.mode = m; st.cat = "全部"; st.search = ""; P.vibrate(12); draw(); },
    nextSkin() {
      const order = Array.of("light", "paper", "dark");
      st.skin = order.at((order.indexOf(st.skin) + 1) % order.length);
      P.vibrate(10); draw();
    },
    setCat(c) { st.cat = c; draw(); },
    setSearch(v) { st.search = v; draw(); },
    unlockAll() {
      st.charUnlocked = true;
      P.vibrate(25); P.toast(`🔓 已解锁查看 ${cName} 的备忘录`);
      P.log(`解锁查看了 ${cName} 的备忘录记录`);
      draw();
    },
    unlockOne(id) {
      st.unlockedIds[id] = true;
      const it = charList.find(x => x.id === id);
      P.vibrate(20); P.toast("🔓 已解锁该条加密备忘");
      if (it) P.log(`解锁查看了 ${cName} 的加密备忘《${it.title}》`);
      draw();
    },
    togglePin(id) {
      const list = st.mode === "char" ? charList : userList;
      const it = list.find(x => x.id === id); if (!it) return;
      it.pin = !it.pin; P.vibrate(12); draw();
    },
    toggleTodo(id, ti) {
      const list = st.mode === "char" ? charList : userList;
      const it = list.find(x => x.id === id); const td = it && it.todos.at(ti); if (!td) return;
      td.d = !td.d; P.vibrate(12);
      P.log(`在备忘录《${it.title}》中${td.d ? "勾选完成" : "取消勾选"}了待办：「${td.t}」`);
      draw();
    },
    saveComment(id) {
      const el = document.getElementById("m18-c-" + id); if (!el) return;
      const val = el.value.trim(); if (!val) { P.toast("写点批注再保存吧"); return; }
      const list = st.mode === "char" ? charList : userList;
      const it = list.find(x => x.id === id); if (!it) return;
      it.comment = val; P.vibrate(18); P.toast("✒️ 批注已保存");
      P.log(`在 ${st.mode === "char" ? cName : uName} 的备忘录《${it.title}》下写下批注：“${val}”`);
      draw();
    },
    openComposer() { st.composerOpen = true; draw(); },
    closeComposer() { st.composerOpen = false; draw(); },
    addNote() {
      const tit = (document.getElementById("m18-n-tit")?.value || "").trim();
      const cat = (document.getElementById("m18-n-cat")?.value || "").trim() || "随手记";
      const body = (document.getElementById("m18-n-body")?.value || "").trim();
      const todoRaw = (document.getElementById("m18-n-todo")?.value || "").trim();
      if (!tit && !body) { P.toast("请填写标题或内容"); return; }
      const todos = todoRaw ? todoRaw.split(/[，,;\n]+/).map(s => s.trim()).filter(Boolean).map(t => ({ t, d: false })) : Array.of();
      const target = st.mode === "char" ? charList : userList;
      target.unshift({
        id: "new_" + Date.now(), cat, pin: false, locked: false,
        title: tit || "新建备忘", time: "刚刚", body, tr: "", todos, comment: ""
      });
      st.composerOpen = false; P.vibrate(20); P.toast("✅ 已新建备忘");
      P.log(`在备忘录新建了一条记录《${tit || "新建备忘"}》：${body}`);
      draw();
    },
    delNote(id) {
      const list = st.mode === "char" ? charList : userList;
      const idx = list.findIndex(x => x.id === id);
      if (idx !== -1) { list.splice(idx, 1); P.toast("🗑️ 已删除"); draw(); }
    }
  };

  function draw() {
    const isChar = st.mode === "char";
    const list = isChar ? charList : userList;
    const cats = Array.of("全部").concat(Array.from(new Set(list.map(x => x.cat).filter(Boolean))));
    const kw = st.search.trim().toLowerCase();
    const shown = list.filter(x => {
      const okCat = (st.cat === "全部" || x.cat === st.cat);
      const okKw = !kw || (x.title + x.body + x.cat).toLowerCase().includes(kw);
      return okCat && okKw;
    }).sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0));

    let contentHtml = "";
    if (isChar && !st.charUnlocked && list.length > 0) {
      contentHtml = `<div style="margin:36px 12px;padding:28px 18px;border-radius:18px;background:var(--m-card);border:1px solid var(--m-line);text-align:center">
        <div style="font-size:38px;margin-bottom:10px">🔐</div>
        <b style="font-size:15px">${cName} 的私密备忘录已锁定</b>
        <div style="font-size:12px;color:var(--m-mut);margin:6px 0 16px">共收录 ${list.length} 条当前剧情相关记录</div>
        <button onclick="APP18.unlockAll()" style="padding:10px 24px;border-radius:99px;border:none;background:var(--m-acc);color:#FFF;font-size:13px;font-weight:900;cursor:pointer">🔓 解锁查看</button>
      </div>`;
    } else if (!shown.length) {
      contentHtml = `<div style="padding:48px 16px;text-align:center;color:var(--m-mut);font-size:13px">暂无相关备忘记录<br><span style="font-size:11.5px;opacity:.75">点右上角 ＋ 可随时新建</span></div>`;
    } else {
      contentHtml = shown.map(it => {
        const isLockedItem = isChar && it.locked && !st.unlockedIds[it.id];
        return `<div class="m18-card ${it.pin ? 'pin' : ''}">
          <div class="m18-hd">
            <div class="m18-tit">${it.pin ? "📌 " : ""}${it.title}</div>
            <div style="display:flex;gap:5px;flex-shrink:0">
              <span onclick="APP18.togglePin('${it.id}')" style="cursor:pointer;font-size:13px" title="置顶">${it.pin ? "📌" : "📍"}</span>
              <span onclick="APP18.delNote('${it.id}')" style="cursor:pointer;font-size:12px;opacity:.6" title="删除">✕</span>
            </div>
          </div>
          <div class="m18-meta"><span class="m18-tag">${it.cat}</span><span>${it.time}</span></div>
          ${isLockedItem ? `<div class="m18-lockbox" onclick="APP18.unlockOne('${it.id}')">🔒 加密记录 · 点击解锁查看全文</div>` : `
            ${it.body ? `<div class="m18-body">${fmtTr(it.body, it.tr)}</div>` : ""}
            ${it.todos.length ? `<div style="margin-top:8px">${it.todos.map((td, ti) => `<div class="m18-todo ${td.d ? 'done' : ''}" onclick="APP18.toggleTodo('${it.id}',${ti})"><span>${td.d ? "☑️" : "⬜"}</span><span>${td.t}</span></div>`).join("")}</div>` : ""}
            <div class="m18-cmtbox">
              ${it.comment ? `<div style="font-size:12px;color:var(--m-acc2);margin-bottom:6px;font-weight:700">✒️ 批注：${it.comment}</div>` : ""}
              <div style="display:flex;gap:6px">
                <input id="m18-c-${it.id}" class="m18-sinp" style="padding:6px 9px;font-size:11.5px" placeholder="写一行备忘批注或留言...">
                <button class="m18-btn" style="background:var(--m-acc);color:#FFF;border-color:var(--m-acc)" onclick="APP18.saveComment('${it.id}')">保存</button>
              </div>
            </div>
          `}
        </div>`;
      }).join("");
    }

    P.stage().innerHTML = `<style>${css}</style>
      <div class="m18-root m18-${st.skin}">
        <div class="m18-top">
          <div class="m18-sw">
            <span class="${!isChar ? 'on' : ''}" onclick="APP18.setMode('user')">📝 ${uName}</span>
            <span class="${isChar ? 'on' : ''}" onclick="APP18.setMode('char')">🔐 ${cName}</span>
          </div>
          <div style="display:flex;gap:6px">
            <button class="m18-btn" onclick="APP18.nextSkin()">🎨</button>
            <button class="m18-btn" style="background:var(--m-acc);color:#FFF;border-color:var(--m-acc)" onclick="APP18.openComposer()">＋ 新建</button>
          </div>
        </div>
        <div class="m18-bar">
          <input class="m18-sinp" value="${st.search}" oninput="APP18.setSearch(this.value)" placeholder="🔍 搜索备忘录标题或内容...">
          <div class="m18-cats">${cats.map(c => `<span class="m18-cat ${st.cat === c ? 'on' : ''}" onclick="APP18.setCat('${c}')">${c}</span>`).join("")}</div>
        </div>
        <div class="m18-scroll">${contentHtml}</div>
        ${st.composerOpen ? `<div class="m18-modal" onclick="APP18.closeComposer()"><div class="m18-sheet" onclick="event.stopPropagation()">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><span onclick="APP18.closeComposer()" style="font-size:13px;color:var(--m-mut);cursor:pointer">取消</span><b>新建备忘</b><button class="m18-btn" style="background:var(--m-acc);color:#FFF;border-color:var(--m-acc)" onclick="APP18.addNote()">保存</button></div>
          <input id="m18-n-tit" class="m18-sinp" style="margin-bottom:7px" placeholder="标题">
          <input id="m18-n-cat" class="m18-sinp" style="margin-bottom:7px" placeholder="分类（如：日常 / 工作 / 重要）">
          <textarea id="m18-n-body" rows="4" class="m18-sinp" style="margin-bottom:7px" placeholder="记录内容..."></textarea>
          <input id="m18-n-todo" class="m18-sinp" placeholder="可选待办清单（用逗号隔开）">
        </div></div>` : ""}
      </div>`;
  }

  window.__PRISM_RERENDER = draw;
  draw();
};

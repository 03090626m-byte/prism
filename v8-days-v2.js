window.PRISM_V8 = window.PRISM_V8 || {};

window.PRISM_V8[39] = function(P, D) {
  const cName = D.charName || "他", uName = D.userName || "我";
  const WEEKDAYS = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  const ICONS = ["✨", "💞", "🎂", "✈️", "💍", "🐱", "🎵", "🎆", "🌿"];
  const THEMES = [
    { id: "wood", name: "经典原木", bg: "repeating-linear-gradient(90deg,#7E4E2D 0px,#7E4E2D 24px,#724425 25px,#855331 48px)", nav: "linear-gradient(180deg,#1676C4 0%,#0E5DA0 100%)" },
    { id: "sakura", name: "樱花粉木", bg: "repeating-linear-gradient(90deg,#D48C9E 0px,#D48C9E 24px,#C67B8E 25px,#DC96A8 48px)", nav: "linear-gradient(180deg,#DB2777 0%,#9D174D 100%)" },
    { id: "walnut", name: "暗夜胡桃", bg: "repeating-linear-gradient(90deg,#2C221E 0px,#2C221E 24px,#221916 25px,#352A25 48px)", nav: "linear-gradient(180deg,#374151 0%,#111827 100%)" },
    { id: "morandi", name: "莫兰迪紫", bg: "repeating-linear-gradient(90deg,#4A3E5C 0px,#4A3E5C 24px,#3D324D 25px,#56486B 48px)", nav: "linear-gradient(180deg,#7E6B9E 0%,#5E4F78 100%)" }
  ];

  // 从剧情字段或备注中提取剧情当前日期（不再死用现实系统时间）
  function getStoryToday(rawList) {
    const cands = [D.curDate, D.today, D.storyDate, ...(rawList || []).map(x => x && (x.note || x.desc))];
    for (const s of cands) {
      if (!s) continue;
      const m = String(s).match(/(?:当前日期|今日|今天)[：:\s]*(\d{4})[-./年](\d{1,2})[-./月](\d{1,2})/);
      if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
      if (s === D.curDate || s === D.today || s === D.storyDate) {
        const m2 = String(s).match(/(\d{4})[-./年](\d{1,2})[-./月](\d{1,2})/);
        if (m2) return new Date(+m2[1], +m2[2] - 1, +m2[3]);
      }
    }
    return null;
  }

  function calcDaysInfo(dateStr, incStart, storyToday) {
    const m = String(dateStr || "").match(/(\d{4})[-./年](\d{1,2})[-./月](\d{1,2})/);
    if (!m) return null;
    const y = +m[1], mo = +m[2] - 1, d = +m[3];
    const target = new Date(y, mo, d);
    const wd = WEEKDAYS[target.getDay()] || "";
    const fmtDate = `${y}-${String(m[2]).padStart(2, "0")}-${String(m[3]).padStart(2, "0")} ${wd}`;
    if (!storyToday) return { isUp: null, days: null, fmtDate };
    const diff = Math.round((target.getTime() - storyToday.getTime()) / 86400000);
    if (diff >= 0) return { isUp: false, days: diff, fmtDate };
    return { isUp: true, days: Math.abs(diff) + (incStart ? 1 : 0), fmtDate };
  }

  const rawList = Array.isArray(D.daysList || D.countdowns || D.items) ? (D.daysList || D.countdowns || D.items) : [];
  const storyToday = getStoryToday(rawList);

  const list = rawList.length ? rawList.map((it, i) => {
    const inc = it.incStart !== undefined ? Boolean(it.incStart) : true;
    const calc = calcDaysInfo(it.date || it.targetDate, inc, storyToday);
    const hasExplicitDays = it.days !== undefined && it.days !== null && !isNaN(Number(it.days));
    const isUp = (calc && calc.isUp !== null) ? calc.isUp : (it.type === "up" || it.type === "countup" || Boolean(it.isPast));
    const daysVal = hasExplicitDays ? Math.abs(Number(it.days)) : ((calc && calc.days !== null) ? calc.days : 0);
    const fmtD = calc ? calc.fmtDate : (it.date || "纪念日");
    return {
      id: it.id || ("dm_" + (i + 1)),
      title: String(it.title || it.name || `纪念日 #${i + 1}`),
      rawDate: String(it.date || it.targetDate || "2026-01-01").slice(0, 10),
      fmtDate: fmtD,
      days: daysVal,
      isUp: isUp,
      pin: Boolean(it.pin || i === 0),
      cat: it.cat || "纪念日",
      icon: it.icon || "✨",
      highlight: Boolean(it.highlight),
      repeat: it.repeat || "不重复",
      incStart: inc,
      img: it.img || it.photo || "",
      note: it.note || it.desc || ""
    };
  }) : [
    { id: "dm_1", title: `和${cName}在一起第`, rawDate: "2025-12-16", fmtDate: "2025-12-16 星期二", days: 365, isUp: true, pin: true, cat: "纪念日", icon: "✨", highlight: true, repeat: "不重复", incStart: true, img: "", note: "从这一天起，所有平凡的日子都有了刻度。" }
  ];

  const st = { view: "home", curCat: "全部", themeIdx: 0, curId: (list.find(x => x.pin) || list[0]).id, editId: null, imgInpOpen: false, noteInpOpen: false, draft: {} };

  const css = `#prism-stage{padding-bottom:0!important}#prism-stage>div{min-height:100%!important;height:max-content!important}
.dm-shell{min-height:100%;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;display:flex;flex-direction:column;padding-bottom:68px;transition:background .3s}
.dm-birch{min-height:100%;background:repeating-linear-gradient(90deg,#D8B084 0px,#D8B084 28px,#CCA172 29px,#DFBA8E 56px);font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;display:flex;flex-direction:column;padding-bottom:68px}
.dm-nav{color:#FFF;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;box-shadow:0 2px 6px rgba(0,0,0,.25);z-index:10}
.dm-nbtn{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.3);color:#FFF;border-radius:7px;padding:4px 10px;font-size:12px;font-weight:700;cursor:pointer}
.dm-paper{margin:12px 10px 0;background:#F9F9FB;border-radius:10px 10px 12px 12px;box-shadow:0 6px 20px rgba(0,0,0,.35);position:relative;padding:18px 12px 14px;border-top:4px solid #D1D5DB}
.dm-clip{position:absolute;top:-10px;left:50%;transform:translateX(-50%);width:130px;height:18px;background:linear-gradient(180deg,#E5E7EB,#9CA3AF);border-radius:0 0 10px 10px;border:1px solid #6B7280;box-shadow:0 2px 5px rgba(0,0,0,.3)}
.dm-hero{display:flex;justify-content:space-between;align-items:center;padding:8px 4px 14px;border-bottom:1px solid #E5E7EB;margin-bottom:10px;cursor:pointer}
.dm-hero-num{font-size:46px;font-weight:900;color:#111827;line-height:1;letter-spacing:-1px}
.dm-days-pill{background:#EF4444;color:#FFF;font-size:9.5px;font-weight:900;padding:2px 6px;border-radius:5px;vertical-align:top;margin-left:3px}
.dm-row{background:#FFF;border:1px solid #E5E7EB;border-radius:9px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;overflow:hidden;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.04)}
.dm-row.hi{border:1.5px solid #F59E0B;background:#FFFBEB;box-shadow:0 2px 8px rgba(245,158,11,.15)}
.dm-row-tit{padding:11px 12px;font-size:13.5px;font-weight:600;color:#1F2937;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dm-badge{display:flex;align-items:stretch;height:42px;color:#FFF;font-weight:800}
.dm-bnum{padding:0 12px;display:flex;align-items:center;justify-content:center;font-size:18px;min-width:54px}
.dm-bunit{padding:0 10px;display:flex;align-items:center;justify-content:center;font-size:12px}
.dm-blue .dm-bnum{background:#5B9BD5}.dm-blue .dm-bunit{background:#2F6DB0}
.dm-orange .dm-bnum{background:#F59E0B}.dm-orange .dm-bunit{background:#D97706}
.dm-photo-card{width:268px;height:268px;margin:18px auto 14px;border-radius:12px;background:linear-gradient(135deg,#3A3648,#1E1B29);background-size:cover;background-position:center;box-shadow:0 10px 28px rgba(0,0,0,.35);position:relative;display:flex;flex-direction:column;justify-content:space-between;align-items:center;padding:18px 14px;color:#FFF;overflow:hidden;cursor:pointer}
.dm-photo-card::before{content:"";position:absolute;inset:0;background:rgba(0,0,0,.22);pointer-events:none}
.dm-photo-num{font-size:70px;font-weight:300;font-family:Georgia,serif;color:rgba(255,255,255,.92);text-shadow:0 4px 16px rgba(0,0,0,.45);z-index:2;line-height:1}
.dm-act-pill{background:#F59E0B;color:#FFF;border:none;border-radius:99px;padding:7px 13px;font-size:11.5px;font-weight:800;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.2)}
.dm-act-cir{width:34px;height:34px;border-radius:50%;background:rgba(217,119,6,.88);color:#FFF;border:none;font-size:15px;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.2)}
.dm-form-row{background:#FFF;border-bottom:1px solid #E5E7EB;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#1F2937}
.dm-inp{border:none;outline:none;font-size:13px;color:#1D4ED8;font-weight:700;text-align:right;background:transparent}
.dm-tabbar{position:fixed;bottom:48px;left:0;right:0;background:rgba(249,249,251,.96);backdrop-filter:blur(8px);border-top:1px solid #E5E7EB;display:grid;grid-template-columns:repeat(4,1fr);padding:5px 0;z-index:80}
.dm-titem{display:flex;flex-direction:column;align-items:center;font-size:10px;color:#6B7280;font-weight:700;cursor:pointer;gap:2px}
.dm-titem.on{color:#1676C4;font-weight:900}`;

  window.APP39 = {
    setView(v) { st.view = v; P.vibrate(10); draw(); },
    setCat(c) { st.curCat = c; P.vibrate(10); draw(); },
    setTheme(i) { st.themeIdx = i; P.vibrate(12); P.toast(`🎨 已切换为「${THEMES[i].name}」`); draw(); },
    openDetail(id) { st.curId = id; st.view = "detail"; st.imgInpOpen = false; st.noteInpOpen = false; draw(); },
    goHome() { st.view = "home"; draw(); },
    openEdit(id) {
      st.editId = id || null;
      const it = id ? list.find(x => x.id === id) : null;
      st.draft = it ? Object.assign({}, it) : { title: "", rawDate: "2026-12-31", cat: "纪念日", icon: "✨", highlight: false, repeat: "不重复", pin: true, incStart: true, img: "", note: "" };
      st.view = "edit"; draw();
    },
    pickIcon(ic) { st.draft.icon = ic; P.vibrate(8); draw(); },
    saveEdit() {
      const tit = (document.getElementById("dm-e-tit").value || "").trim();
      const dt = document.getElementById("dm-e-date").value || "2026-12-31";
      const cat = document.getElementById("dm-e-cat").value || "纪念日";
      const rep = document.getElementById("dm-e-rep").value || "不重复";
      const pin = document.getElementById("dm-e-pin").checked;
      const hi = document.getElementById("dm-e-hi").checked;
      const inc = document.getElementById("dm-e-inc").checked;
      const img = (document.getElementById("dm-e-img").value || "").trim();
      if (!tit) { P.toast("请填写事件名称"); return; }
      const baseToday = storyToday || new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
      const calc = calcDaysInfo(dt, inc, baseToday) || { isUp: false, days: 0, fmtDate: dt };
      if (pin) list.forEach(x => x.pin = false);
      if (st.editId) {
        const target = list.find(x => x.id === st.editId);
        if (target) Object.assign(target, { title: tit, rawDate: dt, fmtDate: calc.fmtDate, days: calc.days, isUp: calc.isUp, cat, icon: st.draft.icon || "✨", highlight: hi, repeat: rep, pin, incStart: inc, img });
      } else {
        const nid = "dm_" + Date.now();
        list.unshift({ id: nid, title: tit, rawDate: dt, fmtDate: calc.fmtDate, days: calc.days, isUp: calc.isUp, cat, icon: st.draft.icon || "✨", highlight: hi, repeat: rep, pin, incStart: inc, img, note: "" });
        st.curId = nid;
      }
      P.vibrate(25); P.toast("✅ 已保存事件！");
      P.log(`在 Days Matter 倒数日${st.editId ? "编辑" : "新增"}了「${st.draft.icon || "✨"} ${tit}」（${calc.fmtDate}，${calc.isUp ? "已经" : "还有"} ${calc.days} 天）${img ? `，并绑定了照片直链：${img}` : ""}`);
      st.view = "home"; draw();
    },
    delEvent(id) {
      if (list.length <= 1) { P.toast("至少保留一条纪念日哦"); return; }
      const idx = list.findIndex(x => x.id === id);
      if (idx !== -1) {
        const rm = list.splice(idx, 1)[0];
        if (rm.pin && list[0]) list[0].pin = true;
        P.toast(`🗑️ 已删除「${rm.title}」`);
        st.view = "home"; draw();
      }
    },
    toggleImgInp() { st.imgInpOpen = !st.imgInpOpen; st.noteInpOpen = false; draw(); },
    toggleNoteInp() { st.noteInpOpen = !st.noteInpOpen; st.imgInpOpen = false; draw(); },
    saveImg() {
      const url = (document.getElementById("dm-d-img").value || "").trim();
      const it = list.find(x => x.id === st.curId);
      if (!it || !url) return;
      it.img = url; st.imgInpOpen = false;
      P.vibrate(20); P.toast("🖼️ 照片已更新并写入永久同步回执！");
      P.log(`【倒数日装扮永久同步指令】为「${it.title}」绑定了背景照片直链：${url}`, true);
      draw();
    },
    saveNote() {
      const nt = (document.getElementById("dm-d-note").value || "").trim();
      const it = list.find(x => x.id === st.curId);
      if (!it) return;
      it.note = nt; st.noteInpOpen = false;
      P.vibrate(20); P.toast("✒️ 纪念日寄语已保存！");
      if (nt) P.log(`在 Days Matter 为「${it.title}」写下纪念日寄语：“${nt}”`);
      draw();
    },
    togglePin(id) {
      list.forEach(x => x.pin = (x.id === id));
      const it = list.find(x => x.id === id);
      P.vibrate(20); P.toast(`📌 已将「${it.title}」置顶！`);
      P.log(`在 Days Matter 置顶了「${it.title}」（${it.isUp ? "已经" : "还有"} ${it.days} 天）`);
      draw();
    },
    shareCard() {
      const it = list.find(x => x.id === st.curId);
      P.vibrate(20); P.burst("💌", "rise", 10);
      P.toast("📤 已生成纪念日分享卡片并写入回执！");
      P.log(`将 Days Matter 纪念日卡片「${it.icon} ${it.title} · ${it.days}天（${it.fmtDate}）」分享给了 ${cName}`);
    }
  };

  function tabBarHtml() {
    if (st.view === "detail" || st.view === "edit") return "";
    return `<div class="dm-tabbar">
      <div class="dm-titem ${st.view === 'home' ? 'on' : ''}" onclick="APP39.setView('home')"><span style="font-size:16px">📅</span><span>倒数日</span></div>
      <div class="dm-titem ${st.view === 'books' ? 'on' : ''}" onclick="APP39.setView('books')"><span style="font-size:16px">📖</span><span>倒数本</span></div>
      <div class="dm-titem ${st.view === 'timeline' ? 'on' : ''}" onclick="APP39.setView('timeline')"><span style="font-size:16px">🪐</span><span>时光轴</span></div>
      <div class="dm-titem ${st.view === 'theme' ? 'on' : ''}" onclick="APP39.setView('theme')"><span style="font-size:16px">🎨</span><span>换皮肤</span></div>
    </div>`;
  }

  function draw() {
    const th = THEMES[st.themeIdx];
    const hero = list.find(x => x.pin) || list[0];
    if (st.view === "home") {
      P.stage().innerHTML = `<style>${css}</style><div class="dm-shell" style="background:${th.bg}"><div class="dm-nav" style="background:${th.nav}"><button class="dm-nbtn" onclick="APP39.setView('books')">☰ 倒数本</button><b style="font-size:16px;letter-spacing:.3px">Days Matter</b><div style="display:flex;gap:6px"><button class="dm-nbtn" onclick="APP39.openDetail('${hero.id}')">📷</button><button class="dm-nbtn" onclick="APP39.openEdit(null)">＋</button></div></div><div class="dm-paper"><div class="dm-clip"></div><div class="dm-hero" onclick="APP39.openDetail('${hero.id}')"><div><div style="font-size:17px;font-weight:800;color:#111827">${hero.icon} ${hero.title}</div><div style="font-size:11.5px;color:#6B7280;margin-top:4px">${hero.isUp ? "起始日" : "目标日"}: ${hero.fmtDate}</div></div><div style="display:flex;align-items:flex-start"><span class="dm-hero-num">${hero.days}</span><span class="dm-days-pill">Days</span></div></div><div>${list.map(it => `<div class="dm-row ${it.highlight ? 'hi' : ''}" onclick="APP39.openDetail('${it.id}')"><div class="dm-row-tit">${it.icon} ${it.title}</div><div class="dm-badge ${it.isUp ? 'dm-orange' : 'dm-blue'}"><div class="dm-bnum">${it.days}</div><div class="dm-bunit">天</div></div></div>`).join("")}</div></div>${tabBarHtml()}</div>`;
    } else if (st.view === "books") {
      const cats = ["全部", "纪念日", "生日", "约定", "生活"];
      const filtered = st.curCat === "全部" ? list : list.filter(x => x.cat === st.curCat);
      P.stage().innerHTML = `<style>${css}</style><div class="dm-shell" style="background:${th.bg}"><div class="dm-nav" style="background:${th.nav}"><span style="font-size:12px;opacity:.85">共 ${list.length} 个日子</span><b style="font-size:15.5px">倒数本分类</b><button class="dm-nbtn" onclick="APP39.openEdit(null)">＋ 新建</button></div><div class="dm-paper"><div class="dm-clip"></div><div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:10px;margin-bottom:8px;border-bottom:1px solid #E5E7EB">${cats.map(c => `<span onclick="APP39.setCat('${c}')" style="padding:4px 10px;border-radius:99px;font-size:11.5px;font-weight:800;white-space:nowrap;cursor:pointer;background:${st.curCat === c ? '#1676C4' : '#E5E7EB'};color:${st.curCat === c ? '#FFF' : '#374151'}">${c}</span>`).join("")}</div>${filtered.map(it => `<div class="dm-row ${it.highlight ? 'hi' : ''}" onclick="APP39.openDetail('${it.id}')"><div class="dm-row-tit">${it.icon} ${it.title} <span style="font-size:10px;color:#9CA3AF;margin-left:4px">[${it.cat}]</span></div><div class="dm-badge ${it.isUp ? 'dm-orange' : 'dm-blue'}"><div class="dm-bnum">${it.days}</div><div class="dm-bunit">天</div></div></div>`).join("")}</div>${tabBarHtml()}</div>`;
    } else if (st.view === "timeline") {
      const sorted = list.slice().sort((a, b) => a.rawDate.localeCompare(b.rawDate));
      P.stage().innerHTML = `<style>${css}</style><div class="dm-shell" style="background:${th.bg}"><div class="dm-nav" style="background:${th.nav}"><span style="font-size:12px;opacity:.85">${cName} × ${uName}</span><b style="font-size:15.5px">双人时光轴</b><button class="dm-nbtn" onclick="APP39.openEdit(null)">＋</button></div><div class="dm-paper"><div class="dm-clip"></div><div style="border-left:2px solid #5B9BD5;margin-left:8px;padding-left:14px;display:flex;flex-direction:column;gap:12px">${sorted.map(it => `<div onclick="APP39.openDetail('${it.id}')" style="position:relative;background:#FFF;border:1px solid #E5E7EB;border-radius:10px;padding:10px 12px;cursor:pointer"><span style="position:absolute;left:-21px;top:14px;width:10px;height:10px;border-radius:50%;background:${it.isUp ? '#F59E0B' : '#2F6DB0'};border:2px solid #FFF"></span><div style="display:flex;justify-content:space-between;font-size:11px;color:#6B7280"><span>${it.fmtDate}</span><b style="color:${it.isUp ? '#D97706' : '#2F6DB0'}">${it.isUp ? "已过 " : "还有 "}${it.days} 天</b></div><div style="font-size:13.5px;font-weight:800;color:#111827;margin-top:3px">${it.icon} ${it.title}</div>${it.note ? `<div style="font-size:11.5px;color:#6B7280;margin-top:4px">${it.note}</div>` : ""}</div>`).join("")}</div></div>${tabBarHtml()}</div>`;
    } else if (st.view === "theme") {
      P.stage().innerHTML = `<style>${css}</style><div class="dm-shell" style="background:${th.bg}"><div class="dm-nav" style="background:${th.nav}"><span></span><b style="font-size:15.5px">桌面木纹与主题</b><span></span></div><div class="dm-paper"><div class="dm-clip"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${THEMES.map((t, ti) => `<div onclick="APP39.setTheme(${ti})" style="border-radius:12px;padding:14px 10px;background:${t.bg};color:#FFF;text-align:center;cursor:pointer;border:2.5px solid ${st.themeIdx === ti ? '#FBBF24' : 'transparent'};box-shadow:0 4px 10px rgba(0,0,0,.2)"><b style="font-size:13px;text-shadow:0 1px 4px rgba(0,0,0,.6)">${t.name}</b><div style="font-size:10px;margin-top:4px;opacity:.9">${st.themeIdx === ti ? "✅ 当前使用中" : "点击切换"}</div></div>`).join("")}</div></div>${tabBarHtml()}</div>`;
    } else if (st.view === "detail") {
      const it = list.find(x => x.id === st.curId) || list[0];
      const bgStyle = it.img ? `background-image:url('${it.img}')` : `background:linear-gradient(135deg,#2E2A3B,#171422)`;
      P.stage().innerHTML = `<style>${css}</style><div class="dm-birch"><div style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;color:#78522B"><button onclick="APP39.goHome()" style="background:rgba(120,82,43,.15);border:1px solid rgba(120,82,43,.3);color:#5C3D1E;border-radius:7px;padding:4px 10px;font-size:12px;font-weight:800;cursor:pointer">‹ 返回</button><b style="font-size:16px">Days Matter</b><button onclick="APP39.openEdit('${it.id}')" style="background:rgba(120,82,43,.15);border:1px solid rgba(120,82,43,.3);color:#5C3D1E;border-radius:7px;padding:4px 10px;font-size:12px;font-weight:800;cursor:pointer">编辑</button></div><div class="dm-photo-card" style="${bgStyle}" onclick="APP39.toggleImgInp()"><div style="font-size:15px;font-weight:700;z-index:2;text-shadow:0 2px 6px rgba(0,0,0,.6)">${it.icon} ${it.title}</div><div class="dm-photo-num">${it.days}</div><div style="font-size:11.5px;z-index:2;text-shadow:0 2px 6px rgba(0,0,0,.6)">${it.isUp ? "起始日" : "目标日"}: ${it.fmtDate}</div></div>${st.imgInpOpen ? `<div style="margin:0 20px 12px;display:flex;gap:6px"><input id="dm-d-img" placeholder="粘贴背景照片直链 (https://...)..." value="${it.img}" style="flex:1;padding:8px 10px;border-radius:8px;border:1px solid #B45309;font-size:12px;outline:none"><button onclick="APP39.saveImg()" class="dm-act-pill">贴图</button></div>` : ""}${st.noteInpOpen ? `<div style="margin:0 20px 12px;display:flex;gap:6px"><input id="dm-d-note" placeholder="写一句纪念日寄语..." value="${it.note || ""}" style="flex:1;padding:8px 10px;border-radius:8px;border:1px solid #B45309;font-size:12px;outline:none"><button onclick="APP39.saveNote()" class="dm-act-pill">保存寄语</button></div>` : ""}<div style="display:flex;justify-content:center;align-items:center;gap:7px;flex-wrap:wrap;padding:0 12px"><button class="dm-act-pill" onclick="APP39.shareCard()">📤 分享</button><button class="dm-act-pill" onclick="APP39.toggleNoteInp()">✒️ 写寄语</button><button class="dm-act-cir" onclick="APP39.toggleImgInp()" title="添加/更换照片">🖼️</button><button class="dm-act-cir" onclick="APP39.togglePin('${it.id}')" title="置顶">🚩</button><button class="dm-act-cir" onclick="APP39.openEdit(null)" title="新建">＋</button></div>${it.note ? `<div style="margin:16px 20px 0;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.65);color:#4A3219;font-size:12px;line-height:1.5;text-align:center">${it.note}</div>` : ""}</div>`;
    } else {
      const d = st.draft;
      P.stage().innerHTML = `<style>${css}</style><div class="dm-shell" style="background:${th.bg}"><div class="dm-nav" style="background:${th.nav}"><button class="dm-nbtn" onclick="APP39.goHome()">‹ 返回</button><b style="font-size:15px">${st.editId ? "编辑事件" : "添加新事件"}</b><button class="dm-nbtn" onclick="APP39.saveEdit()">保存</button></div><div class="dm-paper" style="padding:14px 0 0;overflow:hidden"><div class="dm-clip"></div><div class="dm-form-row"><span>事件名称</span><input id="dm-e-tit" class="dm-inp" value="${d.title || ""}" placeholder="如：他的生日 / 纪念日" style="width:62%"></div><div class="dm-form-row"><span>目标日 (公历)</span><input id="dm-e-date" type="date" class="dm-inp" value="${d.rawDate || "2026-12-31"}"></div><div class="dm-form-row"><span>倒数本</span><select id="dm-e-cat" class="dm-inp"><option value="纪念日" ${d.cat === "纪念日" ? "selected" : ""}>💞 纪念日</option><option value="生日" ${d.cat === "生日" ? "selected" : ""}>🎂 生日</option><option value="约定" ${d.cat === "约定" ? "selected" : ""}>✨ 约定</option><option value="生活" ${d.cat === "生活" ? "selected" : ""}>🌿 生活</option></select></div><div class="dm-form-row"><span>重复</span><select id="dm-e-rep" class="dm-inp"><option value="不重复" ${d.repeat === "不重复" ? "selected" : ""}>不重复</option><option value="每月" ${d.repeat === "每月" ? "selected" : ""}>每月</option><option value="每年" ${d.repeat === "每年" ? "selected" : ""}>每年</option></select></div><div class="dm-form-row"><span>置顶显示</span><input id="dm-e-pin" type="checkbox" ${d.pin ? "checked" : ""} style="width:18px;height:18px;accent-color:#1676C4"></div><div class="dm-form-row"><span>高亮突出 · 更醒目</span><input id="dm-e-hi" type="checkbox" ${d.highlight ? "checked" : ""} style="width:18px;height:18px;accent-color:#F59E0B"></div><div class="dm-form-row"><span>正数包含起始日 (+1天)</span><input id="dm-e-inc" type="checkbox" ${d.incStart !== false ? "checked" : ""} style="width:18px;height:18px;accent-color:#1676C4"></div><div class="dm-form-row" style="flex-direction:column;align-items:flex-start;gap:6px"><span>选择图标</span><div style="display:flex;gap:8px;flex-wrap:wrap">${ICONS.map(ic => `<span onclick="APP39.pickIcon('${ic}')" style="font-size:18px;padding:3px 7px;border-radius:8px;cursor:pointer;background:${(d.icon || '✨') === ic ? '#DBEAFE' : '#F3F4F6'}">${ic}</span>`).join("")}</div></div><div class="dm-form-row" style="border-bottom:none"><span>背景照片直链</span><input id="dm-e-img" class="dm-inp" value="${d.img || ""}" placeholder="可选粘贴 https://..." style="width:62%"></div>${st.editId ? `<div style="padding:10px 12px;background:#FFF"><button onclick="APP39.delEvent('${st.editId}')" style="width:100%;padding:9px;border-radius:8px;border:1px solid #FECACA;background:#FEF2F2;color:#DC2626;font-weight:800;font-size:12.5px;cursor:pointer">🗑️ 删除此事件</button></div>` : ""}</div></div>`;
    }
  }
  window.__PRISM_RERENDER = draw;
  draw();
};

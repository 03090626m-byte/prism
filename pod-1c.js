(function(){
const P=window.PrismOS,D=window.PRISM_DATA||{};
if(!P)return;
const id=+D.appId;

if(id===5){
  D.charName=D.charName||"他";D.charHandle=D.charHandle||"his_private_ig";
  D.userName=D.userName||"我";D.userHandle=D.userHandle||"my_daily_log";
  D.bio=D.bio||"Private Archive ✦ Eyes on one person only.";
  D.notesBar=D.notesBar||[{who:"char",user:D.charName,note:"💭 忙完了，在等某人主动查岗…"}];
  D.stories=D.stories||[];D.posts=D.posts||[];D.reels=D.reels||[];D.dms=D.dms||[];D.grid9=D.grid9||[];
  const st=document.createElement("style");
  st.textContent=`.ig{max-width:480px;margin:0 auto;min-height:100%;background:var(--ibg);color:var(--itx);padding-bottom:24px;transition:.2s}
  .ig-light{--ibg:#FFFFFF;--icd:#FAFAFA;--isub:#F2F3F5;--itx:#1C1E21;--imt:#737373;--ibd:#E6E6E6;--ibl:#0095F6}
  .ig-dark{--ibg:#000000;--icd:#0D0F12;--isub:#1A1D24;--itx:#F5F5F5;--imt:#8E8E8E;--ibd:#262626;--ibl:#0095F6}
  .ig-hd{position:sticky;top:0;z-index:30;background:var(--ibg);padding:10px 14px;border-bottom:.5px solid var(--ibd);display:flex;justify-content:space-between;align-items:center}
  .ig-logo{font-family:Georgia,serif;font-style:italic;font-size:21px;font-weight:900}
  .ig-notes{display:flex;gap:10px;overflow-x:auto;padding:10px 14px 6px;background:var(--icd);border-bottom:.5px solid var(--ibd)}
  .ig-ncard{min-width:128px;max-width:155px;background:var(--ibg);border:1px solid var(--ibd);border-radius:14px;padding:7px 9px;font-size:10.5px;box-shadow:0 2px 6px rgba(0,0,0,.04);cursor:pointer;flex-shrink:0}
  .ig-stbar{display:flex;gap:12px;overflow-x:auto;padding:10px 14px;border-bottom:.5px solid var(--ibd)}
  .ig-stit{display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;flex-shrink:0}
  .ig-ring{width:60px;height:60px;border-radius:50%;padding:2.5px;background:linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)}
  .ig-ring.grn{background:#1ED760;box-shadow:0 0 8px rgba(30,215,96,.3)}
  .ig-rin{width:100%;height:100%;border-radius:50%;background:var(--ibg);padding:2px;overflow:hidden;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px}
  .ig-rin img{width:100%;height:100%;object-fit:cover;border-radius:50%}
  .ig-vbar{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:.5px solid var(--ibd);text-align:center;font-size:11.5px;font-weight:800;color:var(--imt)}
  .ig-vbar div{padding:9px 2px;cursor:pointer;border-bottom:2px solid transparent}.ig-vbar div.on{color:var(--itx);border-bottom-color:var(--itx)}
  .ig-post{border-bottom:.5px solid var(--ibd);padding-bottom:12px}.ig-phd{display:flex;justify-content:space-between;align-items:center;padding:10px 12px}
  .ig-pava{width:34px;height:34px;border-radius:50%;background:#3A3F50;color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;overflow:hidden}.ig-pava img{width:100%;height:100%;object-fit:cover}
  .ig-pic{position:relative;min-height:245px;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:24px 18px;text-align:center;color:#FFF;cursor:pointer;user-select:none;background-size:cover;background-position:center;overflow:hidden}
  .ig-ptag{position:absolute;background:rgba(0,0,0,.76);color:#FFF;font-size:10px;font-weight:700;padding:4px 9px;border-radius:8px;backdrop-filter:blur(4px);border:.5px solid rgba(255,255,255,.22)}
  .ig-heart-pop{position:absolute;font-size:66px;pointer-events:none;animation:igHrt .7s ease forwards}
  @keyframes igHrt{0%{transform:scale(.3);opacity:0}40%{transform:scale(1.2);opacity:1}100%{transform:scale(1);opacity:0}}
  .ig-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;margin-top:2px}
  .ig-cell{aspect-ratio:1/1;background:var(--isub);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;position:relative;overflow:hidden;padding:6px;text-align:center}.ig-cell img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0}
  .ig-stm{position:fixed;inset:0;z-index:400;background:#101116;color:#FFF;display:flex;flex-direction:column;justify-content:space-between;max-width:480px;margin:0 auto;top:25px;bottom:44px}
  .ig-prog{display:flex;gap:4px;padding:10px 10px 4px}.ig-pseg{flex:1;height:2.5px;background:rgba(255,255,255,.28);border-radius:2px;overflow:hidden}.ig-pfill{height:100%;background:#FFF;transition:width .1s linear}
  .ig-inp{flex:1;padding:7px 12px;border-radius:18px;border:1px solid var(--ibd);background:var(--isub);color:var(--itx);font-size:12px;outline:none}
  .ig-btn{background:var(--ibl);color:#FFF;border:none;border-radius:14px;padding:6px 12px;font-size:11px;font-weight:800;cursor:pointer}`;
  document.head.appendChild(st);
  let light=true,view=0,tagsVis={},pSlide={},heartAnimId=null,studioOpen=false,curSt=null,stSlide=0,stPct=0,stTimer=null,quizAns=null,selGrid=null,gridImgs={};
  if(D.posts.length)tagsVis[D.posts.at(0).id]=true;
  function stopSt(){if(stTimer){clearInterval(stTimer);stTimer=null}}
  function startSt(stObj,idx){
    stopSt();curSt=stObj;stSlide=idx||0;stPct=0;
    stTimer=setInterval(()=>{stPct+=2;const bar=P.$("ig-pf-cur");if(bar)bar.style.width=stPct+"%";if(stPct>=100){if(stSlide<(curSt.slides||[]).length-1){startSt(curSt,stSlide+1);draw()}else{stopSt();curSt=null;draw()}}},110);
  }
  function draw(){
    const sSlideObj=(curSt&&curSt.slides)?curSt.slides.at(stSlide):null;
    P.stage().innerHTML=`<div class="ig ${light?'ig-light':'ig-dark'}">
      <div class="ig-hd">
        <span class="ig-logo">Instagram</span>
        <div style="display:flex;gap:8px;align-items:center;font-size:13px">
          <span style="cursor:pointer;font-size:11px;padding:4px 8px;border-radius:12px;background:var(--isub);font-weight:800" onclick="IG.togStudio()">🖼️装扮真图</span>
          <span style="cursor:pointer;padding:4px 8px;border-radius:12px;background:var(--isub);font-size:11px;font-weight:800" onclick="IG.togSkin()">${light?'🌙 切暗黑':'☀️ 切纯白'}</span>
          <span style="cursor:pointer;font-size:15px" onclick="IG.setV(3)">✈️<b style="color:#FF3040;font-size:10px">${D.dms.length}</b></span>
        </div>
      </div>
      ${studioOpen?`<div style="padding:10px 12px;background:var(--icd);border-bottom:1px solid var(--ibd)">
        <div style="font-size:11.5px;font-weight:900;color:var(--ibl);margin-bottom:6px">🖼️ INS 账号与真图直链抽屉（连通底部回执永久保存）</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px"><input class="ig-inp" id="is-ch" value="${D.charHandle}" placeholder="对方INS账号"><input class="ig-inp" id="is-uh" value="${D.userHandle}" placeholder="我的INS账号"></div>
        <input class="ig-inp" style="width:100%;margin-bottom:6px" id="is-ca" value="${P.state.charAva||''}" placeholder="对方头像直链 URL...">
        <input class="ig-inp" style="width:100%;margin-bottom:6px" id="is-pool" placeholder="📸 粘贴1~9张图片直链(逗号隔开)铺入动态与3×3九宫格...">
        <button class="ig-btn" style="width:100%;padding:7px" onclick="IG.saveStudio()">💾 保存真图装扮并写入AI回执</button>
      </div>`:""}
      ${D.notesBar.length?`<div class="ig-notes">${D.notesBar.map((n,ni)=>`<div class="ig-ncard" onclick="IG.tapNote(${ni})"><div style="font-weight:800;color:${n.who==='char'?'#0095F6':'var(--imt)'};font-size:10px;margin-bottom:2px">${n.user}</div><div style="line-height:1.35">${n.note}</div></div>`).join("")}</div>`:""}
      ${D.stories.length?`<div class="ig-stbar">${D.stories.map(s=>`<div class="ig-stit" onclick="IG.openSt('${s.id}')"><div class="ig-ring ${s.green?'grn':''}"><div class="ig-rin">${s.isChar?P.avaHtml("char","TA"):(s.label||"IG").slice(0,1)}</div></div><span style="font-size:10.5px;font-weight:${s.green?'800':'600'};color:${s.green?'#16A34A':'var(--itx)'}">${s.label||s.user}</span></div>`).join("")}</div>`:""}
      <div class="ig-vbar">
        <div class="${view===0?'on':''}" onclick="IG.setV(0)">🏠 动态(${D.posts.length})</div>
        <div class="${view===1?'on':''}" onclick="IG.setV(1)">🎬 Reels短片</div>
        <div class="${view===2?'on':''}" onclick="IG.setV(2)">⊞ 九宫格</div>
        <div class="${view===3?'on':''}" onclick="IG.setV(3)">✈️ 私信匣</div>
      </div>
      ${view===0?D.posts.map(p=>{
        const imgs=p.imgs&&p.imgs.length?p.imgs:null,slides=p.slides||[p.scene||"📸 视觉动态"],totS=imgs?imgs.length:slides.length,curS=(pSlide[p.id]||0)%totS;
        const pSt=imgs?`background-image:linear-gradient(rgba(0,0,0,.12),rgba(0,0,0,.42)),url('${imgs.at(curS)}')`:`background:${p.bg||'linear-gradient(135deg,#2C3447,#46526E)'}`;
        return`<div class="ig-post">
          <div class="ig-phd"><div style="display:flex;gap:9px;align-items:center"><div class="ig-pava">${p.isChar?P.avaHtml("char","TA"):p.isMe?P.avaHtml("user","ME"):(p.user||"IG").slice(0,1).toUpperCase()}</div><div><div style="font-size:13px;font-weight:800">${p.isChar?D.charHandle:(p.isMe?D.userHandle:p.user)}</div><div style="font-size:10.5px;color:var(--imt)">${p.loc||""}</div></div></div><span style="font-size:10.5px;color:var(--ibl);cursor:pointer;font-weight:700" onclick="IG.togTags(${p.id})">🏷️ ${tagsVis[p.id]?'收起标签':'看@标签'}</span></div>
          <div class="ig-pic" style="${pSt}" onclick="IG.nextSlide(${p.id},${totS})" ondblclick="IG.dblLike(${p.id})">
            ${totS>1?`<div style="position:absolute;top:10px;right:10px;background:rgba(0,0,0,.6);padding:2px 8px;border-radius:10px;font-size:10px;font-weight:800">${curS+1}/${totS} 点图翻页</div>`:""}
            ${imgs?'':`<div style="font-size:13px;font-weight:700;line-height:1.6;max-width:90%">${slides.at(curS)}</div>`}
            <div style="position:absolute;bottom:9px;left:10px;background:rgba(0,0,0,.6);padding:3px 8px;border-radius:10px;font-size:10px" onclick="event.stopPropagation();IG.togTags(${p.id})">👤 点此显隐@标签 · 双击红心</div>
            ${tagsVis[p.id]?(p.tags||[]).map(tg=>`<span class="ig-ptag" style="left:${tg.x||25}%;top:${tg.y||45}%">${tg.t}</span>`).join(""):""}
            ${heartAnimId===p.id?`<div class="ig-heart-pop">❤️</div>`:""}
          </div>
          <div style="padding:9px 12px 0">
            <div style="display:flex;justify-content:space-between;font-size:19px;margin-bottom:5px"><div style="display:flex;gap:14px"><span style="cursor:pointer;color:${p.liked?'#FF3040':'inherit'}" onclick="IG.dblLike(${p.id})">${p.liked?'❤️':'♡'}</span><span style="cursor:pointer" onclick="P.$('ic-${p.id}').focus()">💬</span><span style="cursor:pointer" onclick="P.log('将INS帖子转发进私信匣')">✈️</span></div><span style="cursor:pointer" onclick="IG.savePost(${p.id})">${p.saved?'🔖':'☆'}</span></div>
            <div style="font-size:12.5px;font-weight:800">${(p.likes||0).toLocaleString()} 次赞</div>
            <div style="font-size:12.5px;margin-top:4px;line-height:1.45"><b>${p.isChar?D.charHandle:(p.isMe?D.userHandle:p.user)}</b> ${p.cap||""}</div>
            <div style="margin-top:7px;font-size:12px;background:var(--icd);padding:7px 9px;border-radius:9px">${(p.cmts||[]).map(c=>`<div style="margin-bottom:3.5px"><b>${c.u}</b> ${c.t}</div>`).join("")}</div>
            <div style="font-size:10px;color:var(--imt);margin-top:4px">${p.time||"刚刚"}</div>
            <div style="display:flex;gap:6px;margin-top:7px"><input class="ig-inp" id="ic-${p.id}" placeholder="添加评论..." onkeydown="if(event.key==='Enter')IG.cmt(${p.id})"><button class="ig-btn" onclick="IG.cmt(${p.id})">发布</button></div>
          </div>
        </div>`;
      }).join(""):view===1?`<div style="padding:10px;display:flex;flex-direction:column;gap:10px">${D.reels.map(r=>`<div style="border-radius:14px;padding:16px;background:linear-gradient(145deg,#1E2230,#2E2640);color:#FFF"><div style="display:flex;justify-content:space-between;font-size:10.5px;color:#A5B4FC;font-weight:800"><span>🎬 REELS 热门混剪</span><span>▶ ${r.views||"100万"}</span></div><div style="font-size:14px;font-weight:900;margin:7px 0">${r.tit}</div><div style="font-size:12px;color:#E2E8F0;line-height:1.5">${r.desc}</div><div style="display:flex;gap:8px;margin-top:11px"><button class="ig-btn" style="background:#FF3040;flex:1" onclick="P.burst('❤️','rise',14);P.log('点赞了INS Reels短片'+${JSON.stringify(r.tit)})">❤️ 点赞 (${r.likes||"10万"})</button><button class="ig-btn" style="flex:1" onclick="IG.shareReel(${r.id})">✈️ 一键转发给他看</button></div></div>`).join("")}</div>`:view===2?`<div>
        <div style="padding:14px"><div style="display:flex;align-items:center;gap:16px"><div class="ig-ring grn" style="width:66px;height:66px"><div class="ig-rin">${P.avaHtml("char","TA")}</div></div><div style="flex:1;display:grid;grid-template-columns:repeat(3,1fr);text-align:center"><div><b style="font-size:15px">${D.grid9.length||9}</b><div style="font-size:11px;color:var(--imt)">帖子</div></div><div><b style="font-size:15px">98.5K</b><div style="font-size:11px;color:var(--imt)">粉丝</div></div><div><b style="font-size:15px;color:#16A34A">1</b><div style="font-size:11px;color:var(--imt)">仅关注你</div></div></div></div><div style="margin-top:9px;font-size:12.5px"><b>${D.charHandle}</b><div style="color:var(--imt);margin-top:2px">${D.bio}</div></div></div>
        ${selGrid?`<div style="margin:0 12px 10px;padding:11px;border-radius:12px;background:var(--isub);border-left:3px solid #16A34A;font-size:12px"><div style="display:flex;justify-content:space-between"><b>${selGrid.em||'📸'} 第 ${selGrid.id} 格：${selGrid.tit}</b><span style="cursor:pointer" onclick="IG.pickG(null)">✕</span></div><div style="color:var(--imt);margin-top:4px">🔒 拍摄背后心声：${selGrid.sec}</div></div>`:""}
        <div class="ig-grid3">${D.grid9.map((g,gi)=>`<div class="ig-cell" onclick="IG.pickG(${gi})">${gridImgs[gi]?`<img src="${gridImgs[gi]}">`:`<div style="font-size:26px">${g.em||'📸'}</div><div style="font-size:9.5px;margin-top:4px;line-height:1.25">${g.tit}</div>`}</div>`).join("")}</div>
      </div>`:`<div style="padding:12px"><div style="background:var(--icd);border:1px solid var(--ibd);border-radius:14px;padding:12px">
        <div style="font-size:13px;font-weight:900;padding-bottom:8px;border-bottom:.5px solid var(--ibd);display:flex;justify-content:space-between"><span>💬 @${D.charHandle} · IG Direct 私信</span><span style="color:#16A34A;font-size:10.5px">● 在线</span></div>
        <div style="padding:10px 0;display:flex;flex-direction:column;gap:8px">${D.dms.map(m=>m.from==="me"?`<div style="align-self:flex-end;max-width:78%;background:var(--ibl);color:#FFF;padding:7px 11px;border-radius:15px 4px 15px 15px;font-size:12px">${m.txt}</div>`:`<div style="align-self:flex-start;max-width:82%;background:var(--isub);padding:8px 11px;border-radius:4px 15px 15px 15px;font-size:12px">${m.rep?`<div style="font-size:10px;color:#16A34A;font-weight:700;margin-bottom:3px">↳ ${m.rep}</div>`:""}<div>${m.txt}</div><div style="font-size:9.5px;color:var(--imt);margin-top:3px">${m.time||""}</div></div>`).join("")}</div>
        <div style="display:flex;gap:6px;margin-top:6px"><input class="ig-inp" id="ig-dmi" placeholder="发私信给他..." onkeydown="if(event.key==='Enter')IG.sendDm()"><button class="ig-btn" onclick="IG.sendDm()">发送</button></div>
      </div></div>`}
      ${curSt&&sSlideObj?`<div class="ig-stm">
        <div><div class="ig-prog">${curSt.slides.map((_,si)=>`<div class="ig-pseg"><div class="ig-pfill" id="${si===stSlide?'ig-pf-cur':''}" style="width:${si<stSlide?100:si===stSlide?stPct:0}%"></div></div>`).join("")}</div><div style="padding:8px 12px;display:flex;justify-content:space-between;align-items:center"><div style="display:flex;align-items:center;gap:8px"><span style="font-weight:800;font-size:13px">${curSt.user}</span><span style="font-size:11px;opacity:.7">${sSlideObj.time||""}</span><span style="background:#1ED760;color:#06210F;font-size:9.5px;font-weight:900;padding:2px 7px;border-radius:8px">${sSlideObj.tag||"STORY"}</span></div><span style="font-size:20px;cursor:pointer;padding:0 6px" onclick="IG.closeSt()">✕</span></div></div>
        <div style="flex:1;margin:6px 12px;border-radius:16px;background:${sSlideObj.bg||'linear-gradient(155deg,#232938,#3B455E)'};padding:20px 16px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center" onclick="IG.nextSt()">
          <div style="font-size:13px;line-height:1.65;font-weight:700">${sSlideObj.pov||""}</div>
          <div style="margin-top:12px;padding:8px 12px;border-radius:10px;background:rgba(0,0,0,.45);font-size:12px;line-height:1.5">${sSlideObj.cap||""}</div>
          ${sSlideObj.quiz?`<div onclick="event.stopPropagation()" style="margin-top:14px;width:100%;padding:11px;border-radius:12px;background:#FFF;color:#111"><div style="font-size:11.5px;font-weight:900;margin-bottom:7px">📊 ${sSlideObj.quiz.q}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><button onclick="IG.ansQuiz('${sSlideObj.quiz.a}')" style="padding:7px;border-radius:8px;border:none;font-size:11px;font-weight:800;background:${quizAns===sSlideObj.quiz.a?'#1ED760':'#F0F2F5'};cursor:pointer">${sSlideObj.quiz.a}</button><button onclick="IG.ansQuiz('${sSlideObj.quiz.b}')" style="padding:7px;border-radius:8px;border:none;font-size:11px;font-weight:800;background:${quizAns===sSlideObj.quiz.b?'#1ED760':'#F0F2F5'};cursor:pointer">${sSlideObj.quiz.b}</button></div></div>`:""}
        </div>
        <div style="padding:10px 12px 14px;display:flex;gap:8px;align-items:center"><input class="ig-inp" style="background:rgba(255,255,255,.14);color:#FFF;border-color:rgba(255,255,255,.25)" id="ig-strep" placeholder="回复密友快拍..." onfocus="IG.pauseSt()" onkeydown="if(event.key==='Enter')IG.repSt()"><span style="font-size:22px;cursor:pointer" onclick="P.burst('❤️','rise',16);P.log('给密友快拍送出了满屏爱心')">❤️</span><button class="ig-btn" onclick="IG.repSt()">发送</button></div>
      </div>`:""}
    </div>`;
  }
  window.IG={
    togSkin(){light=!light;draw()},setV(v){view=v;if(v===2)P.log(`浏览 @${D.charHandle} 的3×3九宫格画廊`);draw()},togStudio(){studioOpen=!studioOpen;draw()},
    saveStudio(){
      const ch=P.$("is-ch").value.trim()||D.charHandle,uh=P.$("is-uh").value.trim()||D.userHandle,ca=P.$("is-ca").value.trim();
      const pool=P.$("is-pool").value.split(/[,，\s]+/).filter(Boolean);
      D.charHandle=ch;D.userHandle=uh;if(ca)P.state.charAva=ca;pool.forEach((u,idx)=>{gridImgs[idx]=u;if(idx<D.posts.length)D.posts.at(idx).imgs=[u]});
      P.log(`【INS装扮与真图永久同步指令】请AI后续永久保留：charHandle="${ch}"，userHandle="${uh}"`+(ca?`，charAva="${ca}"`:"")+(pool.length?`，INS真图池=[${pool.join(",")}]`:""),true);
      studioOpen=false;draw();P.toast("✅ 真图已同步并写入底部回执！");
    },
    tapNote(ni){const n=D.notesBar.at(ni);if(n.who==="user"){n.note="💭 收到信号啦，等你投喂✨";P.log("更新了我的INS 24h状态小气泡")}else{P.vibrate(30);P.log(`戳了戳「${n.user}」的INS顶部心情气泡：“${n.note}”`)}draw()},
    openSt(sid){const s=D.stories.find(x=>x.id===sid);if(!s)return;P.log(`点开 ${s.user} 的24h绿环密友快拍`);startSt(s,0);draw()},
    ansQuiz(ans){stopSt();quizAns=ans;P.burst("✨","rise",14);P.log(`在他的INS密友快拍互动问答里选择了「${ans}」`);draw()},
    nextSt(){if(!curSt)return;if(stSlide<(curSt.slides||[]).length-1){startSt(curSt,stSlide+1);draw()}else IG.closeSt()},
    pauseSt(){stopSt()},closeSt(){stopSt();curSt=null;draw()},
    repSt(){const v=P.$("ig-strep").value.trim();if(!v||!curSt)return;D.dms.push({from:"me",txt:`[回复快拍]：${v}`,time:"刚刚"});P.log(`【INS快拍回复】我私信回复 ${curSt.user}：“${v}”`);stopSt();curSt=null;view=3;draw()},
    nextSlide(pid,tot){pSlide[pid]=((pSlide[pid]||0)+1)%tot;draw()},
    togTags(pid){tagsVis[pid]=!tagsVis[pid];if(tagsVis[pid])P.log("单击INS照片翻出了隐藏的@人物位置标签",true);draw()},
    dblLike(pid){const p=D.posts.find(x=>x.id===pid);if(p&&!p.liked){p.liked=true;p.likes=(p.likes||0)+1}heartAnimId=pid;P.vibrate(35);P.burst("❤️","rise",14);P.log(`给 @${p?p.user:""} 的INS动态点亮红心`);draw();setTimeout(()=>{heartAnimId=null;draw()},680)},
    savePost(pid){const p=D.posts.find(x=>x.id===pid);if(p){p.saved=!p.saved;P.log(`收藏了 @${p.user} 的INS动态`)}draw()},
    cmt(pid){const v=P.$("ic-"+pid).value.trim();if(!v)return;const p=D.posts.find(x=>x.id===pid);if(p){p.cmts=p.cmts||[];p.cmts.push({u:D.userHandle,t:v});P.log(`在INS动态下评论：“${v}”`)}draw()},
    shareReel(rid){const r=D.reels.find(x=>x.id===rid);if(r){D.dms.push({from:"me",txt:`🎬 [转发Reels] ${r.tit}`,time:"刚刚"});P.log(`将INS热门混剪Reels《${r.tit}》转发进他的私信匣`)}view=3;draw()},
    pickG(gi){if(gi===null){selGrid=null;draw();return}selGrid=D.grid9.at(gi);if(selGrid)P.log(`点开他九宫格第${selGrid.id}格《${selGrid.tit}》，破译心声：${selGrid.sec}`);draw()},
    sendDm(){const v=P.$("ig-dmi").value.trim();if(!v)return;D.dms.push({from:"me",txt:v,time:"刚刚"});P.log(`【INS私信】我发送：“${v}”`);draw()}
  };
  window.__PRISM_RERENDER=draw;draw();
}

else if(id===6){
  D.charAnon=D.charAnon||"#X792 (神秘空降号)";
  D.charLoc=D.charLoc||"对方当前所在私人专线节点 (重合度99.9%)";
  D.deepThreads=D.deepThreads||[];D.wallPosts=D.wallPosts||[];
  const st=document.createElement("style");
  st.textContent=`.bbs{max-width:480px;margin:0 auto;min-height:100%;background:var(--bbg);color:var(--btx);padding-bottom:24px;transition:.25s}
  .bbs-deep{--bbg:#0D0E14;--bcd:#161822;--bsub:#202434;--btx:#EAECEF;--bmt:#8A91A6;--bac:#FF3B5C;--bbd:rgba(255,255,255,.09)}
  .bbs-wall{--bbg:#FAF7FC;--bcd:#FFFFFF;--bsub:#F2ECF9;--btx:#221C2B;--bmt:#7E7291;--bac:#E83E6B;--bbd:rgba(126,114,145,.14)}
  .bbs-hd{position:sticky;top:0;z-index:30;background:var(--bcd);padding:10px 12px;border-bottom:1px solid var(--bbd)}
  .bbs-sw{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:var(--bsub);padding:4px;border-radius:12px}
  .bbs-sw div{padding:7px 4px;text-align:center;font-size:11.5px;font-weight:900;border-radius:9px;cursor:pointer;color:var(--bmt)}
  .bbs-sw div.on{background:var(--bac);color:#FFF}
  .bbs-tools{display:flex;justify-content:space-between;align-items:center;margin-top:8px;gap:5px;flex-wrap:wrap}
  .bbs-btn{padding:5px 9px;border-radius:8px;border:none;background:var(--bac);color:#FFF;font-size:10.5px;font-weight:800;cursor:pointer}
  .bbs-btn.gh{background:var(--bsub);color:var(--btx);border:.5px solid var(--bbd)}
  .spoiler-mask{display:inline-block;background:#2F3448;color:transparent!important;padding:1px 6px;margin:0 2px;border-radius:5px;cursor:pointer;border-bottom:2px dashed var(--bac);transition:all .22s;user-select:none;-webkit-user-select:none}
  .bbs-wall .spoiler-mask{background:#3A3248}
  .spoiler-mask.on{background:rgba(255,59,92,.16)!important;color:#FF3B5C!important;font-weight:900;border-bottom-style:solid}
  .bbs-card{margin:10px 12px;padding:13px;border-radius:14px;background:var(--bcd);border:1px solid var(--bbd);box-shadow:0 2px 8px rgba(0,0,0,.04)}
  .bbs-fl{padding:10px 0;border-top:.5px solid var(--bbd);font-size:12.5px;line-height:1.58}
  .bbs-fl.char{background:rgba(255,59,92,.1);margin:6px -6px;padding:10px;border-radius:10px;border:1px solid rgba(255,59,92,.35)}
  .bbs-inp{flex:1;padding:7px 10px;border-radius:9px;border:1px solid var(--bbd);background:var(--bsub);color:var(--btx);font-size:12px;outline:none}`;
  document.head.appendChild(st);
  let mode=0,curTid=(D.deepThreads.at(0)||{}).id||601,onlyLz=false,revealed={},allOpen=false,ipTraced=false,maskIdx=0,pkVoted={},secPool={};
  const masks=["🎭 路人吃瓜马甲 #9527","🕵️ 当事人暗中递锤 #0001","🍋 前排柠檬精 #6666"];
  function parseMask(str,prefix){
    let idx=0;
    const norm=String(str||"").replace(/<span[^>]*class=['"]?spoiler-mask['"]?[^>]*>(.*?)<\/span>/gi,"{{$1}}");
    return norm.replace(/\{\{(.+?)\}\}/g,(_,secret)=>{
      idx++;const k=prefix+"_"+idx;secPool[k]=secret;const isOn=allOpen||revealed[k];
      return`<span class="spoiler-mask ${isOn?'on':''}" data-sk="${k}" onclick="BBS.tapMask('${k}',this)">${secret}</span>`;
    });
  }
  function draw(){
    secPool={};
    const curT=D.deepThreads.find(x=>x.id===curTid)||D.deepThreads.at(0)||{id:601,title:"暂无新帖",body:"",floors:[]};
    const flList=onlyLz?(curT.floors||[]).filter(f=>f.isLz||f.isChar):(curT.floors||[]);
    P.stage().innerHTML=`<div class="bbs ${mode===0?'bbs-deep':'bbs-wall'}">
      <div class="bbs-hd">
        <div class="bbs-sw">
          <div class="${mode===0?'on':''}" onclick="BBS.setM(0)">🔥 名流深水区 (${D.deepThreads.length}帖)</div>
          <div class="${mode===1?'on':''}" onclick="BBS.setM(1)">🎨 圈层表白墙 (${D.wallPosts.length}稿)</div>
        </div>
        <div class="bbs-tools">
          <button class="bbs-btn" onclick="BBS.crackAll()">🔓 ${allOpen?'恢复全帖黑条打码':'一键刮开全帖黑条'}</button>
          ${mode===0?`<button class="bbs-btn gh" onclick="BBS.togLz()">${onlyLz?'✓ 只看楼主/正主':'👁️ 只看楼主'}</button>`:""}
          <button class="bbs-btn gh" onclick="BBS.traceIp()">🔍 ${ipTraced?'已实锤他的节点':'追踪 '+D.charAnon.split(' ').at(0)}</button>
        </div>
      </div>
      ${mode===0?`<div>
        <div style="display:flex;gap:6px;overflow-x:auto;padding:10px 12px 2px">${D.deepThreads.map((t,ti)=>`<span onclick="BBS.pickT(${t.id})" style="padding:5px 10px;border-radius:9px;font-size:11px;font-weight:800;white-space:nowrap;cursor:pointer;background:${t.id===curTid?'var(--bac)':'var(--bcd)'};color:${t.id===curTid?'#FFF':'var(--bmt)'};border:1px solid var(--bbd)">帖${ti+1} · ${t.hot||t.tag||"热帖"}</span>`).join("")}</div>
        <div class="bbs-card">
          <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--bmt)"><span>楼主：${curT.lz||"匿名"}</span><span>${curT.time||"刚刚"} · 加密深水帖</span></div>
          <div style="font-size:15px;font-weight:900;margin:7px 0 9px;line-height:1.4">${curT.title}</div>
          <div style="font-size:13px;line-height:1.68;padding-bottom:8px">${parseMask(curT.body,"t"+curT.id)}</div>
          <div style="font-size:10.5px;color:var(--bac);margin-bottom:8px;font-weight:800">👆 点击任意黑色马赛克条即可丝滑刮开红字内幕（零跳页）！</div>
          ${curT.pk?(()=>{const tot=(curT.pk.an||1)+(curT.pk.bn||1),pa=Math.round((curT.pk.an||1)/tot*100),pb=100-pa;return`<div style="margin-bottom:10px;padding:9px;border-radius:10px;background:var(--bsub)"><div style="font-size:11px;font-weight:800;margin-bottom:6px">⚖️ ${curT.pk.q}</div><div style="display:flex;gap:6px"><div onclick="BBS.vote(${curT.id},'a')" style="flex:${Math.max(30,pa)};background:var(--bac);color:#FFF;padding:6px 8px;border-radius:7px;font-size:10.5px;font-weight:800;cursor:pointer">${curT.pk.a} ${pkVoted[curT.id]?pa+'%':''}</div><div onclick="BBS.vote(${curT.id},'b')" style="flex:${Math.max(30,pb)};background:#4F46E5;color:#FFF;padding:6px 8px;border-radius:7px;font-size:10.5px;font-weight:800;text-align:right;cursor:pointer">${curT.pk.b} ${pkVoted[curT.id]?pb+'%':''}</div></div></div>`})():""}
          ${flList.map((f,fi)=>`<div class="bbs-fl ${f.isChar?'char':''}"><div style="display:flex;justify-content:space-between;font-size:11px;color:${f.isChar?'#FF3B5C':'var(--bmt)'};margin-bottom:3px"><b>${f.no||(fi+1)+'L'} · ${f.id} ${f.isChar&&ipTraced?`[📍实锤: ${D.charLoc}]`:""}</b><span style="cursor:pointer" onclick="BBS.upFl(${curT.id},'${f.no}')">👍 ${f.lk||1}</span></div><div>${parseMask(f.t,"f"+curT.id+"_"+fi)}</div></div>`).join("")}
          <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--bbd)">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><span style="font-size:10.5px;color:var(--bmt)">当前发言马甲：</span><span class="bbs-btn gh" style="padding:3px 8px;font-size:10px" onclick="BBS.cycMask()">${masks.at(maskIdx)} ↻切换</span></div>
            <div style="display:flex;gap:6px"><input class="bbs-inp" id="bbs-fi" placeholder="匿名跟帖盖楼（触发他的空降号秒回）..." onkeydown="if(event.key==='Enter')BBS.replyDeep()"><button class="bbs-btn" onclick="BBS.replyDeep()">匿名盖楼</button></div>
          </div>
        </div>
      </div>`:`<div>
        ${D.wallPosts.map((w,wi)=>`<div class="bbs-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px"><span style="font-size:12px;font-weight:900;color:var(--bac)">${w.no||"💌 树洞投稿"}</span><span style="font-size:10px;padding:2px 7px;border-radius:8px;background:var(--bsub);color:var(--bmt);font-weight:700">${w.type||"投稿"} · ${w.time||"刚刚"}</span></div>
          <div style="font-size:13px;line-height:1.68;margin-bottom:10px">${parseMask(w.body,"w"+w.id)}</div>
          ${(w.cmts||[]).map((c,ci)=>`<div class="bbs-fl ${c.isChar?'char':''}"><div style="display:flex;justify-content:space-between;font-size:11px;color:${c.isChar?'#E83E6B':'var(--bmt)'}"><b>${c.id} ${c.isChar&&ipTraced?`[📍${D.charLoc}]`:""}</b><span style="cursor:pointer" onclick="BBS.upWall(${wi},${ci})">♥ ${c.lk||1}</span></div><div style="margin-top:3px">${parseMask(c.t,"wc"+w.id+"_"+ci)}</div></div>`).join("")}
          <div style="display:flex;gap:6px;margin-top:8px"><input class="bbs-inp" id="bw-${w.id}" placeholder="匿名回复这条表白墙..." onkeydown="if(event.key==='Enter')BBS.repWall(${w.id})"><button class="bbs-btn" onclick="BBS.repWall(${w.id})">回复上墙</button></div>
        </div>`).join("")}
        <div class="bbs-card"><div style="font-size:12px;font-weight:900;color:var(--bac);margin-bottom:6px">💌 向圈层表白墙发起匿名新投稿</div><input class="bbs-inp" style="width:100%;margin-bottom:7px" id="bw-new" placeholder="写下匿名表白或钓鱼捞人稿..."><button class="bbs-btn" style="width:100%;padding:7px" onclick="BBS.newWall()">🚀 匿名投递上墙（秒钓他的空降号认领）</button></div>
      </div>`}
    </div>`;
  }
  window.BBS={
    setM(m){mode=m;P.log(m===0?"切入Mask BBS暗夜深水区查看业内爆料":"切入清爽圈层表白墙查看全城捞人修罗场",true);draw()},
    pickT(tid){curTid=tid;onlyLz=false;draw()},togLz(){onlyLz=!onlyLz;draw()},
    tapMask(k,el){
      const wasOn=el.classList.contains("on");
      if(!wasOn){el.classList.add("on");revealed[k]=true;P.vibrate(25);P.log(`刮开论坛黑条破译关键打码：「${secPool[k]||el.textContent}」`)}
      else{el.classList.remove("on");delete revealed[k]}
    },
    crackAll(){allOpen=!allOpen;P.$$(".spoiler-mask").forEach(el=>el.classList.toggle("on",allOpen));if(allOpen){P.vibrate([35,45]);P.burst("🔓","rise",14);P.log("一键刮开了论坛全帖所有黑色打码隐藏真名")}draw()},
    traceIp(){ipTraced=true;P.vibrate([45,40,65]);P.burst("🕵️","rise",14);P.log(`动用论坛节点溯源抓包护短空降号「${D.charAnon}」真实定位：${D.charLoc}`);draw()},
    vote(tid,side){const t=D.deepThreads.find(x=>x.id===tid);if(t&&!pkVoted[tid]){if(side==="a")t.pk.an++;else t.pk.bn++;pkVoted[tid]=side;P.log(`在论坛热帖站队投给「${side==='a'?t.pk.a:t.pk.b}」`);draw()}},
    cycMask(){maskIdx=(maskIdx+1)%masks.length;draw()},
    upFl(tid,no){const t=D.deepThreads.find(x=>x.id===tid),f=(t&&t.floors)?t.floors.find(x=>x.no===no):null;if(f)f.lk=(f.lk||1)+1;draw()},
    upWall(wi,ci){const c=D.wallPosts.at(wi)&&D.wallPosts.at(wi).cmts.at(ci);if(c)c.lk=(c.lk||1)+1;draw()},
    replyDeep(){
      const v=P.$("bbs-fi").value.trim();if(!v)return;const t=D.deepThreads.find(x=>x.id===curTid);if(!t)return;t.floors=t.floors||[];
      t.floors.push({no:(t.floors.length+1)+"L",id:masks.at(maskIdx),t:v,lk:1},{no:(t.floors.length+2)+"L",id:D.charAnon,isChar:true,t:`@${masks.at(maskIdx)} 换个马甲我也认得出你的标点习惯。别熬夜刷匿名帖了，出来抱一会儿。`,lk:128});
      P.log(`在深水区披马甲「${masks.at(maskIdx)}」盖楼：“${v}”，被他的空降号当场认出`);draw();
    },
    repWall(wid){const v=P.$("bw-"+wid).value.trim();if(!v)return;const w=D.wallPosts.find(x=>x.id===wid);if(w){w.cmts=w.cmts||[];w.cmts.push({id:"#匿名小猫",t:v,lk:1});P.log(`在表白墙 ${w.no} 下匿名留言：“${v}”`)}draw()},
    newWall(){
      const v=P.$("bw-new").value.trim();if(!v)return P.toast("⚠️ 先写点投稿内容吧");
      D.wallPosts.unshift({id:Date.now(),no:"💌 表白墙新稿 · 刚刚上墙",type:"实时投稿",time:"刚刚",body:v,cmts:[{id:D.charAnon,isChar:true,t:"投稿人已由家属认领带走，闲人免回。",lk:520}]});
      P.burst("💌","rise",16);P.log(`在表白墙发起匿名新投稿：“${v}”，被他一秒抢沙发认领`);draw();
    }
  };
  window.__PRISM_RERENDER=draw;draw();
}
})();

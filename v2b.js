(function(){
const P=window.PrismOS,D=window.PRISM_DATA||{};
if(!P)return;
const id=+D.appId;

if(id===10){
  D.charName=D.charName||"他";
  D.broGroup=Object.assign({
    name:D.groupName||"死党无内鬼私密群 (5)",
    revokedSecret:D.revokedSecret||"你们懂个屁，她刚才手冰凉往我怀里钻的时候，老子命都想直接给她。",
    redPacket:Object.assign({title:"少在她面前瞎爆料 · 封口费",total:"8,888",myTake:"6,666",list:["死党A：抢到 888 元","死党B：抢到 1,334 元 (嘴已焊死🤐)"]},D.redPacket||{}),
    msgs:D.msgs||[]
  },D.broGroup||{});
  D.famGroup=Object.assign({
    name:"相亲相爱一家人 (12)",
    msgs:[
      {type:"sys",t:"家族长辈群历史记录"},
      {who:"other",name:"长辈亲戚",ava:"亲",t:"周末有个世交家的优秀相亲局，去见一面吃顿饭？"},
      {who:"char",t:"不用安排了，我有女朋友了，感情很稳定，正准备挑日子带她正式回家。"},
      {who:"other",name:"母亲",ava:"母",t:"终于肯松口啦！见面大红包早就备好了，千万照顾好人家姑娘❤️"},
      {who:"char",t:"嗯，她脸皮薄怕生，到时候你们别太热情吓着她，凡事有我。"}
    ]
  },D.famGroup||{});
  D.searchDB=D.searchDB&&D.searchDB.length?D.searchDB:[
    {kw:"戒指",date:"1个月前",hit:"他：女孩子睡觉浅，用细丝线量无名指会不会弄醒她？"},
    {kw:"吃醋",date:"3周前",hit:"死党：今天某人脸黑了一下午 → 他：有个没眼力见的给她送奶茶，已被我退回去了。"},
    {kw:"初见",date:"半年前",hit:"他：今天见到一个人，笑起来眼睛弯弯的。完了，好像栽了。"},
    {kw:"怕冷",date:"2周前",hit:"他：把副驾座椅加热和恒温杯垫全改好了，她冬天手脚冰。"}
  ];
  D.album=D.album&&D.album.length?D.album:[
    {em:"📱",tit:"死党偷拍：他盯着你的照片嘴角上扬",desc:"开会间隙盯着手机屏保傻笑的铁证"},
    {em:"💍",tit:"他发进群参谋的三版高定钻戒手绘图",desc:"亲手批注：戒臂磨圆润一点，怕硌到她的手"},
    {em:"🍲",tit:"他在厨房学煲暖胃甜汤的实录照",desc:"为了哄人亲自下厨试做了四锅甜汤"}
  ];

  const st=document.createElement("style");
  st.textContent=`.g10{max-width:480px;margin:0 auto;width:100%;min-height:100%;height:max-content;background:var(--bg);color:var(--tx);padding-bottom:26px;transition:.2s}
  .g10-light{--bg:#EDEDED;--hd:#F7F7F7;--cd:#FFFFFF;--me:#95EC69;--met:#111111;--tx:#191919;--mt:#888888;--bd:rgba(0,0,0,.07);--ac:#07C160}
  .g10-dark{--bg:#121212;--hd:#1E1E1E;--cd:#2C2C2C;--me:#3EB575;--met:#FFFFFF;--tx:#ECECEC;--mt:#8E8E8E;--bd:rgba(255,255,255,.08);--ac:#07C160}
  .g10-top{position:sticky;top:0;z-index:35;background:var(--hd);border-bottom:.5px solid var(--bd);padding:9px 11px 8px}
  .g10-gsw{display:grid;grid-template-columns:1fr 1fr;gap:5px;background:rgba(128,128,128,.12);padding:3px;border-radius:9px;margin-top:7px}
  .g10-gsw div{padding:5.5px 4px;text-align:center;font-size:11px;font-weight:800;border-radius:7px;cursor:pointer;color:var(--mt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .g10-gsw div.on{background:var(--cd);color:var(--tx);box-shadow:0 1px 3px rgba(0,0,0,.08)}
  .g10-tools{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:7px}
  .g10-tb{padding:5.5px 2px;border-radius:7px;border:.5px solid var(--bd);background:var(--cd);color:var(--tx);font-size:10px;font-weight:800;cursor:pointer;text-align:center;white-space:nowrap}
  .g10-tb.on{background:var(--ac);color:#FFF;border-color:var(--ac)}
  .g10-stream{padding:12px 11px;display:flex;flex-direction:column;gap:12px}
  .g10-sys{text-align:center;font-size:10.5px;color:var(--mt);background:rgba(128,128,128,.13);padding:3.5px 10px;border-radius:6px;align-self:center;max-width:90%}
  .g10-row{display:flex;gap:9px;align-items:flex-start;width:100%}.g10-row.me{flex-direction:row-reverse}
  .g10-ava{width:37px;height:37px;border-radius:5px;background:#4A5568;color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;flex-shrink:0;overflow:hidden;cursor:pointer}
  .g10-ava img{width:100%;height:100%;object-fit:cover}
  .g10-col{display:flex;flex-direction:column;align-items:flex-start;max-width:calc(100% - 54px)}.g10-row.me .g10-col{align-items:flex-end}
  .g10-nm{font-size:10.5px;color:var(--mt);margin:0 0 3px 2px}
  .g10-bub{position:relative;display:inline-block;width:fit-content;max-width:100%;padding:8px 11px;border-radius:6px;background:var(--cd);color:var(--tx);font-size:12.5px;line-height:1.48;box-shadow:0 1px 2px rgba(0,0,0,.04);word-break:normal;overflow-wrap:break-word;white-space:pre-wrap}
  .g10-row.me .g10-bub{background:var(--me);color:var(--met)}
  .g10-red{width:206px;border-radius:8px;overflow:hidden;background:#FA9D3B;color:#FFF;cursor:pointer}.g10-red.open{opacity:.82;background:#F3B878}
  .g10-chip{padding:4.5px 8px;border-radius:7px;background:var(--bg);color:var(--tx);font-size:10.5px;font-weight:700;cursor:pointer;border:.5px solid var(--bd);white-space:nowrap}
  .g10-inp{flex:1;padding:7px 10px;border-radius:7px;border:.5px solid var(--bd);background:var(--bg);color:var(--tx);font-size:12px;outline:none}
  .g10-btn{padding:7px 12px;border-radius:7px;border:none;background:var(--ac);color:#FFF;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap}`;
  document.head.appendChild(st);
  let dark=false,grp="bro",revCracked=false,allStt=false,oneStt={},redOpened=false,panel="",kwHit=D.searchDB.at(0);

  function draw(){
    P.stage().style.background=dark?"#121212":"#EDEDED";
    const curG=grp==="bro"?D.broGroup:D.famGroup;
    P.stage().innerHTML=`<div class="g10 ${dark?'g10-dark':'g10-light'}">
      <div class="g10-top">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <div style="min-width:0"><b style="font-size:13.5px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">👀 偷看他手机 · ${curG.name}</b></div>
          <div style="display:flex;gap:4px;flex-shrink:0">
            <span class="g10-tb" style="padding:3.5px 7px" onclick="G10.togP('search')">🔍搜记录</span>
            <span class="g10-tb" style="padding:3.5px 7px" onclick="G10.togP('album')">🖼️群相册</span>
            <span class="g10-tb" style="padding:3.5px 7px" onclick="G10.togP('studio')">⚙️装扮</span>
            <span class="g10-tb" style="padding:3.5px 7px" onclick="G10.togSkin()">${dark?'☀️':'🌙'}</span>
          </div>
        </div>
        <div class="g10-gsw">
          <div class="${grp==='bro'?'on':''}" onclick="G10.setG('bro')">🍺 死党/队友群</div>
          <div class="${grp==='fam'?'on':''}" onclick="G10.setG('fam')">🏠 他的家族长辈群</div>
        </div>
        ${grp==='bro'?`<div class="g10-tools">
          <div class="g10-tb ${revCracked?'on':''}" onclick="G10.crackRev()">🔒${revCracked?'已破译':'破译撤回'}</div>
          <div class="g10-tb ${allStt?'on':''}" onclick="G10.togAllStt()">🔊${allStt?'语音已开':'语音全转字'}</div>
          <div class="g10-tb ${redOpened?'on':''}" onclick="G10.openRed()">🧧${redOpened?'已偷领':'偷领红包'}</div>
          <div class="g10-tb" style="color:#E63946" onclick="G10.oopsPat()">🚨手滑拍人</div>
        </div>`:""}
      </div>
      ${panel==="search"?`<div style="margin:9px 11px;padding:11px;border-radius:10px;background:var(--cd);border:1px solid var(--ac)">
        <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:900;color:var(--ac);margin-bottom:6px"><span>🔍 搜索他群聊历史记录里的恋爱脑铁证</span><span style="cursor:pointer" onclick="G10.togP('')">✕</span></div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:7px">${D.searchDB.map((x,i)=>`<span class="g10-chip" style="${kwHit===x?'background:var(--ac);color:#FFF':''}" onclick="G10.pickKw(${i})">🔎 搜“${x.kw}”</span>`).join("")}</div>
        ${kwHit?`<div style="padding:8px 10px;border-radius:8px;background:var(--bg);font-size:11.5px;line-height:1.5"><div style="font-size:10px;color:var(--mt)">🕒 命中历史记录 · ${kwHit.date}</div><div style="margin-top:3px;font-weight:700">${kwHit.hit}</div></div>`:""}
      </div>`:""}
      ${panel==="album"?`<div style="margin:9px 11px;padding:11px;border-radius:10px;background:var(--cd);border:1px solid #FA9D3B">
        <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:900;color:#D97706;margin-bottom:6px"><span>🖼️ 群共享相册 · 抓包私藏照</span><span style="cursor:pointer" onclick="G10.togP('')">✕</span></div>
        ${D.album.map(a=>`<div onclick="G10.stealPic('${a.tit}')" style="padding:7px 8px;margin-bottom:5px;border-radius:8px;background:var(--bg);font-size:11.5px;cursor:pointer;display:flex;gap:8px;align-items:center"><span style="font-size:20px">${a.em||'📸'}</span><div style="flex:1"><b>${a.tit}</b><div style="font-size:10.5px;color:var(--mt)">${a.desc} (点此偷存原图)</div></div></div>`).join("")}
      </div>`:""}
      ${panel==="studio"?`<div style="margin:9px 11px;padding:11px;border-radius:10px;background:var(--cd);border:1px solid var(--ac)">
        <div style="font-size:11.5px;font-weight:900;color:var(--ac);margin-bottom:6px">⚙️ 偷改他的群昵称 & 头像直链同步（连通回执永久保存）</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px"><input class="g10-inp" id="g10-gn" value="${D.broGroup.name}" placeholder="死党群名"><input class="g10-inp" id="g10-cn" value="${D.charName}" placeholder="他的群昵称(可恶搞偷改)"></div>
        <input class="g10-inp" style="width:100%;margin-bottom:6px" id="g10-ca" value="${P.state.charAva||''}" placeholder="他的头像图片直链 URL...">
        <button class="g10-btn" style="width:100%" onclick="G10.saveStudio()">💾 保存修改并写入AI回执</button>
      </div>`:""}
      <div class="g10-stream">
        ${(curG.msgs||[]).map((m,mi)=>{
          if(m.type==="sys")return`<div class="g10-sys">${m.t}</div>`;
          const isChar=m.who==="char";
          if(m.revoked){
            return revCracked?`<div class="g10-row me"><div class="g10-ava">${P.avaHtml("char","TA")}</div><div class="g10-col"><div class="g10-nm" style="color:#E63946;font-weight:800">🔓 已破译他秒撤回的原话</div><div class="g10-bub" style="border:1.5px dashed #E63946">${D.broGroup.revokedSecret}</div></div></div>`
            :`<div class="g10-sys" style="cursor:pointer;color:#576B95;font-weight:800" onclick="G10.crackRev()">「${D.charName}」撤回了一条消息 [🕵️点此强行破译]</div>`;
          }
          if(m.red){
            const rp=D.broGroup.redPacket;
            return`<div class="g10-row me"><div class="g10-ava">${P.avaHtml("char","TA")}</div><div class="g10-col"><div class="g10-red ${redOpened?'open':''}" onclick="G10.openRed()"><div style="padding:10px 11px;display:flex;align-items:center;gap:8px"><span style="font-size:22px">🧧</span><div><div style="font-size:11.5px;font-weight:900">${rp.title}</div><div style="font-size:10px;opacity:.9">${redOpened?'已被你偷领 ¥'+rp.myTake:'点击偷拆封口费红包'}</div></div></div><div style="background:rgba(0,0,0,.12);padding:2.5px 11px;font-size:9.5px">群红包 · 总额 ¥${rp.total}</div></div>${redOpened?`<div style="margin-top:4px;padding:5px 8px;border-radius:6px;background:var(--cd);font-size:10.5px;color:var(--mt)">${(rp.list||[]).join(" ∣ ")}<br><b style="color:#E63946">🐾 你顺走手气最佳：¥${rp.myTake}</b></div>`:""}</div></div>`;
          }
          const nm=m.name||"群友";
          return`<div class="g10-row ${isChar?'me':''}">
            <div class="g10-ava" onclick="${isChar?'':'G10.patWho(\''+nm.replace(/'/g,"")+'\')'}">${isChar?P.avaHtml("char","TA"):(m.ava||nm.slice(0,1))}</div>
            <div class="g10-col">
              ${isChar?'':`<div class="g10-nm">${nm}</div>`}
              ${m.voice?`<div class="g10-bub" style="cursor:pointer;min-width:118px" onclick="G10.tapV(${mi})"><div style="font-weight:800">▶ ${m.voice} ▁▃▅▃▂</div>${(allStt||oneStt[mi])?`<div style="margin-top:5px;padding-top:4px;border-top:.5px dashed rgba(128,128,128,.35);font-size:11.5px">${m.stt}</div>`:`<div style="font-size:9.5px;opacity:.65;margin-top:1px">点此转文字</div>`}</div>`
              :`<div class="g10-bub">${m.t||""}</div>`}
            </div>
          </div>`;
        }).join("")}
      </div>
      <div style="margin:4px 11px 0;padding:10px;border-radius:11px;background:var(--cd);border:.5px solid var(--bd)">
        <div style="font-size:11px;font-weight:800;color:var(--ac);margin-bottom:6px">📢 趁他不在 · 点下方胶囊一键替他在群里搞事发话：</div>
        <div style="display:flex;gap:5px;overflow-x:auto;padding-bottom:6px">
          <span class="g10-chip" onclick="G10.quickSend(1)">👑 宣布家庭地位</span>
          <span class="g10-chip" onclick="G10.quickSend(2)">🕵️ 正宫亮牌吓死党</span>
          <span class="g10-chip" onclick="G10.quickSend(3)">🎣 套话诈出惊喜内幕</span>
          <span class="g10-chip" onclick="G10.quickSend(4)">🏷️ 偷改他昵称老婆奴</span>
        </div>
        <div style="display:flex;gap:6px"><input class="g10-inp" id="g10-in" placeholder="自由打字以他的账号发群消息..." onkeydown="if(event.key==='Enter')G10.sendCustom()"><button class="g10-btn" onclick="G10.sendCustom()">替他发送</button></div>
      </div>
    </div>`;
  }
  window.G10={
    togSkin(){dark=!dark;draw()},
    setG(g){grp=g;P.log(g==="fam"?`偷偷切到他的家族长辈群，看到他当众回绝相亲护着我`:"切回他的死党群偷看");draw()},
    togP(p){panel=panel===p?"":p;if(panel==="search")P.log("在死党群搜出他密谋惊喜与吃醋的历史记录");if(panel==="album")P.log("点开群相册发现他看我照片傻笑的偷拍照");draw()},
    pickKw(i){kwHit=D.searchDB.at(i);if(kwHit)P.log(`在群聊搜索关键词「${kwHit.kw}」，抓包记录：${kwHit.hit}`);draw()},
    stealPic(tit){P.vibrate(35);P.burst("📸","rise",14);P.log(`把群相册里的《${tit}》偷偷原图转发到了我自己手机留证`)},
    saveStudio(){
      const gn=P.$("g10-gn").value.trim()||D.broGroup.name,cn=P.$("g10-cn").value.trim()||D.charName,ca=P.$("g10-ca").value.trim();
      D.broGroup.name=gn;D.charName=cn;if(ca)P.state.charAva=ca;
      P.log(`【群聊窥屏器装扮同步指令】请AI后续保留：群名="${gn}"，他的群昵称="${cn}"`+(ca?`，charAva="${ca}"`:""),true);
      panel="";draw();P.toast("✅ 已保存并写入底部回执！");
    },
    crackRev(){if(!revCracked){revCracked=true;P.vibrate([35,45]);P.burst("🔓","rise",16);P.log(`强行破译了他在群里刚撤回的炫耀原话：“${D.broGroup.revokedSecret}”`);draw()}},
    togAllStt(){allStt=!allStt;if(allStt){P.playTrack("breath");P.log("一键展开了群内所有语音条转文字")}draw()},
    tapV(mi){oneStt[mi]=!oneStt[mi];P.playTone(360,"triangle",0.2,0.1);draw()},
    openRed(){if(!redOpened){redOpened=true;P.vibrate(40);P.burst("🧧","rise",18);P.log(`趁他不在偷拆了封口费红包，顺走最大包 ¥${D.broGroup.redPacket.myTake}`);draw()}},
    patWho(nm){
      const curG=grp==="bro"?D.broGroup:D.famGroup;
      curG.msgs.push({type:"sys",t:`🚨 我拍了拍「${nm}」的脑袋`},{who:"other",name:nm,ava:nm.slice(0,1),t:grp==="bro"?"？？？卧槽这个点拍我干嘛？等等，不会是嫂子正拿着他手机偷看吧？！！":"哎呀大晚上拍我，是带着准媳妇在看群吗？快发张合照看看❤️"});
      P.vibrate([55,40,75]);P.burst("😱","fall",16);P.log(`偷翻群聊时手滑拍了拍「${nm}」，暴露我正在偷看他手机！`);draw();
    },
    oopsPat(){G10.patWho(grp==="bro"?"死党":"长辈")},
    quickSend(kind){
      const curG=grp==="bro"?D.broGroup:D.famGroup;
      if(kind===1){const tx="正式通知：以后家里我女朋友说了算，找我聚会先找她批假条。";curG.msgs.push({who:"char",t:tx},{who:"other",name:grp==="bro"?"损友":"表妹",ava:"🍋",t:"啧啧这自觉性我给满分！！已截图永久保存！！"});P.burst("👑","rise",16);P.log(`拿他手机在群里宣布家庭地位：“${tx}”`)}
      else if(kind===2){const tx="大家好呀～我是本人，刚刚你们爆的料和红包我全笑纳啦😊✨";curG.msgs.push({who:"char",t:tx},{who:"other",name:grp==="bro"?"损友":"母亲",ava:"🎉",t:grp==="bro"?"卧槽嫂子本尊驾到了？！全体起立敬礼！！🫡":"哎哟乖孩子你好呀！！他要是敢欺负你随时告状！！"});P.burst("🕵️","rise",18);P.log(`拿他手机在「${curG.name}」亮明本尊身份，全群瞬间沸腾`)}
      else if(kind===3){const tx="上次说的那个惊喜筹备到哪一步了？发出来我再核对一眼。";curG.msgs.push({who:"char",t:tx},{who:"other",name:"知情死党",ava:"D",t:"报告！鲜花灯串和定制戒指盒全按你交代的锁在保险柜了，保证嫂子一点风声都不知道！"});P.burst("🎣","rise",16);P.log("冒充他的语气在群里套话，成功诈出了他偷偷筹备惊喜的内幕！")}
      else if(kind===4){D.charName="全天下第一老婆奴";curG.msgs.push({type:"sys",t:`🏷️ 群昵称已修改为「全天下第一老婆奴」`},{who:"other",name:"损友",ava:"B",t:"哈哈哈哈这群昵称！！手机绝对落进嫂子手里了！！"});P.burst("🏷️","rise",16);P.log("趁他不在把他的群昵称偷偷改成了「全天下第一老婆奴」")}
      draw();
    },
    sendCustom(){
      const v=P.$("g10-in").value.trim();if(!v)return;const curG=grp==="bro"?D.broGroup:D.famGroup;
      curG.msgs.push({who:"char",t:v},{who:"other",name:grp==="bro"?"死党":"亲友",ava:"👀",t:"咦这说话语气软乎乎的……手机该不会在嫂子手上吧🤭"});
      P.log(`【拿他手机替他发群聊】我在「${curG.name}」发出：“${v}”`);draw();
    }
  };
  window.__PRISM_RERENDER=draw;draw();
}

else if(id===11){
  D.charName=D.charName||"他";D.userName=D.userName||"我";
  D.patSuffix=D.patSuffix||"的掌心并塞了一颗奶糖";D.distKm=typeof D.distKm==="number"?D.distKm:1.8;
  D.callScene=Object.assign({desc:"视频1秒接通，昏暗微光映着他立体深邃的眉眼，他偏头看了镜头一眼：",line:"“怎么突然打视频查岗？放心，马上就到你楼下了。”"},D.callScene||{});
  D.msgs=D.msgs||[];
  const st=document.createElement("style");
  st.textContent=`.wc11{max-width:480px;margin:0 auto;width:100%;min-height:100%;height:max-content;background:var(--bg);color:var(--tx);padding-bottom:24px;transition:.22s}
  .wc-wx{--bg:#EDEDED;--hd:#F7F7F7;--cd:#FFFFFF;--me:#95EC69;--met:#111111;--tx:#191919;--mt:#888888;--bd:rgba(0,0,0,.07);--ac:#07C160;--rad:7px}
  .wc-im{--bg:#FFFFFF;--hd:rgba(248,248,250,.96);--cd:#E9E9EB;--me:#007AFF;--met:#FFFFFF;--tx:#111111;--mt:#8E8E93;--bd:rgba(0,0,0,.08);--ac:#007AFF;--rad:18px}
  .wc-dk{--bg:#0E0F12;--hd:#18191F;--cd:#262830;--me:#0A84FF;--met:#FFFFFF;--tx:#F2F2F7;--mt:#8E8E96;--bd:rgba(255,255,255,.08);--ac:#0A84FF;--rad:16px}
  .wc11-hd{position:sticky;top:0;z-index:35;background:var(--hd);backdrop-filter:blur(10px);padding:10px 11px;border-bottom:.5px solid var(--bd);display:flex;justify-content:space-between;align-items:center;gap:6px}
  .wc11-pill{padding:4px 8.5px;border-radius:12px;font-size:10px;font-weight:800;background:var(--cd);color:var(--tx);cursor:pointer;border:.5px solid var(--bd);white-space:nowrap}
  .wc11-pill.on{background:var(--ac);color:#FFF;border-color:var(--ac)}
  .wc11-list{padding:12px 11px;display:flex;flex-direction:column;gap:12px}
  .wc11-sys{text-align:center;font-size:10.5px;color:var(--mt);background:rgba(128,128,128,.12);padding:3.5px 10px;border-radius:8px;align-self:center}
  .wc11-row{display:flex;gap:9px;align-items:flex-start;width:100%}.wc11-row.me{flex-direction:row-reverse}
  .wc11-ava{width:37px;height:37px;border-radius:var(--ava-r,6px);background:#3B4252;color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;flex-shrink:0;overflow:hidden;cursor:pointer}
  .wc-im .wc11-ava,.wc-dk .wc11-ava{--ava-r:50%}.wc11-ava img{width:100%;height:100%;object-fit:cover}
  .wc11-col{display:flex;flex-direction:column;align-items:flex-start;max-width:calc(100% - 54px)}.wc11-row.me .wc11-col{align-items:flex-end}
  .wc11-bub{position:relative;display:inline-block;width:fit-content;max-width:100%;padding:8.5px 12px;border-radius:var(--rad);background:var(--cd);color:var(--tx);font-size:13px;line-height:1.48;cursor:pointer;word-break:normal;overflow-wrap:break-word;box-shadow:0 1px 2px rgba(0,0,0,.04)}
  .wc11-row.me .wc11-bub{background:var(--me);color:var(--met)}
  .wc11-qt{margin-top:4px;padding:4px 8px;border-radius:6px;background:rgba(128,128,128,.13);color:var(--mt);font-size:10.5px;max-width:100%}
  .wc11-stk{position:absolute;top:-9px;right:-8px;background:#FFF;border-radius:12px;padding:1px 5px;font-size:11px;box-shadow:0 2px 6px rgba(0,0,0,.16);z-index:3}
  .wc11-row.me .wc11-stk{right:auto;left:-8px}
  .wc11-ink{position:relative;overflow:hidden}.wc11-ink.blur span{filter:blur(6px);opacity:.35;transition:.35s;user-select:none}
  .wc11-ink.blur::after{content:"✨ 隐形墨水星尘 · 点击指尖擦开";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:800;color:var(--ac);background:repeating-radial-gradient(circle,rgba(128,128,128,.12) 0 2px,transparent 3px 6px)}
  .wc11-pay{width:214px;border-radius:10px;overflow:hidden;background:#F99D3B;color:#FFF;cursor:pointer}.wc11-pay.done{background:#F5BE82}
  .wc11-pred{width:214px;border-radius:10px;overflow:hidden;background:linear-gradient(135deg,#E63946,#D62828);color:#FFF;cursor:pointer}.wc11-pred.done{opacity:.82}
  .wc11-live{width:226px;padding:11px;border-radius:12px;background:linear-gradient(140deg,#1F2433,#342B47);color:#FFF;cursor:pointer;position:relative}
  .wc11-inp{flex:1;padding:8px 12px;border-radius:18px;border:.5px solid var(--bd);background:var(--cd);color:var(--tx);font-size:12.5px;outline:none}
  .wc11-btn{padding:7px 13px;border-radius:16px;border:none;background:var(--ac);color:#FFF;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap}`;
  document.head.appendChild(st);
  let skin=0,livePlayId=null,inkOpen={},sttOpen={},quoteTxt="",callOpen=false,studioOpen=false;
  const stks=["","❤️","‼️","👍","🐾","😂"],skins=["wc-wx","wc-im","wc-dk"],bgs=["#EDEDED","#FFFFFF","#0E0F12"];

  function draw(){
    P.stage().style.background=bgs.at(skin);
    P.stage().innerHTML=`<div class="wc11 ${skins.at(skin)}">
      <div class="wc11-hd">
        <div style="min-width:0"><b style="font-size:14.5px">${D.charName}</b><span style="font-size:10px;color:var(--ac);font-weight:800;margin-left:3px">${skin===0?'🟢微信':'🔵iMessage'}</span><div style="font-size:9.5px;color:var(--mt)">点气泡贴纸 · 点↩︎引用回复</div></div>
        <div style="display:flex;gap:4px;flex-shrink:0">
          <span class="wc11-pill" style="color:var(--ac)" onclick="W11.togCall()">📞通话</span>
          <span class="wc11-pill ${skin===0?'on':''}" onclick="W11.setSkin(0)">🟢</span>
          <span class="wc11-pill ${skin===1?'on':''}" onclick="W11.setSkin(1)">🔵</span>
          <span class="wc11-pill ${skin===2?'on':''}" onclick="W11.setSkin(2)">🌙</span>
          <span class="wc11-pill" onclick="W11.togStudio()">🖼️</span>
        </div>
      </div>
      ${callOpen?`<div style="margin:10px 11px;padding:13px;border-radius:16px;background:linear-gradient(155deg,#191B26,#2A233B);color:#FFF"><div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:10.5px;color:#1ED760;font-weight:900">● 视频实时接通中</span><span style="cursor:pointer;padding:2px 8px;border-radius:10px;background:#FF3B30;font-size:10px;font-weight:800" onclick="W11.togCall()">挂断</span></div><div style="font-size:12px;color:#D8D4E8;margin-top:8px;line-height:1.5">${D.callScene.desc}</div><div onclick="P.playTrack('breath')" style="margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.1);color:#FFE599;font-size:12px;font-weight:700;cursor:pointer">🔊 ${D.callScene.line}</div></div>`:""}
      ${studioOpen?`<div style="margin:10px 11px;padding:11px;border-radius:12px;background:var(--cd);border:1px solid var(--ac)">
        <div style="font-size:11.5px;font-weight:900;color:var(--ac);margin-bottom:6px">🖼️ 备注名、拍一拍后缀与双人头像设置（连通回执永久保存）</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:5px"><input class="wc11-inp" style="background:var(--bg)" id="w11-cn" value="${D.charName}" placeholder="给他的专属备注"><input class="wc11-inp" style="background:var(--bg)" id="w11-pt" value="${D.patSuffix}" placeholder="拍一拍小尾巴"></div>
        <input class="wc11-inp" style="background:var(--bg);width:100%;margin-bottom:5px" id="w11-ca" value="${P.state.charAva||''}" placeholder="他的头像直链 URL...">
        <input class="wc11-inp" style="background:var(--bg);width:100%;margin-bottom:6px" id="w11-ua" value="${P.state.userAva||''}" placeholder="我的头像直链 URL...">
        <button class="wc11-btn" style="width:100%" onclick="W11.saveStudio()">💾 保存并写入底部回执</button>
      </div>`:""}
      <div class="wc11-list">
        ${D.msgs.map((m,idx)=>{
          const mid=m.id||(idx+1);m.id=mid;
          if(m.type==="sys")return`<div class="wc11-sys">${m.t}</div>`;
          const isMe=m.who==="me"||m.who==="user",stkH=m.stk?`<span class="wc11-stk">${m.stk}</span>`:"";
          let inner="";
          if(m.voice){
            const vo=typeof m.voice==="object"?m.voice:{dur:m.voice,stt:m.stt||""};
            inner=`<div class="wc11-bub" onclick="W11.tapVoice(${mid})">${stkH}<div style="font-weight:800">▶ ${vo.dur||"0:05"} ▁▃▅▇▄▂</div>${sttOpen[mid]!==false?`<div style="margin-top:5px;padding-top:4px;border-top:.5px dashed rgba(128,128,128,.3);font-size:11.5px">${vo.stt}</div>`:""}</div>`;
          }else if(m.live){
            const isOn=livePlayId===mid;
            inner=`<div class="wc11-live" onclick="W11.playLive(${mid})">${stkH}<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px"><span style="background:${isOn?'#1ED760':'rgba(255,255,255,.2)'};color:${isOn?'#06210E':'#FFF'};font-size:9.5px;font-weight:900;padding:1.5px 7px;border-radius:10px">◎ LIVE ${isOn?'播放中...':'点此播3秒实况'}</span><span style="font-size:10px;opacity:.75" onclick="event.stopPropagation();W11.cycStk(${mid})">贴纸☺</span></div><div style="font-size:12px;line-height:1.5;color:${isOn?'#FFE599':'#EAECEF'}">${isOn?m.live.motion:m.live.cover}</div></div>`;
          }else if(m.ink){
            inner=`<div class="wc11-bub wc11-ink ${inkOpen[mid]?'':'blur'}" onclick="W11.openInk(${mid})">${stkH}<span>${m.ink}</span></div>`;
          }else if(m.pwdRed){
            inner=`<div class="wc11-pred ${m.pwdRed.opened?'done':''}" onclick="W11.openPwdRed(${mid})"><div style="position:relative;padding:11px 12px;display:flex;align-items:center;gap:9px">${stkH}<span style="font-size:23px">🧧</span><div><div style="font-size:12px;font-weight:900">口令：「${m.pwdRed.pwd}」</div><div style="font-size:10.5px;opacity:.92">${m.pwdRed.opened?'已领 ¥'+m.pwdRed.amt:'点击自动发出羞耻口令拆红包'}</div></div></div><div style="background:rgba(0,0,0,.15);padding:3px 12px;font-size:9.5px">专属口令红包</div></div>`;
          }else if(m.pay){
            inner=`<div class="wc11-pay ${m.pay.claimed?'done':''}" onclick="W11.claimPay(${mid})"><div style="position:relative;padding:11px 12px;display:flex;align-items:center;gap:9px">${stkH}<span style="font-size:23px">${m.pay.claimed?'✓':'¥'}</span><div><div style="font-size:14px;font-weight:900">¥ ${m.pay.amt}</div><div style="font-size:10.5px;opacity:.92">${m.pay.claimed?'已收款 · 存入零钱':(m.pay.note||'专属转账')}</div></div></div><div style="background:rgba(0,0,0,.1);padding:3px 12px;font-size:9.5px;display:flex;justify-content:space-between"><span>${skin===0?'微信转账':'Apple Cash'}</span><span onclick="event.stopPropagation();W11.cycStk(${mid})">点贴表情</span></div></div>`;
          }else if(m.card){
            inner=`<div onclick="W11.bindCard(${mid})" style="width:218px;padding:11px 12px;border-radius:11px;background:linear-gradient(135deg,#23202E,#3D3352);color:#F3D078;cursor:pointer;position:relative;border:1px solid rgba(243,208,120,.35)">${stkH}<div style="font-size:10px;opacity:.8">💳 BLACK CENTURION · 亲密付</div><div style="font-size:12.5px;font-weight:900;color:#FFF;margin:4px 0">${m.card.title}</div><div style="font-size:10.5px">${m.card.limit} · <b>${m.card.bound?'✓ 已绑定激活':'点此一键绑定'}</b></div></div>`;
          }else if(m.loc){
            inner=`<div onclick="W11.pullCloser()" style="width:214px;padding:10px 12px;border-radius:10px;background:var(--cd);border:1px solid var(--ac);cursor:pointer;position:relative">${stkH}<div style="font-size:11.5px;font-weight:900;color:var(--ac)">📍 实时位置共享中</div><div style="font-size:11.5px;margin-top:3px">距离你仅剩 <b>${D.distKm.toFixed(1)} km</b></div><div style="font-size:9.5px;color:var(--mt);margin-top:3px">👆 点击刷新催他加速开过来</div></div>`;
          }else{
            inner=`<div style="display:flex;align-items:center;gap:5px"><div class="wc11-bub" onclick="W11.cycStk(${mid})">${stkH}${m.t||m.text||""}</div>${isMe?'':`<span onclick="W11.setQuote(${mid})" style="font-size:11px;color:var(--mt);cursor:pointer">↩︎</span>`}</div>${m.quote?`<div class="wc11-qt">「${m.quote}」</div>`:""}`;
          }
          return`<div class="wc11-row ${isMe?'me':''}"><div class="wc11-ava" onclick="${isMe?'':'W11.patHim()'}">${isMe?P.avaHtml("user","我"):P.avaHtml("char","他")}</div><div class="wc11-col">${inner}</div></div>`;
        }).join("")}
      </div>
      <div style="margin:6px 11px 0;padding:9px;border-radius:14px;background:var(--hd);border:.5px solid var(--bd)">
        ${quoteTxt?`<div style="font-size:10.5px;color:var(--mt);background:var(--bg);padding:4px 8px;border-radius:6px;margin-bottom:6px;display:flex;justify-content:space-between"><span>↳ 引用：${quoteTxt}</span><span style="cursor:pointer" onclick="W11.clearQuote()">✕</span></div>`:""}
        <div style="display:flex;gap:6px;margin-bottom:7px;overflow-x:auto">
          <span class="wc11-pill" onclick="W11.patHim()">🐾 拍一拍他</span>
          <span class="wc11-pill" onclick="W11.sendInk()">✨ 隐形墨水密语</span>
          <span class="wc11-pill" onclick="W11.askPhoto()">📸 讨要实时自拍</span>
        </div>
        <div style="display:flex;gap:6px"><input class="wc11-inp" id="w11-in" placeholder="发消息（支持连发多条记入回执）..." onkeydown="if(event.key==='Enter')W11.send()"><button class="wc11-btn" onclick="W11.send()">发送</button></div>
      </div>
    </div>`;
  }
  window.W11={
    setSkin(s){skin=s;draw()},togStudio(){studioOpen=!studioOpen;draw()},
    togCall(){callOpen=!callOpen;if(callOpen){P.vibrate(35);P.log(`在私聊界面拨通了与${D.charName}的实时视频通话查岗`)}draw()},
    saveStudio(){
      const cn=P.$("w11-cn").value.trim()||D.charName,pt=P.$("w11-pt").value.trim()||D.patSuffix,ca=P.$("w11-ca").value.trim(),ua=P.$("w11-ua").value.trim();
      D.charName=cn;D.patSuffix=pt;if(ca)P.state.charAva=ca;if(ua)P.state.userAva=ua;
      P.log(`【私聊装扮同步指令】请AI后续保留：charName="${cn}"，拍一拍后缀="${pt}"`+(ca?`，charAva="${ca}"`:"")+(ua?`，userAva="${ua}"`:""),true);
      studioOpen=false;draw();P.toast("✅ 装扮已保存并写入回执！");
    },
    tapVoice(mid){sttOpen[mid]=sttOpen[mid]===false?true:false;P.playTrack("breath");P.log("点听了他的私聊语音条");draw()},
    setQuote(mid){const m=D.msgs.find(x=>x.id===mid);if(m&&(m.t||m.text)){quoteTxt=`${D.charName}：${m.t||m.text}`;draw();P.$("w11-in").focus()}},
    clearQuote(){quoteTxt="";draw()},
    cycStk(mid){const m=D.msgs.find(x=>x.id===mid);if(!m)return;const nxt=stks.at((stks.indexOf(m.stk||"")+1)%stks.length);m.stk=nxt;if(nxt){P.vibrate(25);P.burst(nxt,"rise",10);P.log(`给私聊气泡贴上了表情回应 ${nxt}`)}draw()},
    playLive(mid){livePlayId=mid;P.vibrate(30);P.playTrack("breath");P.log(`长按播放了他发来的LIVE实况照片`);draw();setTimeout(()=>{if(livePlayId===mid){livePlayId=null;draw()}},3400)},
    openInk(mid){if(!inkOpen[mid]){inkOpen[mid]=true;P.vibrate(35);P.burst("✨","rise",16);const m=D.msgs.find(x=>x.id===mid);P.log(`擦开隐形墨水看到他的真心话：“${m.ink}”`);draw();return}W11.cycStk(mid)},
    openPwdRed(mid){const m=D.msgs.find(x=>x.id===mid);if(!m||m.pwdRed.opened)return;m.pwdRed.opened=true;D.msgs.push({id:Date.now(),who:"me",t:m.pwdRed.pwd,stk:""},{id:Date.now()+1,type:"sys",t:`🧧 口令验证通过！你已领取 ¥${m.pwdRed.amt}`});P.vibrate(40);P.burst("🧧","rise",18);P.log(`发出羞耻口令“${m.pwdRed.pwd}”拆开了他发的 ¥${m.pwdRed.amt} 口令红包`);draw()},
    claimPay(mid){const m=D.msgs.find(x=>x.id===mid);if(!m||m.pay.claimed)return W11.cycStk(mid);m.pay.claimed=true;P.vibrate(40);P.burst("💰","rise",18);P.log(`收下了${D.charName}的 ¥${m.pay.amt} 转账`);draw()},
    bindCard(mid){const m=D.msgs.find(x=>x.id===mid);if(m&&!m.card.bound){m.card.bound=true;P.vibrate(35);P.burst("💳","rise",16);P.log(`绑定激活了${D.charName}赠予的无限额亲密付副卡`);draw()}},
    pullCloser(){D.distKm=Math.max(0,D.distKm-0.9);P.vibrate(30);if(D.distKm===0){D.msgs.push({id:Date.now(),type:"sys",t:"📍 双方位置已重合 (0.0m) · 他已抵达你楼下！"});P.burst("🚗","rise",16);P.log(`刷新实时位置共享，${D.charName}已抵达楼下0.0m`)}else P.log(`刷新实时共享位置，距离缩短至 ${D.distKm.toFixed(1)}km`);draw()},
    patHim(){D.msgs.push({id:Date.now(),type:"sys",t:`🐾 我拍了拍「${D.charName}」${D.patSuffix}`});P.vibrate(30);P.log(`在私聊拍了拍「${D.charName}」${D.patSuffix}`);draw()},
    sendInk(){const v=P.$("w11-in").value.trim()||"其实我也很想你，快点过来抱抱我～";D.msgs.push({id:Date.now(),who:"me",ink:v,stk:""});P.$("w11-in").value="";P.burst("✨","rise",14);P.log(`【发送隐形墨水】我发送：“${v}”`);draw()},
    askPhoto(){D.msgs.push({id:Date.now(),who:"me",t:"发张实时自拍给我查岗！",stk:"🐾"});P.log(`【私聊查岗】我向${D.charName}讨要实时自拍`);draw()},
    send(){const v=P.$("w11-in").value.trim();if(!v)return;D.msgs.push({id:Date.now(),who:"me",quote:quoteTxt,t:v,stk:""});quoteTxt="";P.$("w11-in").value="";P.log(`【私聊发消息】我对「${D.charName}」说：“${v}”`);draw()}
  };
  window.__PRISM_RERENDER=draw;draw();
}
})();

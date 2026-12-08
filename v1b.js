(function(){
const P=window.PrismOS,D=window.PRISM_DATA||{};
if(!P)return;
const id=+D.appId;

if(id===3){
  D.charName=D.charName||"他";D.userName=D.userName||"我";
  D.superTopic=Object.assign({name:"双人专属超话",lv:"LV.12 金牌主持",days:30,fans:"10.2万",signed:false},D.superTopic||{});
  D.paparazzi=Object.assign({from:"娱乐百晓生 (狗仔娱记)",price:"500万",status:0,preview:"📸 [高清原片水印小样] 深夜街角轿车旁，他将你严严实实护在大衣怀里挡风，低头替你整理围巾时眼神温柔拉丝。"},D.paparazzi||{});
  D.hisSecretLikes=D.hisSecretLikes||[];
  D.trends=D.trends&&D.trends.length?D.trends:[{rank:1,topic:"#深夜专车接人恋情实锤#",heat:"482.5万",tag:"爆",tc:"#FF2D55"}];
  D.feeds=D.feeds||[];
  const st=document.createElement("style");
  st.textContent=`.wb{max-width:480px;margin:0 auto;min-height:100%;background:var(--wbg);color:var(--wtx);padding-bottom:24px;transition:.2s}
  .wb-t0{--wbg:#F2F2F2;--wcd:#FFFFFF;--wsub:#F8F8F8;--wtx:#333333;--wmt:#939393;--wac:#FF8200;--wlnk:#507DAF;--wbd:#EAEAEA;--whd:#FFFFFF}
  .wb-t1{--wbg:#0F0F12;--wcd:#1A1A1F;--wsub:#24242C;--wtx:#EBEBF0;--wmt:#888894;--wac:#FF8200;--wlnk:#7DA8E0;--wbd:rgba(255,255,255,.08);--whd:#16161B}
  .wb-t2{--wbg:#FFF4F7;--wcd:#FFFFFF;--wsub:#FFF0F5;--wtx:#2D1B22;--wmt:#9E7B88;--wac:#FF4D79;--wlnk:#C94A78;--wbd:rgba(255,77,121,.12);--whd:#FFF8FA}
  .wb-hd{position:sticky;top:0;z-index:30;background:var(--whd);padding:9px 12px 0;border-bottom:.5px solid var(--wbd)}
  .wb-sbar{display:flex;gap:7px;align-items:center}
  .wb-sinp{flex:1;background:var(--wsub);border:none;border-radius:16px;padding:6.5px 12px;font-size:12px;color:var(--wtx);outline:none}
  .wb-tabs{display:flex;justify-content:space-around;margin-top:8px;font-size:13px;font-weight:700;color:var(--wmt)}
  .wb-tabs span{padding:6px 4px 8px;cursor:pointer;position:relative}
  .wb-tabs span.on{color:var(--wtx);font-weight:900}
  .wb-tabs span.on::after{content:"";position:absolute;bottom:0;left:20%;width:60%;height:3px;border-radius:3px;background:var(--wac)}
  .wb-row{display:flex;align-items:center;justify-content:space-between;padding:11px 14px;background:var(--wcd);border-bottom:.5px solid var(--wbd);cursor:pointer}
  .wb-rk{width:24px;font-weight:900;font-size:14px;color:#999}.wb-rk.top{color:#F23030;font-style:italic}
  .wb-tag{font-size:9.5px;font-weight:800;color:#FFF;padding:1.5px 5px;border-radius:4px;margin-left:6px;flex-shrink:0}
  .wb-card{background:var(--wcd);margin-bottom:8px;padding:12px 14px;border-top:.5px solid var(--wbd);border-bottom:.5px solid var(--wbd)}
  .wb-ava{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#FF9B30,#FF6600);color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;flex-shrink:0;overflow:hidden}
  .wb-v{color:#FFB400;font-size:10px;font-weight:800}.wb-ht{color:var(--wlnk);font-weight:700;cursor:pointer}
  .wb-igrid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:8px}.wb-igrid img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:6px}
  .wb-acts{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;margin-top:10px;padding-top:8px;border-top:.5px solid var(--wbd);font-size:11.5px;color:var(--wmt);font-weight:700}
  .wb-acts div{cursor:pointer}.wb-cbox{margin-top:9px;background:var(--wsub);border-radius:8px;padding:9px 10px;font-size:12px}
  .wb-sub{margin:4px 0 6px 10px;padding:5px 8px;background:var(--wcd);border-radius:6px;border-left:2.5px solid var(--wac);font-size:11px;color:var(--wmt)}
  .wb-btn{background:var(--wac);color:#FFF;border:none;border-radius:15px;padding:5px 12px;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}
  .wb-btn.gh{background:var(--wsub);color:var(--wtx);border:.5px solid var(--wbd)}`;
  document.head.appendChild(st);
  let th=0,view=0,curTp="",voted={},openCmt={},studioOpen=false,pubOpen=false,addImgId=null;
  const thIcons=["☀️橙白","🌙暗夜","🌸星粉"];
  function getFeedsForTopic(tp){
    if(!tp)return D.feeds;
    const exact=D.feeds.filter(f=>f.topic===tp);
    if(exact.length>=3)return exact;
    const extra=[
      {id:9901,topic:tp,user:"冲浪吃瓜鹅",vip:"金V · 娱乐观察员",ip:"热门",time:"5分钟前",imgs:[],text:`带着词条 ${tp} 前排汇总！刚翻完前因后果，细节锤太多了，完全就是偏爱实锤现场！！`,rp:520,lk:8900,cmts:[{u:"热评第一",ip:"前排",lk:610,t:"每一处细节都能对上号，太好嗑了！",sub:["路人粉：狠狠祝福了！"]},{u:"夜行小猫",ip:"同城",lk:320,t:"蹲一个正主霸气回应哈哈哈！",sub:[]},{u:"嗑糖bot",ip:"热榜",lk:210,t:"今天也是为神仙爱情流泪的一天✨",sub:[]}]},
      {id:9902,topic:tp,user:"圈内显微镜",vip:"橙V · 资讯博主",ip:"热门",time:"12分钟前",imgs:[],text:`${tp} 身边朋友都在刷这条！只能说真人气场更绝，对别人冷冰冰唯独对身边那位温柔得不像话～`,rp:310,lk:5400,cmts:[{u:"柠檬树下你和我",ip:"热评",lk:430,t:"全网都在偶遇，只有我在被窝里嗑生嗑死😭",sub:[]},{u:"纯爱最高",ip:"前排",lk:280,t:"双标偏爱才是最致命的苏点！",sub:[]},{u:"显微镜分镜",ip:"广场",lk:190,t:"摩多摩多，爱看多发！！",sub:[]}]},
      {id:9903,topic:tp,user:"深夜情感电台",vip:"金V · 专栏作家",ip:"专栏",time:"19分钟前",imgs:[],text:`看到 ${tp} 突然很感慨，所谓顶级安全感，大概就是无论多忙，他永远会为你留好专属的温度。`,rp:480,lk:7600,cmts:[{u:"失眠听众",ip:"热评",lk:520,t:"这段话说进心坎里了呜呜呜",sub:[]},{u:"甜份收集器",ip:"广场",lk:305,t:"愿大家都能遇到满眼是自己的人✨",sub:[]}]}
    ];
    return [...exact,...extra.slice(0,3-exact.length)];
  }
  function draw(){
    const list=getFeedsForTopic(curTp);
    P.stage().innerHTML=`<div class="wb wb-t${th}">
      <div class="wb-hd">
        <div class="wb-sbar">
          <input class="wb-sinp" id="wb-kw" value="${curTp}" placeholder="🔍 大家都在搜：${(D.trends.at(0)||{}).topic||'实时热搜'}" onkeydown="if(event.key==='Enter')WB.jump(this.value)">
          <span class="wb-btn gh" style="padding:5px 8px;font-size:10px" onclick="WB.cycTh()">${thIcons.at(th)}</span>
          <span class="wb-btn gh" style="padding:5px 8px;font-size:10px" onclick="WB.togStudio()">🖼️装扮</span>
          <button class="wb-btn" style="padding:5px 9px;font-size:10px" onclick="WB.togPub()">＋发博</button>
        </div>
        ${studioOpen?`<div style="margin:8px 0;padding:10px;border-radius:10px;background:var(--wsub);border:1px solid var(--wac)">
          <div style="font-size:11.5px;font-weight:900;color:var(--wac);margin-bottom:5px">🖼️ 微博昵称/头像/九宫格真图抽屉（连通回执永久生效）</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:5px"><input class="wb-sinp" style="background:var(--wcd)" id="ws-cn" value="${D.charName}" placeholder="他的称呼"><input class="wb-sinp" style="background:var(--wcd)" id="ws-un" value="${D.userName}" placeholder="我的微博名"></div>
          <input class="wb-sinp" style="background:var(--wcd);width:100%;margin-bottom:5px" id="ws-ua" value="${P.state.userAva||''}" placeholder="我的微博头像直链 URL...">
          <input class="wb-sinp" style="background:var(--wcd);width:100%;margin-bottom:6px" id="ws-pool" placeholder="📸 粘贴九宫格配图直链(逗号隔开)贴入当前热门微博...">
          <button class="wb-btn" style="width:100%;padding:6px" onclick="WB.saveStudio()">💾 保存并写入底部回执</button>
        </div>`:""}
        ${pubOpen?`<div style="margin:8px 0;padding:10px;border-radius:10px;background:var(--wsub)">
          <input class="wb-sinp" style="background:var(--wcd);width:100%;margin-bottom:5px" id="wp-txt" placeholder="分享新鲜事（自动带上当前热搜话题）...">
          <input class="wb-sinp" style="background:var(--wcd);width:100%;margin-bottom:6px" id="wp-img" placeholder="🖼️ 选填：配图直链 URL(逗号隔开)...">
          <button class="wb-btn" style="width:100%;padding:6px" onclick="WB.pub()">🚀 立即发布微博</button>
        </div>`:""}
        <div class="wb-tabs">
          <span class="${view===0?'on':''}" onclick="WB.setV(0)">🔥热搜榜</span>
          <span class="${view===1?'on':''}" onclick="WB.setV(1)">🏠实时广场</span>
          <span class="${view===2?'on':''}" onclick="WB.setV(2)">📩狗仔私信<b style="color:#F23030">●</b></span>
          <span class="${view===3?'on':''}" onclick="WB.setV(3)">👀他的动向</span>
        </div>
      </div>
      ${view===0?`<div>
        <div style="padding:7px 14px;font-size:11px;color:var(--wac);background:rgba(255,130,0,.08);font-weight:700">⚡ 实时热搜每分钟更新 · 点击任意词条穿透查看多条热门博文与热评！</div>
        ${D.trends.map((t,i)=>`<div class="wb-row" onclick="WB.jump('${t.topic}')"><div style="display:flex;align-items:center;overflow:hidden"><span class="wb-rk ${i<3?'top':''}">${t.rank||(i+1)}</span><span style="font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${(t.topic||"").replace(/#/g,'')}</span>${t.tag?`<span class="wb-tag" style="background:${t.tc||'#FF6B00'}">${t.tag}</span>`:""}</div><span style="font-size:11px;color:var(--wmt);margin-left:8px;flex-shrink:0">${t.heat||""}</span></div>`).join("")}
      </div>`:view===1?`<div>
        ${curTp?`<div class="wb-card" style="margin-top:6px">
          <div style="display:flex;justify-content:space-between;align-items:center"><div><b style="font-size:14px;color:var(--wac)">${curTp}</b><div style="font-size:10.5px;color:var(--wmt);margin-top:2px">本词条下已聚合 ${list.length} 条高赞热门博</div></div><button class="wb-btn gh" onclick="WB.clearTp()">返回全站</button></div>
          <div style="display:flex;gap:6px;margin-top:9px"><button class="wb-btn" style="flex:1" onclick="WB.boost('${curTp}')">🔥 砸钱买上「爆」位</button><button class="wb-btn gh" style="flex:1" onclick="WB.suppress('${curTp}')">🛡️ 公关紧急撤热搜</button></div>
        </div>`:""}
        ${list.map(f=>{
          const tot=f.poll?f.poll.opts.reduce((a,b)=>a+b.n,0):0,cmts=f.cmts||[],vip=f.vip||"认证博主";
          return`<div class="wb-card">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <div style="display:flex;gap:9px;align-items:center"><div class="wb-ava">${f.isMe?P.avaHtml("user","V"):(f.user||"博").slice(0,1)}</div><div><div style="font-size:13.5px;font-weight:800;color:${vip.includes('金V')?'#F26D00':'var(--wtx)'}">${f.user||"热心网友"}</div><div style="font-size:10px;color:var(--wmt)">${f.time||"刚刚"} · ${f.ip||"实时"} <span class="wb-v">👑 ${vip}</span></div></div></div>
              <span style="font-size:10px;color:var(--wlnk);cursor:pointer;font-weight:700" onclick="WB.togAddImg(${f.id})">🖼️配图</span>
            </div>
            ${addImgId===f.id?`<div style="margin-top:6px;display:flex;gap:5px"><input class="wb-sinp" id="wi-${f.id}" placeholder="粘贴真图直链(逗号隔开)..."><button class="wb-btn" onclick="WB.injectImg(${f.id})">贴入</button></div>`:""}
            <div style="font-size:13.5px;line-height:1.6;margin-top:8px">${f.topic?`<span class="wb-ht" onclick="WB.jump('${f.topic}')">${f.topic}</span> `:""}${f.text||""}</div>
            ${(f.imgs&&f.imgs.length)?`<div class="wb-igrid">${f.imgs.map(u=>`<img src="${u}">`).join("")}</div>`:""}
            ${f.poll?`<div style="margin-top:9px;padding:10px;border-radius:8px;background:var(--wsub);border:.5px solid var(--wbd)"><div style="font-size:11.5px;font-weight:900;margin-bottom:6px">📊 ${f.poll.q}</div>${f.poll.opts.map((o,oi)=>{const pct=tot?Math.round(o.n/tot*100):0;return`<div onclick="WB.vote(${f.id},${oi})" style="position:relative;margin-top:5px;padding:6px 10px;border-radius:6px;background:var(--wcd);cursor:pointer;overflow:hidden;border:.5px solid var(--wbd)"><div style="position:absolute;inset:0;width:${voted[f.id]!==undefined?pct:0}%;background:rgba(255,130,0,.2);transition:.35s"></div><div style="position:relative;display:flex;justify-content:space-between;font-size:11.5px"><span>${o.t}</span><b style="color:var(--wac)">${voted[f.id]!==undefined?pct+'% ('+o.n+')':'投票'}</b></div></div>`}).join("")}</div>`:""}
            <div class="wb-acts">
              <div onclick="WB.rp(${f.id})">↪ 转发 ${f.rp||0}</div>
              <div onclick="WB.togC(${f.id})" style="color:${openCmt[f.id]!==false?'var(--wac)':''}">💬 评论 ${cmts.length}</div>
              <div onclick="WB.lk(${f.id})" style="color:${f.liked?'var(--wac)':''}">👍 ${f.lk||0}</div>
            </div>
            ${openCmt[f.id]!==false?`<div class="wb-cbox">
              <div style="font-size:10.5px;color:var(--wac);font-weight:800;margin-bottom:6px">🔥 按热度排序 · 共 ${cmts.length} 条精选热评</div>
              ${cmts.map((c,ci)=>`<div style="margin-bottom:8px;padding-bottom:6px;border-bottom:.5px solid var(--wbd)"><div style="display:flex;justify-content:space-between"><b style="color:var(--wlnk)">${c.u}</b><span style="font-size:10px;color:var(--wmt);cursor:pointer" onclick="WB.lkC(${f.id},${ci})">👍 ${c.lk||99} ${c.ip?'· '+c.ip:''}</span></div><div style="margin-top:3px;line-height:1.45">${c.t}</div>${(c.sub&&c.sub.length)?`<div class="wb-sub">${c.sub.map(s=>`<div style="margin-bottom:2px">${s}</div>`).join("")}</div>`:""}</div>`).join("")}
              <div style="display:flex;gap:6px;margin-top:6px"><input class="wb-sinp" style="background:var(--wcd)" id="wc-${f.id}" placeholder="切小号发条神评..." onkeydown="if(event.key==='Enter')WB.cmt(${f.id})"><button class="wb-btn" onclick="WB.cmt(${f.id})">评论</button></div>
            </div>`:""}
          </div>`;
        }).join("")}
      </div>`:view===2?`<div style="padding:10px"><div class="wb-card" style="border-radius:12px">
        <div style="font-size:13.5px;font-weight:900;color:#F23030;margin-bottom:6px">📩 未关注人私信 · ${D.paparazzi.from}</div>
        <div style="font-size:12px;line-height:1.55;background:var(--wsub);padding:10px;border-radius:8px">“您好，我们拍到了二位极其亲密的高清同框原片，准备发预告。不知考不考虑买断公关？一口价 <b>${D.paparazzi.price}</b>。”</div>
        <div style="margin:9px 0;padding:12px;border-radius:8px;background:#1E1B24;color:#F3D078;font-size:11.5px;line-height:1.5">${D.paparazzi.preview}</div>
        ${!D.paparazzi.status?`<div style="display:flex;flex-direction:column;gap:7px">
          <button class="wb-btn" style="padding:8px" onclick="WB.papa(1)">💸 直接甩钱买断底片并永久销毁原件</button>
          <button class="wb-btn" style="padding:8px;background:#E62E4D" onclick="WB.papa(2)">🔥 霸气回怼：尽管发，正好省了我们的官宣费！</button>
          <button class="wb-btn gh" style="padding:8px" onclick="WB.papa(3)">📲 顺手转发给「${D.charName}」让他出面收拾狗仔</button>
        </div>`:`<div style="padding:10px;border-radius:8px;background:rgba(7,193,96,.12);color:#07C160;font-weight:800;font-size:12px;text-align:center">✅ 已处理完毕（处理结果已记入底部回执同步剧情！）</div>`}
      </div></div>`:`<div style="padding:10px">
        <div class="wb-card" style="border-radius:12px"><div style="display:flex;justify-content:space-between;align-items:center"><div><div style="font-size:14px;font-weight:900;color:var(--wac)">💎 ${D.superTopic.name}</div><div style="font-size:11px;color:var(--wmt);margin-top:2px">${D.superTopic.lv} · 粉丝 ${D.superTopic.fans} · 连续签到 ${D.superTopic.days} 天</div></div><button class="wb-btn" onclick="WB.sign()">${D.superTopic.signed?'✓ 今日已签':'⚡ 超话签到'}</button></div></div>
        <div class="wb-card" style="border-radius:12px">
          <div style="font-size:13px;font-weight:900;margin-bottom:8px">👀 抓包「${D.charName}」凌晨手滑赞过又取消的微博记录</div>
          ${D.hisSecretLikes.map(x=>`<div style="padding:8px;margin-bottom:6px;border-radius:8px;background:var(--wsub);font-size:11.5px"><div style="color:var(--wac);font-weight:800;font-size:10.5px">🕒 ${x.time}</div><div style="margin-top:3px">${x.post}</div></div>`).join("")}
          <button class="wb-btn" style="width:100%;padding:8px;margin-top:6px" onclick="WB.catchLike()">📸 截图他的手滑点赞铁证发过去逗他</button>
        </div>
      </div>`}
    </div>`;
  }
  window.WB={
    cycTh(){th=(th+1)%3;draw()},setV(v){view=v;if(v===3)P.log(`点开微博后台抓包了${D.charName}凌晨手滑点赞记录`);draw()},
    jump(tp){if(!tp)return;curTp=tp.startsWith("#")?tp:`#${tp}#`;view=1;P.log(`穿透进入微博热搜广场：${curTp}`);draw()},
    clearTp(){curTp="";draw()},togStudio(){studioOpen=!studioOpen;pubOpen=false;draw()},togPub(){pubOpen=!pubOpen;studioOpen=false;draw()},
    saveStudio(){
      const cn=P.$("ws-cn").value.trim()||D.charName,un=P.$("ws-un").value.trim()||D.userName,ua=P.$("ws-ua").value.trim();
      const pool=P.$("ws-pool").value.split(/[,，\s]+/).filter(Boolean);
      D.charName=cn;D.userName=un;if(ua)P.state.userAva=ua;if(pool.length&&D.feeds.length)D.feeds.at(0).imgs=pool;
      P.log(`【微博装扮与真图同步指令】请AI后续永久保留：charName="${cn}"，userName="${un}"`+(ua?`，userAva="${ua}"`:"")+(pool.length?`，微博配图=[${pool.join(",")}]`:""),true);
      studioOpen=false;draw();P.toast("✅ 已保存并写入底部回执！");
    },
    togAddImg(fid){addImgId=addImgId===fid?null:fid;draw()},
    injectImg(fid){const raw=P.$("wi-"+fid).value.trim();if(!raw)return;const f=D.feeds.find(x=>x.id===fid);if(f)f.imgs=raw.split(/[,，\s]+/).filter(Boolean);addImgId=null;P.log(`为微博博文绑定了真图直链：${raw}`);draw()},
    boost(tp){const t=D.trends.find(x=>x.topic===tp);if(t){t.tag="爆";t.tc="#FF2D55";t.heat="999.9万+"}P.burst("🔥","rise",16);P.log(`砸钱将微博词条 ${tp} 顶上热搜「爆」位`);draw()},
    suppress(tp){const t=D.trends.find(x=>x.topic===tp);if(t){t.tag="已压";t.tc="#888";t.heat="实时降热中"}P.vibrate(40);P.log(`动用公关将微博词条 ${tp} 紧急撤下热搜`);draw()},
    vote(fid,oi){const f=D.feeds.find(x=>x.id===fid);if(f&&voted[fid]===undefined){f.poll.opts.at(oi).n++;voted[fid]=oi;P.log(`在微博投票投给「${f.poll.opts.at(oi).t}」`);draw()}},
    rp(fid){const f=D.feeds.find(x=>x.id===fid);if(f)f.rp=(f.rp||0)+1;P.log(`转发了微博热门帖 ${f?f.topic:curTp}`);draw()},
    togC(fid){openCmt[fid]=openCmt[fid]===false?true:false;draw()},
    lk(fid){const f=D.feeds.find(x=>x.id===fid);if(f){f.liked=!f.liked;f.lk=(f.lk||0)+(f.liked?1:-1)}P.burst("👍","rise",8);P.log(`点赞了微博帖 ${f?f.topic:curTp}`);draw()},
    lkC(fid,ci){const f=D.feeds.find(x=>x.id===fid);if(f&&f.cmts.at(ci))f.cmts.at(ci).lk=(f.cmts.at(ci).lk||99)+1;draw()},
    cmt(fid){const v=P.$("wc-"+fid).value.trim();if(!v)return;let f=D.feeds.find(x=>x.id===fid);if(!f){f={id:fid,topic:curTp,user:"广场热帖",vip:"金V",time:"刚刚",text:"",rp:1,lk:1,cmts:[]};D.feeds.unshift(f)}f.cmts=f.cmts||[];f.cmts.unshift({u:D.userName+"(冲浪号)",ip:"刚刚",lk:1,t:v,sub:[`${D.charName}(悄悄回复)：别以为换个冲浪马甲我就认不出你的语气`]});openCmt[fid]=true;P.log(`在微博评论区留言：“${v}”，被${D.charName}认出马甲`);draw()},
    pub(){
      const v=P.$("wp-txt").value.trim(),im=P.$("wp-img").value.trim();if(!v)return P.toast("⚠️ 先写点内容吧");
      const tp=curTp||(D.trends.at(0)||{}).topic||"#日常碎片#",imgs=im?im.split(/[,，\s]+/).filter(Boolean):[];
      D.feeds.unshift({id:Date.now(),topic:tp,user:D.userName,isMe:true,vip:"金V认证",ip:"刚刚",time:"刚刚",imgs,text:v,rp:66,lk:520,cmts:[{u:D.charName,ip:"刚刚",lk:1314,t:"大半夜发微博，手不冷了？过来睡觉",sub:["吃瓜路人：卧槽正主1秒钟抢沙发！！真情侣锤死了！！"]}]});
      pubOpen=false;view=1;P.burst("🧡","rise",14);P.log(`带话题 ${tp} 发微博：“${v}”，触发${D.charName}本尊秒抢热评一`);draw();
    },
    papa(act){
      D.paparazzi.status=act;P.vibrate([45,40,60]);
      if(act===1)P.log(`【微博狗仔处理】我出资${D.paparazzi.price}买断并销毁了狗仔偷拍的同框底片`);
      if(act===2){P.burst("🔥","rise",18);P.log(`【微博狗仔处理】我霸气回怼狗仔“尽管发，正好省官宣费”，准备迎接全网官宣！`)}
      if(act===3)P.log(`【微博狗仔处理】我将狗仔要价${D.paparazzi.price}的私信转发给「${D.charName}」由他亲自解决`);draw();
    },
    sign(){if(!D.superTopic.signed){D.superTopic.signed=true;D.superTopic.days++;P.burst("💎","rise",14);P.log(`潜入微博「${D.superTopic.name}」完成签到打卡`);draw()}},
    catchLike(){P.vibrate(45);P.burst("👀","rise",14);P.log(`截图抓包了${D.charName}凌晨在微博手滑点赞的后台记录发给他`)}
  };
  window.__PRISM_RERENDER=draw;draw();
}

else if(id===4){
  D.charName=D.charName||"他";D.charHandle=D.charHandle||"@official_him";
  D.userName=D.userName||"我的日常大号";D.userHandle=D.userHandle||"@my_daily";
  D.stanName=D.stanName||"私密追星小号";D.stanHandle=D.stanHandle||"@secret_fan";
  D.space=Object.assign({title:"🌙 Late Night Space · 深夜静音伴听房",listeners:12800,desc:"主播未开人声麦，背景传来清晰的翻页声与极近的清浅呼吸声…"},D.space||{});
  D.tweets=D.tweets||[];
  const st=document.createElement("style");
  st.textContent=`.xg{max-width:480px;margin:0 auto;min-height:100%;background:var(--xbg);color:var(--xtx);padding-bottom:24px;transition:.2s}
  .xg-light{--xbg:#FFFFFF;--xcd:#F7F9F9;--xsub:#EFF3F4;--xtx:#0F1419;--xmt:#536471;--xbd:#EFF3F4;--xbl:#1D9BF0}
  .xg-dark{--xbg:#000000;--xcd:#0B0D10;--xsub:#16181C;--xtx:#E7E9EA;--xmt:#71767B;--xbd:#2F3336;--xbl:#1D9BF0}
  .xg-hd{position:sticky;top:0;z-index:30;background:rgba(255,255,255,.88);backdrop-filter:blur(12px);border-bottom:1px solid var(--xbd)}
  .xg-dark .xg-hd{background:rgba(0,0,0,.82)}
  .xg-top{display:flex;justify-content:space-between;align-items:center;padding:9px 14px}
  .xg-logo{font-size:20px;font-weight:900;letter-spacing:-1px}
  .xg-spb{background:linear-gradient(135deg,#794BC4,#B936EE);color:#FFF;font-size:10px;font-weight:800;padding:4px 9px;border-radius:14px;cursor:pointer;display:inline-flex;align-items:center;gap:4px}
  .xg-tabs{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;font-size:13px;font-weight:700;color:var(--xmt)}
  .xg-tabs div{padding:10px 4px;cursor:pointer;position:relative}.xg-tabs div.on{color:var(--xtx);font-weight:900}
  .xg-tabs div.on::after{content:"";position:absolute;bottom:0;left:26%;width:48%;height:3.5px;border-radius:3px;background:var(--xbl)}
  .xg-tw{display:flex;gap:10px;padding:12px 14px;border-bottom:1px solid var(--xbd)}
  .xg-ava{width:40px;height:40px;border-radius:50%;background:#222831;color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;flex-shrink:0;overflow:hidden}
  .xg-ava img{width:100%;height:100%;object-fit:cover;display:block}.xg-bd{flex:1;min-width:0}
  .xg-trbtn{display:inline-flex;align-items:center;gap:4px;margin-top:6px;font-size:11.5px;color:var(--xbl);cursor:pointer;font-weight:700}
  .xg-trbox{margin-top:6px;padding:8px 10px;border-radius:10px;background:var(--xsub);border-left:3px solid var(--xbl);font-size:12px;line-height:1.5}
  .xg-qt{margin-top:8px;padding:9px 11px;border-radius:12px;border:1px solid var(--xbd);font-size:12px}
  .xg-igrid{display:grid;grid-template-columns:1fr;gap:5px;margin-top:8px}.xg-igrid img{width:100%;max-height:210px;object-fit:cover;border-radius:12px;border:1px solid var(--xbd)}
  .xg-bar{display:flex;justify-content:space-between;margin-top:10px;font-size:11.5px;color:var(--xmt);max-width:340px}.xg-bar span{cursor:pointer}
  .xg-btn{background:var(--xbl);color:#FFF;border:none;border-radius:16px;padding:6px 13px;font-size:11.5px;font-weight:800;cursor:pointer}
  .xg-inp{width:100%;padding:7px 11px;border-radius:10px;border:1px solid var(--xbd);background:var(--xsub);color:var(--xtx);font-size:12px;outline:none}`;
  document.head.appendChild(st);
  let light=true,tab="for",trOpen={},cmtOpen={},useAlt=true,lockedAlt=false,spaceOpen=false,spacePlay=false,studioOpen=false,imgId=null;
  if(D.tweets.length){const fId=D.tweets.at(0).id;trOpen[fId]=true;cmtOpen[fId]=true}
  function draw(){
    const list=D.tweets.filter(t=>tab==="for"?true:tab==="follow"?t.tab==="follow"||t.isChar:true);
    P.stage().innerHTML=`<div class="xg ${light?'xg-light':'xg-dark'}">
      <div class="xg-hd">
        <div class="xg-top">
          <div style="display:flex;align-items:center;gap:8px"><span class="xg-logo">𝕏</span><span class="xg-spb" onclick="XG.togSpace()">🎙️ LIVE Space</span></div>
          <div style="display:flex;gap:6px;align-items:center">
            <span onclick="XG.togAlt()" style="font-size:10px;font-weight:800;padding:4px 8px;border-radius:12px;background:var(--xsub);cursor:pointer;border:1px solid ${useAlt?'#FF4D79':'var(--xbl)'}">${useAlt?'🎭 小号在线':'🦢 大号在线'}</span>
            <span style="cursor:pointer;font-size:14px" onclick="XG.togStudio()">🖼️</span>
            <span style="cursor:pointer;font-size:14px" onclick="XG.togSkin()">${light?'🌙':'☀️'}</span>
          </div>
        </div>
        ${spaceOpen?`<div style="margin:4px 12px 10px;padding:12px;border-radius:14px;background:linear-gradient(135deg,#281542,#121629);color:#FFF;border:1px solid #9B51E0">
          <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:12.5px">${D.space.title}</b><span style="font-size:10px;color:#D6BCFA">🎧 ${D.space.listeners} 人在听</span></div>
          <div style="font-size:11px;color:#E2D4F8;margin:6px 0;line-height:1.45">${D.space.desc}</div>
          <div style="display:flex;gap:6px"><button class="xg-btn" style="background:#9B51E0;flex:1" onclick="XG.playSp()">${spacePlay?'❚❚ 暂停伴听':'▶ 开启沉浸声景伴听'}</button><button class="xg-btn" style="background:rgba(255,255,255,.15)" onclick="XG.pokeSp()">👋 举手戳他一下</button></div>
        </div>`:""}
        ${studioOpen?`<div style="margin:4px 12px 10px;padding:10px;border-radius:12px;background:var(--xsub);border:1px solid var(--xbl)">
          <div style="font-size:11.5px;font-weight:900;color:var(--xbl);margin-bottom:5px">🖼️ X 账号装扮与真图直链抽屉（连通回执永久生效）</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:5px"><input class="xg-inp" id="xs-ch" value="${D.charHandle}" placeholder="他的@ID"><input class="xg-inp" id="xs-sh" value="${D.stanName}" placeholder="我的追星小号名"></div>
          <input class="xg-inp" id="xs-ca" value="${P.state.charAva||''}" placeholder="他的头像直链 URL..." style="margin-bottom:5px">
          <input class="xg-inp" id="xs-pool" placeholder="📸 粘贴推文配图直链(逗号隔开)贴入推文..." style="margin-bottom:6px">
          <button class="xg-btn" style="width:100%" onclick="XG.saveStudio()">💾 保存并写入底部回执</button>
        </div>`:""}
        <div class="xg-tabs"><div class="${tab==='for'?'on':''}" onclick="XG.setTab('for')">For You</div><div class="${tab==='follow'?'on':''}" onclick="XG.setTab('follow')">Following</div><div class="${tab==='prof'?'on':''}" onclick="XG.setTab('prof')">小号掉马舱</div></div>
      </div>
      ${tab==='prof'?`<div style="padding:12px 14px"><div style="padding:14px;border-radius:16px;background:var(--xsub);border:1px solid var(--xbd)">
        <div style="display:flex;justify-content:space-between;align-items:flex-start"><div style="display:flex;gap:10px;align-items:center"><div class="xg-ava" style="width:52px;height:52px;background:#FF4D79">${P.avaHtml("user","🐾")}</div><div><div style="font-size:14.5px;font-weight:900">${useAlt?D.stanName:D.userName} ${lockedAlt?'🔒':''}</div><div style="font-size:11.5px;color:var(--xmt)">${useAlt?D.stanHandle:D.userHandle}</div></div></div><button class="xg-btn" style="background:${lockedAlt?'#555':'#FF4D79'}" onclick="XG.lockAlt()">${lockedAlt?'🔒 已锁私密':'🔓 一键锁推防扒'}</button></div>
        <div style="margin-top:10px;padding:9px;border-radius:10px;background:rgba(255,77,121,.12);color:#FF4D79;font-size:11.5px;font-weight:700">🚨 掉马警报：「${D.charHandle}」的私人小号刚刚顺着回复串访问了你的主页！</div>
        <div style="margin-top:10px"><input class="xg-inp" id="x-newt" placeholder="发推文（小心别切错大小号！）..." style="margin-bottom:7px"><div style="display:flex;gap:6px"><button class="xg-btn" style="flex:1" onclick="XG.postTw(false)">🐦 正常发推</button><button class="xg-btn" style="flex:1;background:#E62E4D" onclick="XG.postTw(true)">😱 手滑忘切号发虎狼彩虹屁</button></div></div>
      </div></div>`:""}
      ${list.map(t=>{
        const ava=t.isChar?P.avaHtml("char","𝕏"):`<span>${(t.name||"X").slice(0,1)}</span>`,cmts=t.cmts||[];
        return`<div class="xg-tw"><div class="xg-ava">${ava}</div><div class="xg-bd">
          <div style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><b>${t.isChar?D.charName:(t.name||"User")}</b> ${t.blue?'<span style="color:#1D9BF0">✔</span>':''} <span style="color:var(--xmt);font-size:11.5px">${t.handle||""} · ${t.time||"刚刚"}</span></div><span style="font-size:10px;color:var(--xbl);cursor:pointer" onclick="XG.togImg(${t.id})">🖼️配图</span></div>
          ${imgId===t.id?`<div style="margin-top:5px;display:flex;gap:5px"><input class="xg-inp" id="xi-${t.id}" placeholder="粘贴推文真图直链..."><button class="xg-btn" onclick="XG.addImg(${t.id})">贴图</button></div>`:""}
          <div style="font-size:13.5px;line-height:1.5;margin-top:4px">${t.raw||t.text||""}</div>
          ${t.trans?`<div class="xg-trbtn" onclick="XG.togTr(${t.id})">🌐 ${trOpen[t.id]?'收起译文':`切换机翻视图 (译自 ${t.lang||'外语'})`}</div>`:""}
          ${(t.trans&&trOpen[t.id])?`<div class="xg-trbox">${t.trans}</div>`:""}
          ${(t.imgs&&t.imgs.length)?`<div class="xg-igrid">${t.imgs.map(u=>`<img src="${u}">`).join("")}</div>`:""}
          ${t.quote?`<div class="xg-qt"><div style="font-size:11px;color:var(--xmt)"><b>${t.quote.name}</b> ${t.quote.handle||""}</div><div style="margin-top:3px">${t.quote.txt}</div></div>`:""}
          <div class="xg-bar"><span onclick="XG.togC(${t.id})">💬 ${cmts.length}</span><span onclick="XG.rt(${t.id})">🔁 ${t.rp||0}</span><span onclick="XG.lk(${t.id})" style="color:${t.liked?'#F91880':''}">${t.liked?'❤️':'♡'} ${t.lk||0}</span><span>📊 ${t.views||"10K"}</span></div>
          ${cmtOpen[t.id]?`<div style="margin-top:9px;padding-top:8px;border-top:1px solid var(--xbd);font-size:12px">
            ${cmts.map(c=>`<div style="margin-bottom:8px;padding:7px 9px;border-radius:10px;background:${c.isCatch?'rgba(29,155,240,.14)':c.isAlt?'rgba(255,77,121,.12)':'var(--xsub)'}"><div><b>${c.n}</b> <span style="color:var(--xmt);font-size:10.5px">${c.h||""}</span></div><div style="margin-top:3px;line-height:1.45">${c.t}</div></div>`).join("")}
            <div style="display:flex;gap:6px;margin-top:6px"><input class="xg-inp" id="xc-${t.id}" placeholder="以 ${useAlt?D.stanHandle:D.userHandle} 身份回复..." onkeydown="if(event.key==='Enter')XG.reply(${t.id})"><button class="xg-btn" onclick="XG.reply(${t.id})">Reply</button></div>
          </div>`:""}
        </div></div>`;
      }).join("")}
    </div>`;
  }
  window.XG={
    togSkin(){light=!light;draw()},setTab(t){tab=t;if(t==="prof")P.log(`点开X追星小号掉马舱，发现已被${D.charHandle}顺着网线摸进主页抓包`);draw()},
    togAlt(){useAlt=!useAlt;P.toast(`🔄 已切换为：${useAlt?D.stanName:D.userName}`);draw()},togSpace(){spaceOpen=!spaceOpen;draw()},
    playSp(){spacePlay=!spacePlay;if(spacePlay){P.playTrack("vinyl");P.log(`潜入${D.charName}的X深夜语音房挂机伴听他的呼吸声`)}else P.stopAudio();draw()},
    pokeSp(){P.vibrate(40);P.burst("💜","rise",14);P.log(`在X深夜语音房点了举手戳一戳，听见麦克风里他低笑了一声`)},
    togStudio(){studioOpen=!studioOpen;draw()},
    saveStudio(){
      const ch=P.$("xs-ch").value.trim()||D.charHandle,sh=P.$("xs-sh").value.trim()||D.stanName,ca=P.$("xs-ca").value.trim();
      const pool=P.$("xs-pool").value.split(/[,，\s]+/).filter(Boolean);
      D.charHandle=ch;D.stanName=sh;if(ca)P.state.charAva=ca;if(pool.length)D.tweets.forEach((tw,i)=>{if(i<pool.length)tw.imgs=[pool.at(i)]});
      P.log(`【X装扮与真图同步指令】请AI后续永久保留：charHandle="${ch}"，stanName="${sh}"`+(ca?`，charAva="${ca}"`:"")+(pool.length?`，推文配图=[${pool.join(",")}]`:""),true);
      studioOpen=false;draw();P.toast("✅ 已保存并写入底部回执！");
    },
    togImg(tid){imgId=imgId===tid?null:tid;draw()},
    addImg(tid){const u=P.$("xi-"+tid).value.trim();if(!u)return;const t=D.tweets.find(x=>x.id===tid);if(t)t.imgs=u.split(/[,，\s]+/).filter(Boolean);imgId=null;P.log(`为X推文绑定了实拍图直链：${u}`);draw()},
    togTr(tid){trOpen[tid]=!trOpen[tid];if(trOpen[tid])P.log(`展开X推文Grok机翻视图阅读热帖`,true);draw()},
    togC(tid){cmtOpen[tid]=!cmtOpen[tid];draw()},
    rt(tid){const t=D.tweets.find(x=>x.id===tid);if(t)t.rp=(t.rp||0)+1;P.log(`转推了 ${t?t.handle:""} 的推文`);draw()},
    lk(tid){const t=D.tweets.find(x=>x.id===tid);if(t){t.liked=!t.liked;t.lk=(t.lk||0)+(t.liked?1:-1)}P.burst("💙","rise",10);P.log(`用${useAlt?'追星小号':'大号'}点赞了推文`);draw()},
    reply(tid){const v=P.$("xc-"+tid).value.trim();if(!v)return;const t=D.tweets.find(x=>x.id===tid);if(t){t.cmts=t.cmts||[];t.cmts.push({n:useAlt?D.stanName:D.userName,h:useAlt?D.stanHandle:D.userHandle,isAlt:useAlt,t:v},{n:`${D.charName}(私人号秒抓包)`,h:"@priv_acct",isCatch:true,t:"逮到了，还不睡在这儿冲浪口嗨是吧？"});cmtOpen[tid]=true}P.log(`用${useAlt?'追星小号':'大号'}在X推文下回复：“${v}”，被他当场抓包`);draw()},
    lockAlt(){lockedAlt=!lockedAlt;P.vibrate(35);P.log(`心虚地将X追星小号「${D.stanName}」设为私密锁推状态`);draw()},
    postTw(oops){
      const inp=P.$("x-newt").value.trim();
      const raw=oops?(inp||"啊啊啊今天近距离看老公的喉结和手背青筋也太欲了吧！！想咬一口呜呜呜🤤🔥"):(inp||"Late night mood ✨");
      const nt={id:Date.now(),tab:"for",name:oops?D.userName+" (忘切号版!!)":(useAlt?D.stanName:D.userName),handle:oops?D.userHandle:(useAlt?D.stanHandle:D.userHandle),blue:true,time:"Just now",lang:"中文",raw,trans:"",imgs:[],views:"12.8K",rp:99,lk:520,cmts:oops?[{n:`${D.charName} (本尊秒回)`,h:D.charHandle,isCatch:true,t:"……账号没切呢？过来我面前，让你咬一口试试。"},{n:"共同好友震惊路过",h:"@mutual_pal",t:"卧槽？！你用实名大号发出来了啊啊啊快删！！"}]:[]};
      D.tweets.unshift(nt);cmtOpen[nt.id]=true;tab="for";
      if(oops){P.vibrate([60,40,80]);P.burst("😱","fall",18);P.log(`【社死掉马修罗场】我在X上手滑忘了切小号，直接用实名大号发出了虎狼彩虹屁：“${raw}”，被他本尊当场逮住秒回！`)}else P.log(`在X发布新推文：“${raw}”`);
      draw();
    }
  };
  window.__PRISM_RERENDER=draw;draw();
}
})();

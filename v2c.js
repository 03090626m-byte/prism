(function(){
const P=window.PrismOS,D=window.PRISM_DATA||{};
if(!P||+D.appId!==12)return;

const isAnc=D.era==="ancient";
D.charName=D.charName||"他";D.cash=D.cash||(isAnc?2800:1500);
D.tickers=D.tickers&&D.tickers.length?D.tickers:(isAnc?["🔥 八百里加急：尊上深夜推却御宴轻骑归家","🪙 钱庄异动：三大皇商盐引今日暴涨尽归暗庄"]:["⚡ 寰宇快讯：神秘离岸基金斥资百亿完成地标收购","📈 盘后异动：核心集团股价直线拉升创历史新高"]);
D.articles=D.articles&&D.articles.length?D.articles:(D.headline?[D.headline]:[]);
D.timeline=D.timeline||[];
D.markets=D.markets&&D.markets.length?D.markets:[
  {code:isAnc?"玄字号 · 他的麾下皇商":"CORE · 他的核心集团",price:496.8,chg:+9.2,pts:[42,46,45,55,61,68,75,84]},
  {code:isAnc?"世家盘 · 敌对门阀盐号":"RIVAL · 挑衅对家企业",price:58.4,chg:-14.5,pts:[78,71,66,54,46,37,28,19]}
];
D.tips=D.tips||[];

const st=document.createElement("style");
st.textContent=`.nx12{max-width:480px;margin:0 auto;width:100%;min-height:100%;height:max-content;background:var(--bg);color:var(--tx);padding-bottom:28px;transition:.25s;font-family:var(--ft)}
.nx-mod{--bg:#F3F6FA;--cd:#FFFFFF;--sub:#E8EEF6;--tx:#111827;--mt:#64748B;--ac:#1D4ED8;--ac2:#D97706;--bd:rgba(29,78,216,.13);--tk:#0F172A;--ft:-apple-system,sans-serif}
.nx-mod-dk{--bg:#0B0F17;--cd:#151C28;--sub:#1E293B;--tx:#F1F5F9;--mt:#94A3B8;--ac:#38BDF8;--ac2:#FBBF24;--bd:rgba(255,255,255,.09);--tk:#06090F;--ft:-apple-system,sans-serif}
.nx-anc{--bg:#F6EFE2;--cd:#FDF9F0;--sub:#EFE4CE;--tx:#2B1D12;--mt:#7C6650;--ac:#9E1B1B;--ac2:#B45309;--bd:rgba(158,27,27,.22);--tk:#451010;--ft:Georgia,"Songti SC",serif}
.nx-anc-dk{--bg:#171210;--cd:#241C18;--sub:#332722;--tx:#F5EBE0;--mt:#A89585;--ac:#E05252;--ac2:#EAB308;--bd:rgba(224,82,82,.22);--tk:#290B0B;--ft:Georgia,"Songti SC",serif}
.nx-tick{background:var(--tk);color:#FDE68A;font-size:10.5px;font-weight:700;padding:5px 0;overflow:hidden;white-space:nowrap}
.nx-tmove{display:inline-block;padding-left:100%;animation:nxMq 18s linear infinite}
@keyframes nxMq{0%{transform:translateX(0)}100%{transform:translateX(-100%)}}
.nx-hd{position:sticky;top:0;z-index:35;background:var(--cd);padding:10px 12px 0;border-bottom:1.5px solid var(--bd)}
.nx-nav{display:grid;grid-template-columns:repeat(4,1fr);margin-top:9px;text-align:center;font-size:11px;font-weight:900;color:var(--mt)}
.nx-nav div{padding:8px 2px;cursor:pointer;border-bottom:2.5px solid transparent;white-space:nowrap}
.nx-nav div.on{color:var(--ac);border-bottom-color:var(--ac)}
.nx-card{margin:10px 12px;padding:14px;border-radius:14px;background:var(--cd);border:1px solid var(--bd);box-shadow:0 3px 12px rgba(0,0,0,.035)}
.nx-seal{display:inline-block;padding:5px 12px;border:2.5px solid #C91C1C;color:#C91C1C;font-weight:900;font-size:12.5px;border-radius:6px;transform:rotate(-6deg);background:rgba(201,28,28,.07);margin-top:9px;letter-spacing:1px}
.nx-btn{padding:7px 12px;border-radius:10px;border:none;background:var(--ac);color:#FFF;font-size:11px;font-weight:800;cursor:pointer}
.nx-pill{padding:4px 9px;border-radius:10px;font-size:10px;font-weight:800;background:var(--sub);color:var(--tx);cursor:pointer;border:.5px solid var(--bd)}
.nx-inp{flex:1;padding:7px 10px;border-radius:9px;border:1px solid var(--bd);background:var(--sub);color:var(--tx);font-size:12px;outline:none}`;
document.head.appendChild(st);

let dark=false,tab=0,audId=null,seals={},pkVoted={},openCmt={},selM=0,openClue={0:true};

function svgChart(pts,up){
  const max=Math.max(...pts,90),min=Math.min(...pts,10),rng=Math.max(1,max-min);
  const cds=pts.map((v,i)=>`${Math.round(i*(280/(pts.length-1))+10)},${Math.round(104-((v-min)/rng)*84)}`).join(" ");
  const col=isAnc?(up?"#9E1B1B":"#1E40AF"):(up?"#16A34A":"#DC2626");
  return`<svg viewBox="0 0 300 118" style="width:100%;height:114px;background:var(--sub);border-radius:10px;margin:8px 0"><polyline fill="none" stroke="${col}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" points="${cds}"/>${pts.map((v,i)=>{const x=Math.round(i*(280/(pts.length-1))+10),y=Math.round(104-((v-min)/rng)*84);return`<circle cx="${x}" cy="${y}" r="3.8" fill="${col}"/>`}).join("")}</svg>`;
}

function draw(){
  const cls=isAnc?(dark?"nx-anc-dk":"nx-anc"):(dark?"nx-mod-dk":"nx-mod");
  P.stage().style.background=isAnc?(dark?"#171210":"#F6EFE2"):(dark?"#0B0F17":"#F3F6FA");
  const mk=D.markets.at(selM);

  P.stage().innerHTML=`<div class="nx12 ${cls}">
    <div class="nx-tick"><div class="nx-tmove">${D.tickers.join("   ✦   ")}</div></div>
    <div class="nx-hd">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <b style="font-size:15px">${isAnc?'📜 朱雀司 · 皇城暗桩密奏匣':'🌐 寰宇内参 · 资本舆情风控台'}</b>
        <span class="nx-pill" onclick="NX12.togDk()">${dark?(isAnc?'☀️宣纸白':'☀️极昼白'):(isAnc?'🕯️烛火夜':'🌙暗夜盘')}</span>
      </div>
      <div class="nx-nav">
        <div class="${tab===0?'on':''}" onclick="NX12.setT(0)">${isAnc?`📜密奏(${D.articles.length})`:`⚡内参(${D.articles.length})`}</div>
        <div class="${tab===1?'on':''}" onclick="NX12.setT(1)">${isAnc?'🕵️暗桩行踪':'🕵️线索时间轴'}</div>
        <div class="${tab===2?'on':''}" onclick="NX12.setT(2)">${isAnc?'🪙银号商盘':'📈资本K线'}</div>
        <div class="${tab===3?'on':''}" onclick="NX12.setT(3)">${isAnc?'🕊️密函投递':'✉️匿名线人'}</div>
      </div>
    </div>

    ${tab===0?`<div>
      ${D.articles.map((h,hi)=>{
        const pk=h.pk,tot=pk?(pk.an+pk.bn):100,pa=pk?Math.round(pk.an/tot*100):50,pb=100-pa;
        const stps=h.stamps||(isAnc?["💮 准奏 · 阅毕即焚","💮 特赐 · 黄金万两"]:["🔏 签批 · 全网封口","🔏 指令 · 买断底片"]);
        const cmts=h.cmts||[];
        return`<div class="nx-card">
          <div style="display:flex;justify-content:space-between;font-size:10px;font-weight:900;color:var(--ac)"><span>${h.tag||(isAnc?'📜 绝密火漆急递':'🔥 EXCLUSIVE 特稿')}</span><span style="color:var(--mt)">${h.time||""}</span></div>
          <div style="font-size:15px;font-weight:900;line-height:1.45;margin:6px 0">${h.title||""}</div>
          <div style="font-size:12.5px;line-height:1.68;padding:10px;border-radius:10px;background:var(--sub)">${h.body||""}</div>
          ${h.voiceTxt?`<div onclick="NX12.playV(${hi})" style="margin-top:9px;padding:9px 11px;border-radius:10px;background:var(--sub);border:1px dashed var(--ac);cursor:pointer;font-size:11.5px"><b style="color:var(--ac)">${audId===hi?'❚❚ 正在回放密音...':(h.voiceTag||'▶ 点击试听截获密音')}</b><div style="margin-top:4px;color:var(--mt);line-height:1.45">${h.voiceTxt}</div></div>`:""}
          ${pk?`<div style="margin-top:10px"><div style="font-size:11px;font-weight:900;margin-bottom:5px">⚖️ ${pk.q}</div><div style="display:flex;gap:6px"><div onclick="NX12.vote(${hi},'a')" style="flex:${Math.max(30,pa)};background:${isAnc?'#9E1B1B':'#E11D48'};color:#FFF;padding:6px 8px;border-radius:8px;font-size:10.5px;font-weight:800;cursor:pointer">${pk.a} ${pkVoted[hi]?pa+'%':''}</div><div onclick="NX12.vote(${hi},'b')" style="flex:${Math.max(30,pb)};background:${isAnc?'#57534E':'#2563EB'};color:#FFF;padding:6px 8px;border-radius:8px;font-size:10.5px;font-weight:800;text-align:right;cursor:pointer">${pk.b} ${pkVoted[hi]?pb+'%':''}</div></div></div>`:""}
          <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--bd)">
            <div style="display:flex;gap:5px;flex-wrap:wrap">${stps.map((s,si)=>`<span class="nx-pill" onclick="NX12.seal(${hi},${si})">${s}</span>`).join("")}</div>
            ${seals[hi]?`<div><span class="nx-seal">${seals[hi]}</span></div>`:""}
          </div>
          ${cmts.length||openCmt[hi]?`<div style="margin-top:9px;padding-top:8px;border-top:.5px solid var(--bd);font-size:11.5px">
            ${cmts.map(c=>`<div style="margin-bottom:4px"><b>${c.u}：</b>${c.t}</div>`).join("")}
            <div style="display:flex;gap:5px;margin-top:6px"><input class="nx-inp" id="nxc-${hi}" placeholder="${isAnc?'写下批注密语...':'撰写内参批注...'}" onkeydown="if(event.key==='Enter')NX12.cmt(${hi})"><button class="nx-btn" onclick="NX12.cmt(${hi})">批注</button></div>
          </div>`:`<div style="margin-top:7px;font-size:10.5px;color:var(--ac);cursor:pointer;font-weight:800" onclick="NX12.togCmt(${hi})">✒️ 撰写批注</div>`}
        </div>`;
      }).join("")}
    </div>`:tab===1?`<div class="nx-card">
      <div style="font-size:13.5px;font-weight:900;margin-bottom:8px;color:var(--ac)">${isAnc?'🕵️ 皇城暗桩 · 时辰行踪比对卷':'🕵️ 幕后时间轴 · 100% 重合证据链'}</div>
      ${D.timeline.map((tl,ti)=>`<div onclick="NX12.togC(${ti})" style="padding:10px;margin-bottom:8px;border-radius:11px;background:var(--sub);border-left:3.5px solid var(--ac);cursor:pointer">
        <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:900;color:var(--ac)"><span>🕒 ${tl.time}</span><span>${openClue[ti]?'▴已破译':'▾比对暗线'}</span></div>
        <div style="font-size:12px;margin-top:4px">${tl.pub}</div>
        ${openClue[ti]?`<div style="margin-top:6px;padding:7px 9px;border-radius:8px;background:var(--cd);color:#C91C1C;font-size:11.5px;font-weight:800">🔓 ${tl.sec}</div>`:""}
      </div>`).join("")}
    </div>`:tab===2?`<div class="nx-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <b style="font-size:13.5px">${isAnc?'🪙 京城钱庄盐引操盘':'📈 实时资本K线操盘台'}</b>
        <span class="nx-pill" style="color:var(--ac2)">💰 ${isAnc?`私库银票：<b>${D.cash}万两</b>`:`零花金库：<b>${D.cash}万</b>`}</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px">
        ${D.markets.map((s,si)=>`<div onclick="NX12.pickM(${si})" style="padding:8px;border-radius:10px;background:${selM===si?'var(--sub)':'var(--cd)'};border:1.5px solid ${selM===si?'var(--ac)':'var(--bd)'};cursor:pointer">
          <div style="font-size:11px;font-weight:900">${s.code}</div>
          <div style="font-size:15px;font-weight:900;color:${s.chg>=0?(isAnc?'#9E1B1B':'#16A34A'):(isAnc?'#1E40AF':'#DC2626')};margin-top:2px">${s.price.toFixed(1)}${isAnc?'两':''} <span style="font-size:10.5px">(${s.chg>=0?'+':''}${s.chg.toFixed(1)}%)</span></div>
        </div>`).join("")}
      </div>
      ${svgChart(mk.pts,mk.chg>=0)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">
        <button class="nx-btn" style="background:${isAnc?'#9E1B1B':'#16A34A'};padding:9px" onclick="NX12.trade(1)">${isAnc?'🚀 注入银票护盘 (+300万两)':'🚀 加仓买涨护盘 (+300万)'}</button>
        <button class="nx-btn" style="background:${isAnc?'#374151':'#DC2626'};padding:9px" onclick="NX12.trade(-1)">${isAnc?'⚡ 抛售打压敌商 (+500万两)':'⚡ 反手做空砸盘 (+500万)'}</button>
      </div>
    </div>`:`<div class="nx-card">
      <div style="font-size:13.5px;font-weight:900;color:var(--ac);margin-bottom:8px">${isAnc?'🕊️ 飞鸽暗桩密报箱':'✉️ 匿名线人爆料投递箱'}</div>
      ${D.tips.map(l=>`<div style="padding:9px 11px;margin-bottom:7px;border-radius:10px;background:var(--sub);font-size:12px;line-height:1.5"><b>🕵️ ${l.from}：</b>${l.t}</div>`).join("")}
      <div style="display:flex;gap:6px;margin-top:10px"><input class="nx-inp" id="nx-in" placeholder="${isAnc?'修书一封绑于信鸽放飞试探他...':'匿名投递独家猛料试探他的公关反应...'}" onkeydown="if(event.key==='Enter')NX12.sendTip()"><button class="nx-btn" onclick="NX12.sendTip()">${isAnc?'放飞信鸽':'投递爆料'}</button></div>
    </div>`}
  </div>`;
}
window.NX12={
  togDk(){dark=!dark;draw()},setT(t){tab=t;draw()},togCmt(hi){openCmt[hi]=true;draw()},
  playV(hi){if(audId===hi){audId=null;P.stopAudio()}else{audId=hi;P.playTrack(isAnc?"organ":"breath");P.log(`试听了${isAnc?'朱雀司隔墙密音':'寰宇内参截获录音'}`)}draw()},
  vote(hi,s){const h=D.articles.at(hi);if(h&&h.pk&&!pkVoted[hi]){if(s==="a")h.pk.an++;else h.pk.bn++;pkVoted[hi]=true;P.log(`在舆情预测投给了「${s==='a'?h.pk.a:h.pk.b}」`);draw()}},
  seal(hi,si){const h=D.articles.at(hi),stps=h.stamps||(isAnc?["💮 准奏 · 阅毕即焚","💮 特赐 · 黄金万两"]:["🔏 签批 · 全网封口","🔏 指令 · 买断底片"]);seals[hi]=stps.at(si);P.vibrate([45,30]);P.burst("💮","rise",14);P.log(`亲手加盖了印章：【${seals[hi]}】`);draw()},
  cmt(hi){const v=P.$("nxc-"+hi).value.trim();if(!v)return;const h=D.articles.at(hi);h.cmts=h.cmts||[];h.cmts.push({u:"机密批注",t:v});P.log(`在内参/密奏《${h.title}》下批注：“${v}”`);draw()},
  togC(ti){openClue[ti]=!openClue[ti];if(openClue[ti]&&D.timeline.at(ti))P.log(`破译了暗线重合记录：${D.timeline.at(ti).sec}`);draw()},
  pickM(si){selM=si;draw()},
  trade(dir){
    const mk=D.markets.at(selM),unit=isAnc?"万两":"万";
    if(dir>0){mk.price+=16.5;mk.chg+=4.5;mk.pts.push(Math.min(95,mk.pts.at(-1)+14));D.cash+=300;P.burst("📈","rise",16);P.log(`重仓护盘「${mk.code}」，净赚300${unit}！`)}
    else{mk.price=Math.max(6,mk.price-13.8);mk.chg-=6.4;mk.pts.push(Math.max(10,mk.pts.at(-1)-18));D.cash+=500;P.burst("💸","rise",18);P.log(`霸气打压做空「${mk.code}」，净赚500${unit}！`)}
    if(mk.pts.length>10)mk.pts.shift();P.vibrate(35);draw();
  },
  sendTip(){
    const v=P.$("nx-in").value.trim();if(!v)return;
    D.tips.push({from:isAnc?"匿名飞鸽密信":"匿名知情线人",t:v},{from:isAnc?`${D.charName}麾下影卫统领(秒拦)`:`${D.charName}的首席特助(秒拦)`,t:isAnc?"启禀姑娘，信鸽刚飞出院墙便被主上抬手截下了——主上带话：『夜深风寒，想知道何事待孤回房亲自禀报。』":"您好，该爆料已被老板亲自锁死拦截——老板带话：『别在外面偷偷投小纸条了，回家直接问我。』"});
    P.burst("✉️","rise",14);P.log(`匿名投递消息：“${v}”，1秒被他截获识破`);draw();
  }
};
window.__PRISM_RERENDER=draw;draw();
})();

(function(){
  'use strict';
  const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  const arr=v=>Array.isArray(v)?v:[];
  const ch1=s=>String(s||'友').trim().charAt(0)||'友';
  const uid=()=>'p1_'+Math.random().toString(36).slice(2,8);

  function injectCSS(){
    if(document.getElementById('prism-pod1a-css'))return;
    const st=document.createElement('style');
    st.id='prism-pod1a-css';
    st.textContent=[
      '.p1-root{--bg:#f7f8fa;--card:#ffffff;--txt:#18191c;--sub:#686d76;--line:rgba(0,0,0,.07);--acc:#576b95;--acc2:#07c160;--soft:rgba(0,0,0,.04);position:relative;min-height:480px;background:var(--bg);color:var(--txt);font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","SF Pro Text",sans-serif;border-radius:18px;overflow:hidden;padding-bottom:24px;transition:background .28s,color .28s}',
      '.p1-root[data-skin="aurora"]{--bg:#0d101d;--card:rgba(24,29,48,.88);--txt:#eef2ff;--sub:#94a3b8;--line:rgba(255,255,255,.1);--acc:#818cf8;--acc2:#38bdf8;--soft:rgba(255,255,255,.06)}',
      '.p1-root[data-skin="velvet"]{--bg:#1c0f16;--card:rgba(42,20,31,.9);--txt:#fce7f3;--sub:#d8b4fe;--line:rgba(244,114,182,.16);--acc:#f472b6;--acc2:#fb7185;--soft:rgba(255,255,255,.07)}',
      '.p1-root[data-skin="cyber"]{--bg:#090b12;--card:rgba(18,22,36,.92);--txt:#ecfeff;--sub:#67e8f9;--line:rgba(34,211,238,.2);--acc:#22d3ee;--acc2:#f43f5e;--soft:rgba(34,211,238,.08)}',
      '.p1-root[data-skin="red"]{--bg:#f6f7f9;--card:#ffffff;--txt:#1f2329;--sub:#7b818a;--line:rgba(0,0,0,.06);--acc:#ff2442;--acc2:#ff5a76;--soft:#fff1f3}',
      '.p1-root[data-skin="cream"]{--bg:#faf6f0;--card:#ffffff;--txt:#2c241d;--sub:#8a7b6e;--line:rgba(138,123,110,.14);--acc:#d94862;--acc2:#e07a5f;--soft:#f3ece2}',
      '.p1-root[data-skin="weibo"]{--bg:#f2f2f5;--card:#ffffff;--txt:#222222;--sub:#808080;--line:rgba(0,0,0,.07);--acc:#ff8200;--acc2:#ff5000;--soft:#fff6ec}',
      '.p1-root[data-skin="gold"]{--bg:#fcfaf5;--card:#ffffff;--txt:#241e14;--sub:#877862;--line:rgba(184,145,70,.18);--acc:#c59338;--acc2:#e0a83b;--soft:#f7f0e1}',
      '.p1-root[data-skin="xday"]{--bg:#ffffff;--card:#ffffff;--txt:#0f1419;--sub:#536471;--line:#eff3f4;--acc:#1d9bf0;--acc2:#7856ff;--soft:#f7f9f9}',
      '.p1-root[data-skin="xnight"]{--bg:#000000;--card:#0b0e13;--txt:#e7e9ea;--sub:#71767b;--line:#2f3336;--acc:#1d9bf0;--acc2:#8b5cf6;--soft:#16181c}',
      '.p1-topbar{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:10px 12px;background:var(--card);border-bottom:1px solid var(--line);flex-wrap:wrap}',
      '.p1-pills{display:flex;gap:6px;flex-wrap:wrap;align-items:center}',
      '.p1-pill{border:1px solid var(--line);background:var(--soft);color:var(--txt);font-size:11px;padding:4px 9px;border-radius:999px;cursor:pointer;transition:.18s;font-weight:600;line-height:1.2}',
      '.p1-pill.on,.p1-pill:active{background:var(--acc);color:#fff;border-color:var(--acc)}',
      '.p1-tabs{display:flex;gap:4px;padding:8px 12px;background:var(--card);border-bottom:1px solid var(--line);overflow-x:auto}',
      '.p1-tab{flex:1;min-width:max-content;text-align:center;padding:7px 10px;font-size:12px;font-weight:700;border-radius:10px;cursor:pointer;color:var(--sub);background:transparent;border:none;transition:.2s}',
      '.p1-tab.on{color:var(--acc);background:var(--soft)}',
      '.p1-card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;margin:10px 12px;box-shadow:0 4px 16px rgba(0,0,0,.03)}',
      '.p1-row{display:flex;align-items:center;gap:9px}',
      '.p1-between{display:flex;align-items:center;justify-content:space-between;gap:8px}',
      '.p1-ava{width:38px;height:38px;border-radius:50%;object-fit:cover;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;flex-shrink:0;overflow:hidden}',
      '.p1-ava img{width:100%;height:100%;object-fit:cover}',
      '.p1-btn{border:none;background:var(--acc);color:#fff;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:700;cursor:pointer;transition:.18s}',
      '.p1-btn.ghost{background:var(--soft);color:var(--txt);border:1px solid var(--line)}',
      '.p1-btn.danger{background:#ef4444;color:#fff}',
      '.p1-inp{width:100%;box-sizing:border-box;border:1px solid var(--line);background:var(--soft);color:var(--txt);border-radius:10px;padding:8px 10px;font-size:12px;outline:none}',
      '.p1-grid9{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:8px}',
      '.p1-grid9.g1{grid-template-columns:minmax(140px,220px)}',
      '.p1-grid9.g2{grid-template-columns:repeat(2,1fr)}',
      '.p1-imgbox{position:relative;aspect-ratio:1/1;border-radius:10px;overflow:hidden;background:var(--soft);border:1px solid var(--line);cursor:pointer;display:flex;align-items:center;justify-content:center;text-align:center;padding:6px;font-size:11px;color:var(--sub)}',
      '.p1-imgbox img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}',
      '.sp-mask{display:inline-block;background:#1e222b;color:transparent;border-radius:6px;padding:2px 7px;margin:0 2px;cursor:pointer;user-select:none;transition:all .25s;position:relative}',
      '.sp-mask::after{content:"🔒点击刮开";color:#cbd5e1;font-size:10px;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);white-space:nowrap;pointer-events:none}',
      '.sp-mask.on{background:rgba(255,36,66,.12);color:#e11d48;font-weight:700}',
      '.sp-mask.on::after{display:none}',
      '.p1-polaroid-wrap{perspective:900px;width:190px;height:226px;margin:8px 0;cursor:pointer}',
      '.p1-polaroid-inner{position:relative;width:100%;height:100%;transition:transform .6s cubic-bezier(.34,1.56,.64,1);transform-style:preserve-3d}',
      '.p1-polaroid-wrap.flipped .p1-polaroid-inner{transform:rotateY(180deg)}',
      '.p1-polaroid-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#fffdf9;color:#222;border-radius:10px;padding:9px 9px 26px;box-shadow:0 8px 22px rgba(0,0,0,.14);border:1px solid rgba(0,0,0,.08);display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box}',
      '.p1-polaroid-back{transform:rotateY(180deg);background:linear-gradient(145deg,#fffbeb,#fef3c7);padding:14px;font-family:"Kaiti SC","STKaiti",serif;font-size:13px;line-height:1.65;color:#451a03;justify-content:center}',
      '.p1-live-badge{position:absolute;top:14px;left:14px;background:rgba(0,0,0,.55);color:#fff;font-size:10px;padding:2px 7px;border-radius:999px;backdrop-filter:blur(4px);animation:p1pulse 1.8s infinite}',
      '@keyframes p1pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.72;transform:scale(.96)}}',
      '@keyframes p1spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}',
      '@keyframes p1eq{0%,100%{height:5px}50%{height:18px}}',
      '.p1-vinyl{display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:12px;background:linear-gradient(135deg,rgba(20,22,32,.94),rgba(44,48,68,.92));color:#fff;margin-top:8px;cursor:pointer}',
      '.p1-disc{width:40px;height:40px;border-radius:50%;background:radial-gradient(circle,#f43f5e 0 18%,#111 20% 68%,#333 70% 73%,#111 75% 100%);flex-shrink:0}',
      '.p1-vinyl.playing .p1-disc{animation:p1spin 3.2s linear infinite}',
      '.p1-eq{display:flex;align-items:flex-end;gap:2px;height:18px}',
      '.p1-eq i{display:block;width:3px;height:6px;background:#38bdf8;border-radius:2px}',
      '.p1-vinyl.playing .p1-eq i:nth-child(1){animation:p1eq .55s infinite}',
      '.p1-vinyl.playing .p1-eq i:nth-child(2){animation:p1eq .42s .12s infinite}',
      '.p1-vinyl.playing .p1-eq i:nth-child(3){animation:p1eq .64s .2s infinite}',
      '.p1-vinyl.playing .p1-eq i:nth-child(4){animation:p1eq .48s .08s infinite}',
      '.p1-masonry{column-count:2;column-gap:10px;padding:10px 12px}',
      '.p1-mcard{break-inside:avoid;background:var(--card);border-radius:13px;overflow:hidden;margin-bottom:10px;border:1px solid var(--line);cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.04);transition:transform .16s}',
      '.p1-mcard:active{transform:scale(.98)}',
      '.p1-mcover{position:relative;min-height:132px;padding:14px;display:flex;flex-direction:column;justify-content:flex-end;color:#fff;background-size:cover;background-position:center}',
      '.p1-drawer-mask{position:fixed;inset:0;background:rgba(0,0,0,.48);z-index:90;display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(3px)}',
      '.p1-drawer{width:100%;max-width:520px;max-height:84vh;overflow-y:auto;background:var(--card);color:var(--txt);border-radius:20px 20px 0 0;padding:16px;box-sizing:border-box;box-shadow:0 -8px 32px rgba(0,0,0,.22)}',
      '.p1-tag-pin{position:absolute;background:rgba(0,0,0,.68);color:#fff;font-size:11px;padding:3px 9px;border-radius:999px;backdrop-filter:blur(4px);border:1px solid rgba(255,255,255,.3);pointer-events:none}',
      '.p1-badge{display:inline-block;font-size:10px;font-weight:800;padding:1px 5px;border-radius:4px;color:#fff;margin-left:5px}',
      '.p1-space-ring{width:64px;height:64px;border-radius:50%;padding:3px;background:linear-gradient(135deg,#8b5cf6,#ec4899,#38bdf8);display:inline-flex;align-items:center;justify-content:center;position:relative}',
      '.p1-space-ring.on{box-shadow:0 0 0 6px rgba(139,92,246,.24),0 0 22px rgba(236,72,153,.4);animation:p1pulse 1.5s infinite}',
      '.p1-cmt-box{background:var(--soft);border-radius:10px;padding:8px 10px;margin-top:8px;font-size:12px;line-height:1.55}'
    ].join('');
    document.head.appendChild(st);
  }

  function getCtx(){
    const P=window.PrismOS||{};
    const D=(P&&P.data)||window.PRISM_DATA||{};
    P.state=P.state||{};
    P.state.extra=P.state.extra||{};
    const ex=P.state.extra;
    const appId=+(D.appId||1);
    const charName=ex.charName||D.charName||(D.char&&D.char.name)||'TA';
    const userName=ex.userName||D.userName||(D.user&&D.user.name)||'我';
    if(!ex.initedApp||ex.initedApp!==appId){
      ex.initedApp=appId;
      const defSkins={1:'light',2:'red',3:'weibo',4:'xday'};
      ex.skin=D.defaultSkin||defSkins[appId]||'light';
      ex.tab='main';
      ex.subFilter='all';
      ex.playingId='';
      ex.openComments={};
      ex.flipped={};
      ex.retractedOpen={};
      ex.transOpen={};
      ex.postImgOpen={};
      ex.customImgs={};
      ex.redModalIdx=-1;
      ex.redSlideIdx=0;
      ex.redHideTags=false;
      ex.wbTopic='';
      ex.papaDone='';
      ex.spaceLive=false;
      ex.xLocked=!!D.altLocked;
    }
    return {P,D,ex,appId,charName,userName};
  }

  function renderAva(P,who,name,customUrl,size){
    const sz=size?`style="width:${size}px;height:${size}px"`:'';
    if((who==='char'||who==='user')&&typeof P.avaHtml==='function'){
      return `<span class="p1-ava" ${sz}>${P.avaHtml(who,ch1(name),'')}</span>`;
    }
    if(customUrl){
      return `<span class="p1-ava" ${sz}><img src="${esc(customUrl)}" alt=""></span>`;
    }
    return `<span class="p1-ava" ${sz}>${esc(ch1(name))}</span>`;
  }

  function normalizePosts(D,charName,userName,appId){
    const raw=arr(D.posts||D.moments||D.notes||D.tweets||D.items||D.feed);
    if(raw.length)return raw;
    if(D.__fallbackPosts&&D.__fallbackPosts.length)return D.__fallbackPosts;
    D.__fallbackPosts=[
      {
        id:'fp1',role:'char',author:charName,handle:'@'+(D.charHandle||'official_ta'),
        time:'刚刚',loc:D.charCity||'当前坐标',badge:'置顶',
        text:D.openingPost||`视线落在屏幕那一刻，原本冷淡的眉眼松动了几分——有些偏爱从不需要藏着掖着。`,
        foreignText:appId===4?`Every late-night notification only matters when your name lights up my screen.`:'',
        transNote:appId===4?`Grok 语境批注：表面克制，实则是只针对 ${userName} 一人的明目张胆偏爱。`:'',
        secret:`其实刚才编辑了三次才发出来，一直在等 ${userName} 第一个点赞。`,
        retracted:`早点休息，不然我现在直接过来抓人了。`,
        polaroid:{caption:'深夜随手定格的侧影',backNote:`写给 ${userName}：相纸会褪色，但当时看着你的心跳不会。 —— ${charName}`},
        vinyl:{title:D.bgmTitle||'Midnight Resonance (Private Demo)',artist:charName},
        poll:{q:'猜猜这条动态是专门发给谁看的？',opts:[{t:`除了 ${userName} 还能有谁`,v:88},{t:'纯属路过随手一发',v:12}]},
        pk:{left:'原地结婚锁死',right:'太甜了先吃柠檬',lv:86,rv:14},
        tags:[{t:`@${userName} 专属偏爱`,x:22,y:30},{t:'私人非公开日常',x:54,y:68}],
        topic:D.topTopic||`#${charName}深夜动态秒回之谜#`,
        likes:520,comments:[
          {u:'共同好友A',t:'啧啧，这语气我都不敢大声说话，生怕打扰某人孔雀开屏。'},
          {u:charName,t:`少起哄，${userName} 脸皮薄。`,replyTo:'共同好友A'},
          {u:'吃瓜前排群众',t:'救命，连标点符号都透着护短的味道！'}
        ]
      },
      {
        id:'fp2',role:'user',author:userName,handle:'@'+(D.userHandle||'sweet_me'),
        time:'18分钟前',loc:D.userCity||'同频空间',
        text:`今天状态还不错，顺手记一笔日常碎片 ✨`,
        quote:appId===4?{author:charName,text:'忙完手头的事第一时间联系我，听到没？'}:null,
        tags:[{t:'今日份好心情',x:28,y:45}],
        topic:D.secondTopic||'#今日份心动碎片#',
        likes:131,comments:[
          {u:charName,t:'外套穿厚点了吗？手别又冰凉。'},
          {u:'闺蜜死党',t:'好家伙，前排永远被某人光速占领！'},
          {u:charName,t:'应该的。',replyTo:'闺蜜死党'}
        ]
      },
      {
        id:'fp3',role:'npc',author:'圈内知情好友',handle:'@insider_pal',
        time:'42分钟前',loc:'私享聚会厅',
        text:`刚才聚会有人提起 ${userName} 的名字，某位平时惜字如金的主儿当场放下酒杯看了过去，嘴角都没压住。`,
        secret:`顺便把桌上的热饮打包让人顺路送过去了。`,
        topic:D.topTopic||`#${charName}深夜动态秒回之谜#`,
        likes:298,comments:[
          {u:'同行好友B',t:'哈哈哈哈现场目击证人+1，双标得太明显了！'},
          {u:charName,t:'很闲？明天项目方案发我邮箱。'},
          {u:'同行好友B',t:'错了哥我立刻闭嘴撤退！！'}
        ]
      },
      {
        id:'fp4',role:'char',author:charName,handle:'@'+(D.charHandle||'official_ta'),
        time:'2小时前',loc:D.charCity||'私人空间',
        text:`留了一份温着的甜品在桌上，某人再不出现我可就不客气了。`,
        foreignText:appId===4?`Saved your favorite dessert. Five more minutes before I come find you myself.`:'',
        transNote:appId===4?`Grok 语境批注：看似威胁，实则已经拿好车钥匙随时准备动身。`:'',
        pk:{left:'立刻飞奔过去吃掉',right:'故意逗TA再等五分钟',lv:74,rv:26},
        topic:'#高甜日常投喂实录#',
        likes:640,comments:[
          {u:'前排课代表',t:'表面凶巴巴，实际连勺子都温好了吧！'},
          {u:'路人甲',t:'这是什么绝美暗糖现场，我先磕为敬！'},
          {u:charName,t:'别吵，等正主来领。'}
        ]
      },
      {
        id:'fp5',role:'npc',author:'时尚策展观察志',handle:'@curated_lens',
        time:'3小时前',loc:'艺术中心',
        text:`细节最骗不了人：最近被拍到的随身私物挂件，和 ${userName} 上周晒出的手工小物件分明是一对孤品。`,
        topic:'#细节控藏不住的偏爱#',
        likes:889,comments:[
          {u:'显微镜女孩',t:'放大十倍对比了纹理，100%是同一套情侣信物！'},
          {u:'理性吃瓜鹅',t:'正主都没避嫌，就差把户口本拍我们脸上了。'},
          {u:'课代表小分队',t:'已加入年度最甜细节盘点合集！'}
        ]
      }
    ];
    return D.__fallbackPosts;
  }

  function renderPostImages(p,idx,ex){
    const merged=[...arr(p.images||p.imgs),...arr(ex.customImgs[idx])].filter(Boolean);
    if(!merged.length)return '';
    const cls=merged.length===1?'g1':(merged.length===2||merged.length===4?'g2':'');
    return `<div class="p1-grid9 ${cls}">${merged.map((u,i)=>{
      const isUrl=/^https?:\/\/|^data:image/i.test(u);
      return `<div class="p1-imgbox" onclick="__P1A.previewImg('${esc(u)}')">${isUrl?`<img src="${esc(u)}" alt="">`:`<span>🖼️ ${esc(u)}</span>`}</div>`;
    }).join('')}</div>`;
  }

  function renderInlineImgAdder(idx,ex){
    if(!ex.postImgOpen[idx])return '';
    return `<div style="margin-top:8px;display:flex;gap:6px"><input id="p1-inimg-${idx}" class="p1-inp" placeholder="粘贴1或多张真图直链 https://...（空格或逗号分隔）"><button class="p1-btn" onclick="__P1A.pushPostImg(${idx})">塞入</button></div>`;
  }

  /* ==================== 01 微信朋友圈 Pro ==================== */
  function renderApp01(ctx){
    const {P,D,ex,charName,userName}=ctx;
    const posts=normalizePosts(D,charName,userName,1);
    const visitors=arr(D.visitors).length?arr(D.visitors):[
      {t:'01:42',act:`${charName} 悄悄点开你的封面大图停留了 9 分钟，放大查看了三次`},
      {t:'昨夜 23:18',act:`${charName} 翻阅了你半年前的旧动态，差点手滑点出赞`},
      {t:'昨日 19:05',act:`${charName} 查看了你的实时在线状态气泡并刷新了两次`}
    ];
    const coverUrl=ex.coverUrl||D.coverImg||'';
    const coverStyle=coverUrl?`background-image:linear-gradient(to bottom,rgba(0,0,0,.18),rgba(0,0,0,.52)),url('${esc(coverUrl)}');background-size:cover;background-position:center`:`background:linear-gradient(135deg,#7dd3fc 0%,#818cf8 48%,#f472b6 100%)`;
    const sig=ex.sig||D.signature||`偏爱有迹可循 · 与 ${charName} 同频共振中`;
    const statusTxt=ex.statusBubble||D.charStatus||`💭 状态：正在想 ${userName}`;

    const filtered=posts.map((p,idx)=>({p,idx})).filter(({p})=>{
      if(ex.subFilter==='char')return p.role==='char'||p.author===charName;
      if(ex.subFilter==='user')return p.role==='user'||p.author===userName;
      return true;
    });

    return `<div class="p1-root" data-skin="${esc(ex.skin)}">
      <div class="p1-topbar">
        <div class="p1-pills">
          ${[['light','☀️纯白'],['aurora','🌌极光'],['velvet','🍷丝绒'],['cyber','⚡赛博']].map(([k,n])=>`<button class="p1-pill ${ex.skin===k?'on':''}" onclick="__P1A.skin('${k}')">${n}</button>`).join('')}
        </div>
        <div class="p1-pills">
          <button class="p1-pill ${ex.showRadar?'on':''}" onclick="__P1A.toggle('showRadar')">🐾访客(${visitors.length})</button>
          <button class="p1-pill" onclick="__P1A.toggle('showDress')">🖼️装扮真图</button>
        </div>
      </div>

      <div style="position:relative;height:178px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;color:#fff;${coverStyle}">
        <div class="p1-between">
          <span style="font-size:12px;font-weight:700;background:rgba(0,0,0,.32);padding:4px 10px;border-radius:999px;backdrop-filter:blur(6px);cursor:pointer" onclick="__P1A.pokeStatus()">${esc(statusTxt)}</span>
          <span style="font-size:11px;background:rgba(0,0,0,.32);padding:4px 9px;border-radius:999px;cursor:pointer" onclick="__P1A.toggle('showComposer')">✨发圈工坊</span>
        </div>
        <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:10px">
          <div style="font-size:12px;text-shadow:0 1px 4px rgba(0,0,0,.45);cursor:pointer" onclick="__P1A.cycleSig()">✒️ ${esc(sig)}</div>
          <div onclick="__P1A.patAvatars()" title="点击拍一拍双人共振" style="display:flex;align-items:center;cursor:pointer;margin-bottom:-24px;z-index:3">
            <div style="border:2px solid #fff;border-radius:50%;box-shadow:0 4px 12px rgba(0,0,0,.2)">${renderAva(P,'char',charName,'',48)}</div>
            <div style="border:2px solid #fff;border-radius:50%;margin-left:-14px;box-shadow:0 4px 12px rgba(0,0,0,.2)">${renderAva(P,'user',userName,'',48)}</div>
          </div>
        </div>
      </div>

      <div style="padding:28px 12px 6px;display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
        <div class="p1-pills">
          ${[['all','全部好友'],['char','★只看'+charName],['user',userName+'的手记']].map(([k,n])=>`<button class="p1-pill ${ex.subFilter===k?'on':''}" onclick="__P1A.filter01('${k}')">${esc(n)}</button>`).join('')}
        </div>
        <button class="p1-btn danger" style="font-size:11px;padding:5px 10px" onclick="__P1A.jealous01()">🔥召唤吃醋修罗场</button>
      </div>

      ${ex.showRadar?`<div class="p1-card" style="border-color:var(--acc)">
        <div class="p1-between" style="margin-bottom:6px"><b style="font-size:13px">🐾 ${esc(charName)} 的潜伏窥屏足迹雷达</b><button class="p1-btn ghost" style="padding:3px 8px;font-size:11px" onclick="__P1A.catchVisitor()">📸截图抓包逗TA</button></div>
        ${visitors.map(v=>`<div style="font-size:12px;padding:5px 0;border-top:1px dashed var(--line)"><span style="color:var(--acc);font-weight:700">${esc(v.t||v.time||'刚刚')}</span> · ${esc(v.act||v.text||v)}</div>`).join('')}
      </div>`:''}

      ${ex.showComposer?`<div class="p1-card">
        <div style="font-weight:700;font-size:13px;margin-bottom:6px">✨ 免弹窗多功能发圈工坊（直发触发 ${esc(charName)} 秒赞秒评）</div>
        <textarea id="p1-pub-txt" class="p1-inp" rows="2" placeholder="写下此刻动态，试试勾选拍立得或刮刮心声...">${esc(ex.draft01||'')}</textarea>
        <div class="p1-pills" style="margin:7px 0">
          ${['刚刚偷偷想某人了 ✨','今晚夜色真好，缺个散步搭子','谁家醋坛子又打翻了我不说 🤭'].map(q=>`<span class="p1-pill" onclick="__P1A.fillDraft('${esc(q)}')">${esc(q)}</span>`).join('')}
        </div>
        <input id="p1-pub-img" class="p1-inp" style="margin-bottom:7px" placeholder="可选：附带配图直链 https://...（多图逗号分隔）">
        <div class="p1-between" style="flex-wrap:wrap">
          <div class="p1-pills">
            <label style="font-size:11px"><input type="checkbox" id="p1-chk-pol" checked> 拍立得</label>
            <label style="font-size:11px"><input type="checkbox" id="p1-chk-vin"> 黑胶声波</label>
            <label style="font-size:11px"><input type="checkbox" id="p1-chk-sec" checked> 刮刮心声</label>
            <label style="font-size:11px"><input type="checkbox" id="p1-chk-only"> 仅${esc(charName)}可见</label>
          </div>
          <button class="p1-btn" onclick="__P1A.publish01()">🚀 直发置顶</button>
        </div>
      </div>`:''}

      ${filtered.map(({p,idx})=>{
        const who=p.role==='char'||p.author===charName?'char':(p.role==='user'||p.author===userName?'user':'npc');
        const pol=p.polaroid||(arr(p.polaroids).at(0));
        const vin=p.vinyl||p.music;
        const sec=p.secret||p.scratch;
        const ret=p.retracted||p.retractedComment;
        const poll=p.poll;
        const isPlay=ex.playingId===('v'+idx);
        const stks=p._stks||{heart:p.likes||26,fire:8,lemon:3,paw:12};
        return `<div class="p1-card">
          <div class="p1-between">
            <div class="p1-row">
              ${renderAva(P,who,p.author||charName,p.ava,38)}
              <div>
                <div style="font-weight:700;font-size:14px;color:var(--acc)">${esc(p.author||charName)} ${p.onlyTa?`<span class="p1-badge" style="background:#10b981">🔒仅${esc(charName)}可见</span>`:''}</div>
                <div style="font-size:11px;color:var(--sub)">${esc(p.time||'刚刚')} · ${esc(p.loc||'同城')}</div>
              </div>
            </div>
            <button class="p1-pill" onclick="__P1A.toggleImgBar(${idx})">🖼️塞真图</button>
          </div>
          <div style="font-size:13.5px;line-height:1.65;margin-top:8px;white-space:pre-wrap">${esc(p.text||p.content||'')}</div>
          ${renderInlineImgAdder(idx,ex)}
          ${renderPostImages(p,idx,ex)}

          ${sec?`<div style="margin-top:8px;font-size:12px">💭 隐藏心声：<span class="sp-mask" onclick="this.classList.toggle('on');__P1A.onMask(this,'${esc(p.author||charName)}')">${esc(sec)}</span></div>`:''}

          ${pol?`<div class="p1-polaroid-wrap ${ex.flipped[idx]?'flipped':''}" onclick="__P1A.flipPol(${idx})">
            <div class="p1-polaroid-inner">
              <div class="p1-polaroid-face">
                <div style="position:relative;flex:1;border-radius:6px;overflow:hidden;background:linear-gradient(135deg,#334155,#0f172a);display:flex;align-items:center;justify-content:center;color:#e2e8f0;font-size:12px;padding:10px;text-align:center">
                  ${pol.img?`<img src="${esc(pol.img)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" alt="">`:`<span>📸 ${esc(pol.caption||'LIVE 实况定格')}</span>`}
                  <span class="p1-live-badge">◎ LIVE</span>
                </div>
                <div style="font-size:11px;color:#475569;padding-top:6px;display:flex;justify-content:space-between"><span>${esc(pol.caption||'点击180°翻面')}</span><span>🔄手写字</span></div>
              </div>
              <div class="p1-polaroid-face p1-polaroid-back"><div>✒️ ${esc(pol.backNote||pol.back||`背面手写密语：只留给 ${userName} 一个人看。`)}</div></div>
            </div>
          </div>`:''}

          ${vin?`<div class="p1-vinyl ${isPlay?'playing':''}" onclick="__P1A.toggleVinyl('${idx}','${esc(vin.title||'Private Vinyl')}')">
            <div class="p1-disc"></div>
            <div style="flex:1;min-width:0"><div style="font-size:12.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(vin.title||'Midnight Vinyl')}</div><div style="font-size:11px;opacity:.75">${esc(vin.artist||charName)} · 点击${isPlay?'暂停':'播放原生黑胶'}</div></div>
            <div class="p1-eq"><i></i><i></i><i></i><i></i></div>
          </div>`:''}

          ${poll&&arr(poll.opts).length?`<div style="margin-top:9px;padding:9px;border-radius:10px;background:var(--soft)">
            <div style="font-size:12px;font-weight:700;margin-bottom:6px">📊 ${esc(poll.q||'互动微投票')}</div>
            ${arr(poll.opts).map((o,oi)=>{
              const tot=arr(poll.opts).reduce((a,b)=>a+(+b.v||1),0)||1;
              const pct=Math.round(((+o.v||1)/tot)*100);
              return `<div onclick="__P1A.vote01(${idx},${oi})" style="position:relative;overflow:hidden;border:1px solid var(--line);border-radius:8px;padding:6px 9px;margin-top:5px;cursor:pointer;font-size:12px">
                <div style="position:absolute;left:0;top:0;bottom:0;width:${pct}%;background:var(--acc);opacity:.16"></div>
                <div class="p1-between" style="position:relative"><span>${esc(o.t||o.label)}</span><b>${pct}%</b></div>
              </div>`;
            }).join('')}
          </div>`:''}

          <div class="p1-between" style="margin-top:10px;flex-wrap:wrap">
            <div class="p1-pills">
              ${[['heart','❤️',stks.heart],['fire','🔥',stks.fire],['lemon','🍋',stks.lemon],['paw','🐾',stks.paw]].map(([k,em,cnt])=>`<button class="p1-pill" onclick="__P1A.react01(${idx},'${k}','${em}')">${em} ${cnt}</button>`).join('')}
            </div>
            <div class="p1-pills">
              ${ret&&!ex.retractedOpen[idx]?`<button class="p1-pill" style="color:#e11d48" onclick="__P1A.crackRetract(${idx})">🕵️破译撤回评论</button>`:''}
              <button class="p1-pill" onclick="__P1A.toggleCmt(${idx})">💬评论</button>
            </div>
          </div>

          ${ret&&ex.retractedOpen[idx]?`<div style="margin-top:7px;padding:6px 9px;border-radius:8px;background:rgba(225,29,72,.1);color:#e11d48;font-size:12px">🔓 <b>已破译 ${esc(charName)} 刚撤回的话：</b>“${esc(ret)}”</div>`:''}

          <div class="p1-cmt-box">
            ${arr(p.comments||p.replies).map(c=>`<div style="margin-bottom:3px"><b style="color:var(--acc)">${esc(c.u||c.author||'好友')}</b>${c.replyTo?` 回复 <b style="color:var(--acc)">${esc(c.replyTo)}</b>`:''}：${esc(c.t||c.text||c)}</div>`).join('')}
            ${ex.openComments[idx]?`<div style="display:flex;gap:6px;margin-top:6px"><input id="p1-cmt-${idx}" class="p1-inp" placeholder="评论动态（${esc(charName)} 在线秒回）..."><button class="p1-btn" onclick="__P1A.sendCmt(${idx})">发送</button></div>`:''}
          </div>
        </div>`;
      }).join('')}
      ${ex.showDress?renderDressDrawer(ctx,posts):''}
    </div>`;
  }

  /* ==================== 02 小红书 RED Pro ==================== */
  function renderApp02(ctx){
    const {P,D,ex,charName,userName}=ctx;
    const base=normalizePosts(D,charName,userName,2);
    while(base.length<8){
      const n=base.length+1;
      base.push({
        id:'red_auto_'+n,
        author:n%2===0?userName:'美学生活买手'+n,
        role:n%2===0?'user':'npc',
        title:n===6?`偷拍视角｜和 ${charName} 待在一起的松弛感周末`:(n===7?`救命！被对象宠成生活不能自理是什么体验`:`私藏灵感碎片 Vol.0${n}｜近期超爱的氛围感好物清单`),
        text:`翻看相册才发现最近点点滴滴全都是同一个人的影子，连随手买的香氛和杯子都被配成了成双成对的情侣款。`,
        cat:n%2===0?'情侣日常':'穿搭种草',
        likes:320+n*87,
        pk:{left:'甜度超标立刻锁死',right:'求同款链接！',lv:79,rv:21},
        tags:[{t:`@${charName} 专属出镜`,x:25,y:38},{t:'氛围感日常',x:58,y:66}],
        comments:[
          {u:'momo',t:'这套搭配确实好看，不过不准穿太薄出门。'},
          {u:'路过磕糖兔',t:'楼上那个momo语气怎么这么像正主本尊哈哈哈哈！'},
          {u:'种草课代表',t:'已火速收藏！祝99！'}
        ]
      });
    }
    const momoPosts=arr(D.momoPosts).length?arr(D.momoPosts):[
      {title:`树洞求助｜怎么不动声色把 ${userName} 购物车全清空还不让TA有负担？`,time:'凌晨 02:14 · IP属地高度重合',text:`如题。平时嘴上习惯克制，但每次看TA盯着喜欢的东西眼睛发亮就想全部买下来堆到TA面前。在线等，挺急的。`,ans:'热评第一：别装了哥，你这宠溺劲儿隔着太平洋都闻到了！'},
      {title:`匿名提问｜对象被别人多看两眼就想当场宣示主权正常吗？`,time:'昨日 23:49 · 仅粉丝不可见',text:`明明知道 ${userName} 只粘我一个，但看到别人献殷勤还是想把人直接揣兜里带走。`,ans:'热评第一：醋王本王实锤，建议直接挂身上！'}
    ];
    const momoFavs=arr(D.momoFavs).length?arr(D.momoFavs):[
      `📁 私密收藏夹《关于 ${userName} 的 108 个喜好细节》（已收藏 46 篇）`,
      `📁 私密收藏夹《双人高定旅行与纪念日惊喜攻略》（已收藏 19 篇）`,
      `📁 私密收藏夹《养胃甜汤与手脚冰凉调理食谱》（已收藏 28 篇）`
    ];
    const dms=arr(D.dms||D.notesDm).length?arr(D.dms||D.notesDm):[
      {from:'char',t:`刚刷到你点赞了那家甜品探店笔记，晚上带你去吃？`},
      {from:'user',t:`你怎么连我刚点的赞都能一秒盯梢到！`},
      {from:'char',t:`特别关注置顶，想看不到都难。`}
    ];
    const kw=(ex.redKw||'').trim().toLowerCase();
    const shown=base.map((p,idx)=>({p,idx})).filter(({p})=>!kw||String(p.title||p.text||'').toLowerCase().includes(kw));
    const palettes=['linear-gradient(135deg,#ff4d6d,#c9184a)','linear-gradient(135deg,#7209b7,#4361ee)','linear-gradient(135deg,#f77f00,#d62828)','linear-gradient(135deg,#2a9d8f,#264653)','linear-gradient(135deg,#ec4899,#8b5cf6)'];

    return `<div class="p1-root" data-skin="${esc(ex.skin==='light'?'red':ex.skin)}">
      <div class="p1-topbar">
        <div class="p1-row">
          <span style="background:#ff2442;color:#fff;font-weight:900;font-size:12px;padding:4px 9px;border-radius:8px;letter-spacing:.5px">小红书 RED</span>
          ${[['red','☀️红白'],['cream','🥂奶杏'],['velvet','🌙暗夜']].map(([k,n])=>`<button class="p1-pill ${ex.skin===k?'on':''}" onclick="__P1A.skin('${k}')">${n}</button>`).join('')}
        </div>
        <button class="p1-pill" onclick="__P1A.toggle('showDress')">🖼️装扮真图</button>
      </div>

      <div class="p1-tabs">
        ${[['main','🔥 发现瀑布流'],['momo','🐾 抓包momo小号'],['dm','💬 小纸条盯梢']].map(([k,n])=>`<button class="p1-tab ${ex.tab===k?'on':''}" onclick="__P1A.tab('${k}')">${n}</button>`).join('')}
      </div>

      ${ex.tab==='main'?`
        <div style="padding:8px 12px 0"><input class="p1-inp" placeholder="🔍 搜索笔记关键词 / 情侣同款 / 树洞..." value="${esc(ex.redKw||'')}" oninput="__P1A.redSearch(this.value)"></div>
        <div class="p1-masonry">
          ${shown.map(({p,idx})=>{
            const imgs=[...arr(p.images||p.imgs),...arr(ex.customImgs[idx])].filter(Boolean);
            const firstImg=imgs.at(0)||'';
            const hasHttp=/^https?:\/\/|^data:image/i.test(firstImg);
            const bg=hasHttp?`background-image:linear-gradient(to top,rgba(0,0,0,.55),rgba(0,0,0,.05)),url('${esc(firstImg)}')`:`background:${palettes.at(idx%palettes.length)}`;
            const tall=idx%3===0?168:(idx%2===0?142:154);
            const ttl=p.title||String(p.text||'').slice(0,24);
            return `<div class="p1-mcard" onclick="__P1A.openRed(${idx})">
              <div class="p1-mcover" style="height:${tall}px;${bg}">
                <span style="position:absolute;top:8px;right:8px;background:rgba(0,0,0,.42);font-size:10px;padding:2px 6px;border-radius:999px">🖼️ ${Math.max(imgs.length,2)}P</span>
                <div style="font-size:12px;font-weight:800;line-height:1.35;text-shadow:0 1px 4px rgba(0,0,0,.45)">${esc(ttl)}</div>
              </div>
              <div style="padding:9px">
                <div style="font-size:12.5px;font-weight:700;line-height:1.4;margin-bottom:7px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(p.text||ttl)}</div>
                <div class="p1-between" style="font-size:11px;color:var(--sub)">
                  <span class="p1-row" style="gap:5px">${renderAva(P,p.role==='char'?'char':(p.role==='user'?'user':'npc'),p.author||userName,p.ava,20)}<span style="max-width:74px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(p.author||userName)}</span></span>
                  <span onclick="event.stopPropagation();__P1A.likeRed(${idx})" style="color:#ff2442;font-weight:700">❤️ ${p.likes||188}</span>
                </div>
              </div>
            </div>`;
          }).join('')}
        </div>
      `:''}

      ${ex.tab==='momo'?`<div style="padding:4px 0">
        <div class="p1-card" style="border-color:#ff2442;background:var(--soft)">
          <div class="p1-between">
            <div class="p1-row">
              <span class="p1-ava" style="background:#ff8fab">🦖</span>
              <div><div style="font-weight:800;font-size:13.5px">momo（小粉恐龙默认头像）<span class="p1-badge" style="background:#ff2442">疑似${esc(charName)}掉马号</span></div><div style="font-size:11px;color:var(--sub)">常驻设备与 Wi-Fi 频段重合度 99.9% · 深夜高频活跃</div></div>
            </div>
            <button class="p1-btn" onclick="__P1A.catchMomo('主页掉马铁证')">📸抓包拷问</button>
          </div>
        </div>
        ${momoPosts.map((m,mi)=>`<div class="p1-card">
          <div style="font-weight:800;font-size:13.5px;color:#ff2442">${esc(m.title)}</div>
          <div style="font-size:11px;color:var(--sub);margin:4px 0">${esc(m.time||'深夜发布')}</div>
          <div style="font-size:12.5px;line-height:1.6">${esc(m.text)}</div>
          <div class="p1-cmt-box">💬 ${esc(m.ans||'网友热评：这还不去领证等什么呢！')}</div>
          <div style="margin-top:8px;text-align:right"><button class="p1-btn ghost" onclick="__P1A.catchMomo('${esc(m.title)}')">📤 截图甩给 ${esc(charName)} 对质</button></div>
        </div>`).join('')}
        <div class="p1-card">
          <div style="font-weight:800;font-size:13px;margin-bottom:6px">🔒 破译 momo 仅自己可见的私密收藏夹</div>
          ${momoFavs.map(f=>`<div style="padding:6px 0;border-top:1px dashed var(--line);font-size:12.5px">${esc(f)}</div>`).join('')}
        </div>
      </div>`:''}

      ${ex.tab==='dm'?`<div class="p1-card">
        <div class="p1-between" style="margin-bottom:8px"><b style="font-size:13.5px">💬 与 ${esc(charName)} 的小红书小纸条</b><button class="p1-pill" onclick="__P1A.sendRedDm('戳了戳你的脸颊并甩来一篇情侣笔记 ✨')">👉戳一戳TA</button></div>
        <div style="display:flex;flex-direction:column;gap:8px;max-height:290px;overflow-y:auto;padding:4px 0">
          ${dms.map(m=>`<div style="display:flex;justify-content:${m.from==='user'?'flex-end':'flex-start'}"><div style="max-width:78%;padding:8px 12px;border-radius:14px;font-size:12.5px;line-height:1.5;background:${m.from==='user'?'#ff2442':'var(--soft)'};color:${m.from==='user'?'#fff':'var(--txt)'}">${esc(m.t||m.text)}</div></div>`).join('')}
        </div>
        <div style="display:flex;gap:6px;margin-top:10px"><input id="p1-red-dm" class="p1-inp" placeholder="发小纸条逗逗 ${esc(charName)}..."><button class="p1-btn" onclick="__P1A.sendRedDm()">发送</button></div>
      </div>`:''}

      ${ex.redModalIdx>=0&&base[ex.redModalIdx]?renderRedModal(ctx,base[ex.redModalIdx],ex.redModalIdx,palettes):''}
      ${ex.showDress?renderDressDrawer(ctx,base):''}
    </div>`;
  }

  function renderRedModal(ctx,p,idx,palettes){
    const {P,ex,charName,userName}=ctx;
    const rawSlides=arr(p.slides||p.images||p.imgs);
    const slides=[...(rawSlides.length?rawSlides:[`${p.title||'封面主图'} · 第一张实拍视角`,`细节特写 · 藏在角落里的双人同款痕迹`]),...arr(ex.customImgs[idx])];
    const sIdx=(ex.redSlideIdx||0)%slides.length;
    const cur=slides.at(sIdx)||'';
    const isUrl=/^https?:\/\/|^data:image/i.test(cur);
    const pk=p.pk||{left:'原地锁死太好磕了',right:'酸成柠檬精',lv:82,rv:18};
    const tot=(+pk.lv||1)+(+pk.rv||1);
    const lPct=Math.round(((+pk.lv||1)/tot)*100);
    return `<div class="p1-drawer-mask" onclick="__P1A.closeRed()">
      <div class="p1-drawer" style="max-height:90vh" onclick="event.stopPropagation()">
        <div class="p1-between" style="margin-bottom:8px">
          <div class="p1-row">${renderAva(P,p.role==='char'?'char':(p.role==='user'?'user':'npc'),p.author||userName,p.ava,32)}<b>${esc(p.author||userName)}</b></div>
          <div class="p1-pills">
            <button class="p1-pill" onclick="__P1A.toggleImgBar(${idx})">🖼️塞真图</button>
            <button class="p1-pill" onclick="__P1A.closeRed()">✕ 关闭</button>
          </div>
        </div>
        ${renderInlineImgAdder(idx,ex)}
        <div onclick="__P1A.toggleRedTags()" style="position:relative;height:220px;border-radius:14px;overflow:hidden;margin:8px 0;display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;${isUrl?`background:url('${esc(cur)}') center/cover`:`background:${palettes.at((idx+sIdx)%palettes.length)}`}">
          ${!isUrl?`<div style="padding:18px;text-align:center;font-weight:700;font-size:14px">${esc(cur)}<div style="font-size:11px;opacity:.8;margin-top:6px">（单击画面显隐 @标签 · 左右按钮翻页）</div></div>`:''}
          ${!ex.redHideTags?arr(p.tags).map(tg=>`<span class="p1-tag-pin" style="left:${tg.x||24}%;top:${tg.y||35}%">🏷️ ${esc(tg.t||tg)}</span>`).join(''):''}
          <span style="position:absolute;bottom:8px;right:10px;background:rgba(0,0,0,.55);font-size:11px;padding:2px 8px;border-radius:999px">${sIdx+1} / ${slides.length}</span>
          <button class="p1-pill" style="position:absolute;left:8px;top:50%;transform:translateY(-50%);background:rgba(0,0,0,.45);color:#fff" onclick="event.stopPropagation();__P1A.stepRedSlide(${slides.length},-1)">‹</button>
          <button class="p1-pill" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);background:rgba(0,0,0,.45);color:#fff" onclick="event.stopPropagation();__P1A.stepRedSlide(${slides.length},1)">›</button>
        </div>
        <div style="font-weight:800;font-size:15px;margin-bottom:5px">${esc(p.title||String(p.text||'').slice(0,22))}</div>
        <div style="font-size:13px;line-height:1.65;white-space:pre-wrap">${esc(p.text||'')}</div>

        <div style="margin-top:10px;padding:10px;border-radius:12px;background:var(--soft)">
          <div class="p1-between" style="font-size:12px;font-weight:700;margin-bottom:6px"><span>⚔️ 红蓝吃瓜站队 PK</span><button class="p1-btn" style="padding:3px 9px;font-size:11px" onclick="__P1A.boostRed(${idx})">🔥投薯条加热 (${p._boost||0})</button></div>
          <div style="display:flex;height:26px;border-radius:999px;overflow:hidden;font-size:11px;font-weight:700;color:#fff;cursor:pointer">
            <div onclick="__P1A.pkRed(${idx},'l')" style="width:${lPct}%;min-width:24%;background:#ff2442;display:flex;align-items:center;padding-left:10px">${esc(pk.left)} ${lPct}%</div>
            <div onclick="__P1A.pkRed(${idx},'r')" style="flex:1;min-width:24%;background:#3b82f6;display:flex;align-items:center;justify-content:flex-end;padding-right:10px">${100-lPct}% ${esc(pk.right)}</div>
          </div>
        </div>

        <div class="p1-cmt-box">
          ${arr(p.comments).map(c=>`<div style="margin-bottom:5px"><b style="color:#ff2442">${esc(c.u||c.author||'薯友')}</b>：${esc(c.t||c.text||c)}</div>`).join('')}
          <div style="display:flex;gap:6px;margin-top:8px"><input id="p1-red-cmt" class="p1-inp" placeholder="发条笔记热评..."><button class="p1-btn" onclick="__P1A.sendRedCmt(${idx})">发送</button></div>
        </div>
      </div>
    </div>`;
  }

  /* ==================== 03 新浪微博 Weibo Pro ==================== */
  function renderApp03(ctx){
    const {P,D,ex,charName,userName}=ctx;
    const posts=normalizePosts(D,charName,userName,3);
    const trends=arr(D.hotSearch||D.trends).length?arr(D.hotSearch||D.trends):[
      {tag:`#${charName}深夜动态秒回之谜#`,heat:'482.6万',b:'爆'},
      {tag:`#${charName}护短名场面#`,heat:'351.2万',b:'沸'},
      {tag:'#细节控藏不住的偏爱#',heat:'289.0万',b:'热'},
      {tag:'#高甜日常投喂实录#',heat:'214.5万',b:'新'},
      {tag:`#偶遇疑似${charName}亲自接人下班#`,heat:'198.3万',b:'沸'},
      {tag:'#今日份心动碎片#',heat:'165.8万',b:'蜜'},
      {tag:'#圈内公认双标天花板#',heat:'142.1万',b:'热'},
      {tag:'#同款情侣信物扒皮帖#',heat:'119.4万',b:'新'},
      {tag:'#神仙眷侣氛围感拉满#',heat:'96.7万',b:'热'},
      {tag:'#深夜破防吃狗粮现场#',heat:'82.3万',b:'新'}
    ];
    const badgeColor={爆:'#ae1419',沸:'#f86400',新:'#ff3852',热:'#ff9406',蜜:'#ec4899',已撤:'#64748b'};
    const papa=D.paparazzi||{
      price:'800万封口买断费',
      desc:`独家偷拍底片：深夜车窗半降，${charName} 倾身替副驾上的 ${userName} 拢好外套并扣上安全带，指腹顺势蹭过唇角，眼神温柔拉丝。`,
      note:'狗仔放话：明早九点准时发预告，三选一决定舆论走向！'
    };
    const slips=arr(D.slipLikes).length?arr(D.slipLikes):[
      {t:'03:17',act:`${charName} 凌晨手滑点赞了《和 ${charName} 绝配的十个瞬间》CP混剪博（3秒后取消，已被系统抓包归档）`},
      {t:'01:55',act:`${charName} 连续访问了 ${userName} 的微博主页 8 次，顺手点进相册原图保存`},
      {t:'昨日 22:40',act:`${charName} 用认证金V大号在你的超话偷偷签了个到`}
    ];
    const shownPosts=ex.wbTopic?posts.filter(p=>String(p.topic||p.text||'').includes(ex.wbTopic.replace(/#/g,''))).concat(posts.slice(0,3)).slice(0,5):posts;

    return `<div class="p1-root" data-skin="${esc(ex.skin)}">
      <div class="p1-topbar">
        <div class="p1-row">
          <span style="background:#ff8200;color:#fff;font-weight:900;font-size:12px;padding:4px 9px;border-radius:8px">新浪微博 Weibo</span>
          ${[['weibo','☀️橙白'],['gold','👑金V'],['aurora','🌙暗夜']].map(([k,n])=>`<button class="p1-pill ${ex.skin===k?'on':''}" onclick="__P1A.skin('${k}')">${n}</button>`).join('')}
        </div>
        <button class="p1-pill" onclick="__P1A.toggle('showDress')">🖼️装扮真图</button>
      </div>

      <div class="p1-tabs">
        ${[['main','🔥 热搜Top10'],['feed','🏠 广场瀑布流'],['papa','📩 狗仔底片谈判'],['vip','👤 金V&手滑抓包']].map(([k,n])=>`<button class="p1-tab ${ex.tab===k?'on':''}" onclick="__P1A.tab('${k}')">${n}</button>`).join('')}
      </div>

      ${ex.tab==='main'?`<div class="p1-card">
        <div class="p1-between" style="margin-bottom:8px"><b style="font-size:14px">🔥 微博实时热搜榜（点击词条穿透吃瓜）</b><span style="font-size:11px;color:var(--sub)">每分钟实时刷新</span></div>
        ${trends.map((tr,ti)=>{
          const tg=tr.tag||tr.title||tr;
          const bd=tr.b||tr.badge||'热';
          return `<div onclick="__P1A.openWbTopic('${esc(tg)}')" class="p1-between" style="padding:8px 4px;border-top:1px solid var(--line);cursor:pointer">
            <div class="p1-row" style="min-width:0">
              <b style="width:20px;color:${ti<3?'#ff3852':'var(--sub)'};font-size:13px">${ti+1}</b>
              <span style="font-size:13px;font-weight:${ti<3?800:600};overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(tg)}</span>
              <span class="p1-badge" style="background:${badgeColor[bd]||'#ff8200'}">${esc(bd)}</span>
            </div>
            <span style="font-size:11px;color:var(--sub);flex-shrink:0">${esc(tr.heat||'180万')}</span>
          </div>`;
        }).join('')}
      </div>`:''}

      ${ex.tab==='feed'?`
        ${ex.wbTopic?`<div class="p1-card" style="border-color:#ff8200;background:var(--soft)">
          <div class="p1-between">
            <div><b style="font-size:14px;color:#ff8200">${esc(ex.wbTopic)}</b><div style="font-size:11px;color:var(--sub)">阅读 1.8亿 · 讨论 34.2万 · 原创热帖实时汇总</div></div>
            <button class="p1-pill" onclick="__P1A.clearWbTopic()">✕ 全站</button>
          </div>
          <div class="p1-pills" style="margin-top:8px">
            <button class="p1-btn" style="font-size:11px" onclick="__P1A.opTrend('${esc(ex.wbTopic)}','buy')">💸 砸钱买爆第一</button>
            <button class="p1-btn ghost" style="font-size:11px" onclick="__P1A.opTrend('${esc(ex.wbTopic)}','pull')">🛡️ 公关紧急撤热搜</button>
          </div>
        </div>`:''}
        <div class="p1-card">
          <div style="display:flex;gap:6px"><input id="p1-wb-pub" class="p1-inp" placeholder="发条新微博（带词条或艾特 ${esc(charName)} 秒互动）..."><button class="p1-btn" onclick="__P1A.pubWb()">发布</button></div>
        </div>
        ${shownPosts.map((p,idx)=>{
          const who=p.role==='char'||p.author===charName?'char':(p.role==='user'||p.author===userName?'user':'npc');
          return `<div class="p1-card">
            <div class="p1-between">
              <div class="p1-row">
                ${renderAva(P,who,p.author||charName,p.ava,38)}
                <div>
                  <div style="font-weight:800;font-size:13.5px">${esc(p.author||charName)} <span class="p1-badge" style="background:#f59e0b">👑金V</span></div>
                  <div style="font-size:11px;color:var(--sub)">${esc(p.time||'刚刚')} · 来自 全息旗舰客户端</div>
                </div>
              </div>
              <button class="p1-pill" onclick="__P1A.toggleImgBar(${idx})">🖼️塞真图</button>
            </div>
            <div style="font-size:13.5px;line-height:1.65;margin-top:8px"><span style="color:#ff8200;font-weight:700;cursor:pointer" onclick="__P1A.openWbTopic('${esc(p.topic||ex.wbTopic||'#实时热议#')}')">${esc(p.topic||ex.wbTopic||'')}</span> ${esc(p.text||'')}</div>
            ${renderInlineImgAdder(idx,ex)}
            ${renderPostImages(p,idx,ex)}
            <div class="p1-between" style="margin-top:10px;padding-top:8px;border-top:1px solid var(--line);font-size:12px;color:var(--sub)">
              <span style="cursor:pointer" onclick="__P1A.wbAct(${idx},'转发')">🔁 转发 ${p.reposts||96}</span>
              <span style="cursor:pointer" onclick="__P1A.toggleCmt(${idx})">💬 楼中楼 ${arr(p.comments).length}</span>
              <span style="cursor:pointer;color:#ff8200;font-weight:700" onclick="__P1A.wbLike(${idx})">👍 ${p.likes||520}</span>
            </div>
            <div class="p1-cmt-box">
              ${arr(p.comments).map(c=>`<div style="margin-bottom:4px"><b style="color:#ff8200">${esc(c.u||c.author||'网友')}</b>${c.replyTo?` 回复 <b>@${esc(c.replyTo)}</b>`:''}：${esc(c.t||c.text||c)}</div>`).join('')}
              <div style="display:flex;gap:6px;margin-top:6px"><input id="p1-cmt-${idx}" class="p1-inp" placeholder="回复楼中楼..."><button class="p1-btn" onclick="__P1A.sendCmt(${idx})">评论</button></div>
            </div>
          </div>`;
        }).join('')}
      `:''}

      ${ex.tab==='papa'?`<div class="p1-card" style="border-color:#ef4444">
        <div class="p1-between"><b style="font-size:14px;color:#ef4444">📩 狗仔天价底片加密谈判室</b><span class="p1-badge" style="background:#ef4444">${esc(papa.price)}</span></div>
        <div style="margin:10px 0;padding:12px;border-radius:12px;background:var(--soft);font-size:13px;line-height:1.65">
          <div>📸 <b>绝密高清底片预览（刮开查看细节）：</b></div>
          <div style="margin-top:6px"><span class="sp-mask" onclick="this.classList.toggle('on');__P1A.onMask(this,'狗仔底片')">${esc(papa.desc)}</span></div>
          <div style="font-size:11.5px;color:var(--sub);margin-top:8px">⚠️ ${esc(papa.note)}</div>
        </div>
        <div style="display:grid;gap:8px">
          <button class="p1-btn" onclick="__P1A.papaDeal('💰 砸钱买断全部原片并签永久保密协议')">💰 砸钱买断底片永久销毁</button>
          <button class="p1-btn danger" onclick="__P1A.papaDeal('💥 硬刚到底！直接甩双人高清原图抢先官宣')">💥 硬刚到底！直接甩合照抢先官宣</button>
          <button class="p1-btn ghost" onclick="__P1A.papaDeal('📲 反手转交伴侣顶级公关法务团队全网反杀')">📲 反手转交 ${esc(charName)} 公关法务反杀</button>
        </div>
        ${ex.papaDone?`<div style="margin-top:10px;padding:9px;border-radius:10px;background:rgba(16,185,129,.14);color:#10b981;font-size:12.5px;font-weight:700">✅ 决策已执行并写入回执：${esc(ex.papaDone)}</div>`:''}
      </div>`:''}

      ${ex.tab==='vip'?`
        <div class="p1-card">
          <div class="p1-between">
            <div><b style="font-size:14px">💎 双人超话金V主页 · 每日签到</b><div style="font-size:11.5px;color:var(--sub)">当前超话等级 Lv.12 铁杆钻粉 · 已连续守护 ${ex.signDays||99} 天</div></div>
            <button class="p1-btn" onclick="__P1A.wbSign()">${ex.signedToday?'✓ 今日已签':'✨ 立即签到'}</button>
          </div>
        </div>
        <div class="p1-card">
          <div class="p1-between" style="margin-bottom:6px"><b style="font-size:13.5px">👀 抓包 ${esc(charName)} 凌晨手滑点赞与偷看归档</b><button class="p1-btn ghost" style="font-size:11px;padding:3px 9px" onclick="__P1A.catchSlip()">📤截图拷问TA</button></div>
          ${slips.map(s=>`<div style="padding:7px 0;border-top:1px dashed var(--line);font-size:12.5px"><b style="color:#ff8200">${esc(s.t)}</b> · ${esc(s.act)}</div>`).join('')}
        </div>
      `:''}

      ${ex.showDress?renderDressDrawer(ctx,posts):''}
    </div>`;
  }

  /* ==================== 04 X Global Pro ==================== */
  function renderApp04(ctx){
    const {P,D,ex,charName,userName}=ctx;
    const tweets=normalizePosts(D,charName,userName,4);
    const alerts=arr(D.altAlerts).length?arr(D.altAlerts):[
      `🚨 高危预警：${charName} 的认证主号在 12 分钟前点进了你的追星/秘密小号主页！`,
      `🔍 算法重合提示：“你可能认识的人”第一位已锁定 ${charName}（共同私密联系频段）`,
      `👀 抓包记录：你在小号发的深夜碎碎念，浏览量里多了一个长期固定海外/本地VIP节点`
    ];

    return `<div class="p1-root" data-skin="${esc(ex.skin)}">
      <div class="p1-topbar">
        <div class="p1-row">
          <span style="font-weight:900;font-size:16px;padding:2px 8px;border-radius:8px;background:var(--txt);color:var(--bg)">𝕏</span>
          ${[['xday','☀️极昼白'],['xnight','🌑黑曜石']].map(([k,n])=>`<button class="p1-pill ${ex.skin===k?'on':''}" onclick="__P1A.skin('${k}')">${n}</button>`).join('')}
        </div>
        <div class="p1-pills">
          <button class="p1-pill" style="color:#ef4444;border-color:rgba(239,68,68,.35)" onclick="__P1A.xOops()">😱忘切大号发虎狼彩虹屁</button>
          <button class="p1-pill" onclick="__P1A.toggle('showDress')">🖼️装扮</button>
        </div>
      </div>

      <div class="p1-tabs">
        ${[['main','For You'],['follow','Following'],['space','🎙️ LIVE Space'],['alt','👤 小号掉马雷达']].map(([k,n])=>`<button class="p1-tab ${ex.tab===k?'on':''}" onclick="__P1A.tab('${k}')">${n}</button>`).join('')}
      </div>

      ${(ex.tab==='main'||ex.tab==='follow')?`
        <div class="p1-card">
          <div style="display:flex;gap:6px"><input id="p1-x-pub" class="p1-inp" placeholder="What is happening?! 发推文..."><button class="p1-btn" onclick="__P1A.pubX()">Post</button></div>
        </div>
        ${tweets.filter(t=>ex.tab==='main'||t.role==='char'||t.author===charName).map((t,idx)=>{
          const who=t.role==='char'||t.author===charName?'char':(t.role==='user'||t.author===userName?'user':'npc');
          const fTxt=t.foreignText||t.rawText||'';
          const qt=t.quote||t.quoteTweet;
          return `<div class="p1-card">
            <div class="p1-between">
              <div class="p1-row">
                ${renderAva(P,who,t.author||charName,t.ava,38)}
                <div>
                  <div style="font-weight:800;font-size:13.5px">${esc(t.author||charName)} <span style="color:#1d9bf0">✔</span> <span style="font-weight:400;font-size:11.5px;color:var(--sub)">${esc(t.handle||'@verified')} · ${esc(t.time||'4m')}</span></div>
                </div>
              </div>
              <button class="p1-pill" onclick="__P1A.toggleImgBar(${idx})">🖼️塞真图</button>
            </div>

            ${fTxt?`
              <div style="font-size:13.5px;line-height:1.55;margin-top:8px">${esc(fTxt)}</div>
              <div style="margin-top:6px"><button class="p1-pill" onclick="__P1A.toggleTrans(${idx})">🌐 Grok ${ex.transOpen[idx]?'收起机翻':'切换双语机翻视图'}</button></div>
              ${ex.transOpen[idx]?`<div style="margin-top:6px;padding:8px 10px;border-left:3px solid #1d9bf0;background:var(--soft);border-radius:0 8px 8px 0;font-size:12.5px;line-height:1.55"><div><b>译文：</b>${esc(t.text||'')}</div>${t.transNote?`<div style="font-size:11px;color:var(--acc);margin-top:4px">🤖 ${esc(t.transNote)}</div>`:''}</div>`:''}
            `:`<div style="font-size:13.5px;line-height:1.6;margin-top:8px;white-space:pre-wrap">${esc(t.text||'')}</div>`}

            ${qt?`<div style="margin-top:8px;padding:9px;border:1px solid var(--line);border-radius:12px;background:var(--soft);font-size:12px"><b style="color:#1d9bf0">${esc(qt.author||charName)} ✔</b>：${esc(qt.text||qt)}</div>`:''}

            ${renderInlineImgAdder(idx,ex)}
            ${renderPostImages(t,idx,ex)}

            <div class="p1-between" style="margin-top:10px;font-size:12px;color:var(--sub)">
              <span style="cursor:pointer" onclick="__P1A.toggleCmt(${idx})">💬 ${arr(t.comments||t.replies).length}</span>
              <span style="cursor:pointer" onclick="__P1A.wbAct(${idx},'Retweet')">🔁 ${t.reposts||128}</span>
              <span style="cursor:pointer;color:#f43f5e;font-weight:700" onclick="__P1A.wbLike(${idx})">❤️ ${t.likes||840}</span>
              <span style="cursor:pointer" onclick="__P1A.wbAct(${idx},'Bookmark')">🔖 收藏</span>
            </div>
            <div class="p1-cmt-box">
              ${arr(t.comments||t.replies).map(c=>`<div style="margin-bottom:4px"><b style="color:#1d9bf0">${esc(c.u||c.author||'Reply')}</b>：${esc(c.t||c.text||c)}</div>`).join('')}
              ${ex.openComments[idx]?`<div style="display:flex;gap:6px;margin-top:6px"><input id="p1-cmt-${idx}" class="p1-inp" placeholder="Post your reply..."><button class="p1-btn" onclick="__P1A.sendCmt(${idx})">Reply</button></div>`:''}
            </div>
          </div>`;
        }).join('')}
      `:''}

      ${ex.tab==='space'?`<div class="p1-card" style="background:linear-gradient(145deg,#1e1b4b,#311042);color:#fff;border:none">
        <div class="p1-between"><span class="p1-badge" style="background:#ec4899;padding:3px 9px;font-size:11px">🎙️ LIVE SPACE · 深夜静音连麦房</span><span style="font-size:11px;opacity:.8">${ex.spaceLive?'🔊 贴耳呼吸同频中':'⏸ 待接入音频流'}</span></div>
        <div style="text-align:center;margin:18px 0">
          <div style="font-weight:800;font-size:15px;margin-bottom:14px">${esc(D.spaceTitle||`${charName} 的深夜私人伴听频道（仅邀请可见）`)}</div>
          <div style="display:flex;justify-content:center;gap:28px;align-items:center">
            <div><div class="p1-space-ring ${ex.spaceLive?'on':''}">${renderAva(P,'char',charName,'',56)}</div><div style="font-size:12px;margin-top:6px;font-weight:700">${esc(charName)} (Host)</div></div>
            <div><div class="p1-space-ring ${ex.spaceLive?'on':''}">${renderAva(P,'user',userName,'',56)}</div><div style="font-size:12px;margin-top:6px;font-weight:700">${esc(userName)} (VIP)</div></div>
          </div>
        </div>
        <div class="p1-pills" style="justify-content:center;margin-bottom:12px">
          ${['💜','🔥','🎧','🫣'].map(em=>`<button class="p1-pill" style="background:rgba(255,255,255,.15);color:#fff;border:none" onclick="__P1A.spaceEmoji('${em}')">${em} 互动</button>`).join('')}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <button class="p1-btn" style="background:#8b5cf6" onclick="__P1A.toggleSpaceAudio()">${ex.spaceLive?'⏹ 断开贴耳呼吸声':'🎧 接入深夜贴耳呼吸声'}</button>
          <button class="p1-btn" style="background:#ec4899" onclick="__P1A.spaceMic()">✋ 举手开麦轻唤TA</button>
        </div>
      </div>`:''}

      ${ex.tab==='alt'?`<div class="p1-card">
        <div class="p1-between">
          <div><b style="font-size:14px">🕵️ ${esc(userName)} 的秘密追星/树洞小号中心</b><div style="font-size:11.5px;color:var(--sub)">当前状态：${ex.xLocked?'🔒 已锁推 Protected（仅批准可见）':'🌐 公开裸奔中（极易被本尊顺藤摸瓜！）'}</div></div>
          <button class="p1-btn ${ex.xLocked?'ghost':''}" onclick="__P1A.toggleXLock()">${ex.xLocked?'🔓 解除锁推':'🔒 一键紧急锁推'}</button>
        </div>
        <div style="margin-top:10px">
          ${alerts.map(a=>`<div style="padding:7px 0;border-top:1px dashed var(--line);font-size:12.5px">${esc(a)}</div>`).join('')}
        </div>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
          <button class="p1-btn danger" onclick="__P1A.xOops()">😱 模拟忘切大号发彩虹屁被抓包</button>
          <button class="p1-btn ghost" onclick="__P1A.altConfess()">🏳️ 放弃挣扎直接艾特 ${esc(charName)} 摊牌</button>
        </div>
      </div>`:''}

      ${ex.showDress?renderDressDrawer(ctx,tweets):''}
    </div>`;
  }

  /* ==================== 通用装扮与真图直链永久同步抽屉 ==================== */
  function renderDressDrawer(ctx,posts){
    const {P,D,ex,appId,charName,userName}=ctx;
    const appNames={1:'01朋友圈',2:'02小红书',3:'03微博',4:'04推特X'};
    return `<div class="p1-drawer-mask" onclick="__P1A.toggle('showDress')">
      <div class="p1-drawer" onclick="event.stopPropagation()">
        <div class="p1-between" style="margin-bottom:10px">
          <b style="font-size:14.5px">🖼️ ${appNames[appId]||'终端'} · 装扮与真图直链永久同步舱</b>
          <button class="p1-pill" onclick="__P1A.toggle('showDress')">✕ 关闭</button>
        </div>
        <div style="display:grid;gap:8px;font-size:12px">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            <div><label>TA的显示昵称/备注</label><input id="p1-dr-cn" class="p1-inp" value="${esc(charName)}"></div>
            <div><label>我的显示昵称</label><input id="p1-dr-un" class="p1-inp" value="${esc(userName)}"></div>
          </div>
          <div><label>TA的头像真图直链 (https://...)</label><input id="p1-dr-ca" class="p1-inp" placeholder="粘贴头像直链" value="${esc(P.state.charAva||D.charAva||'')}"></div>
          <div><label>我的头像真图直链 (https://...)</label><input id="p1-dr-ua" class="p1-inp" placeholder="粘贴头像直链" value="${esc(P.state.userAva||D.userAva||'')}"></div>
          <div><label>顶栏封面/背景真图直链 (https://...)</label><input id="p1-dr-cv" class="p1-inp" placeholder="粘贴背景封面图直链" value="${esc(ex.coverUrl||D.coverImg||'')}"></div>
          <div style="padding:9px;border-radius:10px;background:var(--soft)">
            <div style="font-weight:700;margin-bottom:5px">📌 往指定帖子/笔记塞入九宫格或轮播真图</div>
            <select id="p1-dr-pidx" class="p1-inp" style="margin-bottom:6px">
              ${posts.map((p,i)=>`<option value="${i}">第 ${i+1} 条：${esc(String(p.title||p.text||'动态').slice(0,22))}</option>`).join('')}
            </select>
            <input id="p1-dr-pimg" class="p1-inp" placeholder="粘贴1~9张图片直链（多张用逗号或空格分隔）">
          </div>
          <button class="p1-btn" style="padding:10px;font-size:13px" onclick="__P1A.saveDress()">💾 保存装扮并生成跨轮永久同步回执</button>
        </div>
      </div>
    </div>`;
  }

  /* ==================== 核心挂载与全局交互动作集 ==================== */
  function draw(){
    injectCSS();
    const ctx=getCtx();
    const {P,appId}=ctx;
    const stage=(typeof P.stage==='function'&&P.stage())||document.getElementById('prism-stage');
    if(!stage)return;
    let html='';
    if(appId===1)html=renderApp01(ctx);
    else if(appId===2)html=renderApp02(ctx);
    else if(appId===3)html=renderApp03(ctx);
    else if(appId===4)html=renderApp04(ctx);
    if(html)stage.innerHTML=html;
  }

  function logAct(msg,silent){
    const {P}=getCtx();
    if(typeof P.log==='function')P.log(msg,!!silent);
    if(!silent&&typeof P.toast==='function')P.toast(msg);
  }

  window.__P1A={
    skin(k){const {ex}=getCtx();ex.skin=k;draw();},
    tab(k){const {ex,P}=getCtx();ex.tab=k;if(k!=='space'&&ex.spaceLive&&typeof P.stopAudio==='function'){P.stopAudio();ex.spaceLive=false;}draw();},
    toggle(field){const {ex}=getCtx();ex[field]=!ex[field];draw();},
    filter01(k){const {ex}=getCtx();ex.subFilter=k;draw();},
    patAvatars(){
      const {P,charName,userName}=getCtx();
      if(P.burst)P.burst('💓','rise',18);
      if(P.vibrate)P.vibrate(45);
      if(P.playTrack)P.playTrack('heartbeat');
      logAct(`【朋友圈拍一拍】${userName} 拍了拍与 ${charName} 的双人叠加头像，触发满屏心跳共振`);
    },
    pokeStatus(){
      const {ex,charName}=getCtx();
      const list=[`💭 状态：正在想某人`,`🎧 状态：耳机分你一半`,`🔥 状态：勿扰，陪我家小朋友中`];
      const cur=list.indexOf(ex.statusBubble);
      ex.statusBubble=list.at((cur+1)%list.length);
      logAct(`戳了戳 ${charName} 的朋友圈状态气泡切换为「${ex.statusBubble}」`);
      draw();
    },
    cycleSig(){
      const {ex,charName}=getCtx();
      const s=prompt('修改朋友圈封面私密签名：',ex.sig||`与 ${charName} 同频共振中`);
      if(s!==null&&s.trim()){ex.sig=s.trim();logAct(`将朋友圈封面签名更新为：「${ex.sig}」`);draw();}
    },
    catchVisitor(){
      const {charName}=getCtx();
      logAct(`【访客雷达抓包】一键截图 ${charName} 深夜潜伏放大查看照片的足迹发过去逗TA`);
    },
    fillDraft(q){const el=document.getElementById('p1-pub-txt');if(el)el.value=q;},
    publish01(){
      const {P,D,ex,charName,userName}=getCtx();
      const txtEl=document.getElementById('p1-pub-txt');
      const imgEl=document.getElementById('p1-pub-img');
      const txt=(txtEl&&txtEl.value.trim())||'分享此刻心情 ✨';
      const imgs=imgEl&&imgEl.value.trim()?imgEl.value.trim().split(/[\s,，]+/).filter(Boolean):[];
      const usePol=!!(document.getElementById('p1-chk-pol')&&document.getElementById('p1-chk-pol').checked);
      const useVin=!!(document.getElementById('p1-chk-vin')&&document.getElementById('p1-chk-vin').checked);
      const useSec=!!(document.getElementById('p1-chk-sec')&&document.getElementById('p1-chk-sec').checked);
      const onlyTa=!!(document.getElementById('p1-chk-only')&&document.getElementById('p1-chk-only').checked);
      const posts=normalizePosts(D,charName,userName,1);
      posts.unshift({
        id:uid(),role:'user',author:userName,time:'刚刚',loc:D.userCity||'实时动态',onlyTa,
        text:txt,images:imgs,
        polaroid:usePol?{caption:'刚刚定格的实时画面',backNote:`${charName} 抢先在相纸背面留字：这张归我私藏了。`}:null,
        vinyl:useVin?{title:'Shared Heartbeat Track',artist:`${userName} & ${charName}`}:null,
        secret:useSec?`其实发这条就是为了钓 ${charName} 出来秒回。`:'',
        likes:1,comments:[{u:charName,t:onlyTa?`只给我一个人看？乖，现在过来找你。`:`第一。刚刷出来就看到了，手冷不冷？`}]
      });
      ex.showComposer=false;
      if(P.burst)P.burst('✨','rise',14);
      logAct(`【发布新朋友圈】内容：「${txt}」${onlyTa?'（仅TA可见）':''}，触发 ${charName} 秒赞秒评`);
      draw();
    },
    jealous01(){
      const {P,D,charName,userName}=getCtx();
      const posts=normalizePosts(D,charName,userName,1);
      const top=posts.at(0);
      if(!top)return;
      top.comments=arr(top.comments);
      const rival=D.rivalName||'不长眼的追求者学长';
      top.comments.push({u:rival,t:`${userName} 今晚有空出来喝一杯吗？我在老地方等你 😉`});
      top.comments.push({u:charName,replyTo:rival,t:`没空，人在我怀里，以后少发这种做梦的评论。`});
      if(P.burst)P.burst('🍋','rise',18);
      if(P.vibrate)P.vibrate(50);
      logAct(`【朋友圈吃醋修罗场】${rival} 在评论区献殷勤，${charName} 当场下场冷脸护短宣示主权！`);
      draw();
    },
    onMask(el,who){
      if(el&&el.classList.contains('on')){
        logAct(`刮开了 ${who||'隐藏'} 的黑条真心话：「${el.textContent}」`,true);
        const {P}=getCtx();if(P.toast)P.toast('🔓 已丝滑刮开隐藏内幕');
      }
    },
    flipPol(idx){
      const {P,ex,charName}=getCtx();
      ex.flipped[idx]=!ex.flipped[idx];
      if(P.playTrack)P.playTrack('synth');
      if(ex.flipped[idx])logAct(`将第 ${idx+1} 条拍立得 180° 翻面，偷看 ${charName} 背面手写字`);
      draw();
    },
    toggleVinyl(idx,title){
      const {P,ex}=getCtx();
      const key='v'+idx;
      if(ex.playingId===key){
        ex.playingId='';
        if(P.stopAudio)P.stopAudio();
      }else{
        ex.playingId=key;
        if(P.playTrack)P.playTrack('vinyl');
        logAct(`播放黑胶声波卡《${title}》`);
      }
      draw();
    },
    vote01(idx,oi){
      const {D,charName,userName}=getCtx();
      const p=normalizePosts(D,charName,userName,1).at(idx);
      if(!p||!p.poll)return;
      const opt=arr(p.poll.opts).at(oi);
      if(opt){opt.v=(+opt.v||1)+1;logAct(`参与朋友圈微投票，投给了「${opt.t||opt.label}」`);draw();}
    },
    react01(idx,k,em){
      const {P,D,charName,userName}=getCtx();
      const p=normalizePosts(D,charName,userName,1).at(idx);
      if(!p)return;
      p._stks=p._stks||{heart:p.likes||26,fire:8,lemon:3,paw:12};
      p._stks[k]=(+p._stks[k]||0)+1;
      if(P.burst)P.burst(em,'rise',10);
      logAct(`给 ${p.author||charName} 的动态贴上了 ${em} 情绪回应`);
      draw();
    },
    crackRetract(idx){
      const {P,ex,charName}=getCtx();
      ex.retractedOpen[idx]=true;
      if(P.vibrate)P.vibrate(35);
      if(P.playTrack)P.playTrack('crack');
      logAct(`强行破译了 ${charName} 刚撤回的私密评论！`);
      draw();
    },
    toggleCmt(idx){const {ex}=getCtx();ex.openComments[idx]=!ex.openComments[idx];draw();},
    sendCmt(idx){
      const {D,appId,charName,userName}=getCtx();
      const el=document.getElementById('p1-cmt-'+idx);
      const val=el&&el.value.trim();
      if(!val)return;
      const p=normalizePosts(D,charName,userName,appId).at(idx);
      if(!p)return;
      p.comments=arr(p.comments||p.replies);
      p.comments.push({u:userName,t:val});
      p.comments.push({u:charName,replyTo:userName,t:`收到，你说的每句话我都置顶记着。`});
      logAct(`在「${p.author||charName}」帖子下评论：「${val}」，触发 ${charName} 秒回`);
      draw();
    },
    toggleImgBar(idx){const {ex}=getCtx();ex.postImgOpen[idx]=!ex.postImgOpen[idx];draw();},
    pushPostImg(idx){
      const {ex}=getCtx();
      const el=document.getElementById('p1-inimg-'+idx);
      const val=el&&el.value.trim();
      if(!val)return;
      const urls=val.split(/[\s,，]+/).filter(Boolean);
      ex.customImgs[idx]=[...arr(ex.customImgs[idx]),...urls];
      ex.postImgOpen[idx]=false;
      logAct(`【单帖塞真图同步】已往第 ${idx+1} 条帖子塞入真图直链：${urls.join(' , ')}`,true);
      const {P}=getCtx();if(P.toast)P.toast('🖼️ 真图已渲染并记入底部回执！');
      draw();
    },
    previewImg(u){
      const {P}=getCtx();
      if(P.toast)P.toast('🖼️ 高清原图检视：'+String(u).slice(0,36));
    },
    /* RED 02 */
    redSearch(v){const {ex}=getCtx();ex.redKw=v;draw();},
    openRed(idx){const {ex}=getCtx();ex.redModalIdx=idx;ex.redSlideIdx=0;draw();},
    closeRed(){const {ex}=getCtx();ex.redModalIdx=-1;draw();},
    stepRedSlide(len,dir){const {ex}=getCtx();ex.redSlideIdx=((ex.redSlideIdx||0)+dir+len)%len;draw();},
    toggleRedTags(){const {ex}=getCtx();ex.redHideTags=!ex.redHideTags;draw();},
    likeRed(idx){
      const {P,D,charName,userName}=getCtx();
      const p=normalizePosts(D,charName,userName,2).at(idx);
      if(p){p.likes=(+p.likes||188)+1;if(P.burst)P.burst('❤️','rise',10);logAct(`点赞了小红书笔记《${p.title||String(p.text).slice(0,15)}》`);draw();}
    },
    pkRed(idx,side){
      const {D,charName,userName}=getCtx();
      const p=normalizePosts(D,charName,userName,2).at(idx);
      if(!p)return;
      p.pk=p.pk||{left:'锁死',right:'吃柠檬',lv:80,rv:20};
      if(side==='l')p.pk.lv=(+p.pk.lv||1)+5;else p.pk.rv=(+p.pk.rv||1)+5;
      logAct(`在小红书笔记红蓝PK中站队了「${side==='l'?p.pk.left:p.pk.right}」`);
      draw();
    },
    boostRed(idx){
      const {P,D,charName,userName}=getCtx();
      const p=normalizePosts(D,charName,userName,2).at(idx);
      if(!p)return;
      p._boost=(+p._boost||0)+999;
      p.likes=(+p.likes||200)+99;
      if(P.burst)P.burst('🔥','rise',16);
      logAct(`给小红书笔记投薯条加热 +999 曝光度，冲上同城首页！`);
      draw();
    },
    sendRedCmt(idx){
      const {D,charName,userName}=getCtx();
      const el=document.getElementById('p1-red-cmt');
      const val=el&&el.value.trim();
      if(!val)return;
      const p=normalizePosts(D,charName,userName,2).at(idx);
      if(!p)return;
      p.comments=arr(p.comments);
      p.comments.push({u:userName,t:val});
      p.comments.push({u:'momo（疑似'+charName+'）',t:`说得对，我家这位确实得宠着。`});
      logAct(`在小红书笔记下发评：「${val}」，引发疑似 ${charName} 的 momo 小号秒回护短`);
      draw();
    },
    catchMomo(title){
      const {P,charName}=getCtx();
      if(P.vibrate)P.vibrate(40);
      logAct(`【抓包momo小号】将 ${charName} 匿名披马甲发的《${title}》截图直接甩过去当面算账！`);
    },
    sendRedDm(preset){
      const {D,charName}=getCtx();
      const el=document.getElementById('p1-red-dm');
      const val=preset||(el&&el.value.trim());
      if(!val)return;
      D.dms=arr(D.dms||D.notesDm);
      if(!D.dms.length)D.dms.push({from:'char',t:`刚刷到你在线，想吃什么我顺路买回来？`});
      D.dms.push({from:'user',t:val});
      D.dms.push({from:'char',t:`小纸条秒回：盯着手机就等你的消息呢，乖。`});
      logAct(`通过小红书小纸条发给 ${charName}：「${val}」`);
      draw();
    },
    /* Weibo 03 */
    openWbTopic(tg){const {ex}=getCtx();ex.wbTopic=tg;ex.tab='feed';logAct(`点击穿透进入微博热搜词条 ${tg} 实时广场`);draw();},
    clearWbTopic(){const {ex}=getCtx();ex.wbTopic='';draw();},
    opTrend(tg,mode){
      const {P,D}=getCtx();
      const list=arr(D.hotSearch||D.trends);
      const hit=list.find(x=>(x.tag||x.title)===tg);
      if(mode==='buy'){
        if(hit){hit.b='爆';hit.heat='999.9万';}
        if(P.burst)P.burst('🔥','rise',18);
        logAct(`【微博钞能力】豪掷千金将词条 ${tg} 直接买爆登顶热搜榜一！`);
      }else{
        if(hit){hit.b='已撤';hit.heat='公关封锁中';}
        logAct(`【紧急公关】动用公关团队将热搜词条 ${tg} 全网降温撤榜！`);
      }
      draw();
    },
    pubWb(){
      const {D,ex,charName,userName}=getCtx();
      const el=document.getElementById('p1-wb-pub');
      const val=el&&el.value.trim();
      if(!val)return;
      const posts=normalizePosts(D,charName,userName,3);
      posts.unshift({id:uid(),role:'user',author:userName,time:'刚刚',topic:ex.wbTopic||'#日常营业#',text:val,likes:99,reposts:12,comments:[{u:charName,t:'铁粉第一排报到，顺便把人领走。'}]});
      logAct(`发布新微博：「${val}」，${charName} 金V大号火速抢占热评第一`);
      draw();
    },
    wbLike(idx){
      const {P,D,appId,charName,userName}=getCtx();
      const p=normalizePosts(D,charName,userName,appId).at(idx);
      if(p){p.likes=(+p.likes||100)+1;if(P.burst)P.burst('❤️','rise',10);logAct(`点赞了 ${p.author||charName} 的动态`);draw();}
    },
    wbAct(idx,kind){
      const {D,appId,charName,userName}=getCtx();
      const p=normalizePosts(D,charName,userName,appId).at(idx);
      if(p){p.reposts=(+p.reposts||50)+1;logAct(`对 ${p.author||charName} 的帖子执行了【${kind}】`);draw();}
    },
    papaDeal(choice){
      const {P,ex}=getCtx();
      ex.papaDone=choice;
      if(P.vibrate)P.vibrate(50);
      logAct(`【狗仔天价底片谈判裁决】选择：${choice}`);
      draw();
    },
    wbSign(){
      const {P,ex,charName}=getCtx();
      if(!ex.signedToday){ex.signedToday=true;ex.signDays=(ex.signDays||99)+1;}
      if(P.burst)P.burst('💎','rise',14);
      logAct(`完成双人超话金V签到（连续守护 ${ex.signDays||100} 天），经验值暴涨`);
      draw();
    },
    catchSlip(){
      const {charName}=getCtx();
      logAct(`【微博手滑抓包】将 ${charName} 凌晨 03:17 手滑点赞又秒取消的系统铁证截图发过去拷问！`);
    },
    /* X Global 04 */
    toggleTrans(idx){const {ex}=getCtx();ex.transOpen[idx]=!ex.transOpen[idx];draw();},
    pubX(){
      const {D,charName,userName}=getCtx();
      const el=document.getElementById('p1-x-pub');
      const val=el&&el.value.trim();
      if(!val)return;
      const list=normalizePosts(D,charName,userName,4);
      list.unshift({id:uid(),role:'user',author:userName,handle:'@my_real_main',time:'now',text:val,likes:66,comments:[{u:charName,t:`Caught you online. Check your DMs.`}]});
      logAct(`在 X 发布推文：「${val}」，触发 ${charName} 实时回复`);
      draw();
    },
    xOops(){
      const {P,D,ex,charName,userName}=getCtx();
      const list=normalizePosts(D,charName,userName,4);
      const simpTxt=`呜呜呜 ${charName} 今天那张侧颜杀简直要了我的命！！锁骨和喉结怎么那么犯规好想亲一口啊啊啊老婆看我！！`;
      list.unshift({
        id:uid(),role:'user',author:`${userName}（实名大号忘切号版😱）`,handle:'@real_verified_me',time:'刚刚 · 手滑社死现场',
        text:simpTxt,likes:999,reposts:233,
        comments:[
          {u:charName,t:`……原来你平时在背地里是这么叫我的？别删，我已经截图保存了，现在当面给你亲。`},
          {u:'吃瓜网友群嘲',t:'救命哈哈哈哈哈正主一秒抓包公开处刑！！别锁推我们已经全看见了！！'}
        ]
      });
      ex.tab='main';
      if(P.vibrate)P.vibrate(65);
      if(P.playTrack)P.playTrack('heartbeat');
      if(P.burst)P.burst('😱','fall',18);
      logAct(`【X社死修罗场】${userName} 手滑忘了切小号，直接用实名大号发出虎狼彩虹屁：「${simpTxt}」，被 ${charName} 本尊当场秒截图抓包！`);
      draw();
    },
    toggleSpaceAudio(){
      const {P,ex,charName}=getCtx();
      ex.spaceLive=!ex.spaceLive;
      if(ex.spaceLive){
        if(P.playTrack)P.playTrack('breath');
        logAct(`接入 ${charName} 的深夜 X Space 静音伴听房，耳机里传来低沉贴耳呼吸声`);
      }else{
        if(P.stopAudio)P.stopAudio();
      }
      draw();
    },
    spaceEmoji(em){
      const {P,charName}=getCtx();
      if(P.burst)P.burst(em,'rise',14);
      logAct(`在深夜 LIVE Space 里向 ${charName} 投掷了满屏 ${em} 互动信号`);
    },
    spaceMic(){
      const {P,charName}=getCtx();
      if(P.playTrack)P.playTrack('synth');
      logAct(`在深夜 LIVE Space 举手开麦软声唤了 ${charName} 一下，对方呼吸微顿立刻把你抱上联席麦位`);
    },
    toggleXLock(){
      const {ex}=getCtx();
      ex.xLocked=!ex.xLocked;
      logAct(ex.xLocked?'紧急开启 X 秘密小号「一键锁推 Protected」防窥模式':'解除了 X 小号锁推状态');
      draw();
    },
    altConfess(){
      const {charName}=getCtx();
      logAct(`放弃隐藏 X 小号马甲，直接艾特 ${charName} 本尊大方摊牌！`);
    },
    /* 装扮与真图保存 */
    saveDress(){
      const {P,D,ex,appId}=getCtx();
      const cn=(document.getElementById('p1-dr-cn')||{}).value||'';
      const un=(document.getElementById('p1-dr-un')||{}).value||'';
      const ca=(document.getElementById('p1-dr-ca')||{}).value||'';
      const ua=(document.getElementById('p1-dr-ua')||{}).value||'';
      const cv=(document.getElementById('p1-dr-cv')||{}).value||'';
      const pidx=+(document.getElementById('p1-dr-pidx')||{}).value||0;
      const pimg=(document.getElementById('p1-dr-pimg')||{}).value||'';
      if(cn.trim())ex.charName=cn.trim();
      if(un.trim())ex.userName=un.trim();
      if(ca.trim()){P.state.charAva=ca.trim();D.charAva=ca.trim();}
      if(ua.trim()){P.state.userAva=ua.trim();D.userAva=ua.trim();}
      if(cv.trim())ex.coverUrl=cv.trim();
      if(pimg.trim()){
        const urls=pimg.trim().split(/[\s,，]+/).filter(Boolean);
        ex.customImgs[pidx]=[...arr(ex.customImgs[pidx]),...urls];
      }
      ex.showDress=false;
      const names={1:'01朋友圈',2:'02小红书',3:'03微博',4:'04推特X'};
      const cmd=`【${names[appId]||'终端'}装扮与真图永久同步指令】TA昵称:${ex.charName||'默认'} | 我昵称:${ex.userName||'默认'} | TA头像:${ca.trim()||'未改'} | 我头像:${ua.trim()||'未改'} | 封面图:${cv.trim()||'未改'}${pimg.trim()?` | 第${pidx+1}帖追加真图:${pimg.trim()}`:''}`;
      logAct(cmd,true);
      if(P.toast)P.toast('✅ 装扮与真图已生效并写入底部回执，秒拷发给AI跨轮永久保留！');
      draw();
    }
  };

  function boot(PArg,DArg){
    if(PArg)window.PrismOS=PArg;
    if(DArg)window.PRISM_DATA=DArg;
    window.__PRISM_RERENDER=draw;
    draw();
  }

  window.PRISM_POD_1A=boot;
  if(window.PrismOS){
    window.PrismOS.apps=window.PrismOS.apps||{};
   .forEach(id=>{
      window.PrismOS.apps[id]=boot;
      if(typeof window.PrismOS.register==='function')window.PrismOS.register(id,boot);
    });
  }
  const curId=+((window.PRISM_DATA&&window.PRISM_DATA.appId)||(window.PrismOS&&window.PrismOS.data&&window.PrismOS.data.appId)||0);
  if(curId>=1&&curId<=4)boot();
})();

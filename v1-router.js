(function(){
const fix=document.createElement("style");
fix.textContent=`#prism-stage{padding-bottom:0!important;background:#F5F6FA}#prism-stage>div{min-height:100%!important;height:max-content!important}`;
document.head.appendChild(fix);

const id=+(window.PRISM_DATA&&window.PRISM_DATA.appId)||1;
const sub=id<=2?"v1a.js":id<=4?"v1b.js":id<=6?"v1c.js":"v1d.js";
const u=[
  "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/"+sub,
  "https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/"+sub,
  "https://testingcf.jsdelivr.net/gh/03090626m-byte/prism@main/"+sub,
  "https://raw.githubusercontent.com/03090626m-byte/prism/main/"+sub
];
(function ld(i){
  if(i>=u.length)return;
  const s=document.createElement("script");s.src=u.at(i);s.onerror=()=>ld(i+1);document.body.appendChild(s);
})(0);
})();

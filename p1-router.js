(function(){
const fix=document.createElement("style");
fix.textContent=`#prism-stage{display:flex;flex-direction:column;padding-bottom:0!important}#prism-stage>div{flex:1;width:100%;min-height:100%!important}`;
document.head.appendChild(fix);

const id=+(window.PRISM_DATA&&window.PRISM_DATA.appId)||1;
const sub=id<=2?"pod-1a.js":id<=4?"pod-1b.js":id<=6?"pod-1c.js":"pod-1d.js";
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

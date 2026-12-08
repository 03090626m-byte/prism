(function(){
const id=+(window.PRISM_DATA&&window.PRISM_DATA.appId)||1;
const sub=id<=2?"pod-1a.js":id<=4?"pod-1b.js":id<=6?"pod-1c.js":"pod-1d.js";
const u=[
  "https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/"+sub,
  "https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/"+sub,
  "https://testingcf.jsdelivr.net/gh/03090626m-byte/prism@main/"+sub,
  "https://raw.githubusercontent.com/03090626m-byte/prism/main/"+sub
];
(function ld(i){
  if(i>=u.length){if(window.PrismOS)PrismOS.toast("⚠️ 分片 "+sub+" 加载失败，请确认已上传");return}
  const s=document.createElement("script");s.src=u.at(i);s.onerror=()=>ld(i+1);document.body.appendChild(s);
})(0);
})();

(function(){
  const BASES=Array.of('https://cdn.jsdelivr.net/gh/03090626m-byte/prism@main/','https://fastly.jsdelivr.net/gh/03090626m-byte/prism@main/','https://testingcf.jsdelivr.net/gh/03090626m-byte/prism@main/','https://raw.githubusercontent.com/03090626m-byte/prism/main/');
  function runSub(P,D){
    const id=+((D&&D.appId)||(window.PRISM_DATA&&window.PRISM_DATA.appId)||1);
    const sub=id<=4?'pod-1a.js':'pod-1b.js',fn=id<=4?'PRISM_POD_1A':'PRISM_POD_1B';
    if(window[fn])return window[fn](P||window.PrismOS,D||window.PRISM_DATA);
    const tryLoad=idx=>{
      if(idx>=BASES.length)return;
      fetch(BASES.at(idx)+sub).then(r=>r.ok?r.text():Promise.reject()).then(code=>{(new Function(code))();if(window[fn])window[fn](P||window.PrismOS,D||window.PRISM_DATA);}).catch(()=>tryLoad(idx+1));
    };
    tryLoad(0);
  }
  if(window.PrismOS){window.PrismOS.apps=window.PrismOS.apps||{};Array.of(1,2,3,4,5,6,7).forEach(i=>{window.PrismOS.apps[i]=runSub;if(typeof window.PrismOS.register==='function')window.PrismOS.register(i,runSub);});}
  runSub(window.PrismOS,window.PRISM_DATA);
})();

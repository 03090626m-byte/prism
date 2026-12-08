(function(){
  const H='https:'+'//',R='03090626m-byte/prism';
  const BASES=Array.of(H+'testingcf.jsdelivr.net/gh/'+R+'@main/',H+'fastly.jsdelivr.net/gh/'+R+'@main/',H+'cdn.jsdelivr.net/gh/'+R+'@main/',H+'raw.githubusercontent.com/'+R+'/main/');
  function runSub(P,D){
    const id=+((D&&D.appId)||(window.PRISM_DATA&&window.PRISM_DATA.appId)||1);
    const sub=id<=4?'pod-1a.js':'pod-1b.js',fn=id<=4?'PRISM_POD_1A':'PRISM_POD_1B';
    if(window[fn])return window[fn](P||window.PrismOS,D||window.PRISM_DATA);
    Promise.any(BASES.map(b=>fetch(b+sub).then(r=>r.ok?r.text():Promise.reject()))).then(code=>{
      const fixed=code.replace(/([};]\s*)\.forEach\s*\(/g,'$1Array.of(1,2,3,4).forEach(');
      (new Function(fixed))();
      if(window[fn])window[fn](P||window.PrismOS,D||window.PRISM_DATA);
    }).catch(()=>{});
  }
  if(window.PrismOS){window.PrismOS.apps=window.PrismOS.apps||{};Array.of(1,2,3,4,5,6,7).forEach(i=>{window.PrismOS.apps[i]=runSub;if(typeof window.PrismOS.register==='function')window.PrismOS.register(i,runSub);});}
  runSub(window.PrismOS,window.PRISM_DATA);
})();

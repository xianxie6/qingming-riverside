(() => {
  'use strict';
  const scripts=['street-deps.js?v=2'];
  let loading=null;
  let sceneStarted=false;
  let warmed=false;
  function warm(){
    if(warmed)return;warmed=true;
    for(const src of ['assets/street-empty-fast.webp',
      'assets/street-cast-v1.webp']){
      const link=document.createElement('link');link.rel='preload';link.as='image';link.fetchPriority='high';link.href=src;document.head.append(link);
    }
    for(const src of ['scene.js?v=33-route',"renderer-R5X2NLFO.js"]){
      const link=document.createElement('link');link.rel='modulepreload';link.href=src.startsWith('vendor/')?src:`src/${src}`;document.head.append(link);
    }
  }

  function add(src,module=false){
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');script.src=`src/${src}`;script.async=false;
      if(module)script.type='module';script.onload=resolve;script.onerror=()=>reject(new Error(`Failed to load ${src}`));
      document.body.append(script);
    });
  }

  window.loadQingmingScene=()=>{
    if(document.body.classList.contains('ready'))return Promise.resolve();
    if(loading)return loading;
    loading=(async()=>{
      warm();
      // async=false preserves insertion/execution order while every request
      // is in flight together, rather than paying one round trip per script.
      window.qingmingScriptsReady=Promise.all(scripts.map(src=>add(src)));
      await window.qingmingScriptsReady;
      let cleanup;
      const ready=new Promise((resolve,reject)=>{
        const success=()=>resolve();
        const failure=()=>reject(new Error('Scene assets failed to load'));
        const timer=setTimeout(()=>reject(new Error('Scene loading timed out')),90000);
        cleanup=()=>{clearTimeout(timer);removeEventListener('atlas-ready',success);removeEventListener('atlas-error',failure);};
        addEventListener('atlas-ready',success,{once:true});
        addEventListener('atlas-error',failure,{once:true});
      });
      // ES modules execute once per page. A failed scene needs a page reload,
      // not a second module tag that can wait forever for another ready event.
      sceneStarted=true;
      try{await Promise.all([add('scene.js?v=33-route',true),ready]);}
      finally{cleanup();}
    })().catch(error=>{if(!sceneStarted)loading=null;throw error;});
    return loading;
  };
  // An idle atlas should not create the street's WebGL contexts, extract
  // sprites or start audio. Fetch shared files on intent, execute on entry.
  window.warmQingmingScene=()=>{
    if(location.protocol==='file:'||navigator.connection?.saveData||warmed)return;
    warm();
    for(const src of scripts){
      const link=document.createElement('link');link.rel='preload';link.as='script';
      link.fetchPriority='low';link.href=`src/${src}`;document.head.append(link);
    }
  };
})();

import {scenes,viewAt} from './inkwalk-route.js?v=3';
import {blueprint,network,atmosphere,reveal} from './inkwalk-effects.js?v=2';

const {ScrollWorld:world,ScrollMovement:move,ScrollFeatured:featured}=window;
const surface=()=>document.createElement('canvas').getContext('2d');
const load=async src=>{
  const image=new Image();image.decoding='async';image.src=src;await image.decode();
  return image;
};
// Prime the browser's drawing cache before a plate reaches the wipe.
async function plate(src){
  const image=await load(src);
  const c=surface();
  c.canvas.width=c.canvas.height=1;
  c.drawImage(image,0,0);
  return image;
}
function fit(c,w,h){
  if(c.canvas.width!==w)c.canvas.width=w;
  if(c.canvas.height!==h)c.canvas.height=h;
  c.resetTransform();c.clearRect(0,0,w,h);
}

export async function createPainter(canvas){
  const main=canvas.getContext('2d',{alpha:false}),incoming=surface(),figures=surface(),pixels=surface(),outline=surface();
  // Pixel art uses a different native grid. Sharing a surface would resize it
  // twice per transition frame, invalidating every resident in the process.
  const pixelFigures=surface(),residentCaches=new Map();
  const crowd=new window.Inhabitants({firstWardrobe:'assets/inkwalk/human-crowd.webp'});
  const life=new window.ScrollLife.Director(window.ScrollPopulation);
  const ferry=world.createFerry(),art={},cast={},wardrobes={};
  const pending=new Map(),ready=new Set();
  function once(key,prepare){
    if(!pending.has(key)){
      const task=prepare().catch(error=>{pending.delete(key);throw error;});
      pending.set(key,task);
    }
    return pending.get(key);
  }
  function prepare(index){
    const s=scenes[index],key=s.cast||'ink';
    return once(index,async()=>{
      await Promise.all([
        once(s.width?s.id+'-plate':'blueprint',async()=>{
          if(s.width)art[s.id]=await plate(`assets/inkwalk/${s.id}.webp`);
          else{
            const [west,center]=await Promise.all([load('assets/district-west-fast.webp'),load('assets/street-empty-fast.webp')]);
            art.wire=await blueprint(west,center);
          }
        }),
        once(key,async()=>{
          const actors=new featured.Characters(key==='ink'?undefined:`assets/inkwalk/${key}.webp`);
          await actors.assetsReady;cast[key]=actors.sprites;
        }),
        once(key==='sprite'||key==='ink'?'ink-crowd':key+'-crowd',async()=>{
          if(key==='human'){
            await crowd.assetsReady;wardrobes.human=crowd.activeWardrobe;
          }else if(key==='doll'){
            wardrobes.doll=await crowd.loadWardrobe('assets/inkwalk/doll-crowd.webp');
          }else{
            const ink=await crowd.loadWardrobe('assets/people-ink.webp');
            crowd.frames=ink.frames;crowd.contacts=ink.contacts;
          }
        })
      ]);
      ready.add(index);
    });
  }
  await Promise.all([prepare(0),load('assets/boat.webp').then(image=>art.boat=image)]);
  // Load in travel order, sharing the same promises with jumps and reverse
  // travel. A failed speculative request remains retryable when actually needed.
  async function preload(){
    for(let i=1;i<scenes.length;i++){
      try{await prepare(i);}catch{continue;}
      await new Promise(resolve=>setTimeout(resolve,40));
    }
  }
  requestAnimationFrame(()=>setTimeout(preload,0));

  function vessel(c,x,y,t,actors){
    c.save();c.translate(x,y+1.4*Math.sin(t*1.7));c.scale(.92,.92);
    const b=featured.boat;
    c.strokeStyle='#ffe9b9aa';c.lineWidth=1;
    for(let i=0;i<6;i++){
      const u=(t*.55+i/6)%1;
      c.beginPath();c.ellipse(-65-u*50,6,12+u*15,1.6+u*2,0,0,Math.PI);
      c.globalAlpha=1-u;c.stroke();
    }
    c.globalAlpha=1;
    c.drawImage(art.boat,40,150,2100,425,b.left,b.top,b.width,b.height);
    const pose=move.activityAt('row',t,0,3.6);
    const crew=crowd.sprite(c,{p:{art:actors.boatman,h:b.crewHeight},x:b.crewX,y:b.deckY,pose,walking:false,direction:1},t);
    const {top,tip}=featured.poleThrough(crew.hands,13);
    c.beginPath();c.moveTo(top.x,top.y);c.lineTo(tip.x,tip.y);c.strokeStyle='#624728';c.lineWidth=1.7;c.stroke();
    c.restore();
  }

  function drawFigures(c,s,t,v,p,density,range){
    const key=s.cast||'ink',actors=cast[key];
    if(!residentCaches.has(key))residentCaches.set(key,new Map());
    crowd.residentFrames=residentCaches.get(key);
    const digital=s.id==='wire'||s.id==='flow';
    const frame=s.id==='clay'?Math.floor(t*12)/12:t;
    crowd.activeWardrobe=wardrobes[s.cast]??null;
    crowd.motionDensity=Math.min(3,Math.max(1,density));
    fit(c,Math.ceil(v.width*density),Math.ceil(350*density));
    c.setTransform(density,0,0,density,-v.left*density,-280*density);
    const presence=(person,kind)=>{
      if(person.layer==='balcony')return 0;
      if(person.layer==='bridge'&&![1368,1466,1629].includes(person.x))return 0;
      if(kind==='resident'&&Math.abs(person.x-p.x)<32)return .16+.84*Math.abs(person.x-p.x)/32;
      return 1;
    };
    crowd.draw(c,frame,range,world.streetY,(person,time)=>life.walkerAt(person,time),null,()=>{},life.frame,null,presence);
    window.StreetDetails.draw(c,life.frame,range,crowd.storyHands);
    if(v.left<-1390){
      // The service lane runs behind the mill, not across its spokes.
      c.save();c.globalCompositeOperation='destination-out';c.fillStyle='#000';
      c.beginPath();
      for(const [x,y] of [[392,427],[405,418],[439,418],[464,390],[518,390],[548,351],
        [602,347],[665,373],[694,431],[731,433],[731,452],[770,461],[770,542],[392,542]]){
        c.lineTo(x-2172,y);
      }
      c.closePath();c.fill();c.restore();
    }
    const ground=world.streetY;
    const y=ground(p.x),phase=s.id==='clay'?Math.floor(p.phase*1.5)/1.5:p.phase;
    const pose={...move.activityAt('look',frame,0,5.5),phase,gaitWeight:p.moving?1:0};
    c.save();c.fillStyle=digital?'#a9eaff77':'#44231a64';
    if(p.x>-1770&&p.x<-1410)c.globalAlpha=0;
    c.beginPath();c.ellipse(p.x,y,16,2,Math.atan((ground(p.x+2)-ground(p.x-2))/4),0,Math.PI*2);c.fill();
    c.restore();
    for(let i=0;i<7;i++){
      const x=-2220+((t*22+i*982+600)%6874);
      if(x>v.left-110&&x<range[1]+110)vessel(c,x,590+8*Math.sin(i),frame,actors);
    }
    if(digital||s.id==='print'||s.id==='dusk'){
      c.save();c.globalCompositeOperation='source-atop';
      c.fillStyle=digital?'#021a34ca':s.id==='print'?'#162e5677':'#13244360';
      c.fillRect(v.left,280,v.width,350);c.restore();
    }
    if(digital||s.id==='print'){
      fit(outline,c.canvas.width,c.canvas.height);
      outline.drawImage(c.canvas,0,0);
      outline.globalCompositeOperation='source-in';
      outline.fillStyle=digital?'#87c9f4':'#ffc367';
      outline.fillRect(0,0,c.canvas.width,c.canvas.height);
      outline.globalCompositeOperation='source-over';
      c.save();c.globalCompositeOperation='destination-over';
      for(const [dx,dy] of [[-.85,0],[.85,0],[0,-.85],[0,.85]])c.drawImage(outline.canvas,v.left+dx,280+dy,v.width,350);
      c.restore();
    }
    // A warm rim keeps the traveler legible as he passes behind the water wheel.
    const cover=Math.max(0,Math.min(1,(p.x+1770)/32,(-1400-p.x)/32));
    c.save();
    if(digital||cover){
      c.shadowColor='#ffbe52';c.shadowBlur=6*density;
      c.globalAlpha=1-.7*cover;
    }
    crowd.sprite(c,{p:{id:'hero',art:actors.painter,h:78},x:p.x,y,pose,walking:p.moving,direction:p.facing,ground},frame);
    c.restore();
    if(cover){
      c.save();c.translate(p.x,338+Math.sin(t*4)*3);c.rotate(Math.PI/4);
      c.globalAlpha=cover;c.strokeStyle='#ffce73';c.lineWidth=1.6;c.strokeRect(-5,-5,10,10);
      c.fillStyle='ivory';c.fillRect(-2,-2,4,4);c.restore();
    }
  }

  function drawScene(target,index,v,t,p,range,reuseFigures=false){
    const s=scenes[index],id=s.id,digital=id==='wire'||id==='flow',pixel=id==='pixel';
    const c=pixel?pixels:target;
    if(pixel)fit(c,Math.ceil(v.width*.67),Math.ceil(v.height*.67));
    const k=c.canvas.width/v.width;
    c.save();c.setTransform(k,0,0,c.canvas.height/v.height,-v.left*k,-v.top*c.canvas.height/v.height);
    if(range[0]>v.left||range[1]<v.left+v.width){
      c.beginPath();c.rect(range[0],0,range[1]-range[0],724);c.clip();
    }
    if(digital){
      c.fillStyle='#031124';c.fillRect(v.left,0,v.width,724);
      c.globalAlpha=id==='flow'?.58:1;c.drawImage(art.wire,-2172,0);c.globalAlpha=1;
      network(c,t,id==='flow',...range);
    }else{
      const image=art[id];
      c.drawImage(image,s.left,0,s.width,724);
      // Reflect moving bands of light in the painted water without disturbing the quay.
      for(let y=556;y<Math.min(724,v.top+v.height);y+=3){
        const offset=(Math.sin(y*.43+t*1.2)+Math.sin(y*.25+t*1.54))*1.3;
        c.drawImage(image,0,y/724*image.height,image.width,3.15/724*image.height,s.left+offset,y,s.width,3.15);
      }
    }
    const layer=pixel?pixelFigures:figures;
    if(!reuseFigures)drawFigures(layer,s,t,v,p,Math.min(k,2),range);
    if(digital)c.globalCompositeOperation='lighter';
    c.drawImage(layer.canvas,v.left,280,v.width,350);
    c.globalCompositeOperation='source-over';
    if(id==='clay'){
      // Repaint the near bridge rail in front of the passing figures.
      c.save();c.beginPath();
      for(let x=1290;x<=1716;x+=3)c.lineTo(x,world.streetY(x)-17);
      for(let x=1716;x>=1290;x-=3)c.lineTo(x,world.streetY(x)-12);
      c.closePath();c.clip();c.drawImage(art.clay,s.left,0,s.width,724);c.restore();
    }
    atmosphere(c,id,t,v,p);
    c.restore();
    if(pixel){
      target.save();target.imageSmoothingEnabled=false;
      target.drawImage(pixels.canvas,0,0,target.canvas.width,target.canvas.height);target.restore();
    }
  }
  function paint(p,scene,time,dt){
    const v=viewAt(p.x,canvas.width/canvas.height);
    life.advance(dt,time,{player:p,ferry});
    const right=v.left+v.width;
    if(!scene.mix){
      drawScene(main,scene.from,v,time,p,[v.left,right]);
      return;
    }
    // Limit crowd deformation and paint to each side of the wipe, leaving
    // the complete feather and pixel scatter inside the overlapping area.
    const id=scenes[scene.to].id;
    const block=id==='pixel'||id==='dusk';
    const margin=block ? .05+5*Math.ceil(canvas.height/58)/canvas.width : .11;
    const cut=1.14-scene.mix*1.28;
    const leftEnd=v.left+Math.min(1,cut+margin)*v.width;
    const rightStart=v.left+Math.max(0,cut-margin)*v.width;
    const shared=id==='flow';
    if(leftEnd>v.left)drawScene(main,scene.from,v,time,p,[v.left,shared?right:leftEnd]);
    if(rightStart<right||id==='print'){
      fit(incoming,canvas.width,canvas.height);
      if(rightStart<right)drawScene(incoming,scene.to,v,time,p,[rightStart,right],shared&&leftEnd>v.left);
      reveal(incoming,scene.mix,id);
      main.drawImage(incoming.canvas,0,0);
    }
  }
  return {paint,ready,prepare};
}

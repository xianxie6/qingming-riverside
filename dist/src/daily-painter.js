import {createAir,clearPlumes,windAt} from "./daily-air.js";
import {clamp,districts} from './daily-route.js';
import {stalls,drawStall,accessories} from './daily-life.js';

const {ScrollWorld:world,ScrollMovement:move,ScrollFeatured:featured,ScrollLife:life}=window;
const tau=2*Math.PI;
const surface=(w,h)=>{
  const canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  return canvas.getContext('2d');
};
async function image(src){
  const img=new Image();img.src=src;
  await img.decode();return img;
}

// Keep the center plate at its original coordinates. Blend only the margins of
// the side districts, with a longer feather above the roofs and in the water.
async function panorama(period){
  const [west,center,east]=await Promise.all(districts.map(id=>image(`assets/daily/${period}-${id}.webp`)));
  const c=surface(6516,724);
  c.drawImage(west,0,0,2196,724);
  c.drawImage(east,4320,0,2196,724);
  const layer=surface(2172,724);
  layer.drawImage(center,0,0);
  layer.globalCompositeOperation='destination-out';
  for(const edge of [0,2172]){
    const sign=edge===0?1:-1;
    const fade=layer.createLinearGradient(edge,0,edge+24*sign,0);
    fade.addColorStop(0,'#000');fade.addColorStop(1,'#0000');
    layer.fillStyle=fade;layer.fillRect(edge,0,24*sign,724);
  }
  c.drawImage(layer.canvas,2172,0);
  // Reflected edge pixels extend the neighboring sky without moving the street.
  for(const x of [2172,4344]){
    const strip=surface(260,724);
    strip.translate(260,0);strip.scale(-1,1);strip.drawImage(c.canvas,x-130,0,260,724,0,0,260,724);
    strip.resetTransform();strip.globalCompositeOperation='destination-in';
    const fade=strip.createLinearGradient(0,0,260,0);
    for(const [u,a] of [[0,0],[.5,.5],[1,0]])fade.addColorStop(u,`rgba(0,0,0,${a})`);
    strip.fillStyle=fade;strip.fillRect(0,0,260,724);
    const yFade=strip.createLinearGradient(0,0,0,724);
    for(const [u,a] of [[0,1],[.2,.85],[.38,0],[.76,0],[.82,.9],[1,1]])yFade.addColorStop(u,`rgba(0,0,0,${a})`);
    strip.fillStyle=yFade;strip.fillRect(0,0,260,724);
    c.drawImage(strip.canvas,x-130,0);
  }
  clearPlumes(c,period==='dusk'?1:0);return c.canvas;
}

function glow(c,x,y,r,color,opacity){
  const gradient=c.createRadialGradient(x,y,0,x,y,r);
  gradient.addColorStop(0,color);gradient.addColorStop(1,'transparent');
  c.save();c.globalAlpha*=opacity;c.fillStyle=gradient;c.fillRect(x-r,y-r,2*r,2*r);c.restore();
}
function ring(c,x,y,r,opacity){
  c.save();c.globalAlpha*=opacity;c.strokeStyle='#ffefca';c.lineWidth=.85;
  c.beginPath();c.ellipse(x,y,r,r*.17,0,0,tau);c.stroke();c.restore();
}
function river(c,art,v,time,alpha){
  if(!alpha)return;
  c.save();c.globalAlpha=alpha;
  c.drawImage(art,v.left+2172,v.top,v.width,v.height,v.left,v.top,v.width,v.height);
  for(let y=562;y<v.top+v.height;y+=3){
    const drift=(Math.sin(y*.34+time*1.9)+Math.sin(y*.17-time*1.1))*(.55+(y-562)*.008);
    const sx=clamp(v.left+2172+drift,0,6516-v.width);
    c.drawImage(art,sx,y,v.width,3.2,v.left,y,v.width,3.2);
  }
  c.restore();
}

// Take one unobstructed spoke from the upper rim. Build the face once in
// wheel-local coordinates, with soft edges where it meets the fixed rim.
const wheels=new WeakMap();
function wheelFace(art){
  const g=surface(204,204);
  g.translate(102,102);g.scale(2,2);
  const pitch=tau/14;
  for(let i=0;i<14;i++){
    g.rotate(pitch);g.save();
    g.beginPath();g.moveTo(0,0);g.arc(0,0,51,-Math.PI/2-pitch*.52,-Math.PI/2+pitch*.52);
    g.closePath();g.clip();
    g.drawImage(art,521,363,40,83,-20,-50,40,50);
    g.restore();
  }
  const mask=g.createRadialGradient(0,0,0,0,0,50);
  for(const [r,color] of [[0,'#0000'],[.19,'#0000'],[.27,'#000'],[.87,'#000'],[1,'#0000']])mask.addColorStop(r,color);
  g.globalCompositeOperation='destination-in';
  g.fillStyle=mask;g.fillRect(-51,-51,102,102);
  wheels.set(art,g.canvas);
  return g.canvas;
}
function mill(c,art,angle,alpha){
  if(!alpha)return;
  c.save();c.globalAlpha=alpha;
  c.translate(-1636,446);c.scale(1,1.65);
  c.rotate(angle);
  c.drawImage(wheels.get(art)||wheelFace(art),-51,-51,102,102);
  c.restore();
  c.save();c.globalAlpha=alpha;
  c.beginPath();
  for(const [x,y] of [[462,426],[534,434],[542,442],[542,453],[554,455],[556,531],[464,531]])c.lineTo(x-2172,y);
  c.closePath();c.clip();c.drawImage(art,460,420,110,120,-1712,420,110,120);c.restore();
}
function cascade(c,t,flow){
  c.save();c.strokeStyle='#e8fafb';
  for(let i=0;i<60;i++){
    const a=(t*(.86+.025*(i%8))+i*.618)%1;
    const x=-1564+Math.sin(i*42)*(7+10*a)+74*a-40*a*a;
    const y=368+65*a+131*a*a;
    c.globalAlpha=(.12+flow*.29)*Math.sin(a*Math.PI);
    c.lineWidth=.55+(i%4)*.33;
    c.beginPath();c.moveTo(x,y);c.lineTo(x+1,y+2+a*10);c.stroke();
    if(i<15)ring(c,-1532+Math.sin(i*2)*22,566+i%5,1+a*27,1-a);
  }
  c.restore();
}
function steam(c,x,y,t){
  for(let i=0;i<12;i++){
    const a=(t*.32+i/12)%1;
    glow(c,x+Math.sin(a*7+t)*4+a*9,y-48*a,5+14*a,'#fff8e9',.16*(1-a));
  }
}
function leaves(c,t){
  for(let i=0;i<30;i++){
    const a=(t*.21+i*.618)%1;
    const x=95*Math.sin(i*63)+a*60+18*Math.sin(a*6+i);
    c.save();c.translate(x,210+Math.sin(i)*56+a*360);c.rotate(a*10+i);
    c.globalAlpha=Math.sin(Math.PI*a);c.fillStyle=i%2?'#bbbe66':'#688048';
    c.beginPath();c.ellipse(0,0,6,1.3,0,0,tau);c.fill();c.restore();
  }
}

// Replay one coordinated exchange on demand without resetting the other groups.
function cueStory(frame,spot,seconds){
  if(spot?.cue===undefined)return frame;
  const offset=life.definitions.find(d=>d.id===spot.id).offset;
  const stories=frame.stories.map(s=>s.id===spot.id?life.storyAt(s.id,spot.cue+seconds-offset):s);
  return {...frame,actors:Object.assign({},frame.actors,...stories.map(s=>s.actors)),props:stories.flatMap(s=>s.props)};
}

export async function createStreet(canvas){
  const c=canvas.getContext('2d',{alpha:false}),layer=surface(1,1);
  const people=new window.Inhabitants({firstWardrobe:'assets/inkwalk/human-crowd.webp'});
  const actors=new featured.Characters('assets/inkwalk/human.webp');
  const director=new life.Director(window.ScrollPopulation),ferry=world.createFerry();
  const [dawn,boat,atlas]=await Promise.all([panorama('dawn'),image('assets/daily/boat.webp'),image('assets/daily/quayside.webp'),people.assetsReady,actors.assetsReady]);
  const air=createAir(dawn,glow);
  const boats=Array.from({length:8},(_,i)=>({clock:0,until:-1,i}));
  const hits=[];
  // Trade the repeated knots of identically posed onlookers for working
  // vendors. Keep the original coordinated performances intact.
  const replaced=new Set([-1810,-1740,-1500,-480,80,109,386,480,501,930,1235,1280,1717,1742,1765,1790,2760,3110,3215,3660]);
  // This standalone page has its own population. Give selected through
  // routes the loaded baskets outfit and a slower pace.
  for(const person of window.ScrollPopulation.walkers){
    if(['walker-5','walker-13','walker-21','walker-29','walker-37'].includes(person.id)){
      person.sprite=3;person.speed=21;person.h=61;
    }
  }
  const restingPainter={...actors.sprites.painter,stride:.185};
  // The first wardrobe already supplies photographic base frames. Enable the
  // original garment masks so neighbors with the same pose have distinct robes.
  people.activeWardrobe=null;
  let dusk,loading,angle=0;
  function twilight(){
    if(!loading)loading=panorama('dusk').then(art=>dusk=art).catch(error=>{loading=null;throw error;});
    return loading;
  }
  twilight().catch(()=>{}); // A failed background request can be retried on selection.
  function vessel(g,x,y,time,night){
    g.save();g.translate(x,y+1.5*Math.sin(time*1.64));
    for(let i=0;i<5;i++){
      const a=(time*.45+i/5)%1;
      ring(g,-65-a*35,4,8+a*28,.45*(1-a));
    }
    g.save();g.translate(0,9);g.scale(1,-.45);g.globalAlpha=.29;
    g.drawImage(boat,39,151,2120,424,-86,-41,172,50);g.restore();
    g.drawImage(boat,39,151,2120,424,-86,-41,172,50);
    const b=featured.boat,pose=move.activityAt('row',time,0,3.6);
    const crew=people.sprite(g,{p:{art:actors.sprites.boatman,h:b.crewHeight},x:b.crewX,y:b.deckY,pose,walking:false,direction:1},time);
    const {top,tip}=featured.poleThrough(crew.hands,14);
    g.beginPath();g.moveTo(top.x,top.y);g.lineTo(tip.x,tip.y);g.strokeStyle='#50301a';g.lineWidth=1.7;g.stroke();
    if(night>0){
      glow(g,36,-21,24,'#ff991d',night*.85);
      g.globalAlpha=night;g.fillStyle='#ffd18b';g.fillRect(34,-25,4,7);
    }
    g.restore();
  }
  function paint(v,p,t,dt,night,spot,seconds,ripples,state){
    hits.length=0;
    if(!dusk)night=0;
    const right=v.left+v.width,k=canvas.width/v.width;
    const range=[v.left,right],visible=x=>x>=v.left-120&&x<right+120;
    c.setTransform(k,0,0,k,-v.left*k,-v.top*k);
    if(night<1)river(c,dawn,v,t,1);
    if(night>0)river(c,dusk,v,t,night);
    const flow=spot?.id==='mill'?1:0;
    angle+=dt*(.28+flow*.57);
    if(visible(-1600)){
      if(night<1)mill(c,dawn,angle,1);
      if(night>0)mill(c,dusk,angle,night);
      cascade(c,t,flow);
    }
    air(c,v,t,night);
    for(const x of [326,620,781])if(visible(x))steam(c,x,435,t+x);
    if(spot?.id==='willow')leaves(c,seconds);
    director.advance(dt,t,{player:p,ferry,greeted:state.greeted});
    const frame=cueStory(director.frame,spot,seconds);
    // Quantize actor density so the pose cache survives the camera zoom.
    const density=Math.min(4,Math.ceil(k*2)/2,4096/v.width),w=Math.ceil(v.width*density),h=Math.ceil(402*density);
    if(layer.canvas.width!==w)layer.canvas.width=w;
    if(layer.canvas.height!==h)layer.canvas.height=h;
    layer.setTransform(density,0,0,density,-v.left*density,-268*density);
    layer.clearRect(v.left,268,v.width+1,403);
    people.motionDensity=Math.max(1,density);
    const presence=(person,kind)=>{
      if(person.layer==='balcony'||replaced.has(person.x))return 0;
      if(person.layer==='bridge'&&![1368,1466,1629].includes(person.x))return 0;
      if(person.layer==='pavilion')return 1-night;
      if(kind==='walker')return person.sprite===10?1-night:1;
      if([-2050,-1970,-580,-480,271,877,1742,2315,2760,2940,3570,4180].includes(person.x))return 1-night;
      return 1;
    };
    function lantern(item,result){
      if(layer.globalAlpha>.3)hits.push({x:item.x,y:item.y,p:item.p});
      if(!night||!item.p.id.startsWith('walker-')||item.p.sprite!==0)return;
      const {x,y}=result.hand;
      const sway=1.7*Math.sin(t*3+item.p.phase)+windAt(x,t);
      layer.save();layer.globalAlpha=night;
      layer.strokeStyle='#3d2516';layer.lineWidth=.8;layer.beginPath();
      layer.moveTo(x,y);layer.lineTo(x+sway,y+6);layer.stroke();
      layer.drawImage(dusk,509+2172,231,18,33,x+sway-4.5,y+5,9,16.5);
      layer.restore();
    }
    function furniture(){
      for(const stall of stalls){
        if(!visible(stall.at))continue;
        drawStall(layer,atlas,stall,t,night,state,steam,glow,people);
        hits.push({x:stall.at,y:480,stall});
      }
    }
    function walker(person,time){
      const pose=director.walkerAt(person,time);
      if(person.id===state.greeted){
        pose.direction=Math.sign(p.x-pose.x)||pose.direction;
        pose.nod=.12*Math.sin(seconds*4)*Math.exp(-seconds*.65);
      }
      return pose;
    }
    people.draw(layer,t,range,world.streetY,walker,null,()=>{},frame,lantern,presence);
    window.StreetDetails.draw(layer,frame,range,people.storyHands);
    window.StreetDetails.breeze(layer,frame,range);
    furniture();
    const ground=world.streetY,y=ground(p.x);
    layer.save();layer.globalCompositeOperation='destination-over';
    for(const hit of [...hits,{x:p.x,y,p:{h:72}}]){
      if(hit.p?.layer==='pavilion')continue;
      const slope=Math.atan((ground(hit.x+2)-ground(hit.x-2))/4);
      const width=hit.stall?hit.stall.size*.54:hit.p.h*.28;
      const base=Math.max(hit.y,ground(hit.x));
      layer.save();layer.translate(hit.x,base);layer.rotate(slope);
      layer.scale(width,3.5);glow(layer,0,0,1.25,'#170f08',.78);
      if(night<1){
        layer.translate(-.84,.27);layer.scale(1.7,1.05);
        glow(layer,0,0,1,'#372619',.44*(1-night));
      }
      layer.restore();
    }
    layer.restore();
    const pose={...move.activityAt('look',t,0,5.5),phase:p.moving?p.phase:0,gaitWeight:p.moving?1:0};
    if(spot&&!p.moving){
      pose.lean=.025;pose.nod=.08*Math.sin(4*seconds)*Math.exp(-seconds*.7);
      pose.handY=-3*Math.sin(Math.PI*clamp((t-state.since)/1.6,0,1));
    }
    const hero=people.sprite(layer,{p:{id:'hero',art:p.moving?actors.sprites.painter:restingPainter,h:72},x:p.x,y,pose,walking:p.moving,direction:p.facing,ground},t);
    accessories(layer,atlas,p,y,hero.hand,t,night,state,glow);
    if(visible(-1600)){
      layer.save();layer.globalCompositeOperation='destination-out';layer.fillStyle='black';
      layer.beginPath();
      for(const [x,y] of [[380,423],[450,420],[491,393],[520,353],[596,348],[644,373],[671,431],[718,430],[742,462],[742,553],[380,553]])layer.lineTo(x-2172,y);
      layer.closePath();layer.fill();layer.restore();
      if(p.x>-1780&&p.x<-1430)glow(layer,p.x,337,6,'#ffe0a3',1);
    }
    if(right>1280&&v.left<1730){
      layer.save();layer.globalCompositeOperation='destination-out';
      // Follow the photographed handrail and its posts independently of
      // the walking surface. Restore the lit wood in front of each figure.
      layer.beginPath();layer.moveTo(1287,447);
      layer.bezierCurveTo(1371,418,1451,382,1522,381);
      layer.bezierCurveTo(1594,380,1667,410,1726,440);
      layer.lineWidth=6;layer.stroke();
      for(const [x,y] of [[1287,433],[1365,405],[1431,385],[1481,372],[1511,370],
        [1548,370],[1581,374],[1629,380],[1699,415],[1728,426]]){
        layer.fillRect(x-3,y,7,world.streetY(x)-y+6);
      }
      layer.restore();
    }
    // The boat hailed at the bridge approaches from the side canal. Passing
    // boats stay in a deeper lane and cross in front of the arriving vessel.
    if(spot?.id==='bridge'){
      const u=clamp(seconds/5,0,1),ease=u*(2-u);
      layer.save();layer.translate(1514+22*ease,505+62*ease);
      layer.scale(.54+.43*ease,.54+.43*ease);
      vessel(layer,0,0,seconds,night);layer.restore();
    }
    for(const boat of boats){
      const {i,until}=boat;
      const response=clamp(until-t,0,1)*clamp((t-until+4)*2,0,1);
      boat.clock+=dt*(1-.86*response);
      const x=-2280+((boat.clock*22+i*844+452)%6752);
      if(!visible(x))continue;
      const deep=Math.min(Math.abs(x-1520),Math.abs(x+506));
      const y=594+11*Math.sin(i)+42*clamp(1-deep/480,0,1)-response*11;
      vessel(layer,x,y,boat.clock+i,night);
      hits.push({x,y,boat});
      if(response)ring(layer,x-50,y+4,8+(4-until+t)*19,response*.7);
    }
    if(night){
      layer.save();layer.globalCompositeOperation='source-atop';
      layer.globalAlpha=night*.32;layer.fillStyle='#101b34';layer.fillRect(v.left,268,v.width,402);
      layer.globalAlpha=night;
      for(const x of [-1980,-1190,-599,-228,121,339,509,741,887,1116,1278,1737,1858,2028,2450,2664,3022,3480,3780,4162]){
        if(visible(x))glow(layer,x,414,98,'#ff9d48',.16);
      }
      layer.restore();
      for(const {p:person,x,y} of hits){
        if(!person)continue;
        if(person.sprite===0&&person.id.startsWith('walker-')){
          glow(layer,x,y-20,35,'#ffac46',night*.46);
        }
      }
    }
    c.drawImage(layer.canvas,v.left,268,w/density,h/density);
    for(const r of ripples){
      const a=(t-r.time)/1.7;
      if(a<1)for(let i=0;i<3;i++)ring(c,r.x,r.y,3+45*a+i*5,.7*(1-a));
    }
  }
  // Walk the actual paint order backwards. Passers-by and boats are absent
  // from the shared renderer's resident-only hit list.
  function pick(x,y){
    return hits.findLast(h=>{
      if(h.boat)return Math.abs(h.x-x)<86&&y>h.y-(x<h.x-39?64:43)&&y<h.y+10;
      const size=h.stall?.size??h.p.h;
      return Math.abs(h.x-x)<(h.stall?size/2:Math.max(12,size*.26))&&y>h.y-size&&y<h.y+3;
    });
  }
  function react(hit,t){
    if(hit?.boat)hit.boat.until=t+4;
    if(hit?.p)people.attention.set(hit.p.id,t+4);
  }
  return {paint,twilight,pick,react};
}

import {scenes,sceneAt,viewAt,start,end,position,clamp,autoSpeed} from './inkwalk-route.js?v=3';
import {createPainter} from './inkwalk-painter.js?v=3';

const $=id=>document.getElementById(id);
const canvas=$('street'),seek=$('seek'),play=$('play');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const player={x:start,velocity:0,phase:0,facing:1,moving:false};
const input=window.ScrollMovement.createWalkInput();
let automatic=!reduced.matches,goal=null,drag=null,active=-1,time=0,last=0;
const labels=['晨光','线框','光网','版画','水彩','黏土','像素','暮色'];
const stops=scenes.map((s,i)=>{
  const button=document.createElement('button');
  button.textContent=labels[i];button.title=s.place+' · '+s.name;
  button.setAttribute('aria-label',button.title);button.onclick=()=>jump(s.focus);
  $('stops').append(button);return button;
});
seek.min=start;seek.max=end;
function resize(){
  const d=Math.min(devicePixelRatio,2,2200/innerWidth,2000/innerHeight);
  canvas.width=Math.max(1,Math.round(innerWidth*d));canvas.height=Math.max(1,Math.round(innerHeight*d));
}
function setAuto(value){
  automatic=value;goal=null;
  play.setAttribute('aria-pressed',String(value));
  play.title=value?'暂停行走':player.x===end?'重新出发':'自动行走';
  play.setAttribute('aria-label',play.title);
  if(!value){player.velocity=0;player.moving=false;}
}
function jump(x,walk=false){
  input.clear();
  x=clamp(x,start,end);
  const delta=x-player.x;
  player.facing=walk?Math.sign(delta)||player.facing:1;
  if(walk)player.phase+=Math.abs(delta)*.15;
  player.x=x;
  setAuto(false);
}
function toggle(){
  input.clear();
  if(player.x===end)jump(start);
  setAuto(!automatic);
}
function clean(){
  const hidden=document.body.classList.toggle('clean');
  for(const element of document.querySelectorAll('header,footer'))element.inert=hidden;
  if(hidden)canvas.focus({preventScroll:true});
}
function refresh(i){
  if(active!==i){
    active=i;
    $('number').textContent='其'+'一二三四五六七八'[i];
    $('place').textContent='万象长街 · '+scenes[i].place;
    $('name').textContent=scenes[i].name;
    stops.forEach((b,j)=>b.setAttribute('aria-current',String(i===j)));
    $('prev').disabled=i===0;$('next').disabled=i===scenes.length-1;
    canvas.dataset.scene=scenes[i].id;
  }
  const coordinate=Math.round(player.x);
  if(canvas.dataset.x===String(coordinate))return;
  canvas.dataset.x=String(coordinate);
  seek.value=coordinate;
  seek.style.setProperty('--progress',position(player.x)*100+'%');
  seek.setAttribute('aria-valuetext',scenes[i].place+' '+Math.round(position(player.x)*100)+'%');
}
function advance(dt,ready){
  const dir=input.direction||(automatic?1:0);
  const step=window.ScrollMovement.stepWalk(player.x,player.velocity,dt,{
    direction:dir,goal,speed:automatic?autoSpeed(player.x,ready):137,min:start,max:end
  });
  const delta=step.x-player.x;
  player.x=step.x;player.velocity=step.velocity;player.moving=Math.abs(delta)>.001;
  if(player.moving){player.phase+=Math.abs(delta)*.15;player.facing=Math.sign(delta);}
  if(step.arrived)goal=null;
  if(automatic&&player.x===end)setAuto(false);
}

$('prev').onclick=()=>jump(scenes[active-1].focus);
$('next').onclick=()=>jump(scenes[active+1].focus);
play.onclick=toggle;$('hide').onclick=clean;
seek.oninput=()=>jump(+seek.value,true);
const audio=document.querySelector('audio');
$('sound').onclick=async()=>{
  if(audio.paused){audio.volume=.45;await audio.play();}else audio.pause();
  $('sound').setAttribute('aria-pressed',String(!audio.paused));
};
const directions={ArrowLeft:-1,ArrowRight:1,KeyA:-1,KeyD:1};
addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.code in directions){
    e.preventDefault();
    if(!e.repeat){setAuto(false);input.press(e.code,directions[e.code],player.x,performance.now(),38);}
  }else if(!e.repeat){
    if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();toggle();}
    if(e.code==='Home'||e.code==='End'){e.preventDefault();jump(e.code==='Home'?start:end);}
    if(e.code==='KeyH'||(e.code==='Escape'&&document.body.classList.contains('clean')))clean();
  }
});
addEventListener('keyup',e=>{
  if(e.code in directions)goal=input.release(e.code,player.x,performance.now());
});
addEventListener('blur',()=>{input.clear();drag=null;last=0;});
document.addEventListener('visibilitychange',()=>last=0);
addEventListener('resize',resize);
const view=()=>viewAt(player.x,canvas.width/canvas.height);
canvas.onpointerdown=e=>{
  if(!e.isPrimary)return;
  canvas.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,origin:player.x,scale:view().width/innerWidth,moved:false};
};
canvas.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  const dx=e.clientX-drag.x;
  if(Math.abs(dx)>5)drag.moved=true;
  if(drag.moved)jump(drag.origin-dx*drag.scale,true);
};
canvas.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return;
  if(!drag.moved){
    if(document.body.classList.contains('clean'))clean();
    else{
      input.clear();setAuto(false);
      goal=clamp(view().left+e.clientX*drag.scale,start,end);
    }
  }
  drag=null;
};
canvas.onpointercancel=()=>drag=null;
canvas.addEventListener('wheel',e=>{
  if(e.ctrlKey)return;
  e.preventDefault();
  const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
  jump(player.x+delta*(e.deltaMode?16:1)*.65,true);
},{passive:false});

resize();setAuto(automatic);refresh(0);
createPainter(canvas).then(({paint,prepare,ready})=>{
  let waiting=null,notice=0,previous=null;
  function clearWait(){
    waiting=null;clearTimeout(notice);
    document.body.classList.remove('waiting');
    canvas.removeAttribute('aria-busy');
  }
  function waitForScene(scene){
    const key=scene.from+'-'+scene.to;
    if(waiting===key)return;
    clearWait();waiting=key;
    canvas.setAttribute('aria-busy','true');
    notice=setTimeout(()=>document.body.classList.add('waiting'),300);
    Promise.all([prepare(scene.from),prepare(scene.to)]).catch(error=>{
      if(waiting===key)showError(error);
    });
  }
  function tick(now){
    const dt=last?Math.min((now-last)/1000,.1):0;last=now;
    if(!waiting)advance(dt,ready);
    const scene=sceneAt(player.x);
    if(!ready.has(scene.from)||!ready.has(scene.to)){
      // Keep the last street alive while buffering, even after a resize.
      // A new seek can supersede this request.
      waitForScene(scene);
      if(previous&&!reduced.matches){
        time+=dt;
        paint(previous.player,previous.scene,time,dt);
      }
      requestAnimationFrame(tick);return;
    }
    if(waiting)clearWait();
    const elapsed=reduced.matches&&!player.moving?0:dt;
    time+=elapsed;
    paint(player,scene,time,elapsed);
    previous={player:{...player,moving:false,velocity:0},scene};
    refresh(scene.current);
    requestAnimationFrame(tick);
  }
  tick(performance.now());document.body.classList.add('ready');
  $('load').setAttribute('aria-hidden','true');
}).catch(showError);
function showError(error){
  console.error(error);
  document.body.classList.remove('ready','waiting');
  $('load').removeAttribute('aria-hidden');
  $('load').querySelector('span').textContent='画卷加载失败';
  const retry=$('load').querySelector('button');
  retry.hidden=false;retry.onclick=()=>location.reload();
}

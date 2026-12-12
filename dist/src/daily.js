import {start,end,clamp,stops,camera,nearest} from './daily-route.js';
import {createStreet} from './daily-painter.js';

const $=id=>document.getElementById(id);
const canvas=$('street'),seek=$('seek'),play=$('play'),speech=$('speech');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const input=window.ScrollMovement.createWalkInput();
const params=new URLSearchParams(location.search);
const initial=stops.find(s=>s.id===params.get('at'))||stops[0];
const p={x:initial.x,velocity:0,phase:0,facing:1,moving:false};
let street,auto=false,goal=null,drag=null,active=null,spot=null,focus=p.x,zoom=0;
let t=0,last=0,cue=0,night=0,target=0,requested=0,ripples=[],sound=false;
const controls=stops.map(s=>{
  const link=document.createElement('button'),action=document.createElement('button');
  link.textContent=s.short;link.title=s.name;link.onclick=()=>jump(s.x);
  const label=document.createElement('span');label.textContent=s.action;action.append(label);
  action.onclick=()=>interact(s);
  $('stops').append(link);$('actions').append(action);
  return {link,action,s};
});
seek.min=start;seek.max=end;
const view=()=>camera(p.x,canvas.width/canvas.height,focus,zoom);
function resize(){
  const scale=Math.min(devicePixelRatio,2,2400/innerWidth,2000/innerHeight);
  canvas.width=Math.round(innerWidth*scale);canvas.height=Math.round(innerHeight*scale);
}
function refresh(v){
  const here=spot||nearest(p.x);
  if(active!==here){
    active=here;
    $('name').textContent=here.name;
    $('prev').disabled=here===stops[0];$('next').disabled=here===stops.at(-1);
    for(const {s,link} of controls)link.setAttribute('aria-current',String(s===here));
    canvas.dataset.place=here.id;
  }
  const x=Math.round(p.x);
  if(canvas.dataset.x!==String(x)){
    canvas.dataset.x=x;seek.value=x;
    const progress=100*(x-start)/(end-start);
    seek.style.setProperty('--progress',progress+'%');
    seek.setAttribute('aria-valuetext',here.name+' '+Math.round(progress)+'%');
  }
  for(const {s,action} of controls){
    const left=(s.focus-v.left)/v.width*innerWidth;
    action.hidden=!!spot||left<0||left>innerWidth||!!drag?.moved;
    if(action.hidden)continue;
    action.style.left=clamp(left,53,innerWidth-53)+'px';
    action.style.top=(s.y-v.top)/v.height*100+'%';
  }
}
function dismiss(){
  spot=null;speech.hidden=true;
  delete canvas.dataset.action;
}
function setAuto(value){
  auto=value;goal=null;
  play.setAttribute('aria-pressed',String(auto));
  play.title=auto?'暂停行走':p.x===end?'重新出发':'自动行走';
  play.setAttribute('aria-label',play.title);
  if(!auto){p.velocity=0;p.moving=false;}
}
function stop(){
  dismiss();input.clear();setAuto(false);
}
function jump(x,walking=false){
  stop();zoom=0;
  x=clamp(x,start,end);
  if(walking)p.phase+=Math.abs(x-p.x)*.15;
  p.facing=walking?Math.sign(x-p.x)||p.facing:1;
  p.x=x;
}
function toggle(){
  input.clear();dismiss();
  if(p.x===end)jump(start);
  setAuto(!auto);
}
function say([speaker,dawn,dusk]){
  speech.querySelector('strong').textContent=speaker;
  speech.querySelector('span').textContent=target?dusk:dawn;
  speech.hidden=false;
}
function interact(s){
  stop();spot=s;cue=t;focus=s.focus;
  goal=s.x;p.facing=Math.sign(s.focus-s.x)||1;
  if(s.id==='gate')street.react(3360,440,t);
  canvas.dataset.action=s.id;
  say(s.lines);
  speech.querySelector('button').focus({preventScroll:true});
}
function clean(){
  const hidden=document.body.classList.toggle('clean');
  for(const element of document.querySelectorAll('header,footer,#actions,aside'))element.inert=hidden;
  canvas.focus({preventScroll:true});
}
function advance(dt){
  const step=window.ScrollMovement.stepWalk(p.x,p.velocity,dt,{
    direction:input.direction||(auto?1:0),goal,speed:auto?72:146,min:start,max:end
  });
  const delta=step.x-p.x;
  p.x=step.x;p.velocity=step.velocity;p.moving=Math.abs(delta)>.001;
  if(p.moving){p.phase+=Math.abs(delta)*.15;p.facing=Math.sign(delta);}
  if(step.arrived){
    goal=null;
    if(spot)p.facing=Math.sign(spot.focus-p.x)||1;
  }
  if(auto&&p.x===end)setAuto(false);
}
let notice;
function message(text){
  const box=$('message');box.textContent=text;box.hidden=!text;
  clearTimeout(notice);notice=setTimeout(()=>box.hidden=true,3500);
}
async function audio(){
  const track=target?$('evening'):$('morning');
  for(const a of document.querySelectorAll('audio'))if(a!==track||!sound)a.pause();
  $('sound').setAttribute('aria-pressed',String(sound));
  if(!sound)return;
  track.volume=target ? .24 : .45;
  try{await track.play();}catch(error){
    if(error.name==='AbortError')return;
    sound=false;$('sound').setAttribute('aria-pressed','false');message('声音未能播放，请再点一次');
  }
}
async function switchTime(value){
  requested=value;
  $('dusk').setAttribute('aria-busy',String(!!value));
  message('');
  if(value){
    const timer=setTimeout(()=>{if(requested)message('正在点灯…');},250);
    try{await street.twilight();}
    catch{if(requested)message('暮色加载失败，请再试一次');return;}
    finally{clearTimeout(timer);$('dusk').setAttribute('aria-busy','false');}
  }
  if(value!==requested)return;
  message('');target=value;
  $('dawn').setAttribute('aria-pressed',String(!target));
  $('dusk').setAttribute('aria-pressed',String(!!target));
  $('place').textContent=target?'暮色写实':'晨光写实';
  if(spot)say(spot.lines);
  if(sound)audio();
}
$('dawn').onclick=()=>switchTime(0);
$('dusk').onclick=()=>switchTime(1);
$('sound').onclick=()=>{sound=!sound;audio();};
$('hide').onclick=clean;play.onclick=toggle;
$('prev').onclick=()=>jump(stops[stops.indexOf(active)-1].x);
$('next').onclick=()=>jump(stops[stops.indexOf(active)+1].x);
seek.oninput=()=>jump(+seek.value,true);
speech.querySelector('button').onclick=()=>{dismiss();canvas.focus();};
const directions={ArrowLeft:-1,ArrowRight:1,KeyA:-1,KeyD:1};
addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||!street)return;
  if(e.code in directions){
    e.preventDefault();
    if(!e.repeat){dismiss();setAuto(false);input.press(e.code,directions[e.code],p.x,performance.now(),40);}
  }else if(!e.repeat){
    if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();toggle();}
    if(e.code==='Home'||e.code==='End'){e.preventDefault();jump(e.code==='Home'?start:end);}
    if(e.code==='KeyH'||(e.code==='Escape'&&document.body.classList.contains('clean')))clean();
    else if(e.code==='Escape')dismiss();
  }
});
addEventListener('keyup',e=>{
  if(e.code in directions&&input.direction)goal=input.release(e.code,p.x,performance.now());
});
addEventListener('blur',()=>{input.clear();drag=null;last=0;});
document.addEventListener('visibilitychange',()=>last=0);
addEventListener('resize',resize);
canvas.onpointerdown=e=>{
  if(!e.isPrimary)return;
  canvas.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,origin:p.x,v:view(),moved:false};
};
canvas.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  const dx=e.clientX-drag.x;
  if(Math.abs(dx)>5)drag.moved=true;
  if(drag.moved)jump(drag.origin-dx*drag.v.width/innerWidth,true);
};
canvas.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return;
  const {moved,v}=drag;drag=null;
  if(moved)return;
  if(document.body.classList.contains('clean'))return clean();
  if(!speech.hidden)return dismiss();
  const x=v.left+v.width*e.clientX/innerWidth,y=v.top+v.height*e.clientY/innerHeight;
  const action=stops.find(s=>Math.abs(s.focus-x)<90&&y>s.y-24&&y<485);
  if(action)return interact(action);
  if(y>550){ripples.push({x,y,time:t});return;}
  stop();
  const person=street.react(x,y,t);
  if(person){
    say(person.sprite===10?['小童','快看！河上来了艘船。','灯都亮了，我得回家了。']:['街坊','早啊！一块儿去赶集？','天暗了，沿河走可得看好脚下。']);
    cue=t;
  }else goal=clamp(x,start,end);
};
canvas.onpointercancel=()=>drag=null;
canvas.addEventListener('wheel',e=>{
  if(e.ctrlKey)return;
  e.preventDefault();
  const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
  jump(p.x+delta*(e.deltaMode?16:1)*.75,true);
},{passive:false});

function tick(now){
  const dt=last?clamp((now-last)/1000,0,.1):0;last=now;
  advance(dt);
  const elapsed=reduced.matches&&!p.moving&&!spot&&speech.hidden&&!ripples.length?0:dt;
  t+=elapsed;
  if(!spot&&!speech.hidden&&t-cue>4)dismiss();
  const approach=(a,b,speed)=>reduced.matches?b:a+clamp(b-a,-dt*speed,dt*speed);
  zoom=approach(zoom,spot?1:0,1.65);
  night=approach(night,target,.85);
  ripples=ripples.filter(r=>t-r.time<1.7);
  const v=view();
  street.paint(v,p,t,elapsed,night,spot,t-cue,ripples);
  refresh(v);
  requestAnimationFrame(tick);
}
resize();setAuto(false);refresh(view());
createStreet(canvas).then(async result=>{
  street=result;
  await switchTime(params.get('time')==='dusk'?1:0);
  night=target;
  tick(0);document.body.classList.add('ready');
  $('load').setAttribute('aria-hidden','true');
}).catch(error=>{
  console.error(error);
  $('load').querySelector('span').textContent='街景加载失败';
  const retry=$('load').querySelector('button');
  retry.hidden=false;retry.onclick=()=>location.reload();
});

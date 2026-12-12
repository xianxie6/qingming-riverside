// Street coordinates are shared with the original ScrollPopulation and ScrollWorld.
export const scenes=[
  {id:'dawn',name:'晨光写实',place:'西郊水磨',at:-2102,focus:-1830,left:-2172,width:1460,cast:'human'},
  {id:'wire',name:'数字线框',place:'陶坊',at:-1520,focus:-1190},
  {id:'flow',name:'流光织网',place:'果蔬市',at:-870,focus:-460},
  {id:'print',name:'蓝金版画',place:'柳岸',at:-150,focus:140,left:-750,width:1920},
  {id:'wash',name:'清透水彩',place:'沿河茶市',at:500,focus:800,left:-40,width:1860},
  {id:'clay',name:'黏土定格',place:'虹桥',at:1190,focus:1520,left:610,width:2100,cast:'doll'},
  {id:'pixel',name:'像素街机',place:'东岸布市',at:2110,focus:2620,left:1520,width:2200,cast:'sprite'},
  {id:'dusk',name:'暮色写实',place:'城门货市',at:3120,focus:3430,left:2520,width:1824,cast:'human'}
];
export const start=scenes[0].at, end=4279;
export const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
export const position=x=>clamp((x-start)/(end-start),0,1);

const radius=68;
// Give pending art a little more travel time on a slow connection. Keep
// moving toward the boundary so an actual failure can still surface there.
export function autoSpeed(x,ready){
  const next=scenes.findIndex((s,i)=>i>0&&s.at>x&&!ready.has(i));
  if(next<0)return 104;
  return clamp((scenes[next].at-radius-x)/4,19,104);
}

// Sample the same wipe in either direction. No timer or mode history is involved.
export function sceneAt(x){
  const i=scenes.findLastIndex(s=>s.at<=x+radius);
  if(i<=0)return {from:0,to:0,mix:0,current:0};
  const u=clamp((x-scenes[i].at+radius)/(2*radius),0,1);
  if(u>=1)return {from:i,to:i,mix:0,current:i};
  return {from:i-1,to:i,mix:u*u*(3-2*u),current:u<.5?i-1:i};
}
export function viewAt(x,aspect){
  // The overlap on each side of a plate must cover half a viewport plus the wipe.
  const width=Math.min(940,724*aspect),height=width/aspect;
  return {left:clamp(x-width/2,-2172,4344-width),top:clamp(394-height*.5,0,724-height),width,height};
}

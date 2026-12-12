import {start,end,clamp} from './inkwalk-route.js?v=3';
export {start,end,clamp};
export const districts=['west','center','east'];

// A stop has a place for the traveler to stand and a separate point of interest.
// Cue times refer to the local clocks of the vignettes in ScrollLife.
export const stops=[
  {id:'mill',name:'西郊水磨',short:'水磨',x:-1812,focus:-1596,y:316,action:'开水闸',
    lines:['磨坊伙计','头一袋麦子到了。放水咯！','再磨完这半袋，明早就能给饼铺送去。']},
  {id:'pottery',name:'陶坊',short:'陶坊',x:-1292,focus:-1180,y:348,action:'看新陶',cue:7,
    lines:['陶工','还烫手呢。挪到架子上，晾一晾。','灯下看不清釉色，明早再来挑一只吧。']},
  {id:'produce',name:'果蔬市',short:'菜市',x:-390,focus:-328,y:340,action:'买把青菜',cue:8,
    lines:['菜贩','刚从西郊挑来的，菜叶上还挂着露水。','这几棵也捎上吧，省得我再挑回去了。']},
  {id:'willow',name:'柳岸',short:'柳岸',x:68,focus:0,y:319,action:'摇落柳叶',
    lines:['行人','慢些，柳叶上的水要落你一身了。','风一吹，水里的灯影就散了。']},
  {id:'tea',name:'沿河茶市',short:'茶市',x:724,focus:777,y:327,action:'添碗茶',cue:3,
    lines:['茶博士','第一壶水刚开。客官，临河还有个空座。','再添一碗？等桥上人少些再走。']},
  {id:'children',name:'桥头巷口',short:'巷口',x:1016,focus:1100,y:357,action:'看滚铁环',cue:3,
    lines:['小童','帮我看着，今儿我要一口气滚到桥头！','再来一趟，就一趟！娘在桥那头等我呢。']},
  {id:'bridge',name:'虹桥',short:'虹桥',x:1495,focus:1520,y:285,action:'招呼船家',
    lines:['船夫','借过，借过！满船的米要赶早市。','末一趟了。过了桥，我也该回家吃饭了。']},
  {id:'cloth',name:'东岸布市',short:'布市',x:2440,focus:2508,y:319,action:'展开布匹',cue:8,
    lines:['布商','朝亮处看，这一匹经纬最匀。','趁天还没黑透，再比一比这两样青。']},
  {id:'gate',name:'城门',short:'城门',x:3350,focus:3402,y:277,action:'问路',
    lines:['行脚客','往东走，过了那排货架，便是卸货的码头。','找茶铺？沿河往西，过了虹桥，看那幢亮灯的二层楼。']},
  {id:'freight',name:'河埠货栈',short:'货栈',x:3864,focus:3938,y:340,action:'看交货',cue:7,
    lines:['脚夫','劳驾让个道，船上还有两包没卸。','账上十二包，连这包正好。收工！']}
];
export function nearest(x){
  return stops.reduce((a,b)=>Math.abs(x-b.x)<Math.abs(x-a.x)?b:a);
}
export function camera(x,aspect,focus=x,zoom=0,close=null){
  const full=Math.min(724,Math.max(590,1320/aspect));
  const target=close?Math.min(full,Math.max(close==="fish"?324:222,164/aspect)):full*.6;
  const height=full+(target-full)*zoom;
  const width=Math.min(6516,height*aspect),h=width/aspect;
  const bias=clamp((480-width)*.49,0,width*.36)*clamp(1-Math.abs(x+1812)/400,0,1);
  const center=x+bias+(focus-x-bias)*zoom;
  return {left:clamp(center-width/2,-2172,4344-width),top:clamp(348+zoom*(close==="fish"?132:close?100:82)-h/2,0,724-h),width,height:h};
}

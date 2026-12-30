import {perform,notes} from './daily-performers.js';
import {windAt} from './daily-air.js?v=5';

// Each 512px cell holds one complete person and their equipment. Dimensions
// below are street units, so seated figures keep a natural head size.
const cast={
  buns:{cell:0,size:69,side:-1,action:'看出笼',do:'拿个热包子',again:'再拿一个',
    lines:['蒸饼娘子','刚揭的笼，葱香都飘到对岸去了。','灶里还埋着炭，给你捂着一个呢。'],
    reply:'托着底儿拿，小心汤汁烫手。'},
  fish:{cell:1,size:52,side:1,action:'看补网',do:'撒一把鱼食',again:'再撒一把',
    lines:['老渔翁','别踩着网线。瞧，石阶底下都是小鱼。','水一静，那群小鱼就又游回来了。'],
    reply:'往水面瞧，连那条红尾巴也来了。'},
  flowers:{cell:2,size:73,side:1,action:'逛花车',do:'簪一朵花',again:'换一朵',
    lines:['卖花娘子','清早才剪的牡丹，给你簪在帽边可好？','收摊前挑一朵吧，花在灯下也好看。'],
    reply:'别动，就簪这儿。过桥风大，记得扶一扶。'},
  grain:{cell:3,size:61,side:1,action:'看装粮',do:'撒麦喂雀',again:'再喂一次',
    lines:['运粮人','车还没停稳，檐下那几只就来讨麦子了。','麻袋都扎紧了，地上还剩一小把麦。'],
    reply:'嘘，站着别动。它们认得这辆车。'},
  music:{cell:4,size:57,side:1,action:'听琵琶',do:'点一曲 ♫',again:'再听一曲 ♫',
    lines:['琵琶客','等人呢？坐下听一段，耽误不了你多久。','河边风小了，这会儿弹，桥那头都听得见。'],
    reply:'这一段，学的是篙尖拨水的声音。'},
  light:{cell:5,size:74,side:-1,action:'挑花灯',do:'接过花灯',again:'归还花灯',
    lines:['制灯娘子','昨夜糊好的灯，拎起来试试轻重？','天黑了，提一盏灯走吧，桥上石阶滑。'],
    reply:'慢些走，灯穗可别绊在栏杆上。'}
};
export const stalls=[
  ['grain',-1870],['fish',-506],['buns',158],['music',432],['flowers',1212],
  ['light',1796],['flowers',2740],['light',3184],['grain',3704]
].map(([kind,at])=>{
  const person=cast[kind],x=at+person.side*54;
  return {...person,kind,at,id:kind+'@'+at,x,focus:(x+at)/2,y:471-person.size-37};
});

export function greeting(p){
  if(p.layer==='bridge')return ['桥上行人','看，那条船赶得上头一拨早市。','站这儿，正好看见两岸的灯。'];
  if(p.sprite===10)return ['小童','慢些走，等我追上你！','娘说，等灯笼亮起来就得回家。'];
  if(p.id.startsWith('walker-'))return [
    ['赶路人','让一让，茶铺的头一壶水该开了。','桥上起风了，把衣襟拢一拢。'],
    ['书生','昨儿在桥边落了本书，你可见过？','书找回来了，原来落在茶铺了。'],
    ['采买人','你瞧见卖花的车了吗？我想挑枝牡丹。','晚了一步，没买到那枝白牡丹。'],
    ['挑夫','刚卸的梨，担子压得肩头发酸。','空筐轻得很，赶得上回去吃饭。']
  ][p.sprite];
  if(p.role==='work')return ['伙计','趁着日头好，先把手头这点活做完。','再收拾一下，铺子就要上板了。'];
  if(p.role==='drink'||[6,7,8].includes(p.sprite))return ['茶客','这边有空凳，坐下歇歇脚。','再坐一会儿，等桥上那盏灯亮。'];
  if(p.role==='trade'||p.role==='serve')return ['店家','挑好了叫我，给你拿张纸包上。','收摊了，明儿赶早再来。'];
  return ['街坊','早啊！一块儿去赶集？','天暗了，沿河走可得看好脚下。'];
}

// Short, original pentatonic phrases. Excite a separate damped delay line
// for each pluck, including a pair of closely spaced tremolo notes.
let audio,playing;
export function playLute(evening){
  audio??=new AudioContext();
  audio.resume();
  playing?.disconnect();
  playing=audio.createGain();playing.gain.value=.23;playing.connect(audio.destination);
  const melody=evening?[9,7,4,2,4,4,2,0,-3,0]:[0,4,7,9,12,12,9,7,4,7];
  const now=audio.currentTime;
  melody.forEach((note,i)=>{
    const length=Math.round(audio.sampleRate/(261.63*2**(note/12)));
    const buffer=audio.createBuffer(1,audio.sampleRate*1.6,audio.sampleRate);
    const data=buffer.getChannelData(0);
    for(let j=0;j<length;j++)data[j]=Math.random()*2-1;
    for(let j=length;j<data.length;j++)data[j]=.492*(data[j-length]+data[j-length+1]);
    const s=audio.createBufferSource();s.buffer=buffer;s.connect(playing);
    s.start(now+notes[i]);
  });
}
export function quietLute(){playing?.disconnect();}

const tau=Math.PI*2;
const limit=n=>Math.max(0,Math.min(1,n));
function dot(c,x,y,rx,ry,color,angle=0){
  c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);c.fillStyle=color;c.fill();
}

function feed(c,x,y,s,water){
  c.save();
  const target=water?575:482;
  for(let i=0;i<24;i++){
    const u=limit((s-i*.009)/(water?.84:.56));
    if(u===0)continue;
    const a=water?Math.sin(i*49)*36:Math.sin(i*43)*27;
    c.globalAlpha=limit(1-(s-(water?.95:1.8+i*.12))*4);
    dot(c,x+38+(a-38)*u,y+(target+Math.sin(i)*3-y)*u*u-63*u*(1-u),.95,.55,'#ffd592',i+u*6);
  }
  for(let i=0;i<5;i++){
    const u=s-.32-i*.19;
    if(u<=0||u>5.1)continue;
    c.globalAlpha=limit(u*3)*limit((5.1-u)*2);
    const approach=limit(1-u/1.1)**2,leave=limit((u-3.7)/1.4)**2;
    const side=i%2?1:-1;
    c.save();
    c.translate(x+(i-2)*11+side*(approach+leave)*65,target+Math.sin(i*2)*3);
    if(water){
      c.translate(4*Math.sin(u*4+i),12*(approach+leave)+2*Math.cos(u*4+i));
      c.rotate(.8*Math.sin(u*3+i));
      c.globalAlpha*=.68;
      const tail=i===2?'#d46c36':'#60533a';
      dot(c,0,0,8,2.1,i===2?'#e89e51':'#948361');
      dot(c,1,-.6,5,.5,'#ffeaba');
      dot(c,-9,Math.sin(u*18)*1.3,3,1.8,tail,Math.sin(u*18)*.5);
      dot(c,6,0,.7,.5,'#33241c');
      const r=(u*.88+i*.3)%1;
      c.rotate(-.8*Math.sin(u*3+i));
      c.globalAlpha*=1-r;
      c.beginPath();c.ellipse(0,0,2+18*r,.8+3*r,0,0,tau);
      c.strokeStyle='#fff1cb';c.lineWidth=.7;c.stroke();
    }else{
      const flight=approach+leave;
      c.scale(-side,1);
      dot(c,0,0,5,1,'#301e1780');
      c.translate(0,-3-flight*54);
      dot(c,-4,0,4,.8,'#473325',.32);
      dot(c,0,0,4.2,2.7,'#b7946a');
      dot(c,-1,-1,3.8,1.8,'#584132',-.28);
      const peck=Math.sin(12*u+i)>0&&!flight?2.5:0;
      dot(c,3,-1.8+peck,2.1,2.2,'#624635');
      dot(c,3.7,-2+peck,.45,.45,'#141814');
      dot(c,5.5,-1.6+peck,1.1,.48,'#271f1a',peck*.4);
      if(flight)dot(c,-1,-1,6,1.7,'#463529',Math.sin(u*30));
    }
    c.restore();
  }
  c.restore();
}

export function drawStall(c,atlas,stall,t,night,state,steam,glow,people){
  const {cell,size,kind,at:x}=stall;
  // Register the lowest shoe / wheel, not the edge of the transparent cell.
  const baseline=[492,480,489,500,497,500][cell];
  const top=480-size*baseline/512,left=x-size/2;
  const active=state.event===stall,age=t-state.since;
  const wind=windAt(x,t);
  const grip=perform(c,atlas,stall,people,left,top,t,active?age:-1,wind);
  if(kind==='buns'){
    steam(c,x-7,top+25,t);
    if(active&&age<3)steam(c,x-11,top+25,t*1.6);
  }
  if(kind==='light'&&state.lamp!==stall){
    hangingLight(c,atlas,grip[0],grip[1],14.5,.09*Math.sin(t*2.8+x)-.105*wind,t,night,glow);
  }
  if(!active)return;
  if(kind==='fish'||kind==='grain')feed(c,x,445,age,kind==='fish');
  if(kind==='flowers'&&age<3){
    for(let i=0;i<14;i++){
      const u=limit((age-i*.055)/1.9);
      c.save();c.globalAlpha=Math.sin(Math.PI*u);
      dot(c,x+12+u*(24+18*Math.sin(i))+Math.sin(u*8+i)*7,430+u*47-14*Math.sin(u*Math.PI),1.9,.95,i%2?'#f5a8ad':'#fff2cb',u*10+i);
      c.restore();
    }
  }
}
function hangingLight(c,atlas,x,y,width,swing,t,night,glow){
  c.save();c.translate(x,y);c.rotate(swing);
  c.drawImage(atlas,1128,590,99,201,-width/2,0,width,width*2.03);
  const a=(.32+.68*night)*(.93+.06*Math.sin(t*9)+.03*Math.cos(t*14));
  c.globalCompositeOperation='lighter';
  glow(c,0,width,32,'#ff6c1b',a*.48);glow(c,0,width,9,'#ffe992',a*.85);
  c.restore();
}
export function accessories(c,atlas,p,y,hand,t,night,state,glow){
  const {lamp,flower,event,since}=state;
  const age=t-since;
  if(lamp){
    const swing=Math.sin(p.moving?p.phase:t*2.6)*(p.moving?.18:.055)-.068*windAt(p.x,t);
    hangingLight(c,atlas,hand.x,hand.y-1,12,swing,t,night,glow);
  }
  if(flower){
    c.save();c.translate(p.x-p.facing*3,y-65);
    c.beginPath();c.arc(0,0,4.6,0,tau);c.clip();
    const [x,b]=flower===1?[1314,116]:[1425,185];
    c.drawImage(atlas,x-30,b-30,60,60,-5,-5,10,10);c.restore();
  }
  if(event?.kind==='buns'&&age<4){
    const u=limit(age/.65);
    const x=(event.at-7)*(1-u)+hand.x*u,b=433*(1-u)+(hand.y-4)*u-12*Math.sin(u*Math.PI);
    c.save();c.globalAlpha=limit((4-age)*2);
    const g=c.createRadialGradient(x+1,b-2,0,x,b,5);
    g.addColorStop(0,'#fffdf1');g.addColorStop(1,'#b59269');
    dot(c,x,b,4.6,3.6,g);dot(c,x,b-3,1.3,.75,'#eee1ba');c.restore();
  }
}

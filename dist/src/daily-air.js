// Coordinates in the stitched street, before the camera transform.
// Mouth, rise, initial radius, downwind travel, night registration offset.
export const chimneys=[
  [-1172,193,123,10,112,0,0],
  [1523,265,83,2.3,42,0,0],[1539,278,44,1.4,14,0,0],
  [1624,290,87,3.1,36,2,0],
  [2585,182,85,4,22,0,0],[2698,205,75,2.4,-14,0,0],
  [3931,163,89,4.6,59,17,2],[4091,269,109,3.6,49,2,-2]
];
const suns=[[-159,48],[2104,87],[4323,84]];
const lamps=[[-1782,349],[-1503,348],[-1394,344],[-1148,343],[-1047,356],[-680,380],[-224,367],
  [121,367],[250,363],[516,246],[893,245],[1025,372],[1190,371],[1320,370],[1810,373],[1842,374],[2000,373],[2020,386],
  [2357,344],[2557,356],[2715,349],[2943,347],[3098,357],[3372,366],[3785,355],[4034,349],[4250,353]];
const {sin,cos,PI}=Math;
const limit=x=>Math.max(0,Math.min(1,x));
function random(seed){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
}
function surface(w,h){
  const s=document.createElement('canvas');s.width=w;s.height=h;return s.getContext('2d');
}
// Wind moves along the quay. A stronger gust bends the branch first and
// arrives at the dangling twigs and smoke higher up a moment later.
export function windAt(x,t){
  const q=t-x*.0043;
  return .32+.58*sin(q*1.47)+.38*sin(q*2.28+.9)+.21*sin(q*3.93+x*.013);
}

// Reduce baked highlights just inside each old plume. Estimate the air
// behind it from both edges and preserve the high-frequency roof detail.
export function clearPlumes(c,night){
  const patches=[];
  for(const [x,y,rise,r,dx,ox,oy] of chimneys){
    const cx=x+2172+night*ox,cy=y+night*oy;
    const half=Math.ceil(Math.abs(dx)+r*3+rise*.54);
    const pixels=c.getImageData(cx-half,cy-rise,2*half,rise);
    const d=pixels.data,original=d.slice();
    for(let j=0;j<rise;j++){
      const u=1-j/rise,mid=half+dx*u*(.62+.38*u);
      const radius=r*1.85+u*rise*.36;
      const at=i=>(j*2*half+Math.round(i))*4;
      const a=at(mid-radius-1),b=at(mid+radius+1);
      const base=[0,0,0];
      for(let dy=-9;dy<=9;dy++){
        const offset=(Math.max(0,Math.min(rise-1,j+dy))-j)*8*half;
        for(let k=0;k<3;k++)base[k]+=(original[a+offset+k]+original[b+offset+k])*(10-Math.abs(dy))/200;
      }
      for(let i=Math.ceil(mid-radius);i<mid+radius;i++){
        const k=at(i);
        const weight=limit((1-Math.abs(i-mid)/radius)*1.75)*limit((1-u)*3);
        const bright=limit((d[k+1]-base[1]-3)/38);
        const opacity=weight*bright*.79;
        for(let n=0;n<3;n++)d[k+n]+=(base[n]-d[k+n])*opacity;
      }
    }
    patches.push([pixels,cx-half,cy-rise]);
  }
  // Collect the disjoint patches before writing, avoiding repeated GPU sync.
  for(const patch of patches)c.putImageData(...patch);
}

// Cached turbulent density fields. Rotate each eddy independently while
// transporting it along the wind sampled at its emission time.
function eddy(seed,cool){
  const c=surface(96,96),pixels=c.createImageData(96,96),rand=random(seed);
  const waves=Array.from({length:15},(_,i)=>{
    const f=2+i*.98,a=rand()*PI;
    return [f*cos(a),f*sin(a),rand()*6,1/(i+3)];
  });
  for(let j=0;j<96;j++)for(let i=0;i<96;i++){
    const x=i/48-1,y=j/48-1;
    let value=.56;
    for(const [u,v,p,w] of waves)value+=w*sin(u*x+v*y+p);
    const a=limit(1-x*x-y*y)**2*limit(value);
    pixels.data.set(cool?[189,211,243,255*a]:[255,248,230,255*a],(j*96+i)*4);
  }
  c.putImageData(pixels,0,0);return c.canvas;
}
function plume(c,clouds,t,night,x,y,h,r,drift){
  const life=h/24,wind=windAt(x,t),count=27;
  c.save();c.imageSmoothingQuality='medium';
  for(let i=0;i<count;i++){
    const age=(t/life+i/count+3)%1;
    const time=t-life*age;
    const a=age*(.7+.3*age);
    const w=r*(.75+age)+h*.23*a;
    const bend=windAt(x,time)*.15+wind*.09;
    const px=x+a*(drift+h*bend)+w*.43*sin(time*4+x+a*4);
    const py=y-h*a-w*.18*cos(time*5+x);
    c.save();c.translate(px,py);c.rotate(time*1.85+age*8+x);
    c.globalAlpha=(1-.3*night)*(.57+.15*sin(time*3.1+x))*(1-age)**1.55;
    c.drawImage(clouds[i%3],-w,-w*1.38,2*w,2.76*w);
    c.restore();
  }
  c.restore();
}

// World-space crown boundaries. Select only foliage within these ellipses,
// using the actual daylight colors to keep new leaves off eaves and walls.
const crowns=[
  [-2100,248,122,95],[-1938,245,138,84],[-1497,156,191,110],[-1260,120,153,105],
  [-1087,209,169,107],[-665,197,158,90],[-417,128,173,87],[-158,131,144,122],
  [50,133,211,129],[460,201,116,77],[1045,216,187,127],[1384,267,119,101],
  [1767,290,131,86],[2050,153,201,80],[2030,269,94,84],
  [2415,221,169,137],[2780,209,128,93],[3117,176,95,89],[3703,201,190,126],
  [4032,207,85,77],[4238,155,185,96]
];
function foliage(dawn){
  const sample=surface(3258,200);sample.drawImage(dawn,0,0,6516,400,0,0,3258,200);
  const data=sample.getImageData(0,0,3258,200).data,rand=random(8137),sprays=[];
  for(const [cx,cy,rx,ry] of crowns){
    for(let j=0;j<125;j++){
      const u=rand()*2-1,v=rand()*2-1;
      if(u*u+v*v>1)continue;
      const x=cx+rx*u,y=cy+ry*v;
      if(x<-2165||x>4336||y<8||y>389)continue;
      const k=(Math.floor(y/2)*3258+Math.floor((x+2172)/2))*4;
      const [r,g,b]=[data[k],data[k+1],data[k+2]];
      if(g<b+19||g<r*.84||g<53)continue;
      sprays.push({x,y,phase:rand()*6,tilt:rand()*2.7-1.35,len:10+rand()*14,
        day:'rgb('+r+' '+g+' '+b+')',night:g>145?'#536144':'#152f32'});
    }
  }
  return sprays;
}
function leaf(c,x,y,len,angle,tilt){
  c.beginPath();c.ellipse(x,y,len,len*(.09+.3*Math.abs(cos(tilt))),angle,0,PI*2);c.fill();
}
function canopy(c,sprays,v,t,night){
  c.save();
  for(const {x,y,len,tilt,phase,day,night:shade} of sprays){
    if(x<v.left-30||x>v.left+v.width+30||y<v.top-20)continue;
    const gust=windAt(x,t-phase*.08),flutter=sin(phase+t*5.4);
    const angle=tilt+gust*.32+.06*flutter;
    const dx=len*sin(angle),dy=-len*cos(angle);
    c.fillStyle=night>.5?shade:day;
    c.globalAlpha=(.62+.22*flutter)*Math.abs(1-2*night);
    for(let i=0;i<5;i++){
      const a=i*.18+.3,side=i%2?1:-1;
      leaf(c,x+a*dx+side*1.8,y+a*dy,len*.188,angle+side*.66+flutter*.19,t*3+phase+i);
    }
  }
  // Pendulous willow sprays have a flexible tip and a fixed root.
  if(v.left<320&&v.left+v.width>-320){
    for(let i=0;i<49;i++){
      const x=-262+i*11+6*sin(i*4),y=107+51*cos(i*8.8);
      const length=130+91*(.5+.5*sin(i*34));
      let px=x,py=y;
      c.globalAlpha=.68;c.fillStyle=night>.5?'#303f25':i%2?'#8c9037':'#59681f';
      c.strokeStyle=c.fillStyle;c.lineWidth=.64;
      for(let j=0;j<18;j++){
        const a=j/18,angle=.11*sin(i*2+a*5)+windAt(x,t-a*.8)*(.025+a*.19);
        const nx=px+sin(angle)*length/18,ny=py+cos(angle)*length/18;
        c.beginPath();c.moveTo(px,py);c.lineTo(nx,ny);c.stroke();
        leaf(c,nx+(j%2?2:-2),ny,6.5,PI*.5-angle+(j%2?.45:-.45),t*3+i+j);
        px=nx;py=ny;
      }
    }
  }
  c.restore();
}

function beam(){
  const c=surface(144,512);
  const grad=c.createLinearGradient(0,0,0,512);
  for(const [y,a] of [[0,0],[.09,.87],[.36,1],[.68,.57],[1,0]])grad.addColorStop(y,'rgba(255,215,139,'+a+')');
  c.fillStyle=grad;c.fillRect(0,0,144,512);
  const mask=surface(144,512);
  for(let y=0;y<512;y++){
    const w=9+y*.12,g=mask.createLinearGradient(72-w,0,72+w,0);
    for(const [x,a] of [[0,0],[.23,.45],[.5,1],[.77,.45],[1,0]])g.addColorStop(x,'rgba(0,0,0,'+a+')');
    mask.fillStyle=g;mask.fillRect(0,y,144,1);
  }
  c.globalCompositeOperation='destination-in';c.drawImage(mask.canvas,0,0);
  return c.canvas;
}
function sunbeams(c,ray,x,y,t,day,glow){
  const wind=windAt(x,t);
  c.save();c.globalCompositeOperation='screen';c.translate(x,y);
  glow(c,0,0,125,'#ffce70',day*(.18+.095*wind));
  glow(c,0,0,31,'#fff3bb',day*(.56+.28*wind));
  for(let i=0;i<10;i++){
    const phase=i*4.13+x,shaft=.52+i*.059+.034*wind+.02*sin(t*1.4+phase);
    const w=[114,28,53,17,89][i%5],h=364+143*sin(phase);
    c.save();c.rotate(shaft);
    c.globalAlpha=day*(.105+.092*sin(t*1.67+phase+wind*.8));
    c.drawImage(ray,-w/2,0,w,h);c.restore();
  }
  c.restore();
}
function drift(c,v,t,night,glow){
  c.save();
  // Deterministic motes fade before wrapping, including when panning back.
  for(let i=0;i<520;i++){
    const base=-2190+12.62*i;
    if(base<v.left-160||base>v.left+v.width+40)continue;
    const a=(t*(.067+.021*cos(i))+i*.618)%1;
    const x=base+83*a+13*sin(i+a*8),y=81+340*(.5+.5*sin(i*63))+a*61+sin(t+i)*5;
    const pulse=sin(a*PI)*(.56+.44*cos(2*t+i));
    if(y<v.top||y>492)continue;
    c.globalAlpha=pulse*(1-.74*night);
    c.fillStyle='#fff3bf';c.beginPath();c.arc(x,y,.6+.65*Math.abs(sin(i)),0,PI*2);c.fill();
    if(pulse>.79)glow(c,x,y,4,'#ffd88a',.4);
  }
  for(const [x,y] of crowns){
    if(x<v.left-220||x>v.left+v.width+40)continue;
    for(let i=0;i<3;i++){
      const p=x*.727+i*2.41;
      const a=(t*.102+p%1+2)%1;
      c.globalAlpha=sin(PI*a)*(.78-.34*night);
      c.fillStyle=night>.5?'#7d763b':i===1?'#9a9c3b':'#ccb64e';
      leaf(c,x+51*sin(p)+138*a+19*sin(a*15+p),y+28*sin(i)+a*(472-y)+6*sin(a*32),4.3,a*16+p,t*4+i);
    }
  }
  c.restore();
}

export function createAir(dawn,glow){
  const sprays=foliage(dawn),ray=beam();
  const clouds=[false,true].map(n=>[56,81,32].map(seed=>eddy(seed,n)));
  return function air(c,v,t,night){
    const inView=(x,r)=>x+r>v.left&&x-r<v.left+v.width;
    const day=1-night;
    if(v.top<335){
      for(const [x,y,h,r,dx,ox,oy] of chimneys){
        if(!inView(x,140)||v.top>y)continue;
        plume(c,clouds[night>.5?1:0],t,night,x+ox*night,y+oy*night,h,r,dx);
      }
      canopy(c,sprays,v,t,night);
      if(day)for(const [x,y] of suns)if(inView(x,530))sunbeams(c,ray,x,y,t,day,glow);
    }
    if(day){
      c.save();c.globalCompositeOperation='screen';
      for(let i=0;i<130;i++){
        const x=-2170+i*50;
        if(!inView(x,110)||(x>1260&&x<1730))continue;
        const w=windAt(x,t);
        c.save();c.translate(x+13*w,469+6*cos(i*3.5));c.rotate(-.094);c.scale(1,.12);
        glow(c,0,0,57+16*sin(i),'#ffe0a0',day*(.16+.105*w));c.restore();
      }
      c.restore();
    }
    if(night)for(const [x,y] of lamps){
      if(!inView(x,70))continue;
      const fire=.72+.14*sin(3.5*t+x)+.11*sin(7.2*t-x)+.06*windAt(x,t);
      glow(c,x,y,52,'#ff8524',night*.36*fire);
      for(let i=0;i<8;i++){
        const py=568+13*i+5*sin(x+i);
        c.save();c.translate(x+8*sin(t*2+py),py);c.scale(1,.09);
        glow(c,0,0,16+8*cos(t*2+i),'#ff993d',night*fire*(.21+.15*sin(t*3+i)));c.restore();
      }
    }
    drift(c,v,t,night,glow);
  };
}

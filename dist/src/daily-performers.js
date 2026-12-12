// Bone pivots in 512px atlas cells. The hands of the steamer vendor and
// lamp maker carry rigid props. Each shares its wrist transform with the prop.
// [pivot x/y, influence center x/y, horizontal and vertical radii]
const rigs=[
  {neck:[320,117,314,53,80,79],arm:[286,112,196,111,113,84],grip:[182,121]},
  {neck:[251,160,259,94,136,92],arm:[154,224,224,223,101,73],other:[366,249,342,222,60,72]},
  {neck:[139,99,152,56,69,77],arm:[144,201,213,166,89,48],other:[174,133,237,125,66,39]},
  {neck:[254,107,284,77,74,76],arm:[213,174,275,219,92,69],other:[280,179,315,206,58,54]},
  {neck:[245,105,235,76,63,76],arm:[167,214,236,222,71,50],other:[364,169,334,110,47,60]},
  {neck:[307,84,320,38,73,69],arm:[277,151,236,117,74,67],grip:[154,76]}
];
const {sin,cos,PI}=Math;
const clamp=n=>Math.max(0,Math.min(1,n));
const smooth=n=>{const u=clamp(n);return u*u*(3-2*u);};
export const notes=[0,.35,.52,.88,1.38,1.46,1.82,2.15,2.38,2.94];
function gesture(stall,t,age,wind){
  const beat=t+stall.at*.013;
  const cycle=beat*(1.1+stall.cell*.17);
  const engage=age>=0&&age<3?sin(age*PI/3):0;
  const lift=age>=0&&age<1.6?sin(age*PI/1.6):0;
  let head=.067*sin(cycle)+.036*sin(beat*3.4),arm=0,other=0;
  switch(stall.kind){
    case 'buns':
      arm=.046+.106*sin(1.85*beat)+.11*lift;
      head-=arm*.44;break;
    case 'fish':
      arm=-.035+.093*sin(beat*3.8)+.028*sin(beat*7.6);
      other=-arm*.62;head+=arm*.5-.13*engage;break;
    case 'flowers':
      arm=.132*sin(2.36*beat)-.12*lift;
      other=.092*sin(beat*2.36+.9);head+=.055*sin(beat*2)-.12*engage;break;
    case 'grain':
      arm=-.19*(.5+.5*sin(beat*2.8))**2+.035*sin(beat*5.6);
      other=arm*.46;head+=arm*.56;break;
    case 'music':
      arm=.087*sin(beat*10)+.065*sin(beat*5);
      if(age>=0&&age<3.3){
        arm=0;
        for(const note of notes){
          const u=age-note;
          if(u>=0&&u<.26)arm+=.24*sin(u*29)*Math.exp(-u*8);
        }
      }
      other=.12*sin(beat*3.3);head+=.07*sin(beat*4.2);break;
    case 'light':
      arm=.084*sin(1.8*beat)+.03*wind+.088*lift;
      head+=.09*engage;break;
  }
  return {head,arm,other};
}

function turn([px,py],angle){
  const a=cos(angle)-1,b=sin(angle);
  return (x,y)=>[a*(x-px)-b*(y-py),b*(x-px)+a*(y-py)];
}
function influence([,,cx,cy,rx,ry],x,y){
  return smooth((1-((x-cx)/rx)**2-((y-cy)/ry)**2)*1.55);
}
// Use the existing people's skinned mesh renderer. The feet, cart, bench
// and instrument body are fixed. Sleeves blend into elbow rotations.
export function performance(stall,t,age,wind){
  const {cell}=stall,rig=rigs[cell],pose=gesture(stall,t,age,wind);
  const head=turn(rig.neck,pose.head),arm=turn(rig.arm,pose.arm);
  const other=rig.other&&turn(rig.other,pose.other);
  function joint(x,y){
    const h=influence(rig.neck,x,y);
    let a=influence(rig.arm,x,y);
    if(cell===0)a=Math.max(a,smooth((173-y)/28)*smooth((x-74)/28)*smooth((283-x)/55)*smooth((y+4)/76));
    if(cell===5)a=Math.max(a,smooth((125-y)/26)*smooth((283-x)/65)*smooth((y+9)/81));
    if(!(h||a||other))return [x,y];
    const [dx,dy]=head(x,y),[ax,ay]=arm(x,y);
    let rx=x+h*dx+a*ax,ry=y+h*dy+a*ay;
    if(other){
      const b=influence(rig.other,x,y),[bx,by]=other(x,y);
      rx+=b*bx;ry+=b*by;
    }
    return [rx,ry];
  }
  return {joint,grip:rig.grip&&joint(...rig.grip)};
}

const cuts=new WeakMap();
function texture(atlas,cell){
  let cache=cuts.get(atlas);
  if(!cache){cache=[];cuts.set(atlas,cache);}
  if(!cache[cell]){
    const tile=document.createElement('canvas');tile.width=tile.height=512;
    const ctx=tile.getContext('2d');
    ctx.drawImage(atlas,cell%3*512,Math.floor(cell/3)*512,512,512,0,0,512,512);
    if(cell===5)ctx.clearRect(98,79,107,204);
    cache[cell]=tile;
  }
  return cache[cell];
}
export const columns=[0,72,120,160,195,220,250,283,315,350,400,460,512];
export const rows=[0,40,76,106,133,157,185,206,228,254,284,330,400,512];
export function perform(c,atlas,stall,people,left,top,t,age,wind){
  const {size,cell}=stall,art=texture(atlas,cell);
  const {joint,grip}=performance(stall,t,age,wind);
  const scale=size/512,density=people.motionDensity;
  const points=rows.map(y=>columns.map(x=>{
    const [u,v]=joint(x,y);
    return {source:[x,y],target:[(u-256)*scale,(v-512)*scale]};
  }));
  const mesh=people.mesh;
  if(mesh.active){
    const w=Math.ceil((size+24)*density),h=Math.ceil((size+16)*density);
    mesh.begin(w,h,density,size,size);
    mesh.draw(art,points);
    c.drawImage(mesh.canvas,0,0,w,h,left-12,top-8,w/density,h/density);
  }else{
    c.save();c.translate(left+size/2,top+size);
    for(let j=1;j<rows.length;j++)for(let i=1;i<columns.length;i++){
      const a=points[j-1],b=points[j];
      people.cell(c,art,a[i-1],a[i],b[i-1],b[i]);
    }
    c.restore();
  }
  return grip&&[left+scale*grip[0],top+scale*grip[1]];
}

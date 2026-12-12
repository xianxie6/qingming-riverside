const tau=Math.PI*2;
const fract=x=>x-Math.floor(x);
const rand=i=>fract(Math.sin(i*107.13+42.23)*23574.35);
const point=(ctx,x,y,r,fill)=>{
  ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=fill;ctx.fill();
};
function light(ctx,x,y,r,color){
  const glow=ctx.createRadialGradient(x,y,0,x,y,r);
  glow.addColorStop(0,color);glow.addColorStop(1,color.slice(0,7)+'00');
  ctx.fillStyle=glow;ctx.fillRect(x-r,y-r,r*2,r*2);
}

// Extract the architecture once, in street coordinates. Narrow ink strokes
// and silhouettes make separate contributions to the luminous elevation.
export async function blueprint(west,center){
  const canvas=document.createElement('canvas'),w=canvas.width=2700,h=canvas.height=724;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  c.drawImage(west,0,0,2272,h);c.drawImage(center,2172,0,2172,h);
  const pixels=c.getImageData(0,0,w,h),data=pixels.data;
  const luma=new Uint8Array(w*h);
  for(let i=0;i<luma.length;i++)luma[i]=data[4*i+1];
  // Work in short slices while the first street is already moving.
  let slice=performance.now();
  for(let y=0;y<h;y++){
    if(y%8===0&&performance.now()-slice>3){
      await new Promise(resolve=>setTimeout(resolve,0));
      slice=performance.now();
    }
    for(let x=0;x<w;x++){
      const i=y*w+x,v=luma[i],left=luma[i-1]??v,right=luma[i+1]??v;
      const up=luma[i-w]??v,down=luma[i+w]??v;
      const edge=Math.sqrt((right-left)**2+(up-down)**2)*.28+Math.max(0,(left+right+up+down)*.25-v)*1.6;
      const grid=(x%38===0||y%38===0)?6:0;
      const k=(edge*.87+Math.max(0,205-v)*.09)*(y>545?.42:1)+grid;
      data[i*4]=5+k*.77;data[i*4+1]=17+k*1.36;data[i*4+2]=34+k*1.85;
    }
  }
  c.putImageData(pixels,0,0);
  return canvas;
}

export function network(c,t,flow,left,right){
  c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<(flow?46:9);i++){
    const a=-2210+rand(i)*2540,b=a+160+440*rand(i+10);
    if(b<left-24||a>right+24)continue;
    const y=flow?362+rand(13+i)*120:555+rand(13+i)*140;
    const height=flow?90+rand(i+51)*250:24+rand(i)*52;
    const warm=i%5===0,color=warm?'#ffb256':'#7cdbff';
    c.strokeStyle=color+(flow?'68':'40');c.lineWidth=.85;
    c.beginPath();c.moveTo(a,y);c.quadraticCurveTo((a+b)/2,y-2*height,b,y);c.stroke();
    const u=fract(rand(i+2)+t*(.065+rand(i)*.12)),x=a+u*(b-a),py=y-4*u*(1-u)*height;
    light(c,x,py,18,color+'6a');point(c,x,py,1.65,'#edfaff');
    if(flow){
      light(c,a,y,22,color+'55');point(c,a,y,2,color);
      c.beginPath();c.arc(a,y,4+fract(t*.6+i*.4)*13,0,tau);c.strokeStyle=color+'66';c.stroke();
    }
  }
  // Two traveling traces across the water echo the data curves in the clip.
  if(flow)for(let j=0;j<2;j++){
    const wave=x=>563+22*j+Math.sin(x*.013+t+j)*19+Math.sin(x*.056+t*1.7+j)*5;
    c.beginPath();
    for(let x=-1600;x<480;x+=3)if(x>=left-5&&x<=right+5)c.lineTo(x,wave(x));
    c.strokeStyle=j?'#ffaf51bf':'#92dcffc9';c.lineWidth=1.5;c.stroke();
    for(let x=-1560;x<480;x+=138){
      if(x<left-14||x>right+14)continue;
      const y=wave(x);point(c,x,y,2,'#fff');light(c,x,y,13,j?'#ffbb6666':'#86eeff88');
    }
  }
  c.restore();
}
export function atmosphere(c,id,t,view,player){
  c.save();
  if(id==='pixel'){
    for(let i=0;i<10;i++){
      const x=2200+i*93,y=394-16*Math.sin(i*.88)-4*Math.sin(t*4+i);
      if(x<player.x-40||x>view.left+view.width+12)continue;
      const d=x-player.x;
      c.save();c.translate(x,y-Math.max(0,20-d)*.9);
      if(d<20)c.globalAlpha=(d+40)/60;
      c.scale(.35+.65*Math.abs(Math.cos(3*t+i)),1);
      const rows=['  bbbb  ',' byyyyb ','bywwyyob','bywyyyob','bywyyyob','byyyyyob','byyyyoob',' byooob ','  bbbb  '];
      rows.forEach((row,k)=>[...row].forEach((p,j)=>{
        if(p===' ')return;
        c.fillStyle={b:'#542239',y:'#ffcd23',o:'#ec701d',w:'#ffffcb'}[p];
        c.fillRect(2*j-8,2*k-9,2.1,2.1);
      }));c.restore();
    }
  }else{
    const petals=id==='wash',fire=id==='dusk',digital=id==='wire'||id==='flow';
    const hue=petals?'#e58a96':digital?'#89dcff':fire?'#ffae4d':'#fff2bd';
    for(let i=0;i<(petals?110:200);i++){
      const y=fract(rand(i)+t*(petals?.05:-.018))*620;
      const x=view.left+fract(rand(i+412)+Math.sin(i+y*.014)*.03-view.left/1450)*1450;
      if(x>view.left+view.width+5)continue;
      c.globalAlpha=.42+.29*Math.sin(t*1.6+i);
      if(petals){
        c.beginPath();c.ellipse(x,y,2.9,1.1,Math.sin(i+t*2)*2,0,tau);c.fillStyle=hue;c.fill();
      }else{
        if(fire||digital)light(c,x,y,7,hue+'80');
        point(c,x,y,.35+rand(i+9)*1.15,hue);
      }
    }
  }
  c.restore();
}

// The incoming scene is drawn at the same camera and foot position, then
// masked. A stationary traveler freezes the boundary exactly where they stop.
export function reveal(c,mix,id){
  const {width:w,height:h}=c.canvas;
  const block=id==='pixel'||id==='dusk';
  const x=w*(1.14-mix*1.28);
  c.save();c.resetTransform();c.globalCompositeOperation='destination-out';
  if(block){
    const size=Math.ceil(h/58);
    for(let i=0;i*size<h;i++){
      const cut=Math.round((x+w*.09*(rand(i)-.5))/size)*size;
      c.fillRect(0,i*size,cut,size);
      for(let j=-4;j<=4;j++)if(rand(i*41+j)> .55){
        c.clearRect(cut+j*size,i*size,size,size);
      }
    }
  }else{
    const feather=w*(id==='wire'?.018:.105);
    const gradient=c.createLinearGradient(x-feather,0,x+feather,0);
    gradient.addColorStop(0,'black');gradient.addColorStop(1,'transparent');
    c.fillStyle=gradient;c.fillRect(0,0,w,h);
  }
  c.globalCompositeOperation='source-over';
  if(id==='wire'||id==='flow'||id==='print'){
    const span=w*(id==='print'?.12:.042);
    const g=c.createLinearGradient(x-span,0,x+span,0);
    g.addColorStop(0,'#abefff00');g.addColorStop(.5,'#cefbffb0');g.addColorStop(1,'#67d6ff00');
    c.fillStyle=g;c.fillRect(x-span,0,2*span,h);
    for(let j=0;j<220;j++){
      const px=x+(rand(j)-.5)*span*3,py=rand(j+367)*h;
      point(c,px,py,rand(j+500)*2.1,'#e7ffffcb');
    }
  }
  c.restore();
}

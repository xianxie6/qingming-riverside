import {clearPlumes} from './daily-air.js?v=5';

function surface(width,height){
  const canvas=typeof document==='undefined'?new OffscreenCanvas(width,height):document.createElement('canvas');
  canvas.width=width;canvas.height=height;
  return canvas.getContext('2d',{willReadFrequently:true});
}

// Keep the center plate at its original coordinates. Blend only the margins of
// the side districts, with a longer feather above the roofs and in the water.
export function stitch([west,center,east],period){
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
  clearPlumes(c,period==='dusk'?1:0);
  return c.canvas;
}

if(typeof document==='undefined'){
  self.onmessage=({data:{tiles,period}})=>{
    const bitmap=stitch(tiles,period).transferToImageBitmap();
    self.postMessage(bitmap,[bitmap]);
  };
}

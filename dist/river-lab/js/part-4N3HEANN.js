import{b as sa,c as ia,d as la}from"./part-XHMZBAKL.js";import{a as bt,b as rt,c as vo,d as xt,e as bo,g as na,i as xo,t as ra}from"./part-WSPGTEJ6.js";import{G as fa,H as pa,I as ot,J as ha,K as ua,z as ca}from"./part-KXI2ZIKG.js";var{max:Ft,min:Ht,sin:Zn,cos:ls,PI:Xn,exp:cs}=Math;function je(e,n,i){let o=Ft(0,Ht(1,(i-e)/(n-e)));return o*o*(3-2*o)}var ue=(e,n,i,o,u)=>je(n,i,e)*je(u,o,e);function fs(){let e,n,i,o=0,u=0,f=-1;return(r,s,p,b)=>{r<f&&(e=n=i=null,o=u=0);let d=Ht(.091,r-f);f=r,s<.019?e=null:s>=.125&&e==null&&(e=r-d*Ft(0,Ht(1,(s-.125)/Ft(.001,s-o)))),b<.011?n=null:b>.11&&n==null&&(n=r-d*Ft(0,Ht(1,(b-.11)/Ft(.001,b-u)))),p<.44?i=null:p>=.878&&i==null&&(i=r),o=s,u=b;let t=e==null?-1:r-e,l=je(.019,.132,s),a=n==null?-1:r-n,c=ue(t,.081,.371,.443,.941)*l,m=ue(t,.219,.345,.372,.56)*l,h=ue(t,.288,.731,.92,1.672)*l,g=ue(t,.137,.277,.643,1.316)*l,v=ue(a,.034,.258,.984,1.773)*je(.011,.106,b),y=ue(a,1.164,1.763,2.367,4.19),z=i==null?-1:r-i,k=ue(z,.086,.533,.697,1.206),w=je(.593,.883,p)*(1-je(.887,.993,p)),F=je(.697,.997,p),A=(.898*F+.11*k-.135*v+.098*y)*(1-.461*je(3.52,5.963,z));return{flinch:c,watch:v,exhale:h,greeting:k,smile:A,lidAge:t,splitAge:a,offerAge:z,blink:.682*m,arch:.653*g+.326*w+.183*y,archAside:-.369*c-.245*h+.153*k,squint:.132*c+.055*v,round:.91*h+.181*v-.241*y,opening:.574*c+.426*w+.84*h+.426*y+.731*ue(z,.799,1.192,1.861,2.912)-.27*v,seal:.142*v+.237*w,air:h+.4*c,asym:.081*k-.091*v,flush:.694*h+.415*v+.111*F,attention:.285*c+.478*w-.074*v}}}function ps(e,n,i,o,u){let f=ue(e,.01,.163,.227,.539),r=ue(e,.024,.318,.51,1.32),s=ue(e,.172,.863,1.562,3.31),p=ue(e,.594,1.152,1.714,2.183),b=je(.048,.95,i),d=ue(i,.037,.326,.437,.904),t=ue(u,.022,.163,.31,.574),l=je(.328,.963,i),a=je(.025,1.608,n)*je(.891,.99,u),c=je(-.026,.694,n)*je(.906,.998,u),m=ue(n,.02,.405,.603,1.244),h=.293*s+.124*o+.748*b+.147*t-.164*d-.453*a;return{back:a,gazeHome:c,warm:s,flare:f,smile:h,assured:d,blink:.46*ue(e,.028,.092,.112,.24),arch:.629*r+.174*s-.186*d+.127*m,archAside:.271*r+.21*s-.082*l,squint:.087*f+.033*d+.047*m,round:-.206*s+.161*d+.137*a,opening:1.072*r-.31*p+.382*t-.591*m+.296*s,seal:.286*d+.338*m,air:.43*r-.327*p,asym:.126*s+.093*m-.048*b,flush:.392*s+.216*o,attention:.62*r-.083*s+.228*d}}function hs(e,n,i,o,u){let f=Zn(Xn*o),r=i*(1-u),s=ue(n,.064,.357,.731,1.204),p=ue(n,1.397,2.106,2.66,3.521),b=ue(n,1.878,2.569,2.882,3.591),d=ue(n,2.962,3.416,3.478,4.246),t=ue(n,2.547,2.972,3.54,5.476);return{nod:d,finish:p,offer:b,greet:t,smile:.041+.116*s+.222*p+.536*u+.271*t,arch:.166*f+.246*s+.23*b-.164*d,archAside:-.174*f+.127*p-.093*d,squint:.043*r+.05*d,round:.131*r+.146*f+.148*s-.092*t,opening:.314*s-.21*f-.195*r+.24*p-.537*d-.337*t,seal:.114*r+.32*d+.181*f+.134*b,air:.14*s-.1*d,asym:-.049*f+.09*p-.067*d,flush:.153*f+.118*b,attention:.185*f+.171*b}}function us(e,n){let i=n.events.find(v=>v.key==="call"),o=n.events.find(v=>v.key==="out"),u=i?e-i.t:-1,f=o?e-o.t:-1,r=ue(e,.097,.262,.386,.584),s=ue(e,.492,.637,.795,1.111),p=ue(u,.084,.164,.224,.394),b=ue(u,.351,.573,.724,1.027),d=ue(f,.692,.841,.934,1.174),t=ue(f,.931,1.277,1.862,2.733),l=ue(u,.788,1.092,1.476,2.261),a=ue(e,.044,.29,.603,1.182)+ue(u,.034,.163,.416,1.189),c=je(0,.292,u),m=(.794*r+.584*s)*(1-c)+.463*p+.898*b+.136*d,h=ue(u,1.614,2.162,2.791,3.814),g=ue(f,.116,.286,.638,.973);return{voice:Math.min(1,m),round:.584*r-.223*s+.206*p+.568*b+.282*l-.217*t,arch:.26*r+.36*b+.146*h+.293*g,archAside:.104*s+.151*p-.16*l+.217*g,opening:.21*t-.132*l,seal:.446*l+.21*ue(e,.987,1.22,1.321,1.539),air:.192*a-.167*l,asym:.116*r-.071*s+.086*b-.151*t,squint:.036*b+.062*l+.033*h,flush:.526*h+.223*a,attention:.261*b+.124*h+.124*g,turn:.138*r+.19*b-.21*l+.107*h+.193*g-.319*t,pitch:-.033*r-.039*b+.024*l+.052*d-.033*t,look:.13*r-.091*s-.217*l+.117*g-.164*t}}import*as Ee from"../../vendor/three.module.js";var Gt=new Map,Zt=new Map,da=e=>new URL("./art/silk-"+e,new URL("../six/",import.meta.url).href),ma=[["collar",15,129,.4],["sleeve",97,113,1.6],["wide",97,105,1.6],["apron",89,100,2.4],["skirt",193,61,2]],Jt;async function Kn(){let e=await fetch(da("pleats.bin"));if(!e.ok)throw Error("Cloth patterns "+e.status);let n=await e.arrayBuffer();if(n.byteLength!==ma.reduce((o,[u,f,r])=>o+f*r,0))throw Error("Unexpected pinned-panel data");let i=0;for(let[o,u,f,r]of ma){let s=new Int8Array(n,i,u*f);Zt.set(o,{p:s,w:u,h:f,maximum:r}),i+=u*f}}function ds(e){if(Jt||(Jt=Kn().catch(i=>console.warn("缝纹未载入，保留原裁片",i))),typeof Image>"u")return Jt;let n={tea:["plain","twill","satin","rib"],steam:["plain","twill","rib"],lantern:["plain","satin","twill","rib"]};return Promise.all([Jt,...n[e].concat("bundle").map(i=>{if(!Gt.has(i)){let o=new Image;o.src=da(i+".webp").href;let u={};u.wait=o.decode().then(()=>{let f=new Ee.Texture(o);f.name="织机 · "+i,f.wrapS=f.wrapT=Ee.RepeatWrapping,f.colorSpace=Ee.NoColorSpace,f.anisotropy=4,f.minFilter=Ee.LinearMipmapLinearFilter,f.magFilter=Ee.LinearFilter,f.generateMipmaps=!0,f.needsUpdate=!0,u.tile=f}).catch(f=>{console.warn("织纹未载入，保留底色",i,f),u.tile=new Ee.DataTexture(new Uint8Array([128,128,132,192]),1,1),u.tile.needsUpdate=!0}),Gt.set(i,u)}return Gt.get(i).wait})])}function yo(e){return Gt.get(e)?.tile}function ga(e,n,i){let o=Zt.get(e);if(!o||n<=0||n>=1||i<=0||i>=1)return 0;let{p:u,w:f,h:r,maximum:s}=o,p=n*(f-1),b=i*(r-1),d=Math.floor(p),t=Math.floor(b),l=d+t*f,a=p-d,c=b-t;return s/127*((u[l]*(1-a)+u[l+1]*a)*(1-c)+(u[l+f]*(1-a)+u[l+f+1]*a)*c)}function gs(e,n,i,o,u,f=1){let r=e.attributes.position,s=e.attributes.normal;if(Zt.has(n)){if(r.count!==(i+1)*(o+1))throw Error("Wrong cloth pattern "+n);for(let p=1;p<o;p++)for(let b=1;b<i;b++){let d=p*(i+1)+b,t=b/i,l=p/o,a=ga(n,f>0?t:1-t,l)*.1*u(t,l),c=a>=0?a:a*(n==="collar"?.34:.74);r.setXYZ(d,r.getX(d)+s.getX(d)*c,r.getY(d)+s.getY(d)*c,r.getZ(d)+s.getZ(d)*c)}e.computeVertexNormals()}}function vs(e,n,i){if(!Zt.has("sleeve"))return null;let o=new Float32Array((n+1)*(e+1)),u=Ee.MathUtils.smoothstep;for(let f=1;f<n;f++)for(let r=1;r<e;r++){let s=i>0?r/e:1-r/e,p=f/n,b=u(p,.049,.21)*(1-u(p,.72,.95));o[f*(e+1)+r]=.1*ga("sleeve",s,p)*b}return o}var $n={cloud:["silk","twill",38,30,.493,.16,.387,.32,.624,.154,.164],flower:["silk","satin",65,43,.431,.13,.45,.334,.576,.138,.131],russet:["ramie","plain",26,22,.89,.155,0,.19,.833,.247,.28],indigo:["hemp","twill",38,30,.913,0,0,.098,.88,.252,.31],lining:["cotton","plain",26,22,.9,.18,0,.114,.86,.157,.178],tape:["satin","satin",65,43,.38,.13,.45,.232,.57,.098,.103],braid:["selvage","rib",38,30,.62,.15,.19,.16,.71,.169,.144],edge:["rib","rib",38,30,.72,.16,.11,.16,.76,.184,.156],selvedge:["selvage","rib",26,22,.843,.13,0,.105,.82,.185,.194],sash:["rib","rib",38,30,.58,.15,.28,.201,.684,.157,.118]};function va(e,n,i){e.cmUV=[n,i],e.warp=e.ends*n,e.weft=e.picks*i}function ws(e,n,i){let o=e.userData.weave;return o?.finish&&va(o,n,i),e}function ks(e,n,i,o){let[u,f,r,s,p,b,d,t,l,a,c]=$n[n],m=n==="cloud"||n==="flower"||n==="tape",h=u==="selvage",g={kind:u,pattern:f,finish:n,ends:r,picks:s,rough:p,spec:b,stretch:d,sheen:t,nap:l,h:a,gloss:d,slub:c};va(g,i,o),e.userData.weave=g,e.roughness=p,e.metalness=0,e.isMeshPhysicalMaterial&&(e.sheen=t,e.sheenRoughness=l,e.ior=1.5,e.specularIntensity=2*b,e.anisotropy=d,e.anisotropyRotation=0),e.bumpMap&&(e.bumpScale=Math.min(e.bumpScale,m?196e-6:78e-6));let v=e.onBeforeCompile,y=e.customProgramCacheKey();return e.customProgramCacheKey=()=>y+"|silkMill4|"+n,e.onBeforeCompile=function(z,k){v.call(this,z,k);let w=this.userData.weave;z.uniforms.shuttle={value:yo(f)},z.uniforms.bundle={value:yo("bundle")},z.uniforms.courseCount={value:[w.warp,w.weft]};let F=`varying vec2 boltUv;
`;z.vertexShader=F+z.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      boltUv=uv;
   `),z.fragmentShader=F+`
     uniform sampler2D shuttle;
     uniform sampler2D bundle;
     uniform vec2 courseCount;
     vec3 unitWeft(vec3 v){return v*inversesqrt(max(1.e-28,dot(v,v)));}
   `+z.fragmentShader.replace("#include <alphamap_fragment>",`
     #include <alphamap_fragment>
     // Four samples span one yarn. Mips average the signed slope, the
     // dyed fibre and the dominant warp without leaving a screen-space grid.
     vec2 yarnST=boltUv*courseCount;
     vec4 overUnder=texture2D(shuttle,yarnST/60.);
     vec2 naturalUV=boltUv*courseCount/vec2(${r}.,${s}.);
     vec4 yarnA=texture2D(bundle,naturalUV*vec2(.129,.089));
     vec4 yarnB=texture2D(bundle,naturalUV.yx*vec2(.273,.409)+vec2(.176,.713));
     float crimp=(yarnA.a-.751)*3.1;
     float pill=(yarnB.a-.751)*2.62;
     float crossing=(overUnder.b-${(f==="plain"?.519:f==="twill"?.528:.524).toFixed(3)});
     float strand=clamp((overUnder.a-.504)*2.041,0.,1.);
     float flossValue=.83*(yarnA.b-.5)+.967*(yarnB.b-.5);
     float slubWeight=${c.toFixed(3)};
     // Uneven staple and longer slubs stay visible at conversational distance.
     // The directions are in the already-deformed cut, never in screen pixels.
     vec4 longFibre=texture2D(bundle,naturalUV*vec2(.062,.048)+vec2(.79,.56));
     float tuft=(longFibre.b-.5)*.988+.355*pill;
     float fibreDye=flossValue*2.27+crimp*.352+tuft+crossing*4.108;
     fibreDye+=${m?".31":".826"}*max(0.,abs(flossValue)-.168);
     diffuseColor.rgb*=max(.53,1.+slubWeight*fibreDye);
     diffuseColor.rgb*=vec3(1.)+vec3(.039,.008,-.033)*(crimp+pill);
     ${h?fa:""}
   `).replace("#include <roughnessmap_fragment>",`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor*(1.-.30*crossing)-.037*flossValue+.019*crimp,${m?".317":".46"},.987);
   `).replace("#include <normal_fragment_maps>",`
     #include <normal_fragment_maps>
     vec3 vDx=dFdx(-vViewPosition),vDy=dFdy(-vViewPosition);
     vec2 duvX=dFdx(boltUv),duvY=dFdy(boltUv);
     float orientation=sign(duvX.x*duvY.y-duvY.x*duvX.y);
     vec3 realU=unitWeft(vDx*duvY.y-vDy*duvX.y)*orientation;
     vec3 realV=unitWeft(vDy*duvX.x-vDx*duvY.x)*orientation;
     vec2 yarnSlope=${a.toFixed(3)}*(2.36*(overUnder.rg-.5)+
                 2.94*(yarnA.rg-.5)+2.25*(yarnB.gr-.5)+1.64*(longFibre.rg-.5));
     normal=normalize(normal+yarnSlope.x*realU+yarnSlope.y*realV);
     ${h?`
        // Raise the existing vine from its material coverage only.
        vec3 gradU=cross(vDy,normal),gradV=cross(normal,vDx);
        float areaCloth=dot(gradU,vDx);
        vec3 reliefGradient=dFdx(relief)*gradU+dFdy(relief)*gradV;
        normal=normalize(normal-sign(areaCloth)*.000129*reliefGradient/max(1.e-13,abs(areaCloth)));
     `:""}
     #ifdef USE_ANISOTROPY
        // The warp and filling exchange order at each crossing. Stretch
        // the reflection across the float and reproject onto the bumped face.
        vec3 U0=unitWeft(realU-dot(realU,normal)*normal);
        vec3 W0=unitWeft(realV-dot(realV,normal)*normal);
        vec3 major=unitWeft(mix(U0,W0,1.-strand));
        if(dot(major,major)>.25){
           tbn[0]=major;tbn[1]=cross(normal,major);tbn[2]=normal;
        }
     #endif
   `).replace("#include <lights_physical_fragment>",`
     #include <lights_physical_fragment>
     ${e.isMeshPhysicalMaterial?"":`
        material.specularColor*=${(2*b).toFixed(3)};
        material.specularColorBlended=material.specularColor;
        material.specularF90*=${(2*b).toFixed(3)};
     `}
     // Make use of three's existing light attenuation and cast shadows.
     // This path sees the actual lamp, fill and sunlight after visibility.
     #ifdef RE_Direct
       #undef RE_Direct
       #define RE_Direct(L,P,N,V,C,M,R) RE_Direct_Physical(L,P,N,V,C,M,R); MillReflect(L.direction,L.color,N,V,R,realU,realV,diffuseColor.rgb,flossValue,${n==="flower"?"filament2,ivory,raised":n==="cloud"?"vec2(.72,.69),blossom,motif":"vec2(1.,0.),vec3(1.),0."})
     #endif
   `);let A=`
     // One response per light. Keep the gloss of a raised thread separate
     // from the underlying dye. No light source is fixed to the camera.
     void MillReflect(vec3 L,vec3 energy,vec3 N,vec3 V,inout ReflectedLight R,
           vec3 U,vec3 B,vec3 colour,float tuft,vec2 silkDir,vec3 silkTone,float design){
        float front=dot(N,L);
        float nl=max(0.,front);
        vec3 H=normalize(L+V);
        ${n==="flower"?`
          // The damask stores doubled filament angles in its G and B channels.
          vec3 glints=satinLight(L,energy,V,N,U,B,silkDir);
          R.directSpecular+=silkTone*design*glints*(.692+.216*tuft);
        `:""}
        ${m?`
          float alignment=dot(B,H);
          float fresnel=pow(1.-clamp(dot(N,V),0.,1.),3.);
          float satin=exp(-alignment*alignment*29.)*pow(max(0.,dot(N,H)),4.);
          vec3 tint=mix(sqrt(max(colour,vec3(.0001))),vec3(1.),.314);
          float yarnPower=${n==="cloud"?".046+.069*design":".073+.036*design"};
          R.directSpecular+=energy*nl*tint*(satin*yarnPower+.044*fresnel)*(.91+.42*tuft);
        `:n==="indigo"?`
          // A single 0.0098 reflection over the dark base, roughness .66.
          float lobe=pow(max(0.,dot(N,H)),max(1.,2./(.66*.66)-2.));
          R.directSpecular+=.0098*nl*lobe*energy*vec3(.723,.826,.936);
        `:`
          float grazing=1.-clamp(dot(N,V),0.,1.);
          R.directDiffuse+=nl*energy*sqrt(max(colour,vec3(0.)))*grazing*grazing*.042;
        `}
     }
   `;z.fragmentShader=z.fragmentShader.replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
`+A)},e}import*as me from"../../vendor/three.module.js";var Xt=`
float aurDots(vec2 p){
 vec3 v=fract(vec3(p,p.x)*vec3(.1142877,.1121,.1387));
 v+=dot(v,v.zyx+24.538);
 return fract((v.x+v.y)*v.z)-.5;
}
float aurField(vec2 uv){
 vec2 j=floor(uv),k=fract(uv);k=k*k*(3.-2.*k);
 return mix(mix(aurDots(j),aurDots(j+vec2(1.,0.)),k.x),
           mix(aurDots(j+vec2(0.,1.)),aurDots(j+1.),k.x),k.y);
}
vec3 aurSkin(vec3 p,vec3 flux){
 vec2 u=p.xz+abs(p.y)*vec2(.2,-.137);
 float under=aurField(.124*u);
 float speckle=aurField(.991*u);
 float pore=aurDots(floor(2.624*u+under));
 float low=1.-smoothstep(-6.,5.,p.x);
 vec2 rim=(p.xz+vec2(13.,15.))/vec2(14.,24.);
 float shadow=.949-.318*exp(-dot(rim,rim))-.135*low;
 float crease=p.x+.042*p.z+3.6+.56*under+.14*speckle;
 float fold=exp(-pow(abs(crease)/1.91,2.))*exp(-pow(abs(p.z+17.6)/14.1,2.));
 vec3 tone=vec3(.387,.176,.103);
 #if BOATMAN
   tone=vec3(.253,.123,.076);
 #endif
 vec3 pigment=tone*(shadow-.126*fold+.056*under+.045*speckle+.061*pore);
 pigment*=1.+vec3(.013,.071,.094)*under;
 return pigment*(vec3(.71,.697,.693)+.245*clamp(flux,vec3(.11),vec3(1.781)));
}
float aurContact(vec3 p){
 vec2 e=(p.xz+vec2(13.7,12.6))/vec2(18.96,26.9);
 float skin=1.-smoothstep(.882,1.417,length(e));
 float back=smoothstep(-41.,-18.,p.x);
 return skin*back*smoothstep(42.,59.,abs(p.y));
}
#if BOATMAN
// A single material patch extends from the cheek over the attachment.
// The free rim keeps its own light and the creases under the cartilage.
float aurBell(float x){return exp(-x*x);}
float aurZone(vec3 p){
 float front=1.-smoothstep(7.5,22.4,p.x);
 float back=smoothstep(-83.,-50.,p.x);
 return front*back*smoothstep(37.,56.,abs(p.y))*smoothstep(-54.,-37.,p.z)*(1.-smoothstep(39.,61.,p.z));
}
vec3 aurBank(vec3 p,vec3 flux,float px){
 float x=p.x,z=p.z;
 vec2 uv=p.xz+abs(p.y)*vec2(.198,-.132)+vec2(9.2*sign(p.y),7.1);
 float coarse=aurField(.151*uv);
 float skin=aurField(1.69*uv+.31*coarse);
 float detail=1.-smoothstep(.38,1.63,px);
 float fleck=aurField(3.62*uv+.73*skin)*detail;
 float streak=.023*z+.28*coarse;
 float trough=aurBell((x+3.1+.113*z+streak)/2.36)*aurBell((z+15.1)/12.2);
 float fold=aurBell((x+1.01+.274*(z+23.)+streak)/1.38)*aurBell((z+26.2)/6.68);
 float occlusion=aurBell((x+16.)/14.9)*aurBell((z+14.5)/25.1);
 float lobe=aurBell((x+14.1)/9.61)*aurBell((z+34.)/6.1);
 float rootFold=aurBell((x-1.2+.079*z-.42*coarse)/2.21)*aurBell((z+12.)/13.44);
 float value=1.-.337*occlusion-.162*lobe-.088*trough-.124*fold+.117*coarse+.121*skin+.193*fleck-.091*rootFold;
 vec3 skinTone=vec3(.239,.110,.065)*value;
 skinTone.gbr*=1.+vec3(.064,.102,.018)*coarse;
 vec3 flesh=skinTone*(vec3(.679,.662,.663)+.281*clamp(flux,vec3(.21),vec3(1.49)));
 // Long, slightly curved locks comb up and behind the ear. The fine
 // variation dies at pixel scale instead of breaking into stripes.
 float arc=x+9.;
 float s=z+.366*arc+.0081*arc*arc+.000215*max(0.,arc-5.)*max(0.,arc-5.)*max(0.,arc-5.);
 float t=.169*x+.053*z;
 float root=aurField(vec2(s*.437,t*.59));
 float strand=aurField(vec2(s*1.61+.79*root,t*.71));
 float path=s+.97*root+.326*strand+.44*sin(t+root*2.11)+.218*sin(1.116*s+.691*t);
 float curl=aurField(vec2(4.21*path,t+.04*path));
 float grain=sin(17.59*path+.56*curl+1.2*t)*.34+.66*curl;
 float filterFine=1.-smoothstep(.23,1.12,px);
 float boundary=10.95-2.73*aurBell((x+19.7)/6.15)-.0134*(x+8.8)*(x+8.8)-.234*x-13.4*smoothstep(1.,14.,x)-24.*(1.-smoothstep(-39.,-18.,x));
 float part=z-boundary+4.7*root+3.83*strand+filterFine*grain*2.36+1.12*coarse;
 float locks=smoothstep(-5.29,6.51,part);
 float fly=filterFine*smoothstep(.21,.55,grain)*smoothstep(-10.,1.7,part);
 float coverage=max(locks,.784*fly);
 float silk=max(0.,.38+.53*strand+.42*root+.62*grain*filterFine);
 float shine=.39+.36*sin(t*.55+s*.127)+.17*coarse;
 vec3 hair=vec3(.0047,.0039,.0034)+vec3(.053,.041,.034)*silk*silk*(.5+.94*shine);
 #if QUAY_GREY
   hair+=vec3(.26,.252,.228)*smoothstep(.16,.58,grain*.94*filterFine+.61*strand+.31*root)*(.48+.49*shine);
   hair+=vec3(.017,.016,.015)*(.93+strand);
 #endif
 hair*=.573+.54*clamp(flux.r,.3,1.12);
 return mix(flesh,hair,coverage);
}
#endif

`;var{sin:wo,cos:Kt,PI:Qn,abs:$t,min:So,max:ut,exp:At,atan2:er,hypot:tr}=Math,yt=Qn*2,Ue=(e,n,i)=>new me.Vector3(e,n,i),Tt=(e,n,i)=>ut(n,So(e,i)),Te=(e,n,i)=>{let o=Tt((e-n)/(i-n),0,1);return o*o*(3-2*o)},Ao=new WeakMap;function ba(e){Ao.get(e)?.()}var xa={tea:14262660,steam:13669493,lantern:14197641,bridge:8870466},or=me.ShaderChunk.lights_fragment_begin.replaceAll("RE_Direct( directLight,",`directLight.color *= shadeHyoid(J, directLight.direction);
 RE_Direct( directLight,`);function ko(e,n,i,o,u){let f=e.onBeforeCompile,r=e.customProgramCacheKey(),s=i!=="neck",p=i==="joint"?"hairAtNeck":n==="bridge"?"lockHair":"mix(lockHair,hairAtNeck,kNeck)";e.defines={QUAY_GREY:0,...e.defines,BOATMAN:n==="bridge"?1:0};let b=new me.Color(xa[n]),d=b.toArray().map(a=>a.toFixed(6)).join(","),t=i==="neck"?"(throatSpace*vec4(transformed,1.)).xyz":"position",l=i==="neck"?"#include <skinning_vertex>":"#include <begin_vertex>";e.customProgramCacheKey=()=>r+"|junction:"+i+"|"+n,e.onBeforeCompile=(a,c)=>{f.call(e,a,c),u&&(a.uniforms.throatSpace=u),a.uniforms.throatBasis=o.basis,a.uniforms.larynx=o.throat;let m=`varying float jawWeight; varying vec3 jawPin,atRest;
`;a.vertexShader=m+`attribute float mergeJaw; attribute vec3 jawAnchor; uniform mat4 throatSpace;
`+a.vertexShader.replace(l,l+`
 jawPin=`+t+`; jawWeight=mergeJaw; atRest=jawAnchor;
`),a.fragmentShader=Xt+m+`
    uniform mat3 throatBasis;
    uniform vec3 larynx;
    float underChin(vec3 off,vec3 l){
       float s=dot(l,off);
       float r2=max(0.,dot(off,off)-s*s);
       return smoothstep(2.,26.,s)*(1.-smoothstep(291.,1754.,r2));
    }
    float shadeHyoid(vec3 pos,vec3 dir){
       float gate=smoothstep(8.,34.,pos.x)*(1.-smoothstep(-66.,-39.,pos.z));
       vec3 light=normalize(throatBasis*(vec4(dir,0.)*viewMatrix).xyz);
       vec3 u=vec3(-4.,0.,-66.)-pos;
       vec3 v=mix(vec3(0.,0.,-94.),larynx,.69)-pos;
       float h=max(underChin(u,light),underChin(v,light));
       return 1.-.917*gate*h;
    }
    float skinSpeck(vec2 st){
       vec3 a=fract(st.xyx*vec3(.16471,.13651,.13483));
       a+=dot(a,a.zxy+41.931);
       return fract((a.x+a.y)*a.z)-.5;
    }
   `+a.fragmentShader.replace("#include <lights_fragment_begin>",or).replace("#include <alphamap_fragment>",`
      #include <alphamap_fragment>
      vec3 J=jawPin*1000.;
      float kNeck=clamp(jawWeight,0.,1.);
      float nuchal=1.-smoothstep(-29.,-9.,J.x);
      float below=1.-smoothstep(-81.,-43.,J.z);
      float forwardNeck=smoothstep(-22.,42.,J.x);
      float grooveLevel=J.z+${n==="bridge"?"79.":"70."}+.191*J.x-.044*abs(J.y);
      float gutter=exp(-pow(abs(grooveLevel)/13.64,2.));
      float subaural=exp(-pow(abs(J.x+23.)/18.65,2.)-pow(abs(J.z+44.)/17.37,2.));
      float throatClearance=length(vec2((J.x-35.)*.615,J.z+76.));
      float castChin=exp(-pow(throatClearance/24.,2.))*(1.-smoothstep(18.,45.,abs(J.y)));
      float neckHollow=exp(-pow(abs(J.z+93.-.233*abs(J.y))/18.,2.));
      float shadowAtNeck=1.018-.171*gutter-.124*nuchal+.049*forwardNeck-.112*subaural
                          -.192*castChin-.048*neckHollow;
      #if BOATMAN
        shadowAtNeck+=.047*subaural+.042*gutter;
      #else
        // Broad shadow under the rounded masseter. Fade at the lobe,
        // the centre of the throat and the tip of the chin.
        float margin=J.z+60.8+J.x*(.407+.00142*J.x);
        float mandible=exp(-pow(abs(margin)/11.7,2.))*smoothstep(12.,38.,abs(J.y))*
                 smoothstep(-43.,-13.,J.x)*(1.-smoothstep(36.,63.,J.x));
        shadowAtNeck+=.062*subaural+.052*gutter-.113*mandible;
      #endif

      vec3 S=atRest*1000.;
      // The broad tensor field follows the hyoid. Smaller transverse
      // lines close on the side compressed by a tilt. The pigments stay
      // in material coordinates rather than sliding with the jaw.
      vec2 atlas=vec2(52.*atan(S.y,11.+S.x),S.z-.13*S.x);
      float broad=aurField(atlas*.113+1.13);
      float blot=aurField(atlas*.454);
      float derm=aurField(1.296*atlas+broad);
      float pixel=length(fwidth(S));
      float napeAttenuation=1.-smoothstep(.282,1.26,pixel);
      float poreAtJaw=skinSpeck(floor(atlas*2.013+blot))*(napeAttenuation*.75+.25);
      float hairRoot=1.-smoothstep(-61.,-25.,J.x);
      float underCap=smoothstep(-61.,-31.,J.z+4.81*sin(.084*J.y)+.41*(abs(J.y)-15.)+poreAtJaw*4.);
      float hairAtNeck=hairRoot*underCap;
      float dotNear=1.-smoothstep(.05,.326,length(fract(atlas*.399+.793*blot)-.51));
      float stain=dotNear*smoothstep(.218,.49,broad+.44*blot+.263*derm);
      float frontSkin=smoothstep(-33.,24.,S.x);
      float line=S.z+.011*S.y*S.y-.06*S.y+1.78*broad+.62*blot+.196*derm;
      float tilt=clamp(.71+.051*(J.z-S.z),.26,1.12);
      float path=abs(S.y)-42.5-.25*(S.z+87.)+.194*S.x+1.792*broad;
      float tendon=smoothstep(-54.,17.,S.x)*(1.-smoothstep(-79.,-47.,S.z))*
            (.073*exp(-pow(abs(path)/8.41,2.))-.056*exp(-pow(abs(path-10.)/8.86,2.)));
      #if BOATMAN
        float level=109.,strength=.080;
      #else
        float level=98.,strength=.057;
      #endif
      float valley=abs(line+level);
      float drop=.94*exp(-pow(valley/.477,2.))+.62*exp(-pow(valley/1.282,2.));
      float rise=exp(-pow(abs(line+level+.87)/.78,2.));
      float wrinkle=frontSkin*strength*(.744*rise-drop)*tilt;
      float seat=1.-smoothstep(-119.,-101.,S.z-.20*abs(S.y));
      float behindJaw=1.-smoothstep(-6.,28.,S.x);
      float throatLight=(.041+.038*blot)*tendon+.057*behindJaw*(1.-seat);
      float roughSkin=.068*poreAtJaw+.052*derm+.044*blot+.041*broad-.13*stain+throatLight;
      vec3 colour=vec3(${d})*max(.212,shadowAtNeck+roughSkin+wrinkle+tendon);
      colour*=1.+vec3(.021,.088,.116)*(broad+.41*derm);
      #if BOATMAN
        // Wind-exposed skin continues below the cheek. Break up the
        // transverse lines and carry the tint to the throat in rest space.
        float strata=aurField(atlas*vec2(.043,.132)+vec2(2.6,-1.4));
        float etch=aurField(atlas*.275+.243*strata);
        float patina=smoothstep(.27,.69,blot*.54+derm*.53+etch+.14*broad);
        float sideA=smoothstep(16.,40.,abs(S.y));
        float muscle=S.x+28.+.571*(S.z+58.)+2.74*strata;
        float trough=exp(-pow(abs(muscle+12.)/9.,2.));
        float lightEdge=exp(-pow(abs(muscle-1.)/10.8,2.));
        float age=sin(.36*line-.051*S.x+1.42*strata);
        float aged=(.063*lightEdge-.088*trough+.017*age)*sideA;
        float spread=smoothstep(-49.,-12.,S.x)*(1.-smoothstep(34.,64.,S.x));
        float lower=1.-smoothstep(-79.,-50.,S.z);
        colour*=1.+.094*etch+.103*derm+.054*broad+.032*strata+.112*poreAtJaw-.094*patina+aged*lower*spread;
        colour*=vec3(1.008,1.039,1.062)+vec3(.013,.068,.095)*etch;
        float whisker=smoothstep(-111.,-73.,S.z+7.4*blot+3.64*derm)*smoothstep(13.,48.,S.x);
        float pepper=smoothstep(.16,.67,.98*derm+.753*poreAtJaw);
        colour=mix(colour,vec3(.031,.021,.016),whisker*(.083+.461*pepper));
      #endif
      colour=mix(colour,vec3(.012,.0067,.0051)*(.836+.193*cos(J.y*1.12+J.x*.26)),hairAtNeck);
      diffuseColor.rgb=mix(diffuseColor.rgb,colour,kNeck);
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.573+.116*poreAtJaw+.06*derm,kNeck);
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec3 lat=normalize(abs(normal.y)<.794?cross(normal,vec3(0.,1.,0.)):cross(normal,vec3(0.,0.,1.)));
      #if BOATMAN
       // Spread the local turn at the angle of the jaw across the soft
       // tissue in front of the ear, without touching the skin silhouette.
       float levelJaw=-J.z-63.26-.364*J.x;
       float high=exp(-pow(abs(levelJaw-1.)/12.46,2.));
       float auricle=smoothstep(27.,48.,abs(J.y))*(1.-smoothstep(-31.,-12.,J.z));
       float occipital=1.-smoothstep(-33.,21.,J.x);
       vec3 restSoft=vec3((J.x+.329*(-J.z-53.)+4.)*.89,J.y,-8.-.28*max(0.,J.x));
       vec3 softNorm=normalize(mat3(viewMatrix)*transpose(throatBasis)*restSoft);
       float safe=clamp((dot(normal,softNorm)-.22)*2.,0.,1.);
       normal=normalize(mix(normal,softNorm,high*auricle*safe*(.205+.304*occipital)*kNeck));
      #endif
      normal=normalize(normal+kNeck*napeAttenuation*(.047*derm*lat+.061*poreAtJaw*cross(normal,lat)));
    `).replace("#include <aomap_fragment>",`
      #include <aomap_fragment>
      // Below the mandible the opposite surface is the throat. A grazing
      // reflection must see that soft occluder, not the unobstructed sky.
      // Apply to reflected energy only, across both sides of the join.
      float submental=smoothstep(-34.,-2.,J.x)*(1.-smoothstep(-54.7,-36.5,J.z));
      float glancing=1.-smoothstep(.012,.259,abs(dot(normal,normalize(vViewPosition))));
      float jawVisibility=1.-.783*submental*glancing;
      reflectedLight.directSpecular*=jawVisibility;
      reflectedLight.indirectSpecular*=jawVisibility;
    `).replace("#include <opaque_fragment>",`
      vec3 natural=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse+reflectedLight.directSpecular+reflectedLight.indirectSpecular;
      outgoingLight=mix(outgoingLight,natural+colour*vec3(.029,.014,.01),kNeck);
      ${s?`vec3 flux=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/max(vec3(.044),diffuseColor.rgb);
      #if BOATMAN
       float bankWeight=aurZone(J);
       float bankWidth=length(fwidth(J));
       if(bankWeight>.0)outgoingLight=mix(outgoingLight,aurBank(J,flux,bankWidth),bankWeight);
      #else
       float rootOcclusion=${p};
       outgoingLight=mix(outgoingLight,aurSkin(J,flux),aurContact(J)*(1.-rootOcclusion));
      #endif
`:""}
      #include <opaque_fragment>
    `)}}function ar(e,n){let i=new me.BufferGeometry;for(let[o,u]of Object.entries(e.attributes))i.setAttribute(o,u);return i.setIndex(n),i.addGroup(0,n.length,4),i}function ya(e,n,i){if(!n||Ao.has(n))return;let o=i==="tea",u=i==="bridge",f=i==="steam",r=n.parent,s=n.geometry,p=e.geometry,b=p.attributes.position,d=p.attributes.normal,t=o?120:u?76:96,l=o?54:u?6:14,a=t*2,c=u?21:o?28:26,m=l*(t+1),h=m+t,g=s.index.array,v=s.attributes.position,y=s.attributes.normal,z=new Float32Array(b.count),k=new me.BufferAttribute(new Float32Array(b.count*3),3);p.setAttribute("jawAnchor",k);for(let W=0;W<=h;W++)z[W]=Te(Math.floor(W/(t+1)),l-(o?8:u?2:3),l);p.setAttribute("mergeJaw",new me.BufferAttribute(z,1));let w=p.index.array,F=[],A=[];for(let W of p.groups.length?p.groups:[{start:0,count:w.length,materialIndex:0}]){let J=F.length;for(let H=W.start;H<W.start+W.count;H+=3){let Z=w[H],oe=w[H+1],he=w[H+2];(!o||W.materialIndex===3)&&ut(Z,oe,he)>h||F.push(Z,oe,he)}F.length>J&&A.push([J,F.length-J,W.materialIndex])}p.clearGroups();for(let W of A)p.addGroup(...W);p.setIndex(F);let L=o?e.material[3]:e.material,D={basis:{value:new me.Matrix3},throat:{value:Ue()}},_={value:new me.Matrix4};ko(L,i,"neck",D,_);let x=o?-.008:u?-.004:-.002,B=o?.053:u?.062:.057,S=u?.058:o?.0489:.05,U=o?.128:f?.041:.026,R=new Float32Array(v.count),T=new Float64Array(v.count);for(let W=0;W<v.count;W++){let J=(v.getX(W)-x)/B,H=v.getY(W)/S,Z=tr(J,H),oe=J/ut(Z,1e-6),he=u?.081*Te(oe,.53,-.21)+.061*Te(oe,-.07,-.79)+.043*Te(oe,.51,1):.118*Te(oe,.55,-.12)+.108*Te(oe,-.07,-.72)+U*Te(oe,.54,1);T[W]=ut(Z-1-he,(v.getZ(W)+.012)*28),R[W]=1-Te(T[W],.042,.35)}let C=new Map,M=[],P=[],V=[],N=Ue(),j=Ue(),I=Ue(),Y=(W,J=W,H=0)=>{if(W>J){let ye=W;W=J,J=ye,H=1-H}let Z=65536*W+J;if(C.has(Z))return C.get(Z);let oe=M.length,he=W===J;return N.fromBufferAttribute(v,W).lerp(j.fromBufferAttribute(v,J),H),M.push({a:W,b:J,s:H,id:oe,outer:he,angle:(er(N.y/S,(N.x-x)/B)+yt)%yt}),C.set(Z,oe),he&&(R[W]=1),oe};for(let W=0;W<g.length;W+=3){let J=g[W],H=g[W+1],Z=g[W+2],oe=(T[J]>=0)+(T[H]>=0)+(T[Z]>=0);if(oe===3){P.push(J,H,Z);continue}if(oe===0)continue;let he=[],ye=[J,H,Z,J];for(let Be=0;Be<3;Be++){let Me=ye[Be],Le=ye[Be+1];T[Me]>=0&&he.push(Y(Me)),T[Me]>=0!=T[Le]>=0&&he.push(Y(Me,Le,T[Me]/(T[Me]-T[Le])))}for(let Be=1;Be<he.length-1;Be++)V.push(he[0],he[Be],he[Be+1])}let q=ar(s,P);q.setAttribute("mergeJaw",new me.BufferAttribute(R,1)),q.setAttribute("jawAnchor",s.attributes.features),q.boundingSphere=s.boundingSphere?.clone()??null,n.geometry=q,ko(n.material,i,"face",D);let E=M.filter(W=>!W.outer).sort((W,J)=>W.angle-J.angle),O=M.length,X=E.length;if(X<120||X>1750)throw Error("Bad jaw cut "+X);let G=(W,J)=>O+W*a+(J+a)%a;for(let W=0,J=0,H=0;W<X+a;W++){let Z=E[J%X].id,oe=G(0,H);J<X&&(H>=a||(J===X-1?yt+E[0].angle:E[J+1].angle)<(H+1)*yt/a)?(V.push(Z,oe,E[(J+1)%X].id),J++):(V.push(Z,oe,G(0,H+1)),H++)}for(let W=0;W<c-1;W++)for(let J=0;J<a;J++){let H=G(W,J),Z=G(W,J+1),oe=G(W+1,J),he=G(W+1,J+1);V.push(H,oe,Z,oe,he,Z)}let te=O+a*c,ne=new me.BufferGeometry,ae=new me.BufferAttribute(new Float32Array(te*3),3),Q=new me.BufferAttribute(new Float32Array(te*3),3),$=new me.BufferAttribute(new Float32Array(te*2),2),ee=new me.BufferAttribute(new Float32Array(te).fill(1),1),pe=new me.BufferAttribute(new Float32Array(te*3),3);ne.setAttribute("jawAnchor",pe),ne.setIndex(V),ne.setAttribute("position",ae),ne.setAttribute("normal",Q),ne.setAttribute("uv",$),ne.setAttribute("mergeJaw",ee);let re=new me.MeshStandardMaterial({side:me.DoubleSide,roughness:.598,color:xa[i]});re.defines={...re.defines,QUAY_GREY:n.material.defines.QUAY_GREY??0},re.name="颌下 · 颈侧",ko(re,i,"joint",D);let ce=new me.Mesh(ne,re);ce.name="耳下 · 颈线",r.add(ce),ce.frustumCulled=!1,ce.castShadow=!0,ce.receiveShadow=!0;let se=new me.Matrix3,fe=Array.from({length:a},(W,J)=>{let H=yt*J/a,Z=0;for(;Z<X&&E[Z].angle<H;)Z++;let oe=E[Z%X],he=E[(Z+X-1)%X],ye=he.angle-(Z===0?yt:0),Be=oe.angle+(Z===X?yt:0),Me=(H-ye)/(Be-ye),Le=Te(Kt(H),-.4,.72),de=At(-((($t(wo(H))-.746)/.235)**2))*Te(Kt(H),.11,-.366),tt=At(-((($t(wo(H))-.841)/.181)**2))*Te(Kt(H),-.26,.214);return[he.id,oe.id,Me,m+(J>>1),J%2*.5,Le,Kt(H),wo(H),de,tt]}),ke=new Float64Array(c),be=Array.from({length:c},(W,J)=>{let H=(J+1)/c,Z=H*(.6+.4*H*(2-H)),oe=1-Z;ke[J]=So(Te(Z,0,.315),Te(Z,1,.698));let he=16*Z*Z*oe*oe,ye=Te(Z,.49,.957);return[oe**3,3*oe*oe*Z,3*oe*Z*Z,Z**3,he,At(-(((Z-.66)/.314)**2))*he,ye]}),ge=Ue(),xe=Ue(),Fe=Ue(),Je=Ue(),Ce=Ue(),dt=Ue(),kt=Ue(),Ye=Ue(),Qe=Ue(),Ge=Ue(),Mt=Ue(),et=Ue(),gt=Ue(),It=Ue(),Bn=W=>(o&&e.applyBoneTransform(W.id,W),W.applyMatrix4(_.value)),pt=(W,J)=>(J.fromBufferAttribute(b,W),J.id=W,Bn(J)),Go=new Float32Array(a*3),Et=new Float32Array(a*3);function Zo(W,J,H){let Z=ae.array,oe=W*3,he=0,ye=0,Be=0;for(let de=-J;de<=J;de++){let tt=oe+(de+a)%a*3;he+=Z[tt],ye+=Z[tt+1],Be+=Z[tt+2]}let Me=H/(1+2*J),Le=1-H;for(let de=0;de<a;de++){let tt=3*de+oe,Lt=3*((de+a-J)%a)+oe,Rt=3*((de+J+1)%a)+oe;Et[3*de]=he*Me+Z[tt]*Le,Et[3*de+1]=ye*Me+Z[tt+1]*Le,Et[3*de+2]=Be*Me+Z[tt+2]*Le,he+=Z[Rt]-Z[Lt],ye+=Z[Rt+1]-Z[Lt+1],Be+=Z[Rt+2]-Z[Lt+2]}Z.set(Et,oe)}function Xo(){r.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!0,!1),_.value.copy(r.matrixWorld).invert(),D.basis.value.setFromMatrix4(_.value),_.value.multiply(e.matrixWorld);let W=D.throat.value.set(0,0,0);for(let H=0;H<8;H++)W.add(pt(m+Math.round(t*H/8),N));W.multiplyScalar(125),se.getNormalMatrix(_.value);for(let{a:H,b:Z,s:oe,id:he}of M)N.fromBufferAttribute(v,H).lerp(j.fromBufferAttribute(v,Z),oe),ae.setXYZ(he,N.x,N.y,N.z);for(let H=0;H<a;H++){let[Z,oe,he,ye,Be,Me,Le,de,tt,Lt]=fe[H];ge.fromBufferAttribute(ae,Z).lerp(N.fromBufferAttribute(ae,oe),he);let Rt=po(Z,Ce),Un=po(oe,dt);xe.lerpVectors(Rt,Un,he).normalize(),Fe.copy(pt(ye,N)).lerp(pt(ye+1,j),Be);let $o=t+1;kt.copy(pt(ye-$o,N)).lerp(pt(ye+1-$o,j),Be),It.subVectors(Fe,kt).normalize();let Nn=ye===m?h-1:ye-1;Ce.copy(pt(ye+1,N)).sub(pt(Nn,j)),Je.crossVectors(Ce,It).normalize(),Je.toArray(Go,3*H),gt.subVectors(Fe,ge);let St=ut(.009,gt.length()),Dn=u?Tt(St*.367,.0025,.028):Tt(St*(.386+.024*Te(Le,.17,-.68)),.003,.032);Qe.copy(gt).addScaledVector(xe,-gt.dot(xe));let ho=Te(Le,.294,-.38);if(u){et.set(-de,Le,0).cross(xe).normalize(),Qe.addScaledVector(et,St*(1.023+.392*Me)).normalize(),ho>0&&Qe.lerp(et.set(-.039,-.159*de,-1).normalize(),.21*ho).normalize();let vt=Te(gt.x,-.014,.012)*Te(Le,-.48,.51);vt>0&&Qe.lerp(et.set(-.34*Le,-.39*de,-1).normalize(),vt).normalize()}else et.set(-de,Le,0).cross(xe).normalize(),Qe.addScaledVector(et,St*(1.1+.48*Me)).normalize();Ce.copy(ge).addScaledVector(Qe,Dn),Ye.copy(It);let Cn=Tt(.355*St,.0023,.0258),Vn=Te(-gt.z,.006,.032);Me>.01&&Ye.lerp(et.copy(gt).normalize().negate(),.61*(1-Vn)*Me).normalize(),dt.copy(Fe).addScaledVector(Ye,Cn);let Pn=o?.00128:u?.00146:.00167,jn=Tt(It.y,-.56,.56),Qo=ut(-1,So(1,W.y*.062)),_n=At(-((($t(de)-.733)/.253)**2))*Te(Le,-.196,.41),qn=(94e-5-8e-4*Qo*de)*_n+52e-5*tt,In=o?.00126:u?.00197:.00155,Yt=Te(St,.009,.033),En=Tt(W.x*26e-6,-.001,.001);for(let vt=0;vt<c;vt++){let[uo,mo,Ot,go,Wt,Yn,On]=be[vt],Wn=G(vt,H),ea=Wt*(qn-In*(.83+.23*Me)*(.443+.557*Yt)+52e-5*jn*de)+Yn*94e-5*Lt-Pn*Ot*(1-On)*Yt,Hn=Wt*((u?.00111:.00121)+En)*ho;if(Ge.set(ge.x*uo+Ce.x*mo+dt.x*Ot+Fe.x*go+Le*ea-Hn,ge.y*uo+Ce.y*mo+dt.y*Ot+Fe.y*go+de*ea,ge.z*uo+Ce.z*mo+dt.z*Ot+Fe.z*go+Wt*74e-5*Me*Yt),u){let Jn=Ge.x*1e3,Gn=Ge.z*1e3,ta=Jn+26.6+.529*(Gn+58),oa=At(-((ta/12.8)**2))-.47*At(-(((ta+14)/10.1)**2)),aa=.00167*Wt*Yt*Te($t(de),.32,.79)*(.991-.477*Qo*de);Ge.x+=.84*Le*aa*oa,Ge.y+=de*aa*oa}ae.setXYZ(Wn,Ge.x,Ge.y,Ge.z)}}for(let H=0;H<c-1;H++){let Z=ke[H];Zo(G(H,0),ut(3,Math.round(a*.032)),.946*Z),Zo(G(H,0),ut(2,Math.round(a*.026)),.838*Z)}ae.needsUpdate=!0,ot(ne);let J=(H,Z)=>Q.setXYZ(H,Z.x,Z.y,Z.z);for(let H=0;H<O;H++)J(H,po(H,Ce));for(let H=0;H<a;H++){let[Z,oe,he]=fe[H],ye=G(0,H);Mt.fromBufferAttribute(Q,Z).lerp(et.fromBufferAttribute(Q,oe),he),et.fromBufferAttribute(Q,ye),J(ye,Mt.lerp(et,.467).normalize()),J(G(c-1,H),et.fromArray(Go,3*H))}Q.needsUpdate=!0}function po(W,J){let H=M[W];return J.fromBufferAttribute(y,H.a).lerp(I.fromBufferAttribute(y,H.b),H.s).normalize()}for(let W=0;W<a;W++)for(let J=0;J<c;J++)$.setXY(G(J,W),W/a,J/c);ce.userData.rings={count:O,M:c,N:a,K:t,j0:m};let Ko=!1;Ao.set(n,()=>{if(Xo(),Ko||pt(m,N).lengthSq()>.0841)return;pe.copyArray(ae.array);let W=s.attributes.features;for(let{a:J,b:H,s:Z,id:oe}of M)N.fromBufferAttribute(W,J).lerp(j.fromBufferAttribute(W,H),Z),pe.setXYZ(oe,N.x,N.y,N.z);for(let J=0;J<=h;J++)pt(J,N),k.setXYZ(J,N.x,N.y,N.z);Ko=pe.needsUpdate=k.needsUpdate=!0}),Xo()}import*as Qt from"../../vendor/three.module.js";function wa(e,n,i,o=32.05,u=!1){let f=i?new Qt.Matrix4().fromArray(i).invert():null,r=o>42,s=e.onBeforeCompile,p=e.customProgramCacheKey();if(n){let b=n.geometry.attributes.position,d=new Float32Array(b.array);for(let t=1;t<d.length;t+=3)d[t]-=o;n.geometry.setAttribute("skinBind",new Qt.BufferAttribute(d,3))}e.customProgramCacheKey=()=>p+"|skinline|"+(f?"cha":u?"younger":r?"salt":"woven"),e.onBeforeCompile=(b,d)=>{s.call(e,b,d),f&&(b.uniforms.toShirt={value:f}),b.vertexShader=(f?"uniform mat4 toShirt;":"attribute vec3 skinBind;")+`varying vec3 neckline;
`+b.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       neckline=${f?"(toShirt*vec4(position,1.)).yzx*100.-vec3(0.,47.53,0.)":"skinBind"};
      `),b.fragmentShader=`
    varying vec3 neckline;
    float poresNeck(vec2 p) {
      vec3 h=fract(p.xyx*vec3(.19327,.14653,.12981));
      h+=dot(h,h.zyx+18.921);return fract((h.x+h.z)*h.y);
    }
    float skinWash(vec2 p){
      vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
      return mix(mix(poresNeck(i),poresNeck(i+vec2(1.,0.)),f.x),
          mix(poresNeck(i+vec2(0.,1.)),poresNeck(i+1.),f.x),f.y)-.5;
    }
    float bandSkin(float d,float w){d=d/w;return exp(-d*d);}
  `+b.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 anatomical=neckline;
    vec2 cerv=vec2(anatomical.x+.276*anatomical.z,anatomical.y-.381*anatomical.z);
    float minute=1.-smoothstep(.012,.119,length(fwidth(cerv)));
    float pigment=skinWash(cerv*vec2(.812,.727)+1.766);
    float bath=skinWash(2.857*cerv-2.745);
    float stipple=skinWash(cerv*10.131+.654);
    float poreSkin=skinWash(cerv*24.7);
    float centre=abs(anatomical.x),frontNeck=smoothstep(.96,4.,anatomical.z);
    float ht=anatomical.y-.031*centre*centre+.127*anatomical.x+.046*cos(1.32*anatomical.x);
    float pressure=ht+.16*pigment+.053*bath+.034*stipple+.027*sin(3.6*cerv.x);
    float foldsNeck=bandSkin(pressure-2.23,.057)*bandSkin(anatomical.x-.26,3.62)+
       bandSkin(pressure-3.578,.041)*bandSkin(anatomical.x+1.77,2.29);
    float lightNeck=bandSkin(pressure-2.162,.064)*bandSkin(anatomical.x-.26,3.67)+
       bandSkin(pressure-3.511,.053)*bandSkin(anatomical.x+1.87,2.19);
    float groove=bandSkin(anatomical.y-1.04,.94)*bandSkin(anatomical.x,.921);
    float clavicle=anatomical.y+1.433-.292*centre-.038*anatomical.x;
    float boneNeck=(bandSkin(clavicle,.562)*.052-bandSkin(clavicle+.66,.505)*.064)*
                     bandSkin(centre-3.49,2.027);
    float stripNeck=centre-1.159-.514*anatomical.y;
    float cords=(bandSkin(stripNeck,.617)*.039-bandSkin(stripNeck-.705,.647)*.076)*
                       bandSkin(anatomical.y-2.641,2.894);
    float lowNeck=frontNeck*(boneNeck+cords-.098*groove-.056*foldsNeck+.035*lightNeck);
    float grainNeck=(.042*stipple+.068*poreSkin)*minute;
    diffuseColor.rgb*=1.+grainNeck+lowNeck;
    diffuseColor.rgb*=vec3(1.)+vec3(.03,.061,.078)*pigment+vec3(.012,.052,.06)*bath;
    float redness=bandSkin(anatomical.y-.18,.62)*.064+bandSkin(anatomical.y-5.787,2.474)*.053;
    diffuseColor.rgb*=1.+vec3(.284,-.424,-.684)*redness;
    ${r?`
      float ageLine=frontNeck*(bandSkin(pressure-1.769,.067)+bandSkin(pressure-3.946,.121)*.69);
      float stubble=smoothstep(2.96,5.89,anatomical.y+.81*pigment+.33*bath)*smoothstep(1.67,4.09,anatomical.z);
      float stubs=smoothstep(.161,.437,stipple+minute*1.17*poreSkin);
      diffuseColor.rgb*=1.-.09*ageLine;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.034,.016,.014),stubble*(${u?".049+.124":".22+.431"}*stubs));
    `:""}
  `).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+.081*bath+.091*stipple*minute,.433,.794);
  `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    vec3 detailAxis=normalize(abs(normal.x)<.71?cross(normal,vec3(1.,0.,0.)):cross(normal,vec3(0.,1.,0.)));
    normal=normalize(normal+minute*(.021*stipple*detailAxis+.027*poreSkin*cross(detailAxis,normal)));
  `)}}import*as Ne from"../../vendor/three.module.js";import*as st from"../../vendor/three.module.js";var{abs:zo,sin:Sa,cos:Aa,PI:Mo,exp:nr,min:zt,max:eo,floor:rr}=Math,ka=e=>nr(-e*e),Bt=(e,n,i)=>{let o=eo(0,zt(1,(i-e)/(n-e)));return o*o*(3-2*o)},To=new Map,Ze=144;function sr(e,n){let i=e.geometry,o=i.attributes.position.array,u=i.index.array,f=n+":"+o.length;if(To.has(f))return To.get(f);let r=n===4,s=new Float32Array(Ze*4);function p(d,t){let l=20;for(let a=0;a<u.length;a+=3){let c=3*u[a],m=3*u[a+1],h=3*u[a+2];if(o[c+1]>2&&o[m+1]>2&&o[h+1]>2)continue;let g=o[m]-o[c],v=o[m+2]-o[c+2],y=o[h]-o[c],z=o[h+2]-o[c+2],k=g*z-v*y;if(zo(k)<1e-6)continue;let w=d-o[c],F=t-o[c+2],A=(z*w-y*F)/k;if(A<0||A>1)continue;let L=(g*F-v*w)/k;L<0||A+L>1||(l=zt(l,(1-A-L)*o[c+1]+A*o[m+1]+L*o[h+1]))}return l}for(let d=0;d<Ze;d++){let t=d*Mo*2/Ze,l=Sa(t),a=Aa(t),c=.62+.38*zo(l),m=Bt(-.22,.92,a),h=(r?5.18:n===2?5.809:5.94)+.32*c-.653*m,g=r?-.842:-.869,v=p(h*l,g+h*a);for(;v>1.3&&h>4.607;)h-=.319,v=p(h*l,g+h*a);let y=p((h-.61)*l,g+(h-.61)*a);if(v>1.3||y>1.3)throw Error("Open profile "+f+" at "+d);s[4*d]=h*l,s[4*d+1]=v+.304,s[4*d+2]=g+h*a,s[4*d+3]=zt(1.34,eo(-.37,(v-y)/.61))}let b=s.slice();for(let d=0;d<Ze;d++)for(let t=0;t<4;t++){let l=a=>b[4*((d+a+Ze)%Ze)+t];s[4*d+t]=.34*l(0)+.225*(l(-1)+l(1))+.105*(l(-2)+l(2))}return To.set(f,s),s}function Ta(e,n,i=!1){let o=e.children.find(A=>A.userData.acting);if(!o)return null;let u=o.userData.profileId,f=sr(o,u),r=n.geometry,s=r.attributes.position.array,p=i?26:76,b=i?r.userData.skinRows[0][0]:0,d=i?2:6,t=i?9:34,l=i?(A,L)=>3*(b+11*L+A):(A,L)=>3*(b+A*77+L),a=new st.Vector3,c=new st.Vector3,m=new st.Vector3,h=new st.Vector3,g=new st.Vector3,v=new st.Vector3,y=new st.Quaternion,z=new st.Vector3,k=!1,w=o.userData.cervical={rays:Ze,coverage:p,joining:0},F=[];for(let A=d+1;A<=t;A++){let L=(A-d)/(t-d),D=1-L;F.push([L,D*D*D,3*D*D*L,3*D*L*L,L*L*L,16*L*L*D*D,4*L*D*(1.33-2*L)])}return(A,L,D,_,x=0)=>{y.copy(e.quaternion);let B=-.804*e.rotation.y*Ze/(Mo*2),S=100;for(let U=0;U<p;U++){let R=U*2*Mo/p,T=Sa(R),C=Aa(R),M=U*Ze/p+B+2*Ze,P=rr(M),V=M-P,N=P%Ze*4,j=(P+1)%Ze*4,I=ee=>f[N+ee]+(f[j+ee]-f[N+ee])*V;a.fromArray(s,l(d,U)),h.set(I(0),I(1),I(2));let Y=I(3),q=Bt(.03,.91,C),E=Bt(.22,-.93,C),O=zo(T),X=A*T,G=ka((O-.706)/.243)*Bt(-.42,.39,C),te=ka((O-.325)/.297)*q;g.set(h.x*.165,Y,(h.z+.855)*.165).normalize().applyQuaternion(y),h.applyQuaternion(y).add(e.position);let ne=h.y-a.y,ae=eo(.06,ne);S=zt(S,ne),v.subVectors(h,a);let Q=zt(2.083,.371*v.length());if(m.copy(h).addScaledVector(g,-Q),m.y=eo(a.y+.162*ae,zt(h.y+.136,m.y)),c.set(a.x*(.842+.027*X),a.y+.337*ae,(a.z-1.916)*(.829+.046*L)+1.916),c.x+=.165*A-.32*D,c.z+=.327*L-.183*q-.217*E,ne<2.18){let ee=Bt(2.18,.43,ne);c.lerp(z.copy(a).lerp(h,.32),.786*ee),m.lerp(z.copy(a).lerp(h,.73),.712*ee)}let $=(u===4?-.283:u===2?-.133:-.182)+(.181-.127*X)*G+(.066+.092*x)*q-.108*te+.024*_+.047*E;for(let ee=d+1;ee<=t;ee++){let[,pe,re,ce,se,fe,ke]=F[ee-d-1],be=l(ee,U),ge=fe*$+.094*ke*G;s[be]=pe*a.x+re*c.x+ce*m.x+se*h.x+T*ge,s[be+1]=pe*a.y+re*c.y+ce*m.y+se*h.y+fe*(.167*x*q+.094*D*T+.034*_),s[be+2]=pe*a.z+re*c.z+ce*m.z+se*h.z+C*ge-fe*.129*E}}for(let U=d;U<=t;U++){let R=l(U,0),T=l(U,p);s[T]=s[R],s[T+1]=s[R+1],s[T+2]=s[R+2]}if(!k&&r.attributes.skinBind){let U=r.attributes.skinBind;for(let R=d;R<=t;R++)for(let T=0;T<=p;T++){let C=l(R,T);U.setXYZ(C/3,s[C],s[C+1]-47.83,s[C+2])}U.needsUpdate=!0,k=!0}w.joining=S}}var{sin:at,cos:to,exp:ir,abs:Lo,sqrt:Fs,min:lr,max:cr}=Math,nt=(e,n,i)=>{let o=cr(0,lr(1,(i-e)/(n-e)));return o*o*(3-2*o)},_e=e=>ir(-e*e),Ve=(e,n)=>_e(e/n)-.68*_e((e+.98*n)/(.72*n));function Ro(e,n,i,o){let u=e==="bridge",f=e==="lantern",r=i-(u?47:30.59),s=u?1.13:1,p=Lo(n)/s,b=nt(-11,-1.5,r),d=nt(8.8,3.54,p),t=nt(-2.04,6.25,o),l=.105*n-.095*at(.62*n),a=_e((n+.34)/4.36)*t;return b*d*(.23+.28*t+(f?1.07:u?.91:.926)*a+.19*l)}function Bs(e,n,i=0){let o=n==="bridge",u=n==="lantern",f=e,r=new Float32Array(f.length*2),s=u?1.068:o?.946:1,p=o?47.04:30.52,b=o?1.16:1;for(let d=0;d<f.length;d+=3){let t=f[d],l=f[d+1],a=f[d+2];if(l<-19||l>p+6)continue;let c=t>0?1:-1,m=Lo(t)/b,h=(l-p)/b,g=nt(1.27,6.73,Lo(a)),v=nt(-3,4,a),y=.32*c+.17*at(i),z=nt(-.37,-4.16,h)*nt(-17,-8,l),k=_e((h+4.37)/5.1),w=.21*at(.661*t-.396*h+.62*c),F=k*_e((m-13.62)/3.87),A=_e((h+1.68)/4.63)*_e((m-8.89)/3.094),L=_e((m-5.32+.393*h)/3.3)*_e((h+6)/7.6)*v,D=(.213*at(.836*h+.18*t+w)+.086*to(1.457*h-.48*t))*(.45+.5*g),_=_e((m-11.62)/4.64)*_e((h+10.92)/8.165),x=h+8.78-.537*(m-9)+.067*(m-12)*(m-12)+.37*c+w,B=h+13.16-.763*(m-11.32)+.071*(m-11.32)**2+1.58*y-.54*at(.55*m),S=.51*Ve(x,1.216)+.38*Ve(B,1.51)+.2*Ve(B+3.27+.27*m,.967),U=_e((m-8.87)/5.81)*_e((l-9.4)/6.29)*nt(1.48,7.51,l),R=l-10.73+.537*(m-6.71)-.53*to(.46*m)+1.237*y,T=.52*Ve(R,1.273)+.39*Ve(R+3.917-.28*m,.831)+.34*Ve(m+.29*l-14.87+w,1.09),C=t+.457*h+.031*h*h-.38*at(.68*h)+1.14,M=.24*Ve(.81*t-.93*h-7.19+.264*at(t*.72),.899)+.223*Ve(C,1.24)+.104*at(.64*t+1.18*h),P=_e((h+13.22)/10.24)*nt(1.43,8.88,m)*(.42*Ve(m+.184*h-6.71+w,1.387)+.321*Ve(m-.32*h-16.65+.31*at(h*.64),1.147)),V=.88*_*S+.92*U*T+L*M+(1-v)*P,N=g*(a<0?-1:1),j=Ro(n,t,l,a);f[d+1]+=.61*F-.62*A-j+L*D+.122*c*F,f[d]+=(.27*F-.163*A)*c+.148*_*at(.743*h+.256*t),f[d+2]+=N*s*(V*z+.109*F)+v*L*.13*to(1.073*h-.34*m);let I=d*2;r[I]=A+.55*F,r[I+1]=nt(-10,-1.9,h)*_e((m-4.3)/4.58),r[I+2]=_*N*s*(.47*Ve(B-1.331,1.324)-.35*Ve(x,1.26)+.24*Ve(B+2.33,1.19)),r[I+3]=N*(L*(.244*at(1.071*h+.332*t)+.173*to(2.138*h+.694*t))+.364*U*T),r[I+4]=N*(_*(.283*Ve(x+1.37,1.573)+.237*Ve(B-1.63,1.341))+U*.32*Ve(R-1.284,1.31)),r[I+5]=nt(-4.18,4.18,t)}return r}function Us(e,n,i,o,u,f,r,s,p,b){for(let d=0,t=0;d<n.length;d+=3,t+=6){let l=e[t+5],a=e[t],c=e[t+1],m=i+(o-i)*l,h=p+(b-p)*l,g=(l-.5)*2*r;n[d]+=c*(.461*u-.812*r)+a*(.224*u+.129*h),n[d+1]+=c*(.082*s+.281*g-.173*f+.145*m)+a*(.403*m+.104*s+.198*h+.421*g),n[d+2]+=c*(.226*f-.367*(l-.5)*u+.086*s)+a*(.235*m+.172*f+.134*h)+e[t+2]*(1.162*m+.139*f)+e[t+3]*(.782*s+.243*f+.5*h)+e[t+4]*h}}var{abs:za,exp:Ma,sin:Ut,cos:Fo,tanh:fr,max:pr,min:hr}=Math,it=(e,n,i)=>{let o=pr(0,hr(1,(i-e)/(n-e)));return o*o*(3-2*o)},lt=e=>Ma(-e*e);function La(e,n){let i={turn:0,tilt:0,nod:0,air:0,voice:0};e.parent.userData.nape=i;let o=n==="bridge",u=NaN,f=0,r=0,s=0,p=0;return(b=0,d=0,t=0)=>{let l=e.rotation,a=b-u,c=a<0||a>.213||!Number.isFinite(a)?1:1-Ma(-12.68*a);f+=(l.y-f)*c,r+=(l.x-r)*c,s+=(l.z-s)*c,p+=(d-p)*(c*.76+.24*(c===1));let m=i.turn=.71*f+.29*l.y,h=i.nod=.64*r+.36*l.x,g=i.tilt=.69*s+.31*l.z;i.voice=p;let v=i.air=Ut((o?1.473:1.63)*b-.392+.104*Fo(.713*b))-.34*p,y=fr((l.y-f)*3.1);return u=b,e.position.x=.934*Ut(m)-2.93*Ut(g)-.173*y+.174*t,e.position.y=e.position.y+(o?.378:.543)+.124*v-.641*(1-Fo(h*1.25))-.099*p-.138*za(t),e.position.z+=.76*Ut(h)-.373+.076*v+.156*(l.x-r),i}}function Ra(e,n,i,o){let u=e.geometry.attributes.position.array,f=o==="bridge",r=f?47:30.59,s=f?1.134:1,p=f?77:97,b=new Float32Array(u.length*2),d=i?f?6:14:34,t=Math.min(u.length,(d+1)*p*3);for(let l=0;l<t;l+=3){let a=u[l],c=u[l+1],m=u[l+2],h=za(a),g=c-r,v=l/3%p*Math.PI*2/(p-1),y=Fo(v),z=Ut(v),k=it(-.05,.91,y),w=.641+.237*g,F=it(3.83,.36,g),A=it(-3.18,-.13,g),L=lt((h/s-1.063-.344*g)/.922)*k,D=lt((h/s-2.45-.35*g)/1.216)*k,_=.212*lt((a-.09)/1.01)*lt((g-.613)/1.74)*k,x=lt((h/s-.62-w)/.871)*k,B=it(9,2.8,g),S=f?.224:.343,U=f?.213*k*lt(a/1.04)*lt((g-2.21)/1.28):0,R=B*(.083*L-.064*D-.616*_+.033*x+.198*F-S*A*(.68+.574*k)*it(-.391,1.59,g)+.054*lt((g-1)/2.18)*z)+U;u[l]+=z*R,u[l+1]-=Ro(o,a,c,m)*it(f?7.73:6.29,1.424,g),u[l+2]+=y*R-.249*it(-.376,1.773,g)*k*B;let T=2*l;b[T]=z,b[T+1]=y,b[T+2]=B*A*(.082*L+.056*x),b[T+3]=it(10.21,4.16,g)*it(-2.9,.17,g),b[T+4]=it(-2.4,3.29,g),b[T+5]=k*lt(a/1.439)*lt((g-2.76)/2.28)}return(l,a)=>{let{nod:c,tilt:m,turn:h,voice:g,air:v}=a,y=.417*h-.892*m;for(let z=0,k=0;z<t;z+=3,k+=6){let w=b[k+3],F=b[k+4],A=b[k],L=b[k+1],D=b[k+5]*g,_=b[k+2]*(.25-1.14*A*h+.48*c),x=.109*(v+.94*g)*F*w;l[z]+=w*y*(.29+.54*F)+A*(_+x*.47),l[z+1]+=w*(.072*v-.138*c+.443*A*m)+.354*D,l[z+2]+=w*(.323*c-.286*A*h+.063*v)+L*(_+x*.4)+.113*D}}}var Bo=`
vec4 nape(vec3 p) {
  float t=smoothstep(-.06,.08,p.z);
  float f=(p.y*(1.+1.27*t*t)+(.007+.007*t)*sin(p.z*40.+p.y*23.)+.014*t)*1000.;
  f+=.97*sin(121.*p.z+.38*f)+1.61*sin(p.z*56.+f*.297);
  float guard=1.-smoothstep(.055,.070,abs(p.y));
  float crest=.62*sin(f*.294+.32)+.35*sin(f*.88+.7)+.18*cos(f*1.75);
  float fine=1.-smoothstep(.15,1.6,fwidth(f));
  float sub=sin(5.25*f+crest*2.1)*.48+sin(f*8.14)*.32;
  float x=p.y*1000.;
  float arch=8.65*exp(-pow(abs(abs(x+2.)-25.)/14.,2.));
  float line=1000.*p.z+38.6+arch-.126*abs(x)+1.27*sin(.185*x+.37)
    +1.7*sin(.372*x+1.6)+3.23*crest+fine*sub*3.19;
  float fly=sin(2.62*f+.5*crest+4.*sin(473.*p.z+.44*f));
  float halfTone=smoothstep(.52,1.,fly)*(.69+.31*sin(1.11*f));
  float cut=1.-smoothstep(-.035,-.019,p.x);
  float cover=guard*cut*max(smoothstep(-11.2,7.,line),fine*.66*halfTone*smoothstep(-25.,-2.,line));
  float g=.53+.237*crest+.25*fine*sub+.145*sin(f*1.41+1.3);
  vec3 strand=vec3(.0056,.0048,.0047)+vec3(.021,.018,.015)*g*g;
  strand+=vec3(.014,.012,.011)*g*smoothstep(-.019,.054,p.z)*(.71+.28*cos(37.*p.y+41.*p.z));
  return vec4(strand,cover);
}`,Fa=`
   vec4 rearHair=nape(skull);
   float rear=rearHair.w;
   float warm=(1.-smoothstep(-.035,.008,skull.x))*(1.-smoothstep(-.037,-.017,skull.z));
   face=mix(face,vec3(.297,.145,.091),warm*.82);
   face=mix(face,rearHair.rgb,rear);
`;function Is(e,n,i=32.05,o=42.48){let u=e.material,f=u.onBeforeCompile,r={value:new Ne.Matrix4};e.onBeforeRender=()=>r.value.copy(n.matrix).invert(),u.onBeforeCompile=(y,z)=>{f.call(u,y,z),y.uniforms.faceSpace=r,y.vertexShader=`uniform mat4 faceSpace;varying vec3 occiput;
`+y.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     occiput=(faceSpace*vec4(position,1.)).zxy*.01;
   `),y.fragmentShader=Bo+`varying vec3 occiput;
`+y.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec4 hair=nape(occiput);
     float jawShadow=smoothstep(-.106,-.056,occiput.z);
     float cleft=1.-smoothstep(-.052,-.012,occiput.x);
     float ear=smoothstep(.025,.047,abs(occiput.y))*smoothstep(-.082,-.036,occiput.z);
     diffuseColor.rgb*=1.-jawShadow*(.286+.293*cleft)-.176*ear;
     diffuseColor.rgb*=mix(vec3(1.),vec3(1.025,.922,.89),jawShadow);
     diffuseColor.rgb=mix(diffuseColor.rgb,hair.rgb,hair.a);
   `).replace("#include <opaque_fragment>",`
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.8);
    outgoingLight+=diffuseColor.rgb*vec3(.087,.046,.02)*rim*(1.-hair.a);
    outgoingLight=mix(outgoingLight,hair.rgb*.87,.874*smoothstep(.13,.91,hair.a));
    #include <opaque_fragment>
   `)},u.customProgramCacheKey=()=>f.toString()+"|nape";let s=n.getObjectByName("BakerFace")||n.getObjectByName("CrewFace");wa(u,e,null,i,!s);let p=s?.userData.role||"bridge",b=La(n,p),d=Ra(e,i,s,p),t=s?null:Ta(n,e);s&&ya(e,s,p);let l=e.geometry,a=l.attributes.position,c=a.array.slice(),m=a.count,h=new Float32Array(m),g=new Ne.Vector3,v=new Ne.Matrix4;for(let y=0;y<m;y++)h[y]=.828*Ne.MathUtils.smoothstep(c[3*y+1],i-1.32,o);return(y,z,k)=>{let w=b(y,z,k);n.updateMatrix(),r.value.copy(n.matrix).invert(),v.makeTranslation(-n.position.x,-n.position.y,-n.position.z).premultiply(n.matrix);let F=a.array;F.set(c);for(let A=0;A<m;A++){let L=h[A];if(!L)continue;let D=A*3;g.fromArray(c,D).applyMatrix4(v),F[D]=c[D]+(g.x-c[D])*L,F[D+1]=c[D+1]+(g.y-c[D+1])*L,F[D+2]=c[D+2]+(g.z-c[D+2])*L}d(F,w),t?.(w.turn,w.nod,w.tilt,w.air,w.voice),a.needsUpdate=!0,ot(l),pa(l)}}function ur(e,n){let i=e.attributes.position,o=n.clone().invert(),u=new Ne.Vector3,f=new Float32Array(23547),r=new Float32Array(i.count*3),s=e.groups.find(p=>p.materialIndex===4);for(let p=s.start;p<s.start+s.count;p++){let b=e.index.getX(p);r[b*3]===0&&(u.fromBufferAttribute(i,b).applyMatrix4(o),r[3*b]=u.x,r[3*b+1]=u.y*1e3+70,r[3*b+2]=u.z*1e3+68)}for(let p=s.start;p<s.start+s.count;p+=3){let b=3*e.index.getX(p),d=3*e.index.getX(p+1),t=3*e.index.getX(p+2);if(r[b]>-.005&&r[d]>-.005&&r[t]>-.005)continue;let l=r[b+1],a=r[b+2],c=r[d+1],m=r[d+2],h=r[t+1],g=r[t+2],v=c-l,y=m-a,z=h-l,k=g-a,w=v*k-y*z;if(Math.abs(w)<1e-7)continue;let F=Math.max(0,Math.ceil(Math.min(l,c,h))),A=Math.min(140,Math.floor(Math.max(l,c,h))),L=Math.max(0,Math.ceil(Math.min(a,m,g))),D=Math.min(166,Math.floor(Math.max(a,m,g)));for(let _=L;_<=D;_++)for(let x=F;x<=A;x++){let B=((x-l)*k-(_-a)*z)/w,S=((_-a)*v-(x-l)*y)/w;if(B<0||S<0||B+S>1)continue;let U=(1-B-S)*r[b]+B*r[d]+S*r[t],R=_*141+x;U<f[R]&&(f[R]=U)}}return(p,b)=>{let d=p*1e3+70,t=b*1e3+68,l=d|0,a=t|0,c=l+a*141,m=f[c],h=f[c+1],g=f[c+141],v=f[c+142];return!m||!h||!g||!v?0:(m+(h-m)*(d-l))*(1-t+a)+(g+(v-g)*(d-l))*(t-a)}}function Es(e,n,i){let o=ur(n,i),u=[],f=[],r=[],s=[],p=579551,b=()=>(p=Math.imul(p,16807)>>>0)/4294967296;for(let a=0;a<606;a++){let c=(a+.6*b())/606,m=2*c-1,h=b()*6.2832,g=.057*m+.00107*Math.sin(m*35.67),v=a%6===0,y=b(),z=26e-5+.0014*b()**2+(v?.0036:0),k=-.036-.009*Math.exp(-(((Math.abs(m+.044)-.44)/.26)**2))+.0081*Math.abs(m)+.0021*Math.sin(12.1*m)-b()**2*(v?.018:.008),w=.2+.57*b(),F=56e-6+114e-6*b()**2,A=.004+.03*b()**3+(v?.008:0),L=.87+.15*b(),D=.0025*b()+.003,_=-1;for(let x=0;x<=24;x++){let B=x/24,S=k+(.063+.046*y-k)*B,U=g*(1-.493*B*B)-(.0056+.004*B)*Math.sin(40*S+g*23)-.0081*B+D*Math.sin(3.5*B+h)*(.29+B*.42)+5e-4*Math.sin(14*B+h),R=o(U,S);if(R>-.018){_=-1;continue}let T=u.length/3,C=Math.sin(B*Math.PI)**.72,M=F*(.07+.93*C),P=R-(18e-5+C*z);u.push(P,U-M,S,P,U+M,S);for(let V=0;V<2;V++)r.push(A*L,A*.857,A*.731),s.push((B<.08?.92:.65)*C**.52*w);_>=0&&f.push(_,_+1,T,T,T+1,_+1),_=T}}let d=new Ne.BufferGeometry;d.setIndex(f);for(let[a,c,m]of[["position",u,3],["color",r,3],["density",s,1]])d.setAttribute(a,new Ne.Float32BufferAttribute(c,m));let t=new Ne.MeshBasicMaterial({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ne.DoubleSide,forceSinglePass:!0});t.onBeforeCompile=a=>{a.vertexShader=`attribute float density;varying float weight;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 weight=density;`),a.fragmentShader=`varying float weight;
`+a.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=weight;
 #include <opaque_fragment>`)};let l=new Ne.Mesh(d,t);l.name="颈后 · 拢发与碎发",e.add(l)}import*as Ua from"../../vendor/three.module.js";var Ba={tea:"yun",bridge:"cable",steam:"qinghe",lantern:"luzhu"};async function Os(e,n){if(!Ba[e]||!n)return null;let i="./art/"+Ba[e]+(e==="bridge"?"-panel":"-cast"),[o,u]=await Promise.all([fetch(new URL(i+".bin",new URL("../six/",import.meta.url).href)),n(new URL(i+".webp",new URL("../six/",import.meta.url).href).href)]);if(o.ok===!1)throw Error("Missing facial alignment "+e);let f=await o.arrayBuffer();return u.flipY=!1,u.needsUpdate=!0,u.anisotropy=4,{sheet:u,fit(r,s){let[p,b,d,t]=new Uint32Array(f,0,4),l=r.attributes.position,a=l.array;if(p!==l.count||t*7!==s.length||f.byteLength!==16+b*14+d*8)throw Error("Mismatched head "+e);let c=new Uint16Array(f,16),m=new Int16Array(f,16),h=new Uint16Array(p*3);for(let g=0;g<7*b;g+=7){let v=c[g]*3;a[v]+=m[g+1]/174e4,a[v+1]+=m[g+2]/174e4,a[v+2]+=m[g+3]/174e4,h[v]=c[g+4],h[v+1]=c[g+5],h[v+2]=c[g+6]}for(let g=b*7;g<c.length;g+=4){let v=c[g]*7;s[v+1]+=m[g+1],s[v+2]+=m[g+2],s[v+3]+=m[g+3]}l.needsUpdate=!0,r.setAttribute("panelAt",new Ua.BufferAttribute(h,3,!0))}}}var Na=`
 #if SKIN_PANEL
    vec2 sourceST=panelUV.xy;
    vec2 ux=dFdx(sourceST),uy=dFdy(sourceST);
    vec3 sampleSkin=textureGrad(profileInk,sourceST,ux,uy).rgb;
    vec3 coarseSkin=textureLod(profileInk,sourceST,4.35).rgb;
    float lamination=panelUV.z;
    #if PORTRAIT
       // Suppress immobile dark strokes on the original skin. Sample
       // along the lid rather than across the crease or into the iris.
       float bankDist=max(skinRim.x,skinRim.y);
       float lidSkin=skinRim.z*smoothstep(.14,.59,bankDist)*
                     (1.-smoothstep(2.46,3.85,bankDist));
       if(lidSkin>.001){
          float slope=(skinRim.x>skinRim.y?.046:-.018)*(halfNose-29.)*side;
          vec2 march=vec2(1.,clamp(slope,-.65,.56))/1254.;
          vec3 prev=textureLod(profileInk,sourceST-2.34*march,.38).rgb;
          vec3 next=textureLod(profileInk,sourceST+2.34*march,.38).rgb;
          vec3 clear=max(sampleSkin,(prev+next)*.48);
          sampleSkin=mix(sampleSkin,clear,.63*lidSkin);
          // On the upper lid the original fold becomes compressed in
          // profile. Carry the tone of the two adjoining rolls into it.
          #if PORTRAIT == 1
             float groove=lidSkin*smoothstep(.49,1.19,skinRim.x);
             vec2 crossUV=vec2(-march.y,march.x)*3.12;
             vec3 roll=.5*(textureLod(profileInk,sourceST+crossUV,.72).rgb+
                            textureLod(profileInk,sourceST-crossUV,.72).rgb);
             sampleSkin=mix(sampleSkin,max(roll*.973,sampleSkin),.53*groove);
          #endif
       }
    #endif
    float relief=sampleSkin.g-coarseSkin.g;
    float tone=smoothstep(.049,.214,coarseSkin.g);
    float smoothZone=smoothstep(.133,.36,sampleSkin.r);
    float lipArea=smoothstep(.228,.541,(sampleSkin.r-sampleSkin.g)/max(.031,sampleSkin.r))*
        smoothstep(-69.,-54.,detailAt.z)*(1.-smoothstep(-42.,-26.,detailAt.z))*(1.-smoothstep(21.,26.,halfNose));
    float lightCompensation=clamp(.253-.873*coarseSkin.g,-.117,.185)*tone;
    float bloom=(1.-smoothstep(27.,52.,halfNose))*.067;
    #if BOATMAN
       vec3 front=sampleSkin*vec3(.837,.831,.824);
    #else
       vec3 front=sampleSkin*vec3(.868,.902,.937);
    #endif
    front*=1.+lightCompensation;
    front*=1.-bloom*smoothstep(.26,.51,sampleSkin.g);
    // Real lashes rotate at the margin. With the upper lid closed, an
    // exposed strip of palpebral skin takes the place of the old lash
    // colour. Estimate the local flesh tone from the fixed, unoccluded
    // orbital skin. Never stretch dark hairs across the extended surface.
    float archDistance=skinRim.x;
    float arcHeight=-skinRim.x-skinRim.y;
    float innerCorner=smoothstep(1.8,5.933,arcHeight);
    float movingLid=skinRim.z*innerCorner*smoothstep(-.072,.283,archDistance)*
                     (1.-smoothstep(2.637,4.51,archDistance));
    float releaseFold=smoothstep(.097,.867,lidFold);
    releaseFold=releaseFold*(1.98-.98*releaseFold);
    #if PORTRAIT
       // As the lid opens out, the skin that was hidden in the fold
       // should share the hue of the orbital skin, including in dusk.
       float covered=skinRim.z*smoothstep(.21,.875,lidFold)
                 *smoothstep(.38,4.01,arcHeight)*smoothstep(-.228,.081,archDistance)
                 *(1.-smoothstep(2.26,6.2,archDistance));
       vec3 foldedSkin=sampleSkin;
    #endif
    if(movingLid*releaseFold>.00001){
       float shelf=1.-smoothstep(.026,1.267,archDistance);
       float creaseY=1.156+1.174*smoothstep(20.2,39.6,halfNose)+.097*sin(.41*halfNose+.25*side);
       float rimLine=exp(-pow(abs(archDistance-creaseY)/.438,2.));
       vec2 alongArc=vec2(5.624,clamp((halfNose-29.7)*.221,-2.7,2.9)*side)/1254.;
       // Filter only in the region of migrating coverage. Use explicit
       // texture levels to avoid divergent-derivative artefacts in a wink.
       vec2 above=sourceST-vec2(0.,24.42-2.38*archDistance)/1254.;
       vec3 orbital=(textureLod(profileInk,above+alongArc,2.64).rgb+
                     textureLod(profileInk,above-alongArc,2.64).rgb)*.5;
       vec3 localSkin=textureLod(profileInk,sourceST,2.785).rgb;
       // Carry back the soft resonances of the original crease. Restore
       // only micro relief from below the brow, never its dark hairs.
       // Unfold the finer lines along the mobile skin's reference arclength.
       // High-pass from this character's lateral cheek carries pores without
       // introducing either its colour or the original illumination.
       vec2 poreST=vec2(.516+.134*side,.618)+vec2((halfNose-30.)*.0047*side,
                     -(archDistance-1.41)*.0103+.0013*sin(halfNose*.717));
       #if BOATMAN
         poreST.y-=.121;
       #endif
       float meanCheek=textureLod(profileInk,poreST,2.23).g;
       float detail=textureLod(profileInk,poreST,.264).g-meanCheek;
       float poreLight=clamp(detail/max(.09,meanCheek),-.138,.135)*softSkin;
       vec3 grazing=mix(orbital,localSkin,.569-.243*shelf);
       vec3 lowerTone=mix(vec3(.956,.927,.916),vec3(.726,.559,.538),shelf);
       float occlude=1.-.234*rimLine+.674*poreLight;
       #if BOATMAN
          lowerTone*=vec3(.859,.896,.882);
          occlude+=.316*poreLight;
       #endif
       front=mix(front,grazing*lowerTone*occlude,movingLid*releaseFold);
       relief*=1.-movingLid*releaseFold;
    }
    #if PORTRAIT
       if(covered>.00001){
          // Stay below the brow, on a line running parallel to this
          // actor's lid. Move away from the old dark lash line at the rim.
          vec2 tangentUV=vec2(6.3,side*clamp(.21*(halfNose-28.),-2.3,2.4))/1254.;
          vec2 tissueUV=sourceST-vec2(0.,clamp(30.4-4.71*archDistance,2.9,31.))/1254.;
          vec3 softTone=.42*textureLod(profileInk,tissueUV,2.18).rgb+
               .29*(textureLod(profileInk,tissueUV+tangentUV,2.27).rgb+
                    textureLod(profileInk,tissueUV-tangentUV,2.27).rgb);
          // Keep pore scale nearly constant as the upper lid traverses
          // the globe. Detail is relative to the immediate surround.
          vec2 grainST=vec2(.518+.136*side+(halfNose-29.6)*.00448*side,
                             .637-archDistance*.0126+.0018*cos(.628*halfNose));
          float meanTone=textureLod(profileInk,grainST,2.05).g;
          float pore=(textureLod(profileInk,grainST,.291).g-meanTone)/max(.102,meanTone);
          float fineSkin=clamp(pore,-.115,.115)*softSkin;
          float rootTurn=1.-smoothstep(.032,.91,archDistance);
          float arc=2.22+.72*smoothstep(22.,36.,halfNose)+.081*sin(.738*halfNose+.24*side);
          float upperCrease=exp(-pow(abs(archDistance-arc)/.361,2.));
          float bulge=exp(-pow(abs(archDistance-1.32)/1.003,2.));
          float fall=.763+.087*bulge-.118*upperCrease-.26*rootTurn;
          foldedSkin=softTone*vec3(1.026,.964,.961)*(fall+.861*fineSkin);
          front=mix(front,foldedSkin,.65*covered);
       }
    #endif
    float lines=smoothstep(1.4,5.1,skinRim.x)*onUpper;
    vec3 warmLit=mix(front,front*(1.+.129*lines*flatFold),tone);
    front=mix(warmLit,vec3(1.037,.946,1.006)*front,lipArea*.75);
    // Keep both brows distinct. Avoid doubled dark hairs in the overlap.
    float browPanel=smoothstep(11.,19.,detailAt.z)*(1.-smoothstep(34.,45.,detailAt.z))*
                      (1.-smoothstep(46.,59.,halfNose));
    lamination=mix(lamination,smoothstep(.085,.69,lamination),browPanel);
    face=mix(face,front,lamination);
    facialGrain=clamp(relief,-.101,.091)*smoothZone*lamination;
 #endif
`;var Se={R:[[33,24570,6610,24572,1887,24577,6612,24580,246,13597,3455,13599,892,13602,3457,13605,161,25218,6754,25221,1914,25227,6757,25230,160,14676,3769,14679,993,14685,3772,14688,159,13554,3442,13557,888,13563,3445,13566,158,14629,3755,14631,988,14634,3757,14637,157,13073,3301,13075,842,13078,3303,13081,173,16971,4428,16973,1200,16976,4430,16979,133],[33,16319,4244,16316,1143,16313,4242,16311,7,18449,4847,18446,1329,18443,4845,18441,163,15900,4126,15897,1107,15891,4123,15888,144,25386,6793,25383,1922,25378,6791,25376,145,27e3,7126,26997,1970,26992,7124,26990,153,14464,3708,14461,973,14455,3705,14452,154,13862,3533,13859,917,13853,3530,13850,155,24554,6605,24551,1885,24546,6603,24544,133]],L:[[263,22478,6027,22483,1712,22500,6032,22498,466,19652,5208,19657,1450,19670,5211,19668,388,19092,5038,19089,1392,19083,5035,19080,387,30492,7816,30489,2051,30484,7814,30482,386,29706,7651,29703,2025,29697,7648,29694,385,30439,7805,30443,2049,30454,7807,30452,384,24620,6620,24617,1888,24612,6618,24610,398,24642,6625,24639,1889,24634,6623,24632,362],[263,24694,6636,24696,1891,24701,6638,24704,249,33032,8305,33034,2100,33023,8303,33019,390,31342,7992,31345,2077,31351,7995,31354,373,19290,5098,19293,1413,19299,5101,19302,374,21592,5775,21595,1633,21601,5778,21604,380,30318,7780,30320,2046,30325,7782,30328,381,29884,7689,29886,2032,29891,7691,29894,382,22963,6164,22965,1753,22968,6166,22971,362]],lips:[[78,16091,4180,16093,1124,16096,4182,16099,191,25094,6728,25097,1910,25103,6731,25106,80,15737,4081,15739,1094,15742,4083,15745,81,15836,4109,15839,1103,15845,4112,15848,82,16669,4343,16671,1174,16674,4345,16677,13,31868,8095,31870,2088,31859,8093,31855,312,31298,7982,31301,2075,31307,7985,31310,311,31232,7969,31234,2073,31223,7967,31219,310,18904,4983,18907,1375,18913,4986,18916,415,31498,8024,31500,2081,31489,8022,31485,308],[78,26132,6956,26129,1951,26124,6954,26122,95,15624,4048,15621,1083,15615,4045,15612,88,27024,7132,27021,1971,27015,7129,27012,178,17057,4451,17054,1206,17051,4449,17049,87,15456,4e3,15453,1068,15447,3997,15444,14,31026,7927,31023,2067,31017,7924,31014,317,32083,8135,32087,2091,32098,8137,32096,402,21634,5787,21631,1636,21625,5784,21622,318,31144,7950,31141,2070,31136,7948,31134,324,20336,5408,20333,1514,20327,5405,20324,308]]};var{min:mr,max:Da,exp:dr}=Math;function Ca(e,n){let i=[...Se.R,...Se.L],o=new Map,u=[];for(let p of i)for(let b of p)o.has(b)||(o.set(b,u.length),u.push(b*3));let f=[];for(let p=0;p<e.length;p+=3){let b=e[p],d=e[p+1],t=e[p+2];if(b<.057||t>.021||t<5e-4||Math.abs(d)>.048||Math.abs(d)<.01||o.has(p/3))continue;let l=9e-6,a;for(let c of d<0?Se.R:Se.L)for(let m=0;m<c.length-1;m++){let h=3*c[m],g=3*c[m+1],v=e[g]-e[h],y=e[g+1]-e[h+1],z=e[g+2]-e[h+2],k=b-e[h],w=d-e[h+1],F=t-e[h+2],A=Da(0,mr(1,(v*k+y*w+z*F)/Da(1e-13,v*v+y*y+z*z))),L=(k-A*v)**2+(w-A*y)**2+(F-A*z)**2;L<l&&(l=L,a=[o.get(h/3),o.get(g/3),A])}if(a){let[c,m,h]=a,g=dr(-l/1345e-9);f.push(p,c*3,m*3,g*(1-h),g*h),n[p/3]=1}}let r=new Float32Array(f),s=new Float32Array(u.length*3);return(p,b)=>{if(!b){for(let d=0;d<u.length;d++){let t=u[d];s[d*3]=p[t],s[d*3+1]=p[t+1],s[d*3+2]=p[t+2]}return}for(let d=0;d<u.length;d++){let t=u[d];s[d*3]=p[t]-s[d*3],s[d*3+1]=p[t+1]-s[d*3+1],s[d*3+2]=p[t+2]-s[d*3+2]}for(let d=0;d<r.length;d+=5){let t=r[d],l=r[d+1],a=r[d+2],c=r[d+3],m=r[d+4];p[t]+=c*s[l]+m*s[a],p[t+1]+=c*s[l+1]+m*s[a+1],p[t+2]+=c*s[l+2]+m*s[a+2]}}}var{abs:Uo,exp:gr,tanh:vr}=Math,Nt=e=>e*e;function br(e,n,i,o){let u=new Map;for(let a=0;a<i.length;a+=o)u.set(i[a]/3,a);let[f,r]=Se.lips,s=[f,r],p=new Map;for(let a of u.keys())e[3*a]>.057&&Uo(e[3*a+1])<.024&&Uo(e[a*3+2]+.05)<.007&&p.set(a,[]);for(let a=0;a<n.length;a+=3){let c=n[a],m=n[a+1],h=n[a+2];!p.has(c)||!p.has(m)||!p.has(h)||(p.get(c).push(m,h),p.get(m).push(c,h),p.get(h).push(c,m))}let b=new Map,d=[],t=[];for(let a=0;a<f.length;a++){let c=u.get(f[a]),m=u.get(r[a]),h=[];for(let g=0;g<o;g++)h.push(g===0?0:.5*(i[m+g]-i[c+g]));t.push(h);for(let g=0;g<2;g++){let v=s[g][a];p.has(v)&&(b.set(v,{side:g,j:a,d:0}),d.push(v))}}let l=(a,c)=>Math.hypot(e[a]-e[c],e[a+1]-e[c+1],e[a+2]-e[c+2]);for(let a=0;a<d.length;a++){let c=d[a],m=b.get(c);for(let h of p.get(c)){let g=m.d+l(c*3,h*3);g>.0041||g>=(b.get(h)?.d??1)-1e-9||(b.set(h,{side:m.side,j:m.j,d:g}),d.push(h))}}for(let[a,{j:c,side:m,d:h}]of b){let g=u.get(a),v=s[m],y=3*a,z=c,k=c,w=0,F=1/0;if(h>0)for(let L=Math.max(0,c-3);L<Math.min(v.length-1,c+3);L++){let D=3*v[L],_=3*v[L+1],x=e[_]-e[D],B=e[_+1]-e[D+1],S=e[_+2]-e[D+2],U=e[y]-e[D],R=e[y+1]-e[D+1],T=e[y+2]-e[D+2],C=Math.max(0,Math.min(1,(U*x+R*B+T*S)/(x*x+B*B+S*S))),M=Nt(U-x*C)+Nt(R-B*C)+Nt(T-S*C);M<F&&(F=M,z=L,k=L+1,w=C)}let A=(m?-1:1)*xt(.0041,26e-5,h);for(let L=1;L<o;L++)i[g+L]+=A*((1-w)*t[z][L]+w*t[k][L])}}function Va(e,n,i){let o=[];for(let r=0;r<e.length;r+=3){let s=1e3*e[r],p=1e3*e[r+1],b=Uo(p),d=1e3*e[r+2];if(s<30||d>54||d<-81||b>65)continue;let t=vr(.241*p),l=xt(33,63,s),a=xt(48,66,s),c=(T,C,M,P,V=0)=>gr(-Nt((b-T+V*(d-C))/M)-Nt((d-C)/P)),m=a*c(31.6,4.98,11.51,4.66,-.08),h=l*c(36,-4,15.61,7.82,-.15),g=l*c(36.2,-20.62,15.1,14.7,.221),v=l*c(24.17,-27.41,7.2,14.1,.338),y=l*c(24.84,-42.71,5.412,9.21,.184),z=a*c(19.72,-49.32,6.84,6.56,.087),k=a*c(0,-51.83,8.91,8.064),w=a*c(8.3,-45.3,9.7,7.1,-.045),F=a*c(13.2,-26.6,8.2,8.36,.13),A=l*c(12.78,25.31,10.81,8.43,-.19),L=l*c(41.38,29.21,13.87,9.98,.17),D=l*c(5.06,-62.44,17.32,7.43),_=l*c(43.17,8.02,9.65,11.81,-.09),x=a*c(30.89,5.91,7.61,4.43,.087),B=a*c(33.37,14.94,9.76,5.4,.173),S=l*c(42.48,-11.349,13.87,12.51,.309),U=l*c(19.11,25.32,12.51,11.377,.281),R=l*c(22.54,-35.2,6.83,11.64,.372);m+h+g+v+y+z+k+w+F+A+L+D+_+x+B+S+U+R<.001||(o.push(r,t,m,h,g,v,y,z,k,w,F,A,L,D,_,x,B,S,U,R),n[r/3]=1)}br(e,i,o,20);let f=new Float32Array(o);return(r,s)=>{if(!s.acting)return;let{fullness:p,dimples:b,cornerLead:d,upper:t,cheekSide:l,lower:a,browKnits:c,blink:m,press:h}=s,g=1-.98*m,{respond:v,mouthPad:y,joy:z,innerLift:k,soften:w}=s;for(let F=0;F<f.length;F+=20){let A=f[F],L=f[F+1],D=f[F+2],_=f[F+3],x=f[F+4],B=f[F+5],S=f[F+6],U=f[F+7],R=f[F+8],T=f[F+9],C=f[F+10],M=f[F+11],P=f[F+12],V=f[F+13],N=f[F+14],j=f[F+15],I=f[F+16],Y=f[F+17],q=f[F+18],E=f[F+19],O=z*(1+.146*L*d),X=g*O,G=p+L*.147*d,te=b+L*.108*d,ne=a+L*l,ae=ne*g,Q=s.brow+L*s.archAside;r[A]+=.001*(.48*_*ne+.301*D*ae+.551*x*G+.34*B*te-.714*S*te-.61*U*G+.192*C*t-.29*R*G+.178*M*c+.351*x*v+.226*_*v-.34*S*v+.64*R*y+.31*V*y+O*(.741*Y-.41*U-.279*E+.162*C-.238*R)+X*(.31*j+.153*I)+.231*q*k),r[A+1]+=.001*L*(1.238*U*G+.611*S*te+.38*x*G+.452*T*G+.278*C*t-1.281*M*c-.213*N*ae-.153*D*ae+.157*U*v-.328*N*v*g+O*(.926*U+.419*Y+.219*C+.24*S)+.53*q*k-(.161*N+.123*j)*X),r[A+2]+=.001*(1.534*D*ae+.851*_*ne+.948*x*G+.65*B*te+.68*S*te+U*(1.393*G+.444*L*d)+R*(1.487*G+.046*h*s.acting)+.512*T*t+.521*C*t+M*(.63*Q-.956*c)+.988*P*Q-.081*V*G+.385*N*ae+v*(.31*_+.382*x+.138*B+.127*N*g)+y*(.417*V+.59*R-.149*U)+O*(1.461*U+.937*S+.284*T+.319*C+1.016*Y+.429*E-.156*R)+(1.28*q+.432*M)*k-.287*P*w+(.572*j-.318*I+.311*N)*X+.152*I*k*g)}}}import*as De from"../../vendor/three.module.js";import*as qa from"../../vendor/three.module.js";var{sin:Oe,cos:xr,min:ei,max:oo,tanh:No,atan2:Pa,hypot:ja,abs:yr}=Math,wr={point:1,tx:0,tz:-.46,dx:0,dz:0,near:0,mark:0,tense:0,soft:0,brow:0,aside:0,knit:0,fullness:0,cheek:0,warmth:.18,bias:0,mouth:.16,round:0,seal:0,squint:0,sample:4.4,release:0,reflect:0,lag:0,close:()=>0};function _a(e,n,i,o){let u=oo(.151,e.x-.067),f=e.y-n*(o?.0316:.0298),r=Pa(f,u),s=Pa(e.z-.009,ja(u,f)),p=1/oo(1,ja(r/.634,s/.752));return[(i?4.17:4.31)*No(r*p*2.48),s>0?2.95*No(s*p*3.96):3.084*No(s*p*3.72)]}function Ia(e,n){let i=e==="tea",o=e==="bridge",u=n.userData.eyelid={value:0},f=new qa.Vector3,r={},s=i?.973:o?3.389:5.211;return(p,b,d,t,l,a,c,m=0,h=0,g,v)=>{let y=g?.act??wr,z=b+s,k=z*1.521+.251*Oe(z*.71),w=xr(k),F=Oe(k)+.139*Oe(z*3.19),A=y.reflect,L=y.cheek,D=y.fullness,_=rt(y.tense),x=rt(y.mark),B=1-.72*_,S=rt(y.seal),U=y.release,R=(i?1:-1)*(.0049+.0016*Oe(b*.817)),T=rt(y.close(-R*.5)),C=rt(y.close(R*.5)),M=xo(0,T),P=xo(1,C),V=.5*(T+C);u.value=V;let N=rt(y.point);if(v)r.x=v.x,r.z=v.z,r.range=v.range;else{t?p.worldToLocal(f.copy(t)):f.set(1,0,0);let se=_a(f,-1,i,o),fe=_a(f,1,i,o),ke=z%5.783,be=bo(ke,.826,.895,1.173,1.258)-.72*bo(ke,3.49,3.582,4.21,4.332),ge=vo(.5*(se[0]+fe[0]),y.tx??0,N)+y.dx+(o?0:.158*be+.041*Oe(3.171*z)),xe=vo(.5*(se[1]+fe[1]),y.tz??0,N)+y.dz+(o?0:.093*be+.057*F);r.range=la(f,y,o),r.x=bt(-3.84,3.84,ge),r.z=bt(i?-3.127:-3.31,2.94,xe+.25-(o?0:.136*V))}o&&(r.squeeze=y.close(0,!0),r.busy=y.busy??0,r.lidTrail=y.lidTrail??0);let j=na(y.sample),I=se=>.5*(j[1+se*2]+j[2+se*2]),Y=se=>j[2+se*2]-j[1+se*2],q=(i?1:-1)*(Y(0)*.69+Y(1)*.93),E=I(0),O=I(2),X=I(3),G=I(4),te=y.bias+.034*Oe(1.41*z)+A*.362*q,ne=bt(-.121,1.31,y.warmth+.046*F*B+.028*Oe(z*2.628)+.187*(I(1)-.2)*A),ae=L*(.687+1.02*X),Q=bt(.002,.344,y.squint+.021*_+.094*ae+.062*G*A+.024*xt(1.94,3.582,yr(r.x))+.008*(1+F)),$=bt(-.55,1.14,y.brow+.234*x-.181*_+.136*L-.163*V+.027*Oe(z*3.16)+.118*I(7)*A+.076*F),ee=oo(.009,y.mouth+.27*F*B+.115*Oe(z*2.09)+.208*O*A),pe=bt(.006,6.98,ee*(1-.858*S)),re=rt((.764+.212*S+.146*_+.066*w+.112*I(5)*A)*xt(1.591,.07,pe)*(1-.76*U)),ce=y.round+.148*_+.056*w-.111*ne;return Object.assign(r,{time:b,breath:F,inhale:w,acting:1,blink:V,lidR:M.travel,lidL:P.travel,shutter:M.top,domeR:M.depth,domeL:P.depth,slipR:M.slip,slipL:P.slip,grin:ne,asym:te,effort:_,jaw:pe,press:re,purse:ce,shift:.124*Oe(z*1.89)+.237*te+.252*m*Oe(7.778*b),brow:$,archAside:y.aside+.104*te+.029*Oe(z*1.21),squint:Q,lidLag:y.lag+.024*oo(0,-r.z)-.041*x,lidOffset:.022*te+.039*Y(4)*A+.008*Oe(b*.851),surprise:.337*x+.368*$-.11*_+.271*U+.11*m,attention:.397*x+.371*L+.062*F-.043*_+.131*$,vent:.814*U+.185*m+.17*w,crease:rt(.496*ne+.529*L+.046*_),flush:rt((g?.flush||0)*.884+.371*ae+.156*B*D),gather:.346*L+.084*U,smileCheek:.603*L+.195*D,cheekSide:.516*te+.178*q*A,lower:.66*ae+.229*G*A+.201*y.squint,fullness:D*(.76+.267*E),dimples:.744*D+.283*ae*E,cornerLead:1.953*te+.41*q*A,upper:.511*O*A+.174*U+.211*m,joy:.665*ae+.079*D,innerLift:.411*x+.92*$+.163*I(6)*A,soften:y.soft,respond:.178*x+.371*ae+.077*U,browKnits:y.knit+.089*S,mouthPad:.239*S+.133*U-.144*D,lightResponse:-.147*y.mark-.117*N+.156*U+.057*F})}}import*as Ya from"../../vendor/three.module.js";var{min:Do,max:ao,abs:Oa,exp:Wa}=Math;function Ea(e,n){let i=0;for(;i<e.length-2&&e[i+1].y>n;)i++;let o=e[i],u=e[i+1],f=ao(0,Do(1,(o.y-n)/ao(1e-6,o.y-u.y)));return[o.z+f*(u.z-o.z),o.def+f*(u.def-o.def)]}function kr(e,n){let i=e.map(o=>({y:Oa(n[3*o+1])*1e3,z:n[3*o+2]*1e3,def:0}));for(let o=1;o<i.length-1;o++){let u=i[o],f=0,r=0;for(let s=0;s<i.length;s++){let p=i[s],b=Wa(-(((p.y-u.y)/1.84)**2)),d=(i[ao(0,s-1)].y-i[Do(s+1,i.length-1)].y)*b;f+=d*(p.z-u.z),r+=d}u.def=f/r*Math.min(1,(i[0].y-u.y)*1.516,(u.y-i.at(-1).y)*1.621)}return i}function Ha(e){let n=e.attributes.position,i=n.array,o=new Float32Array(n.count*3),u=[Se.L,Se.R].map(r=>r.map(s=>kr(s,i))),f=r=>u[r<0?1:0];for(let r=0;r<i.length;r+=3){let s=i[r]*1e3,p=Oa(i[r+1])*1e3,b=i[r+2]*1e3;if(s<42||b<-13||b>36||p<6||p>58){o[r]=o[r+1]=20;continue}let[d,t]=f(i[r+1]),l=d[0].y-d.at(-1).y,a=(d[0].y-p)/l,[c,m]=Ea(d,p),[h,g]=Ea(t,p),v=b-c,y=h-b,z=ao(0,Do(1,(s-47)/14,a*18,(1-a)*16)),k=z*z*(3-2*z),w=v>y?v:y;if(w<7){let F=(v>y?.487*m:.761*g)*Wa(-((w/3.1)**2))*k;i[r+2]+=F*.001}o[r]=v,o[r+1]=y,o[r+2]=k}e.setAttribute("lidAt",new Ya.BufferAttribute(o,3))}var{max:Sr}=Math;function wt(e,n,i=1,o=.014){let u=(e-n)*i;if(u<0){let s=1+u/.107;return s<=0?0:s*s*(3-2*s-.62*(1-s)*(1-s))}if(u<=o)return 1;let f=(u-o)/.235;if(f>=1)return 0;let r=1-f;return r*r*r*r*(1+4*f)}function ni(e,n=0){let i=(e+n)%17.836;return Sr(wt(i,1.76,1.04),wt(i,5.283,.95,.019),.72*wt(i,7.56,1.15,.006),wt(i,11.867,1.02),wt(i,15.092,1.09,.011))}import*as Za from"../../vendor/three.module.js";var{sin:qe,cos:Ja,tanh:Dt,min:no,max:ct,abs:Ga,sqrt:li,exp:Ar}=Math,Tr=e=>Ar(-e*e);function K(e,n,i){let o=ct(0,no(1,(i-e)/(n-e)));return o*o*(3-2*o)}var zr={tea:[.92,2.61,6.829,9.918,13.74],steam:[1.863,4.72,8.81,12.89],lantern:[1.64,5.61,9.21,12.586],bridge:[1.09,3.614,7.863,9.012,13.08]},Mr={tea:[[.74,-.56,.43],[2.46,.48,-.11],[3.675,-.14,-.51],[5.23,.29,.26],[6.73,-.58,.33],[7.5,.029,-.17],[9.828,-.52,.54],[10.7,.17,.033],[12.13,-.064,.26],[13.732,.08,-.14]],steam:[[.427,-.71,.08],[1.81,.11,.57],[2.8,-.053,.062],[4.609,.76,-.14],[5.37,-.12,.37],[7.937,.14,-.02],[8.72,-.34,.88],[9.73,.16,.12],[10.38,-.061,-.081],[12.753,.37,-.25],[13.26,-.083,.36]],lantern:[[.64,.42,-.33],[1.604,-.93,.058],[3.221,.47,.11],[4.07,-.091,.44],[5.46,-.41,-.32],[6.772,.22,-.08],[7.55,-.014,.21],[9.132,.31,.67],[10.331,-.09,.27],[11.43,.047,-.1],[12.549,.57,.08],[14.2,.014,.12]],bridge:[[.784,.41,.31],[1.27,-.56,-.24],[3.46,.25,-.16],[4.671,-.268,.166],[5.842,.64,-.316],[7.817,.071,.02],[8.953,-1.23,.33],[9.91,.28,.55],[10.92,-.24,.28],[12.41,.091,.32],[13.041,-.81,-.71],[13.97,.24,-.33]]};function Xa(e,n){let i=e==="bridge",o=e==="tea",u=e==="steam",f=e==="lantern",r=n.userData.eyelid={value:0},s=new Za.Vector3,p=Mr[e],b=zr[e],d={},t=0;return(l,a,c,m,h,g,v,y,z,k,w)=>{c!=null&&(t=a-c);let F=((c??a-t)%15+15)%15,A=k?.arch??0,L=k?.attention??0,D=k?.air??0,_=0,x=0,B=0;for(let xe of b){if(f){B=ct(B,wt(F,xe,xe<5?1.054:.981));continue}let Fe=Dt(9*(xe-6.4)),Je=K(xe-.084-.008*Fe,xe,F),Ce=K(xe+.181,xe+.018,F);B=ct(B,Je*Ce)}let S=f?k?.engaged??0:0;B*=1-S*(1-(k?.idle??0)),k?.blink&&(B+=k.blink*(1-B));let U=a+(i?.48:o?2.27:e==="steam"?1.43:4.57),R=qe(1.457*U+.221*qe(.578*U))+.162*qe(3.14*U),T=K(.156,.913,h),C,M,P;if(w)({x:C,z:M,range:P}=w);else{for(let[Ye,Qe,Ge]of p){if(F<Ye)break;let Mt=K(Ye,Ye+.072+Ga(Qe)*.03,F);_+=Mt*(Qe-_),x+=Mt*(Ge-x)}let xe=K(14.48,14.98,F);if(_*=(1-xe)*(1-S),x*=(1-xe)*(1-S),S){let Ye=K(.16,.25,F%3.81)-K(.49,.62,F%3.81);_+=.153*Ye*S,x+=.058*Ye*S}let Fe,Je,Ce;if(m){s.copy(m),l.worldToLocal(s);let Ye=ct(.155,s.x-.074),Qe=Math.atan2(s.y,Ye),Ge=Math.atan2(s.z-.007,Math.hypot(Ye,s.y));Fe=3.94*Dt(Qe*2.923),Je=2.73*Dt((Ge+.052)*2.865)+.054*T,Ce=ia(s)}else Fe=3.719*z-.283,Je=-.46+.81*z-1.161*g,Ce=.739;let dt=.071*qe(2.17*U+.063*qe(U*4.061));C=4.391*Dt((Fe+.847*_+dt)*.241);let kt=Je+.629*x+.098*R;M=kt>0?1.792*Dt(kt/1.792):ct(f?-3.18:-2.84,kt),P=1e3/Ce}r.value=B;let V=K(.01,.991,v),N=Ja(1.457*U+.221*qe(.578*U)),j=(o?.131:.079)+.073*R+.072*qe(1.93*U+.381)+V*(.909+.091*qe(2.56*U)+.039*N),I=4*V*(1-V),Y=Tr((v-.699)/.309),q=K(-1.044,1.489,M)*T,E=I*(i?.62:1)+.31*Y+.289*q,O=K(.028,.91,g),X=T*(1-.63*j),G=.32*X-.237*O-.173*B+.072*qe(3.199*U)+.29*E+A,te=.381*O+.131*qe(U*1.89),ne=ct(.006,.173+.314*R+.112*X+.133*j-te+(i?.087:u?.763:f?.479:.382)*E),ae=K(-.08,.806,N)*K(.707,0,O),Q=.192*K(.27,.91,R)*K(.61,0,O),$=i?ct(0,y):0,ee=(k?.asym??0)+.089*Ja(2.171*U+.35*qe(U*1.1))+(o?.116:u?-.149:.113)*V+.128*I*(u?-1:1),pe=ae*(u?.818:.543)*K(.042,.971,V),re=no(1,ct(0,.602*j+.361*V-.113*O)),ce=.36*G+.324*E+.078*R-.132*O+L,se=.318*ee+.048*qe(1.211*U+.537)+(k?.archAside??0),fe=k?.seal??0,ke=ct(.004,ne+Q+pe+(i?6.08:0)*$+(k?.opening??0)-.39*fe),be=K(.002,.394,D),ge=no(.997,ct(0,(.641+.281*O+.102*N+.029*R+.302*re+fe)*K(1.108,.137,ke)*(1-.897*be)));return Object.assign(d,{x:C,z:M,range:P,blink:B,breath:R,lidLag:k?.lidLag??0,time:a,asym:ee,archAside:se,vent:D,flush:k?.flush??0,grin:j,effort:O,brow:G+.294*j+.271*$,crease:re,attention:ce,inhale:N,surprise:.256*X+.173*$-.146*O+.336*E+.391*L,jaw:ke,press:ge,purse:.472*O+.422*$-.234*j-.152*X+.071*N+(k?.round??0),squint:no(.321,(k?.squint??0)+.051*O+.123*re+.023*(1+qe(U*2.93))+.066*K(1.4,2.93,Ga(C))),shift:.208*qe(U*1.74)+.39*$*qe(a*8.171)+.224*ee})}}var{abs:Lr,exp:Rr,tanh:Ka}=Math,ie=e=>Rr(-e*e),Fr={tea:[.33,-.92,-.418,.54,.28,.49,.81],steam:[-.88,-1.92,.358,-.31,.76,-.57,-.95],lantern:[.49,-.58,-.273,.28,.441,.867,-.68],bridge:[.48,.11,.51,.38,.22,-.391,.76]};function $a(e,n,i){Br(e,i,o=>Ur(o,n))}function Br(e,n,i){let o=e.attributes.position.array,u=o.slice();for(let f=0;f<n.length;f+=7){let r=(n[f]&65535)*3;for(let s=0;s<3;s++)u[r+s]+=n[f+1+s]/26e5}i(o),i(u);for(let f=0;f<n.length;f+=7){let r=(n[f]&65535)*3;for(let s=0;s<3;s++){let p=Math.round((u[r+s]-o[r+s])*26e5);if(Math.abs(p)>=32768)throw Error("Lid travel exceeded local range");n[f+1+s]=p}}}function Ur(e,n){let[i,o,u,f,r,s,p]=Fr[n],b=n==="bridge",d=n==="lantern",t=n==="steam";for(let l=0;l<e.length;l+=3){let a=e[l]*1e3,c=e[l+1]*1e3,m=e[l+2]*1e3;if(a<19||m>59||m<-91)continue;let h=Lr(c),g=Ka(.113*c),v=Ka(.41*c),y=K(26,68,a),z=K(63,81,a),k=b?(m+2.11)*.927:m,w=h/(b?1.066:1),F=z*ie((k-3)/16.8)*ie(w/9.52),A=z*ie((k+17.27)/9.83)*ie(w/11.29),L=z*ie((k+24.39)/5.74)*ie(w/4.48),D=z*ie((k+21.23)/6.42)*ie((w-12.12)/5.42),_=z*ie((k+24.486-.273*(w-9))/3.08)*ie((w-9.11)/4.5),x=y*ie((w-37.5)/16.571)*ie((k+12.92+.169*(w-37))/12.9),B=y*ie((w-45.37)/13.4)*ie((k+28.31)/17.93),S=y*ie((w-24.3)/6.33)*ie((k+29.1+.613*(w-23))/15.03),U=y*ie((w-30.1)/13.2)*ie((k-2.7)/3.291),R=y*ie((w-33.46)/14.96)*ie((k-8.017)/12.28),T=y*ie((w-42.47)/10.033)*ie((k-6.91)/10.156),C=y*ie((w-34.7)/15.61)*ie((k-27.4)/6.831),M=y*ie((w-28.3)/21.76)*ie((k-23.7)/14.55),P=y*ie((k+46.31)/11.94)*ie(w/(b?23.76:18.248)),V=y*ie((k+40.8)/4.161)*ie((w-4.7)/5.2),N=y*ie((k+51.12)/3.882)*ie(w/11.02),j=y*ie((k+35.71)/5.516)*ie(w/2.072),I=y*ie((w-19.79)/6.581)*ie((k+46.1)/5.77),Y=y*ie((k+69.72)/9.31)*ie(w/16.39),q=K(11,42,a)*ie((w-48.1)/10.028)*ie((k+47.73)/15.55),E=p*g,O=i*F+o*A+.276*L+.226*D-.368*_+(.782+r+.53*E)*x-.512*S+.643*B*r+.433*U-.186*R+.364*M+.363*C+.584*V+.469*N-.484*j-(t?.647:.311)*I+.168*E*P+f*Y+.361*q,X=.314*p*F+.405*p*A-.228*p*L+v*(u*D-.49*A+.114*_)+g*(.337*r*x+(.645*r-.248)*B+.32*C+.198*T+(d?-.671:t?.808:0)*R)+p*(.274*P-.478*Y+.14*M)+g*q*(t?.338:d?-.943:-.297),G=(t?.736:d?.12:.427)*A-.197*L+.174*D+.304*_+(.544*E+.179)*x+.366*E*R+(.288*E+(d?.555:t?-.281:.183))*T+(.661*E+s)*C+.019*M+.347*V+.177*N+.148*p*P+.603*E*I-.112*Y;e[l]+=O*.001,e[l+1]+=X*.001,e[l+2]+=G*.001}}import*as Re from"../../vendor/three.module.js";import*as Ie from"../../vendor/three.module.js";function Qa(e,n,i="hero"){let o=[],u=[],f=[],r=[],s=[],p=i==="tiller",b={hero:184,mate:918,artist:607,haul:214,tiller:259}[i],d=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,{sin:t,cos:l,PI:a}=Math,c=9,m=Array.from({length:c+1},()=>new Ie.Vector3),h=new Ie.Vector3;for(let w=0;w<2;w++){let F=n[w].height,A=w?-1:1;for(let L=0;L<99;L++){let D=L>=84,_=L>=59,x=L<39,B=d(),S=d(),U=6.28*d(),R=d(),T=D?-42-11*B:_?-26-15*B:x?-6+9*B:-18-12*B,C=D?27+12*S:_?14+18*S:x?26+11*S:20+13*S,M=D?-53-7*S:_?-44-9*S:x?9+9.3*B:4+5*B,P=D?-14-15*B:_?-20-12*B:x?1.6-20*B+14*S:5+16*S,V=3+Math.floor(d()*5);for(let N=0;N<V;N++){let j=N===0&&d()<.57,I=T+3.4*d(),Y=C+3.9*d(),q=M+3*d()-1.5,E=P+6*d()-2.9-(j?5.4*d():0),O=.16+.74*d(),X=.046+.033*d(),G=(j?1.18:.43)*d(),te=p&&d()<.39,ne=te?.068+.214*d():.0037+.019*d()**2,ae=te?.77:.47;for(let Q=0;Q<=c;Q++){let $=Q/c,ee=1-$,pe=4*$*ee,re=$*5.2+U,ce=I*ee+q*$+(_?-1:1)*pe*(1.41+2.62*R+O*t(re))+G*t(7*$)*$,se=Y*ee+E*$+pe*(1.13+R*3.7+.39*l(re)+.34*N)+G*t(8*$+U)*$,fe=D?-.074+(.15+.039*N+.37*G)*pe+.033*$:.086+.04*N+(.22+G)*pe+G*$*.56;m[Q].set(ce,A*(F(ce,se)+fe),se).multiplyScalar(.001)}if(!m.some(Q=>A*Q.y<.036))for(let Q=0;Q<=c;Q++){let $=o.length/3,ee=Q/c,pe=ne*(.72+.25*t(a*ee)+.087*t(12*ee+U));h.subVectors(m[Math.min(Q+1,c)],m[Math.max(0,Q-1)]).normalize();let re=X*(.42+.59*Math.min(1,ee*6))*(1-.94*ee*ee)*.001;for(let ce of[-1,1])o.push(...m[Q].toArray()),u.push(...h.toArray()),f.push(pe,pe*(te?.946:.814),pe*(te?.855:.71)),r.push(ce,re,ae*(.12+.88*Math.min(1,ee*6))*(1-ee*ee*ee));Q&&s.push($-2,$-1,$,$,$-1,$+1)}}}}let g=new Ie.BufferGeometry;g.setIndex(s);for(let[w,F]of[["position",o],["flow",u],["color",f],["taper",r]])g.setAttribute(w,new Ie.Float32BufferAttribute(F,3));let v=new Ie.MeshBasicMaterial({vertexColors:!0,side:Ie.DoubleSide,transparent:!0,depthWrite:!1,forceSinglePass:!0}),y={value:1080},z=new Ie.Vector4;v.name="鬓边 · 碎发",v.onBeforeCompile=w=>{w.uniforms.heightPx=y;let F=`varying vec3 filament;varying vec2 feather;
`;w.vertexShader=F+`uniform float heightPx;attribute vec3 flow,taper;
`+w.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition=modelViewMatrix*vec4(position,1.);
      filament=normalize(mat3(modelViewMatrix)*flow);
      vec3 crosswise=cross(filament,normalize(-mvPosition.xyz));
      float delta=2.*abs(mvPosition.z)/max(1.,heightPx*projectionMatrix[1][1]);
      float r=length(modelViewMatrix[0].xyz)*taper.y;
      float w=max(.73*delta,r);
      mvPosition.xyz+=normalize(crosswise+vec3(0.,1.e-7,0.))*taper.x*w;
      feather=vec2(taper.x,taper.z*pow(r/w,.88)*smoothstep(.07,.38,length(crosswise)));
      gl_Position=projectionMatrix*mvPosition;
   `),w.fragmentShader=F+w.fragmentShader.replace("#include <opaque_fragment>",`
      float light=dot(normalize(filament),normalize(vec3(.519,.865,.31)));
      outgoingLight+=vec3(.033,.026,.018)*exp(-light*light*21.);
      diffuseColor.a*=min(1.,1.5*feather.y)*(1.-smoothstep(.19,1.,abs(feather.x)));
      #include <opaque_fragment>
   `)};let k=new Ie.Mesh(g,v);k.name="双鬓 · 绕耳",k.renderOrder=1,k.onBeforeRender=w=>{y.value=w.getCurrentViewport(z).w||1080},e.add(k)}var{abs:en,exp:Nr,max:Co,min:an,sqrt:tn}=Math,ze=(e,n)=>Nr(-(e*e)/(n*n)),Xe=(e,n,i)=>{let o=an(1,Co(0,(i-e)/(n-e)));return o*o*(3-2*o)},on={hero:[.92,5.73,.965,1.21,1.02],mate:[1.43,5.28,.877,-.57,.946],haul:[.18,4.39,.952,1.94,1.062],tiller:[-.34,5.52,1.031,-1.24,1.035],artist:[1.31,5.71,.865,1.67,.971]};function Vo(e,n,i,o,u,f){let[r,s,p,b,d]=on[f]||on.hero,t=o?-1:1;function l(c,m){let h=2*c+127,g=2*m+111,v=Math.floor(h),y=Math.floor(g),z=y*202+v,k=z+202;if(v<0||v>=201||y<0||y>=201)return 0;let w=u[z]+(h-v)*(u[z+1]-u[z]),F=u[k]+(h-v)*(u[k+1]-u[k]);return w+(g-y)*(F-w)}for(let c=n;c<n+i;c++){let m=3*c,h=1e3*e[m],g=1e3*en(e[m+1]),v=1e3*e[m+2],y=l(h,v);if(y<47)continue;let z=g-y,k=Xe(-13,10,v),w=Xe(-17,-37,v),F=Xe(-21,-40,v)*Xe(-32,-16,h),A=1-Xe(.14,10.9,z),L=Xe(-18,-6,h),D=-15+d*(h+15)+r-.95*k+.72*w+L*A*(1.1+2.39*w)+.13*t+1.07*w*ze(h+22.2,7.5)*Xe(-20,-39,v),_=ze(h+20.6,6.22)*Xe(3,12,v),x=ze(h+11.4,6.42)*ze(v+34.7,6.87),B=v+s*k+F*(b+1.63*A)-1.58*A*_-.42*x+.38*t*k+.34*w*(1-L),S=l(D,B);if(S<47)continue;let U=ze(h+7.1,3.27)*ze(v+16.7,5.36),R=ze(h+16.04,6.19)*ze(v+13.8,6.61),T=ze(h+11.7,6.83)*ze(v+1.61-.193*(h+13),3.12),C=ze(h+20.4,8.54)*ze(v-7.4,6.98),M=ze(h+14.86,7.22)*ze(v-.26*h-2.12,2.49),P=ze(h+4.32,4.137)*ze(v+14.1,5.41),V=ze(h+8.52,3.45)*ze(v+23.5,2.27),N=ze(v-9.3+.039*(h+19.8)**2,2.76)*ze(h+19.1,9.87),j=.716*U+1.24*P-.684*R+1.037*T+1.17*C+1.07*M-.873*V+.897*x+.579*N-.83*_*A,I=z*(p-.282*w+.024*t)+j+.81+.236*t+.526*k-.493*F,Y=1.15+L*2.14+w*.91,q=an(1,Co(0,.5+.5*I/Y)),E=I>Y?I:I<-Y?.39*((I+Y)/Y-1):Y*q*q-.39*(1-q)*(1-q);e[m]=D*.001,e[m+1]=(S+E)*t*.001,e[m+2]=B*.001}function a(c,m,h){let g=3*c,v=1e3*e[g],y=1e3*e[g+2],z=en(e[g+1])*1e3,k=l(v,y);if(k<47)return;let w=z-k,F=Xe(-20,-3.8,v),A=Xe(-23,-37,y),L=.84+F*2.82+1.27*A,D=1-Xe(.085,L,w);if(h[c]=1-Xe(.19,L+1.266,w),D<=0)return;let _=(l(v-1,y)-l(v+1,y))*.5,x=(l(v,y-1)-l(v,y+1))*.5,B=D/tn(1+_*_+x*x),S=(1-D)*m.getX(c)+_*B,U=(1-D)*m.getY(c)+t*B,R=(1-D)*m.getZ(c)+x*B,T=1/Co(1e-4,tn(S*S+U*U+R*R));m.setXYZ(c,S*T,U*T,R*T)}return{height:l,shade:a}}var{abs:Dr,exp:Cr,sin:bi,cos:xi,PI:yi}=Math,Ke=(e,n)=>Cr(-((e/n)**2)),We=(e,n,i)=>Re.MathUtils.smoothstep(i,e,n),rn=new WeakMap,Po=new Map,Vr={bridge:"cable",tea:"yun",lantern:"luzhu",steam:"qinghe"};function nn(e){return Po.has(e)||Po.set(e,fetch(new URL("./art/"+e+".bin",new URL("../six/",import.meta.url).href)).then(n=>{if(n.ok===!1)throw Error("Missing portrait mesh "+e);return n.arrayBuffer()})),Po.get(e)}function sn(e){let n=Vr[e];return Promise.all([nn("auricle"),n?nn(n+"-jaw"):null])}function ln(e,n){rn.set(e,n)}function cn(e,n,i,o,u){let[f,r]=rn.get(e)||[];if(!f)return;let[s,p]=new Uint32Array(f,0,2),b=new Int16Array(f,8,s*4),d=new Uint16Array(f,8+s*8,p),t=e.attributes.position,l=o==="bridge",a=o==="tea",c=l?5.43:a?0:2.116,m=l?-1.194:0,h=l?1.078:a?.974:1;for(let M=0;M<t.count;M++){let P=t.getX(M)*1e3,V=t.getZ(M)*1e3,N=Math.abs(t.getY(M)*1e3);if(l&&P<-20&&N>42&&V>0&&V<63){let q=2.16*Ke(P+57,21)*Ke(V-28,13.7)*We(47,68,N)*We(0,9,V)*(1-We(43,62,V))*(1-We(-39,-20,P));N+=q,t.setY(M,N*.001*Math.sign(t.getY(M)))}if(P<-75||P>67||N<31||V<-87||V>45)continue;let j=Math.hypot((P+14.46-m)/26.6,(V+7.61)/31.61),I=(1-We(.67,1.642,j))*We(51,62,N),Y=65.83+c-.00171*(P+12.57)**2+.059*V-728e-6*V*V;t.setY(M,.001*(N+I*(Y-N))*Math.sign(t.getY(M)))}if(r&&e.attributes.panelAt){let[M,P]=new Uint32Array(r,0,2);if(M!==t.count||r.byteLength!==8+P*8)throw Error("Mismatched jaw fit "+o);let V=new Int16Array(r,8),N=t.array;for(let j=0;j<V.length;j+=4){let I=V[j]&65535;if(I>=M)throw Error("Invalid jaw vertex "+I);for(let Y=0;Y<3;Y++)N[3*I+Y]+=V[j+Y+1]/1024e3}}t.needsUpdate=!0;let g=new Float32Array(40804).fill(-1e3),v=l?new Float32Array(40804).fill(-1e3):null,y=e.index.array;for(let M=0;M<y.length;M+=3){let P=y[M],V=y[M+1],N=y[M+2],j=t.getY(P)<0?-1:1,I=j>0?g:v;if(!I||t.getY(P)*j<.039)continue;let Y=2e3*t.getX(P)+127,q=2e3*t.getZ(P)+111;if(Y<-15||Y>213||q<-12||q>213)continue;let E=2e3*t.getX(V)+127-Y,O=2e3*t.getZ(V)+111-q,X=2e3*t.getX(N)+127-Y,G=2e3*t.getZ(N)+111-q,te=E*G-O*X;if(Math.abs(te)<1e-6)continue;let ne=t.getY(P)*1e3,ae=1e3*t.getY(V)-ne,Q=1e3*t.getY(N)-ne,$=Math.max(0,Math.ceil(Y+Math.min(0,E,X))),ee=Math.min(201,Math.floor(Y+Math.max(0,E,X))),pe=Math.max(0,Math.ceil(q+Math.min(0,O,G))),re=Math.min(201,Math.floor(q+Math.max(0,O,G)));for(let ce=pe;ce<=re;ce++)for(let se=$;se<=ee;se++){let fe=((se-Y)*G-(ce-q)*X)/te,ke=((ce-q)*E-(se-Y)*O)/te;if(fe>=-1e-5&&ke>=-1e-5&&fe+ke<=1.00001){let be=ce*202+se;I[be]=Math.max(I[be],j*(ne+ae*fe+Q*ke))}}}let z=new Float32Array(s*6),k=new Float32Array(s*4),w=new Float32Array(s*6),F=new Uint16Array(p*2),A={tea:13077613,steam:12220756,lantern:13011817,bridge:11170899},L=new Re.Color(A[o]);for(let M=0;M<=1;M++){let P=M===0?1:-1;for(let V=0;V<s;V++){let N=V*4,j=V+M*s,I=b[N]/256,Y=b[N+1]/256,q=b[N+2]/256,E=b[N+3]/32e3,O=Ke(I+23,11.26)*Ke(q-.21,13.81),X=Ke(I+11.61,6.447)*Ke(q+12.86,9.39),G=.71*Ke(q-3.72,14.16)*P,te=m+I*h+G-.471*O*P-.767*(q+26)/35,ne=We(62,71,Y),ae=Y+c+(h-1)*(Y-71.2)+.19*M-(l?3.24:3.69)*Ke(q+34.7,15.64)*Ke(I+14.7,41.34)*(1-We(63,72,Y))-ne*(.443+1.31*Ke(q-2.12,13.31)),Q=q*h-.31*M-(l?1.8:.21);z[3*j]=te*.001,z[3*j+1]=P*ae*.001,z[3*j+2]=Q*.001,k[j*2]=(l?266+(I+14)*4.43:324+(I+14)*3.43)/1254,k[j*2+1]=(l?583-(q+10.31)*5.27:593-(q+10.31)*4.352)/1254;let $=1-E,ee=.864*$+.21*X+.1*O,pe=Ke(I+12.55,3.12)*Ke(q+26,3.821)*(l?0:1),re=(.308+.734*E*E)*(1-.313*pe)*(.571+.429*We(62.17,73.26,Y));w[3*j]=L.r*re*(1+.091*ee),w[3*j+1]=L.g*re*(1-.368*ee),w[3*j+2]=L.b*re*(1-.294*ee)}for(let V=0;V<p;V+=3){let N=p*M+V;F[N]=M*s+d[V],F[N+1]=M*s+d[V+(M?2:1)],F[N+2]=M*s+d[V+(M?1:2)]}}let D=l?[Vo(z,0,s,0,g,n.userData.crew),Vo(z,s,s,1,v,n.userData.crew)]:null,_=new Re.BufferGeometry;_.setIndex(new Re.BufferAttribute(F,1));for(let[M,P,V]of[["position",z,3],["uv",k,2],["color",w,3]])_.setAttribute(M,new Re.BufferAttribute(P,V));ot(_);let x=_.attributes.normal,B=new Re.Vector3,S=new Re.Vector3,U=new Float32Array(s*2);for(let M=0;M<2*s;M++){if(D){D[+(M>=s)].shade(M,x,U);continue}let P=z[3*M]*1e3,V=Dr(z[3*M+1])*1e3,N=z[3*M+2]*1e3,j=Math.round(2*P+127)+202*Math.round(2*N+111);if(g[j]<49)continue;let I=V-g[j],Y=M<s?1:-1,q=We(-17,-6,P),E=We(-33,-23,N),O=(.181+.819*q)*(.211+.789*E),X=(1-We(.46,2.571+3.11*O,I))*(.21+.786*O);B.set((g[j-3]-g[j+3])/3,Y,(g[j-606]-g[j+606])/3).normalize(),S.fromBufferAttribute(x,M).lerp(B,X).normalize(),x.setXYZ(M,S.x,S.y,S.z),U[M]=1-We(.43,1.963+3.061*O,I)}_.setAttribute("fusion",new Re.BufferAttribute(U,1));let R=i?i.clone():null;R&&(R.repeat.set(6.81,7.62),R.needsUpdate=!0);let T=new Re.MeshStandardMaterial({vertexColors:!0,map:u,side:Re.DoubleSide,roughness:.619,bumpMap:R,bumpScale:28e-6});T.name="耳轮 · 透光",T.defines={BOATMAN:l?1:0,QUAY_GREY:n.userData.crew==="tiller"?1:0},T.onBeforeCompile=M=>{M.vertexShader=`attribute float fusion; varying float skinFit; varying vec3 rimPosition;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 skinFit=fusion; rimPosition=position;`),M.fragmentShader=Xt+`varying float skinFit; varying vec3 rimPosition;
`+M.fragmentShader.replace("#include <map_fragment>",`
       vec3 freckle=texture2D(map,vMapUv).rgb;
       vec3 dermal=freckle/max(vec3(.03),vec3(.403,.191,.117));
       float detail=texture2D(map,(vMapUv-.265)*1.734+vec2(.461,.291)).r;
       float blotch=(detail-.38)*.32;
       diffuseColor.rgb*=.756+clamp(dermal,.369,1.73)*.244+blotch;
    `).replace("#include <color_fragment>",`
       #include <color_fragment>
       vec3 foldTissue=vec3(.392,.183,.104);
       #if BOATMAN
         foldTissue*=.671;
       #endif
       float earFloor=.72+.213*smoothstep(-.01,.012,rimPosition.x);
       diffuseColor.rgb=mix(diffuseColor.rgb,foldTissue*earFloor,skinFit);
    `).replace("#include <aomap_fragment>",`
       #include <aomap_fragment>
       // The inset folds of the concha do not see the whole sky.
       float tiltH=1.-smoothstep(0.,.32,abs(dot(normal,normalize(vViewPosition))));
       float occlusionH=1.-tiltH*(.781-.391*smoothstep(.067,.079,abs(rimPosition.y)));
       reflectedLight.indirectSpecular*=occlusionH;
       reflectedLight.directSpecular*=occlusionH;
    `).replace("#include <opaque_fragment>",`
       float thin=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.86);
       float scatter=.12;
       #if NUM_DIR_LIGHTS>0
         scatter+=max(-dot(normal,directionalLights[0].direction),0.)*.78;
       #endif
       outgoingLight+=diffuseColor.rgb*vec3(.19,.062,.039)*(scatter+.436*thin);
       vec3 earFlux=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/max(vec3(.044),diffuseColor.rgb);
       #if BOATMAN
        vec3 mm=rimPosition*1.e3;
        float pixelStep=length(fwidth(mm));
        vec3 blood=vec3(.038,-.015,-.021);
        float circulation=aurBell((mm.z+32.)/9.)+.5*aurBell((mm.x+31.)/4.1);
        float ring=aurBell((mm.x+15.)/6.3)*aurBell((mm.z+14.)/6.44);
        float pore=aurField(3.13*mm.xz+.721*mm.y)*(1.-smoothstep(.35,1.18,pixelStep));
        float pit=aurBell((mm.x+11.7)/3.76)*aurBell((mm.z+16.1)/3.98);
        float whorl=aurBell((mm.x+17.1)/9.33)*aurBell((mm.z+5.6+.19*mm.x)/3.41);
        float mottling=aurField(mm.xz*.549+mm.y*.117);
        outgoingLight*=vec3(.917,.938,.992)+blood*circulation-.184*ring-.157*pit+.069*whorl+.162*pore+.081*mottling;
        outgoingLight=mix(outgoingLight,aurBank(mm,earFlux,pixelStep),skinFit);
       #else
        outgoingLight=mix(outgoingLight,aurSkin(rimPosition*1.e3,earFlux),skinFit);
       #endif
       #include <opaque_fragment>
    `)};let C=new Re.Mesh(_,T);C.castShadow=C.receiveShadow=!0,C.name="轮廓 · 耳垂",n.add(C),D&&Qa(n,D,n.userData.crew)}import*as He from"../../vendor/three.module.js";function fn(e,n,i=!1,o,u=!1,f,r){let s=new He.Vector4;if(s.expression=new He.Vector4,s.creaseDetail=new He.Vector3,s.lids=new He.Vector2,s.colorRise={value:0},e.roughness=i?.574:.511,!i&&o){let p=s.follicles=new He.DataTexture(new Uint8Array(4096),1024,1);p.name="睫根 · 上下睑",p.generateMipmaps=!0,p.magFilter=He.LinearFilter,p.minFilter=He.LinearMipmapLinearFilter,e.addEventListener("dispose",()=>p.dispose())}return n&&(e.bumpMap=n.clone(),e.bumpMap.repeat.set(3.23,3.23),e.bumpMap.needsUpdate=!0,e.bumpScale=i?102e-6:46e-6),e.defines={...e.defines,BOATMAN:i?1:0,CREW:r?1:0,QUAY_GREY:r?.id==="tiller"?1:0,SKIN_PANEL:o?1:0,MOVING_EXPRESSION:u?1:0,PORTRAIT:{tea:1,lantern:2,steam:3}[f]||0},e.onBeforeCompile=p=>{r&&(p.uniforms.quarter={value:r.quarter},p.fragmentShader=`uniform vec2 quarter;
`+p.fragmentShader),o&&(p.uniforms.profileInk={value:o}),s.follicles&&(p.uniforms.lashRootMap={value:s.follicles},p.fragmentShader=`uniform sampler2D lashRootMap;
`+p.fragmentShader),p.uniforms.creaseDetail={value:s.creaseDetail},p.uniforms.faceLift={value:s.expression},p.uniforms.colorRise=s.colorRise,p.uniforms.muscle={value:s},p.uniforms.eyefold={value:s.lids},p.vertexShader=`#if SKIN_PANEL
 attribute vec3 panelAt; varying vec3 panelUV;
#endif
attribute vec3 features,lidAt,skinRest;varying vec3 skull,baseHead,skinRim;
`+p.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   skull=position;skinRim=lidAt;
   #if PORTRAIT
      baseHead=skinRest*1.e3;
   #else
      baseHead=features*1.e3;
   #endif
   #if SKIN_PANEL
      panelUV=panelAt;
   #endif
  `),p.fragmentShader=`#if SKIN_PANEL
 uniform sampler2D profileInk; varying vec3 panelUV;
#endif
`+Bo+`
varying vec3 skull,baseHead,skinRim;uniform vec3 creaseDetail;uniform vec4 muscle,faceLift;uniform vec2 eyefold;uniform float colorRise;
`+p.fragmentShader.replace("#include <map_fragment>",`
   vec2 px=vMapUv*1254.;
   float side=sign(skull.y);
   vec3 detailAt=baseHead;
   #if BOATMAN
      detailAt.y*=.935;detailAt.z=(detailAt.z+2.88)*.925;
   #elif SKIN_PANEL
      detailAt.z+=5.976*(1.-smoothstep(-56.,2.,baseHead.z))*smoothstep(7.,63.,baseHead.x);
   #endif
   vec2 physiology=detailAt.yz,axisSym=vec2(abs(physiology.x),physiology.y);
   float microDistance=length(fwidth(detailAt));
   float softSkin=1.-smoothstep(.21,.938,microDistance);
   vec3 sym=vec3(skull.x,abs(skull.y),skull.z)*1.e3;
   vec2 cheekPx=(sym.yz-vec2(39.,-16.))/vec2(21.,19.);
   float offset=step(0.,side)*exp(-dot(cheekPx,cheekPx));
   vec2 variegation=offset*vec2(3.39*sin(px.x*.179+px.y*.161),2.14*sin(px.x*.126-px.y*.113));
   // Uneven subdermal colour stays attached to the neutral face even
   // through blinks and calls. Keep the lip roll and lashes registered.
   float centreFace=smoothstep(57.,76.,detailAt.x);
   float halfNose=abs(baseHead.y);
   float bridgeLine=1.-(1.-smoothstep(-43.,-28.,detailAt.z))*smoothstep(-64.,-51.,detailAt.z);
   float fillet=mix(.533,1.361,bridgeLine);
   float curve=(sqrt(halfNose*halfNose+fillet*fillet)-halfNose);
   curve*=centreFace*(1.-smoothstep(4.,11.,halfNose));
   vec2 alignUV=vec2(-4.77*curve,.736*curve*sin(detailAt.z*.241));
   vec2 ridge=vec2(1.3*sin(.193*detailAt.z)+.46*sin(detailAt.z*.326),
        .863*sin(baseHead.y*.462+.331*detailAt.z));
   alignUV+=ridge*centreFace*(1.-smoothstep(1.,13.,halfNose))*(.21+.62*bridgeLine);
   vec2 chartUv=(px+alignUV+variegation)/1254.;
   #if CREW
     chartUv=quarter+.5*(px+.62*alignUV+.53*variegation)/1254.;
   #endif
   vec3 face=texture2D(map,chartUv).rgb;
   // The painted colour chart has lashes in it. Reconstruct the dermis
   // transversely along that short band. The animated lashes and tear
   // meniscus supply their own silhouettes and catchlight.
   float lidFold=side<0.?eyefold.x:eyefold.y;
   float onLower=skinRim.z*smoothstep(-.58,.02,skinRim.y)*(1.-smoothstep(1.93,4.289,skinRim.y));
   float onUpper=skinRim.z*smoothstep(-.51,.07,skinRim.x)*(1.-smoothstep(4.36,8.32,skinRim.x));
   float flatFold=smoothstep(.19,.962,lidFold);
   float dermWidth=.798*onLower+(.288+.433*flatFold)*onUpper;
   vec2 skinDx=dFdx(chartUv),skinDy=dFdy(chartUv);
   if(dermWidth>.001){
      vec2 d=vec2(2.19,.251*sin((px.x-741.)*.057))/1254.;
      vec2 w=vec2(0.,1.181+.96*flatFold)/1254.;
      vec3 tissue=(textureGrad(map,chartUv-d,skinDx,skinDy).rgb+textureGrad(map,chartUv+d,skinDx,skinDy).rgb)*.307;
      tissue+=(textureGrad(map,chartUv+2.32*d-w,skinDx,skinDy).rgb+textureGrad(map,chartUv-2.32*d-w,skinDx,skinDy).rgb)*.193;
      vec3 lining=.5*(textureGrad(map,chartUv+1.58*w+d,skinDx,skinDy).rgb+textureGrad(map,chartUv+1.67*w-d,skinDx,skinDy).rgb);
      tissue=mix(tissue,lining,.43*onLower);
      vec3 soft=tissue*(1.+.121*onLower+.054*flatFold*onUpper);
      face=mix(face,soft,min(.944,dermWidth));
   }
   float rimCavity=exp(-pow(abs(skinRim.x-2.34)/1.182,2.));
   float lidFull=exp(-pow(abs(skinRim.x-1.215)/.824,2.));
   face*=1.+onUpper*(.077*lidFull+.232*flatFold*rimCavity);
   face+=onUpper*flatFold*rimCavity*vec3(.026,.012,.009);
   #if BOATMAN && !CREW
    // The visible half of the original chart has room beyond the centre
    // of the moustache. Continue the fibre direction into that patch.
    float middle=max(0.,baseHead.y);
    float bristle=max(smoothstep(-54.6,-46.83,baseHead.z)*(1.-smoothstep(-38.,-32.,baseHead.z)),
                       1.-smoothstep(-66.,-59.,baseHead.z));
    float saddle=centreFace*bristle*smoothstep(-5.34,-.65,baseHead.y)*(1.-smoothstep(3.23,12.25,middle));
    vec2 hairUv=(px+vec2(min(middle,8.1)*9.842,1.07*sin(.767*baseHead.y)))/1254.;
    face=mix(face,texture2D(map,hairUv).rgb,saddle);
   #endif
   float hairMask=(1.-smoothstep(.009,.057,face.r))*max(
     1.-smoothstep(292.,415.,px.y),1.-smoothstep(368.,460.,px.x));
   float darkHair=dot(face,vec3(.288,.559,.153));
   face=mix(face,vec3(.0029,.0028,.0027)+vec3(.803,.775,.74)*darkHair,hairMask*.87);
   ${Fa}
   // Keep the shadow of the ear on the skin below the helix. This
   // section is outside the reliable part of the mirrored colour chart.
   float auricleShadow=(1.-smoothstep(-15.,-3.,sym.x))*(1.-smoothstep(-36.,-22.,sym.z))*
        smoothstep(45.,64.,sym.y)*(1.-rear);
   vec3 underEar=min(face,vec3(.28,.124,.079)*(.87+.172*sin(71.*skull.y)));
   face=mix(face,underEar,.852*auricleShadow);
   vec2 earChart=(sym.xz+vec2(14.,10.))/vec2(21.64,33.074);
   vec2 sourceEar=(px-vec2(322.,595.))/vec2(98.,145.);
   #if BOATMAN
     sourceEar=(px-vec2(258.,586.))/vec2(141.,194.);
   #endif
   float coverAuricle=1.-smoothstep(.91,1.187,length(sourceEar));
   float earRoot=max(coverAuricle,1.-smoothstep(.91,1.317,length(earChart)))*smoothstep(38.,57.,sym.y);
   // The frame behind the ear occupies a different region of the
   // chart on the profile. Cover it in skull space all the way to
   // the nape, including the pinched region at the back of the lobe.
   float patchBack=(1.-smoothstep(-29.,-12.,sym.x))*smoothstep(33.,54.,sym.y)*
      smoothstep(-73.,-54.,sym.x)*smoothstep(-61.,-40.,sym.z)*(1.-smoothstep(12.,28.,sym.z));
   earRoot=max(earRoot,patchBack);
   float combLine=sym.x-.527*sym.z+.0011*sym.z*sym.z+19.6;
   float combWay=sym.x-.073*sym.z+.21*sin(sym.z*.618+sym.y*.187);
   float discontinuity=1.58*sin(.43*combWay-.331*sym.z)+.833*sin(.82*combWay-.28*sym.z);
   float endPoint=sin(combWay*3.72+.19*sym.z)+.481*sin(6.64*combWay+.35*sym.z);
   float boundaryHair=smoothstep(-9.21,5.1,-combLine+discontinuity+endPoint*(1.-smoothstep(.4,2.3,fwidth(combWay)))*1.97);
   float behind=1.-smoothstep(-16.,-7.,sym.x);
   float countHair=pow(max(0.,.44+.278*sin(combWay*2.185+sym.z*.13)+.271*cos(combWay+.153*sym.z)),1.63);
   vec3 darkLock=vec3(.0051,.0044,.00421)+vec3(.014,.012,.011)*countHair;
   vec3 earColor=vec3(.383,.178,.105);
   #if BOATMAN
    earColor*=.671;
   #endif
   float helixShade=1.-.414*exp(-dot(earChart*.917,earChart*.917));
   earColor*=helixShade*(.846+.144*smoothstep(-.031,.004,skull.x));
   float behindLobe=max(behind*boundaryHair,rear);
   vec3 unbrokenLock=mix(darkLock,rearHair.rgb,rear);
   face=mix(face,mix(earColor,unbrokenLock,behindLobe),earRoot);
   hairMask=mix(hairMask,behindLobe,earRoot);
   rear=max(rear,earRoot*behindLobe);
   // The back quarter used to inherit the bright temple of the frontal
   // UV chart. Continue the direction of the swept hair under the updo.
   float collarRoot=sym.z-(14.63-.163*sym.x)+.674*endPoint+.521*discontinuity;
   float sweepLine=sym.z+.431*sym.x+.971*sin(.133*sym.x+.156*sym.z)+.311*sym.y;
   float nearRoot=smoothstep(-.31,3.1,-sym.x-2.)*smoothstep(42.,58.,sym.y);
   float shadeRoot=(1.-smoothstep(-47.,-9.,sym.x))*smoothstep(-13.81,14.2,collarRoot);
   float archRoot=smoothstep(-7.3,9.91,collarRoot)*nearRoot;
   // A slightly irregular centre part narrows as it enters the roll.
   // Under the fibres the visible part is skin, not a mirrored whorl.
   float rootShift=.746*sin(.114*skull.x*1.e3+.32)+.86*sin(.041*skull.x*1.e3+1.76);
   float partY=skull.y*1.e3-rootShift+.187*sin(.681*sym.x)+.321*sin(.28*sym.x);
   float part=smoothstep(85.,105.,sym.z)*(1.-smoothstep(7.,29.,sym.y))*smoothstep(-76.,-45.,sym.x);
   float spacePart=exp(-pow(abs(partY)/1.312,2.))*(.61+.18*cos(.79*sym.x)+.187*sin(.361*sym.x+2.*partY));
   float around=max(archRoot,shadeRoot);
   #if !BOATMAN
     around=max(around,part);
     // Fine arched hairline above the helix. Stagger the crests so
     // neither the temple nor the original ear silhouette is a hard cut.
     float wing=smoothstep(49.,64.,sym.y)*(1.-smoothstep(11.,23.,sym.x))*smoothstep(-39.,-18.,sym.x);
     float arc=sym.z+.231*sym.x+.00681*sym.x*sym.x;
     float comb=arc+.449*sin(.278*arc-.156*sym.x)+.271*aurField(vec2(arc*.811,sym.x*.126));
     float locks=aurField(vec2(comb*1.387,sym.x*.0841))+.262*sin(.386*arc-.117*sym.x)+.217*sin(.81*comb-.09*sym.x);
     float fineWing=1.-smoothstep(.18,1.31,length(fwidth(sym)));
     float edgeHair=aurField(vec2(comb*5.81,sym.x*.135))+.371*sin(6.317*comb+.732*locks)+.293*cos(8.976*comb+2.41*locks);
     float templeH=8.137+.49*cos(sym.x*.343)-.0117*sym.x*sym.x-.121*sym.x+.724*locks;
     float coverTemple=smoothstep(-3.32,4.31,sym.z-templeH+.69*edgeHair*fineWing+.291*sin(3.712*comb-.19*sym.x+2.343*locks));
     float lap=wing*coverTemple;
     around=max(around,lap);
   #endif
   float lint=.5+.213*sin(.873*sweepLine+.177*sym.x)+.207*cos(3.431*sweepLine+.223*sym.x);
   vec3 coverTint=vec3(.00221,.00209,.00215)+vec3(.0076,.0063,.0056)*lint*lint;
   coverTint+=vec3(.039,.021,.013)*spacePart*part;
   #if !BOATMAN
     coverTint+=vec3(.0039,.0032,.0029)*(.43+.47*edgeHair+.26*locks)*lap;
   #endif
   face=mix(face,coverTint,around);
   hairMask=max(hairMask,around);
   rear=max(rear,around);
   float underside=(1.-smoothstep(-.063,-.036,skull.z))*(1.-smoothstep(.017,.055,skull.x));
   vec3 under=vec3(.46,.233,.141)*(.639+.254*smoothstep(-.064,-.045,skull.z));
   #if BOATMAN
    under*=.442;
    underside*=.44;
   #endif
   face=mix(face,under,underside*.52*(1.-rear));
   float lineSoft=1.-smoothstep(.0,.00148,abs(baseHead.y*.001));
   float nose=(1.-smoothstep(.0,.007,abs(skull.y)))*smoothstep(.076,.09,skull.x);
   vec3 adjacent=texture2D(map,chartUv+vec2(-.0018,.00037),.881).rgb;
   face=mix(face,adjacent,max(.312*nose,.247*lineSoft*centreFace)*bridgeLine);
   float facialGrain=0.;
   ${Na}
   #if CREW
     // Avoid re-projecting the side-lit nostril into the columella.
     // Keep the shadow of the sculpt on both sides of the nose.
     float column=exp(-pow(halfNose/4.97,2.)-pow(abs(baseHead.z+30.7)/6.07,2.))*centreFace;
     vec3 alarLight=textureLod(map,chartUv+vec2(-.008,-.027),2.21).rgb;
     face+=max(alarLight*.61-face,vec3(0.))*.93*column;
     float bareMask=smoothstep(.023,.185,face.r)*(1.-hairMask);
     face*=mix(vec3(1.),vec3(1.17,1.26,1.30),bareMask);
     float orbitalShade=skinRim.z*exp(-pow(abs(skinRim.x-.35)/1.96,2.));
     face*=1.-.28*orbitalShade;
   #endif
   float rimLight=(1.-.824*(1.-smoothstep(-.072,-.049,skull.z)))*pow(clamp(1.-dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),3.);
   float skinArea=smoothstep(.041,.194,face.r)*smoothstep(-.032,.025,skull.x);
   vec3 cheek=(sym-vec3(59.,40.,-15.))/vec3(39.,24.,19.);
   float capillary=exp(-dot(cheek,cheek))*skinArea;
   float foldZ=axisSym.y+46.4;
   float visibleLip=smoothstep(.311,.54,(face.r-face.g)/(.046+face.r));
   float lips=smoothstep(.055,.071,skull.x)*visibleLip*
             (1.-smoothstep(3.4,10.91,abs(foldZ)))*(1.-smoothstep(12.,23.42,axisSym.x));
   float reliefLip=(.137+.117*muscle.w)*foldZ;
   float fineFolds=detailAt.y*(1.-.011*foldZ)+reliefLip+.079*sin(.82*foldZ+detailAt.y*1.48);
   float rolled=sin(5.129*fineFolds+sin(fineFolds*1.3))+.38*cos(fineFolds*9.221);
   float dryLip=softSkin*lips*smoothstep(.49,1.36,rolled)*smoothstep(.81,3.45,abs(foldZ));
   float moist=lips*(1.-smoothstep(1.68,6.39,abs(foldZ+1.96)));
   float tearTrough=smoothstep(.055,.071,skull.x)*exp(-dot((axisSym-vec2(29.3,-.811))/vec2(16.35,4.55),
                               (axisSym-vec2(29.3,-.811))/vec2(16.35,4.55)));
   float philtrum=exp(-dot(axisSym-vec2(2.6,-36.41),axisSym-vec2(2.6,-36.41))*.081)*skinArea;
   float nasolabial=axisSym.x-18.12+.361*(axisSym.y+29.1)+.0069*(axisSym.y+29.)*(axisSym.y+29.)+.245*side;
   float creaseRise=exp(-pow(abs(axisSym.y+31.)/14.15,2.))*muscle.x*skinArea;
   float crack=creaseRise*(.38*exp(-nasolabial*nasolabial*.183)+.62*exp(-nasolabial*nasolabial*1.27));
   float dimples=creaseRise*exp(-pow(abs(nasolabial-.64)/4.36,2.));
   vec2 lateral=axisSym-vec2(46.14,7.8);
   float fanOut=smoothstep(-.7,2.73,lateral.x)*exp(-dot(lateral,lateral)/91.)*skinArea;
   float laugh=.77+.32*sin(lateral.y*4.-lateral.x*.42+.213*cos(1.617*lateral.y))+.21*cos(lateral.y*6.1+lateral.x*.83);
   float mirth=muscle.x*fanOut*laugh;
   float poreDetail=0.;
   float pores=.0;
   #ifdef USE_BUMPMAP
    vec2 grainUV=vBumpMapUv+vec2(.0192,.0428)*smoothstep(-23.,22.,physiology.x)+physiology*.000391;
    float fine=texture2D(bumpMap,grainUV).g;
    float mottled=texture2D(bumpMap,.337*grainUV+.17).r;
    float blush=texture2D(bumpMap,grainUV*.127+.21).b;
    pores=clamp((fine-.398)*1.652+(mottled-.415)*.589,-.43,.415);
    poreDetail=(fine-.39)*softSkin;
    face*=vec3(1.)+vec3(.079,.109,.102)*pores*skinArea;
    face*=vec3(1.)+vec3(.009,-.067,-.078)*clamp((blush-.4)*3.12,-.579,.583)*skinArea;
   #endif
   face*=mix(vec3(1.),vec3(1.047,.965,.947),capillary);
   float uneven=sin(.56*physiology.x+.237*physiology.y)+.48*cos(.246*physiology.y-.068*physiology.x);
   float uneven2=cos(physiology.y*.106-.11*physiology.x+uneven*.257);
   face*=1.+skinArea*vec3(.003,-.022,-.029)*(uneven+.521*uneven2);
   face*=1.+capillary*vec3(.029,-.031,-.038)*muscle.x;
   face*=1.+(capillary+.12*skinArea)*vec3(.043,-.053,-.064)*colorRise;
   face*=1.-crack*vec3(.094,.135,.145)-vec3(.033,.059,.074)*mirth;
   face+=vec3(.013,.008,.006)*dimples-.0062*philtrum;
   face*=vec3(1.)+vec3(.118,.194,.237)*tearTrough*(1.-.512*muscle.x);
   // A thin moist strip at the vermilion, softer and paler as the lips
   // compress. The vertical lip furrows move with the lip geometry.
   face*=1.-vec3(.102,.142,.146)*dryLip;
   face=mix(face,face*vec3(1.042,1.177,1.147),.67*muscle.z*lips);
   // Compression of the lid pad and the short hollow outside the
   // commissure. Evaluate in the skin's rest chart, not in screen space.
   float laughter=0.;
   #if MOVING_EXPRESSION
     float eyeWork=clamp(faceLift.x+side*faceLift.y,0.,1.12)*(1.-flatFold);
     float lowerY=skinRim.y-2.58+.0018*(axisSym.x-31.)*(axisSym.x-31.)-.18*side;
     float lidZone=eyeWork*skinRim.z*skinArea*exp(-pow(abs(axisSym.x-33.)/11.07,2.));
     float leadLine=exp(-pow(abs(lowerY+.8)/1.251,2.))*lidZone;
     float underPad=exp(-pow(abs(lowerY-.43)/.562,2.))*lidZone;
     float yJaw=baseHead.z+47.73;
     float cLeft=clamp(faceLift.z+side*.16*faceLift.w,0.,1.139);
     float recess=(axisSym.x-24.69)+.171*yJaw-.018*yJaw*yJaw;
     float hollow=exp(-pow(abs(recess)/2.84,2.)-pow(abs(yJaw)/5.4,2.))*cLeft*skinArea;
     float foldSmile=cLeft*exp(-pow(abs(nasolabial-.27)/1.737,2.)-pow(abs(axisSym.y+29.)/10.24,2.))*skinArea;
     // Two fine, tapering compression lines follow the outer canthus,
     // travelling with the cheek. Fade before crossing onto the temple.
     float releaseSmile=creaseDetail.x*skinArea*(1.+.086*side*faceLift.w);
     float mobileBrow=creaseDetail.y*skinArea;
     float warmSmile=creaseDetail.z*skinArea;
     float az=axisSym.x-42.2;
     float pathY=axisSym.y-9.92+.27*side+.017*az*az+.136*az+.091*sin(1.157*az+side);
     float tailFold=smoothstep(-1.13,3.424,az)*(1.-smoothstep(5.781,12.48,az));
     float endCrease=exp(-pow(abs(pathY-.513)/.531,2.))+.63*exp(-pow(abs(pathY+1.82+.19*az)/.587,2.));
     float tailShade=tailFold*endCrease*(.787*releaseSmile+.256*warmSmile)*softSkin;
     float cushion=exp(-pow(abs(az+1.621)/9.86,2.)-pow(abs(axisSym.y-1.541)/6.44,2.))*releaseSmile;
     float archLight=mobileBrow*exp(-pow(abs(axisSym.x-22.5)/15.731,2.)-pow(abs(axisSym.y-20.11)/4.21,2.));
     float cornerShade=exp(-pow(abs(recess+.689)/1.86,2.)-pow(abs(yJaw-1.3)/4.528,2.))*releaseSmile;
     float cupid=exp(-pow(abs(axisSym.x-5.2)/5.03,2.)-pow(abs(baseHead.z+46.013)/1.258,2.))*releaseSmile;
     face*=vec3(1.)-vec3(.152,.188,.214)*tailShade+vec3(.093,.049,.043)*cushion+
        vec3(.091,.073,.067)*archLight-vec3(.174,.198,.231)*cornerShade+.069*cupid;
     #if BOATMAN
       // Compression beside the brow heads, and a short opposing fold
       // on the forehead as the eyebrows rise. Follow the bind surface.
       float tension=clamp(.914*muscle.z-.366*muscle.y,0.,1.)*skinArea;
       float medial=axisSym.x-6.24-.213*(axisSym.y-27.1)+.59*side-.17*sin(.62*axisSym.y);
       float pleat=exp(-pow(abs(axisSym.y-29.1)/7.42,2.))*tension*softSkin;
       float stress=exp(-pow(abs(medial)/1.31,2.))-.508*exp(-pow(abs(medial-1.58)/1.82,2.));
       float browRidge=axisSym.y-39.7+.0019*axisSym.x*axisSym.x+.228*sin(.42*axisSym.x)+.86*side;
       float heightLine=exp(-pow(abs(axisSym.x-21.)/15.72,2.))*max(0.,mobileBrow)*softSkin;
       float furrow=exp(-pow(abs(browRidge)/.923,2.))-.55*exp(-pow(abs(browRidge-1.31)/1.17,2.));
       face*=1.-.206*stress*pleat-.148*heightLine*furrow;
     #endif
     laughter=.122*leadLine-.082*underPad-.159*hollow-.066*foldSmile
        -.083*tailShade+.081*cushion-.113*cornerShade+.041*cupid;
     face*=1.+vec3(.051,.049,.041)*leadLine-vec3(.113,.151,.165)*underPad
             -vec3(.123,.159,.162)*hollow-vec3(.061,.082,.093)*foldSmile;
   #endif
   #if PORTRAIT
     // Low-frequency reflectance balance on bare skin only. Keep the
     // brows, ornament, lip boundary and moving lash roots legible.
     float bare=smoothstep(.005,.094,face.r)*smoothstep(.038,.066,skull.x)*(1.-hairMask);
     float cleanSkin=smoothstep(.032,.154,face.r)*skinArea*(1.-hairMask);
     float midtone=1.-smoothstep(.11,.54,face.r);
     float cushionLight=exp(-dot((axisSym-vec2(36.,-9.))/vec2(21.,13.),(axisSym-vec2(36.,-9.))/vec2(21.,13.)));
     float nasalLight=exp(-dot((axisSym-vec2(8.,-22.))/vec2(12.5,9.),(axisSym-vec2(8.,-22.))/vec2(12.5,9.)));
     #if PORTRAIT == 1
       vec3 balance=vec3(1.23,1.34,1.38);
       vec3 rouge=vec3(.062,-.006,.003);
     #elif PORTRAIT == 2
       vec3 balance=vec3(1.28,1.43,1.52);
       vec3 rouge=vec3(.053,-.014,.016);
     #else
       vec3 balance=vec3(1.22,1.445,1.54);
       vec3 rouge=vec3(.077,-.021,-.006);
     #endif
     vec3 glaze=balance+vec3(.122,.154,.154)*midtone+rouge*cushionLight+
       vec3(.095,.16,.17)*nasalLight+vec3(.079,.093,.091)*tearTrough;
     face*=mix(vec3(1.),glaze,cleanSkin*(1.-.76*lips));
     face+=cleanSkin*vec3(.014,.009,.008)*(midtone+.7*nasalLight);
     float alarShadow=exp(-pow(abs(axisSym.y+24.)/6.8,2.)-pow((axisSym.x)/15.,2.));
     float mouthCorner=exp(-pow(abs(axisSym.y+45.)/4.12,2.)-pow(abs(axisSym.x-22.)/5.6,2.));
     face+=bare*(vec3(.080,.041,.030)*alarShadow+vec3(.044,.018,.014)*mouthCorner)*midtone;
     face*=mix(vec3(1.),vec3(1.24,1.045,1.086),lips);
     #if PORTRAIT == 3
       float peach=cleanSkin*(1.-lips)*.33;
       face=mix(face,vec3(.66,.34,.215),peach*(.55+.45*midtone));
     #endif
   #endif
   diffuseColor.rgb*=face;
  `).replace("#include <roughnessmap_fragment>",`
   #include <roughnessmap_fragment>
   float noseTip=exp(-dot((axisSym-vec2(3.12,-16.))/vec2(13.,15.),
                    (axisSym-vec2(3.12,-16.))/vec2(13.,15.)))*skinArea;
   float highSpot=exp(-pow(abs(axisSym.y-36.)/17.,2.)-pow(axisSym.x/31.,2.));
   roughnessFactor=clamp(roughnessFactor+.022*nose+.027*noseTip-.023*highSpot-.069*tearTrough-
            .121*lips-.047*moist+.094*dryLip+.037*capillary+.124*pores+.063*crack,.274,.845);
  `).replace("#include <normal_fragment_maps>",`
   vec3 smoothSkull=normal;
   #include <normal_fragment_maps>
   normal=normalize(mix(smoothSkull,normal,skinArea*.805));
   // Screen differential of the rest-space microrelief. A millimetre
   // domain keeps the response consistent for the three actor scales.
   float heightMm=.009*facialGrain+.018*poreDetail-.044*dryLip-.072*crack+.019*mirth+laughter;
   vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
   vec3 xx=cross(dy,normal),yy=cross(normal,dx);
   float jac=dot(dx,xx);
   vec3 dh=xx*dFdx(heightMm)+yy*dFdy(heightMm);
   float metric=clamp((length(dx)+length(dy))/max(.005,length(dFdx(baseHead))+length(dFdy(baseHead))),.00055,1.);
   normal=normalize(normal-sign(jac)*dh*(metric/max(abs(jac),1.e-12))*skinArea*clamp(softSkin+.12,0.,1.));
  `).replace("#include <opaque_fragment>",`
   float pigment=luminance(diffuseColor.rgb);
   float lockHair=clamp(hairMask+rear,0.,1.);
   float translucency=skinArea*(.51+.49*capillary);
   vec2 rootShape=(sym.xz+vec2(6.,11.))/vec2(22.68,36.97);
   float contactEar=(1.-smoothstep(.57,1.161,dot(rootShape,rootShape)))*smoothstep(48.,57.,sym.y)*(1.-lockHair);
   vec3 hemi=diffuseColor.rgb*vec3(.16,.108,.099);
   // Bound the direct reflection of the small hard key. Keep grazing
   // moisture on lips, the tear trough and the nasal apex. Skin oil
   // contributes a broad footprint over an area light.
   vec3 spot=reflectedLight.directSpecular;
   float gloss=.062+.096*moist+.044*tearTrough+.023*noseTip;
   vec3 silk=spot/(1.+max(0.,luminance(spot)-.016)/gloss);
   vec3 lightSkin=outgoingLight+skinArea*(silk-spot)+rimLight*skinArea*vec3(.082,.028,.011)+hemi*rimLight;
   float value=mix(.69,.131,smoothstep(.006,.089,pigment));
   float downShadow=clamp(1.-luminance(outgoingLight)/(.011+.92*pigment),0.,1.);
   lightSkin+=translucency*downShadow*hemi;
   // Diffuse warm fill near the terminator, limited to skin and modulated
   // by the actual incident light. Preserve the nostrils and hair roots.
   float grazing=dot(smoothSkull,normalize(vViewPosition));
   float softEdge=pow(1.-clamp(grazing,0.,1.),1.87);
   float sunlight=clamp(length(reflectedLight.directDiffuse)/max(.065,length(diffuseColor.rgb)),0.,1.);
   lightSkin+=diffuseColor.rgb*vec3(.124,.071,.047)*softEdge*
              (.28+.71*sunlight)*translucency;
   lightSkin+=moist*vec3(.022,.009,.006)*(.37+.43*sunlight);
   #if PORTRAIT
     // Wide, cool bounce near the shadow terminator. Retain the key and
     // oil-film reflection instead of flattening the specular layer.
     lightSkin+=cleanSkin*diffuseColor.rgb*vec3(.078,.089,.108)*(.43+.57*downShadow);
   #endif
   outgoingLight=mix(lightSkin,diffuseColor.rgb*.905,mix(value,.951,lockHair));
   outgoingLight=mix(outgoingLight,outgoingLight*.408+diffuseColor.rgb*.52,contactEar);
   #if PORTRAIT && SKIN_PANEL
     // A soft source-lit base on the registered surface. Retain the live
     // key, rim and changing occlusion, especially at a closing eyelid.
     float skinBlend=lamination*(1.-movingLid*releaseFold)*(1.-hairMask);
     float sourceKey=.78+.16*sunlight+.06*clamp(grazing,0.,1.);
     vec3 underLight=sampleSkin*sourceKey*vec3(1.04,1.09,1.14);
     #if PORTRAIT == 3
        underLight*=vec3(1.055,.946,.938);
        underLight*=vec3(1.0,1.-.095*cushionLight,1.-.074*cushionLight);
     #endif
     float lidEdge=skinRim.z*exp(-pow(abs(skinRim.y)/1.15,2.));
     underLight+=lidEdge*vec3(.023,.009,.006);
     // Small folds below the lower bank are bound to the skin. They turn
     // towards the inner canthus and break up as the cheek gathers.
     float lowerBand=skinRim.z*smoothstep(-.06,.31,skinRim.y)*
                     (1.-smoothstep(1.66,4.05,skinRim.y));
     float orbitGrain=clamp(1.4*poreDetail,-.34,.34)*softSkin;
     float eyelidPath=halfNose-.21*skinRim.y+.093*sin(1.9*skinRim.y+.33*halfNose);
     float petal=.72*sin(5.68*eyelidPath+orbitGrain*1.82)+.41*cos(12.23*eyelidPath+2.16*poreDetail);
     float rimWake=exp(-pow(abs(skinRim.y-.71+.079*petal)/.38,2.));
     float pressed=rimWake*(.26+.74*smoothstep(.13,.95,petal+orbitGrain));
     float patina=lowerBand*(.043*petal*softSkin+.188*orbitGrain);
     // Warm occlusion immediately below the lash roots, with a broken strip
     // of reflected light on the next roll of skin. Fade at the inner corner.
     float follicles=lowerBand*smoothstep(17.7,24.9,halfNose)
                    *exp(-pow(abs(skinRim.y-.482-.074*petal)/.438,2.));
     underLight*=1.+patina-follicles*(.097+.076*petal);
     underLight+=lowerBand*pressed*vec3(.117,.093,.089)*softSkin;
     float upperRoot=onUpper*exp(-pow(abs(skinRim.x-.28)/.74,2.));
     underLight*=1.-.113*upperRoot*(1.-releaseFold);
     underLight+=onUpper*vec3(.039,.027,.018)*orbitGrain;
     outgoingLight=mix(outgoingLight,underLight,.73*skinBlend);
     // The lighting of the reference carries the shadow of the crease
     // already. Broad wrap below the eye softens its second contribution
     // in the ambient pass, preserving individual pores and the lower rim.
     vec2 troughAt=(axisSym-vec2(28.2,-.72))/vec2(15.61,5.14);
     float softFill=exp(-dot(troughAt,troughAt))*skinBlend;
     #if PORTRAIT == 1
        vec3 troughTone=.74*textureLod(profileInk,sourceST,4.27).rgb+
                    .26*textureLod(profileInk,sourceST+vec2(0.,.019),3.6).rgb;
        vec3 nearTone=textureLod(profileInk,sourceST,1.86).rgb;
        vec3 smallScale=clamp(sampleSkin-nearTone,vec3(-.048),vec3(.048))*softSkin;
        outgoingLight+=max(vec3(0.),troughTone-outgoingLight)*.49*softFill;
        outgoingLight+=.32*smallScale*softFill;
        outgoingLight+=vec3(.021,.011,.012)*softFill;
     #elif PORTRAIT == 3
        outgoingLight+=vec3(.026,.019,.017)*softFill;
     #endif
     vec3 mantle=foldedSkin*sourceKey*vec3(1.04,1.09,1.14);
     #if PORTRAIT == 3
       mantle*=vec3(1.05,.953,.941);
     #endif
     outgoingLight=mix(outgoingLight,mantle,.803*covered);
     // Per-follicle contact and a wider diffuse shadow. Distances use
     // unanimated coordinates to keep them registered through a blink.
     vec4 density=texture2D(lashRootMap,vec2(.5+baseHead.y/96.,.5));
     // The skin chart stretches vertically when an eyelid closes. Keep
     // the actual contact footprint close to the shaft at every aperture.
     float excursion=smoothstep(.21,.91,lidFold)*clamp(arcHeight*.347,0.,2.75);
     vec2 origin=skinRim.xy*vec2(1.+excursion,1.+.13*excursion)-vec2(.17,.379);
     vec2 tips=exp(-origin*origin/vec2(.059,.044));
     vec2 spill=exp(-origin*origin/vec2(.49,.35));
     float localAO=dot(tips,density.xy*vec2(.25,.33))+dot(spill,density.zw*vec2(.22,.18));
     outgoingLight*=1.-localAO*skinRim.z*vec3(.71,.79,.81);
     float rimPad=skinRim.z*exp(-pow(abs(skinRim.y-.48)/.81,2.));
     outgoingLight*=1.-rimPad*vec3(.055,.095,.117);
     float inside=exp(-pow(abs(halfNose-15.31)/2.56,2.)-pow(abs(baseHead.z-7.07)/2.11,2.));
     outgoingLight+=inside*vec3(.049,.019,.012)*(1.-.55*releaseFold);
   #endif
   #include <opaque_fragment>
  `)},s}var{abs:jo,min:_o,max:qo,sqrt:Pr}=Math;function pn(e,n,[i,o]){let u=i.length,f=e[3*i[0]+1]<e[3*i[u-1]+1]?1:-1,r=new Map;for(let t=1;t<u-1;t++)r.set(i[t],t),r.set(o[t],t);let s=new Float32Array(u),p=new Float32Array(u),b=[];for(let t=0;t<u;t++){let l=t/(u-1);s[t]=K(.099,.291,_o(l,1-l))}for(let t=0;t<n.length;t+=7){let l=n[t+5];if(!l)continue;let a=n[t]&65535,c=a*3,m=l>0?i:o,h=r.get(a),g=h??0,v=0,y=1;if(!h){let z=e[c+1];for(;g<u-2&&f*(z-e[3*m[g+1]+1])>0;)g++;let k=m[g]*3,w=m[g+1]*3;v=_o(1,qo(0,f*(z-e[k+1])/qo(1e-5,(e[w+1]-e[k+1])*f)));let F=e[c]-e[k]-v*(e[w]-e[k]),A=e[c+2]-e[k+2]-v*(e[w+2]-e[k+2]),L=Pr(F*F+A*A);if(y=K(.0104,.00164,L),y<=1e-4)continue}b.push(c,g,v,y,l>0?1:-1,jo(l)/(2600*(l>0?.219:.677)))}let d=new Float32Array(b);return(t,l)=>{let a=l.press,c=l.purse,m=l.grin;for(let h=1;h<u-1;h++){let g=i[h]*3,v=o[h]*3,y=t[g+2]-t[v+2],z=e[g+1]*89.7,k=a*(.981-.038*jo(z)-.049*z*l.asym),w=37e-6+19e-6*jo(z);p[h]=qo(0,y-w)*s[h]*_o(.992,k)}for(let h=0;h<d.length;h+=6){let g=d[h],v=d[h+1],y=d[h+2],z=d[h+3],k=d[h+4],w=k>0,F=d[h+5],A=z*(p[v]+y*(p[v+1]-p[v])),L=z*F,D=s[v]+y*(s[v+1]-s[v]);t[g]+=L*((38e-5*c-203e-6*m)*(w?1:.55)+a*(814e-6*(1-z)-115e-6)),t[g]+=A*(w?-.226:.112),t[g+2]+=A*(w?-.383:.617)+z*D*123e-6*(m-.172*c)}}}import*as ht from"../../vendor/three.module.js";var{max:ro,min:hn,pow:Io,sqrt:jr}=Math;function un(e,n){let i=new ht.Quaternion,o=new ht.Vector3,u=new ht.Vector3,f=new ht.Vector3,r=new ht.Vector3,s=new ht.Vector4,p=n==="tea"?-1:n==="bridge"?-.48:1;return(b,d)=>{e.getWorldQuaternion(i).invert(),e.getWorldPosition(r);let t=p*.198,l=.167,a=.514,c=.138*d;if(b.isScene)for(let m of b.children){if(!m.visible||!m.isLight||m.intensity<1e-4)continue;let h=m.intensity;if(m.isDirectionalLight)o.copy(m.getWorldPosition(u)).sub(m.target.getWorldPosition(f)).normalize();else if(m.isPointLight){o.copy(m.getWorldPosition(u)).sub(r);let v=ro(.027,o.lengthSq());if(m.distance&&jr(v)>m.distance)continue;let y=m.distance?Io(ro(0,1-Io(v/(m.distance*m.distance),2)),2):1;h=hn(4.5,m.intensity*y/v),o.normalize()}else continue;o.applyQuaternion(i);let g=Math.sqrt(h)*Io(ro(0,o.x+.11),1.72)*(.237+.763*Math.max(0,o.z+.469));t+=g*o.y,l+=g*o.z,a+=g,c+=g*ro(0,m.color.r-m.color.b)}return s.set(t/a,l/a,hn(1,c/a),.708+.37*(1-Math.exp(-.926*a)))}}var mn=`
float corGrain(vec2 p){
   vec3 v=fract(vec3(p.x,p.y,p.y)*vec3(.1678,.171675,.26802));
   v+=dot(v,v.yzx+38.4932);
   return fract((v.x+v.z)*v.y)-.5;
}
float stromaNoise(vec2 d){
   vec2 p=floor(d),u=fract(d);
   u=u*u*(3.-u-u);
   return mix(mix(corGrain(p),corGrain(p+vec2(1.,0.)),u.x),
              mix(corGrain(p+vec2(0.,1.)),corGrain(p+1.),u.x),u.y);
}
`;import*as so from"../../vendor/three.module.js";var _r=mn+`
varying vec3 anterior,fromEye;
varying vec2 bank;
varying float aperture;
uniform vec4 pupil,optic,illum,wick;
uniform vec2 eyeAxis;
float lobe(vec2 p){return exp(-dot(p,p));}
float ribbon(float y,float w){return exp(-y*y/(w*w));}
float facet(vec2 p,vec2 wh,float aa){
   vec2 d=abs(p)-wh;
   return 1.-smoothstep(-aa,aa,length(max(d,vec2(0.)))+min(0.,max(d.x,d.y))-.049);
}
// A small reflected opening under an eave. Work on the curved surface,
// using a finite pixel footprint even when a strand or a bar is subpixel.
vec3 daylight(vec2 window,float footprint,float seed){
   float aa=clamp(.147+.67*footprint,.08,.56);
   vec2 q=window;
   q.y+=.116*q.x*q.x;
   q*=1.+.142*dot(q,q);
   q+=.316*vec2(stromaNoise(4.3*q),stromaNoise(5.71*q));
   float foliage=stromaNoise(q*3.61+seed)+.4*stromaNoise(q*9.31);
   #if LAMP_EYE
     q.y+=.1*q.x;
     float pane=facet(q+vec2(.66,.0),vec2(.414,.52),aa)
              +facet(q-vec2(.67,.051),vec2(.28,.411),aa);
     float timber=ribbon(q.x+.681,.051+aa*.47)+ribbon(q.x-.56,.033+aa*.38);
     float lit=pane*(.79-.52*timber+.18*foliage);
     vec3 colour=vec3(.84,.9,1.01);
   #elif QUAY_EYE
     // A split sliver of open river below a straw hat. Keep a pinpoint
     // of sky and a much dimmer strip of light farther along the arc.
     q.y+=.27*q.x-.057*seed;
     float slit=lobe((q-vec2(.051,.13))*vec2(1.73,2.91));
     float glimmer=lobe((q+vec2(.64,.14))*vec2(4.62,4.29));
     float lit=slit*(1.16+.369*foliage)+.52*glimmer+
        .136*facet(q+vec2(.063,.215),vec2(.912,.207),aa);
     vec3 colour=vec3(.989,.975,.932);
   #elif OVEN_EYE
     q.y-=.134*q.x;
     float pane=facet(q+.15,vec2(1.35,.771),aa);
     float lit=pane*(.42+.33*foliage+.37*smoothstep(-.49,.61,-q.x))
                    *(.3+.7*smoothstep(-.48,.18,foliage+.36-.34*q.x));
     lit+=.33*facet(q+vec2(.79,.18),vec2(.341,.3),aa);
     vec3 colour=vec3(.774,.86,1.);
   #else
     float pane=facet(q+.04,vec2(1.072,.781),aa)*(.62+.38*lobe(q*vec2(.73,.66)));
     float lattice=ribbon(q.x+.291+q.y*.174,.068+aa*.51)+ribbon(q.x-.47,.046+aa*.37);
     float lit=pane*(.56-.213*lattice+.527*foliage)*(.91+.09*cos(5.21*q.y));
     vec3 colour=vec3(.769,.876,1.);
   #endif
   float branch=.35+.65*smoothstep(-.26,.117,foliage+.121+.19*sin(q.x*14.3+.6*q.y));
   // Soft broken edge from the lashes reflected against the bright sky.
   float edge=stromaNoise(vec2(8.36*(q.x-.203*q.y),1.52*q.y)+seed);
   lit*=(.84+.16*cos(.931*seed))*branch*(1.-.43*smoothstep(-.09,.43,edge)*smoothstep(-.39,.427,q.y));
   float beam=lobe((q-vec2(-.535,.26))/(.246+aa*.51));
   float spill=.086*lobe(q*vec2(.65,1.19));
   return colour*(max(0.,lit)+beam*.44+spill)*(.983-.192*smoothstep(.19,.96,footprint));
}
`,qr=`
   vec3 V=normalize(fromEye);
   vec3 A=normalize(vec3(1.,eyeAxis));
   vec2 xy=anterior.yz-pupil.xy;
   vec2 skew=V.yz-eyeAxis*V.x;
   float seed=optic.z;
   // The refracted image sits just below the apex. The tangential
   // compression is strongest at oblique incidence, vanishing head-on.
   vec2 d=xy+skew*dot(skew,xy)*.235-skew*.48;
   d+=eyeAxis*dot(eyeAxis,d)*.39;
   #ifdef OPTICAL_BAKE
      if(discPass>.5)d=(gl_FragCoord.xy/float(OPTICAL_BAKE)-.5)*16.;
   #endif
   float r=length(d),R=pupil.z;
   vec2 polar=d/max(.032,r);
   float footprint=clamp(.67*length(fwidth(d)),.021,4.);
   float fine=1.-smoothstep(.072,.391,footprint);
   float high=1.-smoothstep(.22,.86,footprint);
   float wide=abs(bank.x*2.-1.);
   float top=bank.y*aperture,low=(1.-bank.y)*aperture;
   float lidGain=(.326+.674*smoothstep(-.47,3.68,top))*(.662+.338*smoothstep(-.26,1.66,low));
   float centre=smoothstep(.026,.239,bank.x)*(1.-smoothstep(.817,.994,bank.x));
   float separation=smoothstep(.038,2.2,aperture);
   float day=1.-optic.x;
   // Stretch a pigmented annulus over the dynamic pupil. Use periodic
   // unit vectors for the fibres, avoiding an angular seam under zoom.
   float opening=optic.y;
   float radial=clamp((r-opening)/(R-opening),0.,1.);
   float cluster=stromaNoise(polar*11.2+seed*.8+d*.63);
   float pattern=stromaNoise(polar*36.41+cluster+radial*1.7+1.3*seed);
   float fineRay=stromaNoise(polar*103.1+pattern*2.43+seed);
   float pore=stromaNoise(d*7.3+seed);
   float mound=stromaNoise(d*.956+seed)+.38*stromaNoise(d*2.62+seed);
   float grain=.37*cluster+.159*pattern*high+.158*fineRay*fine+.496*mound+.148*fine*pore;
   // Non-radial pigment: islands between the sphincter and the limbus.
   // Use a warped sampling position so each eye has its own mottling.
   vec2 bedAt=d*2.4+vec2(.83*mound,-.69*cluster)+seed*5.4;
   float flecks=stromaNoise(bedAt)+.62*stromaNoise(.57*bedAt)
               +.48*stromaNoise(1.87*bedAt+seed)*high;
   float honey=smoothstep(.276,.56,flecks+.062*pattern)*high;
   float lacuna=smoothstep(.271,.637,-flecks+.104*cluster)*high;
   float collar=.31+.091*cluster+.064*pattern+.054*mound;
   float cleft=ribbon(radial-collar,.066)*(.63+pattern)*high;
   float veil=ribbon(radial-.651,.207)*(.43+.37*cos(radial*73.+2.81*cluster+4.*mound));
   float edge=R-.079+.114*cluster+.031*pattern;
   float irisMask=1.-smoothstep(edge-.74-.48*footprint,edge+.67+.67*footprint,r);
   float border=smoothstep(.71,.979,radial+.048*pattern);
   float warmth=(.85+.15*day)+.324*grain-.217*cleft+.073*veil*high;
   vec3 bed=vec3(.069,.039,.028)*mix(1.,.86,optic.w);
   vec3 iris=bed*warmth+vec3(.032,.014,.007)*grain;
   iris+=vec3(.013,.0078,.0048)*(honey-.51*lacuna+.241*flecks);
   iris*=.84+.18*smoothstep(-1.,4.,-d.y)+.16*ribbon(radial-.45,.32);
   iris=mix(iris,vec3(.031,.020,.018)*(.94+.34*cluster),.69*border);
   float disc=1.-smoothstep(opening-.28-.42*footprint,opening+.25+.49*footprint,r);
   iris=mix(iris,vec3(.015,.014,.016),disc);
   // The nasal corner and the white collect warm bounced skin light,
   // muted underneath the lash shadow. Small vessels end before the iris.
   float limbus=ribbon(r-R,.7+.23*footprint);
   float saltNoise=stromaNoise(anterior.yz*1.118);
   float corner=smoothstep(.687,.849,bank.x+.058*bank.y+.022*saltNoise);
   float recess=(1.-smoothstep(.02,.286,bank.x))+.31*corner;
   vec2 cap=anterior.yz;
   float marble=stromaNoise(.87*cap+seed)+.51*stromaNoise(4.23*cap);
   float vessel=sin(.79*cap.x+seed)+.29*sin(1.81*cap.x+.6*cap.y)+.076*marble;
   float vein=ribbon(cap.y-9.12-.74*vessel,.028+.26*footprint)
             +.69*ribbon(cap.y-12.67-.33*vessel-.127*sin(3.4*cap.x),.041+.21*footprint);
   float limbCap=.5+.5*sin(1.35*cap.y+marble*.2);
   float branch=ribbon(sin(cap.y*2.69-.57*vessel-.11*marble),.138+.20*footprint);
   float blood=min(1.,(vein*wide*wide+branch*limbCap*.28*wide)*high);
   vec3 sclera=mix(vec3(.337,.298,.285),vec3(.258,.136,.099),
          clamp(.52*wide*wide+.362*recess+.68*blood,0.,1.));
   sclera*=(1.-.104*limbus+.19*marble)*(.89+.087*day);
   vec3 lacrimal=vec3(.317,.113,.081)*(1.+.31*marble+.13*vessel);
   sclera=mix(sclera,lacrimal,corner);
   #if QUAY_EYE
      // Deep orbit and a narrow strip of sky below the straw brim.
      float shelter=.568+.267*smoothstep(.3,4.2,top);
      sclera*=shelter*(.83-.221*smoothstep(.24,.95,wide))*vec3(.971,.923,.872);
      iris*=.874+.106*smoothstep(.76,3.4,top);
      float amber=ribbon(radial-.456,.321)*smoothstep(.11,.938,-polar.y)*high;
      iris+=vec3(.029,.0121,.0037)*amber*(.75+.269*cluster);
      iris*=1.-.335*disc-.157*border;
      // The iris is shaded from above. Its warm lower rings remain
      // visible between the moving lid and the dark pupil in close-up.
      iris*=.895+.154*smoothstep(-.7,.92,-polar.y);
      iris+=vec3(.0093,.0052,.0026)*ribbon(radial-.64,.157)*high*max(.0,-polar.y+.17);
      sclera*=.852+.146*smoothstep(.64,4.1,top);
   #endif
   vec3 stroma=mix(sclera,iris,irisMask);
   #ifdef OPTICAL_BAKE
      diffuseColor.rgb=discPass>.5?iris:sclera;
   #else
      diffuseColor.rgb=stroma;
   #endif
`,Ir=`
   // The shader uses a virtual clear film. Suppress the face material's
   // generic specular lobes on the tessellated lid-to-lid patch.
   vec3 litEye=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;
   float fill=clamp(dot(litEye,vec3(.32,.53,.15))/
          max(.002,dot(stroma,vec3(.32,.53,.15))),.08,1.65);
   vec3 diffuse=stroma*mix(.76,1.1,smoothstep(.15,1.21,fill));
   diffuse=mix(diffuse,litEye,.12);
   vec3 indirect=mix(vec3(.032,.016,.012),vec3(.007,.005,.005),irisMask);
   vec3 colour=diffuse*lidGain*(1.-.249*recess)+indirect*(1.-.46*lidGain);
   colour*=vec3(1.,1.-.023*optic.x,1.+.035*optic.x);
   // Finite sky source reflected by an approximately 8 mm corneal cap.
   // Its angular size changes with the view and gaze independently.
   #if LAMP_EYE
      vec2 frame=vec2(-.131,.401);
   #elif QUAY_EYE
      vec2 frame=vec2(-.224,.416);
   #elif OVEN_EYE
      vec2 frame=vec2(-.311,.344);
   #else
      vec2 frame=vec2(.302,.204);
   #endif
   vec3 light=normalize(vec3(1.,frame+illum.xy*vec2(.48,.49)));
   vec3 H=normalize(light+V);
   vec2 delta=H.yz-A.yz;
   vec2 pane=xy-delta*8.05;
   pane+=.32*dot(pane,skew)*skew;
   pane=mat2(1.,-.117,.117,1.)*pane;
   float facing=smoothstep(-.063,.526,dot(A,V));
   float glass=separation*smoothstep(.04,.79,top)*smoothstep(.07,.77,low)*pupil.w;
   vec3 shine=daylight(pane,footprint,seed)*glass*facing*illum.w*(.68+.046*day);
   vec3 dome=normalize(vec3(sqrt(max(.019,1.-dot(xy,xy)/68.)),xy/8.1)+vec3(0.,A.yz));
   vec3 skyRay=reflect(-V,dome);
   float sky=smoothstep(-.25,.89,skyRay.z)*smoothstep(-.52,.33,skyRay.x);
   float fresnel=pow(1.-clamp(dot(dome,V),0.,1.),4.);
   float fresco=.008+.044*fresnel;
   shine+=vec3(.66,.87,1.12)*sky*glass*fresco;
   // A faint warm source may enter only the lamplighter's near cornea.
   if(wick.w>.001){
      vec3 fire=normalize(normalize(wick.xyz)+V);
      vec2 sep=xy-(fire.yz-A.yz)*8.05;
      shine+=vec3(.196,.077,.033)*wick.w*lobe(sep*vec2(2.3,1.37))*glass;
   }
   // Reflections of the upper fringe break up the bright opening
   // where it meets the lid. Perspective compresses the fine wisps.
   float bending=xy.x-.087*xy.y*xy.y*sign(anterior.y);
   float fringe=stromaNoise(vec2(bending*4.43+seed,xy.y*.578));
   float occult=smoothstep(.027,.39,fringe)*(1.-smoothstep(.36,3.31,top));
   shine*=1.-.49*occult*high;
   float wash=ribbon(xy.y-1.54+.14*xy.x,1.29)*(.44+.3*stromaNoise(.62*xy));
   shine+=vec3(.009,.012,.017)*wash*glass;
   #if QUAY_EYE
      shine*=vec3(.931,.882,.841)*(.681+.319*smoothstep(.34,2.93,top));
      colour*=.607+.393*smoothstep(.07,3.216,top);
   #endif
   colour+=shine*(.064+.936*irisMask)*centre;
   colour+=vec3(.025,.012,.007)*lidGain*(1.-irisMask)*centre;
   // Curved reflection outside the pupil, most visible on turning.
   float glancing=ribbon(r-R+.5,1.34)*fresnel*glass*centre;
   colour+=vec3(.018,.021,.027)*glancing*(.78+marble*.38);
   vec2 opposite=normalize(vec2(-light.y,-light.z-.012));
   float caustic=smoothstep(.27,.94,dot(opposite,polar))*ribbon(radial-.63,.28);
   colour+=vec3(.016,.0073,.0034)*caustic*(.48+flecks*.69)*lidGain*irisMask;
   // Shallow reflected sky across the upper third and a soft transition
   // from white to skin at both corners, without a flat eyeliner outline.
   colour+=glass*irisMask*ribbon(xy.y-1.8,.98)*vec3(.0039,.0051,.0079);
   float warmCorner=smoothstep(.49,.99,wide);
   colour=mix(colour,vec3(.19,.078,.051),warmCorner*.31*(1.-irisMask));
   // The lash fringe casts a broad translucent shadow. There is still
   // warm bounce from the nose in the depth of the inner canthus.
   float hood=smoothstep(.46,.95,wide)*ribbon(top,3.15);
   colour*=1.-hood*vec3(.11,.14,.15);
   colour+=corner*vec3(.045,.014,.013)*(.61+.39*saltNoise);
   // A broken, very fine moving strip on the internal side of the lower
   // bank. Avoid an opaque border through the iris during closure.
   float foldShadow=ribbon(top,.28+footprint*.51);
   colour=mix(colour,vec3(.085,.041,.029),foldShadow*.67);
   float pool=smoothstep(.013,.147,bank.x)*(1.-smoothstep(.87,1.,bank.x))*separation;
   float salt=stromaNoise(vec2(1.47*cap.x,.83*cap.y));
   float lip=1.-smoothstep(.063,.54+.43*footprint,low);
   colour=mix(colour,vec3(.279,.132,.101)*(.87+.21*marble),lip*.72*separation);
   float thread=ribbon(low-.067-.071*salt,.092+.37*footprint);
   thread+=.17*ribbon(low-.31+.069*salt,.085+.48*footprint);
   float flare=pow(.5+.5*cos(2.62*cap.x+.54*cap.y+.46*salt),6.);
   colour+=vec3(.406,.379,.339)*pool*thread*(.042+.477*flare)*(.68+.32*centre)*.113/(.11+.23*footprint);
   vec2 glint=bank+vec2(.024*skew.x-.008*seed,.022*skew.y+.016*salt);
   float fluid=.51*lobe(vec2((glint.x-.827)*129.,(glint.y-.332)*14.))+lobe((glint-vec2(.808,.535))*vec2(119.,19.))
              +.58*lobe((glint-vec2(.857,.691))*vec2(107.,26.));
   #if QUAY_EYE
    // Small tear lake, broad on the nose side. Keep it subdued under
    // shelter and let it recede when the aperture collapses.
    float lake=ribbon(low-.147-.056*salt,.138+.29*footprint)*ribbon(bank.x-.818,.083);
    colour+=vec3(.03,.023,.02)*lake*separation*(.66+.34*day);
    float bankRay=ribbon(skyRay.z-.18,.114)*smoothstep(.54,.92,skyRay.x);
    colour+=vec3(.0094,.013,.016)*bankRay*centre*glass*irisMask;
    fluid*=.47;
   #endif
   colour+=vec3(.54,.49,.464)*fluid*separation*facing*pupil.w*.77*(.56+.44*high);
   outgoingLight=max(vec3(0.),colour);
`;function dn(e,n,i,o,u,f){let r=new so.MeshStandardMaterial({roughness:.75,side:so.DoubleSide});return r.name="瞳仁 · 虹膜与角膜",r.defines={...r.defines,LAMP_EYE:+(e==="lantern"),OVEN_EYE:+(e==="steam"),QUAY_EYE:+(e==="bridge")},r.onBeforeCompile=s=>{Object.assign(s.uniforms,{pupil:n,optic:i,illum:o,eyeAxis:u,wick:f}),s.vertexShader=`attribute float eyeGap;
     varying vec3 anterior,fromEye; varying vec2 bank; varying float aperture;
   `+s.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     anterior=position*1000.;bank=uv;aperture=eyeGap;
     vec3 ray=normalize(-(modelViewMatrix*vec4(position,1.)).xyz);
     fromEye=vec3(dot(ray,normalize(modelViewMatrix[0].xyz)),
        dot(ray,normalize(modelViewMatrix[1].xyz)),dot(ray,normalize(modelViewMatrix[2].xyz)));
   `),s.fragmentShader=_r+s.fragmentShader.replace("#include <color_fragment>",qr).replace("#include <opaque_fragment>",Ir+`
#include <opaque_fragment>`)},r}import*as le from"../../vendor/three.module.js";import*as ve from"../../vendor/three.module.js";var{sin:io,cos:Eo,min:lo,max:Yo,PI:Er,hypot:Yr}=Math,Or={bridge:{salt:5667,upper:36,lower:23,reach:6.13,curl:.843,lift:-.053,splay:1.05,radius:.056},mate:{salt:2413,upper:38,lower:24,reach:6.48,curl:.967,lift:-.027,splay:1.12,radius:.056},haul:{salt:7081,upper:34,lower:22,reach:5.92,curl:.812,lift:-.071,splay:1.08,radius:.057},tiller:{salt:4927,upper:32,lower:20,reach:5.64,curl:.801,lift:-.076,splay:1.18,radius:.054},artist:{salt:8221,upper:38,lower:24,reach:6.38,curl:.933,lift:-.035,splay:1.07,radius:.055},tea:{salt:1301,upper:39,lower:27,reach:6.94,curl:1.14,lift:.033,splay:1.045,radius:.055},lantern:{salt:7435,upper:38,lower:24,reach:6.67,curl:.867,lift:-.073,splay:1.24,radius:.05},steam:{salt:3121,upper:40,lower:25,reach:6.68,curl:.992,lift:-.051,splay:1.07,radius:.052}};function Ct(e,n,i){let o=lo(1,Yo(0,(i-e)/(n-e)));return o*o*(3-2*o)}function Wr(e,n){let i=[0];for(let o=1;o<e.length;o++){let u=e[o-1]*3,f=e[o]*3;i.push(i[o-1]+Yr(n[u]-n[f],n[u+1]-n[f+1],n[u+2]-n[f+2]))}return o=>{let u=i.at(-1)*lo(.996,Yo(.002,o)),f=0;for(;f<e.length-2&&i[f+1]<u;)f++;return{a:3*e[f],b:3*e[f+1],s:(u-i[f])/(i[f+1]-i[f])}}}function gn(e,n,i,o,u){let f=Or[e],r=[],s=[],p=[],b=[],d=f.salt+(n<0?6277:1471),t=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296,l=()=>t()+t()-1;for(let a=0;a<=1;a++){let c=Wr(i[a],o),m=a?f.lower:f.upper;for(let h=0;h<m;h++){let g=(h+.5+.475*l())/m,v=a?.04+.777*g:.018+.831*g,y=Ct(.012,.198,v)*(1-Ct(.605,.973,v)),z=.23+.48*y+.29*io(Er*g),k=t()<(a?.28:.108),w=f.splay*(.978-1.231*g)+.135*io(g*7.14+1.4)+(a?.48:.284)*l()+(a?.23-.07*g:0),F=(a?-.68:f.curl)*(1+(a?.33:.157)*l())*(.772+.228*y)*(a?1:1-.48*Ct(.513,.863,v)),A=a?-.305+.261*l():f.lift+.16*l()-.098*g,L=(a?3.48:f.reach)*(.42+.59*z)*(1-.784*Ct(.536,.918,v))*(1+(a?.38:.245)*l()),D=k?1:a?1+(t()<.58)+(t()<.124):2+(t()<.83)+(t()<.42),_=.056*l(),x=.226*l();for(let B=0;B<D;B++){let S=B-(D-1)*.5,U=v+((a?.0087:.005)+.004*t())*S,R=L*(1+.185*l()-.08*Math.abs(S))*(k?.69:1),T=(a?.043:f.radius)*(.738+.369*t())*(.63+.37*z)*(k?.78:1),C=(a?.048:.02)*(.76+.71*t()),M=(a?.806:.886)*(.76+.27*t())*(.7+.3*z),P=n*(w+(a?.188:.067)*S+(a?.19:.128)*l()),V=A+(a?.123:.064)*S+(a?.187:.099)*l()+x*.41,N=F*(1+.126*l()),j=.173*l(),I=.128*l(),Y=[],q=s.length/3,E=.001*R/u,O=0,X=0,G=0;for(let $=0;$<=u;$++){if($){let fe=($-.5)/u,ke=P+n*(_*fe+j*fe*fe*(a?2.31:1.08)-(a?.233:.085)*S*fe*fe+(a?.13*fe:0)),be=V+N*(.52*fe+.48*fe*fe)+I*fe*fe;O+=E*Eo(be)*Eo(ke),X+=E*Eo(be)*io(ke),G+=E*io(be)}let ee=$/u,pe=.001*T*(.038+.962*(1-ee**(a?1.46:1.8))),re=C*(.77+.16*ee+.63*ee*ee),ce=M*(1-.51*Ct(.64,1,ee));Y.push({x:O,y:X,z:G,w:pe});for(let fe of[-1,1])p.push(fe,ce),s.push(re,re*.591,re*.429);let se=q+$*2;$&&b.push(se-2,se,se-1,se,se+1,se-1)}let te=c(U),ne=(.52+.412*y)*(1+.072*l()),ae=(a?-.066+.082*t():.015+.044*l())*.001,Q=(a?-.251-.185*t():.105+.165*t())*.001;r.push({...te,outset:ae,height:Q,lower:a,base:q,points:Y,roll:ne,f:U})}}}return{keys:r,index:b,color:s,edge:p}}function vn(e,n,i){let{data:o,width:u}=e.image,f=u/96;for(let{a:r,b:s,s:p,points:b,lower:d}of n){let l=(48+1e3*(i[r+1]+p*(i[s+1]-i[r+1])))*f-.5,a=lo(1,b[0].w/43e-6);for(let c=Yo(0,Math.floor(l-f));c<=lo(u-1,l+f);c++){let m=(c-l)/f;for(let h=0;h<2;h++){let g=4*c+d+h*2,v=h?.315:.101,y=a*(h?.393:.886)*Math.exp(-m*m/(v*v));o[g]+=Math.round((255-o[g])*y)}}}e.needsUpdate=!0}var{sin:Hr,cos:Jr,min:Gr,max:Zr}=Math,Vt=9;function bn(e,n,i,o,u,f){let r=o==="bridge"&&e.userData.crew||o,{keys:s,index:p,color:b,edge:d}=gn(r,n,i,u,Vt);f&&vn(f,s,u);let t=new ve.BufferGeometry,l=()=>new ve.BufferAttribute(new Float32Array(b.length),3).setUsage(ve.DynamicDrawUsage),a=l(),c=l(),m=l(),h={value:1080},g=new ve.Vector4;t.setAttribute("position",a),t.setIndex(p),t.setAttribute("color",new ve.Float32BufferAttribute(b,3)),t.setAttribute("lashSide",new ve.Float32BufferAttribute(d,2)),t.setAttribute("lashSpan",c),t.setAttribute("lashFlow",m);let v=new ve.MeshBasicMaterial({vertexColors:!0,side:ve.DoubleSide,transparent:!0,depthWrite:!1,forceSinglePass:!0});v.name="睫毛 · 分簇",v.onBeforeCompile=A=>{A.uniforms.rasterHeight=h;let L=`varying vec3 silk; varying float opacityAt,across;
`;A.vertexShader=L+`attribute vec3 lashSpan,lashFlow; attribute vec2 lashSide; uniform float rasterHeight;
`+A.vertexShader.replace("#include <project_vertex>",`
       vec3 viewPt=(modelViewMatrix*vec4(position-lashSpan,1.)).xyz;
       float pixel=2.*abs(viewPt.z)/max(1.,rasterHeight*projectionMatrix[1][1]);
       float radius=length(mat3(modelViewMatrix)*lashSpan);
       float soft=max(.78*pixel,radius);
       silk=normalize(mat3(modelViewMatrix)*lashFlow);
       vec3 line=cross(silk,normalize(-viewPt));
       opacityAt=lashSide.y*pow(radius/max(soft,1.e-9),.842)*smoothstep(.029,.32,length(line));
       across=lashSide.x;
       vec4 mvPosition=vec4(viewPt+lashSide.x*soft*normalize(line+vec3(0.,1.e-8,0.)),1.);
       gl_Position=projectionMatrix*mvPosition;
    `),A.fragmentShader=L+A.fragmentShader.replace("#include <opaque_fragment>",`
       float whisper=dot(normalize(silk),normalize(vec3(.491,.776,1.)));
       outgoingLight+=vec3(.0177,.012,.009)*exp(-whisper*whisper*14.2);
       diffuseColor.a=min(.981,1.389*opacityAt)*(1.-smoothstep(.197,1.014,abs(across)));
       #include <opaque_fragment>
    `)};let y=new ve.Mesh(t,v);t.boundingSphere=new ve.Sphere(new ve.Vector3(.072,0,0),.093),y.renderOrder=1,y.name=n<0?"右睫":"左睫",e.add(y),y.onBeforeRender=A=>{h.value=A.getCurrentViewport(g).w||1080};let z=new ve.Vector3,k=new ve.Vector3,w=new ve.Vector3,F=Array.from({length:Vt+1},()=>new ve.Vector3);return(A,L)=>{for(let D of s){let{base:_,a:x,b:B,s:S,lower:U,points:R,roll:T}=D,C=A[x]+S*(A[B]-A[x]),M=A[x+1]+S*(A[B+1]-A[x+1]),P=A[x+2]+S*(A[B+2]-A[x+2]),V=U?-.116*L:-(L*.79+.092*K(.45,.942,L))*T,N=D.height,j=D.outset,I=Jr(V),Y=Hr(V);for(let q=0;q<=Vt;q++){let E=R[q];F[q].set(C+j+I*E.x-Y*E.z,M+E.y,P+N+Y*E.x+I*E.z)}for(let q=0;q<=Vt;q++){let E=_+2*q,O=F[q];z.subVectors(F[Gr(q+1,Vt)],F[Zr(q-1,0)]).normalize(),w.set(.013,1,-n*.167),k.copy(w).addScaledVector(z,-z.dot(w)).setLength(R[q].w),a.setXYZ(E,O.x+k.x,O.y+k.y,O.z+k.z),a.setXYZ(E+1,O.x-k.x,O.y-k.y,O.z-k.z),c.setXYZ(E,k.x,k.y,k.z),c.setXYZ(E+1,-k.x,-k.y,-k.z),m.setXYZ(E,z.x,z.y,z.z),m.setXYZ(E+1,z.x,z.y,z.z)}}a.needsUpdate=c.needsUpdate=m.needsUpdate=!0}}import*as Pe from"../../vendor/three.module.js";var{exp:Di,abs:Ci,tanh:Vi}=Math;var xn={tea:{eye:8.3,spacing:.7,span:1.074,tilt:-.36,arch:.49,brow:.03,cheek:1.7,apple:1.28,jaw:-.75,chin:3.77,tip:.42,nose:.866,mouth:-53.6,width:1.012,roll:.34,smile:1.05,raise:2.48},lantern:{eye:10.2,spacing:.03,span:1.096,tilt:.59,arch:-.12,brow:.26,cheek:-1.04,apple:.37,jaw:-2.58,chin:-.35,tip:2.23,nose:.834,mouth:-51.7,width:.91,roll:.1,smile:-.12,raise:.47},steam:{eye:9.2,spacing:1.49,span:1.011,tilt:.01,arch:.74,brow:-.82,cheek:2.26,apple:2.09,jaw:-2.46,chin:7.31,tip:.79,nose:.823,mouth:-53.45,width:.945,roll:.36,smile:.39,raise:4.25}};var{sin:Oo,cos:yn,abs:kn,PI:Xr}=Math,wn=(e,n)=>Math.sign(e)*kn(e)**n;function Sn(e,n){let i=n==="bridge",o=i?1:n==="tea"?.931:n==="steam"?.958:.916,[u,f,r]=i?[80.279,-55.74,.02653]:n==="steam"?[74.382,-54.42,.03865]:n==="lantern"?[74.61,-52.162,.0391]:[75.082,-54.11,.03842],s=[],p=[],b=[],d=[],t=32,l=[[0,.824,.327],[.06,.922,.684],[.164,.971,.921],[.415,.987,.979],[.732,.996,.999],[1.443,1,1],[2.986,.987,1.09],[4.12,.936,1.134],[5.481,.857,1.098],[6.48,.755,1.038]];for(let h=0;h<4;h++){let g=h===0||h===3,v=[3.288,4.012,4.037,3.396][h],y=[-11.33,-4.041,4.042,11.407][h],z=[.197,-.041,-.029,-.053][h],k=f+(xn[n]?.raise??0)+[.39,-.059,.078,.476][h]+(i?.054:.26),w=p.length/3;for(let A=0;A<l.length;A++){let[L,D,_]=l[A];for(let x=0;x<t;x++){let B=2*Xr*x/t,S=wn(Oo(B),.57),U=(y+v*D*S+z*L*.047)*o,R=k+L+.241*S**6+.081*S*S+.324*S*z+.031*Oo(B*3.01),C=u-r*U*U+wn(yn(B),.567)*1.704*_+.125*S*z-.039*L-.021*Oo(5.6*U);p.push(.001*C,.001*U,.001*R),b.push(x/t,L/7);let M=1-.971*Pe.MathUtils.smoothstep(L,.028,g?1.967:i?3.341:1.831),P=(.786+.217*yn(B))*(.621+.379*Math.min(1,L*2.05))*(g?.648:.85)*(1-.28*S**6)*M*(1-.47*Pe.MathUtils.smoothstep(kn(U),6.8,13.1));if(s.push(.486*P+.041,.38*P+.019,.321*P+.017),A){let V=w+(A-1)*t+x,N=w+(A-1)*t+(x+1)%t;d.push(V,N,N+t,V,N+t,V+t)}}}let F=w+t*(l.length-1);for(let A=1;A<t-1;A++)d.push(w,w+A+1,w+A,F,F+A,F+A+1)}let a=new Pe.BufferGeometry;a.setAttribute("position",new Pe.Float32BufferAttribute(p,3)),a.setAttribute("uv",new Pe.Float32BufferAttribute(b,2)),a.setAttribute("color",new Pe.Float32BufferAttribute(s,3)),a.setIndex(d),a.computeVertexNormals();let c=new Pe.MeshStandardMaterial({vertexColors:!0,roughness:.816,side:Pe.DoubleSide});c.name="釉质 · 门齿";let m=new Pe.Mesh(a,c);return m.name=(i?"舵手":n==="steam"?"青禾":n==="tea"?"云娘":"露珠")+" · 上颌切牙",m.receiveShadow=!0,e.add(m),h=>{let g=Pe.MathUtils.smoothstep(h,i?.00148:.00137,i?.00593:.00318);c.color.setScalar(.037+(i?.964:.394)*g)}}var{sin:Pt,cos:Wo,sqrt:Wi,abs:Kr,min:_t,max:jt,exp:An}=Math;function Tn(e,n,i,o,u,f){let r=new le.BufferGeometry,s=o+1,p=[],b=[],d=[],t=0;for(let m=0;m<i;m++){d[m]=t;let h=m===0||m===i-1;for(let g=0;g<(h?1:s);g++)b.push(m/(i-1),h?.5:g/o),t++}let l=u<0?(m,h,g)=>p.push(m,g,h):(m,h,g)=>p.push(m,h,g);for(let m=0;m<i-1;m++)for(let h=0;h<o;h++){let g=d[m]+h,v=d[m+1]+h;m===0?l(0,v,v+1):m===i-2?l(g,t-1,g+1):(l(g,v,v+1),l(g,v+1,g+1))}let a=new le.BufferAttribute(new Float32Array(t*3),3).setUsage(le.DynamicDrawUsage);r.setAttribute("position",a),r.setAttribute("normal",new le.BufferAttribute(new Float32Array(t*3),3)),r.setAttribute("uv",new le.Float32BufferAttribute(b,2)),r.setIndex(p);let c=new le.Mesh(r,f);return r.boundingSphere=new le.Sphere(new le.Vector3(.072,0,0),.095),c.name=n,c.receiveShadow=!0,e.add(c),{obj:c,p:a,starts:d,g:r,done(){a.needsUpdate=!0,ot(r)}}}function $r(e,n,i){let o=new le.BufferGeometry,u=[],f=[],r=[],s=n[0].length,p=8;for(let l=0;l<=1;l++){let a=l*s*(p+1);for(let c=0;c<s;c++){let m=c/(s-1),h=K(.674,.935,m),g=K(.421,.146,m);for(let v=0;v<=p;v++){let y=a+c*(p+1)+v,z=v/p,k=(l?.672+.319*Pt(Math.PI*z):.492+.548*z)*(.886+.099*Pt(1.67*c)+.08*Wo(2.371*c))*(1-.32*g),w=l?[.264+.088*h,.121,.093]:[.064+.058*h,.0227,.0177];if(f.push(w[0]*k,w[1]*k,w[2]*k),r.push(m,z,l),c+1===s||v===p)continue;let F=y+p+1;l===0==i>0?u.push(y,y+1,F,F,y+1,F+1):u.push(y,F,y+1,y+1,F,F+1)}}}let b=new le.BufferAttribute(new Float32Array(f.length),3).setUsage(le.DynamicDrawUsage);o.setAttribute("position",b),o.setAttribute("color",new le.Float32BufferAttribute(f,3)),o.setIndex(u);let d=new le.MeshStandardMaterial({vertexColors:!0,roughness:.422,side:le.DoubleSide});d.name="眼睑 · 睫缘",o.setAttribute("lidBank",new le.Float32BufferAttribute(r,3)),d.onBeforeCompile=l=>{l.vertexShader=`attribute vec3 lidBank; varying vec3 vBank;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vBank=lidBank;`),l.fragmentShader=`varying vec3 vBank;
`+l.fragmentShader,l.fragmentShader=l.fragmentShader.replace("#include <aomap_fragment>",`
       #include <aomap_fragment>
       float waterLine=smoothstep(.039,.117,diffuseColor.r);
       float maskSpec=(.123+.591*waterLine)*smoothstep(.031,.438,abs(dot(normal,normalize(vViewPosition))));
       reflectedLight.directSpecular*=maskSpec;
       reflectedLight.indirectSpecular*=maskSpec;
    `).replace("#include <opaque_fragment>",`
         // Thin warm skin at the lower limbus. Its colour is continuous
         // with the meniscus seen through the corneal surface.
         float faceOn=abs(dot(normalize(vViewPosition),normal));
         float station=vBank.x,track=vBank.y;
         float lightGate=smoothstep(.014,.27,station)*(1.-smoothstep(.77,1.,station));
         float pitch=.764+.177*sin(station*75.+1.82*track)+.13*cos(station*193.+2.3);
         float ripple=.44*sin(station*297.)+.21*cos(station*411.);
         vec3 wetSkin=mix(vec3(.242,.102,.074),vec3(.337,.159,.12),smoothstep(.15,1.,track));
         float band=.088+.37*min(1.,fwidth(track));
         float shine=exp(-pow(abs(track-.284-.11*ripple)/band,2.));
         float gain=.28+.49*lightGate+.233*faceOn;
         vec3 flesh=wetSkin*(.81+.24*pitch)*gain;
         flesh+=vec3(.126,.104,.098)*shine*pow(max(.0,pitch),4.)*lightGate*faceOn;
         vec3 root=vec3(.078,.034,.025)*(.44+.42*faceOn+.18*pitch);
         outgoingLight=mix(mix(root,flesh,vBank.z),outgoingLight,.112);
       #include <opaque_fragment>
    `)};let t=new le.Mesh(o,d);return t.name="睑缘",t.receiveShadow=!0,o.boundingSphere=new le.Sphere(new le.Vector3(.072,0,0),.083),e.add(t),(l,a)=>{for(let c=0;c<=1;c++){let m=n[c];for(let h=0;h<s;h++){let g=m[h]*3,v=(c*s+h)*(p+1),y=h/(s-1),k=(.075+.925*K(0,.196,_t(y,1-y)))*(c?238e-6:1e-4)*(.998-.22*Pt(y*6+2))*(c?1-.742*a:1);for(let w=0;w<=p;w++){let F=Math.PI*(w/p-.531),A=Wo(F)*k,L=Pt(F)*k*1.12,D=c?.79+.12*Pt(2.3*h)+.087*Wo(h*.835):.91,_=c?-.438:.18;b.setXYZ(v+w,l[g]+A*D,l[g+1]+.23*i*A,l[g+2]+D*((c?-L:L)+k*_))}}}b.needsUpdate=!0,ot(o)}}function Ho(e,n,i,o,u,f,r){let[s,p]=i,b={value:new le.Vector4},d={value:new le.Vector4},t={value:new le.Vector4},l={value:new le.Vector2},a={value:new le.Vector4},c=dn(u,b,d,t,l,a),m=s.length,{obj:h,p:g,starts:v,g:y,done:z}=Tn(e,n>0?"左眼 · 角膜":"右眼 · 角膜",m,24,n,c),k=new le.BufferAttribute(new Float32Array(g.count),1).setUsage(le.DynamicDrawUsage);y.setAttribute("eyeGap",k);let w=bn(e,n,i,u,f,r),F=$r(e,i,n);return(A,L,D,_)=>{t.value.copy(_),a.value.w=0;let x=n<0?L.eyes.right:L.eyes.left,[B,S]=x.iris;if(L.flame){let N=L.flame,j=N.x-.074,I=N.y-B*.001,Y=N.z-S*.001,q=Math.max(.001,Math.hypot(j,I,Y)),E=L.heat*(.54+.46*L.twilight)*K(.05,.42,j)/(.62+1.6*q*q);a.value.set(j/q,I/q,Y/q,E)}b.value.set(B,S,o?L.irisRadius??6.16:L.role==="tea"?5.59:L.role==="steam"?5.66:5.68,1-K(.747,.97,D));let U=L.twilight,R=(L.acting?2.357+(L.lightResponse||0):2.33)+.717*U+.127*L.attention+.066*L.inhale-.091*L.effort,T=o?1.87+.344*U+.43*(R-2.37-.717*U)+.129*L.attention-.11*L.effort-.138*K(1900,554,L.range):1.547+.246*U+.29*(R-2.37-.717*U);d.value.set(U,T,n<0?.113:.716,o?.881:L.role==="lantern"?.627:L.role==="steam"?.749:.412);let C=x.axis[1]/x.axis[0],M=x.axis[2]/x.axis[0];l.value.set(C,M);let P=0,V=0;for(let N=2;N<m-2;N++){let j=s[N]*3,I=p[N]*3,Y=1e3*(A[j+2]-A[I+2]),q=_t(.842,jt(.158,(1e3*A[j+2]-S)/jt(.01,Y))),E=1e3*((1-q)*A[j+1]+q*A[I+1])-B,O=1e3*A[j+2]-q*Y-S,X=An(-E*E*.573);P+=X*(1e3*((1-q)*A[j]+q*A[I])+.0423*Y*Y*q*(1-q)+.419+E*C+O*M),V+=X}P=P/jt(V,1e-4)+.186;for(let N=0;N<m;N++){let j=s[N]*3,I=p[N]*3,Y=v[N],q=A[j],E=A[j+1],O=A[j+2],X=O-A[I+2];k.array.fill(jt(0,X*1e3),Y,Y+(N===0||N===m-1?1:25));let G=_t(38e-5,X*.341),te=42.3*X*X;if(g.setXYZ(Y,q,E,O),!(N===0||N===m-1)){for(let ne=1;ne<24;ne++){let ae=ne/24,Q=4*ae*(1-ae),$=q+ae*(A[I]-q),ee=E+ae*(A[I+1]-E),pe=O-ae*X,re=ee*1e3-B,ce=pe*1e3-S,se=421e-6*An(-(re*re+ce*ce)*.049),fe=G*_t(1,Q*3.25),ke=$+te*ae*(1-ae)+se*Q*(1-D)-fe,be=re*re+ce*ce,ge=.001*(P-C*re-M*ce-.05897*be-182e-6*be*be),xe=K(42.7,8,be)*K(.00206,.00719,X)*K(.032,.573,Q),Fe=ge-ke,Je=Fe>0?.00119:939e-6,Ce=Fe*Je/Math.sqrt(Je*Je+.73*Fe*Fe);g.setXYZ(Y+ne,ke+xe*Ce,ee,pe)}g.setXYZ(Y+24,A[I],A[I+1],A[I+2])}}k.needsUpdate=!0,z(),w(A,D),F(A,D),h.userData.pose={iris:[B,S],fold:D,inner:T,radius:b.value.z,twilight:U}}}function zn(e,n,i){let[o,u]=n,f=o.length,r=i==="bridge",s=Sn(e,i),p=new le.MeshStandardMaterial({roughness:.474,vertexColors:!0,side:le.DoubleSide});p.name="唇缝 · 内缘",r?p.emissive.setRGB(.0098,.00181,.00141):p.emissive.setRGB(.081,.019,.013);let{g:b,p:d,starts:t,done:l}=Tn(e,"口内",f,12,-1,p),a=new le.BufferAttribute(new Float32Array(d.count*3),3);return b.setAttribute("color",a),(c,m)=>{let h=c[3*o[f>>1]+2]-c[3*u[f>>1]+2],g=K(r?.00244:.00132,r?.0047:.00241,h);for(let v=0;v<f;v++){let y=o[v]*3,z=u[v]*3,k=t[v],w=c[y],F=c[y+1],A=c[y+2],L=jt(0,A-c[z+2]);if(d.setXYZ(k,w,F,A),a.setXYZ(k,.049,.007,.0046),!v||v===f-1)continue;let D=K(.017,.005,Kr(F)),_=K(38e-5,.00107,L),x=_t(r?.0091:.00752,L*(r?1.388:1.411)+g*_*D*(r?.00468:.00573))*(.79+.21*D);s&&v===f>>1&&s(L);for(let B=1;B<=12;B++){let S=B/12,U=1-4*S*(1-S),T=1-(.882*((1-S)**13+S**4)+.118*U*U);d.setXYZ(k+B,w+(c[z]-w)*S-x*T,F+(c[z+1]-F)*S,A+(c[z+2]-A)*S);let C=T*_*D*(r?.41+.59*g:g);a.setXYZ(k+B,.023+U*.045+.038*C,.0034+.0073*U+.012*C,.00299+.0051*U+.009*C)}}a.needsUpdate=!0,l()}}import*as Ae from"../../vendor/three.module.js";var{sin:co,cos:Qr,PI:es,sqrt:ts,max:os,min:Ji}=Math,Mn=new WeakMap;async function Ln(e){let n=await fetch(new URL("./art/groom-"+e+".bin",new URL("../six/",import.meta.url).href));if(n.ok===!1)throw Error("Missing follicle bindings for "+e);return new Uint16Array(await n.arrayBuffer())}function Rn(e,n){Mn.set(e,n)}function as(){let e=new Ae.MeshBasicMaterial({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ae.DoubleSide,forceSinglePass:!0});return e.name="眉须 · 透光",e.onBeforeCompile=n=>{let i=`varying vec3 down,rootN,ray;
varying float fine;
`;n.vertexShader=i+`attribute vec3 along;
attribute float fibre;
`+n.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    rootN=normalMatrix*normal;
    down=normalMatrix*along;
    ray=-(modelViewMatrix*vec4(position,1.)).xyz;
    fine=fibre;
   `),n.fragmentShader=i+n.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 n=normalize(rootN);
     vec3 V=normalize(ray);
     vec3 L=normalize(mat3(viewMatrix)*vec3(-.579,.81,.412));
     vec3 h=normalize(V+L);
     float w=dot(h,normalize(down))-.056;
     float k=max(.0,dot(n,L));
     float edge=pow(1.-clamp(dot(V,n),0.,1.),3.1);
     float gleam=exp(-w*w*58.)*(.016+.067*k);
     float silk=smoothstep(5.1,5.91,fine);
     float crest=1.-smoothstep(1.,3.,fine);
     float broad=.61+.41*k;
     outgoingLight=diffuseColor.rgb*broad+vec3(.97,.762,.533)*(gleam+.162*edge*(.3+.7*k));
     outgoingLight+=silk*edge*vec3(.36,.264,.201);
     diffuseColor.a*=mix(1.,.242+.739*edge,silk);
     diffuseColor.a*=.997-.217*crest;
     #include <opaque_fragment>
   `)},e}function Fn(e,n,i,o){let u=Mn.get(n),f=typeof innerWidth=="number"&&innerWidth<740,r=n.attributes.position.array,s=n.attributes.normal.array,p=as(),b=[];for(let t=0;t<u.length;){let l=u[t++],a=u[t++],c=u[t++],m=3+6*(c+1);b.push({type:l,start:t,length:a,count:c,stride:m}),t+=m*a}function d(t,l){if(!t.length)return;let a=new Ae.BufferGeometry,c=[],m=[],h=[],g=[],v=o==="tiller"&&l,y=[];for(let{type:T,start:C,length:M,count:P,stride:V}of t){let N=T===3?.94:T===4?1.02:1;for(let j=0;j<M;j++){if(o&&(T===4&&(o==="mate"||o==="artist"&&(j%4!==1||Math.abs(r[3*u[C+j*V+3]+1])>.0185))||T===5&&(o==="mate"||o==="artist")||T===3&&(o==="artist"&&j%4!==1||o==="mate"&&j%2===0||o==="tiller"&&j%4===2))||f&&(T===6&&j%4!==1||j%3===2))continue;let I=C+V*j,Y=c.length/4,q=3*u[I+3],E=co(115.13*j+17*T),O=Qr(1.716*j+.3*T),X=Math.min(1,Math.abs(r[q+1])/.034),G=T===5?(11.3+4.8*E+2.73*O)*(1-.543*X*X):T===4?(.852+6.47*X**3)*(1+.31*O):0;v&&G>0&&y.push([m.length/10,P,Math.sign(r[q+1]),G,X,E,O,T===4]);let te=1e-8*u[I]*N*(v&&T!==6?1.28:1),ne=u[I+1]/65535,ae=u[I+2]/65535;for(let Q=0;Q<=P;Q++){let $=Q/P,ee=T===0?co(es*$)**.6:.142+.836*(1-$*$),pe=te*(.342+.725*ee),re=(T===6?1:.72+.21*$+.067*co(22*$+I))*ne,ce=ae*(.17+.83*ee)*(T===3?.811:1)*(o==="artist"?.66:o==="mate"?.85:1);for(let ge=0;ge<2;ge++){if(o==="tiller"&&T!==6){let xe=(.064+.391*(j*11939%313)/313)*(.8+.2*$);c.push(xe,xe*.907,xe*.826,ce)}else T===6?c.push(re,re*.701,re*.454,ce):c.push(re,re*(T===0?.84:.636),re*(T===0?.754:.448),ce);g.push(T)}if(Q<P){let ge=Y+2*Q;h.push(ge,ge+1,ge+2,ge+2,ge+1,ge+3)}let se=I+3+Q*6,fe=u[se+3]/65535,ke=u[se+4]/65535,be=(u[se+5]-180)*1e-6;m.push(u[se]*3,u[se+1]*3,u[se+2]*3,fe,ke,1-fe-ke,be,pe,Q===0?0:-3,Q===P?0:3)}}}let z=new Float32Array(m),k=z.length/10,w=new Float32Array(k*3),F=[];for(let[T,C,M,P,V,N,j,I]of y)for(let Y=1;Y<=C;Y++){let q=Y/C,E=.001*q*P,O=co(3.48*q+N)*.145;F.push((T+Y)*3,E*(.26+.173*j+.17*O-.12*q),E*(M*(I?.349:-.315*V)+.133*N+O*j),-E*(.72+.284*q))}let A=new Float32Array(F),L=new Float32Array(k*6),D=new Float32Array(k*6),_=new Float32Array(k*6),x=new Ae.BufferAttribute(L,3),B=new Ae.BufferAttribute(D,3),S=new Ae.BufferAttribute(_,3);a.setAttribute("position",x),a.setAttribute("normal",B),a.setAttribute("along",S),a.setAttribute("color",new Ae.Float32BufferAttribute(c,4)),a.setAttribute("fibre",new Ae.Float32BufferAttribute(g,1)),a.setIndex(h);let U=new Ae.Mesh(a,p);U.name=l?"眉梢与胡须":"绒发与鬓角",a.boundingSphere=new Ae.Sphere(new Ae.Vector3,.167),U.renderOrder=1,e.add(U);function R(){for(let T=0,C=0,M=0;T<z.length;T+=10,C+=3,M+=6){let P=z[T],V=z[T+1],N=z[T+2],j=z[T+3],I=z[T+4],Y=z[T+5],q=z[T+6];for(let E=0;E<3;E++){let O=s[P+E]*j+s[V+E]*I+s[N+E]*Y;w[C+E]=r[P+E]*j+r[V+E]*I+r[N+E]*Y+q*O,D[M+E]=D[M+E+3]=O}}for(let T=0;T<A.length;T+=4){let C=A[T];w[C]+=A[T+1],w[C+1]+=A[T+2],w[C+2]+=A[T+3]}for(let T=0,C=0,M=0;T<z.length;T+=10,C+=3,M+=6){let P=C+z[T+8],V=C+z[T+9],N=w[V]-w[P],j=w[V+1]-w[P+1],I=w[V+2]-w[P+2],Y=D[M],q=D[M+1],E=D[M+2],O=q*I-E*j,X=E*N-Y*I,G=Y*j-q*N,te=z[T+7]/os(1e-7,ts(O*O+X*X+G*G));L[M]=w[C]-O*te,L[M+3]=w[C]+O*te,L[M+1]=w[C+1]-X*te,L[M+4]=w[C+1]+X*te,L[M+2]=w[C+2]-G*te,L[M+5]=w[C+2]+G*te,_[M]=_[M+3]=N,_[M+1]=_[M+4]=j,_[M+2]=_[M+5]=I}x.needsUpdate=B.needsUpdate=S.needsUpdate=!0}if(R(),l)return x.setUsage(Ae.DynamicDrawUsage),B.setUsage(Ae.DynamicDrawUsage),S.setUsage(Ae.DynamicDrawUsage),R}return d(b.filter(t=>t.type<3),!1),d(b.filter(t=>t.type>=3),!0)}var{abs:mt,sign:ns,exp:$e,min:fo,max:ft}=Math,we=e=>e*e,qt=new WeakMap;async function h1(e,n=e==="yun"?"tea":e==="helmsman"?"bridge":"steam"){return(await rs(e,n))()}async function rs(e,n){let[i,o,u]=await Promise.all([fetch(new URL("./art/"+e+".bin",new URL("../six/",import.meta.url).href)),Ln(n),sn(n)]);if(i.ok===!1)throw Error("Missing facial rig "+e);let f=await i.arrayBuffer(),[r,s]=new Uint32Array(f,0,2);return()=>{let p=new De.BufferGeometry,b=Float32Array.from(new Int16Array(f,8,r*3),l=>l/255e3),d=Float32Array.from(new Uint16Array(f,8+6*r,r*2),l=>l/65535);p.setAttribute("position",new De.BufferAttribute(b,3).setUsage(De.DynamicDrawUsage)),p.setAttribute("uv",new De.BufferAttribute(d,2)),p.setIndex(new De.BufferAttribute(new Uint16Array(f,8+10*r,s),1)),p.addGroup(0,s,4);let t=new Int16Array(f,8+10*r+2*s);if(t.length%7!==0)throw Error("Invalid motion block on "+e);return qt.set(p,t.slice()),Rn(p,o),ln(p,u),p}}function ss(e,n){let i=n==="bridge",o=n==="tea",u=n==="steam",f=e.attributes.position,r=f.array,s=r.slice(),p=qt.get(e),b=1/26e5,d=[];for(let x=0;x<s.length;x+=3){let B=s[x]*1e3,S=s[x+1]*1e3,U=s[x+2]*1e3,R=i?U:U+5.976*K(2,-56,U)*K(7,63,B);if(B<14||R>55)continue;let T=mt(S),C=Math.tanh(S*.195),M=K(32,63,B),P=K(29,58,B)*$e(-we((T-39)/21)-we((R+17)/16)),V=M*$e(-we((T-32)/14)-we((R+2)/9.4)),N=K(43,66,B)*$e(-we((T-20)/12.6)-we((R+(i?51:44))/11.3)),j=K(i?-47:-40,i?-76:-66,R)*K(17,69,B),I=K(-28,-62,R)*K(10,56,B),Y=M*$e(-we((T-14)/6.5)-we((R+23)/6.03)),q=K(29,59,B)*$e(-we((T-29)/24)-we((R-28)/10.16)),E=K(29,56,B)*$e(-we((T-44)/12)-we((R-28)/10.71)),O=M*$e(-we((T-7)/9.3)-we((R+(i?45:36))/9.72)),X=M*$e(-we(T/18.61)-we((R+(i?51:44))/12.2)),G=K(46,59,B)*$e(-we((T-18+.316*(R+31))/3)-we((R+30)/14.4));P+V+N+j+I+Y+q+E+O+X+G<.002||d.push(x,C,P,V,N,j,I,Y,q,E,O,X,G)}let t=new Float32Array(d),l=[0,0],a=n!=="lantern",c=new Uint8Array(f.count);for(let x=0;x<t.length;x+=13)c[t[x]/3]=1;for(let x=0;x<p.length;x+=7)c[p[x]&65535]=1;for(let x of[...Se.R,...Se.L])for(let B of x)c[B]=1;let m=[];if(i)for(let x=0;x<s.length;x+=3){let B=s[x]*1e3,S=s[x+1]*1e3,U=s[x+2]*1e3;if(B<11||B>61||U>2||U<-72||mt(S)<27)continue;let R=K(11,25,B)*K(61,46,B)*K(27,46,mt(S))*K(-72,-58,U)*$e(-we((B-34)/21)-we((mt(S)-52)/14)-we((U+41)/18));R<.002||(m.push(x,ns(S),.001*R),c[x/3]=1)}let h=new Float32Array(m),g=a?Va(s,c,e.index.array):null,v=a?Ca(s,c):null;ot(e);let y=ua(e,c),z=ha(f,c),k=pn(s,p,Se.lips),w=new Float32Array(t.length/13);if(a)for(let x=0;x<t.length;x+=13){let B=t[x],S=s[B]*1e3,U=Math.abs(s[B+1]*1e3),R=s[B+2]*1e3;w[x/13]=K(42,62,S)*$e(-we((U-32)/14.4)-we((R-2)/12))}let F=new Float32Array(t.length/13),A=new Float32Array(t.length/13);for(let x=0;x<t.length;x+=13){let B=t[x],S=s[B]*1e3,U=mt(s[B+1])*1e3,R=s[B+2]*1e3,T=(s[B+1]<0?Se.R:Se.L)[0],C=mt(s[T[0]*3+1])*1e3,M=mt(s[T.at(-1)*3+1])*1e3,P=(U-M)/(C-M);P>0&&P<1&&(F[x/13]=.001*K(45,62,S)*K(-4,6,R)*K(29,16,R)*4*P*(1-P),A[x/13]=F[x/13]*$e(-we((P-.19)/.207)))}let L=i?new Float32Array(t.length/13):null;if(i)for(let x=0;x<t.length;x+=13){let B=t[x],S=(mt(s[B+1])*1e3-31.2)/10.6,U=s[B+2]*1e3;L[x/13]=F[x/13]*S*(.059+.133*K(4,11,U))*t[x+1]}let D=[0,0];function _(x){r.set(s);let B=(i?.018:o?-.014:u?.005:-.043)+ft(0,-x.z)*(i?.056:a?.059:.083)-.064*x.surprise-.024*ft(x.z,0)+x.squint+(x.lidLag??0)+(.029*ft(0,x.z-1.15)+.071*x.liftDelay),S=0;for(let R=0;R<2;R++){let T=(.009+x.asym*.124+(x.lidOffset||0))*(i?.67:.58),C=ft(-.198,fo(.456,B+(R?T:-T))),M=(R?x.lidL:x.lidR)??x.blink,P=x.z+(R?x.eyeSkew:-x.eyeSkew);D[R]=(P*(P>0?.512:i?.46:.395)-.45*x.liftDelay+(i&&x.lidTrail||0))*(1-.91*M)-(o?1.22:u?1.055:.968)*M;let V=a?ft(-.135,fo(.493,C+.011*x.acting-.095*x.lower)):C;l[R]=V+(.997-V)*M}for(let R=0;R<t.length;R+=13){let T=t[R],C=t[R+1],M=t[R+2],P=t[R+3],V=t[R+4],N=t[R+5],j=t[R+6],I=t[R+7],Y=t[R+8],q=t[R+9],E=t[R+10],O=t[R+11],X=t[R+12],G=x.grin+x.asym*C,te=x.brow+C*x.archAside,ne=(x.smileCheek||0)+C*(x.cheekSide||0),ae=(i?1.073:o?.65:u?1.547:1.282)+x.effort*.277,Q=(i?2.7:o?2.626:u?3.01:2.84)*G-ae,$=.214*x.breath+.109*x.effort+.123*x.jaw+.317*x.crease-.133*x.inhale+.628*x.vent;r[T]+=.001*(M*(1.512*G+.169*x.inhale+.51*ne)-.613*X*x.crease-1.044*V*G-.251*j*x.jaw+1.272*O*x.purse+.31*Y*te+.227*I*$+P*(.46*x.squint+.241*x.crease)),r[T+1]+=.001*(C*(2.063*V*G+.543*M*G+.68*I*$-1.079*O*x.purse-.603*Y*x.effort)+x.shift*j),i&&(r[T+2]+=L[R/13]*x.x*(1-x.blink)),r[T+2]+=F[R/13]*D[C>0?1:0]-.936*A[R/13]*x.blink+.001*(V*Q+w[R/13]*(x.gather||0)*.92+M*(1.817*G+.684*ne)+P*(.499*x.grin+.728*x.squint+.573*ne)+.438*E*G-(.714*N+.064*j)*x.jaw+2.597*te*Y+.913*q*(x.surprise+C*x.archAside-.151*te)+.29*I*$)}for(let R=0;R<p.length;R+=7){let T=3*(p[R]&65535);if(S=l[s[T+1]>0?1:0],a){let C=s[T+1]>0,M=C?x.domeL:x.domeR,P=C?x.slipL:x.slipR,V=ft(0,-p[R+3]*b),N=x.blink*(1-x.blink);r[T]+=p[R+1]*S*b+p[R+4]*b*(S*(1-S)-.29*N)+V*M*.29,r[T+1]+=V*P*.69}else r[T]+=(p[R+1]*S+p[R+4]*S*(1-S))*b;r[T+1]+=p[R+2]*S*b,r[T+2]+=(p[R+3]*S+p[R+5]*x.jaw*.835+p[R+6]*.144*x.grin)*b}if(i){let R=x.press*x.effort*(1-K(.32,2.1,x.jaw));for(let T=0;T<h.length;T+=3){let C=h[T],M=h[T+1],P=h[T+2]*R*(1+.21*M*x.asym);r[C]+=.37*P,r[C+1]+=M*1.247*P,r[C+2]+=.651*P}}g?.(r,x);let U=a&&ft(l[0],l[1])>.6;U&&v(r,!1);for(let R=0;R<2;R++){let[T,C]=R?Se.L:Se.R;for(let M=1;M<T.length-1;M++){let P=T[M]*3,V=C[M]*3,N=s[P+2]-s[V+2],j=K(.6,.958,l[R]),I=(N*(1-l[R])-(r[P+2]-r[V+2]))*j,Y=a?.745+.35*(x.shutter-.745):.745;r[P+2]+=Y*I,r[V+2]-=(1-Y)*I;let q=(r[V]-r[P])*.5*j,E=(r[V+1]-r[P+1])*.5*j;r[P]+=q,r[V]-=q,r[P+1]+=E,r[V+1]-=E}}if(U&&v(r,!0),k(r,x),!i){let[R,T]=Se.lips;for(let C=1;C<R.length-1;C++){let M=3*R[C]+2,P=3*T[C]+2,V=.5*ft(0,32e-6*Math.sin(Math.PI*C/(R.length-1))-(r[M]-r[P]));r[M]+=V,r[P]-=V}}return z(),y(),l}return{bind:s,act:_}}function u1(e,n,i,o,u,f){$a(n,o,qt.get(n)),f?.fit(n,qt.get(n));let r=f?.crew;r?.fit(n,qt.get(n));let s=o==="bridge"?null:n.attributes.position.array.slice();Ha(n),cn(n,e,u,o,r?.earMap||i.map),r&&n.deleteAttribute("panelAt");let p=o==="bridge",b=ss(n,o),d=r?.drive||(o==="lantern"?Xa(o,i):Ia(o,i));n.setAttribute("features",new De.BufferAttribute(b.bind,3)),s&&n.setAttribute("skinRest",new De.BufferAttribute(s,3));let t=fn(i,u,p,r?null:f?.sheet,o!=="lantern",o,r),l=new De.Mesh(n,i);l.userData.eyelidFold=t.lids,l.castShadow=!0,l.receiveShadow=!0,n.boundingSphere=new De.Sphere(new De.Vector3,.169),l.name=r?"CrewFace":"BakerFace",l.userData.role=o,e.add(l);let a=sa(b.bind,Se,o,e),c=i.userData.fixation={value:new De.Vector3},m=Ho(e,-1,Se.R,p,o,b.bind,t.follicles),h=Ho(e,1,Se.L,p,o,b.bind,t.follicles),g=un(e,o),v=zn(e,Se.lips,o),y=Fn(e,n,o,r?.id),z=(k,w,F,A=0,L=0,D=0,_=0,x=0,B)=>{let S=d(e,k,w,F,A,L,D,_,x,B,a.look?.(F,B));if(r||(S.liftDelay=B?.act?.liftDelay??B?.liftDelay??0),p){let M=r?.work();r||(S.track=B?.act?.track??0),a.follow(S,M?.target??B?.linePoint,M?.stamp),ra(S,r?.id??"hero",k,e.parent?.userData.visitor)}if(o==="lantern"){let M=B?.blinkSkew??0;S.lidR=ft(0,fo(1,S.blink-M)),S.lidL=ft(0,fo(1,S.blink+M))}let U=e;for(;U.parent;)U=U.parent;if(S.twilight=U.userData.twilight??0,S.role=o,r&&(S.irisRadius=r.radius),!p){let M=o==="steam"?.38:o==="tea"?.42:.58;S.jaw*=M,S.brow*=o==="lantern"?.38:.67,S.grin*=o==="lantern"?.48:.78,S.press+=.6*(1-S.press)*(1-K(.8,2.6,S.jaw)),S.press+=.095*(1-S.press)*(1-K(.36,1.62,S.jaw))}S.flame=B?.flame?e.worldToLocal(B.flame):null,S.heat=B?.heat??0,e.userData.focus=a(S),c.value.set(S.x,S.z,S.converge);let R=b.act(S);t?.set(S.crease,S.brow,S.effort,S.purse),t.colorRise.value=S.flush,o!=="lantern"&&(t.expression.set(S.lower,S.cheekSide,S.dimples,S.cornerLead),t.creaseDetail.set(S.joy,S.innerLift,S.soften)),t.lids.set(...R);let T=n.attributes.position.array,C=g(U,S.twilight);return m(T,S,R[0],C),h(T,S,R[1],C),v(T,S),y?.(),ba(l),e.userData.performance=S,S};return z(0,0,null),{move:z,face:l}}var Jo,is=[];async function g1(...e){if(!Jo){let u=new Image;u.src=new URL("./art/warp.webp",new URL("../six/",import.meta.url).href),Jo=u.decode().then(()=>u)}let n=await Jo,i=n.width/2,o=n.height/2;return e.map(u=>is[u]??=ca(612,(f,r)=>{f.drawImage(n,i*(u%2)+5,o*Math.floor(u/2)+5,i-10,o-10,0,0,r,r)}))}export{wt as a,ni as b,fs as c,ps as d,hs as e,us as f,ds as g,ga as h,gs as i,vs as j,ws as k,ks as l,Ro as m,Bs as n,Us as o,ya as p,wa as q,Ta as r,Bo as s,Is as t,Es as u,Os as v,Br as w,h1 as x,rs as y,u1 as z,g1 as A};

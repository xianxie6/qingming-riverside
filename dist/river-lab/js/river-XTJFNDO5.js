import{a as Dt,b as Rt,c as gt}from"./part-FY7J3G6V.js";import{a as Yt}from"./part-DUSFKXSG.js";import{h as Ut,i as fe,l as Lt,m as xt,n as yt,o as jt}from"./part-P2W6WUXH.js";import"./part-AJJ3ULMT.js";var{cos:je,sin:Ce,exp:ma,hypot:Ye,atan2:Et}=Math,_e=(e,a,n)=>Math.max(a,Math.min(n,e)),ot=(e,a,n,t)=>e+(a-e)*(1-ma(-n*t)),wt=e=>e.size*(.86+.14*e.depth);function Wt(e){let a=wt(e);return[e.x+.5*a*je(e.heading),e.y+.32*a*Ce(e.heading)+a*(.011-.052*e.rise)]}function bt(e,a){let n=[0];for(let r=1;r<e.length;r++){let[i,f]=e[r-1];n.push(n[r-1]+Ye(e[r][0]-i,(e[r][1]-f)/.64))}let t=1;return n.at(-1)<8?Array(a).fill(e[0]):Array.from({length:a},(r,i)=>{let f=n.at(-1)*i/(a-1);for(;t<n.length-1&&n[t]<f;)t++;let o=(f-n[t-1])/Math.max(1e-5,n[t]-n[t-1]);return e[t].map((g,T)=>e[t-1][T]+(g-e[t-1][T])*o)})}function va(e,a,n,t,r,i){let f=e.target,o=!!f,g=o?f.wx:i.x+je(t*.24+a*1.8)*i.radius,T=o?f.wy:i.y+Ce(t*.4+a*2.6)*89,u=g-e.x,d=(T-e.y)/.64,p=Ye(u,d),c=p-wt(e)*.5;for(let w of n){if(e===w)continue;let z=e.x-w.x,k=(e.y-w.y)/.64,U=Ye(z,k);if(U<138){let j=(1-U/138)**2*(o?134:380)/Math.max(1,U);u+=z*j,d+=k*j}}e.x<757&&e.y<880&&(u+=5*(757-e.x)),e.y<570&&e.x<1060&&(d+=6*(570-e.y));let s=Et(d,u)-e.heading,M=Et(Ce(s),je(s)),C=o?3.65:1.53,b=_e(M*(o?6:3),-C,C);e.heading+=r*b,e.turn=ot(e.turn,-b/C,7,r);let x=(o?_e(c*2.93+13,8,360):37+13*Ce(t*.9+a))*(.21+.79*Math.max(0,je(M)));e.speed=ot(e.speed,x,o&&c<95?10:4,r),e.x+=je(e.heading)*r*e.speed,e.y+=Ce(e.heading)*r*e.speed*.64,e.phase+=r*(3.7+e.speed*.044+Math.abs(b)*.67);let h=t-e.lastBite,V=o&&Math.abs(M)<.74?_e(1-c/115,0,1):0;e.rise=ot(e.rise,Math.max(V,_e(1-h*3,0,1)),12,r),e.depth=ot(e.depth,o?_e(1-c/630,.42,1):h<.4?.91:.58+.18*Ce(t*.95+2*a),4,r),e.gape=ot(e.gape,h<.075?1:V**3,20,r)}function ga(e,a){let n=(t,r,i)=>wt(t)*Ye(.37*(je(t.heading)*r+Ce(t.heading)*i),.125);for(let t=0;t<2;t++)for(let r=1;r<e.length;r++)for(let i=0;i<r;i++){let f=e[r],o=e[i],g=f.x-o.x,T=(f.y-o.y)/.64,u=Ye(g,T)||.001,d=g/u,p=T/u,c=n(f,d,p)+n(o,d,p)-u;if(c<=0)continue;let s=Math.min(c*.5,a*77);f.x+=d*s,o.x-=d*s,f.y+=p*.64*s,o.y-=p*.64*s}}function Xt(e,a,n,t,r,i){for(let o of a){let g=Math.max(0,n-o.start-o.d);o.wx=o.x+g*4,o.wy=o.y+Ce(g*4)*1.65,o.impact&&g>0&&(i(o.x,o.y,.55),o.impact=!1)}let f=new Set;for(let o=0;o<e.length;o++){let g=e[o],[T,u]=Wt(g),d=1/0,p=null;if(n-g.lastBite>.42)for(let c of a){let s=n-c.start-c.d;if(c.eaten||f.has(c)||s<.055+o*.024||s>4)continue;let M=c.wx-g.x,C=(c.wy-g.y)/.64,b=M*je(g.heading)+C*Ce(g.heading),x=Ye(c.wx-T,(c.wy-u)/.64)+Math.max(0,.37*g.size-b)*1.5+(g.target===c?-42:0);x<d&&(p=c,d=x)}g.target=p,p&&f.add(p),va(g,o,e,n,t,r)}ga(e,t);for(let o of e){let g=o.target;if(!g)continue;let[T,u]=Wt(o),d=Ye(T-g.wx,(u-g.wy)/.64);if(d<23&&o.rise>.48){let p=_e((23-d)/14,0,1)*o.gape;g.wx+=(T-g.wx)*p,g.wy+=(u-g.wy)*p,d<14&&o.gape>.57&&(g.eaten=!0,o.lastBite=n,o.target=null,i(T,u,.39))}}}var Ve=e=>document.getElementById(e),me=(e,a,n)=>e+(a-e)*n,ye=(e,a,n)=>Math.min(n,Math.max(a,e)),Oe=e=>(e=ye(e,0,1),e*e*(3-2*e)),ct={wide:[0,0,0],close:[.366,.04,-.1],macro:[1,-.105,.11],side:[.36,-.34,-.07],pond:[.615,0,0]},Mt=[[0,0,0,0,0],[1.76,.46,.04,-.105,0],[3.25,.98,-.09,.12,0],[3.87,.86,-.21,.074,0],[4.59,.61,-.03,0,1],[6.62,.69,0,0,1],[7.48,.17,0,0,.48],[8.37,.437,-.3,-.055,0],[9.58,.61,-.36,.02,0],[10.94,.94,-.22,.11,0],[11.39,.79,-.11,.015,0],[12.18,.59,0,0,1],[13.49,.65,0,0,1],[15,0,0,0,0]];function xa(e){let a=Math.max(1,Mt.findIndex(i=>i[0]>=e)),n=Mt[a-1],t=Mt[a],r=Oe((e-n[0])/(t[0]-n[0]));return n.slice(1).map((i,f)=>me(i,t[f+1],r))}function It({canvas:e,box:a,feed:n,period:t,switchTo:r,now:i,canStart:f,trigger:o,reduced:g,pondCenter:T,trace:u,message:d}){let p=[...ct.wide,0],c=p.slice(),s=null,M=!1,C=!1,b=0,x=!1,h=null,V=l=>[a.x+a.w*l.clientX/innerWidth,a.y+a.h*l.clientY/innerHeight];function w(){h=null,u(null)}function z(l){let m=V(l),B=h.at(-1);Math.hypot(B[0]-m[0],B[1]-m[1])>2&&h.length<512&&h.push(m),u(h)}let k=new Map,U=new URLSearchParams(location.search),j=U.has("portrait"),L=[1,ye(+U.get("turn")||0,-90,90)*Math.PI/180,-.04],N=L.slice();function D(){j&&(j=!1,p=[...ct.close,0],c=p.slice())}let P=[...document.querySelectorAll("[data-shot]")],W=l=>P.forEach(m=>m.setAttribute("aria-pressed",String(m.id===l)));function y(l){M=l,document.body.classList.toggle("clean",l),Ve("clean").setAttribute("aria-pressed",String(l)),l&&e.focus({preventScroll:!0})}function S(l=!1){s&&(s=null,x=!1,c=l?[...ct.wide,0]:[...p.slice(0,3),0],Ve("movie").setAttribute("aria-pressed","false"),Ve("movie").querySelector("span").textContent="运镜 15 秒",W(l?"wide":""))}function Y(l){D(),S(),w(),x=l==="pond",c=[...ct[l],x?1:0],W(l),x?d("划过水面，松手撒食。"):f()&&d("点一处水面，看看它们往哪儿游。")}for(let l of P)l.onclick=()=>Y(l.id);Ve("clean").onclick=()=>y(!M),Ve("movie").onclick=()=>{if(s){S(!0);return}D(),w(),s={fromPond:x,start:i(),phase:0,first:t(),waiting:!f(),initial:p.slice()},x=!1,Ve("movie").setAttribute("aria-pressed","true"),Ve("movie").querySelector("span").textContent=s.waiting?"等待收手":"停止运镜",W("")},addEventListener("keydown",l=>{l.ctrlKey||l.metaKey||l.altKey||l.repeat||(l.key.toLowerCase()==="h"&&y(!M),l.key==="Escape"&&(Y("wide"),y(!1)),l.key.toLowerCase()==="m"&&Ve("movie").click(),["1","2","3","4","5"].includes(l.key)&&Y(P[+l.key-1].id))});let X=()=>{let[l,m]=k.values();return Math.hypot(l.x-m.x,l.y-m.y)};function F(l){if(j){N[0]=ye(N[0]*Math.exp(-l),.6,1.96);return}if(x){c[0]=ye(c[0]+l,.46,1.04);return}S(),W(""),c[3]=0,c[0]=ye(c[0]+l,0,1.14),c[0]===0&&Y("wide")}return e.onwheel=l=>{l.preventDefault(),F(ye(l.deltaY*(l.deltaMode?-.024:-.001),-.21,.21))},e.onpointerdown=l=>{l.button===0&&(k.size||(C=!1,x&&!M&&(h=[V(l)],u(h))),e.setPointerCapture(l.pointerId),k.set(l.pointerId,{x:l.clientX,y:l.clientY}),k.size===2&&(w(),C=!0,b=X()))},e.onpointermove=l=>{let m=k.get(l.pointerId);if(!m)return;let B=l.clientX-m.x,q=l.clientY-m.y;if(!(!C&&Math.hypot(B,q)<5)){if(C=!0,m.x=l.clientX,m.y=l.clientY,k.size>=2){let H=X();F(Math.log(Math.max(1,H)/Math.max(1,b))*.5),b=H;return}if(j){N[1]=ye(N[1]-B*Math.max(.004,3.32/innerWidth),-1.58,1.58),N[2]=ye(N[2]+q*.0032,-.38,.41);return}if(x){h&&z(l);return}S(),W(""),c[3]=0,c[0]=Math.max(.355,c[0]),c[1]=ye(c[1]-B*.0032,-.505,.39),c[2]=ye(c[2]+q*.0024,-.13,.24)}},e.onpointercancel=e.onlostpointercapture=l=>{k.delete(l.pointerId)&&w()},e.onpointerup=l=>{if(!k.delete(l.pointerId))return;if(h){z(l);let q=h;w(),n(...q[Math.floor(q.length/2)],q);return}if(C)return;if(M){y(!1);return}if(j){o();return}S();let m=a.x+a.w*l.clientX/innerWidth,B=a.y+a.h*l.clientY/innerHeight;m<670&&B<963||B<(m>1060?412:560)?o():n(m,B)},{stop:S,watching:()=>x&&!s,advance(){if(!s)return;if(s.waiting){if(!f())return;s.waiting=!1,s.start=i(),Ve("movie").querySelector("span").textContent="停止运镜"}let l=i()-s.start;if(l>=15){S(!0);return}l>=.88&&(s.fromPond=!1),l>=2.06&&s.phase===0&&(s.phase++,o()),l>=6.54&&s.phase===1&&(s.phase++,r(1-s.first)),l>=9.55&&s.phase===2&&(s.phase++,o()),p=xa(l).map((m,B)=>me(s.initial[B],m,Oe(l/.88)))},compose(l,m,B,q,H){if(j){let se=g?1:1-Math.exp(-l*14);for(let K=0;K<3;K++)L[K]=me(L[K],N[K],se);let le=innerWidth/innerHeight;return a.h=Math.max(201,149/le)*L[0],a.w=a.h*le,B.portrait(L[1],L[2],q,i(),a)}(!s||s.waiting)&&(p=p.map((se,le)=>me(se,c[le],g?1:1-Math.exp(-l*8.7))));let[te,pe,be,ce]=p,xe=innerWidth/innerHeight,ie=B.frame(pe,be,q);if(te<1e-4)return ie;let Z=Oe((te-.41)/.65),ee=Oe(te/.46),ae=me(a.w,m.w,ee)*Math.pow(Math.min(1,Math.max(278,xe*231)/m.w),te),de=ae/xe,oe=Oe((q-1.36)/.62)*(1-Oe((q-2.32)/1.01)),Me=.38+.51*oe,Ae=me(554+oe*84,me(ie.tray[0],ie.grip[0],Me),Z),Je=ye(.5*de-17,161,318),A=me(Je+34*oe,me(ie.tray[1],ie.grip[1],Me)-5,Z),R=x||s?.fromPond?T():H;R&&(Ae=me(Ae,R.x,ce),A=me(A,R.y,ce));let _=Math.max(ee,ce),ne=me(a.x+a.w*.5,Ae,_)-ae*.5,re=me(a.y+a.h*.5,A,_)-de*.5;return a.x=ye(ne,0,1672-ae),a.y=ye(re,Math.min(m.y,-16*ee),Math.max(0,me(941,Math.max(941,m.h+m.y),ce)-de)),a.w=ae,a.h=de,ie}}}import{Vector3 as za}from"../../vendor/three.module.js";import*as ve from"../../vendor/three.module.js";var{sin:kt,cos:Nt,max:ya,PI:zt}=Math,_t=gt,Ot=gt+`
uniform vec3 headOrigin;
uniform mat3 headBasis;
varying vec3 headPoint;
float band(vec2 p,vec2 centre,vec2 radii){
 vec2 d=(p-centre)/radii;return exp(-dot(d,d));
}
vec3 watchFish(vec3 p){
 vec3 q=transpose(headBasis)*(p-headOrigin)*1000.;
 headPoint=q;
 float side=sign(q.y);
 float front=smoothstep(31.,73.,q.x);
 vec2 f=vec2(abs(q.y),q.z);
 float pad=band(f,vec2(35.,-9.),vec2(19.,15.));
 float brow=band(f,vec2(29.,29.),vec2(25.,10.6));
 float lid=band(f,vec2(31.,12.),vec2(12.41,4.6));
 float corner=band(f,vec2(22.,-47.),vec2(10.83,9.1));
 float mouth=band(f,vec2(6.,-47.),vec2(18.1,7.76));
 float chin=band(f,vec2(11.,-66.),vec2(29.,16.7));
 float jaw=emotion.z,smile=emotion.x+side*emotion.w;
 float breath=emotion.y,arch=lids.z+side*lids.w;
 float close=side<0.?lids.x:lids.y;
 vec3 offset=vec3((1.57*pad-.78*corner)*smile+.842*mouth*breath+.523*lid*close+.42*brow*arch-.38*jaw*chin,
   side*(1.719*corner*smile+.711*pad*smile-.71*mouth*breath-.47*brow*breath),
   2.68*arch*brow-1.04*lid*close+(2.82*corner+1.72*pad)*smile-.726*mouth*jaw-1.673*chin*jaw);
 return p+headBasis*(offset*(front*.001));
}
`;function Zt(e,a,n){let t=new ve.Matrix4().makeRotationFromEuler(new ve.Euler(-1.5*zt/180,10*zt/180,-15*zt/180,"ZYX")),r={...Rt(ve,5),headOrigin:{value:new ve.Vector3(...e.frames[0].head)},headBasis:{value:new ve.Matrix3().setFromMatrix4(t)}},i=Dt(r,5),f=new ve.Vector3,o=new ve.Vector3,g=new ve.Matrix4,T=new ve.Matrix4,u=new ve.Euler,d=null;function p(s,M,C,b,x,h,V){x<a&&(d=h-x);let w=d===null?-1:h-d,z=fe(w,.052,.194,.758,1.009),k=fe(w,.09,.287,.927,1.289),U=fe(w,.907,1.054,1.837,2.011),j=fe(w,1.083,1.451,1.789,2.324),I=w<0?-1:w-n,L=fe(I,-.154,-.027,.265,.451),N=fe(I,.248,.371,.704,.917),D=fe(I,.262,.633,.784,1.381),P=fe(I,.433,1.074,1.897,3.13),W=fe(I,1.072,1.389,1.567,1.87),y=1-fe(w,0,.12,3.961,5.32),S=(h+.217)%8.277,Y=fe(S,1.751,1.904,2.922,3.045)-fe(S,5.567,5.701,6.711,6.872),X=kt(1.566*h+.182*kt(.746*h)),F=Lt.follow(4.754+4.62*Ut(.833,3.823,w)),l=fe(I,.152,.432,.809,1.092),m=fe(I,.667,1.154,1.794,2.658),B=fe(w,1.18,1.563,1.72,1.924),q=ae=>ya(yt(w,.324+ae,1.076),yt(I,1.33+ae,.717,.046),jt(h-ae,.142)*y),H=xt(1,q(.0042)),te=xt(0,q(-.0042)),pe=.413*k+.294*j+.13*D,be=.126+.682*P+.227*m+.166*l-.158*k+.069*X+.147*y*Y,ce=.091-.31*k+.235*j+.613*l+.174*D-.164*m+.14*P+.1*X,xe=-.423*z+.298*U+.631*L-.151*m-.27*N+.157*P+.037*F[4]*j+.375*y*Y+.811*V*j,ie=-.689*z+.371*U+.397*B+.191*L-.711*N+.086*P+.055*X-.18,Z=1e3/(.57+1.422*z+.684*k+.473*U-.207*L-.082*P);c.focus=i(2.28*xe,1.33*ie,Z),r.irisAction.value.set(xe,ie,.335+.443*j+.381*D+.074*X,.21*P+.318*pe);let ee=.046*k+.073*B+.123*m;r.lids.value.set(te.travel+(1-te.travel)*ee,H.travel+(1-H.travel)*ee,ce,.071*X+.081*P-.123*k),r.emotion.value.set(be,pe,.163+.687*D+.218*P+.127*X,.036*Nt(h*2.3)-.164*P),f.fromArray(M.head).lerp(o.fromArray(C.head),b),u.set(-.038*k+.039*l+.062*P+.009*kt(1.32*h),.029*k-.103*j+.049*l+.073*W-.067*P+.011*X,.042*k+.037*j-.093*D-.107*P+.037*y*Y+.008*Nt(h*1.641),"ZYX"),g.makeRotationFromEuler(u),g.premultiply(T.makeTranslation(f.x,f.y,f.z)).multiply(T.makeTranslation(-f.x,-f.y,-f.z)),s.premultiply(g)}let c={play:p,uniforms:r,focus:null};return c}import*as Ze from"../../vendor/three.module.js";import*as Tt from"../../vendor/three.module.js";var Gt=`
uniform sampler2D frontal;
vec3 faceGrain(vec3 q,vec3 old){
 float y=abs(q.y),z=q.z;
 float cover=smoothstep(34.,71.,q.x)*(1.-smoothstep(33.,61.,y));
 float top=smoothstep(28.,61.,z);
 cover=max(cover,top*smoothstep(3.,33.,q.x)*(1.-smoothstep(21.,59.,y)));
 float socket=smoothstep(7.,13.,y)*(1.-smoothstep(44.,53.,y))*(1.-smoothstep(7.8,13.4,abs(z-11.)));
 cover*=1.-socket;
 float strand=1.-smoothstep(-38.,-23.,z);
 float width=mix(3.176,3.503,strand)+.18*smoothstep(39.,79.,z);
 float a=432.+width*q.y;
 float brow=432.-4.08*z;
 float chin=606.-3.61*(z+47.);
 float b=mix(chin,brow,smoothstep(-28.,-10.,z));
 b+=5.5*exp(-pow(abs(z+18.)/12.,2.));
 b+=.0027*y*y*strand;
 vec2 st=vec2(a,b)/856.;
 vec3 sample0=texture2D(frontal,st).rgb;
 vec3 neutral=textureLod(frontal,st,3.36).rgb;
 vec3 pigment=sample0*vec3(.959,.985,1.023)+(sample0-neutral)*.158;
 float central=1.-smoothstep(4.,24.,y);
 float fusion=mix(.72,.959,central);
 float hair=max(top,.89*strand);
 return mix(old,pigment,cover*mix(fusion,.986,hair));
}
`;function $t(e,a,n,t){let r=31917,i=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,f=t.headBasis.value,o=f.clone().transpose(),g=t.headOrigin.value,T=new Tt.Vector3,u=new Tt.Vector3;for(let d=0;d<a.ao.length;d++){if(a.info[d*4]!==4||a.info[d*4+1]!==n)continue;T.fromArray(a.position,3*d).multiplyScalar(1/25e3).sub(g).applyMatrix3(o).multiplyScalar(1e3);let{x:p,y:c,z:s}=T,M=Math.abs(c);if(p<51||s>-29||s<-107||M>51)continue;let C=s>-43&&s<-32&&M<29;if(!C&&(s>-67||s>-76+M*.25))continue;let b=C?3:s>-88?+(i()<.42):1+ +(i()<.28);for(let x=0;x<b;x++){let h=C?3.9+6*i():4.3+9.7*i(),V=C?Math.sign(c)*h*(.19+i()*.62):h*(-c*.008+.59*(i()-.5)),w=i()*6.28,z=.39+.59*i(),k=i()*2.1-1.05,U=.09+.62*Math.pow(i(),1.17),j=2.3*(i()-.5),I=.041+.062*i();for(let L=0;L<=6;L++)for(let N of[-1,1]){let D=L/6,P=D*h*.61+w,W=N*I*(1-.89*D);u.set(p-.46+D*z*2.4+.913*Math.sin(P)*D+W*.71,c+k+V*D+.57*Math.cos(P)*D+W,s+j-D*h),u.applyMatrix3(f).multiplyScalar(.001).add(g).multiplyScalar(25e3);let y=e.cavity.length;e.position.push(u.x,u.y,u.z),e.normal.push(1,0,0),e.uv.push(0,0),e.cavity.push(1),e.info.push(4,n,n,0),e.armChart.push(0,0,0,3),e.digitChart.push(D,U,z,0),L&&N===1&&e.connect(y,2)}}}}var Qt=(e,a,n)=>198980+176*a+e*n,{fromHalfFloat:Ht}=Ze.DataUtils;function Kt(){let e=[],a=[],n=[],t=[],r=[],i=[],f=[],o=[];function g(u,d){o.push(u-d-1,u-d,u,u,u-1,u-d-1)}function T(){let u=new Ze.BufferGeometry;for(let[d,p,c]of[["position",e,3],["normal",a,3],["uv",n,2],["cavity",t,1],["info",r,4],["armChart",i,4],["digitChart",f,4]])u.setAttribute(d,new Ze.Float32BufferAttribute(p,c));return u.setIndex(o),u}return{position:e,normal:a,uv:n,cavity:t,info:r,armChart:i,digitChart:f,connect:g,finish:T}}function Jt(e,a,n){let t=new Set,r=Kt(),i=Kt();for(let d of[-1,1])for(let p=-4;p<=4;p++)for(let c=6;c<=17;c++){let s=Qt(d,p,c);if(e.info[4*s]!==4||e.info[4*s+1]!==a||e.info[4*s+3]!==0)throw Error("FIS2 head lattice changed");t.add(s)}let f=e.index,o=[];for(let d=0;d<e.wide;d+=3)t.has(f[d])&&t.has(f[d+1])&&t.has(f[d+2])&&o.push(d);if(o.length!==352)throw Error("Missing eyelid rings");for(let d of o)f[d+1]=f[d+2]=f[d];function g(d,p,c,s,M,C,b,x=0,h=0,V=0){let w=6+11*c,z=Qt(p,s,Math.floor(w)),k=z+p,U=w%1,j=(F,l)=>F+(l-F)*U,I=d.cavity.length;for(let F=0;F<3;F++)d.position.push(j(e.position[3*z+F],e.position[3*k+F])),d.normal.push(j(e.normal[3*z+F],e.normal[3*k+F])/127);let L=F=>j(Ht(e.uv[2*z+F]),Ht(e.uv[2*k+F])),N=L(0),D=L(1),P=(1254*N-793.7)/52.6,W=Math.pow(Math.max(0,1-P*P),.64),S=(590.6+2.96*P-6.73*P*P-(M>0?15.3:-17.9)*W)/1254,Y=M?Math.max(0,Math.min(1,W*4))*(1-Math.abs(s)/4):0,X=M>0?Math.min(S,D):Math.max(S,D);return d.uv.push(N,D+(X-D)*Y),d.cavity.push(j(e.ao[z],e.ao[k])/255),d.info.push(4,a,a,0),d.armChart.push(c,C,M,d===i?2:1),d.digitChart.push(b,x,h,V),I}let T=483753,u=()=>(T=Math.imul(T,1664525)+1013904223>>>0)/4294967296;for(let d of[-1,1]){for(let p of[1,-1,0]){let c=p?4:16;for(let s=0;s<=c;s++)for(let M=0;M<=44;M++){let C=g(r,d,M/44,p*s,p,p?1-s/c:1,p?+(p<0):s/c);M&&s&&r.connect(C,45)}}for(let p of[1,-1]){let c=p>0?63:24;for(let s=0;s<c;s++){let M=.092+.87*(s+u())/c,C=(p>0?4.32:2.75)*(.53+.57*u())*Math.sin(M*2.84+.02),b=C*(.76*(M-.29)+.36*(u()-.5)),x=(.046+.043*u())*(p>0?1:.81);for(let h=0;h<=5;h++)for(let V of[-1,1]){let w=h/5,z=g(i,d,M,0,p,1,w,C,b,V*x*(1-.94*w));h&&V===1&&i.connect(z,2)}}}}return $t(i,e,a,n),{socket:r.finish(),lashes:i.finish()}}var ea=`
vec3 orbitalMotion(inout vec3 q,vec4 guide,inout vec4 data){
 float side=sign(q.y),u=guide.x,lid=guide.z;
 float shut=clamp(side<0.?lids.x:lids.y,0.,1.);
 float arc=pow(max(0.,4.*u*(1.-u)),.738);
 float span=(4.42+1.27*irisAction.z+.44*irisAction.y-.7*irisAction.w+.21*side*emotion.w)*arc*(1.-shut);
 float centre=(1.17-2.43*u+1.41*arc+.49*irisAction.y+.08*side-1.36*shut)*arc;
 bool hair=guide.w>1.5;
 float t=lid==0.?data.x:(lid>0.?0.:1.);
 float dome=4.*t*(1.-t)*.12*span;
 vec3 d=vec3((1.97+.24*shut)*arc+dome,0.,centre+(.49-t)*span)*guide.y;
 if(hair){
    float f=data.x;
    d+=vec3(.03+data.y*f*(.90-.10*f),side*(data.z*f+data.w),
       (lid>0.?(-.35-.63*shut+.69*f):(-.74+.28*f))*data.y*f+data.w*.62);
 }else data=vec4(t,span,shut,arc);
 q+=d;
 return headBasis*(d*.001);
}`,ta=`
uniform vec3 viewer;
vec3 riverEye(vec3 q,vec4 edge,float u,float visibility){
 vec2 centre=q.y<0.?irisPair.xy:irisPair.zw;
 vec2 xy=q.yz-centre;
 vec2 d=(xy+.21*viewer.yz*dot(viewer.yz,xy)-.45*viewer.yz)/irisSize;
 float r=length(d),aa=max(.012,min(.34,.52*length(fwidth(d))));
 float t=edge.x,arc=edge.w;
 float limbus=1.-smoothstep(.837-aa,1.149+aa,r);
 float pupil=1.-smoothstep(.359-aa,.491+aa,r);
 float angle=atan(d.y,d.x+.0001);
 float fibers=cos(38.*angle+.83*sin(14.*angle+7.*r))*.12+.053*cos(21.*angle-5.*r);
 float golden=(.46+.43*smoothstep(-.1,.43,-d.y)+fibers)*(1.-smoothstep(.62,1.,r));
 vec3 brown=mix(vec3(.086,.059,.047)+golden*vec3(.183,.102,.056),vec3(.047,.035,.03),pupil);
 vec3 white=mix(vec3(.335,.306,.284),vec3(.287,.108,.071),1.-smoothstep(.21,.87,arc));
 float shade=(.42+.58*smoothstep(.0,.58,t))*(.47+.53*arc)*(.64+.36*smoothstep(0.,.27,1.-t));
 float reflectance=.6+.32*day+.17*visibility;
 vec3 wet=mix(white,brown,limbus)*shade*reflectance;
 vec2 p=d-vec2(-.195+.36*viewer.y,.169+.37*viewer.z);
 float spot=.0091+1.7*aa*aa;
 float windowLight=exp(-dot(p,p)/spot)*(.0091/spot);
 windowLight+=.29*exp(-dot(p+vec2(.149,.031),p+vec2(.149,.031))/(.52*spot))*(.0091/spot);
 float sky=exp(-dot(p,p)*5.)*(.59+.41*smoothstep(-.14,.24,p.y));
 float transmission=smoothstep(.02,.23,t)*(1.-smoothstep(.36,.94,edge.z));
 wet+=vec3(.72,.77,.77)*(.91*windowLight+.107*sky)*transmission*limbus;
 wet+=vec3(.082,.061,.041)*smoothstep(.77,.986,t)*arc*transmission;
 return wet;
}
vec3 lidBorder(vec3 c,vec4 guide,vec4 edge){
 float margin=4.*(1.-guide.y);
 float aa=min(.54,.41*fwidth(margin));
 float line=exp(-pow(margin/(.337+aa),2.));
 float crease=exp(-pow(abs(margin-1.43)/(.235+aa),2.));
 float root=guide.z>0.?.87:.46;
 c*=1.-(root*line+.137*crease)*edge.w;
 if(guide.z<0.)c+=vec3(.117,.087,.066)*line*edge.w*(1.-edge.z);
 return c;
}`,aa=`
varying vec4 vWrist,vBand;
void main(){
 if(vWrist.w>2.5){
   vec3 fiber=vec3(1.,.943,.862)*vBand.y;
   gl_FragColor=vec4(fiber,(.55+.31*vBand.z)*(1.-smoothstep(.24,1.,vBand.x)));
   return;
 }
 float ash=.5+.5*sin(46.*vBand.y+14.*vBand.z);
 vec3 c=mix(vec3(.067,.043,.029),vec3(.238,.205,.164),ash*ash);
 float opacity=(vWrist.z>0.?.77:.49)*(1.-.77*vBand.x);
 gl_FragColor=vec4(c,opacity);
}`;import*as ze from"../../vendor/three.module.js";function oa(e,a,n){let{info:t,position:r,normal:i,index:f}=e,o=a.headBasis.value.clone().transpose(),g=a.headOrigin.value,T=new ze.Vector3,{smoothstep:u}=ze.MathUtils,d=new Map;for(let b=0;b<e.ao.length;b++){if(t[4*b]!==4||t[4*b+1]!==n||t[4*b+3]!==0)continue;T.fromArray(r,3*b).multiplyScalar(1/25e3).sub(g).applyMatrix3(o).multiplyScalar(1e3);let{x,z:h}=T,V=Math.abs(T.y);if(h>-4||x<-66)continue;let w=u(x,-64,-37)*u(-h,6,29)*u(V,11,38)*(1-u(x,44,71)),z=u(-h,60,94)*u(x,8,56),k=Math.max(w,.93*z)*u(h,-96,-80);k>0&&d.set(b,{w:k,ring:new Set,point:new ze.Vector3().fromArray(r,3*b),outward:new ze.Vector3().fromArray(i,3*b).normalize(),next:new ze.Vector3,area:new ze.Vector3})}let p=[];for(let b=0;b<e.wide;b+=3){let x=f[b],h=f[b+1],V=f[b+2];!d.has(x)&&!d.has(h)&&!d.has(V)||t[4*x]!==4||t[4*h]!==4||t[4*V]!==4||(d.get(x)?.ring.add(h).add(V),d.get(h)?.ring.add(V).add(x),d.get(V)?.ring.add(x).add(h),p.push([x,h,V]))}let c=new ze.Vector3,s=new ze.Vector3,M=new ze.Vector3;function C(b,x){let h=d.get(b);return h?x.copy(h.point):x.fromArray(r,3*b)}for(let b=0;b<6;b++){for(let[x,h]of d){if(h.next.copy(h.point),h.ring.size<4)continue;c.set(0,0,0);for(let z of h.ring)c.add(C(z,s));c.multiplyScalar(1/h.ring.size).sub(h.point);let V=c.dot(h.outward);c.multiplyScalar(.18).addScaledVector(h.outward,.82*V);let w=s.fromArray(r,3*x);h.next.addScaledVector(c,.48*h.w).sub(w).clampLength(0,1.15*25).add(w)}for(let x of d.values())x.point.copy(x.next)}for(let[b,x]of d)x.point.round().toArray(r,3*b);for(let b of p){C(b[0],M),C(b[1],s).sub(M),C(b[2],c).sub(M),s.cross(c);for(let x of b){let h=d.get(x);h&&h.area.addScaledVector(s,s.dot(h.outward)<0?-1:1)}}for(let[b,x]of d)x.area.lengthSq()>1&&x.outward.lerp(x.area.normalize(),.84*x.w).normalize().multiplyScalar(127).round().toArray(i,3*b)}import*as nt from"../../vendor/three.module.js";function na(e,a,n,t){let r=new Uint32Array(e,0,7),[i,f,o,g,T,u,d]=r,p=o-f,c=3*p;if(i!==827347524||d!==1||p<1||o>a.attributes.position.count||g!==t.frames.length||!T||T>g||!u)throw Error("Invalid DRP1 garment");let s=new Uint32Array(e,28,4*u),M=28+16*u,C=new Float32Array(e,M,T*g);M+=C.byteLength;let b=new Float32Array(e,M,T);if(M+=b.byteLength,e.byteLength!==M+2*T*c)throw Error("DRP1 length");let x=new Int16Array(e,M),{position:h,normal:V,info:w}=a.attributes;h.setUsage(nt.DynamicDrawUsage),V.setUsage(nt.DynamicDrawUsage);let z=h.array,k=V.array,U=w.array,j=new Float32Array(z.subarray(3*f,3*o)),I=new Float32Array(c),L=new Float32Array(c),N=new Float64Array(12),D=new Int32Array(4*p),P=0;for(let S=0;S<s.length;S+=4){let Y=s[S],X=s[S+1],F=s[S+2],l=s[S+3];if(Y!==P||X<2||F<3||l>1)throw Error("DRP1 panel");for(let m=0;m<X;m++)for(let B=0;B<F;B++){let q=Y+m*F+B;D[q*4]=3*(q+(B>0?-1:l?F-2:0)),D[q*4+1]=3*(q+(B<F-1?1:l?2-F:0)),D[q*4+2]=3*(q-(m>0?F:0)),D[q*4+3]=3*(q+(m<X-1?F:0))}P+=X*F}if(P!==p)throw Error("DRP1 vertex range");let W=-1;function y(S){let Y=nt.MathUtils.clamp(S*t.fps,0,g-1);if(Y===W&&Y===0)return;W=Y;let X=Math.floor(Y)*T,F=Math.ceil(Y)*T,l=Y%1;I.set(j);for(let m=0;m<T;m++){let B=(C[X+m]+(C[F+m]-C[X+m])*l)*b[m]*25e3;if(B===0)continue;let q=m*c;for(let H=0;H<c;H++)I[H]+=B*x[q+H]}for(let m=0;m<s.length;m+=4){let B=s[m],q=s[m+1],H=s[m+2];for(let te=0;te<q;te++){let pe=B+te*H,be=4*(f+pe),ce=n[U[be+1]].elements,xe=n[U[be+2]].elements,ie=U[be+3]/255;for(let Z=0;Z<4;Z++)for(let ee=0;ee<3;ee++)N[3*Z+ee]=ce[4*Z+ee]*(1-ie)+xe[4*Z+ee]*ie;for(let Z=pe*3;Z<(pe+H)*3;Z+=3){let ee=I[Z],ae=I[Z+1],de=I[Z+2];for(let oe=0;oe<3;oe++){let Me=ee*N[oe]+ae*N[oe+3]+de*N[oe+6]+N[oe+9]*25e3;L[Z+oe]=Me,z[3*f+Z+oe]=Math.round(Me)}}}}for(let m=0;m<p;m++){let B=D[4*m],q=D[4*m+1],H=D[4*m+2],te=D[4*m+3],pe=L[q]-L[B],be=L[q+1]-L[B+1],ce=L[q+2]-L[B+2],xe=L[te]-L[H],ie=L[te+1]-L[H+1],Z=L[te+2]-L[H+2],ee=be*Z-ce*ie,ae=ce*xe-pe*Z,de=pe*ie-be*xe,oe=127/Math.sqrt(ee*ee+ae*ae+de*de+1e-19),Me=3*(f+m);k[Me]=Math.round(oe*ee),k[Me+1]=Math.round(oe*ae),k[Me+2]=Math.round(oe*de)}for(let m of[h,V])m.clearUpdateRanges(),m.addUpdateRange(3*f,c),m.needsUpdate=!0}return a.userData.cloth={first:f,end:o,frames:g,rank:T,n:u},{first:f,end:o,play:y}}var ft=`
uniform vec3 eye,key;
uniform float day;
vec3 film(vec3 x){
 x=max(x,vec3(0.));
 return pow(clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.),vec3(.45455));
}
vec3 brdf(vec3 albedo,vec3 n,float rough,float spec,float visibility,float ao,float wrap){
 vec3 h=normalize(key+eye);
 float nv=max(dot(n,eye),.045),nl=dot(n,key),nh=max(dot(n,h),.0);
 float a=rough*rough,a2=a*a;
 float den=nh*nh*(a2-1.)+1.;
 float D=a2/max(.0001,3.14159*den*den);
 float k=(rough+1.)*(rough+1.)*.125;
 float V=.25/(mix(nv,1.,k)*mix(max(nl,0.),1.,k));
 float F=spec+(1.-spec)*pow(clamp(1.-dot(eye,h),0.,1.),5.);
 vec3 sky=mix(vec3(.28,.335,.41),vec3(.54,.61,.69),day)*(.81+.31*n.z);
 vec3 warm=vec3(1.,.44,.15);
 vec3 bounce=warm*max(0.,dot(n,vec3(-.81,-.54,.22)))*mix(.69,.14,day);
 vec3 sun=mix(vec3(1.4,.79,.38),vec3(1.62,1.29,.78),day);
 vec3 rim=mix(vec3(.49,.64,.82),vec3(1.,.81,.5),day)*pow(max(0.,dot(n,vec3(-.51,.57,.63))),2.);
 vec3 base=pow(albedo,vec3(2.2));
 vec3 diff=base*(sky+bounce+rim*.7+nv*.116)*ao;
 diff+=base*sun*clamp((nl+wrap)/(1.+wrap),0.,1.)*visibility*mix(ao,1.,.48);
 vec3 glossy=F*D*V*sun*visibility*max(nl,0.)+rim*pow(1.-min(nv,1.),3.)*.18;
 return film((diff+glossy*ao)*.71);
}
`;import*as G from"../../vendor/three.module.js";function ra(e,a){let n=new G.SphereGeometry(1,13,9),t=1130,r=t+96,i=a.padShadow.value,f=new G.ShaderMaterial({uniforms:{...a,pads:{value:i}},vertexShader:`
 uniform vec4 viewBox;
 uniform mat4 basis;
 uniform vec3 anchor;
 uniform mat3 sun;
 uniform vec3 pads[5];
 varying vec3 N,shadow,husk;
 varying float fleck,contact;
 void main(){
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   mat3 m=mat3(instanceMatrix);
   vec3 dims=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
   N=normalize(m*(normal/max(dims,vec3(1.e-12))));
   husk=position;
   contact=1.;
   for(int i=0;i<5;i++)
     contact*=.438+.562*smoothstep(.0065,.023,distance(p,pads[i]));
   shadow=sun*(p-vec3(.28,0.,.46))*.52;
   vec3 coords=(basis*vec4(p,1.)).xyz;
   vec2 q=(anchor.xy+anchor.z*vec2(coords.x,-coords.y)-viewBox.xy)/viewBox.zw;
   gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,-coords.z*.76,1.);
   fleck=fract(sin(float(gl_InstanceID)*46.73)*163.719);
 }`,fragmentShader:`
 ${ft}
 varying vec3 N,shadow,husk;
 varying float fleck,contact;
 uniform sampler2D occlusion;
 void main(){
   float depth=texture2D(occlusion,shadow.xy+.5).x;
   float lit=smoothstep(-.002,.001,depth-(.5-shadow.z)+.001);
   float side=smoothstep(-.53,.6,husk.z);
   float line=exp(-abs(husk.y+.092*sin(husk.x*2.1)) * 11.)*side;
   float crease=1.-smoothstep(.0,.44,length(husk.xy-vec2(.675,0.)));
   float crosshatch=sin(32.*husk.y+2.*husk.x+fleck*11.)*.011;
   vec3 base=mix(vec3(.505,.315,.125),vec3(.833,.679,.404),fleck);
   base*=.907+.10*side-.145*line-.148*crease+crosshatch;
   base*=mix(vec3(.901,.81,.713),vec3(1.),contact);
   lit*=contact;
   gl_FragColor=vec4(brdf(base,normalize(N),.591,.017,lit,(.63+.263*side)*contact,.12),1.);
 }`}),o=new G.InstancedMesh(n,f,r);o.frustumCulled=!1,o.renderOrder=3,e.add(o);let g=new G.Matrix4().makeRotationY(Math.PI/60).multiply(new G.Matrix4().makeRotationX(-Math.PI/60)),T=Array.from({length:t},(V,w)=>{let z=2.399963*w+.014*Math.sin(15*w),k=.097*Math.sqrt((w+.5)/t)+87e-5*Math.cos(32*w),U=-.015+.023*Math.sqrt(1-(k/.105)**2)+.0012+.0018*Math.sin(5*w)+85e-5*Math.cos(w*.667);return new G.Vector3(k*Math.cos(z),k*Math.sin(z),U).applyMatrix4(g)}),u=new G.Matrix4,d=new G.Matrix4,p=new G.Vector3,c=new G.Vector3,s=new G.Vector3,M=new G.Matrix4,C=new G.Vector3,b=G.MathUtils.clamp,x=0;function h(V,w){x>=r||(u.makeRotationZ(w).multiply(d.makeRotationY(.441*Math.sin(w*1.53))).scale(s.set((1.25+.129*Math.sin(9*w))*V,.876*V,.754*V)).setPosition(p),o.setMatrixAt(x++,u))}return{update(V,w,z,k,U,j,I,L,N,D){x=0;let P=G.MathUtils.smoothstep(z,.78,1.04)*(1-G.MathUtils.smoothstep(z,1.11,1.55));for(let y=0;y<t;y+=j?1:3){if(p.copy(T[y]).add(V),P)for(let S of i){let Y=p.x-S.x,X=p.y-S.y,F=p.z-S.z,l=.0115;if(Math.abs(F)>l)continue;let m=Math.sqrt(l*l-F*F),B=Math.hypot(Y,X);if(B>=m)continue;let q=P*(m-B)/Math.max(B,1e-4);p.x+=Y*q,p.y+=X*q,p.z+=53e-5*P*Math.min(1,q*1.26)}h(.00248*(1+.22*Math.sin(13*y)),y*1.99)}M.copy(a.basis.value).invert();let W=a.anchor.value;for(let y of U){let S=k-y.start;if(S<0){if(z<.89||z>2.08)continue;let q=G.MathUtils.smoothstep(z,.89,1.046);p.copy(T[y.i]).add(V).lerp(C.copy(w).add(y.offset),q),h(y.r*q,y.i);continue}let Y=b(S/y.d,0,1),X=Math.max(0,S-y.d),F=(y.wx-W.x)/W.z,l=(W.y-y.wy)/W.z,m=M.elements,B=(-.09-m[2]*F-m[6]*l-m[14])/m[10];c.set(F,l,B).applyMatrix4(M),p.copy(C.copy(y.grip).add(y.offset)).lerp(c,Y),p.z+=4.905*y.d*y.d*Y*(1-Y),(B<-1.1||B>1.1)&&(p.applyMatrix4(a.basis.value),p.z=b(p.z,-1.1,1.1),p.applyMatrix4(M)),h(y.r*(1-G.MathUtils.smoothstep(X,3.2,4)),y.i+9*Y+X*.5)}o.count=x,o.instanceMatrix.needsUpdate=!0}}}import*as v from"../../vendor/three.module.js";var Ee=3.6,We=1.89,sa=new v.Matrix4().set(.906,.423,0,0,-.11,.234,.9658,0,.409,-.875,.259,0,0,0,0,1),rt=new v.Vector3(286,629,610),ia=(e,a)=>`
${Ot}
${ea}
attribute vec4 info;
attribute float cavity;
attribute vec4 armChart,digitChart;
uniform mat4 skin[${e}],basis;
uniform vec3 anchor;
uniform vec4 viewBox;
uniform float rest,shadowPass;
varying vec3 N,P,shadow;
varying vec2 st;
varying float kind,ao;
varying vec3 bindP;
varying vec4 vWrist,vBand;
uniform mat3 sun;
void main(){
 float w=info.w/255.;
 mat4 m=skin[int(info.y)]*(1.-w)+skin[int(info.z)]*w;
 bindP=position/25000.;ao=cavity;vWrist=armChart;vBand=digitChart;
 headPoint=vec3(0.);
 vec3 moved=info.x==4.?watchFish(bindP):bindP;
 if(info.x==4.&&armChart.w>.5&&armChart.w<2.5)moved+=orbitalMotion(headPoint,armChart,vBand);
 bool solved=info.x!=4.&&gl_VertexID>=${a.first}&&gl_VertexID<${a.end};
 if(solved)ao=mix(1.,ao,.57);
 vec3 p=solved?bindP:(m*vec4(moved,1.)).xyz;
 N=normalize(solved?normal:mat3(m)*normal);
 st=uv; kind=info.x;
 // A breath is strongest through the chest and falls to zero at the knee.
 p.z+=rest*smoothstep(.48,.84,p.z);
 P=p;
 vec3 coords=(basis*vec4(p,1.)).xyz;
 vec2 xy=anchor.xy+vec2(coords.x,-coords.y)*anchor.z;
 vec2 q=(xy-viewBox.xy)/viewBox.zw;
 shadow=sun*(p-vec3(.28,0.,.46))*.52;
 if(shadowPass>.5)gl_Position=vec4(shadow.xy*2.,-shadow.z*2.,1.);
 else gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,-coords.z*.76,1.);
}`,wa=`
${ft}
${_t}
${ta}
${Gt}
varying vec3 headPoint;
uniform vec3 palette[16];
uniform sampler2D portrait,linen,occlusion,corium,glove;
uniform vec3 trayCentre,padShadow[5];
varying vec3 N,P,shadow;
varying vec2 st;
varying float kind,ao;
varying vec3 bindP;
varying vec4 vWrist,vBand;
float hash(vec2 q){vec3 p=fract(vec3(q.xyx)*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}

// Work in millimetres on charts that have been baked before skinning.
// Texture determinants, crease positions and roughness travel with the hand.
float bell(float x){return exp(-x*x);}
float grainCell(vec3 x){
 vec3 f=fract(x),k=floor(x);
 f=f*f*(3.-2.*f);
 vec2 p=k.xy+vec2(31.,17.)*k.z;
 vec2 q=p+vec2(31.,17.);
 float a=mix(mix(hash(p),hash(p+vec2(1.,0.)),f.x),mix(hash(p+vec2(0.,1.)),hash(p+1.),f.x),f.y);
 float b=mix(mix(hash(q),hash(q+vec2(1.,0.)),f.x),mix(hash(q+vec2(0.,1.)),hash(q+1.),f.x),f.y);
 return mix(a,b,f.z)-.5;
}
float brightness(vec3 p){return dot(p,vec3(.25,.58,.17));}
vec3 surfaceNormal(vec3 n,float height){
 vec3 dx=dFdx(P*1000.),dy=dFdy(P*1000.);
 vec3 r=cross(dy,n),s=cross(n,dx);
 float v=dot(dx,r);
 vec3 gradient=sign(v)*(r*dFdx(height)+s*dFdy(height))/max(abs(v),.00001);
 return normalize(n-gradient/max(1.,length(gradient)*4.6));
}
void skinTone(inout vec3 colour,inout vec3 n,inout float spec,inout float rough,inout float wrap,inout float visibility){
 vec3 q=vWrist.xyz;
 float x=q.x,y=q.y,z=q.z;
 float u=clamp(vBand.x,0.,3.),lateral=clamp(vBand.y,-1.,1.);
 float dorsal=smoothstep(-5.,10.,z);
 float outside=smoothstep(-.38,.48,vBand.z);
 float pixel=length(fwidth(bindP*1000.));
 float macroView=1.-smoothstep(.39,1.6,pixel);
 vec3 p=bindP*1000.;
 mat3 R=mat3(.80,.0,-.60,.36,.8,.48,.48,-.60,.64);
 p=R*p;
 float mist=grainCell(p*.064),weather=grainCell(R*p*.218+mist*1.58);
 float specks=grainCell(R*R*p*.63+weather*.79);
 float tooth=grainCell(p*1.77+specks*.41);
 float pores=grainCell(R*p*3.19+tooth*.37);
 // The index maps the hairy and hairless sides independently. Dilate
 // the cuticle edge away from the plate to avoid duplicating the nail.
 float digit=vBand.w;
 float ridge=mix(dorsal,outside,digit);
 float lengthwise=.965-.316*u-.012*smoothstep(1.,2.,u);
 float offset=.084*lateral+.0023*sin(vWrist.w*9.4+11.*u);
 float side=smoothstep(.0,.55,abs(vBand.z));
 float last=1.-smoothstep(2.22,2.48,u);
 // Carry the cornified creases onto the sides of the curved fingers.
 float backY=max(.228,lengthwise);
 vec2 a=vec2(.254+offset,backY);
 vec2 b=vec2(.733-offset,clamp(lengthwise,.061,.96));
 vec2 da=vec2(clamp(.705-y*.00165,.649,.764),clamp(.759-x*.00347,.465,.91));
 vec2 db=vec2(clamp(.291+y*.00166,.239,.344),clamp(.769-x*.00348,.472,.916));
 vec3 palms=mix(texture2D(glove,db).rgb,texture2D(glove,da).rgb,dorsal);
 vec3 base=mix(textureLod(glove,db,3.54).rgb,textureLod(glove,da,3.54).rgb,dorsal);
 vec3 finger=mix(texture2D(corium,b).rgb,texture2D(corium,a).rgb,outside);
 vec3 broad=mix(textureLod(corium,b,4.75).rgb,textureLod(corium,a,4.75).rgb,outside);
 float lamina=(brightness(finger)-brightness(broad))*side*mix(1.,last,outside);
 float fromPalm=(brightness(palms)-brightness(base))*(1.-smoothstep(33.,43.,abs(y)))*smoothstep(-45.,-20.,x)*(1.-smoothstep(78.,88.,x));
 float detail=clamp(mix(fromPalm*1.37,lamina*1.12,digit),-.17,.115)*macroView;
 float drape=.27+.691*abs(vBand.y);
 vec2 around=vec2(.28+.086*clamp(vBand.z+.022*weather,-1.,1.),clamp(lengthwise+.0084*lateral,.236,.905));
 float scale=brightness(texture2D(corium,around).rgb-textureLod(corium,around,4.2).rgb);
 detail+=clamp(scale,-.116,.072)*digit*(1.-.78*side)*macroView*min(1.,drape);
 float joint=bell((u-1.)*5.)+.62*bell((u-2.)*6.);
 float arch=bell((x-89.+.012*y*y)/11.)*bell((abs(y)-19.)/39.);
 float mcp=arch*dorsal*(1.-.64*digit);
 float flush=joint*digit+mcp*.78+digit*smoothstep(2.2,2.99,u)*.51;
 float angle=cos(.046*x)+.55*sin(.106*x+1.1);
 float strand=(bell((y+19.-8.*angle)/2.56)*smoothstep(-11.,19.,x)+
     .68*bell((y-2.9+.23*x+2.4*sin(.148*x))/2.6)+.44*bell((y-15.+.24*x-6.*angle)/2.25));
 strand*=dorsal*(1.-digit)*smoothstep(-36.,12.,x)*(1.-smoothstep(53.,87.,x))*(.77+mist);
 float age=smoothstep(.233,.46,weather*.75+mist*.43+specks*.29);
 // Curved creases on the two dorsal hinge arcs, shallow at grazing angles.
 float folded=(u<1.53?(u-1.)*29.:(u-2.)*20.)+lateral*lateral*.81+.23*weather+.24*sin(4.*lateral+vWrist.w);
 float trough=bell(folded/.43)+.56*bell((folded+1.94+.38*lateral)/.52)+.31*bell((folded-1.65)/.47);
 trough*=digit*(.6+.4*side)*macroView*(1.-smoothstep(.45,1.65,fwidth(folded)));
 float endCrease=(1.-side*.77)*digit*(.66+.34*sin(1.6*lateral))*
      (bell((folded+4.3-.64*vBand.z)/.53)+.53*bell((folded-3.4)/.47))*macroView;
 float old=bell((x-86.+.37*abs(y)-weather)/1.12)*.22+bell((x-87.2+.36*abs(y)-.41*weather)/.55)*.36;
 old*=smoothstep(2.,12.,z)*(.72+.29*cos(.69*y))*macroView;
 float radial=y+24.5-3.2*sin(.061*x)-1.6*sin(.122*x+.21);
 float trace=bell(radial/2.69)*.79+bell((radial-2.6)/2.01)*.21;
 float link=bell((y-1.8+.178*x+1.7*sin(.19*x+1.04))/2.69);
 float branch=(trace*bell((x-48.)/44.)+link*bell((x-12.)/39.))*(1.-digit)*smoothstep(-6.,8.,z);
 float pressure=smoothstep(2.19,2.7,u)*digit*(1.-outside);
 float back=1.-digit;
 float crease=bell((x-1.+y*.116+2.*sin(.112*y))/1.09)+.58*bell((x-4.8+y*.086+2.*sin(.112*y))/.84);
 crease*=back*(1.-dorsal)*macroView;
 float fibre=tooth*macroView+pores*(1.-smoothstep(.11,.55,pixel))*.76;
 float flecks=(.135*fibre+.097*specks+.042*weather)*macroView;
 float plane=.080*mist+.035*weather-.055*crease-.059*trough;
 float wear=age*ridge*(1.-.63*digit);
 colour=vec3(.435,.296,.245);
 colour*=1.+plane+flecks*.97+detail*1.32-.055*endCrease-.11*old;
 colour*=vec3(1.)+vec3(-.048,-.019,.004)*branch*(.84+.32*weather);
 colour*=1.+.032*ridge*joint-.046*trough;
 colour*=mix(vec3(1.),vec3(1.10,1.151,1.139),1.-ridge);
 colour*=vec3(1.)+flush*vec3(.052,-.025,-.022)+mist*vec3(.054,.006,-.019)
        +pressure*vec3(.062,.071,.062)-strand*vec3(.079,.033,.019)-wear*vec3(.098,.113,.114);
 float h=.225*branch-.053*old-.065*endCrease+.058*mist+.091*weather+.046*specks*macroView+.020*fibre+.265*detail-.071*trough-.071*crease+.245*strand;
 n=surfaceNormal(n,h);
 rough=clamp(.541+.072*mist+.094*weather+.114*specks-.032*flush+.06*pressure,.468,.778);
 wrap=.306;spec=.031;
 vec3 tray=(P-trayCentre)*1000.;
 float bed=1.-smoothstep(74.,108.,length(tray.xy));
 float well=bed*bell((tray.z-5.)/22.);
 // The carried basket shades the upper pads. On the reaching hand warm
 // light reflects off the grain, dissipating rapidly along the fingers.
 colour*=mix(vec3(1.),vec3(.93,.893,.826),well);
 visibility*=1.-.24*well;
 // Occlusion from the other pads. Only lobes above the local tangent
 // plane take light away, so the palm never casts a shadow on itself.
 float shelter=0.;
 for(int i=0;i<5;i++){
    vec3 d=1000.*(padShadow[i]-P);
    float len=max(.01,length(d));
    float side=smoothstep(-.48,.63,dot(n,d)/len);
    shelter+=side*bell(max(len-8.8,0.)/10.);
 }
 visibility*=exp(-.63*shelter);
 colour.rgb*=vec3(1.,1.-.051*min(1.,shelter),1.-.073*min(1.,shelter));

}

float skinShadow(vec3 normal){
 vec2 centre=shadow.xy+.5;
 float lit=0.;
 float bias=.0011+.00098*(1.-max(dot(normal,key),0.));
 vec2 stepSize=1./vec2(textureSize(occlusion,0));
 vec2 q=vec2(.5,0.);
 for(int i=0;i<17;i++){
   q=mat2(-.737369,.67549,-.67549,-.737369)*q;
   float r=sqrt(float(i)*.93);
   float depth=texture2D(occlusion,centre+stepSize*r*q).x;
   lit+=smoothstep(-.00126,.00118,depth-(.5-shadow.z)+bias);
 }
 return lit/17.;
}
float shade(vec3 n){
 vec2 center=shadow.xy+.5;
 float a=0.;
 float bias=.00043+.00083*(1.-max(dot(n,key),0.));
 vec2 texel=1./vec2(textureSize(occlusion,0));
 for(int i=-1;i<=1;i++){
  for(int j=-1;j<=1;j++){
   float depth=texture2D(occlusion,center+vec2(float(i),float(j))*texel).x;
   a+=smoothstep(-.00042,.00042,depth-(.5-shadow.z)+bias);
  }
 }
 return a/9.;
}
void main(){
 vec3 n=normalize(N);
 int id=int(kind+.5);
 vec3 c=palette[id];
 float noise=hash(gl_FragCoord.xy);
 float grain=hash(floor(st*611.));

 float rough=.79;
 float spec=.021;
 float wrap=.0,handShade=1.,nap=0.;
 float fleck=hash(floor(bindP.xy*1287.+bindP.z*797.));
 float grain2=hash(floor(bindP.zy*390.+bindP.x*317.));
 if(id==4){
   vec2 uv=st;
   if(vWrist.w>.5&&vWrist.z==0.){
      gl_FragColor=vec4(riverEye(headPoint,vBand,vWrist.x,shade(n)),1.);
      return;
   }
   vec3 photo=faceGrain(headPoint,texture2D(portrait,uv).rgb);
   if(vWrist.w>.5)photo=lidBorder(photo,vWrist,vBand);
   // Bind-space chart of the neck below the pinna. The old portrait
   // stops at the coat, so the last few centimetres need new relief
   // rather than a clamped row of pixels stretched down to the seam.
   vec3 Q=headPoint;
   float X=Q.x,Z=Q.z,Y=abs(Q.y);
   vec2 strip=vec2(.9107*(X+44.83)-.413*(Z+57.36),
                   -.413*(X+44.83)-.9107*(Z+57.36));
   float mask=(1.-smoothstep(-39.,-15.,Z))*(1.-smoothstep(6.,44.,X));
   mask=max(mask,(1.-smoothstep(-36.,-23.,X))*(1.-smoothstep(-18.,5.,Z)));
   float sunspot=grainCell(vec3(X,Y,Z)*.0863);
   float mottling=grainCell(Q*.243+sunspot*1.3);
   float fibre=grainCell(Q*vec3(.87,.78,.82)+mottling*.8);
   float pixel=length(fwidth(Q));
   float grain=1.-smoothstep(.46,1.66,pixel);
   float broken=grainCell(Q*2.042+fibre*.251)*grain;
   float a=strip.x,v=strip.y;
   float neckline=1.28*sin(a*.076-.891)+.882*sin(Q.y*.183-.644);
   float u=330.1+1.793*a+.497*v+.15*(Y-62.);
   u=322.3+39.9*sin((u-316.)/47.26)+1.75*sunspot+.943*mottling;
   float b=803.4+.464*(u-324.)+1.18*(v-1.9)/(1.+.000064*v*v);
   float saddle=825.+.537*(u-253.);
   b=saddle-.5*(saddle-b+sqrt((saddle-b)*(saddle-b)+177.));
   vec2 uvN=vec2(u,b)/1254.;
   vec3 stain=texture2D(portrait,uvN).rgb;
   vec3 low=textureLod(portrait,uvN,3.32).rgb;
   float back=1.-smoothstep(-45.,-19.,a);
   float ventral=1.-smoothstep(21.,53.,Y);
   float longSide=smoothstep(16.,38.,Y)*(1.-smoothstep(26.,54.,X));
   float warmth=dot(stain-low,vec3(.27,.52,.21));
   float scatter=.548-.192*back-.363*ventral;
   vec3 tanSkin=mix(vec3(.463,.326,.228),stain,scatter);
   tanSkin+=.16*clamp(warmth,-.072,.077)*grain*longSide;
   vec2 localUV=vec2((.833*a-.32*v+.664*(64.-Y)),(.78*v+.394*a-.369*Y))*.0098;
   localUV=fract(localUV*.74+.163);
   vec2 sampleUV=.29+.4*(.5-.5*cos(localUV*6.283185));
   float relief=brightness(texture2D(corium,sampleUV).rgb-textureLod(corium,sampleUV,3.73).rgb);
   relief=clamp(relief,-.083,.087);
   tanSkin*=1.+.77*relief*grain;
   float ageFold=v+neckline+.077*a+1.012*sunspot+.512*mottling+.235*fibre;
   float crease=bell((ageFold-19.)*.862)+.742*bell((ageFold-30.5)*1.04)+.611*bell((ageFold-37.8)*1.36);
   float shelf=bell((ageFold-20.41)*1.12)+.77*bell((ageFold-31.76)*.94)+.419*bell((ageFold-39.)*1.62);
   float pull=smoothstep(-41.,-7.,a);
   float tone=.055*sunspot+.062*mottling+.073*fibre+.102*broken-.056*crease*pull+.031*shelf*pull;
   float tension=mix(.68,1.,clamp(abs(dot(n,eye)),0.,1.));
   float vertical=a-7.-.257*v-3.*sunspot-.784*mottling-.278*fibre;
   float smoothFold=.038*bell((vertical+7.)/4.)-.078*bell((vertical+3.6)/3.18);
   float lineage=sin(1.37*vertical+sin(.237*v+.32*vertical)+.87*mottling);
   float dec=bell((a-4.)/25.)*smoothstep(-32.,-14.,v)*longSide;
   float weather=sin(ageFold*1.337+.31*a+1.6*sunspot+.69*mottling);
   float weaveMask=bell((v-14.)/26.)*longSide;
   float transverse=weather*weather*weather;
   float roughFold=dec*(smoothFold+.026*lineage)+.016*weaveMask*transverse;
   tanSkin*=1.+tone*tension+roughFold+.091*grain*broken-.071*ventral;
   float hairline=-Z-30.+.218*(X+45.)+.021*max(0.,X+51.)*max(0.,X+51.)+1.12*neckline+2.8*sunspot+1.9*fibre+2.1*broken;
   float wisps=(1.-smoothstep(-7.,16.,hairline))*(1.-smoothstep(-56.,-29.,X));
   vec2 strand=vec2(198.+.519*(X+92.)+.205*Y,592.+2.47*(-Z-27.)+.53*X);
   strand.x=min(strand.x,222.+.067*(561.-strand.y));
   vec3 grey=texture2D(portrait,strand/1254.).rgb;
   float streak=sin(3.63*Z+1.65*X+.020*X*X+mottling);
   grey+=.057*max(0.,streak)*grain*(1.+.7*fibre);
   float mastoid=smoothstep(29.,48.,Y)*(1.-smoothstep(-45.,-17.,Z));
   float bandN=X+.547*(Z+47.)+15.1+1.32*sunspot;
   tanSkin*=1.+mastoid*(.083*bell(bandN/13.91)-.117*bell((bandN-12.)/9.16));
   float silver=pow(max(0.,cos(Z*2.76-.624*X+.015*X*X+.24*Y+1.945*mottling)),6.);
   grey+=.172*silver*grain*smoothstep(.14,.68,wisps);
   vec3 field=mix(tanSkin,grey*.935,wisps);
   photo=mix(photo,field,mask);
   n=surfaceNormal(n,mask*(.048*mottling+.04*fibre+.05*broken+.068*pull*(shelf-.81*crease)+.144*relief+.753*roughFold)*(1.-wisps));
   vec2 hollow=(vec2(abs(headPoint.y),headPoint.z)-vec2(23.84,-43.6))/vec2(6.5,11.7);
   photo*=1.-.116*emotion.x*exp(-dot(hollow,hollow))*smoothstep(24.,66.,headPoint.x);
   c=mix(vec3(dot(photo,vec3(.30,.58,.12))),photo,.80)*vec3(.88,.96,1.02);
   rough=.79;wrap=.32;spec=.009;
 }else if(id==0||id==1||id==2||id==12){
   // A low, indigo-dyed base, broken weft and rubbed high points.
   // Integrate the small crossings at a distance to avoid marching pixels.
   vec3 cloth=texture2D(linen,st).rgb;
   vec3 broad=textureLod(linen,st,4.03).rgb;
   vec2 p=st*(id==0?vec2(131.,156.):vec2(161.,172.));
   vec2 foot=fwidth(p);
   vec2 filterYarn=1.-smoothstep(vec2(.211),vec2(.795),foot);
   float narrow=min(filterYarn.x,filterYarn.y);
   float cloud=grainCell(vec3(st*vec2(4.,6.),2.3));
   float slub=grainCell(vec3(st*vec2(63.,3.),.85));
   float crossSlub=grainCell(vec3(st*vec2(2.,77.),.24));
   vec2 yarn=p+.224*vec2(crossSlub,slub)+.16*vec2(sin(56.*st.y),sin(62.831853*st.x));
   float pass=.5+.46*cos(3.141593*yarn.x)*cos(3.141593*yarn.y);
   vec2 w=cos(yarn*6.283185)*filterYarn;
   float weave=mix(w.x,w.y,pass);
   float level=dot(broad,vec3(.25,.55,.2));
   float yarnNoise=dot(cloth-broad,vec3(.25,.55,.2));
   float salt=clamp(yarnNoise,-.102,.139);
   float high=.069*weave+.108*cloud+.096*slub+.083*crossSlub;
   vec3 dye=mix(broad,vec3(.172,.221,.266),.431)+vec3(.65,.77,.81)*salt*.49;
   c=id==0?dye:c*(.683+1.49*level+.794*salt);
   c*=1.+high+.054*(grain-.5)*narrow;
   float relief=.036*weave+.103*salt+.031*(slub+crossSlub);
   vec3 d1=dFdx(P),d2=dFdy(P),axes=cross(d2,n),shaft=cross(n,d1);
   float area=dot(d1,axes);
   vec3 gradient=sign(area)*(axes*dFdx(relief)+shaft*dFdy(relief))/max(1.e-11,abs(area));
   n=normalize(n-.00074*gradient/max(1.,length(gradient)*.007));
   nap=(id==0?.071:.049)*(.82+.48*cloud+.27*slub);
   rough=.857+.051*slub+.026*weave;spec=.009;wrap=.125;
 }else if(id==7||id==8||id==9){
   float threads=id==7?39.:6.;
   float fibre=sin(st.x*threads*6.283185+1.8*sin(st.y*24.)+.82*grain);
   float patina=.94+.08*fibre+.15*(fleck-.5)+.09*(grain2-.5);
   c*=patina;
   if(id==7)c=mix(c,vec3(dot(c,vec3(.32,.55,.13))),.26)*vec3(.92,.97,1.);
   rough=.52+.16*grain;spec=.029;
 }else if(id==3&&st.x>5.){
   skinTone(c,n,spec,rough,wrap,handShade);
 }else if(id==3){
   float pores=.55*fleck+.45*grain2;
   c*=(.986+.019*sin(st.x*47.+sin(st.y*56.)))*(.945+.11*pores);
   float spot=hash(floor((bindP.xy+bindP.z*.8)*207.));
   c*=1.-.083*smoothstep(.91,.99,spot);
   n=normalize(n+.045*(vec3(grain2,grain,fleck)-.5));
   rough=.62+.11*pores;wrap=.26;spec=.022;
 }else if(id==14){
   float v=.5-.5*cos(st.y*3.141593);
   float u=cos(st.x*6.283185)*pow(max(0.,sin(st.y*3.141593)),.55);
   float wall=smoothstep(.69,.96,abs(u));
   float edge=smoothstep(.897,.973,v+.044*u*u);
   float root=1.-smoothstep(.00,.14,v-.084*u*u);
   vec2 uv=vec2(.267+.085*u,.194-v*.153);
   vec3 plate=texture2D(corium,uv).rgb-textureLod(corium,uv,4.).rgb;
   c=mix(vec3(.466,.322,.275),vec3(.514,.381,.338),edge);
   c*=1.-.132*root-.085*wall+.83*clamp(brightness(plate),-.086,.08);
   c+=vec3(.013,.017,.018)*bell((v+.2*u*u-.16)*9.);
   rough=.434+.063*wall+.07*root;spec=.029;wrap=.27;
 }else c*=.84+.24*noise;
 float s=shade(n);
 if(id==4)s=.21+.72*s;
 if((id==3&&st.x>5.)||id==14)s=(.13+.87*skinShadow(normalize(N)))*handShade;
 float contact=ao*handShade*(.43+.57*smoothstep(0.,.135,P.z));
 vec3 col=brdf(c,n,rough,spec,s,contact,wrap);
 if(nap>0.){
   float fresnel=pow(1.-abs(clamp(dot(n,eye),-1.,1.)),2.05);
   col+=vec3(.79,.87,.99)*nap*contact*(.06+.83*fresnel)*(.53+.67*s+.24*n.z);
 }
 if((id==3&&st.x>5.)||id==14){
   float fresnel=pow(1.-clamp(dot(n,eye),0.,1.),3.);
   float glow=smoothstep(.69,.99,dot(n,normalize(vec3(.44,-.43,.78)+eye)));
   float haze=smoothstep(.28,1.,n.z)*smoothstep(.11,.96,dot(n,eye));
   col+=contact*(vec3(.23,.38,.52)*(.053*haze+.056*glow)+vec3(.073,.029,.015)*fresnel*s);
 }
 gl_FragColor=vec4(col+(.013*noise-.0065),1.);
}`;async function la(e,a,n,t){let[r,i,f,o,g,T,u,d,p]=await Promise.all([fetch("./actor/fisher.bin").then(A=>A.arrayBuffer()),fetch("./actor/take.json").then(A=>A.json()),e("./actor/portrait-side.webp"),e("./actor/hemp.webp"),fetch("./actor/hand-atlas.bin").then(A=>A.arrayBuffer()),e("./six/art/corium.webp"),e("./six/art/hand-register.webp"),fetch("./actor/drape.bin").then(A=>A.arrayBuffer()),e("./actor/face.webp")]);o.wrapS=o.wrapT=v.RepeatWrapping,o.anisotropy=4,o.needsUpdate=!0;let c=Yt(r,i.names.length),s=new v.BufferGeometry,M=new DataView(g),C=c.ao.length,b=M.getUint32(8,!0);if(M.getUint32(0)!==1179863089||C!==M.getUint32(4,!0)||g.byteLength!==12+20*b)throw Error("Malformed FSH1 chart");let x=new Uint16Array(4*C),h=new Uint16Array(4*C),V=new Uint16Array(g,12);for(let A=0;A<10*b;A+=10){let R=V[A]+65536*V[A+1];if(R>=C||c.info[R*4]!==3)throw Error("Chart outside hand");for(let _=0;_<4;_++)x[4*R+_]=V[A+_+2],h[4*R+_]=V[A+_+6]}s.setAttribute("armChart",new v.Float16BufferAttribute(x,4)),s.setAttribute("digitChart",new v.Float16BufferAttribute(h,4)),s.setAttribute("position",new v.BufferAttribute(c.position,3)),s.setAttribute("normal",new v.BufferAttribute(c.normal,3,!0)),s.setAttribute("uv",new v.Float16BufferAttribute(c.uv,2)),s.setAttribute("info",new v.BufferAttribute(c.info,4)),s.setAttribute("cavity",new v.BufferAttribute(c.ao,1,!0)),s.setIndex(new v.BufferAttribute(c.index,1));let w=i.names.map(()=>new v.Matrix4),z=na(d,s,w,i),k=i.names.map((A,R)=>/^(?:(?:arm|fore|hand)\.R|(?:digit|mid|tip)[0-3]|thenar|thumb(?:\.tip)?)$/.test(A)?R:-1).filter(A=>A>=0),U=i.names.indexOf("head"),j=0,I=new v.Vector3,L=new v.Matrix4,N=new v.Matrix4;function D(A,R,_,ne,re=!1){let se=re?"head":"shoulder";I.set(...A[se]).lerp(new v.Vector3(...R[se]),_);let le=v.MathUtils.smoothstep(ne,re?1.04:1.36,re?1.53:1.91)*(1-v.MathUtils.smoothstep(ne,2.19,3.33));return L.makeRotationZ(le*j*(re?.67:1)),L.premultiply(N.makeTranslation(I.x,I.y,I.z)).multiply(N.makeTranslation(-I.x,-I.y,-I.z))}let P=new v.WebGLRenderTarget(1536,1536,{depthTexture:new v.DepthTexture(1536,1536),depthBuffer:!0}),W=sa.clone(),y=Zt(i,Ee,We),S={...a,viewer:{value:new v.Vector3},eye:{value:new v.Vector3},basis:{value:W},anchor:{value:rt},skin:{value:w},corium:{value:T},glove:{value:u},trayCentre:{value:new v.Vector3},padShadow:{value:Array.from({length:5},()=>new v.Vector3)},portrait:{value:f},frontal:{value:p},linen:{value:o},occlusion:{value:P.depthTexture},shadowPass:{value:0},key:{value:new v.Vector3},sun:{value:new v.Matrix3},palette:{value:i.colors.map(A=>new v.Vector3(...A))},...y.uniforms,rest:{value:0}},Y=new v.Mesh(s,new v.ShaderMaterial({uniforms:S,vertexShader:ia(w.length,z),fragmentShader:wa,side:v.DoubleSide}));Y.renderOrder=2,Y.frustumCulled=!1,n.add(Y);let X=ra(n,S),F=new v.Scene,l=new v.Mesh(s,new v.ShaderMaterial({uniforms:{...S,shadowPass:{value:1}},vertexShader:ia(w.length,z),fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:v.DoubleSide}));l.frustumCulled=!1,F.add(l),oa(c,S,U);let{socket:m,lashes:B}=Jt(c,U,S),q=new v.Mesh(m,Y.material),H=new v.Mesh(m,l.material),te=new v.Mesh(B,new v.ShaderMaterial({uniforms:S,vertexShader:Y.material.vertexShader,fragmentShader:aa,side:v.DoubleSide,transparent:!0,depthWrite:!1,forceSinglePass:!0}));q.frustumCulled=H.frustumCulled=te.frustumCulled=!1,q.renderOrder=2,te.renderOrder=3,n.add(q,te),F.add(H);let pe=new v.Matrix3,be=S.headBasis.value.clone().transpose();function ce(A){let R=v.MathUtils.clamp(A*i.fps,0,i.frames.length-1);return[i.frames[Math.floor(R)],i.frames[Math.ceil(R)],R%1]}let xe=new v.Vector3(.325,0,.44),ie=xe.clone().applyMatrix4(sa),Z=new v.Vector3,ee=new v.Vector3,ae=new v.Matrix4,de=new v.Vector3,oe=new v.Vector3;function Me(A,R,_,ne,re,se){A.premultiply(D(R,_,ne,re,!0)),y.play(A,R,_,ne,re,se,j)}let Ae=(A,R=W)=>(Z.copy(A).applyMatrix4(R),[rt.x+Z.x*rt.z,rt.y-Z.y*rt.z]);function Je(A){let[R,_,ne]=ce(A);return new v.Vector3(...R.grip).lerp(new v.Vector3(..._.grip),ne).applyMatrix4(D(R,_,ne,A))}return{frame(A,R,_){let ne=.436627+A,re=.261799+R,se=Math.cos(ne),le=Math.sin(ne),K=Math.cos(re),ue=Math.sin(re);W.set(se,le,0,0,-le*ue,se*ue,K,0,le*K,-se*K,ue,0,0,0,0,1),W.setPosition(Z.copy(xe).applyMatrix4(W).negate().add(ie)),S.eye.value.set(le*K,-se*K,ue);let[ke,Re,Ne]=ce(_),Ue=new v.Vector3(...ke.tray).lerp(new v.Vector3(...Re.tray),Ne);return{grip:Ae(Je(_)),tray:Ae(Ue),footL:Ae(new v.Vector3(.22,.296,0)),footR:Ae(new v.Vector3(.22,-.296,0))}},portrait(A,R,_,ne,re){let[se,le,K]=ce(_);for(let Le=0;Le<16;Le++)ae.elements[Le]=se.skin[U][Le]*(1-K)+le.skin[U][Le]*K;Me(ae,se,le,K,_,ne);let ue=S.headBasis.value;de.set(Math.cos(A)*Math.cos(R),Math.sin(A)*Math.cos(R),Math.sin(R)).applyMatrix3(ue).transformDirection(ae);let ke=Math.atan2(de.x,-de.y),Re=Math.asin(v.MathUtils.clamp(de.z,-1,1)),Ne=this.frame(ke-.436627,Re-.261799,_);oe.set(.031,0,-.011).applyMatrix3(ue).add(S.headOrigin.value).applyMatrix4(ae);let[Ue,lt]=Ae(oe);return re.x=Ue-.5*re.w,re.y=lt-.5*re.h,Ne},aim(A,R){j=v.MathUtils.clamp((A-1060)/1275-(R-710)/2850,-.36,.23)},socket:Je,shadow(A,R,_,ne,re,se){let le=a.viewBox.value.z<1350;s.setDrawRange(0,le?c.index.length:c.wide);let[K,ue,ke]=ce(R);w.forEach((et,tt)=>{for(let at=0;at<16;at++)et.elements[at]=K.skin[tt][at]*(1-ke)+ue.skin[tt][at]*ke});let Re=D(K,ue,ke,R);for(let et of k)w[et].premultiply(Re);z.play(R);let Ne=new v.Vector3(...K.tray).lerp(new v.Vector3(...ue.tray),ke);S.trayCentre.value.copy(Ne),S.padShadow.value.forEach((et,tt)=>et.fromArray(K.pads,tt*3).lerp(ee.fromArray(ue.pads,tt*3),ke).applyMatrix4(Re)),X.update(Ne,Je(R),R,_,se,le,K,ue,ke,Re),S.rest.value=re*.005*Math.sin(_*1.53),Me(w[U],K,ue,ke,R,_),pe.setFromMatrix4(w[U]).invert(),S.viewer.value.copy(S.eye.value).applyMatrix3(pe).applyMatrix3(be).normalize();let Ue=S.key.value.set(.44+ne*.44,-.82+.94*ne,.42+.37*ne).normalize(),lt=new v.Vector3().crossVectors(new v.Vector3(0,0,1),Ue).normalize(),Le=new v.Vector3().crossVectors(Ue,lt);S.sun.value.set(...lt.toArray(),...Le.toArray(),...Ue.toArray()),A.setRenderTarget(P),A.render(F,t),s.setDrawRange(0,c.index.length)}}}import*as E from"../../vendor/three.module.js";var ba=`
attribute vec3 detail;
uniform vec4 viewBox,pose;
uniform float beat,level,flex,tilt,rise,gape;
varying vec3 n,objectP,tag;
void main(){
 vec3 p=position;
 n=normal; objectP=p; tag=detail;
 if(detail.x>5.5 || (detail.x<.5 && p.x>.499)){
  float aperture=.27+gape*.99;
  p.z=(p.z+.018)*aperture-.018;
  n.z/=aperture;
  p.x+=.002*gape;
 }
 // The travelling wave starts at the shoulder. The caudal peduncle
 // changes yaw before the fan, the chest stays aligned with the target.
 float u=clamp(.42-p.x,0.,1.);
 float q=beat-5.6*u;
 float bend=(sin(q)*.17+flex*.21)*u*u;
 float slope=-(.34*sin(q)+flex*.42)*u+.952*cos(q)*u*u;
 n.x-=slope*n.y;
 p.y+=bend;
 p.x+=abs(bend)*u*.19;
 float roll=.13*sin(beat-.7)+tilt;
 if(detail.x==1. && position.x>-.23 && position.z<0.) {
   p.z+=.034*sin(beat+1.)*detail.z; p.y*=1.+.1*cos(beat+1.)*detail.z;
 }
 mat2 bank=mat2(cos(roll),sin(roll),-sin(roll),cos(roll));
 p.yz=bank*p.yz;n.yz=bank*n.yz;
 float pitch=rise*.204;
 mat2 nod=mat2(cos(pitch),sin(pitch),-sin(pitch),cos(pitch));
 p.xz=nod*p.xz;n.xz=nod*n.xz;
 mat2 heading=mat2(cos(pose.z),sin(pose.z),-sin(pose.z),cos(pose.z));
 n.xy=heading*n.xy;
 p.xy=heading*p.xy;
 vec2 world=pose.xy+pose.w*vec2(p.x,.64*p.y-.52*p.z);
 vec2 uv=(world-viewBox.xy)/viewBox.zw;
 gl_Position=vec4(2.*uv.x-1.,1.-2.*uv.y,.5-level*.85-(.78*p.z+.5*p.y)*.25,1.);
}
`,Ma=`
uniform float level,breed,day,clockT;
varying vec3 n,objectP,tag;
void main(){
 vec3 N=normalize(n);
 vec3 P=objectP;
 float orange=sin(31.*P.x+3.*sin(31.*P.y+breed)+breed*4.)*.31+cos(P.x*13.+breed*11.)*.48+sin(P.y*37.-P.x*17.)*.42;
 vec3 fire=vec3(.97,.312,.068);
 vec3 ivory=vec3(1.,.91,.75);
 vec3 c=mix(ivory,fire,smoothstep(-.18,.02,orange));
 if(breed==1. || breed==5.) c=mix(vec3(.83,.22,.05),vec3(1.,.71,.24),.5+.5*orange);
 if(breed==2. || breed==6.) c=mix(vec3(.14,.2,.19),vec3(.78,.73,.56),smoothstep(-.8,.95,orange));
 if(breed==3.)c=mix(fire,vec3(.13,.12,.07),smoothstep(.33,.5,orange));
 float shine=0.;
 if(tag.x<.5){
   vec2 st=vec2(P.x*35.,atan(P.y,P.z)*4.);
   st.x+=mod(floor(st.y),2.)*.5;
   vec2 f=fract(st)-.5;
   float arc=f.x+.72*f.y*f.y;
   c*=.81+.19*smoothstep(.02,.15,abs(arc-.23))*smoothstep(.03,.18,abs(f.y-.49));
   shine=.11*exp(-pow(abs(arc-.36)*10.,2.));
   float head=smoothstep(.25,.34,P.x);
   shine*=1.-head;
   c*=1.+.14*head;
   c*=.87+.14*smoothstep(-.15,.13,P.z);
   c*=1.-.24*exp(-abs(P.x+.31*P.y*P.y-.315)*235.);
 }else if(tag.x<1.5){
   vec3 fin=(breed==2.||breed==6.)?vec3(.46,.48,.38):mix(c,ivory,.32);
   float rays=pow(.5+.5*cos(tag.y*106.),3.);
   c=fin*(.82+.26*rays)*(1.-.26*tag.z);
 }else if(tag.x<2.5)c=vec3(.85,.61,.2);
 else if(tag.x<3.5)c=vec3(.015,.014,.012);
 else if(tag.x<4.5)c=vec3(1.);
 else if(tag.x<6.5)c=vec3(.73,.39,.24);
 else c=vec3(.112,.034,.026);
 vec3 light=normalize(vec3(mix(-.8,.5,day),-.38,1.));
 float h=max(0.,dot(N,light));
 float spec=pow(max(0.,dot(N,normalize(light+vec3(0.,.46,.87)))),20.);
 float caustic=pow(max(0.,sin(gl_FragCoord.y*.093+sin(gl_FragCoord.x*.056+clockT*1.8)+clockT)),8.);
 c=c*(.56+.45*h+caustic*.18)+vec3(1.,.94,.77)*(spec*.4+shine*h);
 c=mix(vec3(.037,.215,.20),c,.37+.63*level);
 float cover=.60+.40*smoothstep(-.15,.065,P.z);
 if(tag.x>.5&&tag.x<1.5)cover*=1.-.53*tag.z;
 gl_FragColor=vec4(c,(.21+.78*level)*cover);
}
`,ka=`
uniform sampler2D dawn,dusk,shoal;
uniform vec4 feet;
uniform float blur;
uniform vec4 viewBox,waves[10],wake[7];

uniform float clockT,day;
varying vec2 v;
const vec2 size=vec2(1672.,941.);
float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
vec3 plate(vec2 p){
 vec2 uv=p/size;
 // The continuation below the near bank lets a phone look further downriver.
 vec2 deep=vec2(.425+uv.x*.54,.717+abs(mod((uv.y-.89)*.78+.271,.542)-.271));
 float m=smoothstep(.90,1.,uv.y);
 vec2 st=vec2(uv.x,min(abs(uv.y),.999));
 vec3 c=mix(textureLod(dusk,st,blur).rgb,textureLod(dawn,st,blur).rgb,day);
 if(m>0.)c=mix(c,mix(texture2D(dusk,deep).rgb,texture2D(dawn,deep).rgb,day),m);
 return c;
}
float glow(vec2 d){return exp(-dot(d,d));}
void main(){
 vec2 p=viewBox.xy+v*viewBox.zw;
 float t=clockT;
 // Shore and boat occlude the reflected light and the carp.
 float shore=664.-.27*(p.y-500.)-.46*max(0.,p.y-710.)-.9*max(0.,p.y-890.);
 float mask=smoothstep(shore,shore+19.,p.x)*smoothstep(234.,277.,p.y);
 mask*=max(smoothstep(1040.,1065.,p.x),smoothstep(352.,384.,p.y));

 vec2 wave=vec2(0.);
 float rim=0.,veil=0.,shade=0.;
 if(mask>0.){
  float a=noise(p*vec2(.027,.186)+vec2(-.9*t,-.59*t));
  float b=noise(p*vec2(.008,.066)+vec2(.46*t,-.82*t));
  float c=noise(p*vec2(.053,.33)+vec2(.43*t,.57*t));
  wave=vec2(b-.5+.3*(a-.5),a+b+c*.39-1.195)*vec2(5.8,4.3);
  veil=smoothstep(.38,.81,.46*a+.32*b+.22*c);
  float level=smoothstep(250.,720.,p.y);
  wave*=.42+.68*level;
  // A small bow wave splits at the shoulders, then travels out on both sides.
  for(int i=0;i<7;i++){
   vec4 fish=wake[i];
   vec2 d=(p-fish.xy)*vec2(1.,1.5625);
   if(dot(d,d)>48000.||dot(fish.zw,fish.zw)<.002)continue;
   float energy=length(fish.zw);
   vec2 axis=fish.zw/energy;
   float back=-dot(d,axis);
   vec2 outward=vec2(-axis.y,axis.x);
   float side=dot(d,outward);
   vec2 under=vec2((back-62.)*.016,(side+axis.x*14.)*.045);
   shade+=exp(-dot(under,under))*.28*energy;
   float edge=abs(side)-sqrt(max(0.,back)*13.)-.14*back;
   float envelope=energy*smoothstep(-4.,12.,back)*(1.-smoothstep(35.,204.,back))
                  *exp(-abs(edge)*.103);
   float crest=cos(.40*edge+1.7*a-.85)*envelope;
   wave+=outward*sign(side)*crest*3.4;
   rim+=crest*(.28+.23*b);
  }
  for(int i=0;i<10;i++){
   vec4 r=waves[i];
   if(r.z<0.||r.z>2.7)continue;
   vec2 diff=(p-r.xy)*vec2(1.,1.92);
   float d=length(diff);
   float rad=158.*r.z/(1.+.26*r.z);
   float edge=d-rad+1.4*(a-.5);
   float env=exp(-abs(edge)*.066)*(1.-smoothstep(.01,2.7,r.z))*smoothstep(0.,5.,d)*r.w;
   float s=cos(edge*.355)*env;
   float lip=d-8.-42.*r.z+1.9*(c-.5);
   float wavelet=exp(-abs(lip)*.333)*(1.-smoothstep(.05,.68,r.z));
   rim+=wavelet*(.47+.36*a)*r.w*2.;
   wave+=diff/max(1.,d)*wavelet*.68;
   wave+=diff/max(1.,d)*s*4.5;
   rim+=s*(.19+.27*diff.y/max(1.,d));
  }
 }
 vec3 bg=plate(p+wave*mask);
 if(mask>0.){
   vec2 f=v+(wave*vec2(.28,.38))/viewBox.zw;
   vec4 fish=texture2D(shoal,vec2(f.x,1.-f.y));
   float lit=smoothstep(.34,.97,max(bg.x,bg.y));
   float strength=(.87-.21*lit-.21*veil)*mask;
   bg*=1.-min(.39,shade)*mask;
   vec3 diffuse=fish.rgb*mix(vec3(1.11,.99,.93),vec3(1.,1.,.92),day);
   bg=mix(bg,diffuse,fish.a*strength);
   bg+=max(0.,rim)*vec3(.48,.54,.49)*mask-min(.35,max(0.,-rim))*.45*mask;
   bg+=vec3(.15,.16,.13)*smoothstep(2.2,4.,wave.y)*mask;
   bg+=mix(vec3(.27,.57,.68),vec3(.99,.92,.68),day)*fish.a*.14*veil*mask;
 }
 float pulse=.72+.18*sin(4.6*t)+.1*cos(11.*t);
 bg+=vec3(1.,.47,.1)*glow((p-vec2(155.,145.))/vec2(124.,173.))*pulse*.21*(1.-day);
 float shafts=sin(p.x*.037+p.y*.054+sin(t*.54))*.5+.5;
 bg+=day*glow((p-vec2(1320.,113.))/vec2(401.,341.))*vec3(.105,.076,.027)*shafts;
 // Foot contacts and ambient occlusion below the squatting figure.
 float shadow=.70*glow((p-feet.xy)/vec2(95.,16.))+.64*glow((p-feet.zw)/vec2(84.,15.));
 shadow+=.46*glow((p-(feet.xy+feet.zw)*.5-vec2(64.,0.))/vec2(175.,70.));
 vec2 lens=v-.5;
 bg*=1.-min(shadow,.86);
 bg*=1.045-.35*dot(lens,lens);
 bg+=.015*(hash(gl_FragCoord.xy)-.5);
 gl_FragColor=vec4(bg,1.);
}
`;async function ca(e,a){let n=new E.WebGLRenderer({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),t=async z=>{let k=await new E.TextureLoader().loadAsync(z);return k.flipY=!1,k.needsUpdate=!0,k},[r,i,f]=await Promise.all([t("./actor/quay-dusk.webp"),t("./actor/quay-dawn.webp"),fetch("carp.bin").then(z=>z.arrayBuffer())]),[o,g]=new Uint32Array(f,0,2),T=new E.InterleavedBuffer(new Float32Array(f,8,o),9),u=new E.BufferGeometry;["position","normal","detail"].forEach((z,k)=>u.setAttribute(z,new E.InterleavedBufferAttribute(T,3,3*k))),u.setIndex(new E.BufferAttribute(new Uint16Array(f,8+o*4,g),1));let d=new E.Camera,p=new E.Scene,c=new E.Scene,s=new E.WebGLRenderTarget(1,1,{depthBuffer:!0,samples:2}),M={viewBox:{value:new E.Vector4},day:{value:0},clockT:{value:0}},C=a.map((z,k)=>{let U={...M,pose:{value:new E.Vector4},level:{value:0},rise:{value:0},gape:{value:0},beat:{value:0},flex:{value:0},tilt:{value:0},breed:{value:k}},j=new E.Mesh(u,new E.ShaderMaterial({uniforms:U,vertexShader:ba,fragmentShader:Ma,side:E.DoubleSide}));return j.frustumCulled=!1,p.add(j),U}),b=a.map(()=>new E.Vector4),x=Array.from({length:10},()=>new E.Vector4(0,0,-1,0)),h={...M,feet:{value:new E.Vector4},blur:{value:0},shoal:{value:s.texture},waves:{value:x},wake:{value:b},dawn:{value:i},dusk:{value:r}},V=new E.Mesh(new E.PlaneGeometry(2,2),new E.ShaderMaterial({uniforms:h,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ka}));V.frustumCulled=!1,c.add(V);let w=await la(t,M,c,d);return n.setClearColor(0,0),{resize(z,k){n.setSize(z,k,!1),s.setSize(z,k)},frame:w.frame,portrait:w.portrait,socket:w.socket,aim:w.aim,paint(z,k,U,j,I,L,N,D){h.feet.value.set(...D.footR,...D.footL),h.blur.value=2.05*(1-E.MathUtils.smoothstep(U.w,260,970)),M.clockT.value=z,M.day.value=k,M.viewBox.value.set(U.x,U.y,U.w,U.h),x.forEach((P,W)=>{let y=j[W];y?P.set(y.x,y.y,z-y.start,y.power):P.z=-1}),C.forEach((P,W)=>{let y=a[W];P.pose.value.set(y.x,y.y,y.heading,y.size*(.86+.14*y.depth));let S=y.depth*y.depth*Math.min(1,.12+y.speed/236+.38*y.rise),Y=Math.cos(y.heading),X=Math.sin(y.heading);b[W].set(y.x+P.pose.value.w*.45*Y,y.y+P.pose.value.w*.288*X,Y*S,X*S),P.rise.value=y.rise,P.gape.value=y.gape,P.level.value=y.depth,P.beat.value=y.phase,P.flex.value=y.turn,P.tilt.value=.28*y.turn}),n.setRenderTarget(s),n.render(p,d),w.shadow(n,I,z,k,L,N),n.setRenderTarget(null),n.render(c,d)}}}var Q=e=>document.getElementById(e),vt=matchMedia("(prefers-reduced-motion: reduce)").matches,fa=document.querySelector(".talk p"),qe=Q("spray"),Ta=qe.getContext("2d"),{sin:Se,cos:$e,PI:Te,exp:da,atan2:Sa,hypot:so}=Math,we=Math.random,Pe=(e,a=0,n=1)=>Math.max(a,Math.min(n,e)),St=(e,a,n)=>e+(a-e)*n,he={x:0,y:0,w:1672,h:941},Bt=[[-.2,0,175],[.19,.09,146],[-.29,.12,131],[.27,-.05,138],[.02,.155,141],[-.035,-.104,114],[.395,.12,125]].map(([e,a,n],t)=>({dx:e,dy:a,size:n,heading:t%2?3:0,depth:.52,phase:t*2,turn:0,speed:40,rise:0,gape:0,lastBite:-10})),Ie,O,Fe=0,it=0,J=0,Ct=0,Pt=0,$=null,Vt=0,De=null,Be,Ge=null,ht=[],Xe=[],pt=[],ut=[],ge=null,st=!1;function ha(){let e=innerWidth,a=innerHeight,n=e/a,t=Pe(n*941,848,1672),r=Math.max(810,t/n);O={x:Pe(Math.min(826,603+.31*(t-848))-t*.5,0,1672-t),y:n<1?-Math.max(0,63*t/e-34):Math.max(0,(941-r)*.22),w:t,h:r},Object.assign(he,O);let f=Math.min(devicePixelRatio,Math.sqrt(241e4/(e*a)),2);qe.width=Math.round(e*f),qe.height=Math.round(a*f),Ie.resize(qe.width,qe.height),!Ct&&Bt.forEach((o,g)=>{o.x=Qe()+o.dx*Math.min(990,O.w*.45),o.y=He()+o.dy*(O.h<900?445:730),o.heading=Sa((He()-o.y)/.64,Qe()-o.x)+.19*$e(g)})}function Qe(){return Math.min(1097,O.x+O.w*.813)}function He(){return O.h>1050?O.h*.596+O.y*.6:Math.min(O.h*.776+O.y,775)}function Pa(){if(ge)return;ge=new AudioContext;let e=ge.createBuffer(1,ge.sampleRate*5,ge.sampleRate),a=e.getChannelData(0),n=0;for(let i=0;i<a.length;i++)n=(n+.118*(we()-.5))*.973,a[i]=n*(.58+.23*Se(4*Te*i/a.length)+.14*Se(10*Te*i/a.length));let t=ge.createBufferSource(),r=ge.createGain();t.buffer=e,t.loop=!0,r.gain.value=.14,t.connect(r).connect(ge.destination),t.start()}function pa(e){if(!st)return;let a=ge.currentTime;for(let n=0;n<3;n++){let t=ge.createOscillator(),r=ge.createGain(),i=340+we()*715,f=a+n*.044;t.frequency.setValueAtTime(i,f),t.frequency.exponentialRampToValueAtTime(i*1.57,f+.065),r.gain.setValueAtTime(1e-4,f),r.gain.linearRampToValueAtTime(.029*e,f+.006),r.gain.exponentialRampToValueAtTime(1e-4,f+.13),t.connect(r).connect(ge.destination),t.start(f),t.stop(f+.15)}}function qt(e,a,n){if(ht.unshift({x:e,y:a,power:n,start:J}),ht.length=Math.min(10,ht.length),n>.35){if(pa(n),n<.5)for(let t=0;t<4;t++){let r=t*2.4+we(),i=5+9*we();ut.push({x:e+$e(r)*i,y:a+Se(r)*i*.56,start:J,life:.38+we()*.55,r:1.2+we()*2.45})}for(let t=0;t<(n>.5?9:4);t++)pt.push({x:e,y:a,start:J,vx:(we()-.5)*160,vy:-(35+we()*145)*n,r:we()*1.7+.5})}}function Ke(e){fa.textContent=e,vt||fa.animate([{opacity:.15,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],{duration:320})}function At(){return{x:Qe()+Math.min(46,O.w*.025),y:He()}}function Ft([e,a]){let n=Math.max(a>963?O.x+68:710,O.x+100);return e=Pe(e,n,Math.max(O.x+O.w-44,Math.min(1615,he.x+he.w))),[e,Pe(a,e>1060?428:Math.max(465,575-(e-710)*.25),O.y+O.h*(innerWidth<700?.82:.98))]}function Aa(e){Ge=e?.map(Ft)??null,Ge&&Ge.length%6===1&&qt(...Ge.at(-1),.16)}function mt(e,a,n=[[e,a]]){let t=bt(n.map(Ft),29);if([e,a]=t[14],n.length===1&&Be.watching()&&qt(e,a,.22),$&&J-$.start<Ee){De=[e,a,n],Ke("莫急，等我再抓一把。");return}Ie.aim(e,a);let r=Math.sqrt(2*(Ie.socket(We).z+.09)/9.81)*.83;$={x:e,y:a,start:J,land:J+We+r,line:t};let i=Fe>.5?["刚出太阳，鱼儿也赶早市。","轻些撒，别惊了水底的小家伙。","这条金背的，天天都来。"]:["往水面瞧，连那条红尾巴也来了。","瞧，它追着灯影游过来了。","再远些，那边还躲着几条。"];$.reply=i[Vt++%i.length];let f=n.length>1;Ke(f?"好，就照你划的撒。":"让我抓一把，给你瞧瞧。"),Q("feed").lastChild.nodeValue="再撒一把";for(let o=0;o<29;o++){let g=r+.024*we(),T=we()*2*Te,u=we()*(f?18:68);Xe.push({x:t[o][0]+u*$e(T),y:t[o][1]+.52*u*Se(T),grip:Ie.socket(We+o*.006),start:J+We+o*.006,d:g,i:o,offset:new za(.006*$e(o*2.4),.005*Se(o*2.4),55e-5*(o-14)),r:.0022+we()*.0013,impact:o%7===0})}}function Ca(){let e=Ta;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,qe.width,qe.height),e.scale(qe.width/he.w,qe.height/he.h),e.translate(-he.x,-he.y);let a=Ge||Be.watching()&&(De?.[2]?.map(Ft)||$?.line),n=Ge||De?1:$?Pe(($.land-J)*2)*.58:0;if(a&&n&&!document.body.classList.contains("clean")){e.save();let t=he.w/innerWidth;e.lineCap="round",e.lineJoin="round",e.strokeStyle="#ffe9bb",e.fillStyle="#fff7da",e.shadowColor="#ffbb4f",e.shadowBlur=6,e.beginPath();for(let[f,o]of a)e.lineTo(f,o);e.globalAlpha=.62*n,e.lineWidth=1.25*t,e.stroke();let[r,i]=a.at(-1);e.beginPath(),e.ellipse(r,i,14*t,7*t,0,0,Te*2),e.stroke(),e.globalAlpha=.94*n;for(let[f,o]of bt(a,17))e.beginPath(),e.arc(f,o,2*t,0,Te*2),e.fill();e.restore()}pt=pt.filter(t=>J-t.start<-.0025*t.vy);for(let t of pt){let r=J-t.start,i=t.x+r*t.vx,f=t.y+r*(t.vy+400*r);e.fillStyle="#f1fff1",e.globalAlpha=.8,e.beginPath(),e.ellipse(i,f,t.r*.6,t.r*1.4,.4,0,2*Te),e.fill()}ut=ut.filter(t=>J-t.start<t.life),e.save();for(let t of ut){let r=(J-t.start)/t.life,i=t.x+6*r,f=t.y+1.4*Se(r*4),o=t.r*Pe(r*11)*Pe((1-r)*6);e.globalAlpha=.67*(1-r*r),e.beginPath(),e.ellipse(i,f,o,o*.73,0,0,2*Te),e.fillStyle="#0b242ac0",e.fill(),e.lineWidth=.48,e.strokeStyle="#f3f7df",e.stroke(),e.fillStyle="#fff9db",e.beginPath(),e.arc(i-o*.29,f-o*.33,o*.32,0,2*Te),e.fill()}e.restore(),e.globalCompositeOperation="lighter";for(let t=0;t<55;t++){let r=(J*.063+.618*t%1)%1,i=t*423.3%1668+53*Se(t+r*3),f=t*159.7%625-86*r;e.globalAlpha=(.15+.39*$e(t)**2)*Se(r*Te)**2;let o=.9+t%4*.57;e.fillStyle="#ffd391",e.beginPath(),e.arc(i,f,o,0,2*Te),e.fill()}for(let t=0;t<9;t++){let r=(J*.088+.38*t)%1,i=1090+t*59+r*155,f=263-34*r+7*$e(t);e.save(),e.translate(i,f),e.scale(1,.124+.15*r);let o=e.createRadialGradient(0,0,0,0,0,140);o.addColorStop(0,"#f0edce"),o.addColorStop(1,"#eaead000"),e.fillStyle=o,e.globalAlpha=(Fe*.086+.043)*Se(r*Te),e.fillRect(-140,-140,280,280),e.restore()}e.globalCompositeOperation="source-over",e.globalAlpha=1}function ua(e){let a=Math.min(.066,(e-Ct)*.001);if(Ct=e,J+=a,Be.advance(),Fe=St(Fe,it,1-da(-a*2.94)),Math.abs(it-Fe)<.003&&(Fe=it),De&&(!$||J-$.start>=Ee)){let u=De;De=null,mt(...u)}let n=$?J-$.start:20;$&&$.reply&&n>We+.14&&(De||Ke($.reply),$.reply=null);let t=vt?0:Pe((n-1.45)/1.43)*Pe((6-n)/2.4);Pt=St(Pt,t,1-da(-a*4));let r=1-Pt*(O.w<1e3?.055:.078);he.w=O.w*r,he.h=O.h*r;let i=$?$.x:Qe(),f=$?$.y:He();he.x=St(O.x,i,1-r),he.y=O.y+(f-O.y)*(1-r)*(O.w<1e3?.22:.58),Xe=Xe.filter(u=>!u.eaten&&J-u.start<u.d+4),Xt(Bt,Xe,J,a,{x:Qe(),y:He(),radius:Math.min(O.w*.158,301)},qt),Xe=Xe.filter(u=>!u.eaten);let o=vt?0:Math.max(1-Pe(n*4),Pe((n-Ee+.4)*2.5)),g=Math.min(Ee,n),T=Be.compose(a,O,Ie,g,$);Ca(),Ie.paint(J,Fe,he,ht,g,o,Xe,T),$&&n>7&&($=null,Ke("点一处水面，看看它们往哪儿游。")),requestAnimationFrame(ua)}function dt(e){it=e,Q("dawn").setAttribute("aria-pressed",String(!!e)),Q("dusk").setAttribute("aria-pressed",String(!e)),Ke(e?"晨雾还没散，鱼倒是醒了。":"灯一亮，鱼就围过来了。")}async function Va(){Ie=await ca(Q("river"),Bt),ha(),addEventListener("resize",ha);let e=()=>{Be.watching()?mt(At().x+.12*he.w*Se(Vt*2),At().y):mt(Qe()+Math.min(129,O.w*.075)+41*Se(Vt*2),He()-20)};Be=It({canvas:Q("river"),box:he,feed:mt,period:()=>it,switchTo:dt,now:()=>J,canStart:()=>!De&&(!$||J-$.start>=Ee),trigger:e,reduced:vt,pondCenter:At,trace:Aa,message:Ke}),Q("dawn").onclick=()=>{Be.stop(),dt(1)},Q("dusk").onclick=()=>{Be.stop(),dt(0)},Q("feed").onclick=()=>{Be.stop(),e()},Q("river").onkeydown=n=>{(n.code==="Space"||n.key==="Enter")&&(n.preventDefault(),Q("feed").click())},Q("sound").onclick=async()=>{Pa(),st=!st,st?(await ge.resume(),pa(.66)):await ge.suspend(),Q("sound").setAttribute("aria-pressed",String(st))},document.fullscreenEnabled||(Q("full").style.display="none"),Q("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),document.onfullscreenchange=()=>{Q("full").title=document.fullscreenElement?"退出全屏":"全屏",Q("full").setAttribute("aria-label",Q("full").title)};let a=new URLSearchParams(location.search);a.get("time")==="dawn"&&(Fe=1,dt(1)),ua(performance.now()),a.has("film")?Q("movie").click():["close","side","macro","pond"].includes(a.get("shot"))&&Q(a.get("shot")).click(),Q("status").hidden=!0}Va().catch(e=>{console.error(e),Q("status").textContent="场景未能载入，请使用支持 WebGL 2 的浏览器刷新重试。",Q("status").style.pointerEvents="none"});parent!==window&&(document.querySelector("header a").onclick=e=>{e.preventDefault(),parent.postMessage({riverReturn:document.querySelector("#dusk").getAttribute("aria-pressed")==="true"?1:0},location.origin)});

import{a as ao,b as no,c as ro}from"./part-ULPMMVHM.js";import{a as oo}from"./part-FGG2NWZ7.js";import{a as so}from"./part-DUSFKXSG.js";import"./part-XHMZBAKL.js";import{d as yt,e as ne,h as Jt,i as Ft,n as tt,o as ht,p as eo,q as Lt,r as ot,s as to}from"./part-WSPGTEJ6.js";import"./part-AJJ3ULMT.js";var{cos:$e,sin:Ie,exp:Eo,hypot:Qe,atan2:io}=Math,at=(e,t,n)=>Math.max(t,Math.min(n,e)),pt=(e,t,n,s)=>e+(t-e)*(1-Eo(-n*s)),Dt=e=>e.size*(.86+.14*e.depth);function lo(e){let t=Dt(e);return[e.x+.5*t*$e(e.heading),e.y+.32*t*Ie(e.heading)+t*(.011-.052*e.rise)]}function Rt(e,t){let n=[0];for(let a=1;a<e.length;a++){let[i,c]=e[a-1];n.push(n[a-1]+Qe(e[a][0]-i,(e[a][1]-c)/.64))}let s=1;return n.at(-1)<8?Array(t).fill(e[0]):Array.from({length:t},(a,i)=>{let c=n.at(-1)*i/(t-1);for(;s<n.length-1&&n[s]<c;)s++;let o=(c-n[s-1])/Math.max(1e-5,n[s]-n[s-1]);return e[s].map((d,b)=>e[s-1][b]+(d-e[s-1][b])*o)})}function Wo(e,t,n,s,a,i){let c=e.target,o=!!c,d=o?c.wx:i.x+$e(s*.24+t*1.8)*i.radius,b=o?c.wy:i.y+Ie(s*.4+t*2.6)*89,p=d-e.x,h=(b-e.y)/.64,u=Qe(p,h),f=u-Dt(e)*.5;for(let m of n){if(e===m)continue;let w=e.x-m.x,k=(e.y-m.y)/.64,F=Qe(w,k);if(F<138){let W=(1-F/138)**2*(o?134:380)/Math.max(1,F);p+=w*W,h+=k*W}}e.x<757&&e.y<880&&(p+=5*(757-e.x)),e.y<570&&e.x<1060&&(h+=6*(570-e.y));let l=io(h,p)-e.heading,M=io(Ie(l),$e(l)),C=o?3.65:1.53,z=at(M*(o?6:3),-C,C);e.heading+=a*z,e.turn=pt(e.turn,-z/C,7,a);let g=(o?at(f*2.93+13,8,360):37+13*Ie(s*.9+t))*(.21+.79*Math.max(0,$e(M)));e.speed=pt(e.speed,g,o&&f<95?10:4,a),e.x+=$e(e.heading)*a*e.speed,e.y+=Ie(e.heading)*a*e.speed*.64,e.phase+=a*(3.7+e.speed*.044+Math.abs(z)*.67);let v=s-e.lastBite,S=o&&Math.abs(M)<.74?at(1-f/115,0,1):0;e.rise=pt(e.rise,Math.max(S,at(1-v*3,0,1)),12,a),e.depth=pt(e.depth,o?at(1-f/630,.42,1):v<.4?.91:.58+.18*Ie(s*.95+2*t),4,a),e.gape=pt(e.gape,v<.075?1:S**3,20,a)}function Xo(e,t){let n=(s,a,i)=>Dt(s)*Qe(.37*($e(s.heading)*a+Ie(s.heading)*i),.125);for(let s=0;s<2;s++)for(let a=1;a<e.length;a++)for(let i=0;i<a;i++){let c=e[a],o=e[i],d=c.x-o.x,b=(c.y-o.y)/.64,p=Qe(d,b)||.001,h=d/p,u=b/p,f=n(c,h,u)+n(o,h,u)-p;if(f<=0)continue;let l=Math.min(f*.5,t*77);c.x+=h*l,o.x-=h*l,c.y+=u*.64*l,o.y-=u*.64*l}}function co(e,t,n,s,a,i){for(let o of t){let d=Math.max(0,n-o.start-o.d);o.wx=o.x+d*4,o.wy=o.y+Ie(d*4)*1.65,o.impact&&d>0&&(i(o.x,o.y,.55),o.impact=!1)}let c=new Set;for(let o=0;o<e.length;o++){let d=e[o],[b,p]=lo(d),h=1/0,u=null;if(n-d.lastBite>.42)for(let f of t){let l=n-f.start-f.d;if(f.eaten||c.has(f)||l<.055+o*.024||l>4)continue;let M=f.wx-d.x,C=(f.wy-d.y)/.64,z=M*$e(d.heading)+C*Ie(d.heading),g=Qe(f.wx-b,(f.wy-p)/.64)+Math.max(0,.37*d.size-z)*1.5+(d.target===f?-42:0);g<h&&(u=f,h=g)}d.target=u,u&&c.add(u),Wo(d,o,e,n,s,a)}Xo(e,s);for(let o of e){let d=o.target;if(!d)continue;let[b,p]=lo(o),h=Qe(b-d.wx,(p-d.wy)/.64);if(h<23&&o.rise>.48){let u=at((23-h)/14,0,1)*o.gape;d.wx+=(b-d.wx)*u,d.wy+=(p-d.wy)*u,h<14&&o.gape>.57&&(d.eaten=!0,o.lastBite=n,o.target=null,i(b,p,.39))}}}var Ee=e=>document.getElementById(e),ze=(e,t,n)=>e+(t-e)*n,Te=(e,t,n)=>Math.min(n,Math.max(t,e)),nt=e=>(e=Te(e,0,1),e*e*(3-2*e)),wt={wide:[0,0,0],close:[.366,.04,-.1],macro:[1,-.105,.11],side:[.36,-.34,-.07],pond:[.615,0,0]},Ut=[[0,0,0,0,0],[1.76,.46,.04,-.105,0],[3.25,.98,-.09,.12,0],[3.87,.86,-.21,.074,0],[4.59,.61,-.03,0,1],[6.62,.69,0,0,1],[7.48,.17,0,0,.48],[8.37,.437,-.3,-.055,0],[9.58,.61,-.36,.02,0],[10.94,.94,-.22,.11,0],[11.39,.79,-.11,.015,0],[12.18,.59,0,0,1],[13.49,.65,0,0,1],[15,0,0,0,0]];function Yo(e){let t=Math.max(1,Ut.findIndex(i=>i[0]>=e)),n=Ut[t-1],s=Ut[t],a=nt((e-n[0])/(s[0]-n[0]));return n.slice(1).map((i,c)=>ze(i,s[c+1],a))}function fo({canvas:e,box:t,feed:n,period:s,switchTo:a,now:i,canStart:c,trigger:o,reduced:d,pondCenter:b,trace:p,message:h}){let u=[...wt.wide,0],f=u.slice(),l=null,M=!1,C=!1,z=0,g=!1,v=null,S=r=>[t.x+t.w*r.clientX/innerWidth,t.y+t.h*r.clientY/innerHeight];function m(){v=null,p(null)}function w(r){let T=S(r),q=v.at(-1);Math.hypot(q[0]-T[0],q[1]-T[1])>2&&v.length<512&&v.push(T),p(v)}let k=new Map,F=new URLSearchParams(location.search),W=F.has("portrait"),L=[1,Te(+F.get("turn")||0,-90,90)*Math.PI/180,-.04],j=L.slice(),Y=W?oo(e,i,()=>W&&!l&&!k.size):null;function D(){W&&(W=!1,u=[...wt.close,0],f=u.slice())}let X=[...document.querySelectorAll("[data-shot]")],y=r=>X.forEach(T=>T.setAttribute("aria-pressed",String(T.id===r)));function P(r){M=r,document.body.classList.toggle("clean",r),Ee("clean").setAttribute("aria-pressed",String(r)),r&&e.focus({preventScroll:!0})}function A(r=!1){l&&(l=null,g=!1,f=r?[...wt.wide,0]:[...u.slice(0,3),0],Ee("movie").setAttribute("aria-pressed","false"),Ee("movie").querySelector("span").textContent="运镜 15 秒",y(r?"wide":""))}function I(r){D(),A(),m(),g=r==="pond",f=[...wt[r],g?1:0],y(r),g?h("划过水面，松手撒食。"):c()&&h("点一处水面，看看它们往哪儿游。")}for(let r of X)r.onclick=()=>I(r.id);Ee("clean").onclick=()=>P(!M),Ee("movie").onclick=()=>{if(l){A(!0);return}D(),m(),l={fromPond:g,start:i(),phase:0,first:s(),waiting:!c(),initial:u.slice()},g=!1,Ee("movie").setAttribute("aria-pressed","true"),Ee("movie").querySelector("span").textContent=l.waiting?"等待收手":"停止运镜",y("")},addEventListener("keydown",r=>{r.ctrlKey||r.metaKey||r.altKey||r.repeat||(r.key.toLowerCase()==="h"&&P(!M),r.key==="Escape"&&(I("wide"),P(!1)),r.key.toLowerCase()==="m"&&Ee("movie").click(),["1","2","3","4","5"].includes(r.key)&&I(X[+r.key-1].id))});let V=()=>{let[r,T]=k.values();return Math.hypot(r.x-T.x,r.y-T.y)};function O(r){if(W){j[0]=Te(j[0]*Math.exp(-r),.6,1.96);return}if(g){f[0]=Te(f[0]+r,.46,1.04);return}A(),y(""),f[3]=0,f[0]=Te(f[0]+r,0,1.14),f[0]===0&&I("wide")}return e.onwheel=r=>{r.preventDefault(),O(Te(r.deltaY*(r.deltaMode?-.024:-.001),-.21,.21))},e.onpointerdown=r=>{r.button===0&&(k.size||(C=!1,g&&!M&&(v=[S(r)],p(v))),e.setPointerCapture(r.pointerId),k.set(r.pointerId,{x:r.clientX,y:r.clientY}),k.size===2&&(m(),C=!0,z=V()))},e.onpointermove=r=>{let T=k.get(r.pointerId);if(!T)return;let q=r.clientX-T.x,_=r.clientY-T.y;if(!(!C&&Math.hypot(q,_)<5)){if(C=!0,T.x=r.clientX,T.y=r.clientY,k.size>=2){let K=V();O(Math.log(Math.max(1,K)/Math.max(1,z))*.5),z=K;return}if(W){j[1]=Te(j[1]-q*Math.max(.004,3.32/innerWidth),-1.58,1.58),j[2]=Te(j[2]+_*.0032,-.38,.41);return}if(g){v&&w(r);return}A(),y(""),f[3]=0,f[0]=Math.max(.355,f[0]),f[1]=Te(f[1]-q*.0032,-.505,.39),f[2]=Te(f[2]+_*.0024,-.13,.24)}},e.onpointercancel=e.onlostpointercapture=r=>{k.delete(r.pointerId)&&m()},e.onpointerup=r=>{if(!k.delete(r.pointerId))return;if(v){w(r);let _=v;m(),n(..._[Math.floor(_.length/2)],_);return}if(C)return;if(M){P(!1);return}if(W){o();return}A();let T=t.x+t.w*r.clientX/innerWidth,q=t.y+t.h*r.clientY/innerHeight;T<670&&q<963||q<(T>1060?412:560)?o():n(T,q)},{stop:A,watching:()=>g&&!l,advance(){if(!l)return;if(l.waiting){if(!c())return;l.waiting=!1,l.start=i(),Ee("movie").querySelector("span").textContent="停止运镜"}let r=i()-l.start;if(r>=15){A(!0);return}r>=.88&&(l.fromPond=!1),r>=2.06&&l.phase===0&&(l.phase++,o()),r>=6.54&&l.phase===1&&(l.phase++,a(1-l.first)),r>=9.55&&l.phase===2&&(l.phase++,o()),u=Yo(r).map((T,q)=>ze(l.initial[q],T,nt(r/.88)))},compose(r,T,q,_,K){if(q.prepareGaze(r,Y?Y(L[1],L[2]):null),W){let N=d?1:1-Math.exp(-r*14);for(let $=0;$<3;$++)L[$]=ze(L[$],j[$],N);let H=innerWidth/innerHeight;return t.h=Math.max(201,149/H)*L[0],t.w=t.h*H,q.portrait(L[1],L[2],_,i(),t)}(!l||l.waiting)&&(u=u.map((N,H)=>ze(N,f[H],d?1:1-Math.exp(-r*8.7))));let[ve,ge,xe,fe]=u,Me=innerWidth/innerHeight,G=q.frame(ge,xe,_);if(ve<1e-4)return G;let J=nt((ve-.41)/.65),ye=nt(ve/.46),de=ze(t.w,T.w,ye)*Math.pow(Math.min(1,Math.max(278,Me*231)/T.w),ve),Q=de/Me,se=nt((_-1.36)/.62)*(1-nt((_-2.32)/1.01)),Ae=.38+.51*se,Pe=ze(554+se*84,ze(G.tray[0],G.grip[0],Ae),J),Ye=Te(.5*Q-17,161,318),Ue=ze(Ye+34*se,ze(G.tray[1],G.grip[1],Ae)-5,J),Be=g||l?.fromPond?b():K;Be&&(Pe=ze(Pe,Be.x,fe),Ue=ze(Ue,Be.y,fe));let je=Math.max(ye,fe),B=ze(t.x+t.w*.5,Pe,je)-de*.5,R=ze(t.y+t.h*.5,Ue,je)-Q*.5;return t.x=Te(B,0,1672-de),t.y=Te(R,Math.min(T.y,-16*ye),Math.max(0,ze(941,Math.max(941,T.h+T.y),fe)-Q)),t.w=de,t.h=Q,G}}}import{Vector3 as Ko}from"../../vendor/three.module.js";import*as ce from"../../vendor/three.module.js";var{sin:jt,cos:ho,max:No,PI:It}=Math,Et=ro+`uniform vec4 facialLift; uniform vec3 orbitResponse;
`,po=Et+`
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
 float bag=band(f,vec2(34.,1.),vec2(14.4,5.85));
 float knot=band(f,vec2(15.,25.),vec2(10.,9.));
 float nose=band(f,vec2(14.,-22.),vec2(6.5,6.1));
 float cheek=facialLift.x+side*facialLift.y,air=facialLift.z;
 float roll=facialLift.w*lid*(1.-close);
 vec3 offset=vec3(1.94*pad*cheek-.95*corner*smile+.842*mouth*breath+.523*lid*close+
       .42*brow*arch-.38*jaw*chin+.59*bag*cheek+.234*nose*air,
   side*(2.16*corner*smile+.897*pad*cheek-.77*mouth*breath-.66*knot*breath+.47*nose*air),
   3.26*arch*brow-.58*knot*breath-1.04*lid*close+.32*roll+(3.561*corner*smile+
       (2.34*pad+.964*bag)*cheek)-.726*mouth*jaw-1.948*chin*jaw+.38*nose*air);
 return p+headBasis*(offset*(front*.001));
}
`;function uo(e,t,n){let s=new ce.Matrix4().makeRotationFromEuler(new ce.Euler(-1.5*It/180,10*It/180,-15*It/180,"ZYX")),a={...no(ce,5),facialLift:{value:new ce.Vector4},orbitResponse:{value:new ce.Vector3},headOrigin:{value:new ce.Vector3(...e.frames[0].head)},headBasis:{value:new ce.Matrix3().setFromMatrix4(s)}},i=ao(a,5),c=new ce.Vector3,o=new ce.Vector3,d=new ce.Matrix4,b=new ce.Matrix4,p=new ce.Euler,h=null,u=null,f=!1,l=null;function M(g){let v=h===null?1/0:g-h,S=h===null?g+.142:v-3.84;u=S>=0&&ot(S)>.001?S:null,f=v<4.16||u!==null;for(let m=0;!f&&m<.86;m+=.052)S>=m&&ot(S-m)>.19&&(f=!0);h=g,l=v<5.38?{face:a.emotion.value.clone(),lift:a.facialLift.value.clone(),eyes:a.irisAction.value.clone(),lids:a.lids.value.clone(),rotation:p.clone(),range:z.focus?.range??1800}:null}function C(g,v,S,m,w,k,F,W=.31){w<t&&(h===null||Math.abs(k-w-h)>1e-5)&&M(k-w);let U=h===null?-1:k-h,L=ne(U,.052,.194,.758,1.009),j=ne(U,.09,.287,.927,1.289),Y=ne(U,.907,1.054,1.837,2.011),D=ne(U,1.083,1.451,1.789,2.324),X=U<0?-1:U-n,y=ne(X,-.154,-.027,.265,.451),P=X-W,A=ne(P,-.09,.042,.417,.663),I=ne(X,.262,.633,.784,1.381),V=ne(X,.433,1.074,1.897,3.13),O=ne(X,1.072,1.389,1.567,1.87),r=1-ne(U,0,.12,3.961,5.32),T=(k+.217)%8.277,q=ne(T,1.751,1.904,2.922,3.045)-ne(T,5.567,5.701,6.711,6.872),_=eo(k,"fisher")/1.86,K=jt(1.566*k+.182*jt(.746*k)),ve=Jt.follow(4.754+4.62*yt(.833,3.823,U)),ge=ne(X,.152,.432,.809,1.092),xe=ne(P,.297,.861,1.41,2.569),fe=ne(U,1.18,1.563,1.72,1.924),Me=ne(P,-.196,-.066,.521,.723),G=ne(P,.383,.526,1.127,1.289),J=ne(P,.014,.18,.321,.768),ye=ne(P,.135,.377,.822,1.259),de=ne(P,.319,.916,1.637,2.916),Q=ne(P,.17,.677,1.041,1.921),se=z.frameTime,Ae=(le,ue=!1)=>U<0?ot(k+.142,ue,se,le):U>3.84?ot(U-3.84,ue,se,le):u!==null&&U<.42?ot(u+U,ue,se,le):No(f?0:Lt(U-.333,1.013,.016,ue,se,le),Lt(P-1.027,.889,.028,ue,se,le)),Pe=Ft(1,Ae(.0032)),Ye=Ft(0,Ae(-.0032)),Ue=.477*j+.341*D+.124*I,Be=.091+.516*V+.439*xe+.123*ye-.164*j+.067*K+.127*r*q,je=.076-.371*j+.26*D+.556*J+.276*I-.179*xe+.117*V+.096*K,B=tt(U,.049,.799,2.12),R=tt(U,.933,1.781,2.02),N=tt(P,-.207,.499,2.23),H=tt(P,.439,1.168,1.66),$=tt(P,1.438,2.108,1.91),he=-.656*B+.481*R+.422*y-.162*xe-.38*N+.358*H+.049*ve[4]*D+.789*r*_-.437*$+F*(.721*D+1.694*N+1.147*H),we=-.832*B+.373*R+.389*fe+.239*y-1.05*N+.166*V+.039*K-.149+r*.369*_+.348*$,ae=1e3/(.521+.897*L+.487*j+.439*Y-.167*y-.117*Me-.068*V),pe=Ae(0),be=Ae(0,!0),ie=to("fisher",k,he*2.417,we*1.429,ae,1-r,pe,be,z.visitor);ae=ie.range;let Ne=ht(U,.049,.799,2.12,-1.19)+ht(U,.933,1.781,2.02,.54)+ht(P,-.207,.499,2.23,-1.5)+ht(P,1.438,2.108,1.91,.49);a.orbitResponse.value.set(ie.pupil/5.78-.028*B-.015*R,be,Ne+ie.delay),a.irisAction.value.set(ie.x/2.417,ie.z/1.429,.363+.528*D+.479*J+.058*K+.134*ie.wake,.259*de+.311*Ue+ie.lower);let De=.057*j+.079*fe+.181*de+.041*G;a.lids.value.set(Ye.travel+(1-Ye.travel)*De,Pe.travel+(1-Pe.travel)*De,je-.107*(Pe.travel+Ye.travel)+.137*ie.wake,.062*K+.167*J-.117*j);let Ge=.037*ho(k*2.3)-.241*ye-.074*V+.067*xe;if(a.emotion.value.set(Be,Ue,.127+.971*J+.521*Q+.132*K,Ge),a.facialLift.value.set(.064+.812*de+.126*I+ie.cheek,.51*Ge-.114*xe,.159*K+.49*j+.818*Q,ie.z/1.429),c.fromArray(v.head).lerp(o.fromArray(S.head),m),p.set(-.038*j+.039*ge+.062*V+.009*jt(1.32*k),.029*j-.103*D+.049*ge+.073*O-.067*V+.011*K,.042*j+.037*D-.093*I-.107*V+.037*r*q+.008*ho(k*1.641),"ZYX"),l&&U<.31){let le=yt(.31,0,U),ue=yt(.162,0,U);a.emotion.value.lerp(l.face,le),a.facialLift.value.lerp(l.lift,le),a.irisAction.value.lerp(l.eyes,ue),ae=1/((1-ue)/ae+ue/l.range);let Ve=a.lids.value;u===null?Ve.lerp(l.lids,ue):(Ve.z+=le*(l.lids.z-Ve.z),Ve.w+=le*(l.lids.w-Ve.w));for(let qt of["x","y","z"])p[qt]+=le*(l.rotation[qt]-p[qt])}let Re=a.irisAction.value;z.focus=i(2.417*Re.x,1.429*Re.y,ae),d.makeRotationFromEuler(p),d.premultiply(b.makeTranslation(c.x,c.y,c.z)).multiply(b.makeTranslation(-c.x,-c.y,-c.z)),g.premultiply(d)}let z={play:C,uniforms:a,focus:null,visitor:null};return z}import*as rt from"../../vendor/three.module.js";import*as Wt from"../../vendor/three.module.js";var mo=`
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
`;function vo(e,t,n,s){let a=31917,i=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=s.headBasis.value,o=c.clone().transpose(),d=s.headOrigin.value,b=new Wt.Vector3,p=new Wt.Vector3;for(let h=0;h<t.ao.length;h++){if(t.info[h*4]!==4||t.info[h*4+1]!==n)continue;b.fromArray(t.position,3*h).multiplyScalar(1/25e3).sub(d).applyMatrix3(o).multiplyScalar(1e3);let{x:u,y:f,z:l}=b,M=Math.abs(f);if(u<51||l>-29||l<-107||M>51)continue;let C=l>-43&&l<-32&&M<29;if(!C&&(l>-67||l>-76+M*.25))continue;let z=C?3:l>-88?+(i()<.42):1+ +(i()<.28);for(let g=0;g<z;g++){let v=C?3.9+6*i():4.3+9.7*i(),S=C?Math.sign(f)*v*(.19+i()*.62):v*(-f*.008+.59*(i()-.5)),m=i()*6.28,w=.39+.59*i(),k=i()*2.1-1.05,F=.09+.62*Math.pow(i(),1.17),W=2.3*(i()-.5),U=.041+.062*i();for(let L=0;L<=6;L++)for(let j of[-1,1]){let Y=L/6,D=Y*v*.61+m,X=j*U*(1-.89*Y);p.set(u-.46+Y*w*2.4+.913*Math.sin(D)*Y+X*.71,f+k+S*Y+.57*Math.cos(D)*Y+X,l+W-Y*v),p.applyMatrix3(c).multiplyScalar(.001).add(d).multiplyScalar(25e3);let y=e.cavity.length;e.position.push(p.x,p.y,p.z),e.normal.push(1,0,0),e.uv.push(0,0),e.cavity.push(1),e.info.push(4,n,n,0),e.armChart.push(0,0,0,3),e.digitChart.push(Y,F,w,0),L&&j===1&&e.connect(y,2)}}}}var go=(e,t,n)=>198980+176*t+e*n,{fromHalfFloat:xo}=rt.DataUtils;function yo(){let e=[],t=[],n=[],s=[],a=[],i=[],c=[],o=[];function d(p,h){o.push(p-h-1,p-h,p,p,p-1,p-h-1)}function b(){let p=new rt.BufferGeometry;for(let[h,u,f]of[["position",e,3],["normal",t,3],["uv",n,2],["cavity",s,1],["info",a,4],["armChart",i,4],["digitChart",c,4]])p.setAttribute(h,new rt.Float32BufferAttribute(u,f));return p.setIndex(o),p}return{position:e,normal:t,uv:n,cavity:s,info:a,armChart:i,digitChart:c,connect:d,finish:b}}function wo(e,t,n){let s=new Set,a=yo(),i=yo();for(let h of[-1,1])for(let u=-4;u<=4;u++)for(let f=6;f<=17;f++){let l=go(h,u,f);if(e.info[4*l]!==4||e.info[4*l+1]!==t||e.info[4*l+3]!==0)throw Error("FIS2 head lattice changed");s.add(l)}let c=e.index,o=[];for(let h=0;h<e.wide;h+=3)s.has(c[h])&&s.has(c[h+1])&&s.has(c[h+2])&&o.push(h);if(o.length!==352)throw Error("Missing eyelid rings");for(let h of o)c[h+1]=c[h+2]=c[h];function d(h,u,f,l,M,C,z,g=0,v=0,S=0){let m=6+11*f,w=go(u,l,Math.floor(m)),k=w+u,F=m%1,W=(V,O)=>V+(O-V)*F,U=h.cavity.length;for(let V=0;V<3;V++)h.position.push(W(e.position[3*w+V],e.position[3*k+V])),h.normal.push(W(e.normal[3*w+V],e.normal[3*k+V])/127);let L=V=>W(xo(e.uv[2*w+V]),xo(e.uv[2*k+V])),j=L(0),Y=L(1),D=1254*j-785,X=576.4-.00121*D*D-.039*D,y=608.1-.00131*D*D,P=Math.min(1,6.9*f,6.9*(1-f)),A=P*P*(3-2*P),I=M?(1-Math.abs(l)/4)*A:0;return h.uv.push(j,Y+I*((M>0?X:y)-593.3)/1254),h.cavity.push(W(e.ao[w],e.ao[k])/255),h.info.push(4,t,t,0),h.armChart.push(f,C,M,h===i?2:1),h.digitChart.push(z,g,v,S),U}let b=483753,p=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296;for(let h of[-1,1]){for(let u of[1,-1,0]){let f=u?4:16;for(let l=0;l<=f;l++)for(let M=0;M<=44;M++){let C=d(a,h,M/44,u*l,u,u?1-l/f:1,u?+(u<0):l/f);M&&l&&a.connect(C,45)}}for(let u of[1,-1]){let f=u>0?73:29;for(let l=0;l<f;l++){let M=.079+.889*(l+.13+.73*p()+.188*Math.sin(l*.98))/f,C=(u>0?5.13:3.07)*(.538+.559*p())*Math.sin(M*2.77+.004),z=C*(.87*(M-.28)+.431*(p()-.5)+.097*Math.sin(27*M)),g=(.034+.035*p())*(u>0?1:.7);for(let v=0;v<=5;v++)for(let S of[-1,1]){let m=v/5,w=d(i,h,M,0,u,1,m,C,z,S*g*(1-.94*m));v&&S===1&&i.connect(w,2)}}}}return vo(i,e,t,n),{socket:a.finish(),lashes:i.finish()}}var bo=`
vec3 orbitalMotion(inout vec3 q,vec4 guide,inout vec4 data){
 float side=sign(q.y),u=guide.x,lid=guide.z;
 float shut=clamp(side<0.?lids.x:lids.y,0.,1.);
 float arc=pow(max(0.,4.*u*(1.-u)),.738);
 float span=(4.42+1.27*irisAction.z+.44*irisAction.y-.7*irisAction.w+.21*side*emotion.w)*arc*(1.-shut);
 float trail=orbitResponse.z+.31*(u-.5)*side*irisAction.x;
 float centre=(1.17-2.43*u+1.41*arc+.49*irisAction.y+.08*side-1.39*shut+.195*orbitResponse.y+trail*(1.-shut))*arc;
 bool hair=guide.w>1.5;
 float t=lid==0.?data.x:(lid>0.?0.:1.);
 float dome=4.*t*(1.-t)*.12*span;
 vec3 d=vec3((1.97+.24*shut)*arc+dome,0.,centre+(.49-t)*span)*guide.y;
 if(hair){
    float f=data.x;
    float curl=.143*sin(13.73*data.y+15.*u);
    float pitch=lid>0.?-.212-.601*shut+.559*f:(-.65+.231*f);
    d+=vec3(.03+data.y*f*(.935-.181*f-.117*shut),
        side*(data.z*f*(.58+.48*f)+data.w),
        (pitch+curl*(.86+.16*f))*data.y*f+data.w*.62);
 }else data=vec4(t,span,shut,arc);
 q+=d;
 return headBasis*(d*.001);
}`,zo=`
uniform vec3 viewer;
vec3 riverEye(vec3 q,vec4 edge,float u,float visibility){
 vec2 centre=q.y<0.?irisPair.xy:irisPair.zw;
 vec2 xy=q.yz-centre;
 vec2 axis=(centre-vec2(sign(q.y)*30.3,11.46))/12.15;
 vec2 skew=viewer.yz-viewer.x*axis;
 vec2 d=(xy+.218*skew*dot(skew,xy)-.426*skew+.365*axis*dot(axis,xy))/irisSize;
 float r=length(d),aa=max(.012,min(.34,.52*length(fwidth(d))));
 float t=edge.x,arc=edge.w;
 float limbus=1.-smoothstep(.837-aa,1.149+aa,r);
 float radius=.357+.053*(1.-day)+.028*irisAction.z-.037*irisAction.w+orbitResponse.x;
 float pupil=1.-smoothstep(radius-.053-aa,radius+.054+aa,r);
 float angle=atan(d.y,d.x+.0001);
 float fine=1.-smoothstep(.053,.184,aa);
 float spokes=angle+.023*sin(9.*angle+5.3*r);
 float fibers=cos(38.*spokes+.88*sin(14.*angle+7.*r))*.132+.068*cos(21.*angle-5.*r);
 fibers+=.059*cos(71.*spokes+sin(8.*r+17.*angle))*(1.-smoothstep(.015,.066,aa));
 float rim=smoothstep(.795-aa,1.012+aa,r);
 float golden=(.45+.37*smoothstep(-.19,.47,-d.y)+fibers*fine)*(1.-smoothstep(.673,1.,r));
 vec3 brown=mix(vec3(.079,.053,.041)+golden*vec3(.182,.111,.06),vec3(.04,.032,.029),pupil);
 brown*=1.-.298*rim;
 vec3 white=mix(vec3(.349,.321,.311),vec3(.296,.121,.096),1.-smoothstep(.143,.867,arc));
 white*=1.+.028*cos(7.1*xy.x+4.76*xy.y)*sin(.914*xy.y+2.368*xy.x)*fine;
 float shade=(.42+.58*smoothstep(.0,.58,t))*(.47+.53*arc)*(.64+.36*smoothstep(0.,.27,1.-t));
 float reflectance=.6+.32*day+.17*visibility;
 vec3 wet=mix(white,brown,limbus)*shade*reflectance;
 // The corneal highlight is driven by the eye-to-camera half-vector,
 // independent of the projected iris. Keep it just under the upper lid.
 vec3 beam=normalize(viewer+normalize(vec3(1.,-.292,.402)));
 vec2 p=d-(beam.yz-axis)*1.315;
 float spot=.0073+1.39*aa*aa;
 p.y+=.116*p.x+.364*p.x*p.x;
 float windowLight=exp(-dot(p*p,vec2(.79,1.74))/spot)*(.0084/spot);
 vec2 second=p+vec2(.152,-.013);
 windowLight+=.318*exp(-dot(second,second)/(.448*spot))*(.0081/spot);
 float sky=exp(-dot(p,p)*5.3)*(.38+.62*smoothstep(-.164,.303,p.y));
 float transmission=smoothstep(.012,.221,t)*(1.-smoothstep(.46,.94,edge.z))*smoothstep(.08,.48,arc);
 wet+=vec3(.87,.896,.951)*((.72+.284*day)*windowLight+.109*sky)*transmission*limbus;
 float waterline=exp(-pow(abs(t-.935)/(.044+.43*aa),2.))*smoothstep(.13,.59,arc);
 wet+=vec3(.093,.074,.061)*waterline*(.48+.43*visibility)*transmission;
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
}`,ko=`
varying vec4 vWrist,vBand;
void main(){
 if(vWrist.w>2.5){
   vec3 fiber=vec3(1.,.943,.862)*vBand.y;
   gl_FragColor=vec4(fiber,(.55+.31*vBand.z)*(1.-smoothstep(.24,1.,vBand.x)));
   return;
 }
 float ash=.5+.5*sin(46.*vBand.y+14.*vBand.z);
 vec3 c=mix(vec3(.067,.043,.029),vec3(.238,.205,.164),ash*ash);
 float opacity=(vWrist.z>0.?.71:.419)*(1.-.82*vBand.x);
 gl_FragColor=vec4(c,opacity);
}`;import*as He from"../../vendor/three.module.js";var{sin:Oe,cos:ut,hypot:To,atan2:Xt,PI:Oo}=Math,Yt=2*Oo,So=.112,zt=ut(So),kt=Oe(So),Mt=-12,bt=146,Nt=e=>70+.17*e;function Mo(e,t){let n=e.x+(t?18:0),s=e.z-(t?177:0);return e.set(n*zt+s*kt+(t?Mt:0),e.y,s*zt-n*kt+(t?bt:0))}function _o(e,t){let n=bt;for(let s=0;s<5;s++){let a=zt*(e-Mt)-kt*(n-bt),i=Xt(t,a),c=To(a,t)/.9,o=(6*Oe(5*i)+4*Oe(2*i)+3*Oe(9*i))/310;n=bt+zt*c*(-.385+.24*ut(i)+o)-kt*a}return n}function Zo(e,{index:t,wide:n}){let s=[];for(let o=0;o<n;o+=3){let d=e.get(t[o]),b=e.get(t[o+1]),p=e.get(t[o+2]);!d||!b||!p||(a(d,b),a(b,p),a(p,d))}function a(o,d){let b=o.z-Nt(o.x),p=d.z-Nt(d.x);if(b>=0||p<0)return;let h=b/(b-p),u=o.x+(d.x-o.x)*h-Mt,f=o.y+(d.y-o.y)*h;s.push({a:Xt(f,u),r:To(u,f)})}s.sort((o,d)=>o.a-d.a);let i=s.at(-1),c=s[0];if(!i)throw Error("Missing FIS2 crown section");return s.unshift({a:i.a-Yt,r:i.r}),s.push({a:c.a+Yt,r:c.r}),o=>{o=Xt(Oe(o),ut(o));let d=1;for(;s[d].a<o;)d++;let b=s[d-1],p=s[d];return b.r+(p.r-b.r)*(o-b.a)/Math.max(1e-6,p.a-b.a)}}function Ao(e,t,n){let s=t.headBasis.value,a=t.headOrigin.value,i=s.clone().transpose(),c=new He.Vector3,o=new He.Vector3,d=new Map,b=m=>m.applyMatrix3(s).multiplyScalar(.001).add(a).multiplyScalar(25e3);for(let m=0;m<e.ao.length;m++){let w=e.info[m*4];if(!(e.info[m*4+1]!==n||!(w===4||w===5||w===7||w===8||w===9))){if(c.fromArray(e.position,m*3).multiplyScalar(1/25e3).sub(a).applyMatrix3(i).multiplyScalar(1e3),w===4){c.z>35&&d.set(m,c.clone());continue}if(o.fromArray(e.normal,m*3).applyMatrix3(i),w===5){if(c.z<-30)continue;c.set((c.x+121)*.76-112,c.y*.76,(c.z-44)*.72+31),o.z*=.76/.72}else Mo(c,!0),Mo(o,!1);b(c).round().toArray(e.position,3*m),o.applyMatrix3(s).normalize().multiplyScalar(127).round().toArray(e.normal,3*m)}}let p=Zo(d,e),h=new He.BufferGeometry,u=[],f=[],l=[],M=[],C=[],z=[],g=192,v=[[-6,-4,0,.59],[-1,-4.2,0,.72],[2.2,-3.7,.04,.88],[3.5,-2.45,.04,.94],[4,-.6,0,.94],[3.9,3,0,.9],[3.3,5,0,.89],[2.55,5.8,0,.9],[2.25,6.4,.78,.84],[2.6,7.6,1,.93],[2,8.5,1,.92],[.6,8.9,.37,.84],[0,9,.32,.87],[-1,11,.47,.81],[-2.5,null,.66,.69],[-4,null,.5,.63]];for(let m=0;m<v.length;m++)for(let w=0;w<=g;w++){let k=w/g,F=k*Yt,W=.6*p(F)+.2*(p(F-.048)+p(F+.048)),[U,L,j,Y]=v[m],D=.85*Math.pow(.5+.5*ut(F*24+.36),6),X=W+U+D*(m>=10?1:.17)+.42*Oe(13*F)+.27*Oe(7*F),y=Mt+X*ut(F),P=X*Oe(F),A=Nt(y),I=_o(y,P),V=L==null?I+(m===v.length-1?.32:-.6):A+Math.min(L,I-A-1.8);u.push(...b(c.set(y,P,V)).toArray()),l.push(15,n,n,0),f.push(k,V-A),C.push(Y),M.push(j,0,0,0);let O=C.length-1;w&&m&&z.push(O-g-2,O-g-1,O,O,O-1,O-g-2)}for(let[m,w,k]of[["position",u,3],["uv",f,2],["info",l,4],["cavity",C,1],["armChart",M,4],["digitChart",new Float32Array(l.length),4]])h.setAttribute(m,new He.Float32BufferAttribute(w,k));h.setIndex(z),h.computeVertexNormals();let S=h.getAttribute("normal");for(let m=0;m<C.length;m+=g+1){o.fromBufferAttribute(S,m).add(c.fromBufferAttribute(S,m+g)).normalize();for(let w of[m,m+g])S.setXYZ(w,o.x,o.y,o.z)}return h}import*as qe from"../../vendor/three.module.js";function Po(e,t,n){let{info:s,position:a,normal:i,index:c}=e,o=t.headBasis.value.clone().transpose(),d=t.headOrigin.value,b=new qe.Vector3,{smoothstep:p}=qe.MathUtils,h=new Map;for(let z=0;z<e.ao.length;z++){if(s[4*z]!==4||s[4*z+1]!==n||s[4*z+3]!==0)continue;b.fromArray(a,3*z).multiplyScalar(1/25e3).sub(d).applyMatrix3(o).multiplyScalar(1e3);let{x:g,z:v}=b,S=Math.abs(b.y);if(v>-4||g<-66)continue;let m=p(g,-64,-37)*p(-v,6,29)*p(S,11,38)*(1-p(g,44,71)),w=p(-v,60,94)*p(g,8,56),k=Math.max(m,.93*w)*p(v,-96,-80);k>0&&h.set(z,{w:k,ring:new Set,point:new qe.Vector3().fromArray(a,3*z),outward:new qe.Vector3().fromArray(i,3*z).normalize(),next:new qe.Vector3,area:new qe.Vector3})}let u=[];for(let z=0;z<e.wide;z+=3){let g=c[z],v=c[z+1],S=c[z+2];!h.has(g)&&!h.has(v)&&!h.has(S)||s[4*g]!==4||s[4*v]!==4||s[4*S]!==4||(h.get(g)?.ring.add(v).add(S),h.get(v)?.ring.add(S).add(g),h.get(S)?.ring.add(g).add(v),u.push([g,v,S]))}let f=new qe.Vector3,l=new qe.Vector3,M=new qe.Vector3;function C(z,g){let v=h.get(z);return v?g.copy(v.point):g.fromArray(a,3*z)}for(let z=0;z<6;z++){for(let[g,v]of h){if(v.next.copy(v.point),v.ring.size<4)continue;f.set(0,0,0);for(let w of v.ring)f.add(C(w,l));f.multiplyScalar(1/v.ring.size).sub(v.point);let S=f.dot(v.outward);f.multiplyScalar(.18).addScaledVector(v.outward,.82*S);let m=l.fromArray(a,3*g);v.next.addScaledVector(f,.48*v.w).sub(m).clampLength(0,1.15*25).add(m)}for(let g of h.values())g.point.copy(g.next)}for(let[z,g]of h)g.point.round().toArray(a,3*z);for(let z of u){C(z[0],M),C(z[1],l).sub(M),C(z[2],f).sub(M),l.cross(f);for(let g of z){let v=h.get(g);v&&v.area.addScaledVector(l,l.dot(v.outward)<0?-1:1)}}for(let[z,g]of h)g.area.lengthSq()>1&&g.outward.lerp(g.area.normalize(),.84*g.w).normalize().multiplyScalar(127).round().toArray(i,3*z)}import*as mt from"../../vendor/three.module.js";function Co(e,t,n,s){let a=new Uint32Array(e,0,7),[i,c,o,d,b,p,h]=a,u=o-c,f=3*u;if(i!==827347524||h!==1||u<1||o>t.attributes.position.count||d!==s.frames.length||!b||b>d||!p)throw Error("Invalid DRP1 garment");let l=new Uint32Array(e,28,4*p),M=28+16*p,C=new Float32Array(e,M,b*d);M+=C.byteLength;let z=new Float32Array(e,M,b);if(M+=z.byteLength,e.byteLength!==M+2*b*f)throw Error("DRP1 length");let g=new Int16Array(e,M),{position:v,normal:S,info:m}=t.attributes;v.setUsage(mt.DynamicDrawUsage),S.setUsage(mt.DynamicDrawUsage);let w=v.array,k=S.array,F=m.array,W=new Float32Array(w.subarray(3*c,3*o)),U=new Float32Array(f),L=new Float32Array(f),j=new Float64Array(12),Y=new Int32Array(4*u),D=0;for(let P=0;P<l.length;P+=4){let A=l[P],I=l[P+1],V=l[P+2],O=l[P+3];if(A!==D||I<2||V<3||O>1)throw Error("DRP1 panel");for(let r=0;r<I;r++)for(let T=0;T<V;T++){let q=A+r*V+T;Y[q*4]=3*(q+(T>0?-1:O?V-2:0)),Y[q*4+1]=3*(q+(T<V-1?1:O?2-V:0)),Y[q*4+2]=3*(q-(r>0?V:0)),Y[q*4+3]=3*(q+(r<I-1?V:0))}D+=I*V}if(D!==u)throw Error("DRP1 vertex range");let X=-1;function y(P){let A=mt.MathUtils.clamp(P*s.fps,0,d-1);if(A===X&&A===0)return;X=A;let I=Math.floor(A)*b,V=Math.ceil(A)*b,O=A%1;U.set(W);for(let r=0;r<b;r++){let T=(C[I+r]+(C[V+r]-C[I+r])*O)*z[r]*25e3;if(T===0)continue;let q=r*f;for(let _=0;_<f;_++)U[_]+=T*g[q+_]}for(let r=0;r<l.length;r+=4){let T=l[r],q=l[r+1],_=l[r+2];for(let K=0;K<q;K++){let ve=T+K*_,ge=4*(c+ve),xe=n[F[ge+1]].elements,fe=n[F[ge+2]].elements,Me=F[ge+3]/255;for(let G=0;G<4;G++)for(let J=0;J<3;J++)j[3*G+J]=xe[4*G+J]*(1-Me)+fe[4*G+J]*Me;for(let G=ve*3;G<(ve+_)*3;G+=3){let J=U[G],ye=U[G+1],de=U[G+2];for(let Q=0;Q<3;Q++){let se=J*j[Q]+ye*j[Q+3]+de*j[Q+6]+j[Q+9]*25e3;L[G+Q]=se,w[3*c+G+Q]=Math.round(se)}}}}for(let r=0;r<u;r++){let T=Y[4*r],q=Y[4*r+1],_=Y[4*r+2],K=Y[4*r+3],ve=L[q]-L[T],ge=L[q+1]-L[T+1],xe=L[q+2]-L[T+2],fe=L[K]-L[_],Me=L[K+1]-L[_+1],G=L[K+2]-L[_+2],J=ge*G-xe*Me,ye=xe*fe-ve*G,de=ve*Me-ge*fe,Q=127/Math.sqrt(J*J+ye*ye+de*de+1e-19),se=3*(c+r);k[se]=Math.round(Q*J),k[se+1]=Math.round(Q*ye),k[se+2]=Math.round(Q*de)}for(let r of[v,S])r.clearUpdateRanges(),r.addUpdateRange(3*c,f),r.needsUpdate=!0}return t.userData.cloth={first:c,end:o,frames:d,rank:b,n:p},{first:c,end:o,play:y}}var Tt=`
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
`;import*as ee from"../../vendor/three.module.js";function Bo(e,t){let n=new ee.SphereGeometry(1,13,9),s=1130,a=s+96,i=t.padShadow.value,c=new ee.ShaderMaterial({uniforms:{...t,pads:{value:i}},vertexShader:`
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
 ${Tt}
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
 }`}),o=new ee.InstancedMesh(n,c,a);o.frustumCulled=!1,o.renderOrder=3,e.add(o);let d=new ee.Matrix4().makeRotationY(Math.PI/60).multiply(new ee.Matrix4().makeRotationX(-Math.PI/60)),b=Array.from({length:s},(S,m)=>{let w=2.399963*m+.014*Math.sin(15*m),k=.097*Math.sqrt((m+.5)/s)+87e-5*Math.cos(32*m),F=-.015+.023*Math.sqrt(1-(k/.105)**2)+.0012+.0018*Math.sin(5*m)+85e-5*Math.cos(m*.667);return new ee.Vector3(k*Math.cos(w),k*Math.sin(w),F).applyMatrix4(d)}),p=new ee.Matrix4,h=new ee.Matrix4,u=new ee.Vector3,f=new ee.Vector3,l=new ee.Vector3,M=new ee.Matrix4,C=new ee.Vector3,z=ee.MathUtils.clamp,g=0;function v(S,m){g>=a||(p.makeRotationZ(m).multiply(h.makeRotationY(.441*Math.sin(m*1.53))).scale(l.set((1.25+.129*Math.sin(9*m))*S,.876*S,.754*S)).setPosition(u),o.setMatrixAt(g++,p))}return{update(S,m,w,k,F,W,U,L,j,Y){g=0;let D=ee.MathUtils.smoothstep(w,.78,1.04)*(1-ee.MathUtils.smoothstep(w,1.11,1.55));for(let y=0;y<s;y+=W?1:3){if(u.copy(b[y]).add(S),D)for(let P of i){let A=u.x-P.x,I=u.y-P.y,V=u.z-P.z,O=.0115;if(Math.abs(V)>O)continue;let r=Math.sqrt(O*O-V*V),T=Math.hypot(A,I);if(T>=r)continue;let q=D*(r-T)/Math.max(T,1e-4);u.x+=A*q,u.y+=I*q,u.z+=53e-5*D*Math.min(1,q*1.26)}v(.00248*(1+.22*Math.sin(13*y)),y*1.99)}M.copy(t.basis.value).invert();let X=t.anchor.value;for(let y of F){let P=k-y.start;if(P<0){if(w<.89||w>2.08)continue;let q=ee.MathUtils.smoothstep(w,.89,1.046);u.copy(b[y.i]).add(S).lerp(C.copy(m).add(y.offset),q),v(y.r*q,y.i);continue}let A=z(P/y.d,0,1),I=Math.max(0,P-y.d),V=(y.wx-X.x)/X.z,O=(X.y-y.wy)/X.z,r=M.elements,T=(-.09-r[2]*V-r[6]*O-r[14])/r[10];f.set(V,O,T).applyMatrix4(M),u.copy(C.copy(y.grip).add(y.offset)).lerp(f,A),u.z+=4.905*y.d*y.d*A*(1-A),(T<-1.1||T>1.1)&&(u.applyMatrix4(t.basis.value),u.z=z(u.z,-1.1,1.1),u.applyMatrix4(M)),v(y.r*(1-ee.MathUtils.smoothstep(I,3.2,4)),y.i+9*A+I*.5)}o.count=g,o.instanceMatrix.needsUpdate=!0}}}import*as x from"../../vendor/three.module.js";var Je=3.6,Ke=1.89,Vo=new x.Matrix4().set(.906,.423,0,0,-.11,.234,.9658,0,.409,-.875,.259,0,0,0,0,1),vt=new x.Vector3(286,629,610),qo=(e,t)=>`
${po}
${bo}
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
 headPoint=info.x==5.?transpose(headBasis)*(bindP-headOrigin)*1000.:vec3(0.);
 vec3 moved=info.x==4.?watchFish(bindP):bindP;
 if(info.x==4.&&armChart.w>.5&&armChart.w<2.5)moved+=orbitalMotion(headPoint,armChart,vBand);
 bool solved=info.x!=4.&&info.x!=15.&&gl_VertexID>=${t.first}&&gl_VertexID<${t.end};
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
}`,Go=`
${Tt}
${Et}
${zo}
${mo}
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
   float outer=abs(headPoint.y)-44.;
   float tail=headPoint.z-10.1+.13*outer+.21*mottling;
   float crow=bell((outer-4.6)/7.71)*(bell((tail-.42*outer)/.94)+.73*bell((tail+.22*outer+2.8)/1.11));
   float cheek=facialLift.x+.43*sign(headPoint.y)*facialLift.y;
   float life=clamp(cheek,0.,1.);
   float weathering=.134*emotion.x*exp(-dot(hollow,hollow))+.11*crow*life;
   photo*=1.-weathering*smoothstep(24.,66.,headPoint.x);
   photo*=1.-.38*smoothstep(-17.,-.8,Z-70.-.17*X);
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
 }else if(id==15){
   float plait=st.x*697.+.15*sin(st.y*.42);
   float warp=st.x*1420.+.71*st.y+.62*sin(.56*st.y)+.72*sin(st.x*389.558);
   float reed=sin(warp+.42*sin(.39*st.y))*(1.-smoothstep(1.7,4.,fwidth(warp)));
   float weft=sin(2.57*st.y-.66*cos(plait)+.24*sin(119.38*st.x))*(1.-smoothstep(1.7,4.,fwidth(st.y)*2.57));
   float split=cos(150.79645*st.x+.36+.008*st.y);
   float knot=smoothstep(.922,.989,split)*smoothstep(6.,13.,st.y);
   c=mix(vec3(.177,.147,.136),vec3(.51,.336,.186),vWrist.x);
   c*=1.+.112*reed+.121*weft+.26*(grain-.5)-.37*knot+.096*sin(plait)*sin(.946*st.y+.32);
   rough=.83;spec=.015;wrap=.08;
 }else if(id==5&&headPoint.z> -30.){
   vec3 h=(headPoint-vec3(-112.,0.,31.))/vec3(35.,42.56,36.72);
   float coil=.66*h.y+1.02*h.z-.35*h.x+.046*sin(3.54*h.x-4.76*h.z)+.067*cos(5.31*h.y+3.2*h.z);
   float ribbon=h.x+.15*h.z+.07*cos(3.*h.y);
   float lock=sin(28.*coil+3.1*h.z)*.037+.024*sin(69.*coil+4.*h.x);
   float phase=213.*coil+1.7*sin(coil*26.+h.x*7.);
   float thread=pow(.5+.5*sin(phase),6.)*(1.-smoothstep(2.,5.,fwidth(phase)));
   float silver=(.21+.154*sin(62.*coil)+.11*cos(17.*coil))*thread;
   vec3 hair=vec3(.164,.176,.202)+vec3(lock+silver+.078*(fleck-.5));
   float tie=1.-smoothstep(.123,.17,abs(ribbon+.181));
   vec3 twill=vec3(.12,.123,.15)*(.89+.17*sin(129.*ribbon)+.12*grain);
   c=mix(hair,twill,tie);rough=.637;spec=.028;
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
}`;async function Fo(e,t,n,s){let[a,i,c,o,d,b,p,h,u]=await Promise.all([fetch("./actor/fisher.bin").then(B=>B.arrayBuffer()),fetch("./actor/take.json").then(B=>B.json()),e("./actor/portrait-side.webp"),e("./actor/hemp.webp"),fetch("./actor/hand-atlas.bin").then(B=>B.arrayBuffer()),e("./six/art/corium.webp"),e("./six/art/hand-register.webp"),fetch("./actor/drape.bin").then(B=>B.arrayBuffer()),e("./actor/face.webp")]);o.wrapS=o.wrapT=x.RepeatWrapping,o.anisotropy=4,o.needsUpdate=!0;let f=so(a,i.names.length),l=new x.BufferGeometry,M=new DataView(d),C=f.ao.length,z=M.getUint32(8,!0);if(M.getUint32(0)!==1179863089||C!==M.getUint32(4,!0)||d.byteLength!==12+20*z)throw Error("Malformed FSH1 chart");let g=new Uint16Array(4*C),v=new Uint16Array(4*C),S=new Uint16Array(d,12);for(let B=0;B<10*z;B+=10){let R=S[B]+65536*S[B+1];if(R>=C||f.info[R*4]!==3)throw Error("Chart outside hand");for(let N=0;N<4;N++)g[4*R+N]=S[B+N+2],v[4*R+N]=S[B+N+6]}l.setAttribute("armChart",new x.Float16BufferAttribute(g,4)),l.setAttribute("digitChart",new x.Float16BufferAttribute(v,4)),l.setAttribute("position",new x.BufferAttribute(f.position,3)),l.setAttribute("normal",new x.BufferAttribute(f.normal,3,!0)),l.setAttribute("uv",new x.Float16BufferAttribute(f.uv,2)),l.setAttribute("info",new x.BufferAttribute(f.info,4)),l.setAttribute("cavity",new x.BufferAttribute(f.ao,1,!0)),l.setIndex(new x.BufferAttribute(f.index,1));let m=i.names.map(()=>new x.Matrix4),w=Co(h,l,m,i),k=i.names.map((B,R)=>/^(?:(?:arm|fore|hand)\.R|(?:digit|mid|tip)[0-3]|thenar|thumb(?:\.tip)?)$/.test(B)?R:-1).filter(B=>B>=0),F=i.names.indexOf("head"),W=0,U=.31,L=new x.Vector3,j=new x.Matrix4,Y=new x.Matrix4;function D(B,R,N,H,$=!1){let he=$?"head":"shoulder";L.set(...B[he]).lerp(new x.Vector3(...R[he]),N);let we=x.MathUtils.smoothstep(H,$?1.04:1.36,$?1.53:1.91)*(1-x.MathUtils.smoothstep(H,2.19,3.33));return j.makeRotationZ(we*W*($?.67:1)),j.premultiply(Y.makeTranslation(L.x,L.y,L.z)).multiply(Y.makeTranslation(-L.x,-L.y,-L.z))}let X=new x.WebGLRenderTarget(1536,1536,{depthTexture:new x.DepthTexture(1536,1536),depthBuffer:!0}),y=Vo.clone(),P=uo(i,Je,Ke),A={...t,viewer:{value:new x.Vector3},eye:{value:new x.Vector3},basis:{value:y},anchor:{value:vt},skin:{value:m},corium:{value:b},glove:{value:p},trayCentre:{value:new x.Vector3},padShadow:{value:Array.from({length:5},()=>new x.Vector3)},portrait:{value:c},frontal:{value:u},linen:{value:o},occlusion:{value:X.depthTexture},shadowPass:{value:0},key:{value:new x.Vector3},sun:{value:new x.Matrix3},palette:{value:i.colors.map(B=>new x.Vector3(...B))},...P.uniforms,rest:{value:0}},I=new x.Mesh(l,new x.ShaderMaterial({uniforms:A,vertexShader:qo(m.length,w),fragmentShader:Go,side:x.DoubleSide}));I.renderOrder=2,I.frustumCulled=!1,n.add(I);let V=Bo(n,A),O=new x.Scene,r=new x.Mesh(l,new x.ShaderMaterial({uniforms:{...A,shadowPass:{value:1}},vertexShader:qo(m.length,w),fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:x.DoubleSide}));r.frustumCulled=!1,O.add(r),Po(f,A,F);let T=Ao(f,A,F),q=new x.Mesh(T,I.material),_=new x.Mesh(T,r.material);q.renderOrder=2,q.frustumCulled=_.frustumCulled=!1,n.add(q),O.add(_);let{socket:K,lashes:ve}=wo(f,F,A),ge=new x.Mesh(K,I.material),xe=new x.Mesh(K,r.material),fe=new x.Mesh(ve,new x.ShaderMaterial({uniforms:A,vertexShader:I.material.vertexShader,fragmentShader:ko,side:x.DoubleSide,transparent:!0,depthWrite:!1,forceSinglePass:!0}));ge.frustumCulled=xe.frustumCulled=fe.frustumCulled=!1,ge.renderOrder=2,fe.renderOrder=3,n.add(ge,fe),O.add(xe);let Me=new x.Matrix3,G=A.headBasis.value.clone().transpose();function J(B){let R=x.MathUtils.clamp(B*i.fps,0,i.frames.length-1);return[i.frames[Math.floor(R)],i.frames[Math.ceil(R)],R%1]}let ye=new x.Vector3(.325,0,.44),de=ye.clone().applyMatrix4(Vo),Q=new x.Vector3,se=new x.Vector3,Ae=new x.Matrix4,Pe=new x.Vector3,Ye=new x.Vector3;function Ue(B,R,N,H,$,he){B.premultiply(D(R,N,H,$,!0)),P.play(B,R,N,H,$,he,W,U)}let Be=(B,R=y)=>(Q.copy(B).applyMatrix4(R),[vt.x+Q.x*vt.z,vt.y-Q.y*vt.z]);function je(B){let[R,N,H]=J(B);return new x.Vector3(...R.grip).lerp(new x.Vector3(...N.grip),H).applyMatrix4(D(R,N,H,B))}return{prepareGaze(B,R){P.frameTime=B,P.visitor=R},frame(B,R,N){let H=.436627+B,$=.261799+R,he=Math.cos(H),we=Math.sin(H),ae=Math.cos($),pe=Math.sin($);y.set(he,we,0,0,-we*pe,he*pe,ae,0,we*ae,-he*ae,pe,0,0,0,0,1),y.setPosition(Q.copy(ye).applyMatrix4(y).negate().add(de)),A.eye.value.set(we*ae,-he*ae,pe);let[be,ie,Ne]=J(N),De=new x.Vector3(...be.tray).lerp(new x.Vector3(...ie.tray),Ne);return{grip:Be(je(N)),tray:Be(De),footL:Be(new x.Vector3(.22,.296,0)),footR:Be(new x.Vector3(.22,-.296,0))}},portrait(B,R,N,H,$){let[he,we,ae]=J(N);for(let Re=0;Re<16;Re++)Ae.elements[Re]=he.skin[F][Re]*(1-ae)+we.skin[F][Re]*ae;Ue(Ae,he,we,ae,N,H);let pe=A.headBasis.value;Pe.set(Math.cos(B)*Math.cos(R),Math.sin(B)*Math.cos(R),Math.sin(R)).applyMatrix3(pe).transformDirection(Ae);let be=Math.atan2(Pe.x,-Pe.y),ie=Math.asin(x.MathUtils.clamp(Pe.z,-1,1)),Ne=this.frame(be-.436627,ie-.261799,N);Ye.set(.031,0,-.011).applyMatrix3(pe).add(A.headOrigin.value).applyMatrix4(Ae);let[De,Ge]=Be(Ye);return $.x=De-.5*$.w,$.y=Ge-.5*$.h,Ne},aim(B,R){return W=x.MathUtils.clamp((B-1060)/1275-(R-710)/2850,-.36,.23),U=Math.sqrt(2*(je(Ke).z+.09)/9.81)*.83,U},socket:je,shadow(B,R,N,H,$,he){let we=t.viewBox.value.z<1350;l.setDrawRange(0,we?f.index.length:f.wide);let[ae,pe,be]=J(R);m.forEach((le,ue)=>{for(let Ve=0;Ve<16;Ve++)le.elements[Ve]=ae.skin[ue][Ve]*(1-be)+pe.skin[ue][Ve]*be});let ie=D(ae,pe,be,R);for(let le of k)m[le].premultiply(ie);w.play(R);let Ne=new x.Vector3(...ae.tray).lerp(new x.Vector3(...pe.tray),be);A.trayCentre.value.copy(Ne),A.padShadow.value.forEach((le,ue)=>le.fromArray(ae.pads,ue*3).lerp(se.fromArray(pe.pads,ue*3),be).applyMatrix4(ie)),V.update(Ne,je(R),R,N,he,we,ae,pe,be,ie),A.rest.value=$*.005*Math.sin(N*1.53),Ue(m[F],ae,pe,be,R,N),Me.setFromMatrix4(m[F]).invert(),A.viewer.value.copy(A.eye.value).applyMatrix3(Me).applyMatrix3(G).normalize();let De=A.key.value.set(.44+H*.44,-.82+.94*H,.42+.37*H).normalize(),Ge=new x.Vector3().crossVectors(new x.Vector3(0,0,1),De).normalize(),Re=new x.Vector3().crossVectors(De,Ge);A.sun.value.set(...Ge.toArray(),...Re.toArray(),...De.toArray()),B.setRenderTarget(X),B.render(O,s),l.setDrawRange(0,f.index.length)}}}import*as E from"../../vendor/three.module.js";var $o=`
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
`,Qo=`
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
`,Ho=`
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
`;async function Lo(e,t){let n=new E.WebGLRenderer({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),s=async w=>{let k=await new E.TextureLoader().loadAsync(w);return k.flipY=!1,k.needsUpdate=!0,k},[a,i,c]=await Promise.all([s("./actor/quay-dusk.webp"),s("./actor/quay-dawn.webp"),fetch("carp.bin").then(w=>w.arrayBuffer())]),[o,d]=new Uint32Array(c,0,2),b=new E.InterleavedBuffer(new Float32Array(c,8,o),9),p=new E.BufferGeometry;["position","normal","detail"].forEach((w,k)=>p.setAttribute(w,new E.InterleavedBufferAttribute(b,3,3*k))),p.setIndex(new E.BufferAttribute(new Uint16Array(c,8+o*4,d),1));let h=new E.Camera,u=new E.Scene,f=new E.Scene,l=new E.WebGLRenderTarget(1,1,{depthBuffer:!0,samples:2}),M={viewBox:{value:new E.Vector4},day:{value:0},clockT:{value:0}},C=t.map((w,k)=>{let F={...M,pose:{value:new E.Vector4},level:{value:0},rise:{value:0},gape:{value:0},beat:{value:0},flex:{value:0},tilt:{value:0},breed:{value:k}},W=new E.Mesh(p,new E.ShaderMaterial({uniforms:F,vertexShader:$o,fragmentShader:Qo,side:E.DoubleSide}));return W.frustumCulled=!1,u.add(W),F}),z=t.map(()=>new E.Vector4),g=Array.from({length:10},()=>new E.Vector4(0,0,-1,0)),v={...M,feet:{value:new E.Vector4},blur:{value:0},shoal:{value:l.texture},waves:{value:g},wake:{value:z},dawn:{value:i},dusk:{value:a}},S=new E.Mesh(new E.PlaneGeometry(2,2),new E.ShaderMaterial({uniforms:v,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Ho}));S.frustumCulled=!1,f.add(S);let m=await Fo(s,M,f,h);return n.setClearColor(0,0),{resize(w,k){n.setSize(w,k,!1),l.setSize(w,k)},frame:m.frame,portrait:m.portrait,prepareGaze:m.prepareGaze,socket:m.socket,aim:m.aim,paint(w,k,F,W,U,L,j,Y){v.feet.value.set(...Y.footR,...Y.footL),v.blur.value=2.05*(1-E.MathUtils.smoothstep(F.w,260,970)),M.clockT.value=w,M.day.value=k,M.viewBox.value.set(F.x,F.y,F.w,F.h),g.forEach((D,X)=>{let y=W[X];y?D.set(y.x,y.y,w-y.start,y.power):D.z=-1}),C.forEach((D,X)=>{let y=t[X];D.pose.value.set(y.x,y.y,y.heading,y.size*(.86+.14*y.depth));let P=y.depth*y.depth*Math.min(1,.12+y.speed/236+.38*y.rise),A=Math.cos(y.heading),I=Math.sin(y.heading);z[X].set(y.x+D.pose.value.w*.45*A,y.y+D.pose.value.w*.288*I,A*P,I*P),D.rise.value=y.rise,D.gape.value=y.gape,D.level.value=y.depth,D.beat.value=y.phase,D.flex.value=y.turn,D.tilt.value=.28*y.turn}),n.setRenderTarget(l),n.render(u,h),m.shadow(n,U,w,k,L,j),n.setRenderTarget(null),n.render(f,h)}}}var oe=e=>document.getElementById(e),Vt=matchMedia("(prefers-reduced-motion: reduce)").matches,Do=document.querySelector(".talk p"),Xe=oe("spray"),Jo=Xe.getContext("2d"),{sin:Le,cos:it,PI:Fe,exp:Ro,atan2:ea,hypot:ja}=Math,Se=Math.random,Ce=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Ot=(e,t,n)=>e+(t-e)*n,me={x:0,y:0,w:1672,h:941},Qt=[[-.2,0,175],[.19,.09,146],[-.29,.12,131],[.27,-.05,138],[.02,.155,141],[-.035,-.104,114],[.395,.12,125]].map(([e,t,n],s)=>({dx:e,dy:t,size:n,heading:s%2?3:0,depth:.52,phase:s*2,turn:0,speed:40,rise:0,gape:0,lastBite:-10})),lt,Z,_e=0,xt=0,re=0,Gt=0,_t=0,te=null,$t=0,Ze=null,We,st=null,At=[],et=[],Pt=[],Ct=[],ke=null,gt=!1;function Uo(){let e=innerWidth,t=innerHeight,n=e/t,s=Ce(n*941,848,1672),a=Math.max(810,s/n);Z={x:Ce(Math.min(826,603+.31*(s-848))-s*.5,0,1672-s),y:n<1?-Math.max(0,63*s/e-34):Math.max(0,(941-a)*.22),w:s,h:a},Object.assign(me,Z);let c=Math.min(devicePixelRatio,Math.sqrt(241e4/(e*t)),2);Xe.width=Math.round(e*c),Xe.height=Math.round(t*c),lt.resize(Xe.width,Xe.height),!Gt&&Qt.forEach((o,d)=>{o.x=ct()+o.dx*Math.min(990,Z.w*.45),o.y=ft()+o.dy*(Z.h<900?445:730),o.heading=ea((ft()-o.y)/.64,ct()-o.x)+.19*it(d)})}function ct(){return Math.min(1097,Z.x+Z.w*.813)}function ft(){return Z.h>1050?Z.h*.596+Z.y*.6:Math.min(Z.h*.776+Z.y,775)}function ta(){if(ke)return;ke=new AudioContext;let e=ke.createBuffer(1,ke.sampleRate*5,ke.sampleRate),t=e.getChannelData(0),n=0;for(let i=0;i<t.length;i++)n=(n+.118*(Se()-.5))*.973,t[i]=n*(.58+.23*Le(4*Fe*i/t.length)+.14*Le(10*Fe*i/t.length));let s=ke.createBufferSource(),a=ke.createGain();s.buffer=e,s.loop=!0,a.gain.value=.14,s.connect(a).connect(ke.destination),s.start()}function jo(e){if(!gt)return;let t=ke.currentTime;for(let n=0;n<3;n++){let s=ke.createOscillator(),a=ke.createGain(),i=340+Se()*715,c=t+n*.044;s.frequency.setValueAtTime(i,c),s.frequency.exponentialRampToValueAtTime(i*1.57,c+.065),a.gain.setValueAtTime(1e-4,c),a.gain.linearRampToValueAtTime(.029*e,c+.006),a.gain.exponentialRampToValueAtTime(1e-4,c+.13),s.connect(a).connect(ke.destination),s.start(c),s.stop(c+.15)}}function Ht(e,t,n){if(At.unshift({x:e,y:t,power:n,start:re}),At.length=Math.min(10,At.length),n>.35){if(jo(n),n<.5)for(let s=0;s<4;s++){let a=s*2.4+Se(),i=5+9*Se();Ct.push({x:e+it(a)*i,y:t+Le(a)*i*.56,start:re,life:.38+Se()*.55,r:1.2+Se()*2.45})}for(let s=0;s<(n>.5?9:4);s++)Pt.push({x:e,y:t,start:re,vx:(Se()-.5)*160,vy:-(35+Se()*145)*n,r:Se()*1.7+.5})}}function dt(e){Do.textContent=e,Vt||Do.animate([{opacity:.15,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],{duration:320})}function Zt(){return{x:ct()+Math.min(46,Z.w*.025),y:ft()}}function Kt([e,t]){let n=Math.max(t>963?Z.x+68:710,Z.x+100);return e=Ce(e,n,Math.max(Z.x+Z.w-44,Math.min(1615,me.x+me.w))),[e,Ce(t,e>1060?428:Math.max(465,575-(e-710)*.25),Z.y+Z.h*(innerWidth<700?.82:.98))]}function oa(e){st=e?.map(Kt)??null,st&&st.length%6===1&&Ht(...st.at(-1),.16)}function Bt(e,t,n=[[e,t]]){let s=Rt(n.map(Kt),29);if([e,t]=s[14],n.length===1&&We.watching()&&Ht(e,t,.22),te&&re-te.start<Je){Ze=[e,t,n],dt("莫急，等我再抓一把。");return}let a=lt.aim(e,t);te={x:e,y:t,start:re,land:re+Ke+a,line:s};let i=_e>.5?["刚出太阳，鱼儿也赶早市。","轻些撒，别惊了水底的小家伙。","这条金背的，天天都来。"]:["往水面瞧，连那条红尾巴也来了。","瞧，它追着灯影游过来了。","再远些，那边还躲着几条。"];te.reply=i[$t++%i.length];let c=n.length>1;dt(c?"好，就照你划的撒。":"让我抓一把，给你瞧瞧。"),oe("feed").lastChild.nodeValue="再撒一把";for(let o=0;o<29;o++){let d=a+.024*Se(),b=Se()*2*Fe,p=Se()*(c?18:68);et.push({x:s[o][0]+p*it(b),y:s[o][1]+.52*p*Le(b),grip:lt.socket(Ke+o*.006),start:re+Ke+o*.006,d,i:o,offset:new Ko(.006*it(o*2.4),.005*Le(o*2.4),55e-5*(o-14)),r:.0022+Se()*.0013,impact:o%7===0})}}function aa(){let e=Jo;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,Xe.width,Xe.height),e.scale(Xe.width/me.w,Xe.height/me.h),e.translate(-me.x,-me.y);let t=st||We.watching()&&(Ze?.[2]?.map(Kt)||te?.line),n=st||Ze?1:te?Ce((te.land-re)*2)*.58:0;if(t&&n&&!document.body.classList.contains("clean")){e.save();let a=me.w/innerWidth;e.lineCap="round",e.lineJoin="round",e.strokeStyle="#ffe9bb",e.fillStyle="#fff7da",e.shadowColor="#ffbb4f",e.shadowBlur=6,e.beginPath();for(let[o,d]of t)e.lineTo(o,d);e.globalAlpha=.62*n,e.lineWidth=1.25*a,e.stroke();let[i,c]=t.at(-1);e.beginPath(),e.ellipse(i,c,14*a,7*a,0,0,Fe*2),e.stroke(),e.globalAlpha=.94*n;for(let[o,d]of Rt(t,17))e.beginPath(),e.arc(o,d,2*a,0,Fe*2),e.fill();e.restore()}Pt=Pt.filter(a=>re-a.start<-.0025*a.vy);for(let a of Pt){let i=re-a.start,c=a.x+i*a.vx,o=a.y+i*(a.vy+400*i);e.fillStyle="#f1fff1",e.globalAlpha=.8,e.beginPath(),e.ellipse(c,o,a.r*.6,a.r*1.4,.4,0,2*Fe),e.fill()}Ct=Ct.filter(a=>re-a.start<a.life),e.save();for(let a of Ct){let i=(re-a.start)/a.life,c=a.x+6*i,o=a.y+1.4*Le(i*4),d=a.r*Ce(i*11)*Ce((1-i)*6);e.globalAlpha=.67*(1-i*i),e.beginPath(),e.ellipse(c,o,d,d*.73,0,0,2*Fe),e.fillStyle="#0b242ac0",e.fill(),e.lineWidth=.48,e.strokeStyle="#f3f7df",e.stroke(),e.fillStyle="#fff9db",e.beginPath(),e.arc(c-d*.29,o-d*.33,d*.32,0,2*Fe),e.fill()}e.restore(),e.globalCompositeOperation="lighter";let s=Ce((me.h-263)/233);for(let a=0;a<55&&s>0;a++){let i=(re*.063+.618*a%1)%1,c=a*423.3%1668+53*Le(a+i*3),o=a*159.7%625-86*i;e.globalAlpha=s*(.15+.39*it(a)**2)*Le(i*Fe)**2;let d=.9+a%4*.57;e.fillStyle="#ffd391",e.beginPath(),e.arc(c,o,d,0,2*Fe),e.fill()}for(let a=0;a<9;a++){let i=(re*.088+.38*a)%1,c=1090+a*59+i*155,o=263-34*i+7*it(a);e.save(),e.translate(c,o),e.scale(1,.124+.15*i);let d=e.createRadialGradient(0,0,0,0,0,140);d.addColorStop(0,"#f0edce"),d.addColorStop(1,"#eaead000"),e.fillStyle=d,e.globalAlpha=(_e*.086+.043)*Le(i*Fe),e.fillRect(-140,-140,280,280),e.restore()}e.globalCompositeOperation="source-over",e.globalAlpha=1}function Io(e){let t=Math.min(.066,(e-Gt)*.001);if(Gt=e,re+=t,We.advance(),_e=Ot(_e,xt,1-Ro(-t*2.94)),Math.abs(xt-_e)<.003&&(_e=xt),Ze&&(!te||re-te.start>=Je)){let p=Ze;Ze=null,Bt(...p)}let n=te?re-te.start:20;te&&te.reply&&n>Ke+.14&&(Ze||dt(te.reply),te.reply=null);let s=Vt?0:Ce((n-1.45)/1.43)*Ce((6-n)/2.4);_t=Ot(_t,s,1-Ro(-t*4));let a=1-_t*(Z.w<1e3?.055:.078);me.w=Z.w*a,me.h=Z.h*a;let i=te?te.x:ct(),c=te?te.y:ft();me.x=Ot(Z.x,i,1-a),me.y=Z.y+(c-Z.y)*(1-a)*(Z.w<1e3?.22:.58),et=et.filter(p=>!p.eaten&&re-p.start<p.d+4),co(Qt,et,re,t,{x:ct(),y:ft(),radius:Math.min(Z.w*.158,301)},Ht),et=et.filter(p=>!p.eaten);let o=Vt?0:Math.max(1-Ce(n*4),Ce((n-Je+.4)*2.5)),d=Math.min(Je,n),b=We.compose(t,Z,lt,d,te);aa(),lt.paint(re,_e,me,At,d,o,et,b),te&&n>7&&(te=null,dt("点一处水面，看看它们往哪儿游。")),requestAnimationFrame(Io)}function St(e){xt=e,oe("dawn").setAttribute("aria-pressed",String(!!e)),oe("dusk").setAttribute("aria-pressed",String(!e)),dt(e?"晨雾还没散，鱼倒是醒了。":"灯一亮，鱼就围过来了。")}async function na(){lt=await Lo(oe("river"),Qt),Uo(),addEventListener("resize",Uo);let e=()=>{We.watching()?Bt(Zt().x+.12*me.w*Le($t*2),Zt().y):Bt(ct()+Math.min(129,Z.w*.075)+41*Le($t*2),ft()-20)};We=fo({canvas:oe("river"),box:me,feed:Bt,period:()=>xt,switchTo:St,now:()=>re,canStart:()=>!Ze&&(!te||re-te.start>=Je),trigger:e,reduced:Vt,pondCenter:Zt,trace:oa,message:dt}),oe("dawn").onclick=()=>{We.stop(),St(1)},oe("dusk").onclick=()=>{We.stop(),St(0)},oe("feed").onclick=()=>{We.stop(),e()},oe("river").onkeydown=n=>{(n.code==="Space"||n.key==="Enter")&&(n.preventDefault(),oe("feed").click())},oe("sound").onclick=async()=>{ta(),gt=!gt,gt?(await ke.resume(),jo(.66)):await ke.suspend(),oe("sound").setAttribute("aria-pressed",String(gt))},document.fullscreenEnabled||(oe("full").style.display="none"),oe("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),document.onfullscreenchange=()=>{oe("full").title=document.fullscreenElement?"退出全屏":"全屏",oe("full").setAttribute("aria-label",oe("full").title)};let t=new URLSearchParams(location.search);t.get("time")==="dawn"&&(_e=1,St(1)),Io(performance.now()),t.has("film")?oe("movie").click():["close","side","macro","pond"].includes(t.get("shot"))&&oe(t.get("shot")).click(),oe("status").hidden=!0}na().catch(e=>{console.error(e),oe("status").textContent="场景未能载入，请使用支持 WebGL 2 的浏览器刷新重试。",oe("status").style.pointerEvents="none"});parent!==window&&(document.querySelector("header a").onclick=e=>{e.preventDefault(),parent.postMessage({riverReturn:document.querySelector("#dusk").getAttribute("aria-pressed")==="true"?1:0},location.origin)});

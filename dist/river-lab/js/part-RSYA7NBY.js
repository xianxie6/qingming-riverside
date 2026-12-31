import{b as Go,c as Zo,d as Xo,e as mt,f as $e,g as co,h as ut,i as fo,k as Ko,m as ho}from"./part-P2W6WUXH.js";import{G as $o,H as Ze,I as ea,J as ta,z as Qo}from"./part-LRDKYV2L.js";var{max:Tt,min:It,sin:Ln,cos:Pr,PI:Rn,exp:Vr}=Math;function Pe(e,s,l){let n=Tt(0,It(1,(l-e)/(s-e)));return n*n*(3-2*n)}var ce=(e,s,l,n,u)=>Pe(s,l,e)*Pe(u,n,e);function qr(){let e,s,l,n=0,u=0,p=-1;return(r,o,c,x)=>{r<p&&(e=s=l=null,n=u=0);let g=It(.091,r-p);p=r,o<.019?e=null:o>=.125&&e==null&&(e=r-g*Tt(0,It(1,(o-.125)/Tt(.001,o-n)))),x<.011?s=null:x>.11&&s==null&&(s=r-g*Tt(0,It(1,(x-.11)/Tt(.001,x-u)))),c<.44?l=null:c>=.878&&l==null&&(l=r),n=o,u=x;let a=e==null?-1:r-e,i=Pe(.019,.132,o),t=s==null?-1:r-s,f=ce(a,.081,.371,.443,.941)*i,d=ce(a,.219,.345,.372,.56)*i,h=ce(a,.288,.731,.92,1.672)*i,b=ce(a,.137,.277,.643,1.316)*i,y=ce(t,.034,.258,.984,1.773)*Pe(.011,.106,x),w=ce(t,1.164,1.763,2.367,4.19),L=l==null?-1:r-l,A=ce(L,.086,.533,.697,1.206),T=Pe(.593,.883,c)*(1-Pe(.887,.993,c)),M=Pe(.697,.997,c),z=(.898*M+.11*A-.135*y+.098*w)*(1-.461*Pe(3.52,5.963,L));return{flinch:f,watch:y,exhale:h,greeting:A,smile:z,lidAge:a,splitAge:t,offerAge:L,blink:.682*d,arch:.653*b+.326*T+.183*w,archAside:-.369*f-.245*h+.153*A,squint:.132*f+.055*y,round:.91*h+.181*y-.241*w,opening:.574*f+.426*T+.84*h+.426*w+.731*ce(L,.799,1.192,1.861,2.912)-.27*y,seal:.142*y+.237*T,air:h+.4*f,asym:.081*A-.091*y,flush:.694*h+.415*y+.111*M,attention:.285*f+.478*T-.074*y}}}function _r(e,s,l,n,u){let p=ce(e,.01,.163,.227,.539),r=ce(e,.024,.318,.51,1.32),o=ce(e,.172,.863,1.562,3.31),c=ce(e,.594,1.152,1.714,2.183),x=Pe(.048,.95,l),g=ce(l,.037,.326,.437,.904),a=ce(u,.022,.163,.31,.574),i=Pe(.328,.963,l),t=Pe(.025,1.608,s)*Pe(.891,.99,u),f=Pe(-.026,.694,s)*Pe(.906,.998,u),d=ce(s,.02,.405,.603,1.244),h=.293*o+.124*n+.748*x+.147*a-.164*g-.453*t;return{back:t,gazeHome:f,warm:o,flare:p,smile:h,assured:g,blink:.46*ce(e,.028,.092,.112,.24),arch:.629*r+.174*o-.186*g+.127*d,archAside:.271*r+.21*o-.082*i,squint:.087*p+.033*g+.047*d,round:-.206*o+.161*g+.137*t,opening:1.072*r-.31*c+.382*a-.591*d+.296*o,seal:.286*g+.338*d,air:.43*r-.327*c,asym:.126*o+.093*d-.048*x,flush:.392*o+.216*n,attention:.62*r-.083*o+.228*g}}function Ir(e,s,l,n,u){let p=Ln(Rn*n),r=l*(1-u),o=ce(s,.064,.357,.731,1.204),c=ce(s,1.397,2.106,2.66,3.521),x=ce(s,1.878,2.569,2.882,3.591),g=ce(s,2.962,3.416,3.478,4.246),a=ce(s,2.547,2.972,3.54,5.476);return{nod:g,finish:c,offer:x,greet:a,smile:.041+.116*o+.222*c+.536*u+.271*a,arch:.166*p+.246*o+.23*x-.164*g,archAside:-.174*p+.127*c-.093*g,squint:.043*r+.05*g,round:.131*r+.146*p+.148*o-.092*a,opening:.314*o-.21*p-.195*r+.24*c-.537*g-.337*a,seal:.114*r+.32*g+.181*p+.134*x,air:.14*o-.1*g,asym:-.049*p+.09*c-.067*g,flush:.153*p+.118*x,attention:.185*p+.171*x}}function Er(e,s){let l=s.events.find(y=>y.key==="call"),n=s.events.find(y=>y.key==="out"),u=l?e-l.t:-1,p=n?e-n.t:-1,r=ce(e,.097,.262,.386,.584),o=ce(e,.492,.637,.795,1.111),c=ce(u,.084,.164,.224,.394),x=ce(u,.351,.573,.724,1.027),g=ce(p,.692,.841,.934,1.174),a=ce(p,.931,1.277,1.862,2.733),i=ce(u,.788,1.092,1.476,2.261),t=ce(e,.044,.29,.603,1.182)+ce(u,.034,.163,.416,1.189),f=Pe(0,.292,u),d=(.794*r+.584*o)*(1-f)+.463*c+.898*x+.136*g,h=ce(u,1.614,2.162,2.791,3.814),b=ce(p,.116,.286,.638,.973);return{voice:Math.min(1,d),round:.584*r-.223*o+.206*c+.568*x+.282*i-.217*a,arch:.26*r+.36*x+.146*h+.293*b,archAside:.104*o+.151*c-.16*i+.217*b,opening:.21*a-.132*i,seal:.446*i+.21*ce(e,.987,1.22,1.321,1.539),air:.192*t-.167*i,asym:.116*r-.071*o+.086*x-.151*a,squint:.036*x+.062*i+.033*h,flush:.526*h+.223*t,attention:.261*x+.124*h+.124*b,turn:.138*r+.19*x-.21*i+.107*h+.193*b-.319*a,pitch:-.033*r-.039*x+.024*i+.052*g-.033*a,look:.13*r-.091*o-.217*i+.117*b-.164*a}}import*as me from"../../vendor/three.module.js";var Et=`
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
`;var{sin:po,cos:Ot,PI:Fn,abs:Ht,min:uo,max:ct,exp:xt,atan2:Bn,hypot:Nn}=Math,dt=Fn*2,Be=(e,s,l)=>new me.Vector3(e,s,l),yt=(e,s,l)=>ct(s,uo(e,l)),ke=(e,s,l)=>{let n=yt((e-s)/(l-s),0,1);return n*n*(3-2*n)},go=new WeakMap;function oa(e){go.get(e)?.()}var aa={tea:14262660,steam:13669493,lantern:14197641,bridge:8870466},Cn=me.ShaderChunk.lights_fragment_begin.replaceAll("RE_Direct( directLight,",`directLight.color *= shadeHyoid(J, directLight.direction);
 RE_Direct( directLight,`);function mo(e,s,l,n,u){let p=e.onBeforeCompile,r=e.customProgramCacheKey(),o=l==="face"||l==="joint"&&s!=="bridge",c=l==="joint"?"hairAtNeck":s==="bridge"?"lockHair":"mix(lockHair,hairAtNeck,kNeck)";e.defines={...e.defines,BOATMAN:s==="bridge"?1:0};let x=new me.Color(aa[s]),g=x.toArray().map(t=>t.toFixed(6)).join(","),a=l==="neck"?"(throatSpace*vec4(transformed,1.)).xyz":"position",i=l==="neck"?"#include <skinning_vertex>":"#include <begin_vertex>";e.customProgramCacheKey=()=>r+"|junction:"+l+"|"+s,e.onBeforeCompile=(t,f)=>{p.call(e,t,f),u&&(t.uniforms.throatSpace=u),t.uniforms.throatBasis=n.basis,t.uniforms.larynx=n.throat;let d=`varying float jawWeight; varying vec3 jawPin,atRest;
`;t.vertexShader=d+`attribute float mergeJaw; attribute vec3 jawAnchor; uniform mat4 throatSpace;
`+t.vertexShader.replace(i,i+`
 jawPin=`+a+`; jawWeight=mergeJaw; atRest=jawAnchor;
`),t.fragmentShader=Et+d+`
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
   `+t.fragmentShader.replace("#include <lights_fragment_begin>",Cn).replace("#include <alphamap_fragment>",`
      #include <alphamap_fragment>
      vec3 J=jawPin*1000.;
      float kNeck=clamp(jawWeight,0.,1.);
      float nuchal=1.-smoothstep(-29.,-9.,J.x);
      float below=1.-smoothstep(-81.,-43.,J.z);
      float forwardNeck=smoothstep(-22.,42.,J.x);
      float grooveLevel=J.z+${s==="bridge"?"79.":"70."}+.191*J.x-.044*abs(J.y);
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
      vec3 colour=vec3(${g})*max(.212,shadowAtNeck+roughSkin+wrinkle+tendon);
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
      ${o?`vec3 flux=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/max(vec3(.044),diffuseColor.rgb);
      float rootOcclusion=${c};
      outgoingLight=mix(outgoingLight,aurSkin(J,flux),aurContact(J)*(1.-rootOcclusion));`:""}
      #include <opaque_fragment>
    `)}}function Un(e,s){let l=new me.BufferGeometry;for(let[n,u]of Object.entries(e.attributes))l.setAttribute(n,u);return l.setIndex(s),l.addGroup(0,s.length,4),l}function na(e,s,l){if(!s||go.has(s))return;let n=l==="tea",u=l==="bridge",p=l==="steam",r=s.parent,o=s.geometry,c=e.geometry,x=c.attributes.position,g=c.attributes.normal,a=n?120:u?76:96,i=n?54:u?6:14,t=a*2,f=u?21:n?28:26,d=i*(a+1),h=d+a,b=o.index.array,y=o.attributes.position,w=o.attributes.normal,L=new Float32Array(x.count),A=new me.BufferAttribute(new Float32Array(x.count*3),3);c.setAttribute("jawAnchor",A);for(let O=0;O<=h;O++)L[O]=ke(Math.floor(O/(a+1)),i-(n?8:u?2:3),i);c.setAttribute("mergeJaw",new me.BufferAttribute(L,1));let T=c.index.array,M=[],z=[];for(let O of c.groups.length?c.groups:[{start:0,count:T.length,materialIndex:0}]){let J=M.length;for(let H=O.start;H<O.start+O.count;H+=3){let W=T[H],Q=T[H+1],le=T[H+2];(!n||O.materialIndex===3)&&ct(W,Q,le)>h||M.push(W,Q,le)}M.length>J&&z.push([J,M.length-J,O.materialIndex])}c.clearGroups();for(let O of z)c.addGroup(...O);c.setIndex(M);let m=n?e.material[3]:e.material,B={basis:{value:new me.Matrix3},throat:{value:Be()}},U={value:new me.Matrix4};mo(m,l,"neck",B,U);let D=n?-.008:u?-.004:-.002,k=n?.053:u?.062:.057,S=u?.058:n?.0489:.05,R=n?.128:p?.041:.026,j=new Float32Array(y.count),v=new Float64Array(y.count);for(let O=0;O<y.count;O++){let J=(y.getX(O)-D)/k,H=y.getY(O)/S,W=Nn(J,H),Q=J/ct(W,1e-6),le=u?.081*ke(Q,.53,-.21)+.061*ke(Q,-.07,-.79)+.043*ke(Q,.51,1):.118*ke(Q,.55,-.12)+.108*ke(Q,-.07,-.72)+R*ke(Q,.54,1);v[O]=ct(W-1-le,(y.getZ(O)+.012)*28),j[O]=1-ke(v[O],.042,.35)}let F=new Map,C=[],q=[],V=[],N=Be(),P=Be(),_=Be(),Y=(O,J=O,H=0)=>{if(O>J){let xe=O;O=J,J=xe,H=1-H}let W=65536*O+J;if(F.has(W))return F.get(W);let Q=C.length,le=O===J;return N.fromBufferAttribute(y,O).lerp(P.fromBufferAttribute(y,J),H),C.push({a:O,b:J,s:H,id:Q,outer:le,angle:(Bn(N.y/S,(N.x-D)/k)+dt)%dt}),F.set(W,Q),le&&(j[O]=1),Q};for(let O=0;O<b.length;O+=3){let J=b[O],H=b[O+1],W=b[O+2],Q=(v[J]>=0)+(v[H]>=0)+(v[W]>=0);if(Q===3){q.push(J,H,W);continue}if(Q===0)continue;let le=[],xe=[J,H,W,J];for(let Fe=0;Fe<3;Fe++){let ze=xe[Fe],Me=xe[Fe+1];v[ze]>=0&&le.push(Y(ze)),v[ze]>=0!=v[Me]>=0&&le.push(Y(ze,Me,v[ze]/(v[ze]-v[Me])))}for(let Fe=1;Fe<le.length-1;Fe++)V.push(le[0],le[Fe],le[Fe+1])}let E=Un(o,q);E.setAttribute("mergeJaw",new me.BufferAttribute(j,1)),E.setAttribute("jawAnchor",o.attributes.features),E.boundingSphere=o.boundingSphere?.clone()??null,s.geometry=E,mo(s.material,l,"face",B);let I=C.filter(O=>!O.outer).sort((O,J)=>O.angle-J.angle),G=C.length,Z=I.length;if(Z<120||Z>1750)throw Error("Bad jaw cut "+Z);let K=(O,J)=>G+O*t+(J+t)%t;for(let O=0,J=0,H=0;O<Z+t;O++){let W=I[J%Z].id,Q=K(0,H);J<Z&&(H>=t||(J===Z-1?dt+I[0].angle:I[J+1].angle)<(H+1)*dt/t)?(V.push(W,Q,I[(J+1)%Z].id),J++):(V.push(W,Q,K(0,H+1)),H++)}for(let O=0;O<f-1;O++)for(let J=0;J<t;J++){let H=K(O,J),W=K(O,J+1),Q=K(O+1,J),le=K(O+1,J+1);V.push(H,Q,W,Q,le,W)}let ee=G+t*f,oe=new me.BufferGeometry,$=new me.BufferAttribute(new Float32Array(ee*3),3),se=new me.BufferAttribute(new Float32Array(ee*3),3),ae=new me.BufferAttribute(new Float32Array(ee*2),2),te=new me.BufferAttribute(new Float32Array(ee).fill(1),1),be=new me.BufferAttribute(new Float32Array(ee*3),3);oe.setAttribute("jawAnchor",be),oe.setIndex(V),oe.setAttribute("position",$),oe.setAttribute("normal",se),oe.setAttribute("uv",ae),oe.setAttribute("mergeJaw",te);let ie=new me.MeshStandardMaterial({side:me.DoubleSide,roughness:.598,color:aa[l]});ie.name="颌下 · 颈侧",mo(ie,l,"joint",B);let pe=new me.Mesh(oe,ie);pe.name="耳下 · 颈线",r.add(pe),pe.frustumCulled=!1,pe.castShadow=!0,pe.receiveShadow=!0;let fe=new me.Matrix3,he=Array.from({length:t},(O,J)=>{let H=dt*J/t,W=0;for(;W<Z&&I[W].angle<H;)W++;let Q=I[W%Z],le=I[(W+Z-1)%Z],xe=le.angle-(W===0?dt:0),Fe=Q.angle+(W===Z?dt:0),ze=(H-xe)/(Fe-xe),Me=ke(Ot(H),-.4,.72),ue=xt(-(((Ht(po(H))-.746)/.235)**2))*ke(Ot(H),.11,-.366),Ge=xt(-(((Ht(po(H))-.841)/.181)**2))*ke(Ot(H),-.26,.214);return[le.id,Q.id,ze,d+(J>>1),J%2*.5,Me,Ot(H),po(H),ue,Ge]}),Te=new Float64Array(f),Se=Array.from({length:f},(O,J)=>{let H=(J+1)/f,W=H*(.6+.4*H*(2-H)),Q=1-W;Te[J]=uo(ke(W,0,.315),ke(W,1,.698));let le=16*W*W*Q*Q,xe=ke(W,.49,.957);return[Q**3,3*Q*Q*W,3*Q*W*W,W**3,le,xt(-(((W-.66)/.314)**2))*le,xe]}),de=Be(),ve=Be(),Re=Be(),Oe=Be(),Ue=Be(),ft=Be(),bt=Be(),_e=Be(),Je=Be(),He=Be(),kt=Be(),We=Be(),ht=Be(),Dt=Be(),fn=O=>(n&&e.applyBoneTransform(O.id,O),O.applyMatrix4(U.value)),st=(O,J)=>(J.fromBufferAttribute(x,O),J.id=O,fn(J)),Vo=new Float32Array(t*3),Pt=new Float32Array(t*3);function qo(O,J,H){let W=$.array,Q=O*3,le=0,xe=0,Fe=0;for(let ue=-J;ue<=J;ue++){let Ge=Q+(ue+t)%t*3;le+=W[Ge],xe+=W[Ge+1],Fe+=W[Ge+2]}let ze=H/(1+2*J),Me=1-H;for(let ue=0;ue<t;ue++){let Ge=3*ue+Q,St=3*((ue+t-J)%t)+Q,At=3*((ue+J+1)%t)+Q;Pt[3*ue]=le*ze+W[Ge]*Me,Pt[3*ue+1]=xe*ze+W[Ge+1]*Me,Pt[3*ue+2]=Fe*ze+W[Ge+2]*Me,le+=W[At]-W[St],xe+=W[At+1]-W[St+1],Fe+=W[At+2]-W[St+2]}W.set(Pt,Q)}function _o(){r.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!0,!1),U.value.copy(r.matrixWorld).invert(),B.basis.value.setFromMatrix4(U.value),U.value.multiply(e.matrixWorld);let O=B.throat.value.set(0,0,0);for(let H=0;H<8;H++)O.add(st(d+Math.round(a*H/8),N));O.multiplyScalar(125),fe.getNormalMatrix(U.value);for(let{a:H,b:W,s:Q,id:le}of C)N.fromBufferAttribute(y,H).lerp(P.fromBufferAttribute(y,W),Q),$.setXYZ(le,N.x,N.y,N.z);for(let H=0;H<t;H++){let[W,Q,le,xe,Fe,ze,Me,ue,Ge,St]=he[H];de.fromBufferAttribute($,W).lerp(N.fromBufferAttribute($,Q),le);let At=no(W,Ue),hn=no(Q,ft);ve.lerpVectors(At,hn,le).normalize(),Re.copy(st(xe,N)).lerp(st(xe+1,P),Fe);let Eo=a+1;bt.copy(st(xe-Eo,N)).lerp(st(xe+1-Eo,P),Fe),Dt.subVectors(Re,bt).normalize();let pn=xe===d?h-1:xe-1;Ue.copy(st(xe+1,N)).sub(st(pn,P)),Oe.crossVectors(Ue,Dt).normalize(),Oe.toArray(Vo,3*H),ht.subVectors(Re,de);let vt=ct(.009,ht.length()),mn=u?yt(vt*.367,.0025,.028):yt(vt*(.386+.024*ke(Me,.17,-.68)),.003,.032);Je.copy(ht).addScaledVector(ve,-ht.dot(ve));let ro=ke(Me,.294,-.38);if(u){We.set(-ue,Me,0).cross(ve).normalize(),Je.addScaledVector(We,vt*(1.023+.392*ze)).normalize(),ro>0&&Je.lerp(We.set(-.039,-.159*ue,-1).normalize(),.21*ro).normalize();let pt=ke(ht.x,-.014,.012)*ke(Me,-.48,.51);pt>0&&Je.lerp(We.set(-.34*Me,-.39*ue,-1).normalize(),pt).normalize()}else We.set(-ue,Me,0).cross(ve).normalize(),Je.addScaledVector(We,vt*(1.1+.48*ze)).normalize();Ue.copy(de).addScaledVector(Je,mn),_e.copy(Dt);let un=yt(.355*vt,.0023,.0258),dn=ke(-ht.z,.006,.032);ze>.01&&_e.lerp(We.copy(ht).normalize().negate(),.61*(1-dn)*ze).normalize(),ft.copy(Re).addScaledVector(_e,un);let gn=n?.00128:u?.00146:.00167,bn=yt(Dt.y,-.56,.56),Oo=ct(-1,uo(1,O.y*.062)),vn=xt(-(((Ht(ue)-.733)/.253)**2))*ke(Me,-.196,.41),xn=(94e-5-8e-4*Oo*ue)*vn+52e-5*Ge,yn=n?.00126:u?.00197:.00155,Vt=ke(vt,.009,.033),wn=yt(O.x*26e-6,-.001,.001);for(let pt=0;pt<f;pt++){let[so,io,qt,lo,_t,kn,Sn]=Se[pt],An=K(pt,H),Ho=_t*(xn-yn*(.83+.23*ze)*(.443+.557*Vt)+52e-5*bn*ue)+kn*94e-5*St-gn*qt*(1-Sn)*Vt,Tn=_t*((u?.00111:.00121)+wn)*ro;if(He.set(de.x*so+Ue.x*io+ft.x*qt+Re.x*lo+Me*Ho-Tn,de.y*so+Ue.y*io+ft.y*qt+Re.y*lo+ue*Ho,de.z*so+Ue.z*io+ft.z*qt+Re.z*lo+_t*74e-5*ze*Vt),u){let zn=He.x*1e3,Mn=He.z*1e3,Yo=zn+26.6+.529*(Mn+58),Jo=xt(-((Yo/12.8)**2))-.47*xt(-(((Yo+14)/10.1)**2)),Wo=.00167*_t*Vt*ke(Ht(ue),.32,.79)*(.991-.477*Oo*ue);He.x+=.84*Me*Wo*Jo,He.y+=ue*Wo*Jo}$.setXYZ(An,He.x,He.y,He.z)}}for(let H=0;H<f-1;H++){let W=Te[H];qo(K(H,0),ct(3,Math.round(t*.032)),.946*W),qo(K(H,0),ct(2,Math.round(t*.026)),.838*W)}$.needsUpdate=!0,Ze(oe);let J=(H,W)=>se.setXYZ(H,W.x,W.y,W.z);for(let H=0;H<G;H++)J(H,no(H,Ue));for(let H=0;H<t;H++){let[W,Q,le]=he[H],xe=K(0,H);kt.fromBufferAttribute(se,W).lerp(We.fromBufferAttribute(se,Q),le),We.fromBufferAttribute(se,xe),J(xe,kt.lerp(We,.467).normalize()),J(K(f-1,H),We.fromArray(Vo,3*H))}se.needsUpdate=!0}function no(O,J){let H=C[O];return J.fromBufferAttribute(w,H.a).lerp(_.fromBufferAttribute(w,H.b),H.s).normalize()}for(let O=0;O<t;O++)for(let J=0;J<f;J++)ae.setXY(K(J,O),O/t,J/f);pe.userData.rings={count:G,M:f,N:t,K:a,j0:d};let Io=!1;go.set(s,()=>{if(_o(),Io||st(d,N).lengthSq()>.0841)return;be.copyArray($.array);let O=o.attributes.features;for(let{a:J,b:H,s:W,id:Q}of C)N.fromBufferAttribute(O,J).lerp(P.fromBufferAttribute(O,H),W),be.setXYZ(Q,N.x,N.y,N.z);for(let J=0;J<=h;J++)st(J,N),A.setXYZ(J,N.x,N.y,N.z);Io=be.needsUpdate=A.needsUpdate=!0}),_o()}import*as Yt from"../../vendor/three.module.js";function ra(e,s,l,n=32.05,u=!1){let p=l?new Yt.Matrix4().fromArray(l).invert():null,r=n>42,o=e.onBeforeCompile,c=e.customProgramCacheKey();if(s){let x=s.geometry.attributes.position,g=new Float32Array(x.array);for(let a=1;a<g.length;a+=3)g[a]-=n;s.geometry.setAttribute("skinBind",new Yt.BufferAttribute(g,3))}e.customProgramCacheKey=()=>c+"|skinline|"+(p?"cha":u?"younger":r?"salt":"woven"),e.onBeforeCompile=(x,g)=>{o.call(e,x,g),p&&(x.uniforms.toShirt={value:p}),x.vertexShader=(p?"uniform mat4 toShirt;":"attribute vec3 skinBind;")+`varying vec3 neckline;
`+x.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       neckline=${p?"(toShirt*vec4(position,1.)).yzx*100.-vec3(0.,47.53,0.)":"skinBind"};
      `),x.fragmentShader=`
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
  `+x.fragmentShader.replace("#include <color_fragment>",`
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
  `)}}import*as Ne from"../../vendor/three.module.js";import*as et from"../../vendor/three.module.js";var{abs:vo,sin:ia,cos:la,PI:xo,exp:jn,min:wt,max:Jt,floor:Dn}=Math,sa=e=>jn(-e*e),zt=(e,s,l)=>{let n=Jt(0,wt(1,(l-e)/(s-e)));return n*n*(3-2*n)},bo=new Map,Ye=144;function Pn(e,s){let l=e.geometry,n=l.attributes.position.array,u=l.index.array,p=s+":"+n.length;if(bo.has(p))return bo.get(p);let r=s===4,o=new Float32Array(Ye*4);function c(g,a){let i=20;for(let t=0;t<u.length;t+=3){let f=3*u[t],d=3*u[t+1],h=3*u[t+2];if(n[f+1]>2&&n[d+1]>2&&n[h+1]>2)continue;let b=n[d]-n[f],y=n[d+2]-n[f+2],w=n[h]-n[f],L=n[h+2]-n[f+2],A=b*L-y*w;if(vo(A)<1e-6)continue;let T=g-n[f],M=a-n[f+2],z=(L*T-w*M)/A;if(z<0||z>1)continue;let m=(b*M-y*T)/A;m<0||z+m>1||(i=wt(i,(1-z-m)*n[f+1]+z*n[d+1]+m*n[h+1]))}return i}for(let g=0;g<Ye;g++){let a=g*xo*2/Ye,i=ia(a),t=la(a),f=.62+.38*vo(i),d=zt(-.22,.92,t),h=(r?5.18:s===2?5.809:5.94)+.32*f-.653*d,b=r?-.842:-.869,y=c(h*i,b+h*t);for(;y>1.3&&h>4.607;)h-=.319,y=c(h*i,b+h*t);let w=c((h-.61)*i,b+(h-.61)*t);if(y>1.3||w>1.3)throw Error("Open profile "+p+" at "+g);o[4*g]=h*i,o[4*g+1]=y+.304,o[4*g+2]=b+h*t,o[4*g+3]=wt(1.34,Jt(-.37,(y-w)/.61))}let x=o.slice();for(let g=0;g<Ye;g++)for(let a=0;a<4;a++){let i=t=>x[4*((g+t+Ye)%Ye)+a];o[4*g+a]=.34*i(0)+.225*(i(-1)+i(1))+.105*(i(-2)+i(2))}return bo.set(p,o),o}function ca(e,s,l=!1){let n=e.children.find(z=>z.userData.acting);if(!n)return null;let u=n.userData.profileId,p=Pn(n,u),r=s.geometry,o=r.attributes.position.array,c=l?26:76,x=l?r.userData.skinRows[0][0]:0,g=l?2:6,a=l?9:34,i=l?(z,m)=>3*(x+11*m+z):(z,m)=>3*(x+z*77+m),t=new et.Vector3,f=new et.Vector3,d=new et.Vector3,h=new et.Vector3,b=new et.Vector3,y=new et.Vector3,w=new et.Quaternion,L=new et.Vector3,A=!1,T=n.userData.cervical={rays:Ye,coverage:c,joining:0},M=[];for(let z=g+1;z<=a;z++){let m=(z-g)/(a-g),B=1-m;M.push([m,B*B*B,3*B*B*m,3*B*m*m,m*m*m,16*m*m*B*B,4*m*B*(1.33-2*m)])}return(z,m,B,U,D=0)=>{w.copy(e.quaternion);let k=-.804*e.rotation.y*Ye/(xo*2),S=100;for(let R=0;R<c;R++){let j=R*2*xo/c,v=ia(j),F=la(j),C=R*Ye/c+k+2*Ye,q=Dn(C),V=C-q,N=q%Ye*4,P=(q+1)%Ye*4,_=te=>p[N+te]+(p[P+te]-p[N+te])*V;t.fromArray(o,i(g,R)),h.set(_(0),_(1),_(2));let Y=_(3),E=zt(.03,.91,F),I=zt(.22,-.93,F),G=vo(v),Z=z*v,K=sa((G-.706)/.243)*zt(-.42,.39,F),ee=sa((G-.325)/.297)*E;b.set(h.x*.165,Y,(h.z+.855)*.165).normalize().applyQuaternion(w),h.applyQuaternion(w).add(e.position);let oe=h.y-t.y,$=Jt(.06,oe);S=wt(S,oe),y.subVectors(h,t);let se=wt(2.083,.371*y.length());if(d.copy(h).addScaledVector(b,-se),d.y=Jt(t.y+.162*$,wt(h.y+.136,d.y)),f.set(t.x*(.842+.027*Z),t.y+.337*$,(t.z-1.916)*(.829+.046*m)+1.916),f.x+=.165*z-.32*B,f.z+=.327*m-.183*E-.217*I,oe<2.18){let te=zt(2.18,.43,oe);f.lerp(L.copy(t).lerp(h,.32),.786*te),d.lerp(L.copy(t).lerp(h,.73),.712*te)}let ae=(u===4?-.283:u===2?-.133:-.182)+(.181-.127*Z)*K+(.066+.092*D)*E-.108*ee+.024*U+.047*I;for(let te=g+1;te<=a;te++){let[,be,ie,pe,fe,he,Te]=M[te-g-1],Se=i(te,R),de=he*ae+.094*Te*K;o[Se]=be*t.x+ie*f.x+pe*d.x+fe*h.x+v*de,o[Se+1]=be*t.y+ie*f.y+pe*d.y+fe*h.y+he*(.167*D*E+.094*B*v+.034*U),o[Se+2]=be*t.z+ie*f.z+pe*d.z+fe*h.z+F*de-he*.129*I}}for(let R=g;R<=a;R++){let j=i(R,0),v=i(R,c);o[v]=o[j],o[v+1]=o[j+1],o[v+2]=o[j+2]}if(!A&&r.attributes.skinBind){let R=r.attributes.skinBind;for(let j=g;j<=a;j++)for(let v=0;v<=c;v++){let F=i(j,v);R.setXYZ(F/3,o[F],o[F+1]-47.83,o[F+2])}R.needsUpdate=!0,A=!0}T.joining=S}}var{sin:Xe,cos:Wt,exp:Vn,abs:yo,sqrt:Xr,min:qn,max:_n}=Math,Ke=(e,s,l)=>{let n=_n(0,qn(1,(l-e)/(s-e)));return n*n*(3-2*n)},Ve=e=>Vn(-e*e),je=(e,s)=>Ve(e/s)-.68*Ve((e+.98*s)/(.72*s));function wo(e,s,l,n){let u=e==="bridge",p=e==="lantern",r=l-(u?47:30.59),o=u?1.13:1,c=yo(s)/o,x=Ke(-11,-1.5,r),g=Ke(8.8,3.54,c),a=Ke(-2.04,6.25,n),i=.105*s-.095*Xe(.62*s),t=Ve((s+.34)/4.36)*a;return x*g*(.23+.28*a+(p?1.07:u?.91:.926)*t+.19*i)}function Kr(e,s,l=0){let n=s==="bridge",u=s==="lantern",p=e,r=new Float32Array(p.length*2),o=u?1.068:n?.946:1,c=n?47.04:30.52,x=n?1.16:1;for(let g=0;g<p.length;g+=3){let a=p[g],i=p[g+1],t=p[g+2];if(i<-19||i>c+6)continue;let f=a>0?1:-1,d=yo(a)/x,h=(i-c)/x,b=Ke(1.27,6.73,yo(t)),y=Ke(-3,4,t),w=.32*f+.17*Xe(l),L=Ke(-.37,-4.16,h)*Ke(-17,-8,i),A=Ve((h+4.37)/5.1),T=.21*Xe(.661*a-.396*h+.62*f),M=A*Ve((d-13.62)/3.87),z=Ve((h+1.68)/4.63)*Ve((d-8.89)/3.094),m=Ve((d-5.32+.393*h)/3.3)*Ve((h+6)/7.6)*y,B=(.213*Xe(.836*h+.18*a+T)+.086*Wt(1.457*h-.48*a))*(.45+.5*b),U=Ve((d-11.62)/4.64)*Ve((h+10.92)/8.165),D=h+8.78-.537*(d-9)+.067*(d-12)*(d-12)+.37*f+T,k=h+13.16-.763*(d-11.32)+.071*(d-11.32)**2+1.58*w-.54*Xe(.55*d),S=.51*je(D,1.216)+.38*je(k,1.51)+.2*je(k+3.27+.27*d,.967),R=Ve((d-8.87)/5.81)*Ve((i-9.4)/6.29)*Ke(1.48,7.51,i),j=i-10.73+.537*(d-6.71)-.53*Wt(.46*d)+1.237*w,v=.52*je(j,1.273)+.39*je(j+3.917-.28*d,.831)+.34*je(d+.29*i-14.87+T,1.09),F=a+.457*h+.031*h*h-.38*Xe(.68*h)+1.14,C=.24*je(.81*a-.93*h-7.19+.264*Xe(a*.72),.899)+.223*je(F,1.24)+.104*Xe(.64*a+1.18*h),q=Ve((h+13.22)/10.24)*Ke(1.43,8.88,d)*(.42*je(d+.184*h-6.71+T,1.387)+.321*je(d-.32*h-16.65+.31*Xe(h*.64),1.147)),V=.88*U*S+.92*R*v+m*C+(1-y)*q,N=b*(t<0?-1:1),P=wo(s,a,i,t);p[g+1]+=.61*M-.62*z-P+m*B+.122*f*M,p[g]+=(.27*M-.163*z)*f+.148*U*Xe(.743*h+.256*a),p[g+2]+=N*o*(V*L+.109*M)+y*m*.13*Wt(1.073*h-.34*d);let _=g*2;r[_]=z+.55*M,r[_+1]=Ke(-10,-1.9,h)*Ve((d-4.3)/4.58),r[_+2]=U*N*o*(.47*je(k-1.331,1.324)-.35*je(D,1.26)+.24*je(k+2.33,1.19)),r[_+3]=N*(m*(.244*Xe(1.071*h+.332*a)+.173*Wt(2.138*h+.694*a))+.364*R*v),r[_+4]=N*(U*(.283*je(D+1.37,1.573)+.237*je(k-1.63,1.341))+R*.32*je(j-1.284,1.31)),r[_+5]=Ke(-4.18,4.18,a)}return r}function Qr(e,s,l,n,u,p,r,o,c,x){for(let g=0,a=0;g<s.length;g+=3,a+=6){let i=e[a+5],t=e[a],f=e[a+1],d=l+(n-l)*i,h=c+(x-c)*i,b=(i-.5)*2*r;s[g]+=f*(.461*u-.812*r)+t*(.224*u+.129*h),s[g+1]+=f*(.082*o+.281*b-.173*p+.145*d)+t*(.403*d+.104*o+.198*h+.421*b),s[g+2]+=f*(.226*p-.367*(i-.5)*u+.086*o)+t*(.235*d+.172*p+.134*h)+e[a+2]*(1.162*d+.139*p)+e[a+3]*(.782*o+.243*p+.5*h)+e[a+4]*h}}var{abs:fa,exp:ha,sin:Mt,cos:ko,tanh:In,max:En,min:On}=Math,tt=(e,s,l)=>{let n=En(0,On(1,(l-e)/(s-e)));return n*n*(3-2*n)},ot=e=>ha(-e*e);function pa(e,s){let l={turn:0,tilt:0,nod:0,air:0,voice:0};e.parent.userData.nape=l;let n=s==="bridge",u=NaN,p=0,r=0,o=0,c=0;return(x=0,g=0,a=0)=>{let i=e.rotation,t=x-u,f=t<0||t>.213||!Number.isFinite(t)?1:1-ha(-12.68*t);p+=(i.y-p)*f,r+=(i.x-r)*f,o+=(i.z-o)*f,c+=(g-c)*(f*.76+.24*(f===1));let d=l.turn=.71*p+.29*i.y,h=l.nod=.64*r+.36*i.x,b=l.tilt=.69*o+.31*i.z;l.voice=c;let y=l.air=Mt((n?1.473:1.63)*x-.392+.104*ko(.713*x))-.34*c,w=In((i.y-p)*3.1);return u=x,e.position.x=.934*Mt(d)-2.93*Mt(b)-.173*w+.174*a,e.position.y=e.position.y+(n?.378:.543)+.124*y-.641*(1-ko(h*1.25))-.099*c-.138*fa(a),e.position.z+=.76*Mt(h)-.373+.076*y+.156*(i.x-r),l}}function ma(e,s,l,n){let u=e.geometry.attributes.position.array,p=n==="bridge",r=p?47:30.59,o=p?1.134:1,c=p?77:97,x=new Float32Array(u.length*2),g=l?p?6:14:34,a=Math.min(u.length,(g+1)*c*3);for(let i=0;i<a;i+=3){let t=u[i],f=u[i+1],d=u[i+2],h=fa(t),b=f-r,y=i/3%c*Math.PI*2/(c-1),w=ko(y),L=Mt(y),A=tt(-.05,.91,w),T=.641+.237*b,M=tt(3.83,.36,b),z=tt(-3.18,-.13,b),m=ot((h/o-1.063-.344*b)/.922)*A,B=ot((h/o-2.45-.35*b)/1.216)*A,U=.212*ot((t-.09)/1.01)*ot((b-.613)/1.74)*A,D=ot((h/o-.62-T)/.871)*A,k=tt(9,2.8,b),S=p?.224:.343,R=p?.213*A*ot(t/1.04)*ot((b-2.21)/1.28):0,j=k*(.083*m-.064*B-.616*U+.033*D+.198*M-S*z*(.68+.574*A)*tt(-.391,1.59,b)+.054*ot((b-1)/2.18)*L)+R;u[i]+=L*j,u[i+1]-=wo(n,t,f,d)*tt(p?7.73:6.29,1.424,b),u[i+2]+=w*j-.249*tt(-.376,1.773,b)*A*k;let v=2*i;x[v]=L,x[v+1]=w,x[v+2]=k*z*(.082*m+.056*D),x[v+3]=tt(10.21,4.16,b)*tt(-2.9,.17,b),x[v+4]=tt(-2.4,3.29,b),x[v+5]=A*ot(t/1.439)*ot((b-2.76)/2.28)}return(i,t)=>{let{nod:f,tilt:d,turn:h,voice:b,air:y}=t,w=.417*h-.892*d;for(let L=0,A=0;L<a;L+=3,A+=6){let T=x[A+3],M=x[A+4],z=x[A],m=x[A+1],B=x[A+5]*b,U=x[A+2]*(.25-1.14*z*h+.48*f),D=.109*(y+.94*b)*M*T;i[L]+=T*w*(.29+.54*M)+z*(U+D*.47),i[L+1]+=T*(.072*y-.138*f+.443*z*d)+.354*B,i[L+2]+=T*(.323*f-.286*z*h+.063*y)+m*(U+D*.4)+.113*B}}}var So=`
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
}`,ua=`
   vec4 rearHair=nape(skull);
   float rear=rearHair.w;
   float warm=(1.-smoothstep(-.035,.008,skull.x))*(1.-smoothstep(-.037,-.017,skull.z));
   face=mix(face,vec3(.297,.145,.091),warm*.82);
   face=mix(face,rearHair.rgb,rear);
`;function is(e,s,l=32.05,n=42.48){let u=e.material,p=u.onBeforeCompile,r={value:new Ne.Matrix4};e.onBeforeRender=()=>r.value.copy(s.matrix).invert(),u.onBeforeCompile=(w,L)=>{p.call(u,w,L),w.uniforms.faceSpace=r,w.vertexShader=`uniform mat4 faceSpace;varying vec3 occiput;
`+w.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     occiput=(faceSpace*vec4(position,1.)).zxy*.01;
   `),w.fragmentShader=So+`varying vec3 occiput;
`+w.fragmentShader.replace("#include <color_fragment>",`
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
   `)},u.customProgramCacheKey=()=>p.toString()+"|nape";let o=s.getObjectByName("BakerFace")||s.getObjectByName("CrewFace");ra(u,e,null,l,!o);let c=o?.userData.role||"bridge",x=pa(s,c),g=ma(e,l,o,c),a=o?null:ca(s,e);o&&na(e,o,c);let i=e.geometry,t=i.attributes.position,f=t.array.slice(),d=t.count,h=new Float32Array(d),b=new Ne.Vector3,y=new Ne.Matrix4;for(let w=0;w<d;w++)h[w]=.828*Ne.MathUtils.smoothstep(f[3*w+1],l-1.32,n);return(w,L,A)=>{let T=x(w,L,A);s.updateMatrix(),r.value.copy(s.matrix).invert(),y.makeTranslation(-s.position.x,-s.position.y,-s.position.z).premultiply(s.matrix);let M=t.array;M.set(f);for(let z=0;z<d;z++){let m=h[z];if(!m)continue;let B=z*3;b.fromArray(f,B).applyMatrix4(y),M[B]=f[B]+(b.x-f[B])*m,M[B+1]=f[B+1]+(b.y-f[B+1])*m,M[B+2]=f[B+2]+(b.z-f[B+2])*m}g(M,T),a?.(T.turn,T.nod,T.tilt,T.air,T.voice),t.needsUpdate=!0,Ze(i),$o(i)}}function Hn(e,s){let l=e.attributes.position,n=s.clone().invert(),u=new Ne.Vector3,p=new Float32Array(23547),r=new Float32Array(l.count*3),o=e.groups.find(c=>c.materialIndex===4);for(let c=o.start;c<o.start+o.count;c++){let x=e.index.getX(c);r[x*3]===0&&(u.fromBufferAttribute(l,x).applyMatrix4(n),r[3*x]=u.x,r[3*x+1]=u.y*1e3+70,r[3*x+2]=u.z*1e3+68)}for(let c=o.start;c<o.start+o.count;c+=3){let x=3*e.index.getX(c),g=3*e.index.getX(c+1),a=3*e.index.getX(c+2);if(r[x]>-.005&&r[g]>-.005&&r[a]>-.005)continue;let i=r[x+1],t=r[x+2],f=r[g+1],d=r[g+2],h=r[a+1],b=r[a+2],y=f-i,w=d-t,L=h-i,A=b-t,T=y*A-w*L;if(Math.abs(T)<1e-7)continue;let M=Math.max(0,Math.ceil(Math.min(i,f,h))),z=Math.min(140,Math.floor(Math.max(i,f,h))),m=Math.max(0,Math.ceil(Math.min(t,d,b))),B=Math.min(166,Math.floor(Math.max(t,d,b)));for(let U=m;U<=B;U++)for(let D=M;D<=z;D++){let k=((D-i)*A-(U-t)*L)/T,S=((U-t)*y-(D-i)*w)/T;if(k<0||S<0||k+S>1)continue;let R=(1-k-S)*r[x]+k*r[g]+S*r[a],j=U*141+D;R<p[j]&&(p[j]=R)}}return(c,x)=>{let g=c*1e3+70,a=x*1e3+68,i=g|0,t=a|0,f=i+t*141,d=p[f],h=p[f+1],b=p[f+141],y=p[f+142];return!d||!h||!b||!y?0:(d+(h-d)*(g-i))*(1-a+t)+(b+(y-b)*(g-i))*(a-t)}}function ls(e,s,l){let n=Hn(s,l),u=[],p=[],r=[],o=[],c=579551,x=()=>(c=Math.imul(c,16807)>>>0)/4294967296;for(let t=0;t<606;t++){let f=(t+.6*x())/606,d=2*f-1,h=x()*6.2832,b=.057*d+.00107*Math.sin(d*35.67),y=t%6===0,w=x(),L=26e-5+.0014*x()**2+(y?.0036:0),A=-.036-.009*Math.exp(-(((Math.abs(d+.044)-.44)/.26)**2))+.0081*Math.abs(d)+.0021*Math.sin(12.1*d)-x()**2*(y?.018:.008),T=.2+.57*x(),M=56e-6+114e-6*x()**2,z=.004+.03*x()**3+(y?.008:0),m=.87+.15*x(),B=.0025*x()+.003,U=-1;for(let D=0;D<=24;D++){let k=D/24,S=A+(.063+.046*w-A)*k,R=b*(1-.493*k*k)-(.0056+.004*k)*Math.sin(40*S+b*23)-.0081*k+B*Math.sin(3.5*k+h)*(.29+k*.42)+5e-4*Math.sin(14*k+h),j=n(R,S);if(j>-.018){U=-1;continue}let v=u.length/3,F=Math.sin(k*Math.PI)**.72,C=M*(.07+.93*F),q=j-(18e-5+F*L);u.push(q,R-C,S,q,R+C,S);for(let V=0;V<2;V++)r.push(z*m,z*.857,z*.731),o.push((k<.08?.92:.65)*F**.52*T);U>=0&&p.push(U,U+1,v,v,v+1,U+1),U=v}}let g=new Ne.BufferGeometry;g.setIndex(p);for(let[t,f,d]of[["position",u,3],["color",r,3],["density",o,1]])g.setAttribute(t,new Ne.Float32BufferAttribute(f,d));let a=new Ne.MeshBasicMaterial({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ne.DoubleSide,forceSinglePass:!0});a.onBeforeCompile=t=>{t.vertexShader=`attribute float density;varying float weight;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 weight=density;`),t.fragmentShader=`varying float weight;
`+t.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=weight;
 #include <opaque_fragment>`)};let i=new Ne.Mesh(g,a);i.name="颈后 · 拢发与碎发",e.add(i)}import*as ga from"../../vendor/three.module.js";var da={tea:"yun",bridge:"cable",steam:"qinghe",lantern:"luzhu"};async function fs(e,s){if(!da[e]||!s)return null;let l="./art/"+da[e]+(e==="bridge"?"-panel":"-cast"),[n,u]=await Promise.all([fetch(new URL(l+".bin",new URL("../six/",import.meta.url).href)),s(new URL(l+".webp",new URL("../six/",import.meta.url).href).href)]);if(n.ok===!1)throw Error("Missing facial alignment "+e);let p=await n.arrayBuffer();return u.flipY=!1,u.needsUpdate=!0,u.anisotropy=4,{sheet:u,fit(r,o){let[c,x,g,a]=new Uint32Array(p,0,4),i=r.attributes.position,t=i.array;if(c!==i.count||a*7!==o.length||p.byteLength!==16+x*14+g*8)throw Error("Mismatched head "+e);let f=new Uint16Array(p,16),d=new Int16Array(p,16),h=new Uint16Array(c*3);for(let b=0;b<7*x;b+=7){let y=f[b]*3;t[y]+=d[b+1]/174e4,t[y+1]+=d[b+2]/174e4,t[y+2]+=d[b+3]/174e4,h[y]=f[b+4],h[y+1]=f[b+5],h[y+2]=f[b+6]}for(let b=x*7;b<f.length;b+=4){let y=f[b]*7;o[y+1]+=d[b+1],o[y+2]+=d[b+2],o[y+3]+=d[b+3]}i.needsUpdate=!0,r.setAttribute("panelAt",new ga.BufferAttribute(h,3,!0))}}}var ba=`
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
`;var ye={R:[[33,24570,6610,24572,1887,24577,6612,24580,246,13597,3455,13599,892,13602,3457,13605,161,25218,6754,25221,1914,25227,6757,25230,160,14676,3769,14679,993,14685,3772,14688,159,13554,3442,13557,888,13563,3445,13566,158,14629,3755,14631,988,14634,3757,14637,157,13073,3301,13075,842,13078,3303,13081,173,16971,4428,16973,1200,16976,4430,16979,133],[33,16319,4244,16316,1143,16313,4242,16311,7,18449,4847,18446,1329,18443,4845,18441,163,15900,4126,15897,1107,15891,4123,15888,144,25386,6793,25383,1922,25378,6791,25376,145,27e3,7126,26997,1970,26992,7124,26990,153,14464,3708,14461,973,14455,3705,14452,154,13862,3533,13859,917,13853,3530,13850,155,24554,6605,24551,1885,24546,6603,24544,133]],L:[[263,22478,6027,22483,1712,22500,6032,22498,466,19652,5208,19657,1450,19670,5211,19668,388,19092,5038,19089,1392,19083,5035,19080,387,30492,7816,30489,2051,30484,7814,30482,386,29706,7651,29703,2025,29697,7648,29694,385,30439,7805,30443,2049,30454,7807,30452,384,24620,6620,24617,1888,24612,6618,24610,398,24642,6625,24639,1889,24634,6623,24632,362],[263,24694,6636,24696,1891,24701,6638,24704,249,33032,8305,33034,2100,33023,8303,33019,390,31342,7992,31345,2077,31351,7995,31354,373,19290,5098,19293,1413,19299,5101,19302,374,21592,5775,21595,1633,21601,5778,21604,380,30318,7780,30320,2046,30325,7782,30328,381,29884,7689,29886,2032,29891,7691,29894,382,22963,6164,22965,1753,22968,6166,22971,362]],lips:[[78,16091,4180,16093,1124,16096,4182,16099,191,25094,6728,25097,1910,25103,6731,25106,80,15737,4081,15739,1094,15742,4083,15745,81,15836,4109,15839,1103,15845,4112,15848,82,16669,4343,16671,1174,16674,4345,16677,13,31868,8095,31870,2088,31859,8093,31855,312,31298,7982,31301,2075,31307,7985,31310,311,31232,7969,31234,2073,31223,7967,31219,310,18904,4983,18907,1375,18913,4986,18916,415,31498,8024,31500,2081,31489,8022,31485,308],[78,26132,6956,26129,1951,26124,6954,26122,95,15624,4048,15621,1083,15615,4045,15612,88,27024,7132,27021,1971,27015,7129,27012,178,17057,4451,17054,1206,17051,4449,17049,87,15456,4e3,15453,1068,15447,3997,15444,14,31026,7927,31023,2067,31017,7924,31014,317,32083,8135,32087,2091,32098,8137,32096,402,21634,5787,21631,1636,21625,5784,21622,318,31144,7950,31141,2070,31136,7948,31134,324,20336,5408,20333,1514,20327,5405,20324,308]]};var{min:Yn,max:va,exp:Jn}=Math;function xa(e,s){let l=[...ye.R,...ye.L],n=new Map,u=[];for(let c of l)for(let x of c)n.has(x)||(n.set(x,u.length),u.push(x*3));let p=[];for(let c=0;c<e.length;c+=3){let x=e[c],g=e[c+1],a=e[c+2];if(x<.057||a>.021||a<5e-4||Math.abs(g)>.048||Math.abs(g)<.01||n.has(c/3))continue;let i=9e-6,t;for(let f of g<0?ye.R:ye.L)for(let d=0;d<f.length-1;d++){let h=3*f[d],b=3*f[d+1],y=e[b]-e[h],w=e[b+1]-e[h+1],L=e[b+2]-e[h+2],A=x-e[h],T=g-e[h+1],M=a-e[h+2],z=va(0,Yn(1,(y*A+w*T+L*M)/va(1e-13,y*y+w*w+L*L))),m=(A-z*y)**2+(T-z*w)**2+(M-z*L)**2;m<i&&(i=m,t=[n.get(h/3),n.get(b/3),z])}if(t){let[f,d,h]=t,b=Jn(-i/1345e-9);p.push(c,f*3,d*3,b*(1-h),b*h),s[c/3]=1}}let r=new Float32Array(p),o=new Float32Array(u.length*3);return(c,x)=>{if(!x){for(let g=0;g<u.length;g++){let a=u[g];o[g*3]=c[a],o[g*3+1]=c[a+1],o[g*3+2]=c[a+2]}return}for(let g=0;g<u.length;g++){let a=u[g];o[g*3]=c[a]-o[g*3],o[g*3+1]=c[a+1]-o[g*3+1],o[g*3+2]=c[a+2]-o[g*3+2]}for(let g=0;g<r.length;g+=5){let a=r[g],i=r[g+1],t=r[g+2],f=r[g+3],d=r[g+4];c[a]+=f*o[i]+d*o[t],c[a+1]+=f*o[i+1]+d*o[t+1],c[a+2]+=f*o[i+2]+d*o[t+2]}}}var{abs:Ao,exp:Wn,tanh:Gn}=Math,Lt=e=>e*e;function Zn(e,s,l,n){let u=new Map;for(let t=0;t<l.length;t+=n)u.set(l[t]/3,t);let[p,r]=ye.lips,o=[p,r],c=new Map;for(let t of u.keys())e[3*t]>.057&&Ao(e[3*t+1])<.024&&Ao(e[t*3+2]+.05)<.007&&c.set(t,[]);for(let t=0;t<s.length;t+=3){let f=s[t],d=s[t+1],h=s[t+2];!c.has(f)||!c.has(d)||!c.has(h)||(c.get(f).push(d,h),c.get(d).push(f,h),c.get(h).push(f,d))}let x=new Map,g=[],a=[];for(let t=0;t<p.length;t++){let f=u.get(p[t]),d=u.get(r[t]),h=[];for(let b=0;b<n;b++)h.push(b===0?0:.5*(l[d+b]-l[f+b]));a.push(h);for(let b=0;b<2;b++){let y=o[b][t];c.has(y)&&(x.set(y,{side:b,j:t,d:0}),g.push(y))}}let i=(t,f)=>Math.hypot(e[t]-e[f],e[t+1]-e[f+1],e[t+2]-e[f+2]);for(let t=0;t<g.length;t++){let f=g[t],d=x.get(f);for(let h of c.get(f)){let b=d.d+i(f*3,h*3);b>.0041||b>=(x.get(h)?.d??1)-1e-9||(x.set(h,{side:d.side,j:d.j,d:b}),g.push(h))}}for(let[t,{j:f,side:d,d:h}]of x){let b=u.get(t),y=o[d],w=3*t,L=f,A=f,T=0,M=1/0;if(h>0)for(let m=Math.max(0,f-3);m<Math.min(y.length-1,f+3);m++){let B=3*y[m],U=3*y[m+1],D=e[U]-e[B],k=e[U+1]-e[B+1],S=e[U+2]-e[B+2],R=e[w]-e[B],j=e[w+1]-e[B+1],v=e[w+2]-e[B+2],F=Math.max(0,Math.min(1,(R*D+j*k+v*S)/(D*D+k*k+S*S))),C=Lt(R-D*F)+Lt(j-k*F)+Lt(v-S*F);C<M&&(M=C,L=m,A=m+1,T=F)}let z=(d?-1:1)*ut(.0041,26e-5,h);for(let m=1;m<n;m++)l[b+m]+=z*((1-T)*a[L][m]+T*a[A][m])}}function ya(e,s,l){let n=[];for(let r=0;r<e.length;r+=3){let o=1e3*e[r],c=1e3*e[r+1],x=Ao(c),g=1e3*e[r+2];if(o<30||g>54||g<-81||x>65)continue;let a=Gn(.241*c),i=ut(33,63,o),t=ut(48,66,o),f=(v,F,C,q,V=0)=>Wn(-Lt((x-v+V*(g-F))/C)-Lt((g-F)/q)),d=t*f(31.6,4.98,11.51,4.66,-.08),h=i*f(36,-4,15.61,7.82,-.15),b=i*f(36.2,-20.62,15.1,14.7,.221),y=i*f(24.17,-27.41,7.2,14.1,.338),w=i*f(24.84,-42.71,5.412,9.21,.184),L=t*f(19.72,-49.32,6.84,6.56,.087),A=t*f(0,-51.83,8.91,8.064),T=t*f(8.3,-45.3,9.7,7.1,-.045),M=t*f(13.2,-26.6,8.2,8.36,.13),z=i*f(12.78,25.31,10.81,8.43,-.19),m=i*f(41.38,29.21,13.87,9.98,.17),B=i*f(5.06,-62.44,17.32,7.43),U=i*f(43.17,8.02,9.65,11.81,-.09),D=t*f(30.89,5.91,7.61,4.43,.087),k=t*f(33.37,14.94,9.76,5.4,.173),S=i*f(42.48,-11.349,13.87,12.51,.309),R=i*f(19.11,25.32,12.51,11.377,.281),j=i*f(22.54,-35.2,6.83,11.64,.372);d+h+b+y+w+L+A+T+M+z+m+B+U+D+k+S+R+j<.001||(n.push(r,a,d,h,b,y,w,L,A,T,M,z,m,B,U,D,k,S,R,j),s[r/3]=1)}Zn(e,l,n,20);let p=new Float32Array(n);return(r,o)=>{if(!o.acting)return;let{fullness:c,dimples:x,cornerLead:g,upper:a,cheekSide:i,lower:t,browKnits:f,blink:d,press:h}=o,b=1-.98*d,{respond:y,mouthPad:w,joy:L,innerLift:A,soften:T}=o;for(let M=0;M<p.length;M+=20){let z=p[M],m=p[M+1],B=p[M+2],U=p[M+3],D=p[M+4],k=p[M+5],S=p[M+6],R=p[M+7],j=p[M+8],v=p[M+9],F=p[M+10],C=p[M+11],q=p[M+12],V=p[M+13],N=p[M+14],P=p[M+15],_=p[M+16],Y=p[M+17],E=p[M+18],I=p[M+19],G=L*(1+.146*m*g),Z=b*G,K=c+m*.147*g,ee=x+m*.108*g,oe=t+m*i,$=oe*b,se=o.brow+m*o.archAside;r[z]+=.001*(.48*U*oe+.301*B*$+.551*D*K+.34*k*ee-.714*S*ee-.61*R*K+.192*F*a-.29*j*K+.178*C*f+.351*D*y+.226*U*y-.34*S*y+.64*j*w+.31*V*w+G*(.741*Y-.41*R-.279*I+.162*F-.238*j)+Z*(.31*P+.153*_)+.231*E*A),r[z+1]+=.001*m*(1.238*R*K+.611*S*ee+.38*D*K+.452*v*K+.278*F*a-1.281*C*f-.213*N*$-.153*B*$+.157*R*y-.328*N*y*b+G*(.926*R+.419*Y+.219*F+.24*S)+.53*E*A-(.161*N+.123*P)*Z),r[z+2]+=.001*(1.534*B*$+.851*U*oe+.948*D*K+.65*k*ee+.68*S*ee+R*(1.393*K+.444*m*g)+j*(1.487*K+.046*h*o.acting)+.512*v*a+.521*F*a+C*(.63*se-.956*f)+.988*q*se-.081*V*K+.385*N*$+y*(.31*U+.382*D+.138*k+.127*N*b)+w*(.417*V+.59*j-.149*R)+G*(1.461*R+.937*S+.284*v+.319*F+1.016*Y+.429*I-.156*j)+(1.28*E+.432*C)*A-.287*q*T+(.572*P-.318*_+.311*N)*Z+.152*_*A*b)}}}import*as Ce from"../../vendor/three.module.js";import*as Aa from"../../vendor/three.module.js";var{sin:Ie,cos:Xn,min:ys,max:Gt,tanh:To,atan2:wa,hypot:ka,abs:Kn}=Math,Qn={point:1,tx:0,tz:-.46,dx:0,dz:0,near:0,mark:0,tense:0,soft:0,brow:0,aside:0,knit:0,fullness:0,cheek:0,warmth:.18,bias:0,mouth:.16,round:0,seal:0,squint:0,sample:4.4,release:0,reflect:0,lag:0,close:()=>0};function Sa(e,s,l,n){let u=Gt(.151,e.x-.067),p=e.y-s*(n?.0316:.0298),r=wa(p,u),o=wa(e.z-.009,ka(u,p)),c=1/Gt(1,ka(r/.634,o/.752));return[(l?4.17:4.31)*To(r*c*2.48),o>0?2.95*To(o*c*3.96):3.084*To(o*c*3.72)]}function Ta(e,s){let l=e==="tea",n=e==="bridge",u=s.userData.eyelid={value:0},p=new Aa.Vector3,r={},o=l?.973:n?3.389:5.211;return(c,x,g,a,i,t,f,d=0,h=0,b,y)=>{let w=b?.act??Qn,L=x+o,A=L*1.521+.251*Ie(L*.71),T=Xn(A),M=Ie(A)+.139*Ie(L*3.19),z=w.reflect,m=w.cheek,B=w.fullness,U=$e(w.tense),D=$e(w.mark),k=1-.72*U,S=$e(w.seal),R=w.release,j=(l?1:-1)*(.0049+.0016*Ie(x*.817)),v=$e(w.close(-j*.5)),F=$e(w.close(j*.5)),C=ho(0,v),q=ho(1,F),V=.5*(v+F);u.value=V;let N=$e(w.point);if(y)r.x=y.x,r.z=y.z,r.range=y.range;else{a?c.worldToLocal(p.copy(a)):p.set(1,0,0);let fe=Sa(p,-1,l,n),he=Sa(p,1,l,n),Te=L%5.783,Se=fo(Te,.826,.895,1.173,1.258)-.72*fo(Te,3.49,3.582,4.21,4.332),de=co(.5*(fe[0]+he[0]),w.tx??0,N)+w.dx+.158*Se+.041*Ie(3.171*L),ve=co(.5*(fe[1]+he[1]),w.tz??0,N)+w.dz+.093*Se+.057*M;r.range=Xo(p,w,n),r.x=mt(-3.84,3.84,de),r.z=mt(l?-3.127:-3.31,2.94,ve+.25-.136*V)}let P=Ko(w.sample),_=fe=>.5*(P[1+fe*2]+P[2+fe*2]),Y=fe=>P[2+fe*2]-P[1+fe*2],E=(l?1:-1)*(Y(0)*.69+Y(1)*.93),I=_(0),G=_(2),Z=_(3),K=_(4),ee=w.bias+.034*Ie(1.41*L)+z*.362*E,oe=mt(-.121,1.31,w.warmth+.046*M*k+.028*Ie(L*2.628)+.187*(_(1)-.2)*z),$=m*(.687+1.02*Z),se=mt(.002,.344,w.squint+.021*U+.094*$+.062*K*z+.024*ut(1.94,3.582,Kn(r.x))+.008*(1+M)),ae=mt(-.55,1.14,w.brow+.234*D-.181*U+.136*m-.163*V+.027*Ie(L*3.16)+.118*_(7)*z+.076*M),te=Gt(.009,w.mouth+.27*M*k+.115*Ie(L*2.09)+.208*G*z),be=mt(.006,6.98,te*(1-.858*S)),ie=$e((.764+.212*S+.146*U+.066*T+.112*_(5)*z)*ut(1.591,.07,be)*(1-.76*R)),pe=w.round+.148*U+.056*T-.111*oe;return Object.assign(r,{time:x,breath:M,inhale:T,acting:1,blink:V,lidR:C.travel,lidL:q.travel,shutter:C.top,domeR:C.depth,domeL:q.depth,slipR:C.slip,slipL:q.slip,grin:oe,asym:ee,effort:U,jaw:be,press:ie,purse:pe,shift:.124*Ie(L*1.89)+.237*ee+.252*d*Ie(7.778*x),brow:ae,archAside:w.aside+.104*ee+.029*Ie(L*1.21),squint:se,lidLag:w.lag+.024*Gt(0,-r.z)-.041*D,lidOffset:.022*ee+.039*Y(4)*z+.008*Ie(x*.851),surprise:.337*D+.368*ae-.11*U+.271*R+.11*d,attention:.397*D+.371*m+.062*M-.043*U+.131*ae,vent:.814*R+.185*d+.17*T,crease:$e(.496*oe+.529*m+.046*U),flush:$e((b?.flush||0)*.884+.371*$+.156*k*B),gather:.346*m+.084*R,smileCheek:.603*m+.195*B,cheekSide:.516*ee+.178*E*z,lower:.66*$+.229*K*z+.201*w.squint,fullness:B*(.76+.267*I),dimples:.744*B+.283*$*I,cornerLead:1.953*ee+.41*E*z,upper:.511*G*z+.174*R+.211*d,joy:.665*$+.079*B,innerLift:.411*D+.92*ae+.163*_(6)*z,soften:w.soft,respond:.178*D+.371*$+.077*R,browKnits:w.knit+.089*S,mouthPad:.239*S+.133*R-.144*B,lightResponse:-.147*w.mark-.117*N+.156*R+.057*M})}}import*as Ma from"../../vendor/three.module.js";var{min:zo,max:Zt,abs:La,exp:Ra}=Math;function za(e,s){let l=0;for(;l<e.length-2&&e[l+1].y>s;)l++;let n=e[l],u=e[l+1],p=Zt(0,zo(1,(n.y-s)/Zt(1e-6,n.y-u.y)));return[n.z+p*(u.z-n.z),n.def+p*(u.def-n.def)]}function $n(e,s){let l=e.map(n=>({y:La(s[3*n+1])*1e3,z:s[3*n+2]*1e3,def:0}));for(let n=1;n<l.length-1;n++){let u=l[n],p=0,r=0;for(let o=0;o<l.length;o++){let c=l[o],x=Ra(-(((c.y-u.y)/1.84)**2)),g=(l[Zt(0,o-1)].y-l[zo(o+1,l.length-1)].y)*x;p+=g*(c.z-u.z),r+=g}u.def=p/r*Math.min(1,(l[0].y-u.y)*1.516,(u.y-l.at(-1).y)*1.621)}return l}function Fa(e){let s=e.attributes.position,l=s.array,n=new Float32Array(s.count*3),u=[ye.L,ye.R].map(r=>r.map(o=>$n(o,l))),p=r=>u[r<0?1:0];for(let r=0;r<l.length;r+=3){let o=l[r]*1e3,c=La(l[r+1])*1e3,x=l[r+2]*1e3;if(o<42||x<-13||x>36||c<6||c>58){n[r]=n[r+1]=20;continue}let[g,a]=p(l[r+1]),i=g[0].y-g.at(-1).y,t=(g[0].y-c)/i,[f,d]=za(g,c),[h,b]=za(a,c),y=x-f,w=h-x,L=Zt(0,zo(1,(o-47)/14,t*18,(1-t)*16)),A=L*L*(3-2*L),T=y>w?y:w;if(T<7){let M=(y>w?.487*d:.761*b)*Ra(-((T/3.1)**2))*A;l[r+2]+=M*.001}n[r]=y,n[r+1]=w,n[r+2]=A}e.setAttribute("lidAt",new Ma.BufferAttribute(n,3))}var{max:er}=Math;function gt(e,s,l=1,n=.014){let u=(e-s)*l;if(u<0){let o=1+u/.107;return o<=0?0:o*o*(3-2*o-.62*(1-o)*(1-o))}if(u<=n)return 1;let p=(u-n)/.235;if(p>=1)return 0;let r=1-p;return r*r*r*r*(1+4*p)}function As(e,s=0){let l=(e+s)%17.836;return er(gt(l,1.76,1.04),gt(l,5.283,.95,.019),.72*gt(l,7.56,1.15,.006),gt(l,11.867,1.02),gt(l,15.092,1.09,.011))}import*as Ca from"../../vendor/three.module.js";var{sin:qe,cos:Ba,tanh:Rt,min:Xt,max:at,abs:Na,sqrt:Ls,exp:tr}=Math,or=e=>tr(-e*e);function X(e,s,l){let n=at(0,Xt(1,(l-e)/(s-e)));return n*n*(3-2*n)}var ar={tea:[.92,2.61,6.829,9.918,13.74],steam:[1.863,4.72,8.81,12.89],lantern:[1.64,5.61,9.21,12.586],bridge:[1.09,3.614,7.863,9.012,13.08]},nr={tea:[[.74,-.56,.43],[2.46,.48,-.11],[3.675,-.14,-.51],[5.23,.29,.26],[6.73,-.58,.33],[7.5,.029,-.17],[9.828,-.52,.54],[10.7,.17,.033],[12.13,-.064,.26],[13.732,.08,-.14]],steam:[[.427,-.71,.08],[1.81,.11,.57],[2.8,-.053,.062],[4.609,.76,-.14],[5.37,-.12,.37],[7.937,.14,-.02],[8.72,-.34,.88],[9.73,.16,.12],[10.38,-.061,-.081],[12.753,.37,-.25],[13.26,-.083,.36]],lantern:[[.64,.42,-.33],[1.604,-.93,.058],[3.221,.47,.11],[4.07,-.091,.44],[5.46,-.41,-.32],[6.772,.22,-.08],[7.55,-.014,.21],[9.132,.31,.67],[10.331,-.09,.27],[11.43,.047,-.1],[12.549,.57,.08],[14.2,.014,.12]],bridge:[[.784,.41,.31],[1.27,-.56,-.24],[3.46,.25,-.16],[4.671,-.268,.166],[5.842,.64,-.316],[7.817,.071,.02],[8.953,-1.23,.33],[9.91,.28,.55],[10.92,-.24,.28],[12.41,.091,.32],[13.041,-.81,-.71],[13.97,.24,-.33]]};function Ua(e,s){let l=e==="bridge",n=e==="tea",u=e==="steam",p=e==="lantern",r=s.userData.eyelid={value:0},o=new Ca.Vector3,c=nr[e],x=ar[e],g={},a=0;return(i,t,f,d,h,b,y,w,L,A,T)=>{f!=null&&(a=t-f);let M=((f??t-a)%15+15)%15,z=A?.arch??0,m=A?.attention??0,B=A?.air??0,U=0,D=0,k=0;for(let ve of x){if(p){k=at(k,gt(M,ve,ve<5?1.054:.981));continue}let Re=Rt(9*(ve-6.4)),Oe=X(ve-.084-.008*Re,ve,M),Ue=X(ve+.181,ve+.018,M);k=at(k,Oe*Ue)}let S=p?A?.engaged??0:0;k*=1-S*(1-(A?.idle??0)),A?.blink&&(k+=A.blink*(1-k));let R=t+(l?.48:n?2.27:e==="steam"?1.43:4.57),j=qe(1.457*R+.221*qe(.578*R))+.162*qe(3.14*R),v=X(.156,.913,h),F,C,q;if(T)({x:F,z:C,range:q}=T);else{for(let[_e,Je,He]of c){if(M<_e)break;let kt=X(_e,_e+.072+Na(Je)*.03,M);U+=kt*(Je-U),D+=kt*(He-D)}let ve=X(14.48,14.98,M);if(U*=(1-ve)*(1-S),D*=(1-ve)*(1-S),S){let _e=X(.16,.25,M%3.81)-X(.49,.62,M%3.81);U+=.153*_e*S,D+=.058*_e*S}let Re,Oe,Ue;if(d){o.copy(d),i.worldToLocal(o);let _e=at(.155,o.x-.074),Je=Math.atan2(o.y,_e),He=Math.atan2(o.z-.007,Math.hypot(_e,o.y));Re=3.94*Rt(Je*2.923),Oe=2.73*Rt((He+.052)*2.865)+.054*v,Ue=Zo(o)}else Re=3.719*L-.283,Oe=-.46+.81*L-1.161*b,Ue=.739;let ft=.071*qe(2.17*R+.063*qe(R*4.061));F=4.391*Rt((Re+.847*U+ft)*.241);let bt=Oe+.629*D+.098*j;C=bt>0?1.792*Rt(bt/1.792):at(p?-3.18:-2.84,bt),q=1e3/Ue}r.value=k;let V=X(.01,.991,y),N=Ba(1.457*R+.221*qe(.578*R)),P=(n?.131:.079)+.073*j+.072*qe(1.93*R+.381)+V*(.909+.091*qe(2.56*R)+.039*N),_=4*V*(1-V),Y=or((y-.699)/.309),E=X(-1.044,1.489,C)*v,I=_*(l?.62:1)+.31*Y+.289*E,G=X(.028,.91,b),Z=v*(1-.63*P),K=.32*Z-.237*G-.173*k+.072*qe(3.199*R)+.29*I+z,ee=.381*G+.131*qe(R*1.89),oe=at(.006,.173+.314*j+.112*Z+.133*P-ee+(l?.087:u?.763:p?.479:.382)*I),$=X(-.08,.806,N)*X(.707,0,G),se=.192*X(.27,.91,j)*X(.61,0,G),ae=l?at(0,w):0,te=(A?.asym??0)+.089*Ba(2.171*R+.35*qe(R*1.1))+(n?.116:u?-.149:.113)*V+.128*_*(u?-1:1),be=$*(u?.818:.543)*X(.042,.971,V),ie=Xt(1,at(0,.602*P+.361*V-.113*G)),pe=.36*K+.324*I+.078*j-.132*G+m,fe=.318*te+.048*qe(1.211*R+.537)+(A?.archAside??0),he=A?.seal??0,Te=at(.004,oe+se+be+(l?6.08:0)*ae+(A?.opening??0)-.39*he),Se=X(.002,.394,B),de=Xt(.997,at(0,(.641+.281*G+.102*N+.029*j+.302*ie+he)*X(1.108,.137,Te)*(1-.897*Se)));return Object.assign(g,{x:F,z:C,range:q,blink:k,breath:j,lidLag:A?.lidLag??0,time:t,asym:te,archAside:fe,vent:B,flush:A?.flush??0,grin:P,effort:G,brow:K+.294*P+.271*ae,crease:ie,attention:pe,inhale:N,surprise:.256*Z+.173*ae-.146*G+.336*I+.391*m,jaw:Te,press:de,purse:.472*G+.422*ae-.234*P-.152*Z+.071*N+(A?.round??0),squint:Xt(.321,(A?.squint??0)+.051*G+.123*ie+.023*(1+qe(R*2.93))+.066*X(1.4,2.93,Na(F))),shift:.208*qe(R*1.74)+.39*ae*qe(t*8.171)+.224*te})}}var{abs:rr,exp:sr,tanh:ja}=Math,ne=e=>sr(-e*e),ir={tea:[.33,-.92,-.418,.54,.28,.49,.81],steam:[-.88,-1.92,.358,-.31,.76,-.57,-.95],lantern:[.49,-.58,-.273,.28,.441,.867,-.68],bridge:[.48,.11,.51,.38,.22,-.391,.76]};function Da(e,s,l){lr(e,l,n=>cr(n,s))}function lr(e,s,l){let n=e.attributes.position.array,u=n.slice();for(let p=0;p<s.length;p+=7){let r=(s[p]&65535)*3;for(let o=0;o<3;o++)u[r+o]+=s[p+1+o]/26e5}l(n),l(u);for(let p=0;p<s.length;p+=7){let r=(s[p]&65535)*3;for(let o=0;o<3;o++){let c=Math.round((u[r+o]-n[r+o])*26e5);if(Math.abs(c)>=32768)throw Error("Lid travel exceeded local range");s[p+1+o]=c}}}function cr(e,s){let[l,n,u,p,r,o,c]=ir[s],x=s==="bridge",g=s==="lantern",a=s==="steam";for(let i=0;i<e.length;i+=3){let t=e[i]*1e3,f=e[i+1]*1e3,d=e[i+2]*1e3;if(t<19||d>59||d<-91)continue;let h=rr(f),b=ja(.113*f),y=ja(.41*f),w=X(26,68,t),L=X(63,81,t),A=x?(d+2.11)*.927:d,T=h/(x?1.066:1),M=L*ne((A-3)/16.8)*ne(T/9.52),z=L*ne((A+17.27)/9.83)*ne(T/11.29),m=L*ne((A+24.39)/5.74)*ne(T/4.48),B=L*ne((A+21.23)/6.42)*ne((T-12.12)/5.42),U=L*ne((A+24.486-.273*(T-9))/3.08)*ne((T-9.11)/4.5),D=w*ne((T-37.5)/16.571)*ne((A+12.92+.169*(T-37))/12.9),k=w*ne((T-45.37)/13.4)*ne((A+28.31)/17.93),S=w*ne((T-24.3)/6.33)*ne((A+29.1+.613*(T-23))/15.03),R=w*ne((T-30.1)/13.2)*ne((A-2.7)/3.291),j=w*ne((T-33.46)/14.96)*ne((A-8.017)/12.28),v=w*ne((T-42.47)/10.033)*ne((A-6.91)/10.156),F=w*ne((T-34.7)/15.61)*ne((A-27.4)/6.831),C=w*ne((T-28.3)/21.76)*ne((A-23.7)/14.55),q=w*ne((A+46.31)/11.94)*ne(T/(x?23.76:18.248)),V=w*ne((A+40.8)/4.161)*ne((T-4.7)/5.2),N=w*ne((A+51.12)/3.882)*ne(T/11.02),P=w*ne((A+35.71)/5.516)*ne(T/2.072),_=w*ne((T-19.79)/6.581)*ne((A+46.1)/5.77),Y=w*ne((A+69.72)/9.31)*ne(T/16.39),E=X(11,42,t)*ne((T-48.1)/10.028)*ne((A+47.73)/15.55),I=c*b,G=l*M+n*z+.276*m+.226*B-.368*U+(.782+r+.53*I)*D-.512*S+.643*k*r+.433*R-.186*j+.364*C+.363*F+.584*V+.469*N-.484*P-(a?.647:.311)*_+.168*I*q+p*Y+.361*E,Z=.314*c*M+.405*c*z-.228*c*m+y*(u*B-.49*z+.114*U)+b*(.337*r*D+(.645*r-.248)*k+.32*F+.198*v+(g?-.671:a?.808:0)*j)+c*(.274*q-.478*Y+.14*C)+b*E*(a?.338:g?-.943:-.297),K=(a?.736:g?.12:.427)*z-.197*m+.174*B+.304*U+(.544*I+.179)*D+.366*I*j+(.288*I+(g?.555:a?-.281:.183))*v+(.661*I+o)*F+.019*C+.347*V+.177*N+.148*c*q+.603*I*_-.112*Y;e[i]+=G*.001,e[i+1]+=Z*.001,e[i+2]+=K*.001}}import*as Le from"../../vendor/three.module.js";var{abs:fr,exp:hr,sin:Us,cos:js,PI:Ds}=Math,nt=(e,s)=>hr(-((e/s)**2)),it=(e,s,l)=>Le.MathUtils.smoothstep(l,e,s),Va=new WeakMap,Mo=new Map,pr={bridge:"cable",tea:"yun",lantern:"luzhu",steam:"qinghe"};function Pa(e){return Mo.has(e)||Mo.set(e,fetch(new URL("./art/"+e+".bin",new URL("../six/",import.meta.url).href)).then(s=>{if(s.ok===!1)throw Error("Missing portrait mesh "+e);return s.arrayBuffer()})),Mo.get(e)}function qa(e){let s=pr[e];return Promise.all([Pa("auricle"),s?Pa(s+"-jaw"):null])}function _a(e,s){Va.set(e,s)}function Ia(e,s,l,n,u){let[p,r]=Va.get(e)||[];if(!p)return;let[o,c]=new Uint32Array(p,0,2),x=new Int16Array(p,8,o*4),g=new Uint16Array(p,8+o*8,c),a=e.attributes.position,i=n==="bridge",t=n==="tea",f=i?5.43:t?0:2.116,d=i?-1.194:0,h=i?1.078:t?.974:1;for(let v=0;v<a.count;v++){let F=a.getX(v)*1e3,C=Math.abs(a.getY(v)*1e3),q=a.getZ(v)*1e3;if(F<-75||F>67||C<31||q<-87||q>45)continue;let V=Math.hypot((F+14.46-d)/26.6,(q+7.61)/31.61),N=(1-it(.67,1.642,V))*it(51,62,C),P=65.83+f-.00171*(F+12.57)**2+.059*q-728e-6*q*q;a.setY(v,.001*(C+N*(P-C))*Math.sign(a.getY(v)))}if(r&&e.attributes.panelAt){let[v,F]=new Uint32Array(r,0,2);if(v!==a.count||r.byteLength!==8+F*8)throw Error("Mismatched jaw fit "+n);let C=new Int16Array(r,8),q=a.array;for(let V=0;V<C.length;V+=4){let N=C[V]&65535;if(N>=v)throw Error("Invalid jaw vertex "+N);for(let P=0;P<3;P++)q[3*N+P]+=C[V+P+1]/1024e3}}a.needsUpdate=!0;let b=new Float32Array(40804).fill(-1e3),y=e.index.array;for(let v=0;v<y.length;v+=3){let F=y[v],C=y[v+1],q=y[v+2];if(a.getY(F)<.039)continue;let V=2e3*a.getX(F)+127,N=2e3*a.getZ(F)+111;if(V<-15||V>213||N<-12||N>213)continue;let P=2e3*a.getX(C)+127-V,_=2e3*a.getZ(C)+111-N,Y=2e3*a.getX(q)+127-V,E=2e3*a.getZ(q)+111-N,I=P*E-_*Y;if(Math.abs(I)<1e-6)continue;let G=a.getY(F)*1e3,Z=1e3*a.getY(C)-G,K=1e3*a.getY(q)-G,ee=Math.max(0,Math.ceil(V+Math.min(0,P,Y))),oe=Math.min(201,Math.floor(V+Math.max(0,P,Y))),$=Math.max(0,Math.ceil(N+Math.min(0,_,E))),se=Math.min(201,Math.floor(N+Math.max(0,_,E)));for(let ae=$;ae<=se;ae++)for(let te=ee;te<=oe;te++){let be=((te-V)*E-(ae-N)*Y)/I,ie=((ae-N)*P-(te-V)*_)/I;if(be>=-1e-5&&ie>=-1e-5&&be+ie<=1.00001){let pe=ae*202+te;b[pe]=Math.max(b[pe],G+Z*be+K*ie)}}}let w=new Float32Array(o*6),L=new Float32Array(o*4),A=new Float32Array(o*6),T=new Uint16Array(c*2),M={tea:13077613,steam:12220756,lantern:13011817,bridge:11170899},z=new Le.Color(M[n]);for(let v=0;v<=1;v++){let F=v===0?1:-1;for(let C=0;C<o;C++){let q=C*4,V=C+v*o,N=x[q]/256,P=x[q+1]/256,_=x[q+2]/256,Y=x[q+3]/32e3,E=nt(N+23,11.26)*nt(_-.21,13.81),I=nt(N+11.61,6.447)*nt(_+12.86,9.39),G=.71*nt(_-3.72,14.16)*F,Z=d+N*h+G-.471*E*F-.767*(_+26)/35,K=it(62,71,P),ee=P+f+(h-1)*(P-71.2)+.19*v-(i?3.24:3.69)*nt(_+34.7,15.64)*nt(N+14.7,41.34)*(1-it(63,72,P))-K*(.443+1.31*nt(_-2.12,13.31)),oe=_*h-.31*v-(i?1.8:.21);w[3*V]=Z*.001,w[3*V+1]=F*ee*.001,w[3*V+2]=oe*.001,L[V*2]=(i?266+(N+14)*4.43:324+(N+14)*3.43)/1254,L[V*2+1]=(i?583-(_+10.31)*5.27:593-(_+10.31)*4.352)/1254;let $=1-Y,se=.864*$+.21*I+.1*E,ae=nt(N+12.55,3.12)*nt(_+26,3.821)*(i?0:1),te=(.308+.734*Y*Y)*(1-.313*ae)*(.571+.429*it(62.17,73.26,P));A[3*V]=z.r*te*(1+.091*se),A[3*V+1]=z.g*te*(1-.368*se),A[3*V+2]=z.b*te*(1-.294*se)}for(let C=0;C<c;C+=3){let q=c*v+C;T[q]=v*o+g[C],T[q+1]=v*o+g[C+(v?2:1)],T[q+2]=v*o+g[C+(v?1:2)]}}let m=new Le.BufferGeometry;m.setIndex(new Le.BufferAttribute(T,1));for(let[v,F,C]of[["position",w,3],["uv",L,2],["color",A,3]])m.setAttribute(v,new Le.BufferAttribute(F,C));Ze(m);let B=m.attributes.normal,U=new Le.Vector3,D=new Le.Vector3,k=new Float32Array(o*2);for(let v=0;v<2*o;v++){let F=w[3*v]*1e3,C=fr(w[3*v+1])*1e3,q=w[3*v+2]*1e3,V=Math.round(2*F+127)+202*Math.round(2*q+111);if(b[V]<49)continue;let N=C-b[V],P=v<o?1:-1,_=it(-17,-6,F),Y=it(-33,-23,q),E=(.181+.819*_)*(.211+.789*Y),I=(1-it(.46,2.571+3.11*E,N))*(.21+.786*E);U.set((b[V-3]-b[V+3])/3,P,(b[V-606]-b[V+606])/3).normalize(),D.fromBufferAttribute(B,v).lerp(U,I).normalize(),B.setXYZ(v,D.x,D.y,D.z),k[v]=1-it(.43,1.963+3.061*E,N)}m.setAttribute("fusion",new Le.BufferAttribute(k,1));let S=l?l.clone():null;S&&(S.repeat.set(6.81,7.62),S.needsUpdate=!0);let R=new Le.MeshStandardMaterial({vertexColors:!0,map:u,side:Le.DoubleSide,roughness:.619,bumpMap:S,bumpScale:28e-6});R.name="耳轮 · 透光",R.defines={BOATMAN:i?1:0},R.onBeforeCompile=v=>{v.vertexShader=`attribute float fusion; varying float skinFit; varying vec3 rimPosition;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 skinFit=fusion; rimPosition=position;`),v.fragmentShader=Et+`varying float skinFit; varying vec3 rimPosition;
`+v.fragmentShader.replace("#include <map_fragment>",`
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
       outgoingLight=mix(outgoingLight,aurSkin(rimPosition*1.e3,earFlux),skinFit);
       #include <opaque_fragment>
    `)};let j=new Le.Mesh(m,R);j.castShadow=j.receiveShadow=!0,j.name="轮廓 · 耳垂",s.add(j)}import*as Ee from"../../vendor/three.module.js";function Ea(e,s,l=!1,n,u=!1,p,r){let o=new Ee.Vector4;if(o.expression=new Ee.Vector4,o.creaseDetail=new Ee.Vector3,o.lids=new Ee.Vector2,o.colorRise={value:0},e.roughness=l?.574:.511,!l&&n){let c=o.follicles=new Ee.DataTexture(new Uint8Array(4096),1024,1);c.name="睫根 · 上下睑",c.generateMipmaps=!0,c.magFilter=Ee.LinearFilter,c.minFilter=Ee.LinearMipmapLinearFilter,e.addEventListener("dispose",()=>c.dispose())}return s&&(e.bumpMap=s.clone(),e.bumpMap.repeat.set(3.23,3.23),e.bumpMap.needsUpdate=!0,e.bumpScale=l?102e-6:46e-6),e.defines={...e.defines,BOATMAN:l?1:0,CREW:r?1:0,SKIN_PANEL:n?1:0,MOVING_EXPRESSION:u?1:0,PORTRAIT:{tea:1,lantern:2,steam:3}[p]||0},e.onBeforeCompile=c=>{r&&(c.uniforms.quarter={value:r.quarter},c.fragmentShader=`uniform vec2 quarter;
`+c.fragmentShader),n&&(c.uniforms.profileInk={value:n}),o.follicles&&(c.uniforms.lashRootMap={value:o.follicles},c.fragmentShader=`uniform sampler2D lashRootMap;
`+c.fragmentShader),c.uniforms.creaseDetail={value:o.creaseDetail},c.uniforms.faceLift={value:o.expression},c.uniforms.colorRise=o.colorRise,c.uniforms.muscle={value:o},c.uniforms.eyefold={value:o.lids},c.vertexShader=`#if SKIN_PANEL
 attribute vec3 panelAt; varying vec3 panelUV;
#endif
attribute vec3 features,lidAt,skinRest;varying vec3 skull,baseHead,skinRim;
`+c.vertexShader.replace("#include <begin_vertex>",`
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
  `),c.fragmentShader=`#if SKIN_PANEL
 uniform sampler2D profileInk; varying vec3 panelUV;
#endif
`+So+`
varying vec3 skull,baseHead,skinRim;uniform vec3 creaseDetail;uniform vec4 muscle,faceLift;uniform vec2 eyefold;uniform float colorRise;
`+c.fragmentShader.replace("#include <map_fragment>",`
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
   ${ua}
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
   ${ba}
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
  `)},o}var{abs:Lo,min:Ro,max:Fo,sqrt:mr}=Math;function Oa(e,s,[l,n]){let u=l.length,p=e[3*l[0]+1]<e[3*l[u-1]+1]?1:-1,r=new Map;for(let a=1;a<u-1;a++)r.set(l[a],a),r.set(n[a],a);let o=new Float32Array(u),c=new Float32Array(u),x=[];for(let a=0;a<u;a++){let i=a/(u-1);o[a]=X(.099,.291,Ro(i,1-i))}for(let a=0;a<s.length;a+=7){let i=s[a+5];if(!i)continue;let t=s[a]&65535,f=t*3,d=i>0?l:n,h=r.get(t),b=h??0,y=0,w=1;if(!h){let L=e[f+1];for(;b<u-2&&p*(L-e[3*d[b+1]+1])>0;)b++;let A=d[b]*3,T=d[b+1]*3;y=Ro(1,Fo(0,p*(L-e[A+1])/Fo(1e-5,(e[T+1]-e[A+1])*p)));let M=e[f]-e[A]-y*(e[T]-e[A]),z=e[f+2]-e[A+2]-y*(e[T+2]-e[A+2]),m=mr(M*M+z*z);if(w=X(.0104,.00164,m),w<=1e-4)continue}x.push(f,b,y,w,i>0?1:-1,Lo(i)/(2600*(i>0?.219:.677)))}let g=new Float32Array(x);return(a,i)=>{let t=i.press,f=i.purse,d=i.grin;for(let h=1;h<u-1;h++){let b=l[h]*3,y=n[h]*3,w=a[b+2]-a[y+2],L=e[b+1]*89.7,A=t*(.981-.038*Lo(L)-.049*L*i.asym),T=37e-6+19e-6*Lo(L);c[h]=Fo(0,w-T)*o[h]*Ro(.992,A)}for(let h=0;h<g.length;h+=6){let b=g[h],y=g[h+1],w=g[h+2],L=g[h+3],A=g[h+4],T=A>0,M=g[h+5],z=L*(c[y]+w*(c[y+1]-c[y])),m=L*M,B=o[y]+w*(o[y+1]-o[y]);a[b]+=m*((38e-5*f-203e-6*d)*(T?1:.55)+t*(814e-6*(1-L)-115e-6)),a[b]+=z*(T?-.226:.112),a[b+2]+=z*(T?-.383:.617)+L*B*123e-6*(d-.172*f)}}}import*as lt from"../../vendor/three.module.js";var{max:Kt,min:Ha,pow:Bo,sqrt:ur}=Math;function Ya(e,s){let l=new lt.Quaternion,n=new lt.Vector3,u=new lt.Vector3,p=new lt.Vector3,r=new lt.Vector3,o=new lt.Vector4,c=s==="tea"?-1:s==="bridge"?-.48:1;return(x,g)=>{e.getWorldQuaternion(l).invert(),e.getWorldPosition(r);let a=c*.198,i=.167,t=.514,f=.138*g;if(x.isScene)for(let d of x.children){if(!d.visible||!d.isLight||d.intensity<1e-4)continue;let h=d.intensity;if(d.isDirectionalLight)n.copy(d.getWorldPosition(u)).sub(d.target.getWorldPosition(p)).normalize();else if(d.isPointLight){n.copy(d.getWorldPosition(u)).sub(r);let y=Kt(.027,n.lengthSq());if(d.distance&&ur(y)>d.distance)continue;let w=d.distance?Bo(Kt(0,1-Bo(y/(d.distance*d.distance),2)),2):1;h=Ha(4.5,d.intensity*w/y),n.normalize()}else continue;n.applyQuaternion(l);let b=Math.sqrt(h)*Bo(Kt(0,n.x+.11),1.72)*(.237+.763*Math.max(0,n.z+.469));a+=b*n.y,i+=b*n.z,t+=b,f+=b*Kt(0,d.color.r-d.color.b)}return o.set(a/t,i/t,Ha(1,f/t),.708+.37*(1-Math.exp(-.926*t)))}}var Ja=`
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
`;import*as Qt from"../../vendor/three.module.js";var dr=Ja+`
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
`,gr=`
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
      float shelter=.59+.24*smoothstep(.3,4.2,top);
      sclera*=shelter*(.83-.221*smoothstep(.24,.95,wide))*vec3(.971,.923,.872);
      iris*=.86+.094*smoothstep(.76,3.4,top);
   #endif
   vec3 stroma=mix(sclera,iris,irisMask);
   #ifdef OPTICAL_BAKE
      diffuseColor.rgb=discPass>.5?iris:sclera;
   #else
      diffuseColor.rgb=stroma;
   #endif
`,br=`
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
      vec2 frame=vec2(-.18,.308);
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
      shine*=.727;
      colour*=.707+.293*smoothstep(.1,2.737,top);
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
   colour+=vec3(.54,.49,.464)*fluid*separation*facing*pupil.w*.77*(.56+.44*high);
   outgoingLight=max(vec3(0.),colour);
`;function Wa(e,s,l,n,u,p){let r=new Qt.MeshStandardMaterial({roughness:.75,side:Qt.DoubleSide});return r.name="瞳仁 · 虹膜与角膜",r.defines={...r.defines,LAMP_EYE:+(e==="lantern"),OVEN_EYE:+(e==="steam"),QUAY_EYE:+(e==="bridge")},r.onBeforeCompile=o=>{Object.assign(o.uniforms,{pupil:s,optic:l,illum:n,eyeAxis:u,wick:p}),o.vertexShader=`attribute float eyeGap;
     varying vec3 anterior,fromEye; varying vec2 bank; varying float aperture;
   `+o.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     anterior=position*1000.;bank=uv;aperture=eyeGap;
     vec3 ray=normalize(-(modelViewMatrix*vec4(position,1.)).xyz);
     fromEye=vec3(dot(ray,normalize(modelViewMatrix[0].xyz)),
        dot(ray,normalize(modelViewMatrix[1].xyz)),dot(ray,normalize(modelViewMatrix[2].xyz)));
   `),o.fragmentShader=dr+o.fragmentShader.replace("#include <color_fragment>",gr).replace("#include <opaque_fragment>",br+`
#include <opaque_fragment>`)},r}import*as re from"../../vendor/three.module.js";import*as ge from"../../vendor/three.module.js";var{sin:$t,cos:No,min:eo,max:Co,PI:vr,hypot:xr}=Math,yr={bridge:{salt:5667,upper:35,lower:22,reach:5.85,curl:.785,lift:-.061,splay:1.054,radius:.055},tea:{salt:1301,upper:39,lower:27,reach:6.94,curl:1.14,lift:.033,splay:1.045,radius:.055},lantern:{salt:7435,upper:38,lower:24,reach:6.67,curl:.867,lift:-.073,splay:1.24,radius:.05},steam:{salt:3121,upper:40,lower:25,reach:6.68,curl:.992,lift:-.051,splay:1.07,radius:.052}};function Ft(e,s,l){let n=eo(1,Co(0,(l-e)/(s-e)));return n*n*(3-2*n)}function wr(e,s){let l=[0];for(let n=1;n<e.length;n++){let u=e[n-1]*3,p=e[n]*3;l.push(l[n-1]+xr(s[u]-s[p],s[u+1]-s[p+1],s[u+2]-s[p+2]))}return n=>{let u=l.at(-1)*eo(.996,Co(.002,n)),p=0;for(;p<e.length-2&&l[p+1]<u;)p++;return{a:3*e[p],b:3*e[p+1],s:(u-l[p])/(l[p+1]-l[p])}}}function Ga(e,s,l,n,u){let p=yr[e],r=[],o=[],c=[],x=[],g=p.salt+(s<0?6277:1471),a=()=>(g=Math.imul(1664525,g)+1013904223>>>0)/4294967296,i=()=>a()+a()-1;for(let t=0;t<=1;t++){let f=wr(l[t],n),d=t?p.lower:p.upper;for(let h=0;h<d;h++){let b=(h+.5+.475*i())/d,y=t?.04+.777*b:.018+.831*b,w=Ft(.012,.198,y)*(1-Ft(.605,.973,y)),L=.23+.48*w+.29*$t(vr*b),A=a()<(t?.28:.108),T=p.splay*(.978-1.231*b)+.135*$t(b*7.14+1.4)+(t?.48:.284)*i()+(t?.23-.07*b:0),M=(t?-.68:p.curl)*(1+(t?.33:.157)*i())*(.772+.228*w)*(t?1:1-.48*Ft(.513,.863,y)),z=t?-.305+.261*i():p.lift+.16*i()-.098*b,m=(t?3.48:p.reach)*(.42+.59*L)*(1-.784*Ft(.536,.918,y))*(1+(t?.38:.245)*i()),B=A?1:t?1+(a()<.58)+(a()<.124):2+(a()<.83)+(a()<.42),U=.056*i(),D=.226*i();for(let k=0;k<B;k++){let S=k-(B-1)*.5,R=y+((t?.0087:.005)+.004*a())*S,j=m*(1+.185*i()-.08*Math.abs(S))*(A?.69:1),v=(t?.043:p.radius)*(.738+.369*a())*(.63+.37*L)*(A?.78:1),F=(t?.048:.02)*(.76+.71*a()),C=(t?.806:.886)*(.76+.27*a())*(.7+.3*L),q=s*(T+(t?.188:.067)*S+(t?.19:.128)*i()),V=z+(t?.123:.064)*S+(t?.187:.099)*i()+D*.41,N=M*(1+.126*i()),P=.173*i(),_=.128*i(),Y=[],E=o.length/3,I=.001*j/u,G=0,Z=0,K=0;for(let ae=0;ae<=u;ae++){if(ae){let he=(ae-.5)/u,Te=q+s*(U*he+P*he*he*(t?2.31:1.08)-(t?.233:.085)*S*he*he+(t?.13*he:0)),Se=V+N*(.52*he+.48*he*he)+_*he*he;G+=I*No(Se)*No(Te),Z+=I*No(Se)*$t(Te),K+=I*$t(Se)}let te=ae/u,be=.001*v*(.038+.962*(1-te**(t?1.46:1.8))),ie=F*(.77+.16*te+.63*te*te),pe=C*(1-.51*Ft(.64,1,te));Y.push({x:G,y:Z,z:K,w:be});for(let he of[-1,1])c.push(he,pe),o.push(ie,ie*.591,ie*.429);let fe=E+ae*2;ae&&x.push(fe-2,fe,fe-1,fe,fe+1,fe-1)}let ee=f(R),oe=(.52+.412*w)*(1+.072*i()),$=(t?-.066+.082*a():.015+.044*i())*.001,se=(t?-.251-.185*a():.105+.165*a())*.001;r.push({...ee,outset:$,height:se,lower:t,base:E,points:Y,roll:oe,f:R})}}}return{keys:r,index:x,color:o,edge:c}}function Za(e,s,l){let{data:n,width:u}=e.image,p=u/96;for(let{a:r,b:o,s:c,points:x,lower:g}of s){let i=(48+1e3*(l[r+1]+c*(l[o+1]-l[r+1])))*p-.5,t=eo(1,x[0].w/43e-6);for(let f=Co(0,Math.floor(i-p));f<=eo(u-1,i+p);f++){let d=(f-i)/p;for(let h=0;h<2;h++){let b=4*f+g+h*2,y=h?.315:.101,w=t*(h?.393:.886)*Math.exp(-d*d/(y*y));n[b]+=Math.round((255-n[b])*w)}}}e.needsUpdate=!0}var{sin:kr,cos:Sr,min:Ar,max:Tr}=Math,Bt=9;function Xa(e,s,l,n,u,p){let{keys:r,index:o,color:c,edge:x}=Ga(n,s,l,u,Bt);p&&Za(p,r,u);let g=new ge.BufferGeometry,a=()=>new ge.BufferAttribute(new Float32Array(c.length),3).setUsage(ge.DynamicDrawUsage),i=a(),t=a(),f=a(),d={value:1080},h=new ge.Vector4;g.setAttribute("position",i),g.setIndex(o),g.setAttribute("color",new ge.Float32BufferAttribute(c,3)),g.setAttribute("lashSide",new ge.Float32BufferAttribute(x,2)),g.setAttribute("lashSpan",t),g.setAttribute("lashFlow",f);let b=new ge.MeshBasicMaterial({vertexColors:!0,side:ge.DoubleSide,transparent:!0,depthWrite:!1,forceSinglePass:!0});b.name="睫毛 · 分簇",b.onBeforeCompile=M=>{M.uniforms.rasterHeight=d;let z=`varying vec3 silk; varying float opacityAt,across; 
`;M.vertexShader=z+`attribute vec3 lashSpan,lashFlow; attribute vec2 lashSide; uniform float rasterHeight;
`+M.vertexShader.replace("#include <project_vertex>",`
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
    `),M.fragmentShader=z+M.fragmentShader.replace("#include <opaque_fragment>",`
       float whisper=dot(normalize(silk),normalize(vec3(.491,.776,1.)));
       outgoingLight+=vec3(.0177,.012,.009)*exp(-whisper*whisper*14.2);
       diffuseColor.a=min(.981,1.389*opacityAt)*(1.-smoothstep(.197,1.014,abs(across)));
       #include <opaque_fragment>
    `)};let y=new ge.Mesh(g,b);g.boundingSphere=new ge.Sphere(new ge.Vector3(.072,0,0),.093),y.renderOrder=1,y.name=s<0?"右睫":"左睫",e.add(y),y.onBeforeRender=M=>{d.value=M.getCurrentViewport(h).w||1080};let w=new ge.Vector3,L=new ge.Vector3,A=new ge.Vector3,T=Array.from({length:Bt+1},()=>new ge.Vector3);return(M,z)=>{for(let m of r){let{base:B,a:U,b:D,s:k,lower:S,points:R,roll:j}=m,v=M[U]+k*(M[D]-M[U]),F=M[U+1]+k*(M[D+1]-M[U+1]),C=M[U+2]+k*(M[D+2]-M[U+2]),q=S?-.116*z:-(z*.79+.092*X(.45,.942,z))*j,V=m.height,N=m.outset,P=Sr(q),_=kr(q);for(let Y=0;Y<=Bt;Y++){let E=R[Y];T[Y].set(v+N+P*E.x-_*E.z,F+E.y,C+V+_*E.x+P*E.z)}for(let Y=0;Y<=Bt;Y++){let E=B+2*Y,I=T[Y];w.subVectors(T[Ar(Y+1,Bt)],T[Tr(Y-1,0)]).normalize(),A.set(.013,1,-s*.167),L.copy(A).addScaledVector(w,-w.dot(A)).setLength(R[Y].w),i.setXYZ(E,I.x+L.x,I.y+L.y,I.z+L.z),i.setXYZ(E+1,I.x-L.x,I.y-L.y,I.z-L.z),t.setXYZ(E,L.x,L.y,L.z),t.setXYZ(E+1,-L.x,-L.y,-L.z),f.setXYZ(E,w.x,w.y,w.z),f.setXYZ(E+1,w.x,w.y,w.z)}}i.needsUpdate=t.needsUpdate=f.needsUpdate=!0}}import*as De from"../../vendor/three.module.js";var{exp:Xs,abs:Ks,tanh:Qs}=Math;var Ka={tea:{eye:8.3,spacing:.7,span:1.074,tilt:-.36,arch:.49,brow:.03,cheek:1.7,apple:1.28,jaw:-.75,chin:3.77,tip:.42,nose:.866,mouth:-53.6,width:1.012,roll:.34,smile:1.05,raise:2.48},lantern:{eye:10.2,spacing:.03,span:1.096,tilt:.59,arch:-.12,brow:.26,cheek:-1.04,apple:.37,jaw:-2.58,chin:-.35,tip:2.23,nose:.834,mouth:-51.7,width:.91,roll:.1,smile:-.12,raise:.47},steam:{eye:9.2,spacing:1.49,span:1.011,tilt:.01,arch:.74,brow:-.82,cheek:2.26,apple:2.09,jaw:-2.46,chin:7.31,tip:.79,nose:.823,mouth:-53.45,width:.945,roll:.36,smile:.39,raise:4.25}};var{sin:Uo,cos:Qa,abs:en,PI:zr}=Math,$a=(e,s)=>Math.sign(e)*en(e)**s;function tn(e,s){let l=s==="bridge",n=l?1:s==="tea"?.931:s==="steam"?.958:.916,[u,p,r]=l?[80.279,-55.74,.02653]:s==="steam"?[74.382,-54.42,.03865]:s==="lantern"?[74.61,-52.162,.0391]:[75.082,-54.11,.03842],o=[],c=[],x=[],g=[],a=32,i=[[0,.824,.327],[.06,.922,.684],[.164,.971,.921],[.415,.987,.979],[.732,.996,.999],[1.443,1,1],[2.986,.987,1.09],[4.12,.936,1.134],[5.481,.857,1.098],[6.48,.755,1.038]];for(let h=0;h<4;h++){let b=h===0||h===3,y=[3.288,4.012,4.037,3.396][h],w=[-11.33,-4.041,4.042,11.407][h],L=[.197,-.041,-.029,-.053][h],A=p+(Ka[s]?.raise??0)+[.39,-.059,.078,.476][h]+(l?.054:.26),T=c.length/3;for(let z=0;z<i.length;z++){let[m,B,U]=i[z];for(let D=0;D<a;D++){let k=2*zr*D/a,S=$a(Uo(k),.57),R=(w+y*B*S+L*m*.047)*n,j=A+m+.241*S**6+.081*S*S+.324*S*L+.031*Uo(k*3.01),F=u-r*R*R+$a(Qa(k),.567)*1.704*U+.125*S*L-.039*m-.021*Uo(5.6*R);c.push(.001*F,.001*R,.001*j),x.push(D/a,m/7);let C=1-.971*De.MathUtils.smoothstep(m,.028,b?1.967:l?3.341:1.831),q=(.786+.217*Qa(k))*(.621+.379*Math.min(1,m*2.05))*(b?.648:.85)*(1-.28*S**6)*C*(1-.47*De.MathUtils.smoothstep(en(R),6.8,13.1));if(o.push(.486*q+.041,.38*q+.019,.321*q+.017),z){let V=T+(z-1)*a+D,N=T+(z-1)*a+(D+1)%a;g.push(V,N,N+a,V,N+a,V+a)}}}let M=T+a*(i.length-1);for(let z=1;z<a-1;z++)g.push(T,T+z+1,T+z,M,M+z,M+z+1)}let t=new De.BufferGeometry;t.setAttribute("position",new De.Float32BufferAttribute(c,3)),t.setAttribute("uv",new De.Float32BufferAttribute(x,2)),t.setAttribute("color",new De.Float32BufferAttribute(o,3)),t.setIndex(g),t.computeVertexNormals();let f=new De.MeshStandardMaterial({vertexColors:!0,roughness:.816,side:De.DoubleSide});f.name="釉质 · 门齿";let d=new De.Mesh(t,f);return d.name=(l?"舵手":s==="steam"?"青禾":s==="tea"?"云娘":"露珠")+" · 上颌切牙",d.receiveShadow=!0,e.add(d),h=>{let b=De.MathUtils.smoothstep(h,l?.00148:.00137,l?.00593:.00318);f.color.setScalar(.037+(l?.964:.394)*b)}}var{sin:Nt,cos:jo,sqrt:ii,abs:Mr,min:Ut,max:Ct,exp:on}=Math;function an(e,s,l,n,u,p){let r=new re.BufferGeometry,o=n+1,c=[],x=[],g=[],a=0;for(let d=0;d<l;d++){g[d]=a;let h=d===0||d===l-1;for(let b=0;b<(h?1:o);b++)x.push(d/(l-1),h?.5:b/n),a++}let i=u<0?(d,h,b)=>c.push(d,b,h):(d,h,b)=>c.push(d,h,b);for(let d=0;d<l-1;d++)for(let h=0;h<n;h++){let b=g[d]+h,y=g[d+1]+h;d===0?i(0,y,y+1):d===l-2?i(b,a-1,b+1):(i(b,y,y+1),i(b,y+1,b+1))}let t=new re.BufferAttribute(new Float32Array(a*3),3).setUsage(re.DynamicDrawUsage);r.setAttribute("position",t),r.setAttribute("normal",new re.BufferAttribute(new Float32Array(a*3),3)),r.setAttribute("uv",new re.Float32BufferAttribute(x,2)),r.setIndex(c);let f=new re.Mesh(r,p);return r.boundingSphere=new re.Sphere(new re.Vector3(.072,0,0),.095),f.name=s,f.receiveShadow=!0,e.add(f),{obj:f,p:t,starts:g,g:r,done(){t.needsUpdate=!0,Ze(r)}}}function Lr(e,s,l){let n=new re.BufferGeometry,u=[],p=[],r=[],o=s[0].length,c=8;for(let i=0;i<=1;i++){let t=i*o*(c+1);for(let f=0;f<o;f++){let d=f/(o-1),h=X(.674,.935,d),b=X(.421,.146,d);for(let y=0;y<=c;y++){let w=t+f*(c+1)+y,L=y/c,A=(i?.672+.319*Nt(Math.PI*L):.492+.548*L)*(.886+.099*Nt(1.67*f)+.08*jo(2.371*f))*(1-.32*b),T=i?[.264+.088*h,.121,.093]:[.064+.058*h,.0227,.0177];if(p.push(T[0]*A,T[1]*A,T[2]*A),r.push(d,L,i),f+1===o||y===c)continue;let M=w+c+1;i===0==l>0?u.push(w,w+1,M,M,w+1,M+1):u.push(w,M,w+1,w+1,M,M+1)}}}let x=new re.BufferAttribute(new Float32Array(p.length),3).setUsage(re.DynamicDrawUsage);n.setAttribute("position",x),n.setAttribute("color",new re.Float32BufferAttribute(p,3)),n.setIndex(u);let g=new re.MeshStandardMaterial({vertexColors:!0,roughness:.422,side:re.DoubleSide});g.name="眼睑 · 睫缘",n.setAttribute("lidBank",new re.Float32BufferAttribute(r,3)),g.onBeforeCompile=i=>{i.vertexShader=`attribute vec3 lidBank; varying vec3 vBank;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vBank=lidBank;`),i.fragmentShader=`varying vec3 vBank;
`+i.fragmentShader,i.fragmentShader=i.fragmentShader.replace("#include <aomap_fragment>",`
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
    `)};let a=new re.Mesh(n,g);return a.name="睑缘",a.receiveShadow=!0,n.boundingSphere=new re.Sphere(new re.Vector3(.072,0,0),.083),e.add(a),(i,t)=>{for(let f=0;f<=1;f++){let d=s[f];for(let h=0;h<o;h++){let b=d[h]*3,y=(f*o+h)*(c+1),w=h/(o-1),A=(.075+.925*X(0,.196,Ut(w,1-w)))*(f?238e-6:1e-4)*(.998-.22*Nt(w*6+2))*(f?1-.742*t:1);for(let T=0;T<=c;T++){let M=Math.PI*(T/c-.531),z=jo(M)*A,m=Nt(M)*A*1.12,B=f?.79+.12*Nt(2.3*h)+.087*jo(h*.835):.91,U=f?-.438:.18;x.setXYZ(y+T,i[b]+z*B,i[b+1]+.23*l*z,i[b+2]+B*((f?-m:m)+A*U))}}}x.needsUpdate=!0,Ze(n)}}function Do(e,s,l,n,u,p,r){let[o,c]=l,x={value:new re.Vector4},g={value:new re.Vector4},a={value:new re.Vector4},i={value:new re.Vector2},t={value:new re.Vector4},f=Wa(u,x,g,a,i,t),d=o.length,{obj:h,p:b,starts:y,g:w,done:L}=an(e,s>0?"左眼 · 角膜":"右眼 · 角膜",d,24,s,f),A=new re.BufferAttribute(new Float32Array(b.count),1).setUsage(re.DynamicDrawUsage);w.setAttribute("eyeGap",A);let T=Xa(e,s,l,u,p,r),M=Lr(e,l,s);return(z,m,B,U)=>{a.value.copy(U),t.value.w=0;let D=s<0?m.eyes.right:m.eyes.left,[k,S]=D.iris;if(m.flame){let N=m.flame,P=N.x-.074,_=N.y-k*.001,Y=N.z-S*.001,E=Math.max(.001,Math.hypot(P,_,Y)),I=m.heat*(.54+.46*m.twilight)*X(.05,.42,P)/(.62+1.6*E*E);t.value.set(P/E,_/E,Y/E,I)}x.value.set(k,S,n?m.irisRadius??6.16:m.role==="tea"?5.59:m.role==="steam"?5.66:5.68,1-X(.747,.97,B));let R=m.twilight,j=(m.acting?2.357+(m.lightResponse||0):2.33)+.717*R+.127*m.attention+.066*m.inhale-.091*m.effort,v=n?1.705+.286*R+.35*(j-2.37-.717*R):1.547+.246*R+.29*(j-2.37-.717*R);g.value.set(R,v,s<0?.113:.716,n?.881:m.role==="lantern"?.627:m.role==="steam"?.749:.412);let F=D.axis[1]/D.axis[0],C=D.axis[2]/D.axis[0];i.value.set(F,C);let q=0,V=0;for(let N=2;N<d-2;N++){let P=o[N]*3,_=c[N]*3,Y=1e3*(z[P+2]-z[_+2]),E=Ut(.842,Ct(.158,(1e3*z[P+2]-S)/Ct(.01,Y))),I=1e3*((1-E)*z[P+1]+E*z[_+1])-k,G=1e3*z[P+2]-E*Y-S,Z=on(-I*I*.573);q+=Z*(1e3*((1-E)*z[P]+E*z[_])+.0423*Y*Y*E*(1-E)+.419+I*F+G*C),V+=Z}q=q/Ct(V,1e-4)+.186;for(let N=0;N<d;N++){let P=o[N]*3,_=c[N]*3,Y=y[N],E=z[P],I=z[P+1],G=z[P+2],Z=G-z[_+2];A.array.fill(Ct(0,Z*1e3),Y,Y+(N===0||N===d-1?1:25));let K=Ut(38e-5,Z*.341),ee=42.3*Z*Z;if(b.setXYZ(Y,E,I,G),!(N===0||N===d-1)){for(let oe=1;oe<24;oe++){let $=oe/24,se=4*$*(1-$),ae=E+$*(z[_]-E),te=I+$*(z[_+1]-I),be=G-$*Z,ie=te*1e3-k,pe=be*1e3-S,fe=421e-6*on(-(ie*ie+pe*pe)*.049),he=K*Ut(1,se*3.25),Te=ae+ee*$*(1-$)+fe*se*(1-B)-he,Se=ie*ie+pe*pe,de=.001*(q-F*ie-C*pe-.05897*Se-182e-6*Se*Se),ve=X(42.7,8,Se)*X(.00206,.00719,Z)*X(.032,.573,se),Re=de-Te,Oe=Re>0?.00119:939e-6,Ue=Re*Oe/Math.sqrt(Oe*Oe+.73*Re*Re);b.setXYZ(Y+oe,Te+ve*Ue,te,be)}b.setXYZ(Y+24,z[_],z[_+1],z[_+2])}}A.needsUpdate=!0,L(),T(z,B),M(z,B),h.userData.pose={iris:[k,S],fold:B,inner:v,radius:x.value.z,twilight:R}}}function nn(e,s,l){let[n,u]=s,p=n.length,r=l==="bridge",o=tn(e,l),c=new re.MeshStandardMaterial({roughness:.474,vertexColors:!0,side:re.DoubleSide});c.name="唇缝 · 内缘",r||c.emissive.setRGB(.081,.019,.013);let{g:x,p:g,starts:a,done:i}=an(e,"口内",p,12,-1,c),t=new re.BufferAttribute(new Float32Array(g.count*3),3);return x.setAttribute("color",t),(f,d)=>{let h=f[3*n[p>>1]+2]-f[3*u[p>>1]+2],b=X(r?.00244:.00132,r?.0047:.00241,h);for(let y=0;y<p;y++){let w=n[y]*3,L=u[y]*3,A=a[y],T=f[w],M=f[w+1],z=f[w+2],m=Ct(0,z-f[L+2]);if(g.setXYZ(A,T,M,z),t.setXYZ(A,.049,.007,.0046),!y||y===p-1)continue;let B=X(.017,.005,Mr(M)),U=X(38e-5,.00107,m),D=Ut(r?.0091:.00752,m*(r?1.388:1.411)+b*U*B*(r?.00468:.00573))*(.79+.21*B);o&&y===p>>1&&o(m);for(let k=1;k<=12;k++){let S=k/12,R=1-4*S*(1-S),v=1-(.882*((1-S)**13+S**4)+.118*R*R);g.setXYZ(A+k,T+(f[L]-T)*S-D*v,M+(f[L+1]-M)*S,z+(f[L+2]-z)*S);let F=v*b*U*B;t.setXYZ(A+k,.023+R*.045+.038*F,.0034+.0073*R+.012*F,.00299+.0051*R+.009*F)}}t.needsUpdate=!0,i()}}import*as we from"../../vendor/three.module.js";var{sin:to,cos:Rr,PI:Fr,sqrt:Br,max:Nr,min:ci}=Math,rn=new WeakMap;async function sn(e){let s=await fetch(new URL("./art/groom-"+e+".bin",new URL("../six/",import.meta.url).href));if(s.ok===!1)throw Error("Missing follicle bindings for "+e);return new Uint16Array(await s.arrayBuffer())}function ln(e,s){rn.set(e,s)}function Cr(){let e=new we.MeshBasicMaterial({vertexColors:!0,transparent:!0,depthWrite:!1,side:we.DoubleSide,forceSinglePass:!0});return e.name="眉须 · 透光",e.onBeforeCompile=s=>{let l=`varying vec3 down,rootN,ray;
varying float fine;
`;s.vertexShader=l+`attribute vec3 along;
attribute float fibre;
`+s.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    rootN=normalMatrix*normal;
    down=normalMatrix*along;
    ray=-(modelViewMatrix*vec4(position,1.)).xyz;
    fine=fibre;
   `),s.fragmentShader=l+s.fragmentShader.replace("#include <opaque_fragment>",`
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
   `)},e}function cn(e,s,l,n){let u=rn.get(s),p=typeof innerWidth=="number"&&innerWidth<740,r=s.attributes.position.array,o=s.attributes.normal.array,c=Cr(),x=[];for(let a=0;a<u.length;){let i=u[a++],t=u[a++],f=u[a++],d=3+6*(f+1);x.push({type:i,start:a,length:t,count:f,stride:d}),a+=d*t}function g(a,i){if(!a.length)return;let t=new we.BufferGeometry,f=[],d=[],h=[],b=[],y=n==="tiller"&&i,w=[];for(let{type:v,start:F,length:C,count:q,stride:V}of a){let N=v===3?.94:v===4?1.02:1;for(let P=0;P<C;P++){if(n&&(v===4&&(n==="mate"||n==="artist"&&(P%4!==1||Math.abs(r[3*u[F+P*V+3]+1])>.0185))||v===5&&(n==="mate"||n==="artist")||v===3&&(n==="artist"&&P%4!==1||n==="mate"&&P%2===0||n==="tiller"&&P%4===2))||p&&(v===6&&P%4!==1||P%3===2))continue;let _=F+V*P,Y=f.length/4,E=3*u[_+3],I=to(115.13*P+17*v),G=Rr(1.716*P+.3*v),Z=Math.min(1,Math.abs(r[E+1])/.034),K=v===5?(11.3+4.8*I+2.73*G)*(1-.543*Z*Z):v===4?(.852+6.47*Z**3)*(1+.31*G):0;y&&K>0&&w.push([d.length/10,q,Math.sign(r[E+1]),K,Z,I,G,v===4]);let ee=1e-8*u[_]*N*(y&&v!==6?1.28:1),oe=u[_+1]/65535,$=u[_+2]/65535;for(let se=0;se<=q;se++){let ae=se/q,te=v===0?to(Fr*ae)**.6:.142+.836*(1-ae*ae),be=ee*(.342+.725*te),ie=(v===6?1:.72+.21*ae+.067*to(22*ae+_))*oe,pe=$*(.17+.83*te)*(v===3?.811:1)*(n==="artist"?.66:n==="mate"?.85:1);for(let de=0;de<2;de++){if(n==="tiller"&&v!==6){let ve=(.064+.391*(P*11939%313)/313)*(.8+.2*ae);f.push(ve,ve*.907,ve*.826,pe)}else v===6?f.push(ie,ie*.701,ie*.454,pe):f.push(ie,ie*(v===0?.84:.636),ie*(v===0?.754:.448),pe);b.push(v)}if(se<q){let de=Y+2*se;h.push(de,de+1,de+2,de+2,de+1,de+3)}let fe=_+3+se*6,he=u[fe+3]/65535,Te=u[fe+4]/65535,Se=(u[fe+5]-180)*1e-6;d.push(u[fe]*3,u[fe+1]*3,u[fe+2]*3,he,Te,1-he-Te,Se,be,se===0?0:-3,se===q?0:3)}}}let L=new Float32Array(d),A=L.length/10,T=new Float32Array(A*3),M=[];for(let[v,F,C,q,V,N,P,_]of w)for(let Y=1;Y<=F;Y++){let E=Y/F,I=.001*E*q,G=to(3.48*E+N)*.145;M.push((v+Y)*3,I*(.26+.173*P+.17*G-.12*E),I*(C*(_?.349:-.315*V)+.133*N+G*P),-I*(.72+.284*E))}let z=new Float32Array(M),m=new Float32Array(A*6),B=new Float32Array(A*6),U=new Float32Array(A*6),D=new we.BufferAttribute(m,3),k=new we.BufferAttribute(B,3),S=new we.BufferAttribute(U,3);t.setAttribute("position",D),t.setAttribute("normal",k),t.setAttribute("along",S),t.setAttribute("color",new we.Float32BufferAttribute(f,4)),t.setAttribute("fibre",new we.Float32BufferAttribute(b,1)),t.setIndex(h);let R=new we.Mesh(t,c);R.name=i?"眉梢与胡须":"绒发与鬓角",t.boundingSphere=new we.Sphere(new we.Vector3,.167),R.renderOrder=1,e.add(R);function j(){for(let v=0,F=0,C=0;v<L.length;v+=10,F+=3,C+=6){let q=L[v],V=L[v+1],N=L[v+2],P=L[v+3],_=L[v+4],Y=L[v+5],E=L[v+6];for(let I=0;I<3;I++){let G=o[q+I]*P+o[V+I]*_+o[N+I]*Y;T[F+I]=r[q+I]*P+r[V+I]*_+r[N+I]*Y+E*G,B[C+I]=B[C+I+3]=G}}for(let v=0;v<z.length;v+=4){let F=z[v];T[F]+=z[v+1],T[F+1]+=z[v+2],T[F+2]+=z[v+3]}for(let v=0,F=0,C=0;v<L.length;v+=10,F+=3,C+=6){let q=F+L[v+8],V=F+L[v+9],N=T[V]-T[q],P=T[V+1]-T[q+1],_=T[V+2]-T[q+2],Y=B[C],E=B[C+1],I=B[C+2],G=E*_-I*P,Z=I*N-Y*_,K=Y*P-E*N,ee=L[v+7]/Nr(1e-7,Br(G*G+Z*Z+K*K));m[C]=T[F]-G*ee,m[C+3]=T[F]+G*ee,m[C+1]=T[F+1]-Z*ee,m[C+4]=T[F+1]+Z*ee,m[C+2]=T[F+2]-K*ee,m[C+5]=T[F+2]+K*ee,U[C]=U[C+3]=N,U[C+1]=U[C+4]=P,U[C+2]=U[C+5]=_}D.needsUpdate=k.needsUpdate=S.needsUpdate=!0}if(j(),i)return D.setUsage(we.DynamicDrawUsage),k.setUsage(we.DynamicDrawUsage),S.setUsage(we.DynamicDrawUsage),j}return g(x.filter(a=>a.type<3),!1),g(x.filter(a=>a.type>=3),!0)}var{abs:oo,sign:Mi,exp:Qe,min:ao,max:rt}=Math,Ae=e=>e*e,jt=new WeakMap;async function Li(e,s=e==="yun"?"tea":e==="helmsman"?"bridge":"steam"){return(await Ur(e,s))()}async function Ur(e,s){let[l,n,u]=await Promise.all([fetch(new URL("./art/"+e+".bin",new URL("../six/",import.meta.url).href)),sn(s),qa(s)]);if(l.ok===!1)throw Error("Missing facial rig "+e);let p=await l.arrayBuffer(),[r,o]=new Uint32Array(p,0,2);return()=>{let c=new Ce.BufferGeometry,x=Float32Array.from(new Int16Array(p,8,r*3),i=>i/255e3),g=Float32Array.from(new Uint16Array(p,8+6*r,r*2),i=>i/65535);c.setAttribute("position",new Ce.BufferAttribute(x,3).setUsage(Ce.DynamicDrawUsage)),c.setAttribute("uv",new Ce.BufferAttribute(g,2)),c.setIndex(new Ce.BufferAttribute(new Uint16Array(p,8+10*r,o),1)),c.addGroup(0,o,4);let a=new Int16Array(p,8+10*r+2*o);if(a.length%7!==0)throw Error("Invalid motion block on "+e);return jt.set(c,a.slice()),ln(c,n),_a(c,u),c}}function jr(e,s){let l=s==="bridge",n=s==="tea",u=s==="steam",p=e.attributes.position,r=p.array,o=r.slice(),c=jt.get(e),x=1/26e5,g=[];for(let m=0;m<o.length;m+=3){let B=o[m]*1e3,U=o[m+1]*1e3,D=o[m+2]*1e3,k=l?D:D+5.976*X(2,-56,D)*X(7,63,B);if(B<14||k>55)continue;let S=oo(U),R=Math.tanh(U*.195),j=X(32,63,B),v=X(29,58,B)*Qe(-Ae((S-39)/21)-Ae((k+17)/16)),F=j*Qe(-Ae((S-32)/14)-Ae((k+2)/9.4)),C=X(43,66,B)*Qe(-Ae((S-20)/12.6)-Ae((k+(l?51:44))/11.3)),q=X(l?-47:-40,l?-76:-66,k)*X(17,69,B),V=X(-28,-62,k)*X(10,56,B),N=j*Qe(-Ae((S-14)/6.5)-Ae((k+23)/6.03)),P=X(29,59,B)*Qe(-Ae((S-29)/24)-Ae((k-28)/10.16)),_=X(29,56,B)*Qe(-Ae((S-44)/12)-Ae((k-28)/10.71)),Y=j*Qe(-Ae((S-7)/9.3)-Ae((k+(l?45:36))/9.72)),E=j*Qe(-Ae(S/18.61)-Ae((k+(l?51:44))/12.2)),I=X(46,59,B)*Qe(-Ae((S-18+.316*(k+31))/3)-Ae((k+30)/14.4));v+F+C+q+V+N+P+_+Y+E+I<.002||g.push(m,R,v,F,C,q,V,N,P,_,Y,E,I)}let a=new Float32Array(g),i=[0,0],t=s!=="lantern",f=new Uint8Array(p.count);for(let m=0;m<a.length;m+=13)f[a[m]/3]=1;for(let m=0;m<c.length;m+=7)f[c[m]&65535]=1;for(let m of[...ye.R,...ye.L])for(let B of m)f[B]=1;let d=t?ya(o,f,e.index.array):null,h=t?xa(o,f):null;Ze(e);let b=ta(e,f),y=ea(p,f),w=Oa(o,c,ye.lips),L=new Float32Array(a.length/13);if(t)for(let m=0;m<a.length;m+=13){let B=a[m],U=o[B]*1e3,D=Math.abs(o[B+1]*1e3),k=o[B+2]*1e3;L[m/13]=X(42,62,U)*Qe(-Ae((D-32)/14.4)-Ae((k-2)/12))}let A=new Float32Array(a.length/13),T=new Float32Array(a.length/13);for(let m=0;m<a.length;m+=13){let B=a[m],U=o[B]*1e3,D=oo(o[B+1])*1e3,k=o[B+2]*1e3,S=(o[B+1]<0?ye.R:ye.L)[0],R=oo(o[S[0]*3+1])*1e3,j=oo(o[S.at(-1)*3+1])*1e3,v=(D-j)/(R-j);v>0&&v<1&&(A[m/13]=.001*X(45,62,U)*X(-4,6,k)*X(29,16,k)*4*v*(1-v),T[m/13]=A[m/13]*Qe(-Ae((v-.19)/.207)))}let M=[0,0];function z(m){r.set(o);let B=(l?.018:n?-.014:u?.005:-.043)+rt(0,-m.z)*(l?.056:t?.059:.083)-.064*m.surprise-.024*rt(m.z,0)+m.squint+(m.lidLag??0)+(.029*rt(0,m.z-1.15)+.071*m.liftDelay),U=0;for(let k=0;k<2;k++){let S=(.009+m.asym*.124+(m.lidOffset||0))*(l?.67:.58),R=rt(-.198,ao(.456,B+(k?S:-S))),j=(k?m.lidL:m.lidR)??m.blink,v=m.z+(k?m.eyeSkew:-m.eyeSkew);M[k]=(v*(v>0?.512:l?.46:.395)-.45*m.liftDelay)*(1-.91*j)-(n?1.22:u?1.055:.968)*j;let F=t?rt(-.135,ao(.493,R+.011*m.acting-.095*m.lower)):R;i[k]=F+(.997-F)*j}for(let k=0;k<a.length;k+=13){let S=a[k],R=a[k+1],j=a[k+2],v=a[k+3],F=a[k+4],C=a[k+5],q=a[k+6],V=a[k+7],N=a[k+8],P=a[k+9],_=a[k+10],Y=a[k+11],E=a[k+12],I=m.grin+m.asym*R,G=m.brow+R*m.archAside,Z=(m.smileCheek||0)+R*(m.cheekSide||0),K=(l?1.073:n?.65:u?1.547:1.282)+m.effort*.277,ee=(l?2.7:n?2.626:u?3.01:2.84)*I-K,oe=.214*m.breath+.109*m.effort+.123*m.jaw+.317*m.crease-.133*m.inhale+.628*m.vent;r[S]+=.001*(j*(1.512*I+.169*m.inhale+.51*Z)-.613*E*m.crease-1.044*F*I-.251*q*m.jaw+1.272*Y*m.purse+.31*N*G+.227*V*oe+v*(.46*m.squint+.241*m.crease)),r[S+1]+=.001*(R*(2.063*F*I+.543*j*I+.68*V*oe-1.079*Y*m.purse-.603*N*m.effort)+m.shift*q),r[S+2]+=A[k/13]*M[R>0?1:0]-.936*T[k/13]*m.blink+.001*(F*ee+L[k/13]*(m.gather||0)*.92+j*(1.817*I+.684*Z)+v*(.499*m.grin+.728*m.squint+.573*Z)+.438*_*I-(.714*C+.064*q)*m.jaw+2.597*G*N+.913*P*(m.surprise+R*m.archAside-.151*G)+.29*V*oe)}for(let k=0;k<c.length;k+=7){let S=3*(c[k]&65535);if(U=i[o[S+1]>0?1:0],t){let R=o[S+1]>0,j=R?m.domeL:m.domeR,v=R?m.slipL:m.slipR,F=rt(0,-c[k+3]*x),C=m.blink*(1-m.blink);r[S]+=c[k+1]*U*x+c[k+4]*x*(U*(1-U)-.29*C)+F*j*.29,r[S+1]+=F*v*.69}else r[S]+=(c[k+1]*U+c[k+4]*U*(1-U))*x;r[S+1]+=c[k+2]*U*x,r[S+2]+=(c[k+3]*U+c[k+5]*m.jaw*.835+c[k+6]*.144*m.grin)*x}d?.(r,m);let D=t&&rt(i[0],i[1])>.6;D&&h(r,!1);for(let k=0;k<2;k++){let[S,R]=k?ye.L:ye.R;for(let j=1;j<S.length-1;j++){let v=S[j]*3,F=R[j]*3,C=o[v+2]-o[F+2],q=X(.6,.958,i[k]),V=(C*(1-i[k])-(r[v+2]-r[F+2]))*q,N=t?.745+.35*(m.shutter-.745):.745;r[v+2]+=N*V,r[F+2]-=(1-N)*V;let P=(r[F]-r[v])*.5*q,_=(r[F+1]-r[v+1])*.5*q;r[v]+=P,r[F]-=P,r[v+1]+=_,r[F+1]-=_}}if(D&&h(r,!0),w(r,m),!l){let[k,S]=ye.lips;for(let R=1;R<k.length-1;R++){let j=3*k[R]+2,v=3*S[R]+2,F=.5*rt(0,32e-6*Math.sin(Math.PI*R/(k.length-1))-(r[j]-r[v]));r[j]+=F,r[v]-=F}}return y(),b(),i}return{bind:o,act:z}}function Ri(e,s,l,n,u,p){Da(s,n,jt.get(s)),p?.fit(s,jt.get(s));let r=p?.crew;r?.fit(s,jt.get(s));let o=n==="bridge"?null:s.attributes.position.array.slice();Fa(s),Ia(s,e,u,n,r?.earMap||l.map),r&&s.deleteAttribute("panelAt");let c=n==="bridge",x=jr(s,n),g=r?.drive||(n==="lantern"?Ua(n,l):Ta(n,l));s.setAttribute("features",new Ce.BufferAttribute(x.bind,3)),o&&s.setAttribute("skinRest",new Ce.BufferAttribute(o,3));let a=Ea(l,u,c,r?null:p?.sheet,n!=="lantern",n,r),i=new Ce.Mesh(s,l);i.userData.eyelidFold=a.lids,i.castShadow=!0,i.receiveShadow=!0,s.boundingSphere=new Ce.Sphere(new Ce.Vector3,.169),i.name=r?"CrewFace":"BakerFace",i.userData.role=n,e.add(i);let t=Go(x.bind,ye,n,e),f=l.userData.fixation={value:new Ce.Vector3},d=Do(e,-1,ye.R,c,n,x.bind,a.follicles),h=Do(e,1,ye.L,c,n,x.bind,a.follicles),b=Ya(e,n),y=nn(e,ye.lips,n),w=cn(e,s,n,r?.id),L=(A,T,M,z=0,m=0,B=0,U=0,D=0,k)=>{let S=g(e,A,T,M,z,m,B,U,D,k,t.look?.(M,k));if(S.liftDelay=k?.act?.liftDelay??k?.liftDelay??0,n==="lantern"){let C=k?.blinkSkew??0;S.lidR=rt(0,ao(1,S.blink-C)),S.lidL=rt(0,ao(1,S.blink+C))}let R=e;for(;R.parent;)R=R.parent;if(S.twilight=R.userData.twilight??0,S.role=n,r&&(S.irisRadius=r.radius),!c){let C=n==="steam"?.38:n==="tea"?.42:.58;S.jaw*=C,S.brow*=n==="lantern"?.38:.67,S.grin*=n==="lantern"?.48:.78,S.press+=.6*(1-S.press)*(1-X(.8,2.6,S.jaw)),S.press+=.095*(1-S.press)*(1-X(.36,1.62,S.jaw))}S.flame=k?.flame?e.worldToLocal(k.flame):null,S.heat=k?.heat??0,e.userData.focus=t(S),f.value.set(S.x,S.z,S.converge);let j=x.act(S);a?.set(S.crease,S.brow,S.effort,S.purse),a.colorRise.value=S.flush,n!=="lantern"&&(a.expression.set(S.lower,S.cheekSide,S.dimples,S.cornerLead),a.creaseDetail.set(S.joy,S.innerLift,S.soften)),a.lids.set(...j);let v=s.attributes.position.array,F=b(R,S.twilight);return d(v,S,j[0],F),h(v,S,j[1],F),y(v,S),w?.(),oa(i),e.userData.performance=S,S};return L(0,0,null),{move:L,face:i}}var Po,Dr=[];async function Ni(...e){if(!Po){let u=new Image;u.src=new URL("./art/warp.webp",new URL("../six/",import.meta.url).href),Po=u.decode().then(()=>u)}let s=await Po,l=s.width/2,n=s.height/2;return e.map(u=>Dr[u]??=Qo(612,(p,r)=>{p.drawImage(s,l*(u%2)+5,n*Math.floor(u/2)+5,l-10,n-10,0,0,r,r)}))}export{gt as a,As as b,qr as c,_r as d,Ir as e,Er as f,wo as g,Kr as h,Qr as i,na as j,ra as k,ca as l,So as m,is as n,ls as o,fs as p,lr as q,Li as r,Ur as s,Ri as t,Ni as u};

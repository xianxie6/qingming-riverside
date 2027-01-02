import*as v from"../../vendor/three.module.js";var{sin:z,cos:C,PI:ht,exp:zt,sqrt:ze,abs:Be,pow:Me,max:re,min:ae}=Math,lt=2*ht,se=(e,n=0,s=1)=>ae(s,re(n,e)),ce=e=>(e=se(e),e*e*(3-2*e)),R=(e,n,s)=>ce((s-e)/(n-e)),Ce=(e,n,s)=>e+(n-e)*s,Ht=692,ie=()=>(Ht=Math.imul(1664525,Ht)+1013904223>>>0)/4294967296,A=(...e)=>new v.Vector3(...e),le=e=>new v.Color(e);function Et(e,n=0,s=0,t=0){let a=new v.Group;return e.add(a),a.position.set(n,s,t),a}var Ae=(e,n={})=>new v.MeshStandardMaterial({color:e,roughness:.62,...n});function W(e,n,s,t=0,a=0,o=0,r=!0){let i=new v.Mesh(n,s);return e.add(i),i.position.set(t,a,o),i.castShadow=r,i.receiveShadow=!0,i}function Te(e,n,s,t=0,a=128){return W(e,new v.LatheGeometry(n.map(o=>new v.Vector2(...o)),a),s,0,t)}var fe=new v.SphereGeometry(1,24,16);function Fe(e,n,s,t,a,...o){let r=W(e,fe,n,s,t,a);return r.scale.set(...o),r}function ke(e,n,s,t,a=24,o=8){return W(e,new v.TubeGeometry(new v.CatmullRomCurve3(n.map(r=>A(...r))),a,s,o,!1),t)}function Pt(e,n,s,t=!1){let a=[],o=[],r=[],i=[];for(let d=0;d<=n;d++)for(let l=0;l<=e;l++){let h=l/e,b=d/n,[m,p,c,u=h,g=b,y]=s(h,b,d,l);a.push(m,p,c),o.push(u,g),y&&i.push(...y);let x=d*(e+1)+l,w=x+e+1;d<n&&l<e&&r.push(...t?[x,w,x+1,w,w+1,x+1]:[x,x+1,w,w,x+1,w+1])}let f=new v.BufferGeometry;for(let[d,l,h]of[["position",a,3],["uv",o,2],["color",i,3]])l.length&&f.setAttribute(d,new v.Float32BufferAttribute(l,h));return f.setIndex(r),f.computeVertexNormals(),f}function mt(e,n){let s=document.createElement("canvas");s.width=s.height=e,n(s.getContext("2d"),e);let t=new v.CanvasTexture(s);return t.colorSpace=v.SRGBColorSpace,t.anisotropy=4,t.wrapS=t.wrapT=v.MirroredRepeatWrapping,t}function Ve(e,n){let s=b=>[0,1,2,3].map(m=>mt(640,(p,c)=>{let u=b.width/2;p.drawImage(b,m%2*u+5,Math.floor(m/2)*u+5,u-10,u-10,0,0,c,c)})),[t,a,o,r]=s(e),[i,f,d,l]=s(n),h=mt(512,(b,m)=>{let p=b.createImageData(m,m);for(let c=0;c<p.data.length;c+=4){let u=ie()**4*156+80;p.data.set([u,u,u,255],c)}b.putImageData(p,0,0)});return{cane:t,wood:a,crumb:o,meat:r,pores:h,dermis:i,cloth:f,glaze:d,dough:l}}var pe=mt(128,(e,n)=>{let s=e.createRadialGradient(64,64,0,64,64,64);for(let[t,a]of[[0,.99],[.53,.75],[.85,.22],[1,0]])s.addColorStop(t,"rgba(28,8,1,"+a+")");e.fillStyle=s,e.fillRect(0,0,n,n)});function qe(e,n,s,t,a,o,r){let i=W(e,new v.PlaneGeometry(a,o),new v.MeshBasicMaterial({map:pe,transparent:!0,opacity:r,depthWrite:!1}),n,s,t,!1);return i.rotation.x=-ht/2,i.receiveShadow=!1,i}function Ie(e,n,s,t,a=!0){let o=new v.InstancedMesh(n,s,t.length),r=new v.Object3D;return t.forEach(([i,f,d,l,h,b,m=0,p=0,c=0,u],g)=>{r.position.set(i,f,d),r.rotation.set(m,p,c),r.scale.set(l,h,b),r.updateMatrix(),o.setMatrixAt(g,r.matrix),u&&o.setColorAt(g,le(u))}),e.add(o),o.castShadow=a,o.receiveShadow=!0,o}function Rt(e=11,n=7,s=1){let t=A(),a=A(),o=A(),r=A(),i=A(),f=A(),d=A(),l=A(),h=-1e3;return(b,m)=>{let p=b-h;if(!Number.isFinite(p)||p<0||p>.174)f.setScalar(0),d.setScalar(0),t.setScalar(0),i.setScalar(0);else if(p>1e-5){a.subVectors(m,o).divideScalar(p).clampLength(0,174);let c=1-zt(-21.3*p);l.copy(t),t.lerp(a,c),a.subVectors(t,l).divideScalar(p).clampLength(0,713),i.lerp(a,1-zt(-16.74*p)),r.copy(t).multiplyScalar(-.0181*s).addScaledVector(i,-.00365*s).clampLength(0,2.91*s);let u=zt(-n*p),g=C(e*p),y=z(e*p)/e;l.copy(f).sub(r),f.copy(r).addScaledVector(l,u*(g+n*y)).addScaledVector(d,u*y),d.multiplyScalar(u*(g-n*y)).addScaledVector(l,-u*(n*n+e*e)*y)}return o.copy(m),h=b,f}}var xt=e=>zt(-e*e),tt=(e,n)=>xt(e/n)-.714*xt((e-n*.965)/(.678*n));function Le(e,n,s,t){let{azimuth:a,root:o}=e,r=e.N,i=n.carry,f=n.silk,d=!!n.place,l=s*.318+(f?.32:i?.906:d?1.17:1.627),h=new Float32Array((r+1)*(o+1)*7),b=f?1.23:i?.926:d?1.344:1,m=Rt(f?12.6:11.2,f?6.73:7.66,b*.93),p=Rt(f?8.86:i?10.63:8.3,f?5.61:i?7.94:6.473,b*1.053),c=A(),u=new v.Quaternion,g={gravity:A(0,-1,0),grain:h,fullness:b,belly:A(),wrist:A()};for(let y=0;y<=o;y++){let x=y/t,w=R(.051,.21,x)*R(.81,.68,x),S=R(.351,.13,x)*R(.039,.172,x);for(let V=0;V<=r;V++){let q=(y*(r+1)+V)*7,B=a[V],T=B+l,I=C(B)*s,P=z(B),Y=.64+.36*C(T+.14+.17*l),Q=.427+.087*I-.041*z(2*T+.63)+.019*C(3*B-.71),X=.521+.068*P+.035*C(2*B-.314*s)+.019*z(3*T),D=.314-.051*P-.049*C(2*T+1.73)+.026*z(3*B+.46),st=.72*tt(x-Q,.041)+.468*tt(x-X,.047)+.535*tt(x-D,.034),_=.385*tt(x-D+.072+.02*I,.027)*R(-.87,.64,I)+.423*tt(x-.601-.053*I-.021*C(3*T),.031)*R(-.75,.42,-I),Z=.741*C(3*T+3.25*x+.723*z(6.26*x-2*B))+.331*C(5*B-4.48*x+l)+.206*z(8*B+2.99*x)+.104*C(11*B-.6+5*x),M=.328*C(B*5+.653*x+l)+.168*z(8*B-4.678*x+.837),N=.621*tt(x-.184-.035*z(T*2+.87)-.012*C(4*B),.032)+.316*tt(x-.113-.031*z(B*2+.48),.023),G=xt((x-.467)/.171);h[q]=w*(.81*st+_)*(.344+.668*Y),h[q+1]=w*(.637+.37*G)*Z,h[q+2]=S*(N+M),h[q+3]=w*xt((x-.447-.05*I)/.252),h[q+4]=w*(.682*tt(x-Q-.028,.046)-.337*tt(x-X+.023,.039)+M*.397),h[q+5]=w*xt((x-.222)/.158),h[q+6]=w*xt((x-.617+.041*P)/.189)}}return(y,x,w,S)=>(n.frame&&(n.frame.getWorldQuaternion(u).invert(),g.gravity.set(0,-1,0).applyQuaternion(u)),g.belly=p(y,c.lerpVectors(w,x,.283).addScaledVector(S,-.782)),g.wrist=m(y,c.lerpVectors(x,w,.323).addScaledVector(S,-.85)),g)}var de={ramie:[271,319,.242,.253,.127],hemp:[219,246,.325,.189,.147],silk:[443,471,.148,.407,.102],satin:[517,476,.11,.467,.078],rib:[186,379,.167,.291,.112],selvage:[231,388,.218,.316,.097],collar:[396,413,.159,.273,.105],cotton:[342,389,.197,.191,.119]},Qt=new WeakSet;function Bt(e,n="ramie",s=1,t=s,a=!1){if(!e||Qt.has(e))return e;Qt.add(e);let[o,r,i,f,d]=de[n];e.userData.weave={kind:n,warp:o*s,weft:r*t,h:i,gloss:f,slub:d};let l=e.onBeforeCompile,h=e.customProgramCacheKey();return e.customProgramCacheKey=()=>h+"|yarn12|"+n+"|"+s+","+t+"|"+a,e.onBeforeCompile=function(b,m){l.call(this,b,m);let p=n==="silk"||n==="satin",c=n==="selvage",u=n==="hemp"||n==="ramie",g=o*s,y=r*t,x=`varying vec2 boltUv;
`;b.vertexShader=x+b.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      boltUv=uv;
   `),b.fragmentShader=x+`
    float wrand(vec2 st){
      vec3 q=fract(st.xyx*vec3(.11417,.1287,.11631));
      q+=dot(q,q.yzx+19.19);
      return fract((q.x+q.y)*q.z);
    }
    float wool(vec2 st){
      vec2 i=floor(st),f=fract(st);
      f=f*f*(3.-2.*f);
      return mix(mix(wrand(i),wrand(i+vec2(1.,0.)),f.x),
        mix(wrand(i+vec2(0.,1.)),wrand(i+1.),f.x),f.y)-.5;
    }
   `+b.fragmentShader.replace("#include <alphamap_fragment>",`
     #include <alphamap_fragment>
     vec2 wrap=boltUv*vec2(${g.toFixed(2)},${y.toFixed(2)});
     vec2 scaled=wrap*.034;
     float pill=wool(scaled*vec2(.557,.391));
     float crimp=wool(scaled*.79+vec2(.133,.793));
     float mottle=wool(scaled*.294+1.928);
     wrap+=.211*vec2(pill,crimp)+.131*vec2(cos(scaled.y*1.22),cos(1.551*scaled.x));
     vec2 footprint=fwidth(wrap);
     vec2 resolved=1.-smoothstep(vec2(.179),vec2(.771),footprint);
     float clarity=min(resolved.x,resolved.y);
     vec2 course=cos(6.283185*wrap);
     float crossover=.5+.48*sin(3.14159*(wrap.x+.5))*sin(3.14159*(wrap.y-.5));
     float textile=mix(course.x,course.y,crossover);
     vec2 threads=vec2(
        wool(vec2(wrap.x*.712,wrap.y*.027))*resolved.x,
        wool(vec2(wrap.y*.735,wrap.x*.019))*resolved.y);
     float fleck=wool(wrap*.639)*clarity;
     float slubbing=dot(threads,vec2(.84,.95))+.71*fleck;
     float loomHeight=${i.toFixed(3)}*(textile*clarity+.83*slubbing+.147*crimp);
     // Irregular bundles of yarn remain resolved after the fine crossing
     // frequencies have fallen below the pixel footprint. Two different
     // lengths keep a broad sleeve from looking like a printed grid.
     vec2 readBand=1.-smoothstep(vec2(.98),vec2(2.91),footprint);
     vec2 napCloud=vec2(wool(wrap*vec2(.234,.063)+.583),
                       wool(wrap*vec2(.043,.274)+1.137))*readBand;
     float lintBundle=wool(wrap*.279+.51*napCloud)*min(readBand.x,readBand.y);
     float grainRoll=(napCloud.x+.91*napCloud.y+.78*lintBundle);
     float strandField=max(0.,abs(napCloud.y)-.207);
     float stain=${d.toFixed(3)}*(.614*pill+.934*crimp+.627*mottle+1.241*slubbing);
     // A stretched bundle has length but no repeating printed grid.
     // Sample once across the yarn and at two scales along it. Retain
     // the fibre silhouette under the key when individual yarns disappear.
     vec2 rollDirection=vec2(1.703*crimp,1.891*pill);
     vec2 yarnBands=wrap+rollDirection;
     vec2 lowBand=1.-smoothstep(vec2(2.26),vec2(7.42),footprint);
     float hooked=wool(yarnBands*vec2(.146,.027)+.184*napCloud)*lowBand.x;
     float laying=wool(yarnBands*vec2(.024,.168)+vec2(.237,.178)*grainRoll)*lowBand.y;
     float filamentCloud=hooked+.813*laying+.343*mottle;
     float pillSeed=wool(.139*wrap+vec2(6.381,-.393)+.064*grainRoll);
     float specks=smoothstep(.231,.466,pillSeed)*min(lowBand.x,lowBand.y);
     float longNap=smoothstep(.198,.464,abs(hooked))+.872*smoothstep(.215,.479,abs(laying));
     float dyeLoss=${u?".174":p?".094":".121"}*(filamentCloud+.51*grainRoll-.116)
                  +${u?".167":".094"}*(longNap+.411*specks);
     float bloom=smoothstep(.135,.579,luminance(diffuseColor.rgb));
     float silkDepth=${p?".158":".193"};
     diffuseColor.rgb*=1.+loomHeight*.427+stain+silkDepth*(.711*grainRoll-.243*strandField+.231*lintBundle);
     diffuseColor.rgb*=1.+.05*pill-.032*crimp+dyeLoss;
     diffuseColor.rgb+=mix(vec3(.00081),.0067*sqrt(max(vec3(0.),diffuseColor.rgb)),.66)*specks;
     diffuseColor.rgb*=vec3(1.)+vec3(.046,.024,-.021)*(filamentCloud+.32*pillSeed);
     diffuseColor.rgb*=vec3(1.)+vec3(.056,.009,-.032)*(mottle+.241*crimp);
     ${c?ue:""}
   `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.073*fleck+.066*crimp+.077*lintBundle+.055*grainRoll-.041*bloom+.062*longNap-.051*filamentCloud,${p?".452":".584"},.965);
   `).replace("#include <normal_fragment_maps>",`
     #include <normal_fragment_maps>
     vec3 du=dFdx(-vViewPosition),dv=dFdy(-vViewPosition);
     vec2 dxB=dFdx(boltUv),dyB=dFdy(boltUv);
     vec3 nap0=du*dyB.y-dv*dxB.y;
     vec3 nap1=dv*dxB.x-du*dyB.x;
     nap0*=inversesqrt(max(1.e-25,dot(nap0,nap0)));
     nap1*=inversesqrt(max(1.e-25,dot(nap1,nap1)));
     vec2 slope=sin(6.283185*wrap)*resolved*vec2(1.-.67*crossover,.33+.67*crossover);
     vec2 yarnSlope=${i.toFixed(3)}*slope+.057*slubbing*vec2(1.,-1.)+
       .103*napCloud*vec2(.873,1.04)+.084*lintBundle*vec2(-1.,1.);
     yarnSlope+=${u?".126":p?".072":".096"}*vec2(hooked-.31*laying,laying+.13*hooked);
     vec3 napBase=normal;
     normal=normalize(normal+nap0*yarnSlope.x+nap1*yarnSlope.y);
     ${c?"normal=normalize(normal-.19*(dFdx(relief)*nap0+dFdy(relief)*nap1));":""}
   `).replace("#include <opaque_fragment>",`
     vec3 yarnView=normalize(vViewPosition);
     vec3 threadsLight=normalize(mat3(viewMatrix)*vec3(-.267,.91,.682));
     #if NUM_DIR_LIGHTS > 0
        threadsLight=normalize(mix(threadsLight,directionalLights[0].direction,.59));
     #endif
     vec3 strandHalf=normalize(threadsLight+yarnView);
     float faceYarn=clamp(dot(normal,threadsLight),0.,1.);
     float fuzz=pow(1.-clamp(dot(normal,yarnView),0.,1.),${p?"3.351":"2.983"});
     float aligned=dot(nap1,strandHalf)+.099*slubbing+.071*crimp+ .058*napCloud.y;
     float filament=exp(-aligned*aligned*${p?"42.3":"16.8"})*(.213+.787*faceYarn);
     float field=clamp(luminance(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/(.036+luminance(diffuseColor.rgb)),.12,1.26);
     vec3 tintThread=sqrt(max(diffuseColor.rgb,vec3(.002)));
     float feather=pow(1.-clamp(dot(napBase,yarnView),0.,1.),1.668);
     float facingCloth=clamp(.5+.5*dot(napBase,threadsLight),0.,1.);
     float backing=clamp(.263+.524*field+.216*facingCloth,.193,1.16);
     vec3 veil=tintThread*(${u?".077":p?".052":".061"}*(.562+.54*feather)
             *(.781+.26*filamentCloud+.186*longNap)*backing);
     vec3 wGlow=(.106+.058*crimp+.051*longNap)*fuzz*tintThread*(.25+.71*field);
     // Under diffuse light, inter-reflection colours the shadow of a
     // neighbouring pleat. Broken grazing fibres carry rim light across it.
     vec3 interreflection=vec3(1.04,.963,.893)*diffuseColor.rgb*(1.-faceYarn)*.071*backing;
     vec3 wReflection=filament*${f.toFixed(3)}*field*(.098+.03*bloom)*tintThread;
     outgoingLight=outgoingLight*vec3(.963,.961,.951)+wGlow+veil+interreflection+
            wReflection*(${p?"1.134":".737"}+.227*hooked);
     ${c?"outgoingLight+=relief*vec3(.065,.043,.021)*(.16+.63*filament)*field;":""}
     #include <opaque_fragment>
   `)},e}var ue=`
 // Two narrow running stitches, a raised binding and a broken vine motif.
 float crossSection=clamp(boltUv.x/.16,0.,1.);
 float edgeDistance=min(crossSection,1.-crossSection);
 float margin=1.-smoothstep(.036,.091,edgeDistance);
 vec2 tapeCoord=vec2(crossSection,boltUv.y*5.18);
 float pathSample=tapeCoord.y*6.283185;
 float lineAA=max(.009,.61*fwidth(crossSection));
 float stalk=.509+.102*sin(pathSample+.26)+.019*sin(2.*pathSample+.7);
 float borderLine=1.-smoothstep(.0017,lineAA+.0076,abs(crossSection-stalk));
 // Two offset almond leaves and a tiny flower on a curling strand.
 vec2 leafPoint=vec2(crossSection,fract(tapeCoord.y+.059));
 vec2 bud0=leafPoint-vec2(.391,.603);
 vec2 bud1=leafPoint-vec2(.69,.281);
 vec2 b0=vec2(dot(bud0,vec2(.737,.676)),dot(bud0,vec2(-.676,.737)));
 vec2 b1=vec2(dot(bud1,vec2(.742,-.67)),dot(bud1,vec2(.67,.742)));
 float leaf0=abs(b0.y-.236*b0.x*b0.x)+2.14*b0.x*b0.x;
 float leaf1=abs(b1.y-.271*b1.x*b1.x)+2.723*b1.x*b1.x;
 float petal=1.-smoothstep(.029,.043+lineAA,min(leaf0,leaf1));
 vec2 posBud=vec2(crossSection-.404,fract(tapeCoord.y+.143)-.054);
 posBud.y=fract(posBud.y+.5)-.5;
 vec2 dirBud=posBud/max(.004,length(posBud));
 vec2 sBud=dirBud*dirBud;
 float rose=dirBud.x*(16.*sBud.x*sBud.x-20.*sBud.x+5.);
 float flower=(1.-smoothstep(.058,.079+lineAA,length(posBud)-.012*rose))*
              (.649+.351*smoothstep(-.89,.63,rose));
 float dotBud=1.-smoothstep(.008,.021+lineAA,length(posBud));
 float split=abs(fract(boltUv.y*106.+.178+crimp*.195)-.5);
 float stitch=(1.-smoothstep(.016,.027+lineAA,abs(edgeDistance-.146)))*(1.-smoothstep(.213,.418,split));
 float shineThread=sin((crossSection+.5*tapeCoord.y)*247.611+5.*crimp);
 float silkGlint=.784+.159*shineThread*(1.-smoothstep(.014,.061,lineAA))+.104*pill;
 float vine=(.637*borderLine+.371*petal+.552*flower+.812*dotBud)*silkGlint;
 float relief=clamp(vine+.831*stitch,0.,1.)*(1.-smoothstep(.044,.237,lineAA));
 diffuseColor.rgb*=1.-.176*margin-.056*cos(pathSample+31.*crossSection);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.544,.334,.137),relief*.349);
`;function $t(e){let n=e.boundingSphere;if(!n){e.computeBoundingSphere();return}let s=e.attributes.position.array,t=1/0,a=1/0,o=1/0,r=-1/0,i=-1/0,f=-1/0;for(let d=0;d<s.length;d+=3){let l=s[d],h=s[d+1],b=s[d+2];l<t&&(t=l),l>r&&(r=l),h<a&&(a=h),h>i&&(i=h),b<o&&(o=b),b>f&&(f=b)}n.center.set((t+r)*.5,(a+i)*.5,(o+f)*.5),n.radius=.50001*Math.sqrt((r-t)**2+(i-a)**2+(f-o)**2)}function Pe(e){let n=e.attributes.position,s=e.attributes.normal;if(!s||!e.index||n.itemSize!==3||s.itemSize!==3||s.isInterleavedBufferAttribute||n.isInterleavedBufferAttribute){e.computeVertexNormals();return}let t=e.index.array,a=n.array,o=s.array;o.fill(0);for(let r=0;r<t.length;r+=3){let i=t[r]*3,f=t[r+1]*3,d=t[r+2]*3,l=a[i]-a[f],h=a[i+1]-a[f+1],b=a[i+2]-a[f+2],m=a[d]-a[f],p=a[d+1]-a[f+1],c=a[d+2]-a[f+2],u=p*b-c*h,g=c*l-m*b,y=m*h-p*l;o[i]+=u,o[i+1]+=g,o[i+2]+=y,o[f]+=u,o[f+1]+=g,o[f+2]+=y,o[d]+=u,o[d+1]+=g,o[d+2]+=y}for(let r=0;r<o.length;r+=3){let i=o[r],f=o[r+1],d=o[r+2],l=1/(Math.sqrt(i*i+f*f+d*d)||1);o[r]=i*l,o[r+1]=f*l,o[r+2]=d*l}s.needsUpdate=!0}function me(e,n){let s=[],t=-1,a=-1;for(let o=0;o<n.length;o++)n[o]&&(t<0?t=o:o-a>92&&(s.push(t*e.itemSize,(a+1-t)*e.itemSize),t=o),a=o);return t>=0&&s.push(t*e.itemSize,(a+1-t)*e.itemSize),()=>{e.clearUpdateRanges();for(let o=0;o<s.length;o+=2)e.addUpdateRange(s[o],s[o+1]);e.needsUpdate=!0}}function $e(e,n){let{position:s,normal:t}=e.attributes,a=e.index.array,o=s.array,r=t.array,i=n.slice();for(let c=0;c<a.length;c+=3){let u=a[c],g=a[c+1],y=a[c+2];(n[u]||n[g]||n[y])&&(i[u]=i[g]=i[y]=1)}let f=[],d=[];for(let c=0;c<i.length;c++)i[c]&&d.push(c*3);let l=new Float32Array(r.length);for(let c=0;c<a.length;c+=3){let u=a[c],g=a[c+1],y=a[c+2],x=u*3,w=g*3,S=y*3;if(n[u]||n[g]||n[y]){f.push(x,w,S);continue}if(!i[u]&&!i[g]&&!i[y])continue;let V=o[x]-o[w],q=o[x+1]-o[w+1],B=o[x+2]-o[w+2],T=o[S]-o[w],I=o[S+1]-o[w+1],P=o[S+2]-o[w+2],Y=I*B-P*q,Q=P*V-T*B,X=T*q-I*V;for(let D of[x,w,S])l[D]+=Y,l[D+1]+=Q,l[D+2]+=X}let h=new Int32Array(f),b=new Int32Array(d),m=r.slice(),p=me(t,i);for(let c=0;c<b.length;c++){let u=b[c];m[u]=l[u],m[u+1]=l[u+1],m[u+2]=l[u+2]}return()=>{r.set(m);for(let c=0;c<h.length;c+=3){let u=h[c],g=h[c+1],y=h[c+2],x=o[u]-o[g],w=o[u+1]-o[g+1],S=o[u+2]-o[g+2],V=o[y]-o[g],q=o[y+1]-o[g+1],B=o[y+2]-o[g+2],T=q*S-B*w,I=B*x-V*S,P=V*w-q*x;r[u]+=T,r[u+1]+=I,r[u+2]+=P,r[g]+=T,r[g+1]+=I,r[g+2]+=P,r[y]+=T,r[y+1]+=I,r[y+2]+=P}for(let c=0;c<b.length;c++){let u=b[c],g=r[u],y=r[u+1],x=r[u+2],w=1/(Math.sqrt(g*g+y*y+x*x)||1);r[u]=g*w,r[u+1]=y*w,r[u+2]=x*w}p()}}function jt(e,n,s){if(e.attributes.position.count!==(n+1)*(s+1)||e.index.count!==n*s*6)throw Error("Irregular patch");let t=e.attributes.position.array,a=e.attributes.normal.array,o=e.index.array,r=3*(n+1),i=o[1]===1?1:-1,f=[],d=[];function l(m){return m<=n||m>=s*(n+1)||m%(n+1)===0||m%(n+1)===n}for(let m=0;m<e.attributes.position.count;m++)l(m)&&f.push(m*3);for(let m=0;m<o.length;m+=3){let p=o[m],c=o[m+1],u=o[m+2];l(p)&&d.push(p*3,c*3,u*3),l(c)&&d.push(c*3,u*3,p*3),l(u)&&d.push(u*3,p*3,c*3)}let h=new Int32Array(f),b=new Int32Array(d);return()=>{for(let m=1;m<s;m++){let p=m*r+n*3;for(let c=m*r+3;c<p;c+=3){let u=c+3,g=c+r,y=c-3,x=c-r,w=g-3,S=x+3,V=t[u]-t[x],q=t[u+1]-t[x+1],B=t[u+2]-t[x+2],T=t[g]-t[S],I=t[g+1]-t[S+1],P=t[g+2]-t[S+2],Y=t[w]-t[x],Q=t[w+1]-t[x+1],X=t[w+2]-t[x+2],D=t[y]-t[g],st=t[y+1]-t[g+1],_=t[y+2]-t[g+2],Z=q*P-B*I+Q*_-X*st,M=B*T-V*P+X*D-Y*_,N=V*I-q*T+Y*st-Q*D,G=i/(Math.sqrt(Z*Z+M*M+N*N)||1);a[c]=Z*G,a[c+1]=M*G,a[c+2]=N*G}}for(let m=0;m<h.length;m++){let p=h[m];a[p]=0,a[p+1]=0,a[p+2]=0}for(let m=0;m<b.length;m+=3){let p=b[m],c=b[m+1],u=b[m+2],g=t[p]-t[c],y=t[p+1]-t[c+1],x=t[p+2]-t[c+2],w=t[u]-t[c],S=t[u+1]-t[c+1],V=t[u+2]-t[c+2];a[p]+=S*x-V*y,a[p+1]+=V*g-w*x,a[p+2]+=w*y-S*g}for(let m=0;m<h.length;m++){let p=h[m],c=a[p],u=a[p+1],g=a[p+2],y=1/(Math.sqrt(c*c+u*u+g*g)||1);a[p]=c*y,a[p+1]=u*y,a[p+2]=g*y}e.attributes.normal.needsUpdate=!0}}function he(e=812){let n=e;return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function eo(e,n,s,t,a,o,r,i,f=.12,d=3){if(!f)return W(e,new v.BoxGeometry(o,r,i),n,s,t,a);f=Math.min(f,o*.48,r*.48,i*.48);let l=2*d+1,h=new v.BoxGeometry(2,2,2,l,l,l),b=h.attributes.position,m=h.attributes.normal,p=[o,r,i].map(c=>c*.5-f);for(let c=0;c<b.count;c++){let u=[b.getX(c),b.getY(c),b.getZ(c)],g=u.map(Math.sign),y=u.map((w,S)=>g[S]*Math.max(0,(Math.abs(w)*l-1)/(l-1))),x=Math.hypot(...y);for(let w=0;w<3;w++)m.setComponent(c,w,y[w]/x),b.setComponent(c,w,g[w]*p[w]+y[w]*f/x)}return W(e,h,n,s,t,a)}var xe=A(0,1,0),_t=new Map;function oo(e,n,s,t,a=1,o=a,r=14){Array.isArray(s)&&(s=A(...s),t=A(...t));let i=o/a+"/"+r;_t.has(i)||_t.set(i,new v.CylinderGeometry(o/a,1,1,r));let f=W(e,_t.get(i),n);return f.scale.set(a,s.distanceTo(t),a),f.position.copy(s).lerp(t,.5),f.quaternion.setFromUnitVectors(xe,t.clone().sub(s).normalize()),f}function no(e,n,s,t,a,o,r,i=80){let f=W(e,new v.TorusGeometry(o,r,9,i),n,s,t,a);return f.rotation.x=-ht/2,f}function ge(e,n,s,t=!0){if(!e.length)return;let a=[],o=[],r=[],i=[],f=A(),d=A(),l=new v.Matrix4,h=new v.Matrix4,b=new v.Matrix3;n.updateWorldMatrix(!0,!1),l.copy(n.matrixWorld).invert();for(let p of e){p.updateWorldMatrix(!0,!1),h.multiplyMatrices(l,p.matrixWorld),b.getNormalMatrix(h);let c=p.geometry,u=c.attributes.position,g=c.attributes.normal,y=c.attributes.uv,x=c.index,w=a.length/3;for(let S=0;S<u.count;S++)f.fromBufferAttribute(u,S).applyMatrix4(h),d.fromBufferAttribute(g,S).applyMatrix3(b).normalize(),a.push(f.x,f.y,f.z),o.push(d.x,d.y,d.z),r.push(y?.getX(S)??0,y?.getY(S)??0);for(let S=0;S<(x?.count??u.count);S++)i.push(w+(x?x.getX(S):S));p.removeFromParent()}let m=new v.BufferGeometry;return m.setAttribute("position",new v.Float32BufferAttribute(a,3)),m.setAttribute("normal",new v.Float32BufferAttribute(o,3)),m.setAttribute("uv",new v.Float32BufferAttribute(r,2)),m.setIndex(i),W(n,m,s||e[0].material,0,0,0,t)}function ro(e,n,s,t,a=1,o=!1){let r=Pt(t,s,(g,y)=>[C(g*lt),y,z(g*lt),g,y*a],!o),i=r.attributes.position,f=W(e,r,n);i.setUsage(v.DynamicDrawUsage);let d=jt(r,t,s),l=Array.from({length:t+1},(g,y)=>[C(lt*y/t),z(lt*y/t)]),h=A(),b=A(),m=A(),p=A(),c=A(1,0,0);function u(g,y,x,w=c){h.copy(w);for(let S=0;S<=s;S++){let V=S/s,q=g[S];b.copy(g[Math.min(s,S+1)]).sub(g[Math.max(0,S-1)]).normalize(),Math.abs(h.dot(b))>.999&&h.set(0,0,1),m.crossVectors(h,b).normalize(),h.crossVectors(b,m);let B=typeof y=="number"?y:y(V,S);for(let T=0;T<=t;T++){let I=lt*T/t;p.copy(q).addScaledVector(h,B*l[T][0]).addScaledVector(m,B*l[T][1]),x&&x(p,I,V,h,b,m,B,S,l[T][0],l[T][1]),i.setXYZ(S*(t+1)+T,p.x,p.y,p.z)}}i.needsUpdate=!0,d(),Kt(r,t,s),$t(r)}return{mesh:f,set:u}}function Kt(e,n,s){let t=e.attributes.normal;for(let a=0;a<=s;a++){let o=a*(n+1),r=o+n,i=.5*(t.getX(o)+t.getX(r)),f=.5*(t.getY(o)+t.getY(r)),d=.5*(t.getZ(o)+t.getZ(r));t.setXYZ(o,i,f,d),t.setXYZ(r,i,f,d)}}function ao(e,n,s,t,a,o,r,i=1){let f=mt(128,(l,h)=>{let b=l.createRadialGradient(64,64,0,64,64,64);for(let[m,p]of[[0,1],[.17,.58],[.46,.22],[.81,.037],[1,0]])b.addColorStop(m,"rgba(255,255,255,"+p+")");l.fillStyle=b,l.fillRect(0,0,h,h)}),d=new v.Sprite(new v.SpriteMaterial({map:f,color:o,depthWrite:!1,transparent:!0,blending:v.AdditiveBlending,opacity:r}));return e.add(d),d.position.set(n,s,t),d.scale.set(a,a*i,1),d}function Gt(e,n,s=15521464){let t=new v.MeshPhysicalMaterial({color:e,bumpMap:n,bumpScale:.028,roughness:.84,sheen:.36,sheenColor:s,sheenRoughness:.75,side:v.DoubleSide});return t.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`
  vec2 tc=vBumpMapUv;vec3 sampleCloth=texture2D(bumpMap,tc).rgb;
  float pattern=dot(sampleCloth,vec3(.27,.56,.17));
  diffuseColor.rgb*=.79+pattern*1.86;
  float fine=1.-smoothstep(.001,.006,max(fwidth(tc.x),fwidth(tc.y)));
  diffuseColor.rgb*=1.+fine*(.078*cos(tc.y*919.)+.048*sin(tc.x*1156.+cos(tc.y*65.)));
  #include <color_fragment>
  `)},t}function so(e,n,{color:s=4411479,edge:t=10256732,size:a=1,fold:o=1,reach:r=45,roll:i=.14,out:f=0,fall:d=0}={}){let l=Et(e.root),h=Gt(s,n.brocade),b=Gt(t,n.linen),m=Gt(4600358,n.linen),p=e.left?-1:1;l.rotation.z=-Math.PI/2,l.scale.setScalar(a),l.name="客袖 · 腕线";let c=r<49;c&&(r=67.8);let u=[[0,-r-2.21],[2.35,-r-1.84],[4.94,-r-.673],[6.54,-r+1.246],[7.47,-r+3.828],[7.756,-r+7.682],[7.481,-r*.774],[7.182,-40.566],[7.03,-32],[6.47,-25.3],[6.39,-20.71],[6.23,-18.6],[6.41,-16.38],[6.37,-15.2],[6.01,-13.89],[5.72,-12.37],[5.74,-11.9],[5.37,-10.84],[5.17,-10.461],[4.91,-10.23]],g=[[4.91,-10.23],[4.91,-10.02],[4.93,-9.874],[4.872,-9.757],[4.693,-9.391],[4.462,-9.012],[4.311,-8.61],[4.247,-8.29],[4.188,-8.16],[4.01,-8.053],[3.913,-8.112]],y=[[3.913,-8.112],[3.811,-7.79],[3.793,-7.43],[3.729,-7.231],[3.558,-7.1],[3.421,-7.053]],x=[[3.421,-7.053],[3.389,-6.91],[3.21,-6.716],[2.961,-6.751],[2.816,-6.96],[2.617,-7.36],[2.02,-7.732],[1.312,-7.836]],w=[],S=78,V=Rt(c?9.15:10.71,6.844,c?.872:.796),q=A(),B=A(),T=A(99,99,99),I=a<.1||o<.94,P=I?.91:1.045;function Y(_,Z,M,N,G=!1){let Ut=new v.SplineCurve(Z.map(L=>new v.Vector2(...L))),H=new Float32Array((M+1)*(S+1)*8),ee=c&&Z===u,gt=Pt(S,M,(L,et,Ct,yt)=>{let F=lt*L,[ft,k]=Ut.getPoint(et).toArray(),U=-k,$=R(1.41,3,ft),K=R(7.68,16,U)*R(r+1.26,r-.842,U),O=F+p*.176+.077*z(.406*k-1.2)+.16*z(2*F+.377*k),vt=i*z(F*2+.217*p)+.079*C(F*5+k*.12)+.19*C(F+.318*p),bt=.147*C(7*O+.316*k)+.091*z(13*F+.081*k)+.184*z(4*F+k*.162),At=.186*C(F*2+.53)+.058*z(F*5+.151*k)+.083*z(F*3-.732*k),ct=o*(.679+.39*z(F+.2))*K,ot=U+z(2*F+.221*k)*1.57-.779*C(3*F+p*.17*k),j=rt=>Math.exp(-(rt*rt)),Tt=.51*j((ot-13.1)/1.041)-.39*j((ot-14.1)/.86)+.421*j((ot-16.763)/1.12)-.306*j((ot-18.006)/.97)+.237*C(.638*ot+2*F-.36*z(F))+.53*C(3*O+.16*k*p),wt=R(r+2,r-4.25,U),Ft=ft+$*wt*(At+bt*(.312+ct)+ct*Tt),J=Math.max(0,U-9),kt=J*J/(J+16),pt=(.349+.651*R(1.72,3.14,ft))*(.981+.084*bt+.169*ct*Tt-.17*j((U-8.096)/.149)-.116*j((U-10.23)/.155)-.169*j((U-7.052)/.093)),Vt=8*(Ct*(S+1)+yt),it=(rt,ut)=>j(rt/ut)-.733*j((rt-ut*.949)/(.777*ut)),nt=U+.72*C(F+.33)+1.426*z(2*O+.13*k),dt=K*(.403*it(nt-14.426,1.712)+.489*it(nt-20.5+.114*k-2.119*C(O),2.246)+.386*it(nt-25.77+2.148*z(F),2.641)),St=K*(.364*z(3*O+.094*k)+.252*C(5*F+.112*k-.28*p)+.156*z(8*F+.213*k)+.104*C(12*F-.15*k)),qt=j((nt-20.13)/8.27)*K,It=R(9.57,14.26,U)*R(r*.787,22,U)*$;return H.set([C(F),z(F),K,$,dt,St,qt,It],Vt),[Ft*C(F)+f*kt,k+wt*($*vt+.556*ct*C(F+1)),Ft*z(F)-d*kt,G?et*.16:L,G?L:k*.038,[pt,pt*.982,pt*.959]]},!0);_.name=N,_.vertexColors=!0,_.bumpScale=.017;let oe=W(l,gt,_);oe.name=N;let ne=jt(gt,S,M),Mt=gt.attributes.position,Dt=Mt.array.slice();w.push((L,et)=>{let Ct=.471+.229*et,yt=19/Ct,F=1/Math.max(1e-4,Math.hypot(L.x,L.z)),ft=-L.x*F,k=-L.z*F;for(let U=0;U<Mt.count;U++){let $=8*U,K=3*U,O=H[$],vt=H[$+1],bt=H[$+2],At=H[$+3],ct=O*L.x+vt*L.z,ot=vt*L.x-O*L.z,j=At*(.237+bt*.631),Tt=.418*ct+.281*et*ot,wt=H[$+6],Ft=H[$+7],J=R(-.716,.812,ct),kt=.593+.617*J-.163*et,Yt=H[$+4]*kt+H[$+5]*(.732+.163*B.y),pt=j*(Tt+.118*et)+Yt+.154*wt*(.36+.67*J)-.219*bt,Vt=j*(.56+.372*J)+P*wt*(.168+1.04*J),it=Ft*(.22+.541*J)+At*.067,nt=Dt[K]+pt*O+Vt*L.x+B.x*it,dt=Dt[K+1]+j*(.277*ot+.249*L.y+.33*et)+it*B.y*.334+H[$+5]*.44,St=Dt[K+2]+pt*vt+Vt*L.z+B.z*it;if(ee&&dt<-20.5){let qt=-dt-20.5,It=Math.max(0,qt-19),rt=Math.min(Ct,qt/yt),ut=C(rt),Nt=z(rt),Xt=ft*nt+k*St,Zt=(1-ut)*(yt-Xt)+It*Nt;dt=-20.5-(yt-Xt)*Nt-It*ut,nt+=ft*Zt,St+=k*Zt}Mt.setXYZ(U,nt,dt,St)}Mt.needsUpdate=!0,ne(),Kt(gt,S,M),$t(gt)})}let Q=Gt(s,n.brocade);m.color.set(11507565),Y(Bt(h,I?"silk":"ramie",.821,1.065),u,114,"客袖 · 粗葛"),Y(Bt(b,"selvage",.715,.575),g,33,"客袖 · 挑花",!0),Y(Bt(Q,"ramie",.821,1.065),y,17,"客袖 · 收边"),Y(Bt(m,"rib",.671,1.127),x,25,"客袖 · 里襟");let X=A(9,9,9),D=A(),st=-2;return e.drape=(_=0,Z=0)=>{l.updateWorldMatrix(!0,!1);let M=l.matrixWorld.elements;a<.1?D.set(-M[2],-M[6],-M[10]):D.set(-M[1],-M[5],-M[9]),D.normalize();let N=1/(Math.hypot(M[0],M[1],M[2])||1);q.set(M[12]-14*M[4],M[13]-14*M[5],M[14]-14*M[6]).multiplyScalar(N);let G=V(Z,q);if(B.set(G.x*M[0]+G.y*M[1]+G.z*M[2],G.x*M[4]+G.y*M[5]+G.z*M[6],G.x*M[8]+G.y*M[9]+G.z*M[10]).multiplyScalar(N),!(Math.abs(st-_)<62e-5&&X.distanceToSquared(D)<41e-8&&T.distanceToSquared(B)<36e-8)){T.copy(B),l.userData.ease=B,X.copy(D),st=_;for(let Ut of w)Ut(D,_)}},e.drape(0),l}function co(e,n,s=60){let t=he(52),a=new Float32Array(s*3),o=Array.from({length:s},()=>[t(),t(),t()]),r=new v.BufferGeometry;r.setAttribute("position",new v.BufferAttribute(a,3));let i=mt(32,(d,l)=>{let h=d.createRadialGradient(16,16,0,16,16,16);h.addColorStop(0,"#fff"),h.addColorStop(.41,"#ffffffb2"),h.addColorStop(1,"#ffffff00"),d.fillStyle=h,d.fillRect(0,0,l,l)}),f=new v.Points(r,new v.PointsMaterial({size:n.size||.0019,color:16768942,opacity:.39,map:i,transparent:!0,depthWrite:!1,blending:v.AdditiveBlending}));return e.add(f),f.frustumCulled=!1,(d,l)=>{f.material.opacity=.42-.26*l;for(let h=0;h<s;h++){let[b,m,p]=o[h];a[3*h]=n.x+n.w*(b-.5)+n.w*.05*z(d*.42+p*171),a[3*h+1]=n.y+n.h*((m+d*.024)%1),a[3*h+2]=n.z+n.d*(p-.5)+.05*n.d*C(b*24+d*.51)}r.attributes.position.needsUpdate=!0}}function io(e,n=!0){let s=new Map;for(let t of e.children)!t.isMesh||!t.geometry.attributes.normal||t.isInstancedMesh||t.geometry.attributes.color||(s.has(t.material)||s.set(t.material,[]),s.get(t.material).push(t));for(let[t,a]of s)a.length>1&&ge(a,e,t,n);return e}var at=A(0,1,0),Ot=A(0,0,1),Jt=A(1,0,0),ye=new v.Quaternion,E=(e,n,s)=>{s&&e.multiply(ye.setFromAxisAngle(n,s))};function te(e,n,s,t){let a=3*n,o=s*(3.181+n*.417)-n*.819,r=z(o)+.347*C(o*1.81+.482*n),i=t*[.084,.153,.228,.338,.049][n],f=t*[.017,.021,.043,.026,.039][n];E(e[a],Ot,t*[-.034,-.018,.019,.062,-.026][n]+.39*f*z(o*.631)),E(e[a],at,.454*i+f*r),E(e[a+1],at,.719*i+.916*f*z(o-.374)),E(e[a+2],at,.386*i+.616*f*z(o-.748)),n===4&&E(e[a],Jt,-.081*t)}var Lt=new v.Quaternion,ve=new v.Euler;function uo(e,n,s){let t=R(.016,.49,s),a=6.14*n;for(let o=0;o<5;o++){let r=a-.39*o,i=C(r-.52),f=z(r),d=3*o,l=o===4,h=[.117,.018,-.086,-.215,.667][o]+i*[.016,.008,-.006,-.03,.05][o],b=[-.069,-.038,.012,.087,.258][o]+.024*f,m=[-.06,-.015,.039,.092,-.947][o]+(l?.035:.012)*i;Lt.setFromEuler(ve.set(m,b,h,"ZYX")),e[d].slerp(Lt,.91*t);let p=[.071,.109,.173,.257,.148][o];e[d+1].slerp(Lt.setFromAxisAngle(at,p+.039*z(r-.31)),.79*t),e[d+2].slerp(Lt.setFromAxisAngle(at,.57*p+.019*z(r-.64)),.74*t)}}function mo(e,n,s,t,a){for(let o=0;o<5;o++){let r=3*o,i=[0,.031,.098,.17,.14][o],f=R(i,i+.662,t),d=(1-f)*(.435+.721*s)*(1-a),l=z(f*ht)*(.847+.116*z(3.31*n)),h=.018*z(n*2.617+o*.836)+.007*C(n*5.36-o);te(e,o,n,.52*d+.83*a),E(e[r],Ot,[.038,.021,-.021,-.034,.118][o]*l+h),E(e[r],at,h-.071*l),E(e[r+1],at,d*[.027,.036,.064,.1,.011][o]-.067*l),E(e[r+2],at,.67*h-.041*l),o===4&&E(e[r],Jt,.118*d-.105*l)}}function ho(e,n,s){for(let t=0;t<5;t++)te(e,t,n,s)}function xo(e,n,s,t,a){let o=[.011,-.072,.045,.117,.019][s/3|0]+.014*(s%3)+a*.016,r=t-4*o*t*(1-t);return e.slerp(n,r)}var go=e=>.5+Math.sin(Math.asin(Math.min(1,Math.max(-1,2*e-1)))/3),be=[[0,3,0],[.23,19,48],[.428,33.27,61],[.591,41.34,47],[.715,47.83,54],[.873,55.31,38],[.948,59.442,96],[1,66,0]],we=[[0,0,0],[.051,15.8,96],[.124,21.48,56],[.206,25.64,61],[.296,32.34,76],[.402,41.3,94],[.522,58.6,120],[.617,64,0]];function Wt(e,n){if(n<=0)return e[0][1];for(let s=1;s<e.length;s++){let[t,a,o]=e[s];if(n>t)continue;let[r,i,f]=e[s-1],d=(n-r)/(t-r),l=1-d;return i+(a-i)*d*d*(3-2*d)+(t-r)*l*d*(l*f-d*o)}return e[e.length-1][1]}function yo(e){return Wt(be,e)}function vo(e){return Wt(we,e)}var Se=[[0,76,0],[.046,111.952,119],[.086,114.236,45],[.154,117.714,50],[.251,123.211,81],[.289,127.774,141],[.391,140.16,138],[.47,152,0]];function bo(e){return Wt(Se,e)}export{v as a,z as b,C as c,ht as d,zt as e,ze as f,Be as g,Me as h,re as i,ae as j,lt as k,se as l,R as m,Ce as n,ie as o,A as p,le as q,Et as r,Ae as s,W as t,Te as u,fe as v,Fe as w,ke as x,Pt as y,mt as z,Ve as A,qe as B,Ie as C,Rt as D,Le as E,Bt as F,ue as G,$t as H,Pe as I,me as J,$e as K,jt as L,he as M,eo as N,oo as O,no as P,ge as Q,ro as R,Kt as S,ao as T,Gt as U,so as V,co as W,io as X,te as Y,uo as Z,mo as _,ho as $,xo as aa,go as ba,yo as ca,vo as da,bo as ea};

import{a as bn}from"./part-VULZPVQR.js";import{a as wn}from"./part-RO2QQK4A.js";import{H as gn,Y as yn,Z as vn,a as Pe,l as vt,m as e,n as Ue,p as Y,r as rn,s as pn,t as mn,z as hn}from"./part-KXI2ZIKG.js";var me=t=>Math.exp(-t*t),xn=new WeakMap;function Yn(t,r,l){let m=xn.get(t);if(m)return m;let o=new Map,P=[],w=[],v=[],A=[];function u(a,c){c<.006||(o.set(a/3,new Set),P.push(a),w.push(c))}for(let a=0;a<t.length;a+=3){let c=t[a],y=t[a+1],h=t[a+2];if(c<-35||c>118||y<2)continue;let q=e(5,25,y)*e(-34,-6,c)*e(106,79,c)*e(85,59,y);q>1e-4&&(v.push(a),A.push(q));let G=l?1:e(73,48,y),V=q*G*e(-43,-15,h);u(a,Math.min(.9,V*.92))}for(let a=0;a<r.length;a+=3)for(let c=0;c<3;c++){let y=o.get(r[a+c]);y&&y.add(3*r[a+(c+1)%3]).add(3*r[a+(c+2)%3])}let M=[],T=[0];for(let a of o.values())M.push(...a),T.push(M.length);let x={keys:Uint32Array.from(P),weights:Float32Array.from(w),start:Uint32Array.from(T),edge:Uint32Array.from(M),move:Uint32Array.from(v),mask:Float32Array.from(A),count:t.length>32e3?21:6};return xn.set(t,x),x}function kn(t,r,l){if(!["bread","buyer"].includes(t))return null;let m=t==="bread",{keys:o,weights:P,start:w,edge:v,move:A,mask:u,count:M}=Yn(r,l,m),T=new Float32Array(o.length*3);return(x,a)=>{let c=e(-21,-51,a[13].z),y=e(66,45,a[13].y)*e(-21,-42,a[13].z),h=m?c:y;if(!(h<1e-5)){for(let q=0;q<A.length;q++){let G=A[q],V=u[q]*h,L=x[G],X=x[G+1],ee=x[G+2];if(m){let le=me((L-22)/15)*me((X-34)/12.5)*me((ee+23)/22),Me=me((L-53)/20)*me((X-40)/16.5)*me((ee+26)/21),ie=me((L-36)/13)*me((X-27)/13)*me((ee+55)/14.3),de=me((L-33)/15.5)*me((X-20)/13)*me((ee+34)/17.6),j=me((L-45)/18)*me((X-35)/13)*me((ee-1)/14),O=me((L-29)/16)*me((X-20)/10.7)*me((ee+22)/20),te=me((L-56)/17.4)*me((X-36)/14)*me((ee+16)/23),Te=me((L-25)/18)*me((X-34)/11)*me((ee+27)/29),D=me((L-35)/14)*me((X-38)/9)*me((ee+12)/19);x[G]+=V*(6.28*le-3.45*ie-2.84*de+1.08*j-3.14*O-2.52*D),x[G+1]+=V*(-4.52*le-5.85*Me+.22*ie-2.2*de-.65*j-3.1*O-2.29*te+.49*D-1.01*Te),x[G+2]+=V*(1.52*le+3.66*Me-.66*ie-1.44*de-.73*O)}else{let le=e(-1,55,L)*e(107,79,L),Me=e(20,58,X),ie=e(-55,-14,ee),de=me((L-32)/23)*me((ee+20)/22)*e(12,44,X),j=me((L-3)/15.4)*me((ee+12)/12)*e(12,32,X),O=le*(.21+.79*ie),te=me((L-72)/21)*me((ee+7)/15)*e(20,50,X);x[G]+=V*(1.65*de-1.43*te),x[G+1]+=V*(-11.74*Me*O-3.64*de-2.74*te+1.02*j),x[G+2]+=V*(2.94*de+1.51*te-1.07*j)}}for(let q=0;q<M;q++){for(let G=0,V=0;G<o.length;G++,V+=3){let L=w[G],X=w[G+1],ee=o[G],le=P[G]*h,Me=0,ie=0,de=0;for(let O=L;O<X;O++){let te=v[O];Me+=x[te],ie+=x[te+1],de+=x[te+2]}let j=le/(X-L);T[V]=j*Me-le*x[ee],T[V+1]=j*ie-le*x[ee+1],T[V+2]=j*de-le*x[ee+2]}for(let G=0,V=0;G<o.length;G++,V+=3){let L=o[G];x[L]+=T[V],x[L+1]+=T[V+1],x[L+2]+=T[V+2]}}}}}var ae=t=>Math.exp(-t*t),Zn={yun:{palm:[-.012,.71,.4,.031,.88,-.26],span:[1.15,.92,1.92,.2,.35],pad:[-.041,-.051,-.02,.022,.014,.04],nail:[.94,.017,.31,.013],skin:[.06,.69,.04,.91]},qing:{palm:[.025,1.22,.99,.065,.94,.38],span:[-.92,-1.67,-.16,-1.24,-.45],pad:[-.009,.036,-.002,.063,.029,.27],nail:[.97,.084,.23,.047],skin:[.22,.79,.16,.52]},painter:{palm:[.031,.88,.68,.082,.38,.46],span:[1.53,1.48,2.27,.66,.51],pad:[-.004,.067,-.019,.052,.046,.49],nail:[1.021,.069,.21,.05],skin:[.3,1.13,.43,.98]},captain:{palm:[.109,1.89,2.01,.158,.58,1.06],span:[-3.41,-4.22,-1.36,-2.93,-.96],pad:[.043,.197,.025,.133,.132,.86],nail:[1.053,.126,.11,.124],skin:[.88,1.66,.87,.36]},mate:{palm:[.063,1.45,1.18,.111,.79,.64],span:[-1.81,-2.03,.61,-1.43,-.85],pad:[.026,.114,.014,.082,.079,.62],nail:[1.03,.088,.16,.079],skin:[.53,1.18,.61,.43]},haul:{palm:[.094,2.14,2.43,.171,.65,1.19],span:[-2.19,-2.68,-.79,-2.4,-1.21],pad:[.045,.179,.042,.161,.149,.93],nail:[1.056,.154,.1,.132],skin:[1,1.58,.96,.18]},tiller:{palm:[.081,1.61,2.32,.147,.54,.82],span:[-1.32,-1.31,1.76,-.59,-.12],pad:[.031,.148,.022,.117,.102,.71],nail:[1.046,.117,.13,.103],skin:[.78,1.48,.79,.61]},elder:{palm:[.05,1.11,1.56,.092,.36,.81],span:[-.89,-1.25,1.56,-1.66,-1.16],pad:[.016,.091,.002,.085,.066,.7],nail:[1.01,.107,.14,.103],skin:[.69,1.42,.77,.5]},guest:{palm:[.014,.87,.68,.058,.67,.21],span:[.32,.25,1.48,.21,.28],pad:[-.013,.034,-.009,.046,.041,.29],nail:[.98,.054,.2,.034],skin:[.15,.87,.2,.62]},bread:{palm:[.021,1.11,.71,.057,.89,.04],span:[.41,.19,1.54,.22,0],pad:[-.016,.052,-.009,.062,.059,.33],nail:[.98,.059,.2,.037],skin:[.16,.91,.22,.6]},buyer:{palm:[.019,1.18,.92,.06,.83,.15],span:[.4,.23,1.52,.2,.11],pad:[-.012,.044,-.006,.054,.048,.32],nail:[.98,.058,.2,.037],skin:[.17,.89,.21,.64]},bird:{palm:[.044,1.24,1.33,.089,.81,.55],span:[-.41,-.97,1.88,-.93,-.36],pad:[.014,.091,.012,.074,.068,.54],nail:[1.01,.096,.16,.078],skin:[.43,1.08,.53,.36]},potter:{palm:[.056,1.75,1.51,.102,.52,.69],span:[-.87,-1.89,.78,-1.32,-.75],pad:[.006,.138,.013,.125,.086,.69],nail:[1.034,.149,.12,.107],skin:[.71,1.19,.66,.72]}},Kn={whisk:"yun",pour:"yun",lid:"qing",tong:"qing",rope:"mate"};function An(t,r){let l=r||Kn[t]||t,m=Zn[l];if(r&&!m)throw Error("Unknown hand identity "+r);return m?{...m,name:l}:null}function Mn(t,r,l,m,o,P){let{rest:w,offset:v,origin:A,motion:u,stations:M}=t,{palm:T,span:x,pad:a,nail:c}=r,[y,h,q,G,V,L]=T,[X,ee,le,Me,ie,de]=a,j=A.map(E=>E.clone()),O=u.lengths.slice(),te=l.map(E=>E.clone().invert()),Te=[],D=Y(),U=Y(),_e=[.94,.85,1,1.12,.61];for(let E=0;E<5;E++){let ve=3*E,Qe=O[ve]+O[ve+1]+O[ve+2],J=x[E]/(E===4?Qe-O[ve]:Qe);Te.push(J),v[ve].y+=E===4?.43*L:j[ve].y*y*_e[E],E===3&&(v[ve].z-=.24*q);for(let f=0;f<3;f++){let n=ve+f;(E!==4||f>0)&&(u.lengths[n]*=1+J),f>0&&(E!==4||f===2)&&v[n].multiplyScalar(1+J),A[n].copy(v[n]),f&&A[n].applyQuaternion(l[n-1]).add(A[n-1])}}u.base=v.map(E=>E.toArray());let He=o.array;for(let E=0;E<w.length;E+=3){let ve=E/3,Qe=ve*4,J=w[E],f=w[E+1],n=w[E+2];if(J<-78)continue;U.set(J,f,n);let p=e(-78,-42,J)*e(13,-13,J),z=ae((J+1.1)/10.8),g=p*G-z*(.015+.19*G),s=ae((J+4.9)/7.81)*(G*.21+.009)+ae((J+8)/13)*e(24,53,f)*G*.036;U.y+=f*(g-s+.006*ae((J-7.3)/6.5)),U.z+=n*(G*.46*p-.013*z);let b=e(-12,41,J)*e(129,99,J),_=e(-2,9,n),ze=e(3,-10,n),he=e(11,38,f),C=e(-12,-34,f),K=ae((J-69)/39),we=ae((J-54)/39)*ae((f+28)/14),ke=ae((J-40)/28)*ae((f-23)/17),qe=y*(.89+.11*e(15,91,J))*(1-.72*he*e(37,58,f)),je=ae((J-74)/22)*ae((f-44)/13)*ae((n+11)/14);U.y+=b*(qe*f-.61*q*we+.31*h*ke-.43*L*je),U.z+=b*(_*(V*K*ae(f/34)+.25*q*we)-ze*(h*ke+q*we+.31*K)-L*.52*je),U.x+=b*(.58*h*je-.38*q*we);let Ce=m[Qe+1]-1;if(Ce>=0&&Ce<5){let ce=Ce===4,et=Ce*3,Ke=O[et],tt=O[et+1],Ye=O[et+2],Se=M[Qe],De=Se-Ke,ge=De-tt,Wt=Te[Ce],Pt=ce?e(Ke-10,Ke+14,Se):e(4.4,24.8,Se);if(M[Qe]+=Wt*Math.max(0,ce?De:Se),Pt>0){let dt=et+(De<0?0:ge<0?1:2);D.set(J,f,n).sub(j[dt]).applyQuaternion(te[dt]),(!ce||dt>et)&&(D.x*=1+Wt);let en=ce?e(Ke-6,Ke+17,Se):e(11,28,Se),zt=ae(De/7.5),nt=ae(ge/6.2),Mt=e(-tt*.9,Ye*.56,ge),Ct=ae((Se-.62*Ke)/11.8)+.87*ae((De-.56*tt)/8.9),Qt=Ue([.1,.17,.46,1.03,-.53][Ce],[.51,.79,.2,-.09,.91][Ce],e(-6,9,ge)),lt=Ce===1?e(-3,-8,D.y):Ce===2?e(3,8,D.y):0,Tt=en*(1-lt*e(31,15,Se)),Dt=D.y-Qt,jt=e(2,-5,D.z),ue=e(-1,4,D.z),be=ce?ie*(1-.31*nt):Ue(X,ee,Mt),ye=ce?1:[1.02,.96,1,1.07][Ce],ut=ce?0:[-.012,.008,-.017,-.046][Ce]*(1-.55*de),wt=ce?.012:.034,Ie=ye*be+ut+(.019+.015*de)*zt+.018*nt-wt*Ct,Bt=ae((ge-.53*Ye)/(.51*Ye)),tn=Ue(le,Me,Mt)+.033*zt+.026*nt-(ce?.014:.055)*Ct,Xe=e(.36,.87,ge/Ye),Gt=e(.48,.92,ge/Ye)*e(4,-3,D.z);D.x+=.33*Gt*(.58+.72*de)*ae(Dt/6.8),Ie+=de*(.032*Bt+.066*Xe)*e(1.1,.85,ge/Ye);let Ft=ce?0:ae((Se-22)/8.7)*[.07,.08,-.03,-.09][Ce];D.y+=Tt*(Ie*Dt+Ft),D.z+=Tt*((tn-(ce?.072*nt:0))*D.z+.35*ue*(zt+.61*nt)-.41*Bt*jt-.55*ue*ae((De-.57*tt)/7.4)*(.9-.4*de));let Vt=c[1]*(ce?1.04:Ce===3?.64:1),Et=e(-5,.38*Ye,ge)*e(1.056*Ye,.38*Ye,ge);D.x+=Et*Vt*(ce?10.1:8.63)*e(-5,3,D.z);let It=He[E]/255;if(It>0){let Ve=He[E+1]/255,it=2*He[E+2]/255-1,Ee=it*it,Ge=e(.005,.83,It),Ne=ce?5.2:Ce===3?3.71:4.48,Ze=c[2]*(1-.9*Ee)*(.36+.64*ae((Ve-.54)/.44))-.095*Ee;D.x-=Ge*.043*Ee*(1-de)*Ve,D.y+=Ge*(.4*it*Ne*(c[0]-1)+.016*Math.sin(Ce*1.7)*Ve),D.z+=Ge*(.64*Ze-.049*Ve*Ve)}Ce===3&&(D.y+=(.51+.34*de)*e(Ke*.41,Ke+tt+Ye,Se)),Ce===2&&(D.y+=.27*de*e(Ke*.45,Ke+tt+Ye,Se)),ce&&(D.z+=.33*nt*jt);let xt=ce&&(r.name==="bread"||r.name==="buyer")&&ge>-33;if(xt&&dt!==14&&D.applyQuaternion(l[dt]).add(A[dt]).sub(A[14]).applyQuaternion(te[14]),ce&&r.name==="bread"){let Ve=e(2,-5,D.z),it=e(-1,4,D.z),Ee=D.y-Qt,Ge=ae((ge-10)/11.4),Ne=ae((ge+11)/14),Ze=e(-30,-17,ge)*e(25,21,ge),pt=ae((ge-18)/7.8);D.z+=Ze*(it*(.47*Ge+.46*nt+.76*Ne)*ae(Ee/7.3)-Ve*(1.77*Ge+.78*nt+.74*Ne+.62*pt)*ae(Ee/12.1)),D.y+=Ze*Ee*(.057*Ge+.046*nt+.069*Ne+.064*pt),D.x+=pt*Ve*.67*Ze}if(ce&&(r.name==="bread"||r.name==="buyer")){let it=(r.name==="bread"?1:.84)*e(-10,8,ge),Ee=.612*D.y+.791*D.z,Ge=.791*D.y-.612*D.z,Ne=e(-1.7,3.2,Ee),Ze=Ge-.86,pt=ae((ge-17)/12),mt=ae((ge-10)/12.1),ct=ae((ge-12)/11),Be=ae((ge-23.5)/7.7),bt=e(-6,6,Ee),kt=1-Math.min(1,Ze*Ze/98),Ot=it*(Ne*(1.04*kt*pt+.74*Be+.28*mt)-e(1,-3,Ee)*(.82*Be+.13*ct)),Ht=it*(-.113*bt*Ze+.38*Be);D.z+=.791*Ot-.612*Ht,D.y+=.612*Ot+.791*Ht,D.x+=it*(1.52*(1-Ne)*Be-Ne*(2.51*ct+.68*Be))}if(!ce&&r.name==="buyer"&&ge>0){let Ve=ge/Ye,it=e(0,.44,Ve),Ee=ae((Ve-.85)/.43),Ge=ae((Ve-.58)/.347),Ne=e(-3.7,2.4,D.z),Ze=e(3,-2.8,D.z),pt=it*(Ce===3?.76:.99),mt=D.y-[.48,.68,.26,-.04][Ce];D.x+=pt*(.68*Ze*Ee-Ne*(1.48*Ge+.64*Ee)),D.z+=pt*(Ne*(.46*Ge+.58*Ee)*ae(mt/6.35)-.47*Ze*Ee-.32*Ze*Ge),D.y+=pt*(.031*Ze*Ee-.024*Ne*Ge)*mt}let Nt=xt?14:dt;D.applyQuaternion(l[Nt]).add(A[Nt]),U.lerp(D,Pt)}}U.toArray(w,E)}return Xn(w,P,m,He),t}function Xn(t,r,l,m){let o=t.length/3,P=o>1e4,w=new Float32Array(o),v=new Float32Array(t.length),A=new Uint8Array(o);for(let u=0;u<o;u++){let M=u*3,T=u*4,x=l[T],a=t[M],c=t[M+1],y=t[M+2],h=e(6,19,x)*e(70,47,x),q=ae((a-1.3)/22.1),G=ae((a-98)/23)*e(-3,7,y),V=ae((a-56)/27)*ae((c-44)/21);w[u]=Math.max(.78*h,.79*G,.8*q,.68*V)*e(30,0,m[M])}for(let u=0;u<r.length;u++)A[r[u]]+=2;for(let u=0;u<(P?6:2);u++){let M=u%2?-.39:.74;v.fill(0);for(let T=0;T<r.length;T+=3)for(let x=0;x<3;x++){let a=r[T+x]*3,c=r[T+(x+1)%3]*3,y=r[T+(x+2)%3]*3;for(let h=0;h<3;h++)v[a+h]+=t[c+h]+t[y+h]}for(let T=0;T<o;T++){let x=w[T]*M;if(A[T]&&x)for(let a=T*3;a<T*3+3;a++)t[a]+=x*(v[a]/A[T]-t[a])}}}var Tn={pour:[1.07,1.08,1.1,1.05,1.08],whisk:[1.07,1.08,1.1,1.05,1.08],lid:[.89,.99,.85,.91,.9],tong:[.89,.99,.85,.91,.9],buyer:[.94,1.15,1.05,1.08,1.18],bread:[.88,1.02,.91,1.06,.94],guest:[.88,1.02,.91,1.06,.94],painter:[.76,.83,.72,.84,.82],potter:[.8,.85,.85,.79,.85],bird:[.82,.91,.82,.91,.83],rope:[1.04,1.18,1.14,.97,1.05]},k=t=>Math.exp(-t*t);function Jt(t){return Tn[t]}function Fn(t,r,l,m,o){let[,,P,w,v]=r,A=e(-79,-33,l)*e(48,14,l);if(A>0){let y=e(-17,17,m),h=k((l+14-4*y)/14.3),q=k((l-4.6)/17),G=A*P*(.078+.076*h+.011*q),V=A*P*(.069+.053*q+.016*h);t.y*=1+G,t.z=t.z*(1+V)-.38*q}if(l<1||l>131)return;let u=e(1,29,l)*e(130,103,l),M=u*e(-4,7,o);if(M>0){let y=k((l-64)/41)*k((m+1)/33),h=k((l-98)/20.8),q=k((m-19.5)/7.7)+.99*k((m+.9)/7.9)+.98*k((m+21)/8.3),G=k((l-92)/15)*k((m+25)/11),V=k((l-61)/22)*k((m-29)/13),L=h*k((m-9.8)/7.2);t.z+=M*v*(1.63*y+h*(1.37*q+.28)+.79*G+.74*V-.81*L),t.y-=M*v*.67*e(-13,-34,m)*k((l-71)/31)}let T=u*e(6,-11,o),x=k((l-47)/30),a=k((l-62)/37)*k((m+26)/16),c=x*k((m-21)/17);t.y+=T*(.63*c-1.07*a)*v,t.z-=T*(1.24*c+1.46*a+.23*x)*v}function Sn(t,r,l,m,o){let[P,w]=r,v=3*l,A=l===4,u=o[v],M=o[v+1],T=o[v+2],x=m-u-M,a=A?e(37,57,m):e(4.1,22,m);if(!a)return;let c=k((m-u)/7.7),y=k(x/5.6),h=k((m-.64*u)/13),q=k((m-u-M*.52)/10.9),G=e(.22*T,.94*T,x),V=1-.26*c-.22*y+.18*h+.22*q,L=e(2,-5,t.z),X=e(-2,4,t.z),ee=A?1.18:[1.01,.87,1,1.2][l],le=Ue([.1,.18,.46,1,-.46][l],[.44,.7,.22,-.11,.71][l],e(-6,11,x)),ie=1-(l===1?e(-3,-8,t.y):l===2?e(3,8,t.y):0)*(l===2?e(29,17,m):e(24,13,m)),de=P*a*ee*ie*(.089*V-.026*G+.008*L),j=w*a*ee*(.31+.69*ie)*(.122*V+.019*L-.043*G);t.y+=de*(t.y-le),t.z+=j*t.z+a*w*(.39*h+.57*q-.54*c-.27*y)*X,A&&(t.z-=.51*a*L*q)}var zn=new WeakMap;function Jn(t,r,l){let m=zn.get(t);if(m)return m;let o=l===Tn.bread,P=[],w=[],v=[],A=new Map,u=t.length/3;for(let a=0;a<t.length;a+=3){let c=t[a],y=t[a+1],h=t[a+2];if(c<3||c>152)continue;let q=k((c-72)/18.7)*k((y-47)/14)*k((h+16.4)/12.1),G=k((c-57)/22)*k((y-29)/18)*k((h+21)/11.3),V=k((c-80.3)/13.2)*k((y-41.3)/14.3)*k((h+8.5)/10.9),L=k((c-76)/13.5)*k((y-60.1)/13.4)*k((h+21.7)/12);if(o){let O=k((c-41)/23)*k((y-37.5)/15.2)*k((h+20)/14),te=k((c-57)/19.2)*k((y-55.7)/12.6)*k((h+25)/9),Te=k((c-48)/15.4)*k((y-60)/12.8)*k((h+12)/8),D=k((c-80)/16.5)*k((y-47)/9.7)*k((h+10)/9.1),U=k((c-31)/19)*k((y-33)/14)*k((h+17)/12.5),_e=k((c-42)/16.5)*k((y-54)/12)*k((h+6)/13.5);O+te+Te+D+U+_e>.005&&v.push(a,-3.81*O-1.82*te+2.84*Te-.7*D-2.47*U+1.09*_e,-2.54*O-1.61*te-1.13*Te-3.92*D-1.46*U-.16*_e,-3.36*O-1.91*te-.96*Te-2.52*D-1.74*U-.32*_e)}if(q+G+V+L>.004){let O=l[3];v.push(a,O*(5.34*q+1.44*G+2.93*V+2.51*L),-O*(1.33*q+.92*V+1.35*L),O*(-1.9*q-1.38*G-1.84*V+1.46*L))}let X=k((c-93)/24.5)*e(-4,6,h)*e(45,33,Math.abs(y)),ee=k((c-93)/16)*k((y-38)/11)*k((h+4)/12),le=k((c-74)/14)*k((y-68.6)/18)*k((h+23.3)/16.4),Me=k((c-96)/18)*e(-18,-34,y)*k((h+2)/16),ie=k((c-115.5)/5.3)*k((y+1.2)/4.64)*k((h+3.2)/5.2),de=k((c-104)/5.45)*k((y+23.2)/4.9)*k((h+3.6)/5.12),j=Math.max(o?.93*k((c-56)/31)*k((y-48)/25)*k((h+18)/21):0,.83*de,.89*ie,.69*X,.75*Me,.77*ee,.72*q,.76*le,.64*L,.72*G);j>.093&&(A.set(a/3,new Set),P.push(a),w.push(j))}for(let a=0;a<r.length;a+=3)for(let c=0;c<3;c++){let y=A.get(r[a+c]);y&&y.add(3*r[a+(c+1)%3]).add(3*r[a+(c+2)%3])}let M=[0],T=[];for(let a of A.values())T.push(...a),M.push(T.length);let x={fold:Float32Array.from(v),rim:Uint32Array.from(P),wts:Float32Array.from(w),starts:Uint32Array.from(M),edges:Uint32Array.from(T),passes:o?u>1e4?22:7:u>1e4?9:3};return zn.set(t,x),x}function Ln(t,r,l){let{fold:m,rim:o,wts:P,starts:w,edges:v,passes:A}=Jn(t,r,l),u=new Float32Array(3*o.length);return(M,T)=>{let x=.42+.54*e(-22,-43,T[13].z)+.12*e(98,73,T[13].distanceTo(T[1]));for(let a=0;a<m.length;a+=4){let c=m[a];M[c]+=x*m[a+1],M[c+1]+=x*m[a+2],M[c+2]+=x*m[a+3]}for(let a=0;a<A;a++){for(let c=0,y=0;c<o.length;c++,y+=3){let h=w[c],q=w[c+1],G=o[c],V=P[c],L=0,X=0,ee=0;for(let Me=h;Me<q;Me++){let ie=v[Me];L+=M[ie],X+=M[ie+1],ee+=M[ie+2]}let le=1/(q-h);u[y]=V*(le*L-M[G]),u[y+1]=V*(le*X-M[G+1]),u[y+2]=V*(le*ee-M[G+2])}for(let c=0,y=0;c<o.length;c++,y+=3){let h=o[c];M[h]+=u[y],M[h+1]+=u[y+1],M[h+2]+=u[y+2]}}}}var $n={pour:[.89,.84,.87,.87,.72,1,.85],whisk:[.89,.84,.87,.87,.72,1,.85],lid:[.98,.92,.99,.96,.97,1.02,.94],tong:[.98,.92,.99,.96,.97,1.02,.94],guest:[.69,.65,.81,.82,1.02,.95,.81],bread:[.69,.65,.81,.82,1.02,.95,.81],buyer:[.73,.67,.78,.82,1.06,.97,.85],bird:[.81,.77,.91,.86,1.08,1.1,.87],potter:[.71,.64,.83,.72,1.15,1.11,.89],rope:[.75,.72,.89,.75,1.21,1.14,.98],painter:[.86,.79,.87,.81,1.02,.92,.77],quay:[.79,.78,.84,.82,1.04,.99,.92]},ot=t=>Math.exp(-t*t),Pn=new WeakMap;function Cn(t,r,l,m,o,P,w,v,A){let u=$n[t],M=Jt(t);if(!u)throw Error("Unregistered hand form "+t);let T=Pn.get(r);T||Pn.set(r,T=new Map);let x=t+"_"+(v?.name||"");if(T.has(x))return T.get(x);let[a,c,y,h,q,G,V]=u,L=bn(l,m,o,P),X=r.rest.slice(),ee=o.slice(),le=m.lengths.map((U,_e)=>Ue(U,L.motion.lengths[_e],c)),Me=r.offset.map((U,_e)=>U.clone().lerp(L.offset[_e],_e%3?c:a)),ie=[];for(let U=0;U<15;U++){let _e=Me[U].clone();U%3&&_e.applyQuaternion(w[U-1]).add(ie[U-1]),ie.push(_e)}let de=w.map(U=>U.clone().invert()),j=Y(),O=Y(),te=Y(),Te=Y();for(let U=0;U<X.length;U+=3){let _e=U/3,He=_e*4,E=r.rest[U],ve=r.rest[U+1],Qe=r.rest[U+2];if(E<=(M?-79:-26))continue;let J=o[He+1]-1,f=o[He],n=L.stations[He],p=e(13,64,E),z=Ue(q,a,p);te.set(Ue(E,L.rest[U],a),Ue(ve,L.rest[U+1],z),Ue(Qe,L.rest[U+2],h));let g=e(-9,13,E)*e(113,82,E),s=g*e(8,-11,Qe),b=ot((E-43)/24)*ot((ve-23)/17),_=ot((E-49)/35)*ot((ve+26)/15),ze=g*ot((E-67)/21)*ot((ve-43)/15)*ot((Qe+12)/16);if(te.x+=.67*ze*G,te.y+=(.79*b-.61*_)*s*G-.34*ze,te.z-=(1.22*b+.71*_)*s*G+.62*ze,Qe>-3&&E<125){let he=1.11*ot((E-68)/38)*ot((ve+2)/32);for(let C=0;C<4;C++){let K=ie[3*C],we=E-K.x,ke=ve-Ue([8,2,-5,-13][C],K.y,e(0,K.x,E));he+=.26*ot((we+29)/28)*ot(ke/5.2)+.52*ot((we+3)/16)*ot(ke/10)}te.z+=he*V*e(-3,9,Qe)*e(-5,20,E)*e(125,98,E)}if(M&&Fn(te,M,E,ve,Qe),J>=0&&J<5){let he=J*3,C=m.lengths[he],K=m.lengths[he+1],we=J===4,ke=he+(f<C?0:f<C+K?1:2);ee[He]=Ue(f,n,c);let qe=we?e(31,57,f):e(1,22,f);if(qe>0){if(j.fromArray(r.rest,U).sub(r.origin[ke]).applyQuaternion(de[ke]),O.fromArray(L.rest,U).sub(L.origin[ke]).applyQuaternion(de[ke]),Te.set(Ue(j.x,O.x,c),Ue(j.y,O.y,y),Ue(j.z,O.z,h)),!we&&f<54){let je=ee[He],Ce=[18.31,16.86,17.65,16.67][J],ce=ot((je-Ce)/[7.4,6.37,5.95,6.33][J])*e(7,14,je),et=ot((je-[31.47,29.56,26.88,25.71][J])/7.7),Ke=Math.tanh((Te.y-[.1,.17,.54,1][J])*.35),tt=e(-4,5,Te.z),Ye=e(-3,-8,Te.z),Se=e(10,17,je)*(1-.65*Ye),De=[1.09,1.46,.63,.56][J]*ce-[.29,.14,.31,.088][J]*et,ge=([.91,.35,.31,.4][J]+.17*tt)*ce-[.25,.39,.16,.11][J]*et;Te.y+=y*Se*(De*Ke+ce*[.17,.07,-.06,-.16][J]),Te.z+=h*Se*ge*Math.tanh(.34*Te.z)}M&&Sn(Te,M,J,ee[He],le),Te.applyQuaternion(w[ke]).add(ie[ke]),te.lerp(Te,qe)}}te.toArray(X,U)}let D={rest:X,offset:Me,origin:ie,stations:ee,motion:{...m,lengths:le,base:Me.map(U=>U.toArray())}};return v&&Mn(D,v,w,o,P,A),T.set(x,D),D}function Dn(t,r,l){let m=r[0].clone().lerp(r[3],.5);m.x+=10.1,m.z-=1.43;let o=new Map,P=[];for(let v=0;v<t.length;v+=3){let A=Math.hypot((t[v]-m.x)/1.33,t[v+1]-m.y,(t[v+2]-m.z)/1.28);if(A<5.8){let u=new Set;o.set(v/3,u),P.push({at:v,edges:u,gain:.78*e(5.8,2.2,A)})}}for(let v=0;v<l.length;v+=3)for(let A=0;A<3;A++){let u=o.get(l[v+A]);u&&u.add(3*l[v+(A+1)%3]).add(3*l[v+(A+2)%3])}let w=new Float32Array(P.length*3);return v=>{for(let A=0;A<4;A++){let u=0;for(let{at:M,edges:T,gain:x}of P){let a=0,c=0,y=0;for(let h of T)a+=v[h],c+=v[h+1],y+=v[h+2];w[u++]=Ue(v[M],a/T.size,x),w[u++]=Ue(v[M+1],c/T.size,x),w[u++]=Ue(v[M+2],y/T.size,x)}u=0;for(let{at:M}of P)v[M]=w[u++],v[M+1]=w[u++],v[M+2]=w[u++]}}}var Gn={tong:{x:122,z:-33.9,angles:[[14.9474,71.4212,33.8925,1.3604,-4.9545],[21.4466,74.9757,41.8598,1.9019,-.6103],[11.0784,64.743,38.8455,2.6031,3.5437],[2.5876,32.3898,25.4034,3.1432,5.0134],[17.4562,46.6012,-133.2833,-16.24,28.8385,.068,-5.524,25.8994,-.001]]},paper:{x:124,z:-33.5,angles:[[11.786,68.269,27.157,-3.028,-4.512],[19.919,79.073,44.365,-.753,-.817],[13.782,71.547,36.299,1.919,1.644],[8.46,33.428,28.753,5.853,4.901],[16.811,43.004,-133.393,-16.321,29.213,.073,-5.408,25.237,.002]]},whisk:{x:126.9,z:-33.46,angles:[[9.6446,70.6309,27.6301,.7935,-5.7958],[18.0047,75.0847,36.7843,1.4904,-1.8071],[11.907,61.5859,28.5324,1.8295,2.1735],[3.6963,25.6154,19.6168,2.6053,6.3484],[14.7655,40.8177,-132.5902,-14.64,21.4425,0,-5.4,21.541,0]]},pour:{x:126,z:-36,angles:[[17.0924,67.3868,37.2345,-.5176,-6.0434],[20.5599,73.3441,47.8513,-.3482,-2.2377],[12.2103,63.7393,38.985,-.3966,1.6761],[8.0686,28.2038,20.4425,1.1792,6.123],[16.2373,43.6415,-133.1506,-15.788,27.5318,.085,-5.144,24.0381,.005]]},beam:{x:126.85,z:-36.15,angles:[[12.563,61.381,17.006,-2.433,-7.083],[18.158,74.409,27.338,-1.951,-1.661],[13.947,64.854,29.407,1.38,1.713],[8.371,30.704,26.171,5.837,6.994],[15.964,42.131,-133.177,-15.648,27.595,.089,-5.06,23.773,.006]]},lid:{x:119.25,z:-34.4,angles:[[20.759,74.0717,36.564,-.0537,-6.7098],[27.6506,75.356,49.8624,.2594,-1.4717],[14.8081,70.4814,35.0887,1.4562,3.6977],[5.8941,37.0715,22.9289,2.2389,5.415],[17.8378,47.2273,-133.2878,-16.514,29.5438,.068,-5.6,26.3572,.001]]}};var $t=Math.PI/180,sn=Pe.Quaternion,ea=Y(0,1,0),ta=new Pe.Euler,gt=(t,r,l)=>new sn().setFromEuler(ta.set($t*l,$t*r,$t*t,"ZYX")),na=Y(1,1,1);function aa({angles:t}){let r=[],l=[];for(let o=0;o<4;o++){let[P,w,v,A,u]=t[o];r.push(gt(A,P,u),gt(0,w,0),gt(0,v,0)),l.push(gt(A+1.7-o,-7+o*2,u*.52),gt(0,12+o*2,0),gt(0,9+o,0))}let m=t[4];for(let o=0;o<9;o+=3)r.push(gt(...m.slice(o,o+3)));return l.push(gt(26,48,-134),gt(-7,14,0),gt(-2,9,0)),l[12].slerp(gt(46,17,-87),.32),{grip:r,lift:l}}function In(t){let r=Gn[t],{grip:l,lift:m}=aa(r),o=new sn,P=new sn;function w(u,M){return t==="pour"?M.reach??1:t==="whisk"?1-e(.27,.675,M.unlace||0):M.arrive??e(23,43,u)*(1-e(131,150,u))}function v(u,M,T){if(t==="pour")return 1-e(.004+u*.011,.327+.018*u,T.unlace||0);if(t==="whisk")return 1-e(.041+.012*u,.342+.014*u,T.unlace||0);let x=[.8,-1,-1.62,1.6,.46][u];return e(35+x,58+x,M)*(1-e(111.13,127+x,M))}function A(u,M,T,x,a){let c=vt(x.mass||0),y=x.time||0;for(let h=0;h<5;h++){let q=v(h,T,x),G=q*c,V=Math.sin(2.41*y-h*.65)*.35;for(let L=0;L<3;L++){let X=h*3+L;if(o.copy(m[X]).slerp(l[X],q),h<4){let ee=[.78,1.21,.91,.61][h]*[.56,-.48,2.21][L];o.multiply(P.setFromAxisAngle(ea,$t*(G*ee+q*V*[.31,-.55,.84][L])))}u[X].slerp(o,a),M[X].lerp(na,.826*a)}}}return{timing:w,shape:A,x:r.x,z:r.z}}var Ut=Pe.Quaternion,_n=Y(1,1,1),ln=t=>new URL("./art/"+t,new URL("../six/",import.meta.url).href),rt=async(t,r="arrayBuffer")=>{let l=await fetch(ln(t));if(!l.ok)throw Error(t+" "+l.status);return l[r]()},qn,oa,ra,ia,sa,la,ca,fa,da,ua,pa,ma,ha,ga,ba;async function Rn(t="hand-register",r="掌背 · 双面肤色参考"){if(typeof window>"u")return null;let l=await new Pe.TextureLoader().loadAsync(ln(t+".webp").href);return l.name=r,l.flipY=!1,l.colorSpace=Pe.SRGBColorSpace,l.anisotropy=6,l.needsUpdate=!0,l}async function Ea(t=!1){qn??=Promise.all([rt("motion.json","json"),rt("motion.bin"),rt("pressure.json","json")]);let[[r,l,m],o,P,w,v,A,u,M,T]=await Promise.all([qn,t?ra??=rt("hand-hd.bin"):oa??=rt("hand.bin"),t?sa??=rt("dermis-hd.bin"):ia??=rt("dermis.bin"),la??=Rn(),t?fa??=rt("nail-hd.bin"):ca??=rt("nail.bin"),t?ua??=rt("relief-hd.bin"):da??=rt("relief.bin"),t?ma??=rt("papilla-hd.bin"):pa??=rt("papilla.bin"),ha??=Rn("corium","手指 · 关节与甲床"),t?ba??=rt("grace-hd.bin"):ga??=rt("grace.bin")]),x=new Int16Array(l),[a,c]=new Uint32Array(o,0,2),y=Float32Array.from(new Int16Array(o,8,a*3),s=>s*.01),h=new Uint8Array(o,8+a*6,a*4),q=new Uint8Array(o,8+a*10,a*4),G=Float32Array.from(new Int16Array(o,8+a*14,4*a),(s,b)=>s*(b%4<2?.01:.001)),V=new Uint16Array(o,8+a*22,c*3);if(P.byteLength!==a*12||v.byteLength!==a*3||u.byteLength!==a*8)throw Error("Hand atlas does not match the selected resolution");let[L,X]=new Uint32Array(A,0,2);if(L!==a||A.byteLength!==8+a*6+X*10)throw Error("Hand tissue version");let ee=new Int16Array(A,8,a*3);for(let s=0;s<3*a;s++)y[s]+=ee[s]*(1/1024);let le=h.slice(),Me=q.slice(),ie=new Uint8Array(A,8+6*a);for(let s=0;s<10*X;s+=10){let b=(ie[s]+256*ie[s+1])*4;for(let _=0;_<4;_++)le[b+_]=ie[s+_+2],Me[b+_]=ie[s+_+6]}let de=new Float32Array(a*2),j=new Pe.BufferAttribute(new Uint8Array(v),3,!0),O=new Pe.BufferAttribute(new Uint16Array(P,0,4*a),4,!0),te=new Pe.BufferAttribute(new Uint16Array(u),4,!0),Te=new Pe.BufferAttribute(new Uint16Array(P,a*8,2*a),2,!0);for(let s=0;s<a;s++)de[2*s]=(y[s*3]+.37*y[s*3+2])/24,de[2*s+1]=(y[s*3+1]+.58*y[s*3+2])/24;let D=r.base.map(s=>Y(...s)),U=r.bind.map(s=>new Ut(...s)),_e=[],He=[];for(let s=0;s<15;s++){let b=U[s].clone(),_=D[s].clone();s%3&&(_.applyQuaternion(_e[s-1]).add(He[s-1]),b.premultiply(_e[s-1])),_e.push(b),He.push(_)}let E={rest:y,offset:D,origin:He},ve;if(T){let[s,b]=new Uint32Array(T,0,2);if(s!==a||b!==15||T.byteLength!==188+6*a)throw Error("Hand fit mismatch");let _=new Float32Array(T,8,45),ze=new Int16Array(T,188,3*a);ve={rest:Float32Array.from(y,(he,C)=>he+ze[C]/1024),offset:D.map((he,C)=>Y().fromArray(_,3*C).add(he)),origin:He.map((he,C)=>Y().fromArray(_,9*(C/3|0)).add(he))}}let Qe=_e.map(s=>s.clone().invert()),J=new Ut,f=new Ut;function n(s,b){return s.set(x[b],x[b+1],x[b+2],x[b+3]).normalize()}function p(s,b,_,ze,he){if(!s||s==="Bind"){ze.copy(U[_]),he.copy(_n);return}let C=r.takes[s];b=vt(b,0,C.frames-1);let K=b|0,we=b-K,ke=C.offset+K*60+_*4;n(ze,ke),we&&ze.slerp(n(J,ke+60),we);let qe=_%3===2&&m[s]?.[_/3|0];qe?(he.fromArray(qe[K]),we&&he.lerp(z.fromArray(qe[K+1]),we)):he.copy(_n)}let z=Y();function g(s,b={}){let{left:_=!1,scale:ze=1,skin:he,clay:C=0,tone:K=14594197}=b,we=b.grace?ve:E,ke=b.form||!b.fit&&b.grace,qe=An(ke,b.identity),{rest:je,offset:Ce,origin:ce,motion:et=r,stations:Ke=G}=b.fit?b.fit(we,r,G,j):ke?Cn(ke,we,ve,r,G,j,_e,qe,V):we,tt=rn(s),Ye=rn(tt);tt.name=_?"左腕":"右腕",Ye.scale.set(.1*ze,.1*ze,(_?-1:1)*.1*ze);let Se=new Pe.BufferGeometry,De=je.slice(),ge=new Float32Array(a),Wt=ke==="buyer"?Dn(je,ce,V):null,Pt=Jt(ke),dt=Pt||b.grace,en=kn(ke,je,V),zt=Pt?Ln(je,V,Pt):null,nt=b.cuff||0,Mt=(F,d,B)=>Se.setAttribute(F,new Pe.BufferAttribute(d,B));Mt("position",De,3),Mt("tissue",je,3),Mt("feature",G,4),Mt("squeeze",ge,1),Mt("uv",de,2),Se.setAttribute("papilla",te),Se.setAttribute("plate",j),Se.setAttribute("chart",O),Se.setAttribute("cuticle",Te),Se.setIndex(new Pe.BufferAttribute(V,1));let Ct=wn(Se);Ct();let Qt={value:C},lt=ya(he,K,Qt,w,M),Tt=mn(Ye,Se,lt);dt&&(lt.defines={...lt.defines,SOFT_DIGITS:1},lt.userData.cut=b.grace,["beam","paper"].includes(b.grace)&&(lt.defines.PAPER_SPILL=1)),Tt.name=_?"左手 · 蒙皮":"右手 · 蒙皮",qe&&(lt.defines={...lt.defines,CAST_PALM:1},lt.userData.wear=new Pe.Vector4(...qe.skin),lt.userData.nails=new Pe.Vector4(...qe.nail)),Tt.userData.handIdentity=qe?.name,Tt.userData.handForm=b.fit?"seller":ke||"base",Se.attributes.position.setUsage(Pe.DynamicDrawUsage);let Dt=Array.from({length:10},()=>new Pe.Vector4);lt.userData.hinges=Dt;let jt=Array.from({length:5},()=>new Pe.Vector4);lt.userData.effort=jt;let ue=U.map(F=>F.clone()),be=ce.map(F=>F.clone()),ye=U.map(F=>F.clone()),ut=ye.map(()=>Y()),wt=Y(),Ie=new Float32Array(128);Ie[3]=1;let Bt=ye.map(()=>new Pe.Matrix4),tn=ye.map(()=>new Pe.Matrix4),Xe=Y(),Gt=new Ut,Ft=new Ut,Vt=new Pe.Matrix3,Et=[0,0,0,0,0],It=Et.map(()=>Y()),xt=Et.map(()=>[]);for(let F=0;F<a;F++)for(let d=0;d<5;d++)h[4*F]===d*3+3&&xt[d].push(F);function Nt(F){for(let d=0;d<15;d++){ye[d].copy(ue[d]),be[d].copy(Ce[d]),F&&!(d%3)&&F(be[d],d/3),d%3&&(ye[d].premultiply(ye[d-1]),be[d].applyQuaternion(ye[d-1]).add(be[d-1])),Gt.multiplyQuaternions(ye[d],Qe[d]),Xe.copy(ce[d]).applyQuaternion(Gt).negate().add(be[d]),Ft.set(Xe.x,Xe.y,Xe.z,0).multiply(Gt);let B=(d+1)*8;if(Gt.toArray(Ie,B),Ie[B+4]=Ft.x*.5,Ie[B+5]=Ft.y*.5,Ie[B+6]=Ft.z*.5,Ie[B+7]=Ft.w*.5,d%3===2){let i=d/3|0;It[i].set(et.lengths[d],0,0).applyQuaternion(ye[d]).add(be[d]);let S=Dt[2*i],Q=Dt[2*i+1];if(S.set(be[d-1].x,be[d-1].y,be[d-1].z,[8.9,9.1,8.4,7.5,11.1][i]),wt.copy(It[i]).lerp(be[d],.152),Q.set(wt.x,wt.y,wt.z,[7.7,7.8,7.6,6.31,8.75][i]),dt&&(S.w*=.883,Q.w*=.86),qe){let N=i===4,W=N?qe.pad[4]:qe.pad[1];S.w*=1+.48*W,Q.w*=1+.88*W}Vt.setFromMatrix4(tn[d].makeRotationFromQuaternion(ye[d]));let oe=Vt.clone().transpose(),Ae=new Pe.Matrix3().set(ut[d].x-1,0,0,0,ut[d].y-1,0,0,0,ut[d].z-1);Bt[d].setFromMatrix3(Vt.multiply(Ae).multiply(oe))}}}let Ve=null,it="",Ee=xt.map((F,d)=>F.filter((B,i)=>q[B*4]>226&&i%(a>1e4?6:2)===0).map(B=>Y().fromArray(je,B*3).sub(ce[3*d+2]).applyQuaternion(Qe[3*d+2]))),Ge=Y(0,1,0),Ne=Y(),Ze=Y(),pt=Y(),mt=Y(),ct=Y(),Be=new Ut,bt=[Y(),Y(),Y()],kt=[0,0,0],Ot=[[],[],[],[]];for(let F=0;F<a;F++){let d=h[4*F]-1;if(d<0||d>=12||d%3!==0||q[4*F]<166||F%(a>1e4?5:2))continue;let B=Y().fromArray(je,F*3).sub(ce[d]).applyQuaternion(Qe[d]);B.x>3.1&&B.x<.81*et.lengths[d]&&B.z<-2.3&&Ot[d/3].push(B)}let Ht=Y(0,0,1),Un=Y(1,0,0),cn=Y(0,1,.84).normalize(),fn=Y();function Qn(F,d,B,i,S,Q,oe){let Ae=3*F,N=Ce[Ae],W=ue[Ae],Z=[2.35,1.138,.117,-.587][F]-Q*[.51,.357,.189,.107][F],fe=0;for(let Re=0;Re<3;Re++){let $=1e6;for(let We of Ot[F]){Xe.copy(We).applyQuaternion(W).add(N);let Je=(Xe.x-d)**2+(Xe.z-B)**2;Je<$&&($=Je,ct.copy(Xe))}let xe=Math.sqrt($);if(xe>i+11.3)break;let pe=xe-i;fn.copy(Ge).applyQuaternion(W),Ze.set((ct.x-d)/xe,0,(ct.z-B)/xe);let ne=mt.subVectors(ct,N).cross(Ze).dot(fn),Oe=vt((Z-pe)*ne/(ne*ne+oe),-.132,.094)*S*e(11.3,6.87,pe),I=[.095,.083,.065,.042][F],Fe=[-.062,-.093,-.112,-.291][F],R=vt(fe+Oe,Fe*S,I*S)-fe;if(Math.abs(R)<2e-4)break;fe+=R,W.multiply(Be.setFromAxisAngle(Ge,R)).normalize()}return fe}function jn({x:F,z:d,r:B,load:i,mass:S=0,passing:Q=!1}){let oe=Math.abs(ue[1].y),Ae=e(.211,.617,oe);if(Ae>0){let W=ke==="rope"&&!Q&&qe&&B<13.6?.022+.451*qe.pad[4]:qe?.name==="haul"?.027:ke==="buyer"?.012:0;ue[12].premultiply(Be.setFromAxisAngle(Ht,(.191+W)*Ae)),ue[12].premultiply(Be.setFromAxisAngle(Un,-.198*Ae)),ue[12].premultiply(Be.setFromAxisAngle(Ge,.034*Ae)),ue[13].premultiply(Be.setFromAxisAngle(cn,-.478*Ae)),ue[14].premultiply(Be.setFromAxisAngle(cn,-.12*Ae))}for(let N=0;N<5;N++){let W=3*N,Z=W+2,fe=i[N];if(!fe)continue;let Re=N===4?0:Qn(N,F,d,B,fe,S,Q&&N===2?52:4);if(N<4){let pe=fe*e(.287,.615,oe),ne=vt(S,0,1);if(!N&&(ke==="buyer"||ke==="rope"&&B<16)){let R=pe*(ke==="buyer"?1:.78)*e(16,11,B);ue[W].multiply(Be.setFromAxisAngle(Ge,.318*R)),ue[W+1].multiply(Be.setFromAxisAngle(Ge,-.135*R)),ue[Z].multiply(Be.setFromAxisAngle(Ge,-.06*R))}let Oe=[.018,-.008,-.011,-.013][N]+ne*[.027,.021,.014,.009][N],I=[.063,-.039,.023,.018][N]+ne*[-.094,.078,.017,-.052][N],Fe=[-.157,-.083,-.107,-.035][N]+ne*[.081,-.034,.013,-.038][N];ue[W].multiply(Be.setFromAxisAngle(Ge,pe*Oe)),ue[W+1].multiply(Be.setFromAxisAngle(Ge,pe*I)),ue[Z].multiply(Be.setFromAxisAngle(Ge,pe*Fe))}let $=e(.019,.139,Math.abs(Re)),xe=N===4?[.48,1,1.3]:[.214-.184*$,1,1.31+.18*$];for(let pe=0;pe<7;pe++){for(let R=W;R<=Z;R++)ye[R].copy(ue[R]),be[R].copy(Ce[R]),R>W&&(ye[R].premultiply(ye[R-1]),be[R].applyQuaternion(ye[R-1]).add(be[R-1]));let ne=1e9;for(let R of Ee[N]){Xe.copy(R).multiply(ut[Z]).applyQuaternion(ye[Z]).add(be[Z]);let We=(Xe.x-F)**2+(Xe.z-d)**2;We<ne&&(ne=We,ct.copy(Xe))}let I=Math.sqrt(ne)-B+.427+S*[.127,.208,.16,.106,.151][N];if(Math.abs(I)<.014)break;Ze.set(ct.x-F,0,ct.z-d).normalize();let Fe=28;for(let R=0;R<3;R++){let We=W+R;pt.subVectors(ct,be[We]),mt.copy(pt).cross(Ze),N<4?bt[R].copy(Ge).applyQuaternion(ye[We]):bt[R].copy(mt).normalize(),kt[R]=mt.dot(bt[R]),Fe+=kt[R]**2*xe[R]}for(let R=0;R<3;R++){let We=W+R;Ne.copy(bt[R]),R&&Ne.applyQuaternion(Be.copy(ye[We-1]).invert());let Je=vt(-I*kt[R]*xe[R]/Fe,-.058,.058)*fe;ue[We].premultiply(Be.setFromAxisAngle(Ne,Je)).normalize()}}}}let nn;function dn({up:F,depth:d,distances:B,weight:i,precise:S=!1,rest:Q}){if(!i)return;Q&&Q(ue,i),S&&!nn&&(nn=xt.map((Z,fe)=>Z.filter(Re=>q[Re*4]>237).map(Re=>Y().fromArray(je,Re*3).sub(ce[3*fe+2]).applyQuaternion(Qe[3*fe+2]))));let oe=S?nn:Ee,Ae=[1,.747,.398],N=Q?[.452,.289,.208]:S?[.307,.246,.176]:[.26,.212,.152],W=[0,0,0];for(let Z=0;Z<5;Z++){let fe=3*Z,Re=fe+2;W.fill(0);let $;for(let xe=0;xe<(S?10:6);xe++){for(let I=fe;I<=Re;I++){let Fe=I-fe;be[I].copy(Ce[I]),ye[I].copy(ue[I]),Fe&&(be[I].applyQuaternion(ye[I-1]).add(be[I-1]),ye[I].premultiply(ye[I-1]))}let pe=1e6;for(let I of oe[Z]){Xe.copy(I).multiply(ut[Re]).applyQuaternion(ye[Re]).add(be[Re]);let Fe=Xe.dot(F);Fe<pe&&(pe=Fe,ct.copy(Xe))}xe||($=pe+(B[Z]-d-pe)*i);let ne=pe-$;if(Math.abs(ne)<.016)break;let Oe=79;for(let I=0;I<3;I++){let Fe=fe+I;mt.subVectors(ct,be[Fe]).cross(F),Z<4?bt[I].copy(Ge).applyQuaternion(ye[Fe]):bt[I].copy(mt).normalize(),kt[I]=mt.dot(bt[I]),Oe+=Ae[I]*kt[I]*kt[I]}for(let I=0;I<3;I++){let Fe=fe+I,R=vt(-ne*kt[I]*Ae[I]/Oe,-.093,.093),We=W[I],Je=N[I]*i;W[I]=vt(We+R,-Je,Je),Ne.copy(bt[I]),I&&Ne.applyQuaternion(Be.copy(ye[Fe-1]).invert()),ue[Fe].premultiply(Be.setFromAxisAngle(Ne,W[I]-We)).normalize()}}}}let _t=b.grace?In(b.grace):null;function Bn(F,d,B=15,i={}){let S=_t?_t.timing(d,i):0,Q=i.x??Ue(90+.37*B,_t?.x||0,S),oe=i.z??Ue(-15.38-.987*B,_t?.z||0,S),Ae=Y(Q,0,oe);i.place?.(Ae);let N=r.takes[F].contacts,W=["index","middle","ring","pinky","thumb"].map(($,xe)=>{if(i.force!=null&&i.forceMix==null)return i.force;let pe=0;for(let ne of N)ne.digit===$&&(pe=Math.max(pe,e(ne.first-10-xe,ne.first,d)*e(ne.last+9+xe,ne.last,d)));return i.forceMix==null?pe:Ue(pe,i.force,i.forceMix)}),Z=0,fe=($,xe,pe,ne,Oe,I)=>{if(Oe<22||!Z)return 0;let Fe=$[xe]-Q,R=$[xe+2]-oe-(i.lineShift??0),We=Math.sqrt(Fe*Fe+R*R),Je=We-(i.surface?i.surface($[xe+1]):B);if(Je>=4||We<1e-4)return 0;let at=.5*(Math.sqrt(Je*Je+5e-4)-Je)/We;return $[xe]+=Fe*at*Z,$[xe+2]+=R*at*Z,.82*Z*e(4,-.52,Je)},Re=i.warp?($,xe,pe,ne,Oe,I,Fe)=>{let R=fe($,xe,pe,ne,Oe,I,Fe);return i.warp($,xe,pe,ne,Oe,I,Fe,R,Q,oe)??R}:fe;return i.warp?.finish&&(Re.finish=i.warp.finish),an(F,d,i.other,i.t||0,i.alpha||0,()=>{if(Z=(i.influence??1)*Math.max(i.touch??0,...W,e(.186,.41,Math.abs(ue[1].y))),i.free)for(let $=0;$<5;$++)yn(ue,$,i.time??0,i.free*(1-W[$]));i.signal&&vn(ue,i.time,i.signal),i.wrap&&i.wrap(ue),i.trajectory?i.trajectory(ue,ut):S<1&&jn({x:Q,z:oe,r:B,load:W,mass:i.mass,passing:i.forceMix!=null}),S>0&&_t.shape(ue,ut,d,i,S),i.after&&i.after(ue),i.support&&dn(i.support)},Re,[B,Q,oe,S,i.unlace,_t?i.time:"",i.force,i.forceMix,i.touch,i.lineShift,i.rev,i.free,i.signal,i.mass,i.influence,i.support?.key,i.signal||i.free?i.time:"",i.stagger].join(":"),i.stagger?W:null,i.stagger,i.arch),Xt.rod={x:Q,z:oe,r:B,load:W},Ae}let Yt=[1,4,7,10,2,5,8,11].map(F=>({at:F,u:et.lengths[F-1]+(F%3===2?et.lengths[F-2]:0),axis:Y(),out:Y(),s:0,c:0})),Zt=Y(),At=Y(),Kt=Y();function Vn(F){Nt(F);let d=qe?.name==="haul",B=0,i=0;d&&(At.set(1,0,0).applyQuaternion(ye[13]),Zt.set(1,0,0).applyQuaternion(ye[14]),B=e(.995,.887,At.dot(Zt)),At.add(Zt).normalize(),Kt.set(0,0,-1).applyQuaternion(ye[14]),Kt.addScaledVector(At,-Kt.dot(At)).normalize(),i=et.lengths[12]+et.lengths[13]);for(let S of Yt){let Q=S.axis.set(1,0,0).applyQuaternion(ye[S.at-1]),oe=wt.set(1,0,0).applyQuaternion(ye[S.at]),Ae=Q.dot(oe);S.c=Math.sqrt(Math.max(.01,.5+.5*Ae)),S.s=Math.sqrt(Math.max(0,.5-.5*Ae)),dt&&S.out.copy(Q).sub(oe).normalize(),Q.add(oe).normalize()}for(let S=0;S<a;S++){let Q=S*4,oe=S*3,Ae=8*le[Q],N=0,W=0,Z=0,fe=0,Re=0,$=0,xe=0,pe=0;for(let H=0;H<4;H++){let re=Me[Q+H];if(!re)break;let se=le[Q+H]*8;H&&Ie[Ae]*Ie[se]+Ie[Ae+1]*Ie[se+1]+Ie[Ae+2]*Ie[se+2]+Ie[Ae+3]*Ie[se+3]<0&&(re=-re),N+=Ie[se]*re,W+=Ie[se+1]*re,Z+=Ie[se+2]*re,fe+=Ie[se+3]*re,Re+=Ie[se+4]*re,$+=Ie[se+5]*re,xe+=Ie[se+6]*re,pe+=Ie[se+7]*re}let ne=je[oe],Oe=je[oe+1],I=je[oe+2],Fe=2/(N*N+W*W+Z*Z+fe*fe),R=W*I-Z*Oe,We=Z*ne-N*I,Je=N*Oe-W*ne,at=ne+Fe*(fe*R+W*Je-Z*We+fe*Re-pe*N+W*xe-Z*$),st=Oe+Fe*(fe*We+Z*R-N*Je+fe*$-pe*W+Z*Re-N*xe),ht=I+Fe*(fe*Je+N*We-W*R+fe*xe-pe*Z+N*$-W*Re),ft=h[Q]-1;if(ft%3===2){let H=Bt[ft].elements,re=be[ft],se=at-re.x,Le=st-re.y,$e=ht-re.z,yt=q[Q]/255;at+=yt*(H[0]*se+H[4]*Le+H[8]*$e),st+=yt*(H[1]*se+H[5]*Le+H[9]*$e),ht+=yt*(H[2]*se+H[6]*Le+H[10]*$e)}if(Oe>19&&st>22&&ne>8&&ne<97&&I>-33){let H=e(13,39,59.61-be[13].y)*e(19,40,Oe)*e(8,34,ne)*e(97,74,ne)*e(-33,-14,I),re=st-22,se=(re-15.1*Math.tanh(re/15.1))*H;st-=se,ht-=.18*se,at-=.093*se}if(ft>=0&&ft<12){let H=Yt[ft/3|0],re=Ke[Q]-H.u;if(dt&&re>-16.5){let se=re>13.3,Le=se?Yt[4+(ft/3|0)]:H,$e=Ke[Q]-Le.u,yt=Math.abs($e);if(Le.s>.034&&yt<(se?8.9:15.5)){let St=e(-1.8,5.4,I-ce[Le.at].z)*e(.034,.62,Le.s),qt=yt/(se?8.9:15.5),Lt=(.317*e(0,.43,qt)*e(1,.49,qt)-.513*e(.472,0,qt))*St*(se?.66:1);at+=Lt*Le.out.x,st+=Lt*Le.out.y,ht+=Lt*Le.out.z}}if(H.s>.41&&Math.abs(re)<23){let se=ce[H.at].z-I;if(se>1.4){let Le=H.axis,$e=be[H.at],yt=(at-$e.x)*Le.x+(st-$e.y)*Le.y+(ht-$e.z)*Le.z,St=.89*se*H.s/H.c,Rt=(H.c*(re-St*Math.tanh(re/(St+4.1)))-yt)*e(.41,.67,H.s)*e(1.4,5.4,se)*e(23,11,Math.abs(re));at+=Rt*Le.x,st+=Rt*Le.y,ht+=Rt*Le.z}}}if(ft>=0&&ft<12&&ft%3!==0){let H=Yt[4+(ft/3|0)],re=Ke[Q]-H.u,se=ce[H.at].z-I;if(H.s>.31&&se>.97&&Math.abs(re)<9.7){let Le=H.axis,$e=be[H.at],yt=(at-$e.x)*Le.x+(st-$e.y)*Le.y+(ht-$e.z)*Le.z,St=.72*se*H.s/H.c,qt=H.c*(re-St*Math.tanh(re/(St+3.81))),Rt=e(.31,.574,H.s)*e(.97,4.611,se)*e(9.7,2.16,Math.abs(re)),Lt=(qt-yt)*Rt;at+=Lt*Le.x,st+=Lt*Le.y,ht+=Lt*Le.z}}if(B>0&&ft>=13){let H=Ke[Q]-i,re=Zt.set(at-be[14].x,st-be[14].y,ht-be[14].z),se=re.dot(Kt),Le=re.dot(At),$e=(H*.76-Le)*B*e(3,8.5,se)*e(13,3,Math.abs(H))*.76;at+=At.x*$e,st+=At.y*$e,ht+=At.z*$e}if(nt&&ne<-1){let H=-ne-1,re=e(nt*.29,nt*1.24,H);at+=H-nt*Math.tanh(H/nt),st*=1-.84*re,ht*=1-.84*re}De[oe]=at,De[oe+1]=st,De[oe+2]=ht,ge[S]=0,!zt&&Ve&&(ge[S]=Ve(De,oe,S,ft+1,ne,Oe,I)||0)}if(zt&&(zt(De,be),en?.(De,be),Ve))for(let S=0,Q=0;S<a;S++,Q+=3)ge[S]=Ve(De,Q,S,h[S*4],je[Q],je[Q+1],je[Q+2])||0;Wt?.(De),Ve?.finish?.(De);for(let S=0;S<5;S++){let Q=S*3,oe=xt[S],Ae=0;if(Ve)for(let W=0;W<oe.length;W+=3){let Z=ge[oe[W]];Ae+=Z*Z}let N=W=>{let Z=ue[W].dot(U[W]);return Math.sqrt(Math.max(0,1-Z*Z))};jt[S].set(N(Q),N(Q+1),N(Q+2),1-Math.exp(-49*Ae/oe.length))}Se.attributes.position.needsUpdate=!0,Se.attributes.squeeze.needsUpdate=!0,b.deferNormals||(Ct(),gn(Se))}function an(F,d,B,i=0,S=0,Q=null,oe=null,Ae="",N=null,W=0,Z=null){let fe=[F,d,S?B:"",S?i:0,S,Ae].join("/");if(it===fe)return;b.schedule?b.schedule(Re):Re();function Re(){it=fe,Ve=oe;for(let $=0;$<15;$++){let xe=ue[$],pe=ut[$],ne=$/3|0,Oe=N?d+W*([1.69,2.79,-.82,-3.11,-1.76][ne]-.217*($%3))*(1-N[ne]):d;p(F,Oe,$,xe,pe),S&&B&&(p(B,i,$,f,wt),xe.slerp(f,S),pe.lerp(wt,S))}Q&&Q(ue,ut,U),Vn(Z)}}function On(F,d,B,i,S){an(F,d,null,0,0,Q=>{B(Q),S?.weight&&dn(S)},null,i)}function Wn(F,d){let B=F.clone().normalize(),i=B.clone().cross(d).normalize(),S=i.clone().cross(B);return tt.quaternion.setFromRotationMatrix(new Pe.Matrix4().makeBasis(B,S,i)),Xt}let on=F=>F.clone().multiply(Ye.scale).applyQuaternion(tt.quaternion);function En(F,d){return tt.position.copy(F).sub(on(d)),Xt}function Nn(F){return tt.position.clone().add(on(F))}function un(F){return Xe.set(De[3*F],De[3*F+1],De[3*F+2]).clone()}function Hn(F,d){let B=0,i=-1e6;for(let S of xt[F]){let Q=3*S,oe=De[Q]*d.x+De[Q+1]*d.y+De[Q+2]*d.z;oe>i&&(i=oe,B=S)}return un(B)}let Xt={root:tt,mesh:Tt,pose:an,supportPose:On,grab:Bn,point:Nn,snap:En,relative:on,basisAt:Wn,pad:Hn,vertices:xt,surface:un,mirror:Ye,q:ye,p:be,s:ut,tips:It,wet:Qt,rotations:ue,xyz:De,mask:ge,bone:h,bank:et,stations:Ke,origin:ce,scale:ze,left:_,bind:U,refresh:Ct};return Xt}return g}function ya(t,r,l,m,o){let P=pn(r,{roughness:.53,bumpMap:t,bumpScale:.018,side:Pe.DoubleSide});return P.userData.atlas=m,P.userData.clay=l,P.userData.board=new Pe.Vector4(0,0,0,1e4),P.name="真皮 · 掌纹与指间关节",P.onBeforeCompile=w=>{w.uniforms.cori={value:o},w.uniforms.dermis={value:m},w.uniforms.effort={value:P.userData.effort},w.uniforms.supportPlane={value:P.userData.board},P.userData.wear&&(w.uniforms.castPad={value:P.userData.wear},w.uniforms.castNail={value:P.userData.nails}),w.uniforms.slip=l,w.uniforms.hinges={value:P.userData.hinges};let v=`varying vec4 vPad;varying vec3 nailGrid;varying vec4 vTwoSides;varying vec2 registration;varying vec3 flesh;varying vec4 digit;varying vec4 tendon;varying float force,fingerAO,planeGap;
#ifdef THROWN_CLAY
 varying vec2 vMud;
#endif
`;if(w.vertexShader=v+`#ifdef THROWN_CLAY
 attribute vec2 deposit;
#endif
uniform vec4 supportPlane;uniform vec4 effort[5];uniform vec4 hinges[10];attribute vec4 papilla;attribute vec3 plate;attribute vec4 chart;attribute vec2 cuticle;attribute vec3 tissue;attribute vec4 feature;attribute float squeeze;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     #ifdef THROWN_CLAY
       vMud=deposit;
     #endif
     vPad=papilla;nailGrid=plate;vTwoSides=chart;registration=cuticle;
     flesh=tissue;digit=feature;force=squeeze;fingerAO=0.;planeGap=dot(supportPlane,vec4(position,1.));
     tendon=feature.y>.5 ? effort[clamp(int(feature.y-.5),0,4)]:vec4(0.);
     // Inter-finger shadow in deformed wrist space. Avoid darkening the
     // same digit when it curls tightly, even on a mirrored hand.
     if(tissue.x>8.){
      for(int i=0;i<5;i++){
        if(abs(feature.y-float(i+1))<.25)continue;
        vec4 a=hinges[2*i],b=hinges[2*i+1];
        vec3 ab=b.xyz-a.xyz,d=position-a.xyz;
        float t=clamp(dot(d,ab)/max(1.,dot(ab,ab)),0.,1.);
        float gap=length(d-t*ab)-mix(a.w,b.w,t);
        fingerAO+=.198*(1.-smoothstep(-1.7,10.4,gap));
      }
     }
     #ifdef SOFT_DIGITS
      fingerAO*=.77;
     #endif
     fingerAO=min(.382,fingerAO);
    `),w.fragmentShader=v+`uniform float slip;
  #ifdef CAST_PALM
   uniform vec4 castPad;
   uniform vec4 castNail;
  #endif
  uniform sampler2D dermis;uniform sampler2D cori;
  float bell(float x,float w){float a=x/w;return exp(-a*a);}
  float fold(float x,float w){return bell(x,w)+.47*bell(x+1.12,w*.77)+.31*bell(x-1.46,w*.67);}
  `+w.fragmentShader.replace("#include <color_fragment>",`
   vec3 base=flesh;
   vec2 micro=vBumpMapUv;
   float grain=dot(texture2D(bumpMap,micro).rgb,vec3(.34,.49,.17));
   float grain2=texture2D(bumpMap,base.zy*.024+base.xx*.004).g;
   float noise=grain*.73+grain2*.27;
   float id=floor(digit.y+.5);
   float palm=1.-registration.x;
   vec3 patchA=texture2D(dermis,vTwoSides.xy).rgb;
   vec3 patchB=texture2D(dermis,vTwoSides.zw).rgb;
   vec3 skinChart=mix(patchB,patchA,palm);
   float derivative=length(fwidth(base));
   // Lower spatial frequencies set the colour of living tissue. Fine
   // frequencies are used much more sparingly on the nail plate and sides.
   vec3 skinFlat=mix(texture2D(dermis,vTwoSides.zw,2.43).rgb,texture2D(dermis,vTwoSides.xy,2.43).rgb,palm);
   vec3 detailRatio=clamp((skinChart+.065)/(skinFlat+.065),.568,1.491);
   float poreStrength=dot(detailRatio,vec3(.232,.63,.138))-1.;
   float detailFade=1.-smoothstep(.37,1.64,derivative);
   // The webbing and the dorsal skin use one chart. Flexural lines and
   // pads use local projections registered to the phalanx axes. Reject
   // the short interpolation interval between the front and back charts.
   vec2 dgr=fwidth(vPad.xy);
   vec3 ridgeTex=texture2D(cori,vPad.xy,.518).rgb;
   vec3 ridgeLow=texture2D(cori,vPad.xy,2.657).rgb;
   vec3 ridgeInk=clamp((ridgeTex+.057)/(ridgeLow+.057),.648,1.366)-1.;
   float ridgeTone=dot(ridgeInk,vec3(.239,.672,.089));
   float ridgeWeight=vPad.w*smoothstep(.36,.48,abs(vPad.z-.5))*
        (1.-smoothstep(.011,.046,max(dgr.x,dgr.y)))*(1.-smoothstep(.36,.962,derivative));
   float field=registration.y*(.774+.226*abs(1.-2.*palm));
   float knuckle=0.,wrinkle=0.,tip=0.,red=0.,keratin=0.,bed=0.,clayMask=0.;
   float stretch=0.,mantle=0.,indent=0.,pulp=0.;
   float footprintU=.58*fwidth(digit.x);
   float footprintP=clamp(.67*fwidth(nailGrid.x),.048,.198);
   if(digit.y>.52) {
    float u=digit.x;
    float a=id<1.5?40.:(id<2.5?44.:(id<3.5?41.:(id<4.5?33.:43.)));
    float b=a+(id<1.5?24.:(id<2.5?27.:(id<3.5?26.:(id<4.5?20.:31.))));
    float z=u+.49*sin(.65*base.y+.14*base.x)+.2*cos(.85*base.z)+.69*noise;
    float adjust=mix(1.,-2.,palm);
    float w=max(.217,footprintU);
    // High tension thins the creases on the dorsal side and crowds the
    // folds under a bent joint, particularly at the second joint.
    vec3 strain=smoothstep(vec3(.015),vec3(.681,.791,.567),tendon.xyz);
    stretch=min(1.,dot(strain,vec3(bell(u,11.),bell(u-a,8.),bell(u-b,6.))));
    w*=1.+(.19-.25*palm)*stretch;
    float bend=abs(2.*palm-1.);
    wrinkle=(.31*fold(z-a+adjust,w)+.232*fold(z-b+.44*adjust,w)+.135*fold(z-3.*adjust,w*1.12))*(1.-smoothstep(.61,2.8,w))*(.207+.793*bend);
    wrinkle*=mix(1.-.62*stretch,1.+.27*stretch,palm);
    knuckle=.9*bell(u-a,7.)+.75*bell(u-b,5.)+.58*bell(u,10.);
    tip=smoothstep(b-5.,b+12.,u);
    red=smoothstep(.5,1.,digit.y)*(.41*knuckle+.52*tip);
    // Pre-subdivision plate and its surrounding fold. The web and nail
    // share vertices; neither can move relative to the other at a DIP joint.
    float aa=footprintP;
    float corner=nailGrid.x-.241*smoothstep(.71,.97,nailGrid.y)*smoothstep(.54,.93,2.*abs(nailGrid.z-.5));
    corner+=.015*(grain-.31)+.018*sin(9.*nailGrid.z+.92*id)*smoothstep(.64,.91,nailGrid.y);
    #ifdef CAST_PALM
     // Trim the edge across the finger, round the corners for a long
     // plate. The cuticle and the two lateral folds follow that edge.
     float side=abs(nailGrid.z*2.-1.);
     float roundTip=smoothstep(.61,1.,side)*smoothstep(.50,.92,nailGrid.y);
     float endMask=smoothstep(.64,.94,nailGrid.y);
     corner+=.167*(castPad.z-.53)*roundTip
            +.61*(castNail.x-1.)*smoothstep(.5,.99,side)
            -castNail.y*(.93-.54*roundTip)*endMask
            -.046*bell(side-.89,.19)*bell(nailGrid.y-.08,.12);
    #endif
    keratin=smoothstep(.478-aa,.728+aa,corner);
    mantle=bell(corner-.345,.159)*(.53+.47*(1.-nailGrid.y));
    bed=bell(corner-.529,.137+aa*.258);
    indent=bell(corner-.472,.092+aa*.292);
    pulp=tendon.w*tip;
    clayMask=smoothstep(a-18.,b+9.,u+10.*noise+1.8*sin(.61*base.z+base.y*.56));
   } else {
    float lateral=base.y+sin(base.x*.06)*3.;
    float crease=base.x+4.*cos(.097*base.y)+.54*sin(.48*base.z)+1.73*(noise-.36);
    wrinkle=(.38*bell(crease-5.,.46)+.32*bell(crease+1.9,.38))*palm;
    wrinkle+=.27*palm*(.66*bell(length(vec2((base.x-42.)*.91,lateral-39.))-30.,.53)+.58*bell(base.x-69.+base.y*.24+.72*sin(.27*base.y),.63)+.33*bell(base.x-80.-base.y*.024,.58));
    float vein=bell(lateral-7.5-.13*base.x,.99)+.73*bell(lateral+10.5+sin(.051*base.x)*4.,1.13);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.735,.93,1.034),.327*vein*(1.-palm));
   }
   float stressSoft=mix(1.+.18*stretch,1.-.56*stretch,vPad.z);
   float padRead=ridgeWeight*stressSoft;
   #ifdef SOFT_DIGITS
    padRead*=.514;wrinkle*=.62;red*=.563;
    // Keep the colour difference between the skin and nail small at
    // the root. The shallow capillary bed shows through the free edge.
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.042,1.097,1.178),smoothstep(-9.,37.,base.x));
   #endif
   #ifdef CAST_PALM
    // Broad wear follows the heel, thenar and MCP contact strip. Narrow
    // wear follows the radial edge of the working finger and the thumb.
    // All fields stick to the bind surface through the turn of a wrist.
    float handWork=castPad.x;
    float gripArc=85.5-.007*(base.y-5.)*(base.y-5.)+1.4*sin(.17*base.y);
    float callusBase=bell(base.x-gripArc,7.1)*bell(base.y,32.);
    float heelMark=bell(base.x-46.,23.)*bell(base.y+24.,13.);
    float handleMark=bell(base.x-41.,18.)*bell(base.y-27.,14.);
    float graspRoll=mix(callusBase+.59*heelMark,.44*callusBase+handleMark,castPad.w);
    float workDigit=bell(id-1.2,1.)+.87*bell(id-5.,.91);
    float caress=mix(.76+.22*bell(id-3.2,1.1),workDigit,castPad.w);
    float callus=handWork*palm*(1.-keratin)*clamp(.91*graspRoll+.53*caress*tip+.23*knuckle*stretch,0.,1.)
                  *clamp(.78+.57*(noise-.35)+.2*ridgeInk.g,.46,1.);
    float wrinkleAge=castPad.y;
    float webFold=base.x+.35*base.y+.71*sin(.16*base.x+.32*base.y);
    float creaseLine=bell(webFold-95.,.59)*bell(base.y-43.,8.9)*bell(base.z+11.7,10.6);
    float thumbGusset=bell(base.x-73.,19.)*bell(base.y-42.,11.)*bell(base.z+11.9,11.2);
    wrinkle=wrinkle*wrinkleAge+.13*wrinkleAge*creaseLine;
    padRead*=.81+.41*handWork;
    red*=mix(.94,1.22,1.-castPad.z);
   #endif
   wrinkle*=1.-.73*ridgeWeight;
   float detail=mix(.37,1.,1.-smoothstep(.23,1.34,length(fwidth(base))));
   float seed=floor(base.x*2.31)*71.17+floor(base.y*2.31)*92.427+floor(base.z*2.31)*51.12;
   float fleck=fract(sin(seed)*4982.64)-.5;
   float blush=.52*sin(.115*base.y+.12*base.z)+.48*sin(.068*base.x-.197*base.y);
   diffuseColor.rgb*=clamp(.982+.91*(noise-.37)+.089*fleck*detail,.702,1.218);
   vec3 reference=mix(vec3(.529,.305,.207),vec3(.573,.324,.226),palm);
   vec3 localTone=clamp((skinFlat+.051)/(reference+.051),vec3(.435),vec3(1.44));
   // Reduce colour carried by photographed nail plates. The final keratin
   // edge and its cuticle are determined by the anatomical surface instead.
   float match=field*(1.-.62*(1.-palm)*tip);
   #ifdef SOFT_DIGITS
    match*=.687;
    localTone=clamp(localTone,vec3(.756),vec3(1.263));
   #endif
   diffuseColor.rgb*=mix(vec3(1.),localTone,.832*match);
   diffuseColor.rgb*=mix(vec3(1.),detailRatio,match*(.772+.436*detailFade)*(1.-.471*ridgeWeight));
   diffuseColor.rgb*=1.+ridgeInk*padRead*(1.19-.211*vPad.z);
   diffuseColor.rgb*=vec3(1.)+vec3(.024,-.007,-.021)*blush;
   diffuseColor.rgb*=mix(vec3(1.),vec3(1.057,1.008,.969),palm);
   diffuseColor.rgb*=mix(vec3(1.),vec3(1.035,.845,.832),red);
   diffuseColor.rgb*=mix(vec3(1.),vec3(1.057,1.076,1.071),stretch*(1.-palm));
   diffuseColor.rgb*=mix(vec3(1.),vec3(1.046,.947,.927),mantle+pulp*.48);
   diffuseColor.rgb*=1.-.196*wrinkle-vec3(.084,.137,.154)*bed+.032*mantle;
   #ifdef CAST_PALM
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.186,1.149,1.023),callus);
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.029,.96,.932),thumbGusset*(.55+.33*stretch));
    // Slight dry, warm lateral return from rough rope. The mid-palm stays
    // supple. Keep the low-contrast mottling out of the nail itself.
    float flecks=bell(noise-.38,.17)*sin(base.x*1.63+sin(base.y*2.51))*detail;
    diffuseColor.rgb*=1.+.029*flecks*callus;
   #endif
   float across=abs(nailGrid.z*2.-1.);
   // The plate, its very small free edge and the proximal fold share
   // one atlas but move with the nail cage rather than the soft pad.
   float nk=clamp(nailGrid.y,0.,1.);
   float abscissa=(2.*nailGrid.z-1.);
   float slope=sin(37.*id);
   float curvature=across*across*(.71+.29*across);
   float plateAxial=mix(299.-31.*curvature,42.+67.*curvature,nk);
   float plateSpan=(106.-5.*curvature-11.*(1.-smoothstep(.0,.27,nk)))*(1.-.073*smoothstep(.71,.975,nk));
   float plateAngle=plateAxial+5.2*abscissa*slope+2.67*sin(8.4*abscissa+id*2.+2.1*nk);
   vec2 ivoryUv=vec2(270.+abscissa*plateSpan,plateAngle)/vec2(1024.,1536.);
   vec3 ivoryTone=texture2D(cori,ivoryUv).rgb;
   vec3 ivoryLow=texture2D(cori,ivoryUv,2.35).rgb;
   vec3 nailInk=clamp((ivoryTone+.04)/(ivoryLow+.04),.711,1.276)-1.;
   float nailThread=dot(nailInk,vec3(.264,.588,.148));
   float tipLine=nk+(.054+.016*sin(id))*curvature+.009*sin(18.*nailGrid.z+.61*id)+.02*cos(id*11.)+.21*nailThread;
   float lunula=1.-smoothstep(.043,.193,nailGrid.y+.116*across*across-.054*step(4.5,id));
   #ifdef CAST_PALM
    tipLine+=castNail.y*(.13-.29*curvature)+.025*abscissa*sin(id*2.6+castPad.w);
    lunula*=mix(1.,.47,castPad.z);
   #endif
   float crescent=smoothstep(.886,.966,tipLine)*keratin;
   #ifdef SOFT_DIGITS
    crescent*=.78-.43*step(3.5,id);
   #endif
   float arch=bell(tipLine-.847,.087);
   float nailFlush=(1.-lunula)*bell(nailGrid.y-.433,.345)*(1.+.11*across);
   float padPulse=bell(nailGrid.y-.754,.211)*pulp;
   float peri=smoothstep(.47,.86,across)*(.068+.077*lunula);
   float nailBand=1.-smoothstep(.012,.061,fwidth(nailGrid.z));
   float fibre=(.009*sin(95.*nailGrid.z+3.*nailGrid.y)+.008*cos(131.*nailGrid.z+3.1*nailGrid.y))*nailBand;
   vec3 nail=mix(diffuseColor.rgb*vec3(1.09,.89,1.092),vec3(.756,.388,.331),.379);
   nail*=vec3(1.)+vec3(.014,-.087,-.067)*nailFlush-vec3(.047,.121,.146)*arch;
   nail=mix(nail,vec3(.837,.642,.486),.251*padPulse);
   nail*=1.+fibre-.122*peri+.035*nailGrid.y;
   nail=mix(nail,vec3(.842,.597,.505),.34*lunula);
   nail*=1.+nailInk*(.871+.287*detailFade);
   nail*=mix(vec3(1.),clamp((ivoryLow+.137)/vec3(.772,.474,.396),vec3(.677),vec3(1.345)),.45*(1.-smoothstep(.19,1.32,derivative)));
   nail=mix(nail,vec3(.843,.682,.551),.353*crescent);
   nail=mix(nail,nail*vec3(1.041,.934,.874),bell(nk-.802,.107)*.743);
   vec2 foldUv=vec2(271.+103.*abscissa,305.-31.*curvature+38.*(.41-nailGrid.x))/vec2(1024.,1536.);
   vec3 hingeRGB=texture2D(cori,foldUv).rgb;
   float underFold=clamp((hingeRGB.g+.063)/(texture2D(cori,foldUv,2.).g+.063)-1.,-.25,.26)*(1.-smoothstep(.06,.201,nk))*smoothstep(.146,.318,nailGrid.x)*detailFade;
   diffuseColor.rgb*=1.+.94*underFold;
   #ifdef SOFT_DIGITS
    float crown=bell(nk-.55,.45)*(1.-.83*curvature);
    nail=mix(nail,vec3(.798,.405,.356),.347*(1.-.68*lunula));
    nail*=1.+.044*crown-.064*curvature;
    nail=mix(nail,diffuseColor.rgb*vec3(1.04,.933,.976),.273*(1.-smoothstep(.025,.387,nk)));
    nail=mix(nail,vec3(.904,.727,.619),.527*crescent);
   #endif
   #ifdef CAST_PALM
    // A thin, translucent plate still picks up the underlying complexion.
    // Stronger pigmentation is local to the plate, never a full-hand tint.
    float wear=castPad.z;
    float bedLight=bell(nk-.44,.34)*(1.-.78*curvature);
    float foldLight=1.-smoothstep(.023,.33,nk);
    vec3 underlying=diffuseColor.rgb*vec3(1.17,1.049,1.066);
    nail=mix(nail,underlying,.105+.38*wear+.115*foldLight);
    nail*=mix(vec3(1.,.998,1.008),vec3(1.014,1.112,.935),wear);
    nail*=1.-.075*curvature+(.029-.015*wear)*bedLight;
    nail+=vec3(.021,.012,.006)*crescent*(1.-.36*wear);
    nail=mix(nail,mix(underlying,vec3(.892,.701,.55),.49),.32*padPulse);
    nail*=1.+(.41+.92*wear)*fibre;
   #endif
   diffuseColor.rgb=mix(diffuseColor.rgb,nail,keratin);
   float slipMask=0.;
   #ifdef THROWN_CLAY
   float grit=texture2D(bumpMap,micro*1.71+vec2(.578,.931)).b;
   float banding=clamp((grain2-grain)*4.2+1.12*(grit-.36)+.23*sin(.71*base.y+.21*base.x+24.*noise),-1.,1.);
   // Thin, uneven wash on the fingertips. The opaque stripe and bead
   // form only where the real surface solver transferred wet clay.
   vec2 film=clamp(vMud,0.,1.);
   float humidity=clamp(film.y+.31*force,0.,1.);
   float streak=sin(base.x*1.371+base.z*.625+1.37*sin(base.y*.414)+7.1*noise);
   float stain=clayMask*(.132+.098*banding+.064*bed);
   float cover=max(film.x,force*1.46);
   float silt=cover+(.109*banding+.041*streak+.081*wrinkle)*smoothstep(.014,.13,cover);
   float coatingEdge=bell(silt-.271,.091)*smoothstep(.011,.112,cover);
   slipMask=slip*clamp(stain+.23*humidity+.833*smoothstep(.041,.579,silt)+.121*coatingEdge,0.,1.);
   float sand=clamp(.907+.33*(noise-.31)+.102*banding+.031*streak+.059*coatingEdge,.68,1.29);
   vec3 coating=mix(vec3(.418,.286,.197),vec3(.316,.183,.112),.761*humidity)*sand;
   diffuseColor.rgb=mix(diffuseColor.rgb,coating,slipMask);
   #endif
   // Blanch the pad under load with a warm shoulder around the footprint.
   // Keep a small contact shadow where the light cannot get between objects.
   float pressure=clamp(force,0.,1.);
   float compressed=smoothstep(.42,.93,pressure);
   float cushion=bell(pressure-.376,.171)*(1.-keratin)*(1.-slipMask);
   diffuseColor.rgb*=mix(vec3(1.),vec3(1.063,.872,.822),cushion);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.865,.654,.504),compressed*.263*(1.-slipMask));
   diffuseColor.rgb*=1.-vec3(.27,.31,.362)*pressure*pressure;
   diffuseColor.rgb*=1.-fingerAO*vec3(.86,1.08,1.16);
   #include <color_fragment>
  `).replace("#include <roughnessmap_fragment>",`
   #include <roughnessmap_fragment>
   roughnessFactor=mix(roughnessFactor+.131*(noise-.37)+.064*wrinkle+.033*fleck*detail+.036*palm-.37*poreStrength*field-.056*stretch+.045*mantle-.148*padRead*ridgeTone,.289+.062*across+.095*crescent+.026*lunula-.181*nailThread,keratin);
   #ifdef CAST_PALM
    roughnessFactor+=castNail.w*keratin+.083*callus+(.034*handWork-.027*bedLight)*(.8-.62*pressure);
   #endif
   #ifdef THROWN_CLAY
    float liquidRough=clamp(.359-.171*humidity+.026*banding+.081*(grain-.37)-.039*coatingEdge,.138,.428);
    roughnessFactor=mix(roughnessFactor,liquidRough,max(slipMask,.785*humidity));
   #endif
  `).replace("#include <normal_fragment_maps>",`
   vec3 naturalPlate=normal;
   #include <normal_fragment_maps>
   normal=normalize(mix(normal,naturalPlate,.946*keratin));
   // Surface gradients of the registered wrinkles. Screen-space derivatives
   // are converted to the tangent plane using the local footprint in mm.
   vec3 dpdx=dFdx(-vViewPosition),dpdy=dFdy(-vViewPosition);
   vec3 d1=cross(dpdy,normal),d2=cross(normal,dpdx);
   float det=dot(dpdx,d1);
   float ph=(poreStrength*(.101-.029*stretch)-wrinkle*.043)*(1.-keratin);
   ph+=.033*mantle-.021*indent+(.047+fibre*.084-.021*across*across+.048*nailThread)*keratin;
   ph+=.048*underFold+ridgeTone*padRead*(.048-.014*stretch)*(1.-.61*pressure)*(1.-.87*keratin);
   #ifdef CAST_PALM
    ph+=.055*callus+.019*flecks*callus+.019*bedLight*keratin;
   #endif
   #ifdef THROWN_CLAY
   ph=ph*(1.-.94*slipMask)+.118*slipMask+.077*coatingEdge+.019*humidity*streak;
   #endif
   vec3 changes=dFdx(ph)*d1+dFdy(ph)*d2;
   float footprint=length(dFdx(flesh))+length(dFdy(flesh));
   float elastic=clamp((length(dpdx)+length(dpdy))/max(.011,footprint),.0005,1.);
   vec3 relief=sign(det)*changes*elastic/max(abs(det),1.e-12);
   float slopeLimit=mix(.238,.074,keratin);
   // Suppress single-pixel sparkle in backlight. Relief is defined on
   // an elastic pad and cannot have an arbitrarily steep local gradient.
   relief*=slopeLimit*inversesqrt(slopeLimit*slopeLimit+dot(relief,relief));
   #ifdef SOFT_DIGITS
    relief*=mix(.681,.895,keratin);
   #endif
   normal=normalize(normal-relief*detailFade*field*(1.-slipMask*.718));
  `).replace("#include <opaque_fragment>",`
   float rim=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
   #if NUM_DIR_LIGHTS > 0
    float softBox=pow(max(0.,dot(normal,normalize(normalize(vViewPosition)+directionalLights[0].direction))),88.);
    #ifdef CAST_PALM
     softBox*=1.-.61*castPad.z;
    #endif
    outgoingLight+=directionalLights[0].color*.055*softBox*keratin*(1.-.83*slipMask)*clamp(length(reflectedLight.directDiffuse)*3.,0.,1.);
   #endif
   // The transmission lobe narrows where the finger is compressed.
   float thin=clamp(.137+tip*.58+knuckle*.13+.091*stretch,0.,1.);
   #if NUM_DIR_LIGHTS > 0
    float through=dot(-normalize(vViewPosition),directionalLights[0].direction);
    float wrap=dot(-naturalPlate,directionalLights[0].direction);
    float tint=(.085+.207*smoothstep(-.45,1.,through))*smoothstep(-.157,.861,wrap);
    outgoingLight+=directionalLights[0].color*vec3(.135,.029,.0145)*tint*thin*(.23+.77*rim)*(1.-slipMask)*(.84-.73*pressure)*(1.-fingerAO);
   #endif
   outgoingLight+=vec3(.057,.012,.007)*(rim+.12*red)*(.23+length(totalDiffuse))*(1.-.72*slipMask);
   #ifdef SOFT_DIGITS
    // Very low directional return from the lit side to the fine edges.
    float glancing=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),1.36);
    outgoingLight+=vec3(.045,.018,.012)*(.32+glancing)*thin*clamp(1.-length(outgoingLight)*.87,0.,1.);
   #endif
   float nearWood=exp(-.183*max(.0,planeGap));
   outgoingLight*=1.-vec3(.472,.569,.618)*nearWood;
   #include <opaque_fragment>
  `),P.defines?.PAPER_SPILL){let A=Pe.ShaderChunk.lights_fragment_begin,u="getPointLightInfo( pointLight, geometryPosition, directLight );";w.fragmentShader=w.fragmentShader.replace("#include <lights_fragment_begin>",A.replace(u,u+`
        directLight.color*=1./(1.+.174*max(.0,directLight.color.r-1.17));
        directLight.color*=vec3(1.,1.032,1.078);
        // Soft light reaches the shadow side of a thin fingertip through
        // the skin. The candle is below the bar, inside the shade.
        {
          float tangent=dot(naturalPlate,directLight.direction);
          float grazing=pow(max(0.,1.-abs(tangent+.04)),2.);
          float band=mix(.36,1.,grazing);
          float thinFold=(.16+.84*tip)*(1.-.8*pressure)*(1.-fingerAO);
          vec3 lamp=sqrt(max(vec3(.0),directLight.color));
          reflectedLight.directDiffuse+=0.620*diffuseColor.rgb*lamp*vec3(.148,.102,.079)*thinFold*band;
        }
      `))}},P}async function Na(){let t=new Image;return t.src=ln("surface.webp"),await t.decode(),Object.fromEntries(["stone","linen","elm","paper","slip","feather","brocade","cord","skin"].map((l,m)=>[l,hn(512,(o,P)=>{let w=t.width/3,v=t.height/3;o.drawImage(t,w*(m%3)+4,v*Math.floor(m/3)+5,w-9,v-10,0,0,P,P)})]))}function va(t,r,l=830){let m=t.currentTime,o=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,P=f=>Math.max(0,Math.min(1,f)),w=(f,n=1)=>{let p=t.createGain();return p.gain.value=n,p.connect(f),p},v=w(t.destination,0),A=t.createDynamicsCompressor();A.threshold.value=-12,A.ratio.value=3.7,A.knee.value=14,A.attack.value=.003,A.release.value=.193,A.connect(v);let u=w(A,1.26);function M(f,n){if(!n||!t.createStereoPanner)return f;let p=t.createStereoPanner();return p.pan.value=n,p.connect(f),p}for(let[f,n,p]of[[.028,.087,-.6],[.063,.053,.7]]){let z=t.createDelay(.1);z.delayTime.value=f;let g=t.createBiquadFilter();g.frequency.value=3120,u.connect(z).connect(g).connect(w(M(A,p),n))}let T=t.createBuffer(1,3*t.sampleRate,t.sampleRate),x=T.getChannelData(0);for(let f=0;f<x.length;f++)x[f]=o()*2-1;let a=(f,n,p="bandpass")=>{let z=t.createBiquadFilter();return z.type=p,z.Q.value=n,z.frequency.value=f,z},c,y=0,h=-2,q=[w(A,0),w(A,0)];function G(f,n){if(y=P(n),Math.abs(y-h)<.002)return;h=y;let p=y*Math.PI/2,z=r==="bridge"?1.07:r==="sparrow"?.658:r==="pottery"?.535:.823;q[0].gain.setTargetAtTime(z*.154*Math.cos(p),f,.135),q[1].gain.setTargetAtTime(z*.082*Math.sin(p),f,.135)}function V(){return c||(c=Promise.all(["day-ambience","night-music"].map(async(f,n)=>{let p=await fetch("../../assets/audio/"+f+".mp3");if(!p.ok)throw Error("Missing river track");let z=await t.decodeAudioData(await p.arrayBuffer()),g=Math.min(Math.round(t.sampleRate*.88),z.length>>2),s=z.length-g;for(let he=0;he<z.numberOfChannels;he++){let C=z.getChannelData(he);for(let K=0;K<g;K++){let we=(K+.5)/g*Math.PI*.5;C[K]=C[K]*Math.sin(we)+C[s+K]*Math.cos(we)}}let b=t.createBufferSource(),_=t.createBiquadFilter();_.type="lowpass",_.frequency.value=n?5650:4430,_.Q.value=.45,b.buffer=z,b.loop=!0,b.loopEnd=s/t.sampleRate,b.connect(_).connect(q[n]);let ze={tea:6.2,steam:9.6,lantern:12.4,sparrow:1.34,pottery:4.1,bridge:11.18}[r]||0;return b.start(t.currentTime,(ze+n*2.72)%b.loopEnd),!0})).then(()=>!0,()=>!1),c)}function L(f,n,p,z=.046){let g=t.createBufferSource();g.buffer=T,g.loop=!0;let s=a(f,n),b=w(M(u,p),0);g.connect(s).connect(b),g.start(m,o()*2);let _=-1,ze=-1,he=f===771||f===252?.277:f===251?.525:f===3960?.341:.264;return(C,K,we=f)=>{K*=he,Math.abs(K-ze)>28e-5&&(b.gain.setTargetAtTime(K,C,z),ze=K),Math.abs(we-_)>3&&(s.frequency.setTargetAtTime(we,C,z),_=we)}}let X=L(252,.81,-.52,.159),ee=L(771,.56,.47,.126),le=L(1560,.73,.19),Me=L(3960,1.21,-.17,.021),ie=L(251,2.34,0,.073);function de(f,n,p,z,g){let s=w(f,0);return s.gain.setValueAtTime(1e-6,n),s.gain.linearRampToValueAtTime(Math.max(z,1e-6),n+Math.min(g,.25*p)),s.gain.exponentialRampToValueAtTime(3e-6,n+p),s}function j(f,n,p,z,g=.68,s=0,b=.011){let _=t.createBufferSource();_.buffer=T;let ze=a(n,g),he=de(M(u,s),f,p,z,b);_.connect(ze).connect(he),_.start(f,o()*.86,p+.008)}function O(f,n,p,z,g,s=0,b=.004){let _=t.createOscillator(),ze=de(M(u,s),f,z,g,b);_.frequency.setValueAtTime(n,f),_.frequency.exponentialRampToValueAtTime(p,f+z),_.connect(ze),_.start(f),_.stop(f+z+.01)}function te(f,n=1,p=.85,z=0){j(f,963*n,.079,.147*p,.94,z,.002);for(let[g,s,b]of[[231,.275,.061],[439,.194,.036],[727,.135,.026],[1580,.11,.009]])O(f,g*n,g*n*.94,s,b*p,z,.002)}function Te(f,n,p,z=0){let g=(.918+.16*o())*n;j(f,g,.044,p*.98,1.6,z,.002),O(f+.002,g,g*(1.35+.28*o()),.055+.055*o(),p*.382,z,.004)}function D(f,n){v.gain.cancelScheduledValues(f),v.gain.setTargetAtTime(n?.84:0,f,n?.041:.018)}let U={};function _e(f,n=1,p=t.currentTime){if(p-(U[f]??-10)<({grain:.043,flap:.066,clay:.123,tap:.035,brush:.13}[f]??.058))return;U[f]=p;let z=o()*.87-.435;switch(f){case"clay":j(p,438,.39,.221,.92,z,.023),O(p,108,71,.231,.026),j(p+.068,1844,.174,.047,1.42,z);break;case"grain":if(n>1.35){j(p,2500,.062,.093,1,z,.002),O(p,1514,962,.043,.017,z,.001);break}for(let g=0;g<7;g++){let s=p+Math.pow(g/7,1.37)*.124,b=1150+1730*o();j(s,b,.017+o()*.026,.053+o()*.024,.64,z,8e-4),O(s,b*.61,b*.46,.034,.005,z,.002)}break;case"bird":O(p,2670*n,4120*n,.143,.022,z,.032),O(p+.083,3864*n,1920*n,.109,.018,z,.018),O(p+.173,2710*n,3640*n,.07,.009,z,.014);break;case"flap":for(let g=0;g<4;g++)j(p+g*.082,420+122*g,.152,.108-.013*g,.59,z,.028),j(p+g*.082+.012,1540,.099,.031-.003*g,.82,z,.022);break;case"fire":j(p,1843,.661,.137,.56,z,.047),O(p,187,83,.259,.039);for(let g=0;g<8;g++)j(p+.08+o()*.773,2310+o()*1326,.028,.056,1,.02,.003);break;case"step":te(p,.619*n,.415,z),j(p+.024,510,.269,.132,.56,z,.031);break;case"bell":{let g=r==="pottery"?.029:.016;for(let[s,b,_]of[[687,1.93,1],[1419,1.12,.58],[2145,.8,.391],[3514,.46,.195]])O(p,s*n,s*n*.9986,b,g*_,z);break}case"wave":j(p,522,.886,.215,.62,z,.157),j(p+.068,1891,.717,.086,.684,z,.138);for(let g=0;g<7;g++)Te(p+o()*.59,680+o()*1320,.019,z);break;case"mast":te(p,.63,.81,-.12);for(let g=0;g<9;g++){let s=p+.131+g*.103,b=.47+.53*Math.sin(g*.36);j(s,350,.32,.226*b,2.2,z,.035),O(s,154+Math.sin(g*.56)*57,113+o()*53,.239,.026*b,z,.027)}te(p+1.29,.86,.65,.19);break;case"brush":j(p,2260,.67,.111,1.1,-.21,.121),j(p+.452,3410,.704,.071,1.24,.12,.074),j(p+.918,2016,.41,.098,.693,.31,.048);break;case"stamp":te(p,.81,1.21,.23),j(p+.003,355,.159,.26,.51,.23),O(p,126,75,.354,.088,.23);break;case"rope":j(p,566,.494,.275,.853,z,.051),j(p+.04,1421,.276,.088,1.61,z),O(p+.062,143,74,.487,.039,z,.024);break;default:te(p,n,.69,z)}}let He=null,E=-1,ve=-1,Qe=-1;function J(f,n=t.currentTime,p=0){let z=Math.max(.009,Math.min(.11,n-E)),g=typeof f=="number"?{a:P(Math.abs(f))}:f,s=He||g,b=C=>P(Math.abs(g[C]-s[C])/z),_=(C,K)=>s[C]<K&&g[C]>=K,ze=(C,K)=>g[C]<K&&s[C]>=K;G(n,p);let he=(r==="bridge"?1.43:1)*(.97-.23*p);if(X(n,he*(.052+.013*Math.sin(2.19*n)+.008*Math.sin(3.11*n)),241+45*Math.sin(1.83*n)),ee(n,he*(.021+.005*Math.sin(2.61*n)),729+118*Math.sin(n*.97)),r==="tea"){let C=g.flow,K=g.whip,we=.012+.027*g.fill,ke=b("grind"),qe=b("dust");le(n,.17*C+.054*K*(1+.51*Math.sin(n*42))+.071*qe,865+1238*g.fill+104*Math.sin(28*n)),ie(n,.226*ke+.104*b("slide"),343+75*Math.sin(12*n)),Me(n,.083*K*(.5+.5*Math.cos(n*42))+.083*qe+.016*C+we*.21,3103+875*Math.sin(33*n)),C>.059&&n>=ve&&(Te(n,440+840*g.fill+437*o(),(.03+.055*o())*Math.sqrt(C),.1),ve=n+.011+.025*o()),K>.35&&n>=Qe&&(j(n,1935,.092,.027,1.88,.09,.017),Qe=n+.083+o()*.021),(_("lift",.09)||ze("lift",.042))&&te(n,.684,.57,-.25),(_("raise",.035)||ze("raise",.027)||_("slide",.961))&&(te(n,1.23,.48,.12),O(n,1483,1482,.707,.02,.1),O(n,2740,2734,.31,.008,.07)),g.ink>s.ink&&j(n,1894,.238,.068,.841,.144,.033)}else if(r==="steam"){let C=P((g.open-s.open)/z),K=P(b("split")*1.94);if(le(n,.018+.049*g.open+.179*C,1270+692*g.open),Me(n,.018+.057*C+.047*K,3807-800*g.open),ie(n,.016+.159*b("open")+.167*K,406+157*g.open),(_("open",.052)||_("open",.97)||ze("open",.018))&&te(n,.93,.86,-g.open*.47),(_("pick",.108)||_("pick",.967))&&te(n,1.28,.484,.23),g.dew>s.dew&&n>=ve&&(Te(n,950,.054,o()*.44-.22),ve=n+.175),_("split",.413)||_("split",.596))for(let we=0;we<13;we++)j(n+.246*o(),642+1544*o(),.086,.061+o()*.082,.825,o()*.68-.34,.003)}else{let C=g.a;r==="pottery"?(le(n,.144*C,434+752*C),ie(n,.313*C,155+191*C+7*Math.sin(14*n)),Me(n,.018*C*(1+.71*Math.sin(38*n)),1408+482*C),C>.256&&n>ve&&(Te(n,410,.041),ve=n+.123+o()*.26)):r==="bridge"?(le(n,.014+.124*C,1180+480*C),ie(n,.017+.132*C,314+46*Math.sin(7*n)),Me(n,.023*C,2367-365*Math.sin(12*n)),n>ve&&(Te(n,440+196*o(),.021+.03*C,o()*.92-.46),ve=n+.064+.246*o())):r==="lantern"?(le(n,.006+C*.107,1057+471*C),Me(n,.007+C*.047,3114+331*Math.sin(9*n)),C>.03&&n>Qe&&(j(n,2471,.074,.022,1.67),Qe=n+.19+.76*o())):le(n,.004+.046*C,1288)}He=g,E=n}return{silence:D,fx:_e,level:J,room:V}}function Ya(t){let r,l,m=!1;function o(){return m&&!document.hidden}return{toggle(){return r||(r=new AudioContext,l=va(r,t),l.room(),document.addEventListener("visibilitychange",()=>l.silence(r.currentTime,o()))),m=!m,m&&r.resume(),l.silence(r.currentTime,o()),m},fx(P,w){o()&&l.fx(P,w)},level(P,w){o()&&l.level(P,r.currentTime,w)}}}export{Gn as a,Ea as b,Na as c,Ya as d};

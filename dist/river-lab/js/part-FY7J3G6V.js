import{a as c}from"./part-P2W6WUXH.js";var m=[[66.7,31.36,7.38,6.27],[65.3,30.45,6.84,6.29],[65.2,30.43,7.56,5.94],[66.8,31.53,6.98,6.42],[62.8,30.41,6.55,6.19],[62.68,30.3,11.46,5.78]];function x(i,o){let[e,t,a,p]=m[o],n=c([e,-t,a],[e,t,a]);return i.irisSize.value=p,(f,d,v)=>{let r=n(f,d,v),s=r.right.iris,l=r.left.iris;return i.irisPair.value.set(s[0],s[1],l[0],l[1]),r}}var h=[[824,495.9,73.4,22.4,11.2,13.1,.156,.381],[1033,265.4,35.9,8.22,8.73,-2.96,.139,.428],[416.7,887.9,35.6,6.08,3.35,-2.78,.146,.41],[1035.4,890.4,36.1,6.92,7.13,-3.03,.139,.408],[755.4,578.7,68.4,16.5,14.4,-7.63,.154,.41],[793.7,590.6,52.6,8.93,2.96,-6.73,.131,.508]];function y(i,o){let e=(...a)=>({value:new i.Vector4(...a)}),t=h[o];return{chartEye:e(...t.slice(0,4)),archEye:e(...t.slice(4)),lids:e(),irisAction:e(),emotion:e(),irisPair:e(),irisSize:{value:6.2}}}var u=`
 uniform vec4 chartEye,archEye,lids,irisAction,emotion,irisPair;
 uniform float irisSize;
`,g=u+`
vec3 readChart(sampler2D pigment,vec2 st,vec2 du,vec2 dv){
  #ifdef RIVER_ACTOR
    return pow(max(textureGrad(pigment,st,du,dv).rgb,vec3(.0)),vec3(2.2));
  #else
    return textureGrad(pigment,vec2(st.x,1.-st.y),du*vec2(1.,-1.),dv*vec2(1.,-1.)).rgb;
  #endif
}
vec3 paintEyes(sampler2D pigment,vec2 uvProfile,vec3 skin,vec2 eyePlane,vec2 facing){
 float side=-sign(eyePlane.x);
 vec2 p=uvProfile*1254.-chartEye.xy;
 float w=chartEye.z,h=chartEye.w;
 vec2 du=dFdx(uvProfile),dv=dFdy(uvProfile);
 float pixel=max(.44,1254.*max(length(du),length(dv)));
 float u=p.x/w;
 if(abs(u)>1.25||abs(p.y)>w*1.16)return skin;
 float detail=1.-smoothstep(.11,.44,pixel/w);
 if(detail<.001)return skin;
 float q=u*u;
 float arc=pow(max(0.,1.-q),.712);
 float curve=u*archEye.x+q*archEye.y;
 float shut=side>0.?lids.x:lids.y;
 float angular=irisAction.x*side,vertical=irisAction.y;
 float lift=irisAction.z;
 float pinch=irisAction.w;
 float rise=clamp(.68*lift+.324*vertical-.391*pinch+.052*side*emotion.w,-.49,.747);
 float upper=curve-(h+w*(.142*rise+.007))*arc;
 float lower=curve+(h+w*(.013*lift-.049*pinch-.047*vertical))*arc;
 float edge=curve+.286*arc*h;
 upper=mix(upper,edge,shut);lower=mix(lower,edge,shut);
 float distanceTop=p.y-upper,distanceBottom=lower-p.y;
 float aa=min(.28*w,.683*pixel);
 float border=1.-smoothstep(.817,1.113,abs(u));
 // Carry the original skin under the moving edge. Eye closure never
 // squashes the iris or the catchlight onto the closed upper lid.
 float top=curve-h*arc,bottom=curve+h*arc;
 float topFollow=exp(-max(0.,-distanceTop)*3.411/w);
 float baseFollow=exp(-max(0.,-distanceBottom)*3.766/w);
 float upperSample=(top-upper-.026*w*arc)*topFollow;
 float lowerSample=(bottom-lower+.018*w*arc)*baseFollow;
 float roll=smoothstep(edge-aa,edge+aa,p.y);
 float offset=mix(upperSample,lowerSample,roll);
 vec3 cover=readChart(pigment,uvProfile+vec2(0.,offset/1254.),du,dv);
 float veil=1.-smoothstep(.65,1.07,abs(p.y)/w);
 float meridian=clamp((p.y-upper)/max(aa,lower-upper),0.,1.);
 // Recessed, elliptic iris behind the lashes and a separate wet line.
 vec2 iris=side>0.?irisPair.xy:irisPair.zw;
 vec2 d=(eyePlane-iris)*vec2(side,-1.)*(archEye.w/irisSize);
 float r=length(d)/archEye.w;
 float filterSize=pixel/(w*archEye.w);
 float rim=1.-smoothstep(.925-.72*filterSize,1.017+.72*filterSize,r);
 float pupil=1.-smoothstep(.366-.61*filterSize,.448+.61*filterSize,r);
 float a=atan(d.y,d.x+.00001);
 float fibers=.62+.087*cos(31.*a+.54*sin(27.*a+9.*r))+.071*cos(17.*a-.43*cos(16.*a+2.*r));
 float asym=smoothstep(-.06,.165,d.y);
 float radial=(1.-smoothstep(.72,1.,r))*(1.-pupil);
 vec3 brown=vec3(.0106,.0064,.0053)+vec3(.082,.037,.013)*radial*fibers*(.43+.87*asym);
 brown=mix(brown,vec3(.0047,.0036,.0032),pupil);
 vec3 white=mix(vec3(.229,.206,.185),vec3(.146,.061,.037),smoothstep(.591,.99,abs(u)));
 float light=(.267+.672*smoothstep(.04,.77,meridian))*(.44+.56*arc);
 #ifdef RIVER_ACTOR
   white*=vec3(.639,.553,.52);
 #else
   white*=vec3(.886,.842,.845);
 #endif
 vec3 eye=mix(white,brown,rim)*light;
 vec2 spark=d-vec2((-.077+.05*facing.x)*side+.031*angular,-.071-.046*facing.y);
 float width=.001546+.478*pow(pixel/w,2.);
 float point=exp(-dot(spark,spark)/width)*.001546/width;
 eye+=vec3(.633,.653,.617)*point*rim*smoothstep(.05,.38,meridian);
 eye+=vec3(.026,.021,.017)*rim*exp(-dot(spark,spark)*57.);
 float open=smoothstep(-aa,aa,min(distanceTop,distanceBottom))*(1.-smoothstep(.867,1.,shut));
 vec3 seen=mix(cover,eye,open);
 float lash=exp(-pow(abs(distanceTop+.012*w)/(.026*w+.49*aa),2.));
 float wet=exp(-pow(abs(distanceBottom+.011*w)/(.012*w+.56*aa),2.));
 seen=mix(seen,vec3(.019,.009,.005),.794*lash*arc);
 seen+=vec3(.048,.038,.028)*wet*arc*(1.-shut);
 #ifdef RIVER_ACTOR
   seen=pow(max(seen,vec3(0.)),vec3(.454545));
 #endif
 return mix(skin,seen,border*detail*veil);
}
`;export{x as a,y as b,u as c,g as d};

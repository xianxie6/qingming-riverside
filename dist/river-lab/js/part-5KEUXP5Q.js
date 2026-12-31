import*as e from"../../vendor/three.module.js";function T(t){let r=t.getContext(),c=l=>(a,n,...x)=>{let h=t.getRenderTarget();try{t.setRenderTarget(l);for(let y of x)t.compile(y,n,a)}finally{t.setRenderTarget(h)}},i=(l,a)=>t.render(l,a);if(i.prepare=c(null),!t.extensions.has("EXT_color_buffer_float"))return i;let f=r.getInternalformatParameter(r.RENDERBUFFER,r.RGBA16F,r.SAMPLES);if(!f?.length)return i;let s=new e.WebGLRenderTarget(1,1,{samples:Math.min(4,f[0]),type:e.HalfFloatType,depthTexture:new e.DepthTexture(1,1,e.UnsignedIntType)}),d=new e.Scene,m=new e.OrthographicCamera(-1,1,1,-1,0,1),o=new e.Vector2,p=new e.Vector2,u=new e.Vector3,v=new e.ShaderMaterial({uniforms:{frame:{value:s.texture},depthMap:{value:s.depthTexture},texel:{value:p},lens:{value:u},focus:{value:.75}},depthWrite:!1,depthTest:!1,vertexShader:`
    varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
  `,fragmentShader:`
   varying vec2 st;
   uniform sampler2D frame,depthMap;
   uniform vec2 texel;
   uniform vec3 lens;uniform float focus;
   float distanceAt(vec2 uv){
    float d=texture2D(depthMap,uv).x;
    return lens.x*lens.y/(lens.y-d*(lens.y-lens.x));
   }
   float grad(float a,float b,float c){return abs(a-b)<abs(c-b)?b-a:c-b;}
   float occlusion(float z,float seed){
    vec2 x=vec2(texel.x,0.),y=vec2(0.,texel.y);
    float pixel=z*lens.z;
    vec2 dz=vec2(grad(distanceAt(st-x),z,distanceAt(st+x)),
                 grad(distanceAt(st-y),z,distanceAt(st+y)))/pixel;
    vec3 n=normalize(vec3(clamp(dz,vec2(-4.),vec2(4.)),1.));
    float a=seed*6.283185,sum=0.;
    vec2 dir=vec2(cos(a),sin(a));
    float radius=clamp(.036/pixel,5.,65.);
    for(int i=0;i<16;i++){
     float t=(float(i)+.85)/16.;
     vec2 dp=round(dir*(1.+radius*t*t));
     float dz=z-distanceAt(st+dp*texel);
     vec3 ray=vec3(dp*pixel,dz);
     float d=max(.00002,length(ray));
     sum+=max(0.,dot(n,ray)/d-.098)*max(0.,1.-d/.049);
     dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    }
    return clamp(sum*.092,0.,.52);
   }
   void main(){
    float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    float z=distanceAt(st);
    vec3 col=texture2D(frame,st).rgb;
    if(z<lens.y*.99){
     // Circle of confusion in pixels. Avoid sampling across sharp nearer silhouettes.
     float coc=clamp((abs(1./z-1./focus)-.23)*mix(.0038,.016,smoothstep(1.46,1.96,z))/texel.y,0.,.011/texel.y);
     if(coc>.55){
      float w=1.;vec2 dir=vec2(cos(seed*6.28),sin(seed*6.28));
      for(int i=0;i<20;i++){
       vec2 uv=st+texel*dir*sqrt((float(i)+.5)*.05)*coc;
       float sz=distanceAt(uv);
       float wt=smoothstep(.0,.1,sz-z+.16);
       col+=wt*texture2D(frame,uv).rgb;w+=wt;
       dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
      }
      col/=w;
     }
     float ao=occlusion(z,seed)*mix(1.,.28,smoothstep(.8,5.,coc));
     col*=1.-ao*vec3(.93,1.,1.04);
     // Narrow veiling glare from the lit side of the pavilion.
     vec3 spill=vec3(0.);
     for(int i=0;i<6;i++){
      float a=float(i)*2.4+seed;
      vec3 tap=texture2D(frame,st+texel*vec2(cos(a),sin(a))*(2.+float(i)*1.6)).rgb;
      spill+=clamp(tap-.82,0.,2.);
     }
     col+=spill*.022;
     // Through the open side of the stall, indirect amber light in the air.
     vec2 fall=st-vec2(.67,.9);
     col+=vec3(.056,.032,.013)*exp(-dot(fall,fall)*9.)*smoothstep(.77,1.6,z);
     gl_FragColor=vec4(col,1.);
     #include <tonemapping_fragment>
    }else{
     gl_FragColor=vec4(col,1.);
    }
    #include <colorspace_fragment>
    vec2 offset=st-.5;
    gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(dot(gl_FragColor.rgb,vec3(.28,.6,.12))),.12);
    gl_FragColor.rgb=gl_FragColor.rgb*(1.-.66*dot(offset,offset))+.01+(seed-.5)*.024;
   }`});d.add(new e.Mesh(new e.PlaneGeometry(2,2),v));let g=(l,a,n)=>{if(v.uniforms.focus.value=n,t.getDrawingBufferSize(o),o.x*o.y>42e5)return s.width>1&&s.setSize(1,1),i(l,a);s.setSize(o.x,o.y),p.set(1/o.x,1/o.y),u.set(a.near,a.far,2/(o.y*a.projectionMatrix.elements[5])),t.setRenderTarget(s),t.render(l,a),t.setRenderTarget(null),t.render(d,m)};return g.prepare=(...l)=>{t.getDrawingBufferSize(o),c(o.x*o.y>42e5?null:s)(...l)},g}export{T as a};

/* Local Music Organizer: original WebGL mechanical visit time counter, approved prototype v4, outer housing trimmed to the printed border. */
(()=>{
'use strict';
const canvas=document.getElementById('lmo-visit-canvas');if(!canvas)return;
const gl=canvas.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:false});
const ctx2=gl?null:canvas.getContext('2d');const software=!gl;let triangles=[];
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();document.querySelector('#lmo-visit-notice').style.display='block';document.querySelector('#lmo-visit-notice').textContent='Graphics context lost. Reload to restore the 3D model.'});
const TAU=Math.PI*2;
const vs=`attribute vec3 p,n;attribute vec2 uv;uniform mat4 m,vp;varying vec3 P,N,Lp;varying vec2 T;void main(){vec4 q=m*vec4(p,1.);P=q.xyz;Lp=p;N=mat3(m)*n;T=uv;gl_Position=vp*q;}`;
const fs=`precision highp float;varying vec3 P,N,Lp;varying vec2 T;uniform vec3 color,eye;uniform float gloss,metal,alpha,glass,texOn,unlit,matte;uniform sampler2D tex;
float texHash(vec3 x){x=fract(x*.1031);x+=dot(x,x.yzx+33.33);return fract((x.x+x.y)*x.z);}
float fineNoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(texHash(i),texHash(i+vec3(1.,0.,0.)),f.x),mix(texHash(i+vec3(0.,1.,0.)),texHash(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(texHash(i+vec3(0.,0.,1.)),texHash(i+vec3(1.,0.,1.)),f.x),mix(texHash(i+vec3(0.,1.,1.)),texHash(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
void main(){vec3 normal=normalize(N),V=normalize(eye-P),L=normalize(vec3(-.6,.95,1.4)),R=normalize(vec3(.8,.3,1.));vec3 base=color;if(texOn>.5)base*=texture2D(tex,T).rgb;float d=max(dot(normal,L),0.);float fill=max(dot(normal,R),0.);float spec=pow(max(dot(normal,normalize(L+V)),0.),mix(12.,120.,gloss));float rim=pow(1.-max(dot(normal,V),0.),3.);float env=pow(max(dot(reflect(-V,normal),normalize(vec3(-.4,.8,1.))),0.),8.);vec3 c=base*(.39+.72*d+.18*fill)+vec3(.93,.95,.97)*(spec*(.08+gloss*.43)+env*.055*gloss+rim*.025);c=mix(c,c+env*base*.43,metal);if(matte>.5){
vec3 gp=Lp*94.;float pore=fineNoise(gp);
vec3 microNormal=normalize(normal+.10*vec3(fineNoise(gp+vec3(5.3,1.7,2.1))-.5,fineNoise(gp+vec3(2.1,8.7,6.3))-.5,fineNoise(gp+vec3(9.4,6.2,1.1))-.5));
float diffuse=.46+.64*max(dot(microNormal,L),0.)+.16*max(dot(microNormal,R),0.);
float softSpec=pow(max(dot(microNormal,normalize(L+V)),0.),6.)*.012;
c=base*diffuse+vec3(softSpec)+vec3(.006*rim)+vec3((pore-.5)*.021);
}if(unlit>.5)c=base;if(glass>.5){float reflectBand=exp(-((P.y-.27)*28.)*((P.y-.27)*28.))*.35+exp(-((P.y-.17)*5.)*((P.y-.17)*5.))*.08+exp(-((P.y+.90)*30.)*((P.y+.90)*30.))*.23;float a=alpha+rim*.24+reflectBand+env*.08;if(glass>1.5)a=.23+rim*.30+spec*.32+env*.13;gl_FragColor=vec4(vec3(.82,.85,.85),min(.79,a));}else gl_FragColor=vec4(c,alpha);}`;
function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
const program=gl?gl.createProgram():null;if(gl){gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program)}
const A={},U={};if(gl){['p','n','uv'].forEach(x=>A[x]=gl.getAttribLocation(program,x));['m','vp','eye','color','gloss','metal','alpha','glass','texOn','tex','unlit','matte'].forEach(x=>U[x]=gl.getUniformLocation(program,x));}
const norm=a=>{let l=Math.hypot(...a)||1;return a.map(x=>x/l)},sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function mul(a,b){const r=new Float32Array(16);for(let c=0;c<4;c++)for(let row=0;row<4;row++)for(let k=0;k<4;k++)r[c*4+row]+=a[k*4+row]*b[c*4+k];return r}
function look(e,t){const z=norm(sub(e,t)),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])}
function perspective(f,a,n,F){let s=1/Math.tan(f/2);return new Float32Array([s/a,0,0,0,0,s,0,0,0,0,(F+n)/(n-F),-1,0,0,2*F*n/(n-F),0])}
function model(x=0,y=0,z=0,a=0){let c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,x,y,z,1])}
function mesh(data){if(software)return {data,count:data.length/8};const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);return {b,count:data.length/8}}
function vertex(d,p,n,u=[0,0]){d.push(...p,...n,...u)}
function quad(d,a,b,c,e,n){n=n||norm(cross(sub(b,a),sub(c,a)));vertex(d,a,n,[0,0]);vertex(d,b,n,[1,0]);vertex(d,c,n,[1,1]);vertex(d,a,n,[0,0]);vertex(d,c,n,[1,1]);vertex(d,e,n,[0,1])}
function rr(w,h,r,z){let a=[];for(let j=0;j<4;j++){let sx=[1,-1,-1,1][j],sy=[1,1,-1,-1][j];for(let i=0;i<=8;i++){let t=j*Math.PI/2+i*Math.PI/16;a.push([sx*(w/2-r)+r*Math.cos(t),sy*(h/2-r)+r*Math.sin(t),z])}}return a}
function join(d,a,b){for(let i=0;i<a.length;i++){let j=(i+1)%a.length;quad(d,a[i],a[j],b[j],b[i])}}
function solid(w,h,dep,r,bevel){let d=[],a=rr(w-2*bevel,h-2*bevel,Math.max(.005,r-bevel),dep/2),b=rr(w,h,r,dep/2-bevel),c=rr(w,h,r,-dep/2+bevel),e=rr(w-2*bevel,h-2*bevel,Math.max(.005,r-bevel),-dep/2);join(d,b,a);join(d,c,b);join(d,e,c);for(let i=0;i<a.length;i++){vertex(d,[0,0,dep/2],[0,0,1]);vertex(d,a[i],[0,0,1]);vertex(d,a[(i+1)%a.length],[0,0,1])}return mesh(d)}
// Molded Bakelite-style key: multiple bevel bands and a long tapered skirt.
function moldedKey(w,h,dep){
 const d=[],z=dep/2,profile=[
 [w-.075,h-.075,.075,-z],
 [w,h,.09,-z+.055],
 [w,h,.09,z-.12],
 [w-.018,h-.018,.088,z-.075],
 [w-.06,h-.06,.078,z-.030],
 [w-.12,h-.12,.060,z-.005],
 [w-.14,h-.14,.052,z]];
 const rims=profile.map(([width,height,r,depth])=>rr(width,height,r,depth));
 for(let j=0;j<rims.length-1;j++)join(d,rims[j],rims[j+1]);
 let a=rims[rims.length-1];
 for(let i=0;i<a.length;i++){vertex(d,[0,0,z],[0,0,1]);vertex(d,a[i],[0,0,1]);vertex(d,a[(i+1)%a.length],[0,0,1])}
 return mesh(d)
}
function lensBevel(ow,oh,iw,ih,front,back){
 const d=[],a=rr(ow,oh,.055,back),b=rr(iw,ih,.04,front);
 join(d,a,b);return mesh(d)
}
// Separate plastic wheels: rolled edges and a slightly recessed lateral shoulder.
// The artwork remains a circumferential UV texture; nothing scrolls on a flat face.
function barrel(w,r){
 const profile=[[-w/2,r-.042],[-w/2+.011,r-.018],[-w/2+.033,r], [w/2-.033,r],[w/2-.011,r-.018],[w/2,r-.042]];
 const d=[],N=software?80:128;
 for(let j=0;j<profile.length-1;j++){
  const [x0,r0]=profile[j],[x1,r1]=profile[j+1],dr=r1-r0,dx=x1-x0;
  const point=(x,r,t)=>[x,r*Math.sin(t),r*Math.cos(t)];
  const n=t=>norm([-dr,dx*Math.sin(t),dx*Math.cos(t)]);
  function v(x,r,i){let t=i*TAU/N;vertex(d,point(x,r,t),n(t),[(x+w/2)/w,1-i/N])}
  for(let i=0;i<N;i++){v(x0,r0,i);v(x1,r1,i);v(x1,r1,i+1);v(x0,r0,i);v(x1,r1,i+1);v(x0,r0,i+1)}
 }
 for(let side of [-1,1])for(let i=0;i<N;i++){let x=side*w/2,rad=r-.042,a=i*TAU/N,b=(i+1)*TAU/N;vertex(d,[x,0,0],[side,0,0]);vertex(d,[x,rad*Math.sin(a),rad*Math.cos(a)],[side,0,0]);vertex(d,[x,rad*Math.sin(b),rad*Math.cos(b)],[side,0,0])}
 return mesh(d)
}
function ring(ow,oh,iw,ih,rad,zFront,zBack,bevel){let d=[],a=rr(ow-2*bevel,oh-2*bevel,Math.max(.008,rad-bevel),zFront),b=rr(ow,oh,rad,zFront-bevel),c=rr(ow,oh,rad,zBack),f=rr(iw+2*bevel,ih+2*bevel,Math.max(.018,rad*.45+bevel),zFront),g=rr(iw,ih,Math.max(.014,rad*.45),zFront-bevel),h=rr(iw,ih,Math.max(.014,rad*.45),zBack);join(d,b,a);join(d,c,b);join(d,a,f);join(d,f,g);join(d,g,h);return mesh(d)}
function cylinder(w,r){let d=[];for(let i=0;i<128;i++){let a=i*TAU/128,b=(i+1)*TAU/128;const p=(x,t)=>[x,r*Math.sin(t),r*Math.cos(t)],n=t=>[0,Math.sin(t),Math.cos(t)];const q=(x,t,u,v)=>vertex(d,p(x,t),n(t),[u,v]);q(-w/2,a,0,1-i/128);q(w/2,a,1,1-i/128);q(w/2,b,1,1-(i+1)/128);q(-w/2,a,0,1-i/128);q(w/2,b,1,1-(i+1)/128);q(-w/2,b,0,1-(i+1)/128);for(let side of [-1,1]){let x=w/2*side,nn=[side,0,0];vertex(d,[x,0,0],nn);vertex(d,p(x,a),nn);vertex(d,p(x,b),nn)}}return mesh(d)}
function dome(r,h){let d=[];const pos=(a,b)=>[r*Math.sin(a)*Math.cos(b),r*Math.sin(a)*Math.sin(b),h*Math.cos(a)];const n=(a,b)=>norm([Math.sin(a)*Math.cos(b)/r,Math.sin(a)*Math.sin(b)/r,Math.cos(a)/h]);const lat=software?18:24,lon=software?48:64;for(let i=0;i<lat;i++)for(let j=0;j<lon;j++){let a=i*Math.PI/(2*lat),b=(i+1)*Math.PI/(2*lat),c=j*TAU/lon,e=(j+1)*TAU/lon;for(let [x,y] of [[a,c],[b,c],[b,e],[a,c],[b,e],[a,e]])vertex(d,pos(x,y),n(x,y))}return mesh(d)}
function plane(w,h){let d=[];quad(d,[-w/2,-h/2,0],[w/2,-h/2,0],[w/2,h/2,0],[-w/2,h/2,0],[0,0,1]);for(let i=7;i<d.length;i+=8)d[i]=1-d[i];return mesh(d)}
function texture(c){if(software)return c;let t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);gl.generateMipmap(gl.TEXTURE_2D);return t}
function inkDigit(c,d){
 c.beginPath();c.lineWidth=15;c.lineJoin='round';c.lineCap='round';c.strokeStyle='#e7e5d7';
 const M=(x,y)=>c.moveTo(x,y),L=(x,y)=>c.lineTo(x,y),Q=(x,y,X,Y)=>c.quadraticCurveTo(x,y,X,Y);
 switch(d){
 case 0:c.roundRect(-46,-68,92,136,18);break;
 case 1:M(-23,-48);L(0,-68);L(0,68);break;
 case 2:M(-43,-45);Q(-43,-68,-18,-68);L(19,-68);Q(43,-68,43,-42);L(43,-28);Q(43,-13,22,6);L(-43,60);L(-43,68);L(44,68);break;
 case 3:M(-42,-68);L(18,-68);Q(44,-68,44,-42);L(44,-25);Q(44,-4,20,-2);L(-8,-2);M(20,-2);Q(45,0,45,24);L(45,42);Q(45,68,18,68);L(-20,68);Q(-44,68,-44,45);break;
 case 4:M(21,-68);L(-45,24);L(46,24);M(25,-68);L(25,68);break;
 case 5:M(43,-68);L(-40,-68);L(-40,-7);L(15,-7);Q(43,-7,43,20);L(43,42);Q(43,68,18,68);L(-19,68);Q(-43,68,-43,44);break;
 case 6:M(40,-45);Q(40,-68,15,-68);L(-13,-68);Q(-44,-68,-44,-36);L(-44,40);Q(-44,68,-18,68);L(20,68);Q(44,68,44,42);L(44,20);Q(44,-5,19,-5);L(-18,-5);Q(-44,-5,-44,19);break;
 case 7:M(-44,-68);L(44,-68);L(-12,68);break;
 case 8:M(-17,-2);Q(-44,-2,-44,-26);L(-44,-43);Q(-44,-68,-18,-68);L(18,-68);Q(44,-68,44,-43);L(44,-26);Q(44,-2,17,-2);L(-17,-2);Q(-46,-2,-46,24);L(-46,42);Q(-46,68,-18,68);L(18,68);Q(46,68,46,42);L(46,24);Q(46,-2,17,-2);break;
 case 9:M(44,-19);Q(44,5,18,5);L(-19,5);Q(-44,5,-44,-20);L(-44,-42);Q(-44,-68,-20,-68);L(18,-68);Q(44,-68,44,-40);L(44,36);Q(44,68,13,68);L(-15,68);Q(-40,68,-40,45);break;
 }
 c.stroke()
}
function numbers(base,steps=base){
 let c=document.createElement('canvas');c.width=256;c.height=4096;let ctx=c.getContext('2d');
 let rim=ctx.createLinearGradient(0,0,c.width,0);rim.addColorStop(0,'#1b1b1b');rim.addColorStop(.055,'#282828');rim.addColorStop(.15,'#343434');rim.addColorStop(.40,'#373737');rim.addColorStop(.83,'#303030');rim.addColorStop(1,'#1e1e1e');
 ctx.fillStyle=rim;ctx.fillRect(0,0,c.width,c.height);
 for(let i=0;i<=steps;i++){ctx.save();ctx.translate(128,i*4096/steps);ctx.scale(.91,steps===12?1.90:2.13);inkDigit(ctx,(base-i%base)%base);ctx.restore()}
 return texture(c)
}
const t10=numbers(10),t6=numbers(6,12);
function panelTexture(){let c=document.createElement('canvas');c.width=2048;c.height=1024;let ctx=c.getContext('2d');ctx.fillStyle='#454545';let shade=ctx.createLinearGradient(0,0,2048,1024);shade.addColorStop(0,'#555555');shade.addColorStop(.45,'#414141');shade.addColorStop(1,'#303030');ctx.fillStyle=shade;ctx.fillRect(0,0,2048,1024);ctx.strokeStyle='#c0c1b6';ctx.lineWidth=7;ctx.beginPath();ctx.roundRect(80,75,1888,898,68);ctx.stroke();ctx.fillStyle='#dfded4';ctx.textAlign='center';ctx.font='600 76px Arial, sans-serif';ctx.save();ctx.translate(1024,215);ctx.scale(.78,1.17);ctx.fillText('VISIT TIME COUNTER',0,0);ctx.restore();// Warm white pad-printed legends, centred under the actual wheel pairs.
ctx.fillStyle='#eeeae0';ctx.font='700 68px "Arial Narrow", Arial, sans-serif';ctx.textBaseline='alphabetic';
for(const [word,x] of [['HOURS',745],['MINUTES',1182],['SECONDS',1620]]){
 const spacing=2.2,letters=[...word],width=letters.reduce((w,ch)=>w+ctx.measureText(ch).width,0)+spacing*(letters.length-1);
 let at=x-width/2;ctx.textAlign='left';
 for(const ch of letters){ctx.fillText(ch,at,920);at+=ctx.measureText(ch).width+spacing}
}return texture(c)}
function faceplate(){
 // Follow the OUTER edge of the original printed white stroke (7 texture pixels).
 // Convert original texture coordinates to world coordinates without moving any ink.
 function contour(z){
   const w=1895,h=905,r=71.5,cx=1024,cy=524,pts=[];
   for(let j=0;j<4;j++){
     const sx=[1,-1,-1,1][j],sy=[1,1,-1,-1][j];
     for(let i=0;i<=8;i++){
       const t=j*Math.PI/2+i*Math.PI/16;
       const X=cx+sx*(w/2-r)+r*Math.cos(t);
       const Y=cy-sy*(h/2-r)-r*Math.sin(t);
       pts.push([(X/2048-.5)*9.60,(.5-Y/1024)*4.05,z]);
     }
   }
   return pts;
 }
 const outer=contour(-.40),side=contour(.13),front=contour(.26);
 const lip=rr(8.06,1.96,.07,.26).map(p=>[p[0],p[1]-.30,p[2]]);
 const inside=rr(8.00,1.90,.055,-.40).map(p=>[p[0],p[1]-.30,p[2]]);
 const shell=[],printing=[];
 join(shell,outer,side);join(shell,side,front);join(shell,lip,inside);
 join(printing,front,lip);
 for(let i=0;i<printing.length;i+=8){printing[i+6]=(printing[i]+4.8)/9.60;printing[i+7]=(2.025-printing[i+1])/4.05}
 const backing=[],backFront=contour(-.40),backRear=contour(-.70);
 join(backing,backRear,backFront);
 for(let i=0;i<backFront.length;i++){
   vertex(backing,[0,-.0474609375,-.40],[0,0,1]);vertex(backing,backFront[i],[0,0,1]);vertex(backing,backFront[(i+1)%backFront.length],[0,0,1]);
 }
 return {shell:mesh(shell),printing:mesh(printing),back:mesh(backing)}
}
const plate=faceplate();
const frame=ring(8.48,1.98,7.77,1.68,.09,.38,-.1,.07),windowFrame=ring(6.50,1.68,6.27,1.43,.075,.43,-.35,.055),well=solid(6.40,1.62,.12,.04,.025),slot=solid(1.48,1.68,.14,.075,.025),collar=ring(1.50,1.67,1.34,1.51,.075,.38,-.55,.026),plunger=solid(1.08,1.22,.72,.07,.045),key=moldedKey(1.30,1.47,1.02),cap=dome(.465,.335),wheel=barrel(.955,1.055),hub=cylinder(.037,1.021),glass=plane(6.09,1.23),glassEdge=lensBevel(6.27,1.43,6.09,1.23,.385,.30),pt=panelTexture();
const black=[.055,.058,.055],mid=[.145,.145,.145],light=[.43,.44,.42];
function draw(o,m,color,opt={}){if(software){softDraw(o,m,color,opt);return}gl.bindBuffer(gl.ARRAY_BUFFER,o.b);for(let [name,size,offset] of [['p',3,0],['n',3,12],['uv',2,24]]){gl.enableVertexAttribArray(A[name]);gl.vertexAttribPointer(A[name],size,gl.FLOAT,false,32,offset)}gl.uniformMatrix4fv(U.m,false,m);gl.uniform3fv(U.color,color);for(const [k,val] of Object.entries({gloss:.22,metal:0,alpha:1,glass:0,texOn:opt.texture?1:0,unlit:0,matte:0,...opt})){if(k!=='texture'&&U[k]!=null)gl.uniform1f(U[k],val)}if(opt.texture){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,opt.texture);gl.uniform1i(U.tex,0)}gl.drawArrays(gl.TRIANGLES,0,o.count)}

function transform(m,x,y,z,w=1){return [m[0]*x+m[4]*y+m[8]*z+m[12]*w,m[1]*x+m[5]*y+m[9]*z+m[13]*w,m[2]*x+m[6]*y+m[10]*z+m[14]*w,m[3]*x+m[7]*y+m[11]*z+m[15]*w]}
function softDraw(o,m,color,opt){let mat=mul(vp,m),a=o.data;
 for(let i=0;i<a.length;i+=24){let points=[],world=[],local=[],uv=[],ns=[],zs=[];for(let j=0;j<3;j++){let k=i+8*j;let q=transform(mat,a[k],a[k+1],a[k+2]),p=transform(m,a[k],a[k+1],a[k+2]);points.push([(q[0]/q[3]+1)*canvas.width/2,(1-q[1]/q[3])*canvas.height/2]);zs.push(q[3]);world.push(p.slice(0,3));local.push(a.slice(k,k+3));uv.push([a[k+6],a[k+7]]);ns.push(transform(m,a[k+3],a[k+4],a[k+5],0).slice(0,3))}
 let center=world[0].map((x,k)=>(x+world[1][k]+world[2][k])/3),n=norm(ns[0].map((x,k)=>x+ns[1][k]+ns[2][k])),v=norm(sub(eye,center));if(dot(n,v)<-.015&&!opt.glass)continue;
 let L=norm([-.6,.95,1.4]),R=norm([.8,.3,1]),d=Math.max(0,dot(n,L)),f=Math.max(0,dot(n,R)),h=norm(L.map((x,k)=>x+v[k])),spec=Math.pow(Math.max(0,dot(n,h)),12+108*(opt.gloss||.22)),light=opt.unlit?1:.39+.72*d+.18*f;let highlight=opt.unlit?0:spec*(.08+(opt.gloss||.22)*.43);if(opt.matte){light=.46+.64*d+.16*f;highlight=Math.pow(Math.max(0,dot(n,h)),6)*.012}
 triangles.push({points,uv,zs,world,local,color,light,highlight,opt,depth:Math.hypot(...sub(eye,center)),z:center[2]})
 }}
const texturePixels=new WeakMap();let raster=null,zbuffer=null;
function fineHash(x,y,z){let h=Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(z,83492791);h=Math.imul(h^(h>>>16),0x45d9f3b);return ((h^(h>>>16))>>>0)/4294967295}
function fineGrain(x,y,z){const ix=Math.floor(x),iy=Math.floor(y),iz=Math.floor(z),fx=x-ix,fy=y-iy,fz=z-iz,tx=fx*fx*(3-2*fx),ty=fy*fy*(3-2*fy),tz=fz*fz*(3-2*fz);const mix=(a,b,t)=>a+(b-a)*t;return mix(mix(mix(fineHash(ix,iy,iz),fineHash(ix+1,iy,iz),tx),mix(fineHash(ix,iy+1,iz),fineHash(ix+1,iy+1,iz),tx),ty),mix(mix(fineHash(ix,iy,iz+1),fineHash(ix+1,iy,iz+1),tx),mix(fineHash(ix,iy+1,iz+1),fineHash(ix+1,iy+1,iz+1),tx),ty),tz)}
function softPaint(){
 const W=canvas.width,H=canvas.height;if(!raster||raster.width!==W||raster.height!==H){raster=ctx2.createImageData(W,H);zbuffer=new Float32Array(W*H)}
 const out=raster.data;out.fill(0);zbuffer.fill(Infinity);
 for(let pass=0;pass<2;pass++){for(const t of triangles){if(!!t.opt.glass!==!!pass)continue;
 const [a,b,c]=t.points, denom=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(Math.abs(denom)<.00001)continue;
 const minX=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),maxX=Math.min(W-1,Math.ceil(Math.max(a[0],b[0],c[0]))),minY=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),maxY=Math.min(H-1,Math.ceil(Math.max(a[1],b[1],c[1])));
 const inv=t.zs.map(z=>1/z), tex=t.opt.texture;let pixels=null,tw=0,th=0;
 if(tex){if(!texturePixels.has(tex))texturePixels.set(tex,tex.getContext('2d').getImageData(0,0,tex.width,tex.height).data);pixels=texturePixels.get(tex);tw=tex.width;th=tex.height}
 const light=t.light,hi=t.highlight*255;
 for(let y=minY;y<=maxY;y++){let py=y+.5;for(let x=minX;x<=maxX;x++){let px=x+.5,k=y*W+x;
 let l=((b[1]-c[1])*(px-c[0])+(c[0]-b[0])*(py-c[1]))/denom,m=((c[1]-a[1])*(px-c[0])+(a[0]-c[0])*(py-c[1]))/denom,n=1-l-m;if(l<-.00001||m<-.00001||n<-.00001)continue;
 let depth=1/(l*inv[0]+m*inv[1]+n*inv[2]);if(depth>=zbuffer[k])continue;let i=k*4;
 if(pass){let wy=(l*inv[0]*t.world[0][1]+m*inv[1]*t.world[1][1]+n*inv[2]*t.world[2][1])*depth;let reflect=t.opt.glass>1.5?Math.min(.7,.22+t.highlight*.7):.035+.30*Math.exp(-Math.pow((wy-.27)*28,2))+.075*Math.exp(-Math.pow((wy-.17)*5,2))+.22*Math.exp(-Math.pow((wy+.90)*30,2));for(let c=0;c<3;c++)out[i+c]=out[i+c]*(1-reflect)+[190,205,207][c]*reflect;out[i+3]=255;continue}
 zbuffer[k]=depth;
 if(pixels){let u=(l*inv[0]*t.uv[0][0]+m*inv[1]*t.uv[1][0]+n*inv[2]*t.uv[2][0])*depth,v=(l*inv[0]*t.uv[0][1]+m*inv[1]*t.uv[1][1]+n*inv[2]*t.uv[2][1])*depth,tx=Math.max(0,Math.min(tw-1,Math.floor(u*tw))),ty=Math.max(0,Math.min(th-1,Math.floor(v*th))),j=(ty*tw+tx)*4;for(let c=0;c<3;c++)out[i+c]=pixels[j+c]*light+hi}
 else {let micro=0;if(t.opt.matte){let ax=l*inv[0]*depth,bx=m*inv[1]*depth,cx=n*inv[2]*depth,lp=t.local;let gx=(ax*lp[0][0]+bx*lp[1][0]+cx*lp[2][0])*94,gy=(ax*lp[0][1]+bx*lp[1][1]+cx*lp[2][1])*94,gz=(ax*lp[0][2]+bx*lp[1][2]+cx*lp[2][2])*94;micro=(fineGrain(gx,gy,gz)-.5)*7.0}for(let c=0;c<3;c++)out[i+c]=t.color[c]*255*light+hi+micro}out[i+3]=255;
 }}}}
 ctx2.putImageData(raster,0,0)
}
const STORE='mechanical.visit.timer.v1';let elapsed=0,anchor=null,resetStarted=-Infinity,resetAngles=[],currentAngles=Array(6).fill(0);
const KEY_X=-3.23,KEY_Y=-.30,REST_Z=.79,STROKE=.77,DOWN_MS=265,MIN_DWELL=155,UP_MS=640,REWIND_MS=750;
let keyState='idle',keyStarted=0,keyHeld=false,keyTravel=0,keyPointer=null;
const clamp01=x=>Math.max(0,Math.min(1,x));const ease=x=>x*x*(3-2*x);
try{const v=Number(localStorage.getItem(STORE));if(Number.isFinite(v)&&v>=0)elapsed=v}catch{document.querySelector('#lmo-visit-notice').style.display='block';document.querySelector('#lmo-visit-notice').textContent='Browser storage is unavailable; time will not persist between visits.'}
function total(now=performance.now()){return elapsed+(anchor===null?0:Math.max(0,now-anchor))}
function save(){try{localStorage.setItem(STORE,String(total()))}catch{}}
function resume(){if(anchor===null&&!document.hidden)anchor=performance.now()}
function pause(){elapsed=total();anchor=null;save()}
document.addEventListener('visibilitychange',()=>{if(document.hidden){releaseKey();pause()}else resume()});window.addEventListener('pagehide',pause);window.addEventListener('pageshow',resume);setInterval(()=>{if(!document.hidden)save()},1000);resume();
function engageReset(now){resetAngles=currentAngles.slice();resetStarted=now;elapsed=0;anchor=document.hidden?null:now;save()}
function beginKey(held=false){if(keyState!=='idle')return false;keyStarted=performance.now();keyHeld=held;keyState='down';keyTravel=0;return true}
function releaseKey(){keyHeld=false;keyPointer=null}
function animateKey(now){
 if(keyState==='down'){
   let p=clamp01((now-keyStarted)/DOWN_MS);keyTravel=ease(p);
   if(p===1){keyTravel=1;keyState='bottom';keyStarted=now;engageReset(now)}
 }else if(keyState==='bottom'){
   if(!keyHeld&&now-keyStarted>=MIN_DWELL){keyState='up';keyStarted=now}
 }else if(keyState==='up'){
   let p=clamp01((now-keyStarted)/UP_MS);
   // Spring return: strong breakaway, long damped tail; no overshoot through the stop.
   keyTravel=Math.pow(1-p,2.1);
   if(p===1){keyTravel=0;keyState='idle'}
 }
 return keyTravel
}
document.querySelector('#lmo-visit-reset').onclick=()=>beginKey(false);
window.addEventListener('blur',releaseKey);
let yaw=0,pitch=0,eye,vp;
let inView=true; if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;}).observe(canvas);
const div=[36000,3600,600,60,10,1],bases=[10,10,12,10,12,10];let lastText='';
let lastFrame=-1000;function frameLoop(now){
const press=animateKey(now);
if(document.hidden||!inView||canvas.clientWidth<2||canvas.clientHeight<2){requestAnimationFrame(frameLoop);return;}
const phase=total(now)%1000;const moving=keyState!=='idle'||now-resetStarted<REWIND_MS||phase>=735;const interval=software?(moving?82:230):(moving?18:120);
if(now-lastFrame<interval){requestAnimationFrame(frameLoop);return;}lastFrame=now;const dpr=software?Math.min(1,850/canvas.clientWidth):Math.min(devicePixelRatio||1,2),w=Math.round(canvas.clientWidth*dpr),h=Math.round(canvas.clientHeight*dpr);if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h}if(gl){gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE)}else{ctx2.clearRect(0,0,w,h);triangles=[]}
eye=[Math.sin(yaw)*15,Math.sin(pitch)*15,Math.cos(yaw)*Math.cos(pitch)*15];vp=mul(perspective(.320,w/h,.1,80),look(eye,[0,0,0]));if(gl){gl.uniformMatrix4fv(U.vp,false,vp);gl.uniform3fv(U.eye,eye)}
draw(plate.back,model(),[.22,.22,.22],{gloss:.18,layer:-3});draw(plate.shell,model(),[.22,.22,.22],{gloss:.25});draw(plate.printing,model(),[1,1,1],{texture:pt,unlit:1});
let cy=-.30;draw(well,model(.74,cy,-1.15),[.022,.025,.023],{gloss:.1,layer:-1});
draw(slot,model(KEY_X,cy,-.65),[.025,.025,.025],{gloss:.16});draw(frame,model(0,cy,0),[.105,.105,.105],{gloss:.52});draw(collar,model(KEY_X,cy,0),[.075,.075,.075],{gloss:.29});
let t=total(now)/1000;for(let i=0;i<6;i++){let q=t/div[i],n=Math.floor(q),f=Math.max(0,Math.min(1,((q-n)*div[i]-(div[i]-.24))/.24));let a=(n+f*f*(3-2*f))*TAU/bases[i];if(now-resetStarted<REWIND_MS){let p=clamp01((now-resetStarted-i*19)/(REWIND_MS-i*19));let from=((resetAngles[i]||0)%TAU+TAU)%TAU;a=from*(1-ease(p))}currentAngles[i]=a%TAU;let x=-1.82+i*1.025;draw(wheel,model(x,cy,-.86,a),[1,1,1],{texture:bases[i]===12?t6:t10,gloss:.29});for(let side of [-1,1])draw(hub,model(x+side*.48,cy,-.86,a),[.18,.19,.175],{gloss:.45})}
draw(windowFrame,model(.74,cy,0),[.16,.16,.16],{gloss:.49,metal:.08});let z=REST_Z-press*STROKE;draw(plunger,model(KEY_X,cy,z-.58),[.065,.065,.065],{gloss:.25});draw(key,model(KEY_X,cy,z),mid,{gloss:.06,matte:1});draw(cap,model(KEY_X,cy,z+.505),[.175,.175,.175],{gloss:.06,matte:1});
if(gl){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)}draw(glassEdge,model(.74,cy,0),[1,1,1],{glass:2,alpha:.14,gloss:.8});draw(glass,model(.74,cy,.385),[1,1,1],{glass:1,alpha:.045,gloss:.8});if(gl){gl.depthMask(true);gl.disable(gl.BLEND)}else{softPaint()}
let sec=Math.floor(t),s=[Math.floor(sec/3600)%100,Math.floor(sec/60)%60,sec%60].map(x=>String(x).padStart(2,'0')).join(':');if(s!==lastText){lastText=s;document.querySelector('#lmo-visit-accessible').textContent=s;canvas.setAttribute('aria-label','Mechanical visit time counter '+s)}
requestAnimationFrame(frameLoop)}
function project(x,y,z){const v=[x,y,z,1],p=[0,0,0,0];for(let r=0;r<4;r++)for(let i=0;i<4;i++)p[r]+=vp[i*4+r]*v[i];return [(p[0]/p[3]+1)/2*canvas.clientWidth,(1-p[1]/p[3])/2*canvas.clientHeight]}
function onKey(e){if(!vp)return false;let r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let z=REST_Z-keyTravel*STROKE,pts=[];for(let dx of [-.67,.67])for(let dy of [-.76,.76])for(let dz of [-.51,.84])pts.push(project(KEY_X+dx,KEY_Y+dy,z+dz));return x>=Math.min(...pts.map(p=>p[0]))-4&&x<=Math.max(...pts.map(p=>p[0]))+4&&y>=Math.min(...pts.map(p=>p[1]))-4&&y<=Math.max(...pts.map(p=>p[1]))+4}
canvas.addEventListener('pointerdown',e=>{if(e.button!==0||!onKey(e))return;e.preventDefault();if(beginKey(true)){keyPointer=e.pointerId;canvas.setPointerCapture(e.pointerId)}});
canvas.addEventListener('pointermove',e=>{canvas.style.cursor=onKey(e)?'pointer':'default'});
for(let event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{if(keyPointer===e.pointerId)releaseKey()});
requestAnimationFrame(frameLoop);

})();

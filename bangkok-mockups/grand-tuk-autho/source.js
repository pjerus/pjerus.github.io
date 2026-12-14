import noodleURL from './noodles.webp'
import vendorURL from './vendor.webp'
import produceURL from './produce.webp'
import ferryURL from './ferry.webp'
import motorURL from './motor.webp'
import pierURL from './pier.webp'
import bargeURL from './barge.webp'
import longtailURL from './longtail.webp'
import mallURL from './mall.webp'
import glassURL from './tower.webp'
import frontURL from './shops.webp'
import * as T from 'three'
const $=s=>document.querySelector(s)
let ctx,engine,master,enabled=false
const stops=[
['Pat Jerus','I work with data and AI in healthcare. Take a tuk-tuk through Bangkok with me to see what I build.'],
['Prior authorization','A local AI model reads coverage policies and turns them into FHIR resources. A human reviewer has the final say.','https://github.com/pjerus/pa-fhir-poc'],
['FHIR validators','Generate Zod schemas directly from a FHIR implementation guide so your code can check incoming healthcare data.','https://github.com/pjerus/fhir-zod-gen'],
['Machine Learning Lineage','Trace the ideas behind AI from Bayes in 1763 to coding agents in 2025.','https://pjerus.github.io/ml-lineage/'],
['ML Explainers','Ten visual explanations of machine learning, each linked to its place in the history of AI.','https://pjerus.github.io/ml-explainers/'],
['Thai Civ','I built a pipeline that turns photos of Thai landmarks into game pieces on an interactive map.','https://pat.jerus.org/thai-civ/'],
['Pantastic','A watercolor companion for finding complementary colors in your own palette. Still unpublished.'],
['Why a tuk-tuk?','As a boy, I rode through Bangkok in a tuk-tuk with my grandfather. I wanted to share a little of that ride with you. These days I paint in watercolor, cook Thai food and plan trips around good coffee.']]
function soundscape(){
 ctx=new AudioContext()
 const gain=(v,out)=>{const g=ctx.createGain();g.gain.value=v;g.connect(out);return g}
 master=gain(0,ctx.destination)
 function tone(freq,type,out){
 const o=ctx.createOscillator();o.type=type;o.frequency.value=freq;o.connect(out);o.start();return o
 }
 const filter=ctx.createBiquadFilter();filter.frequency.value=360;filter.connect(master)
 engine=tone(35,'sawtooth',gain(.18,filter))
 tone(5,'sine',gain(1.7,engine.frequency))
 const pulse=gain(.085,filter)
 tone(72,'triangle',pulse);tone(11,'sine',gain(.065,pulse.gain))
 const buf=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate)
 const data=buf.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 const traffic=ctx.createBufferSource();traffic.buffer=buf;traffic.loop=true
 const wash=ctx.createBiquadFilter();wash.type='bandpass';wash.frequency.value=620;wash.Q.value=.6
 traffic.connect(wash);traffic.start()
 const passing=gain(.13,master);wash.connect(passing)
 tone(.113,'sine',gain(.08,passing.gain));tone(.07,'sine',gain(300,wash.frequency))
 function street(){
 if(enabled&&ctx.state==='running'){
 const bird=Math.random()<.55,at=ctx.currentTime
 for(const offset of [0,.21]){
 const t=at+offset,g=gain(0,master),o=tone(bird?2100:offset?392:330,'sine',g)
 if(bird)o.frequency.linearRampToValueAtTime(3100,t+.12)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(bird?.009:.023,t+.035);g.gain.exponentialRampToValueAtTime(.0001,t+.23);o.stop(t+.25)
 }
 }
 setTimeout(street,4500+Math.random()*8200)
 }
 street()
}
function syncSound(){
 if(!ctx)return
 const play=enabled&&!document.hidden
 if(play)ctx.resume()
 master.gain.setTargetAtTime(play?.65:0,ctx.currentTime,.035)
 if(!play)setTimeout(()=>{if(!enabled||document.hidden)ctx.suspend()},200)
}
$('#sound').onclick=()=>{
 if(!ctx)soundscape()
 enabled=!enabled
 $('#sound').textContent=enabled?'Sound on':'Sound off'
 $('#sound').setAttribute('aria-pressed',enabled)
 syncSound()
}
document.addEventListener('visibilitychange',syncSound)
let quality=innerWidth<760?1:1.4,frames=0,sample=0
const scene=new T.Scene(),camera=new T.PerspectiveCamera(63,1,.08,150),renderer=new T.WebGLRenderer({antialias:true})
document.body.append(renderer.domElement)
function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,quality));renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.fov=innerWidth<700?76:61;camera.updateProjectionMatrix()}
resize();addEventListener('resize',resize)
const sky=document.createElement('canvas');sky.width=8;sky.height=512
const c=sky.getContext('2d'),grad=c.createLinearGradient(0,0,0,512)
;['#5965ac','#ee8898','#ffca8a','#ffbb91'].forEach((col,i)=>grad.addColorStop(i/6,col))
c.fillStyle=grad;c.fillRect(0,0,8,512)
scene.background=new T.CanvasTexture(sky);scene.background.colorSpace=T.SRGBColorSpace
scene.fog=new T.FogExp2(0xffc188,.011)
scene.add(new T.HemisphereLight(0xffefe5,0xb390bf,1.65))
const sun=new T.DirectionalLight(0xffcd8a,2.1);sun.position.set(8,12,-9);scene.add(sun)
const cube=new T.BoxGeometry(),round=new T.CylinderGeometry(.5,.5,1,16),dummy=new T.Object3D()
function batch(parent,geo,n){
 const mesh=new T.InstancedMesh(geo,new T.MeshLambertMaterial(),n);mesh.count=0;parent.add(mesh)
 return (x,y,z,w,h,d,col,rz=0,rx=0,ry=0)=>{
 dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix()
 mesh.setMatrixAt(mesh.count,dummy.matrix);mesh.setColorAt(mesh.count++,new T.Color(col))
 }}
function group(p){const g=new T.Group();p.add(g);return g}
const dark=0x262329,cream=0xffe5b1,gold=0xffb331,red=0xe73339,blue=0x124b8b
const sunset=new T.Sprite(new T.SpriteMaterial({map:glow(true),fog:false,depthWrite:false}))
sunset.scale.setScalar(31);scene.add(sunset)
function glow(solar=false){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128
 const g=canvas.getContext('2d'),a=g.createRadialGradient(64,64,0,64,64,64)
 a.addColorStop(0,'#fffde5');a.addColorStop(.24,solar?'#fffad3':'#ffffff60')
 a.addColorStop(.26,solar?'#ffb43988':'#ffffff55');a.addColorStop(1,'#ffffff00')
 g.fillStyle=a;g.fillRect(0,0,128,128)
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;return tex
}
const halo=glow()
const asphalt=new T.Mesh(new T.PlaneGeometry(400,400),new T.ShaderMaterial({
 uniforms:{dusk:{value:0}},
 vertexShader:`varying vec3 wp; void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`
 uniform float dusk;
 varying vec3 wp;
 float rand(vec2 p){return fract(sin(dot(p,vec2(71.1,513.7)))*4357.232);}
 void main(){
 vec2 canal=wp.z < -96.?vec2(256.,-192.)-wp.xz:wp.xz;
 vec2 roadDist=abs(mod(canal+32.,64.)-32.);
 if(canal.y> -73. && roadDist.x>7.5 && roadDist.y>7.5){
  float lateral=canal.x-clamp(canal.x,0.,64.);
  float radius=length(vec2(lateral,max(0.,canal.y-128.)));
  if(abs(radius-32.)<10.)discard;
 }
 if(abs(wp.z+96.)<23.0 && abs(mod(wp.x+32.,64.)-32.)>7.5)discard;
 vec2 p=wp.xz, rel=mod(p+32.,64.)-32.;
 if(abs(rel.y)<abs(rel.x)){p=p.yx;rel=rel.yx;}
 float grain=rand(floor(p*vec2(6.,65.)));
 float ripple=rand(floor(p*vec2(1.7,9.)));
 float damp=.3+.7*grain*ripple;
 vec3 view=normalize(wp-cameraPosition);
 float glint=pow(max(0.,dot(view,normalize(vec3(.045,-.12,-1.)))),80.);
 float lane=abs(rel.x)+grain*.4;
 float r=mod(p.y+.48*grain,7.)-3.5;
 float strip=exp(-abs(r)*.86)*smoothstep(1.,7.,lane);
 vec3 neons=mix(vec3(.06,.61,.75),vec3(1.,.073,.17),step(.5,rand(floor(p/vec2(64.,7.)))));
 vec3 color=vec3(.042,.031,.066)+grain*.016+vec3(.85,.27,.071)*glint*damp*(1.-dusk);
 color+=neons*strip*damp*.95+vec3(.28,.095,.033)*smoothstep(3.,8.,lane)*damp;
 gl_FragColor=vec4(mix(color,mix(vec3(.98,.41,.23),vec3(.045,.021,.095),dusk),smoothstep(20.,95.,distance(wp,cameraPosition))),1.);
 #include <colorspace_fragment>
 }`
}))
asphalt.rotation.x=-Math.PI/2;scene.add(asphalt)

const labels=['ตลาด','กาแฟ','BANGKOK','อาหาร','โรงแรม','ยา','เยาวราช','ชาไทย','ดอกไม้','สวัสดี']
const signs=labels.map((name,i)=>{
 const a=document.createElement('canvas');a.width=512;a.height=128;const g=a.getContext('2d')
 g.fillStyle=['#cb2443','#007a77','#192453','#982864'][i%4];g.fillRect(0,0,512,128)
 g.strokeStyle='#ffda84';g.lineWidth=6;g.strokeRect(5,5,502,118)
 g.textAlign='center';g.fillStyle='#fff4be';g.font='bold 76px sans-serif';g.fillText(name,256,91,466)
 const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace
 return new T.MeshBasicMaterial({map})
})
const fronts=new T.TextureLoader().load(frontURL)
fronts.colorSpace=T.SRGBColorSpace;fronts.anisotropy=4
const surfaces=Array.from({length:8},(_,i)=>{
 const g=new T.PlaneGeometry(1,1),uv=g.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setX(j,(i+.012+uv.getX(j)*.976)/8)
 return g
})
const facade=new T.MeshBasicMaterial({map:fronts,color:0xffe4cc})
const loadSurface=url=>{
 const map=new T.TextureLoader().load(url)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}
const mallMap=loadSurface(mallURL),glassMap=loadSurface(glassURL)
const mallMat=new T.MeshBasicMaterial({map:mallMap})
const glass=new T.MeshPhongMaterial({map:glassMap,emissiveMap:glassMap,emissive:0x676373,specular:0xfff7db,shininess:16})
const upright=new T.BoxGeometry(1,1,1)
function building(parent,x,y,z,w,h,d,mat){
 const obj=new T.Mesh(upright,mat);obj.scale.set(w,h,d);obj.position.set(x,y,z);parent.add(obj);return obj
}
const cableMat=new T.LineBasicMaterial({color:0x201a28})
function cables(row,side){
 const pts=[]
 function span(a,b,sag,skew){
 let old=a
 for(let k=1;k<=10;k++){
 const f=k/10,arc=4*f*(1-f)
 const p=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f-sag*arc,a[2]+(b[2]-a[2])*f+skew*arc]
 pts.push(...old,...p);old=p
 }
 }
 for(let pole=-20;pole<20;pole+=10){
 for(let m=0;m<13;m++){
 const y=7.25+m*.126,z=23.6+(m%5)*.28
 span([pole,y,z],[pole+10,y,z],.26+Math.random()*1.48,Math.random()*.59-.24)
 }
 for(let m=0;m<4;m++)span([pole,7.6+m*.32,24],[pole+2+m,4.8+m*.38,21.7],.7+Math.random(),.2)
 for(let m=0;m<3;m++){
 const r=.28+Math.random()*.25
 for(let j=0;j<16;j++){
 for(const n of [j,j+1])pts.push(pole+.32+r*Math.cos(n*Math.PI/8),7.1+r*Math.sin(n*Math.PI/8),24.25+m*.1)
 }
 }
 }
 if(side===1 && row.parent.userData.crossing)for(let m=0;m<5;m++)span([-10,8.7-m*.22,24],[m*.15,8.5,40],1+m*.25,.3)
 const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 row.add(new T.LineSegments(geom,cableMat))
}

// Reusable hand-lettered street details.
function printMaterial(w,h,draw){
 const page=document.createElement('canvas');page.width=w;page.height=h
 draw(page.getContext('2d'))
 const map=new T.CanvasTexture(page);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide})
}
const notices=['LIVE','มวยไทย','JAZZ','ตลาด'].map((label,i)=>printMaterial(192,276,c=>{
 c.fillStyle=['#fff3c1','#ee9887','#cae4ed','#ffda42'][i];c.fillRect(0,0,192,276)
 c.fillStyle='#2d2238';c.textAlign='center';c.font='900 53px sans-serif';c.fillText(label,96,62,175)
 c.beginPath();c.arc(96,132,58,0,7);c.fill()
 c.fillStyle='#fff4c1';c.font='900 56px sans-serif';c.fillText(['♫','★','♪','✿'][i],96,151)
 c.fillStyle='#282440';c.font='bold 18px monospace';c.fillText('BKK / SOI '+(i+4),96,221)
 for(let k=0;k<8;k++)c.fillRect(10+k*23,237,2,39)
}))
const tags=['555','SOI','BKK','TUK!'].map((msg,k)=>printMaterial(512,240,c=>{
 c.translate(255,131);c.transform(1,-.13,-.19,1,0,0);c.textAlign='center';c.lineJoin='round'
 c.font='900 145px Arial Black, sans-serif'
 const paint=['#ff8958','#44daae','#e3b0ff','#f7da48'][k]
 for(let i=0;i<100;i++){
  c.fillStyle=i%2?paint:'#272338'
  c.beginPath();c.arc(Math.sin(i*8)*199,Math.cos(i*6.71)*69,1+i%6,0,7);c.fill()
 }
 for(const [w,v] of [[28,'#fff5d1'],[19,'#242039']]){
  c.strokeStyle=v;c.lineWidth=w;c.strokeText(msg,0,38,369)
 }
 c.fillStyle=paint;c.fillText(msg,0,38,369)
 for(let j=-2;j<=2;j++)c.fillRect(j*60,31,4,25+7*Math.abs(j))
}))
function paper(parent,mat,x,y,z,w,h,tilt){
 const card=new T.Mesh(plane,mat);card.scale.set(w,h,1);card.position.set(x,y,z);card.rotation.z=tilt;parent.add(card);return card
}

const plane=new T.PlaneGeometry(),blocks=[]
for(let i=-2;i<=1;i++)for(let j=-2;j<=1;j++){
 const block=group(scene);block.userData.crossing=i!==-1;blocks.push({block,i,j})
 const base=batch(block,cube,128)
 base(32,.12,32,49,.24,49,0xb5998a)
 for(let k=0;k<8;k++){
 base(0,.015,k*6+11,.13,.02,3,cream);base(k*6+11,.015,0,3,.02,.13,cream)
 base(k*1.5-5,.014,8,1,.02,2,cream);base(8,.014,k*1.5-5,2,.02,1,cream)
 }
 for(const x of [10,54])for(const z of [10,54]){
 base(x,3.5,z,.36,7,.36,0x573a35)
 for(let m=0;m<9;m++){
 const a=m*.7
 base(x+Math.sin(a)*1.3,7.3+(m%2)*.4,z+Math.cos(a)*1.3,.82,.26,3.5,m%2?0x227459:0x144b49,0,0,a)
 }
}
 const plaza=(i===0&&j===-1)||(i===-2&&j===-1)||(i===-1&&j===0)||(i===1&&j===1)
 if(plaza){
 building(block,32,10.3,32,44,20.6,44,mallMat)
 for(const h of [20.65,20.95])base(32,h,32,44.4,.16,44.4,0xffd198)
 }
 for(let k=0;k<4;k++){
 const top=plaza?21:0,h=26+Math.random()*55
 const x=23+k%2*17,z=23+Math.floor(k/2)*17
 building(block,x,top+h/2,z,14,h,14,glass)
 base(x,top+h,z,14.2,.38,14.2,0xeed5b4)
 base(x,top+h+1.2,z,10,2.4,10,0x4e5b70)
 for(let m=1;m<4;m++)base(x,top+h*m/4,z,14.06,.19,14.06,0xa6a5a5)
 }
 for(let side=0;side<4;side++){
 const row=group(block);row.position.set(32,0,32);row.rotation.y=side*Math.PI/2
 const b=batch(row,cube,520)
 const variety=(i*13+j*7+side*3+60)%11
 if(!plaza&&variety%2===0){
  const x=variety%4?6.8:-6.8
  b(x,1.29,21.64,3.35,2.11,.16,0xafa094)
  paper(row,tags[variety%3],x,1.32,21.74,3.12,1.49,.045)
 }
 cables(row,side)
 if(!plaza){
 // A striped food stall, trays of fruit and the vendor under its canopy.
 const stall=side%2?13:-13
 b(stall,.83,23.65,2.8,1,1.1,0x168b84)
 b(stall,1.36,23.65,3,.11,1.25,cream)
 for(const s of [-1,1])b(stall+s*1.32,1.71,23.6,.055,2.42,.055,dark)
 for(let m=-4;m<=4;m++){
 b(stall+m*.34,2.72,23.53,.34,.14,1.84,m%2?red:gold,0,.14)
 b(stall+m*.29,1.51,23.91,.25,.21,.28,[gold,red,0x8fb640][(m+4)%3])
 }
 b(stall,1.39,22.91,.49,.8,.35,cream)
 b(stall,1.96,22.91,.35,.38,.36,0xaf6240)
 b(stall,2.14,22.91,.47,.13,.46,dark)
 for(const x of [-16,4,16]){
 const hue=x===4?0x00ffed:0xff3671
 const tube=new T.Mesh(plane,new T.MeshBasicMaterial({color:hue,side:T.DoubleSide}))
 tube.scale.set(.3,3.7,1);tube.position.set(x,5.7,23.4);row.add(tube)
 const light=new T.Sprite(new T.SpriteMaterial({map:halo,color:hue,transparent:true,opacity:.65,blending:T.AdditiveBlending,depthWrite:false}))
 light.position.set(x,5.65,23.6);light.scale.set(3.1,7,1);row.add(light)
 b(x,5.7,23.1,.65,4,.53,dark)
 }

 for(let k=0;k<6;k++){
 const x=k*7-17.5,h=13+Math.floor(Math.random()*3)*1.4,id=Math.floor(Math.random()*10)
 const color=[0xf4b189,0x75b6ac,0xe2d4a6,0xd18b80,0xadb7b7][id%5]
 b(x,h/2,18,6.96,h,7,color);b(x,h,18,7,.35,7.8,cream)
 const face=new T.Mesh(surfaces[(k+side+i*2+j+16)%8],facade)
 face.position.set(x,h/2,21.54);face.scale.set(7,h,1);row.add(face)
 for(const level of [.5,.745]){
 b(x,h*level,21.76,5.3,.13,.51,color)
 b(x,h*level+.61,21.98,5.3,.055,.055,dark)
 for(let m=-4;m<=4;m++)b(x+m*.63,h*level+.32,21.98,.04,.61,.04,dark)
 }
 if(k%3===1){
 const sign=new T.Mesh(plane,signs[id]);sign.position.set(x,h*.21,21.63);sign.scale.set(4.8,.94,1);row.add(sign)
 }
 for(let m=-3;m<=3;m++)b(x+m*.92,2.67,22.24,.92,.08,1.46,m%2?0xe5caa3:[0x93332c,0x315c6d,0x327066][id%3],0,.24)
 }
 }
 for(let k=-20;k<21;k+=10){
 if((variety+k/10+5)%3===0){
  const pick=(variety+k/10+6)%4
  for(const side of [-1,1]){
   const note=new T.Mesh(plane,notices[pick])
   note.position.set(k+side*.107,1.85,24)
   note.scale.set(.37,.54,1);note.rotation.y=side*Math.PI/2;note.rotateZ(.14*side);row.add(note)
  }
  paper(row,notices[(pick+1)%4],k,2.04,24.111,.35,.49,-.13)
 }
 b(k,4.7,24,.19,9.4,.19,0x403649);b(k,9,24,.22,.2,2.6,dark)
 b(k,7,25,.17,.15,2.6,dark);b(k,6.9,26,.55,.15,1,0xffef95)
 }
 for(let k=-21;k<=21;k+=2)b(k,.16,24.52,2,.3,.12,k%4===1?red:cream)
 }
}
// Original geometry. The compressed route connects Yaowarat to the river.
const gate=group(scene)
gate.position.z=-19
const vermilion=0xce231c,jade=0x096456,brass=0xffcb56
const arch=batch(gate,cube,460),pillar=batch(gate,round,60)
for(const s of [-1,1]){
 for(const z of [-1.22,1.22]){
  pillar(7.64*s,4.4,z,.98,8.8,.98,vermilion)
  for(const h of [.35,.75,6.15,8.3])pillar(7.64*s,h,z,1.19,.22,1.19,brass)
  arch(7.64*s,.26,z,1.25,.52,1.25,0xb3aa94)
 }
 for(const x of [5.1,6.2]){
  pillar(x*s,5.48,1,.58,.76,.58,red)
  pillar(x*s,5.02,1,.09,.23,.09,brass)
 }
}
function pagodaRoof(cx,y,width,depth){
 const segments=26,w=width/segments
 for(let k=0;k<segments;k++){
  const f=(k+.5)*2/segments-1,x=cx+f*width*.5
  const lift=.91*Math.pow(f,6),slope=Math.atan(10.92*Math.pow(f,5)/width)
  arch(x,y+lift,0,w*1.06,.22,depth,jade,slope)
  arch(x,y+lift+.14,0,w*1.06,.11,depth+.14,brass,slope)
  for(const s of [-1,1])arch(x,y+.59+lift,s*depth*.24,w*1.08,.15,depth*.56,0xc84c24,slope,s*.34)
  arch(x,y+lift+1.05,0,w*1.08,.14,.3,brass,slope)
 }
}
pagodaRoof(0,9.1,18.9,4.6)
for(const s of [-1,1])pagodaRoof(9.2*s,6.28,4.9,3.4)
arch(0,7.51,0,15.7,3.12,2.2,jade)
for(const y of [5.97,6.26,8.58,8.96])arch(0,y,0,16.1,.13,2.62,brass)
for(let i=-10;i<=10;i++)arch(i*.72,8.76,0,.32,.29,2.82,vermilion)
const plaque=document.createElement('canvas');plaque.width=1024;plaque.height=192
const paint=plaque.getContext('2d')
paint.fillStyle='#192f42';paint.fillRect(0,0,1024,192);paint.strokeStyle='#ffce65';paint.lineWidth=12;paint.strokeRect(8,8,1008,176)
paint.fillStyle='#ffdc83';paint.textAlign='center';paint.font='bold 108px sans-serif';paint.fillText('เยาวราช',512,137)
const signMap=new T.CanvasTexture(plaque);signMap.colorSpace=T.SRGBColorSpace
for(const s of [-1,1]){
 const panel=new T.Mesh(plane,new T.MeshBasicMaterial({map:signMap}))
 panel.scale.set(10.6,2,1);panel.position.set(0,7.42,s*1.16);panel.rotation.y=s<0?Math.PI:0;gate.add(panel)
}

// The river occupies a full row of city blocks. Keep a bridge at every north-south street.
const river=group(scene);river.position.z=-96
const ripple={value:0}
const water=new T.Mesh(plane,new T.ShaderMaterial({
 uniforms:{time:ripple},
 vertexShader:`varying vec3 world;void main(){vec4 p=modelMatrix*vec4(position,1.);world=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`uniform float time;
 uniform vec4 wakeData;
 uniform vec2 headingData;
 varying vec3 world;
 float oceanHash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float seaNoise(vec2 p){
  vec2 uv=fract(p),i=floor(p);
  uv=uv*uv*(3.-2.*uv);
  return mix(mix(oceanHash(i),oceanHash(i+vec2(1,0)),uv.x),
             mix(oceanHash(i+vec2(0,1)),oceanHash(i+1.),uv.x),uv.y);
 }
 void main(){
 vec2 p=world.xz;
 float swell=seaNoise(p*vec2(.75,1.4)+vec2(.31,-.2)*time);
 float q=seaNoise(p*vec2(2.2,5.3)+swell*2.+time*vec2(.74,.6));
 float v=seaNoise(p*vec2(6.3,15.4)+q*1.6-time*.89);
 vec3 dir=normalize(world-cameraPosition);
 float sun=pow(max(0.,dot(dir,normalize(vec3(.18,-.13,-1.)))),12.);
 float reflection=pow(1.-abs(dir.y),3.);
 vec3 c=mix(vec3(.009,.067,.076),vec3(.18,.28,.26),q*.61+swell*.39);
 c=mix(c,vec3(.57,.34,.23),reflection*(.32+.48*v));
 c+=vec3(1.,.47,.14)*sun*(.16+1.5*smoothstep(.52,.87,q*.7+v*.3));
 c+=vec3(.91,.79,.52)*smoothstep(.76,.9,v*.54+q*.46)*.71;
 vec2 d=p-wakeData.xy;
 float aft=dot(d,headingData);
 float lateral=abs(dot(d,vec2(headingData.y,-headingData.x)));
 float edge=abs(lateral-.7-.245*aft+.56*(v-.5));
 float foam=(1.-smoothstep(.03,.18+max(aft,0.)*.11,edge))*smoothstep(.18,.71,q);
 foam+=smoothstep(.42,.96,v)*exp(-lateral)*smoothstep(2.,4.,aft);
 c=mix(c,vec3(.78,.9,.88),clamp(foam,0.,1.)*wakeData.z*smoothstep(-2.,1.,aft)*(1.-smoothstep(4.,19.,aft)));
 gl_FragColor=vec4(mix(c,vec3(.95,.48,.31),smoothstep(32.,118.,distance(world,cameraPosition))),1.);
 #include <colorspace_fragment>
 }`
}))
water.rotation.x=-Math.PI/2;water.scale.set(480,46,1);water.position.y=-4.8;river.add(water)
// Marine art is bundled for file:// play. Share each texture across all spans.
const lacquer=new T.MeshBasicMaterial({map:loadSurface(longtailURL),side:T.DoubleSide})
const boothPaint=new T.MeshBasicMaterial({map:loadSurface(pierURL)})
const steelPaint=new T.MeshBasicMaterial({map:loadSurface(bargeURL)})
function skin(parent,material,x,y,z,w,h,yaw=0){
 const face=new T.Mesh(plane,material)
 face.position.set(x,y,z);face.scale.set(w,h,1);face.rotation.y=yaw;parent.add(face)
 return face
}
const rubber=new T.TorusGeometry(.29,.088,7,14)
const fenderMaterial=new T.MeshLambertMaterial({color:0x171829})
function fenders(parent,x,y,z,n,spacing){
 const mesh=new T.InstancedMesh(rubber,fenderMaterial,n)
 for(let i=0;i<n;i++)mesh.setMatrixAt(i,new T.Matrix4().makeTranslation(x+i*spacing,y+.06*Math.cos(i*14),z))
 parent.add(mesh)
}
const portGlow=new T.MeshBasicMaterial({color:0xffce76})
function pierDetail(span,build,x,s){
 // A ticket booth set back from the landing, with a waiting area under the eaves.
 build(x,-2.25,s*21.64,7.47,2.58,1.16,0x395650)
 skin(span,boothPaint,x,-2.2,s*21.04,7.48,2.62,s>0?Math.PI:0)
 const beam=new T.Mesh(cube,portGlow)
 beam.scale.set(7.39,.083,.13);beam.position.set(x,-1,s*19.83);span.add(beam)
 fenders(span,x-3.3,-4.05,s*17.13,5,1.65)
 for(let i=-4;i<=4;i++){
  build(x+i*.98,-1.15,s*19.98,.94,.13,2.44,i%2?0x9c3522:0xffca7c,-.0,-s*.19)
  build(x+i*.98,-1.4,s*18.78,.94,.22,.08,i%2?0x9c3522:0xffca7c)
 }
 for(const d of [-1,1]){
  build(x+d*3.6,-2.29,s*20.96,.14,3,.16,0x693324)
  build(x+d*2.3,-3.04,s*19.67,1.83,.17,.43,0xb3743e)
  build(x+d*2.3,-3.3,s*19.67,1.58,.46,.26,0x592c22)
  build(x+d*3.31,-2.71,s*17.53,.11,1.64,.1,cream)
  build(x+d*2.37,-1.94,s*17.53,1.91,.095,.1,cream)
  build(x+d*1.44,-2.71,s*17.53,.11,1.64,.1,cream)
 }
 for(let i=0;i<4;i++)build(x,-3.64-i*.23,s*(17.37-i*.29),2.55,.2,.42,0x986a4b)
}
const cargo=[]
function cargoBarge(side){
 const ship=group(river),box=batch(ship,cube,225)
 box(0,.36,0,16.2,1.45,3.58,0x303c49)
 for(const s of [-1,1]){
  skin(ship,steelPaint,0,.44,s*1.8,16.2,1.27,s===1?0:Math.PI)
  fenders(ship,-7.52,.48,s*1.91,7,2.5)
  box(0,1.15,s*1.71,16.4,.12,.14,0xeaa147)
  box(-6.17,2.22,s*1.34,2.38,.58,.04,0x173643)
  for(let k=-1;k<=1;k++)box(-6.17+k*.75,2.23,s*1.39,.055,.62,.08,cream)
  box(6.2,.94,s*1.5,1.6,.27,.28,0x644839)
 }
 for(const d of [-1,1])box(8.32*d,.56,0,1.7,.93,3.51,0x273844,0,0,d*.39)
 box(-6.17,1.85,0,2.7,1.63,2.64,0xe2d6b7)
 box(-6.17,2.78,0,3.06,.18,2.94,0x176674)
 for(const d of [-1,1])box(-6.17+d*1.36,2.21,0,.07,.6,2.29,0x1c2c43)
 box(-7.75,1.98,1.13,.24,1.88,.22,0x3a3131)
 box(-7.75,2.77,1.13,.26,.19,.24,red)
 for(let j=0;j<3;j++){
  const x=-2.72+3.58*j,tint=(side===1?[0xaf432a,0x157077,0xbe8229]:[0x396997,0x9f3836,0x387572])[j]
  box(x,1.84,0,3.49,1.53,2.92,tint)
  for(const d of [-1,1]){
   for(const offset of [-1.19,-.21,.21,1.19])box(x+d*1.76,1.84,offset,.045,1.44,.048,0xd4b886)
   box(x+d*1.76,1.84,0,.048,1.42,.062,0x3a3332)
  }
  for(let k=-6;k<=6;k++)box(x+k*.249,1.84,0,.063,1.45,3,new T.Color(tint).multiplyScalar(.65))
  for(const d of [-1,1])box(x,1.84+d*.742,0,3.49,.07,3,0x303d46)
 }
 for(const end of [-1,1]){
  const cap=skin(ship,steelPaint,end*9.12,.57,0,3.55,1,end*Math.PI/2)
  cap.rotation.order='YXZ';cap.rotation.x=-.39
  box(8.23*end,1.31,0,1.75,.1,3.6,0xd99538,0,0,end*.39)
  for(const edge of [-1,1]){
   box(7.36*end,1.32,1.6*edge,.16,.67,.16,dark)
   box(7.36*end,1.62,1.6*edge,.23,.12,.19,cream)
  }
 }
 ship.rotation.y=side>0?0:Math.PI
 cargo.push({ship,side})
}
for(const s of [-1,1])cargoBarge(s)
function riverTraffic(){
 for(const {ship,side} of cargo){
  // Keep a clear channel through the middle. Wrap astern, outside camera range.
  ship.position.set(mod((side>0?47:38)+elapsed*side*2.35-river.position.x,304),-4.69+.044*Math.sin(elapsed*1.35),side*7.65)
  ship.rotation.x=.012*Math.sin(elapsed*1.71+side)
 }
}

// Recycle complete spans on a 64-unit grid. Only two spans have canal mouths.
const spans=[]
for(let i=-3;i<=3;i++){
 const span=group(river),build=batch(span,cube,268)
 const infill=group(span),solid=batch(infill,cube,18),north=group(span),northWall=batch(north,cube,18)
 spans.push({span,infill,north,i})
 build(0,-.47,0,15,.89,46,0x83787b)
 build(0,.016,0,.12,.02,46,cream)
 for(const s of [-1,1]){
  build(s*7.24,.14,0,.49,.27,47,cream)
  build(s*7.24,.84,0,.13,.13,47,brass)
  for(let z=-23;z<=23;z+=2)build(s*7.24,.48,z,.13,.8,.13,0x3d4551)
  function section(b,x,w){
   b(x,-2.45,s*23.6,w,5.46,1.3,0xb3987d)
   for(let k=1;k<=5;k++)b(x,-.85*k,s*22.94,w,.07,.08,0x715549)
  }
  section(build,11,22);section(build,53,22)
  section(s===1?solid:northWall,32,20)
  for(let x=2;x<64;x+=5){
   if(Math.abs(x-32)<=10)continue
   build(x,-2.22,s*22.87,.31,5.21,.4,0x705045)
   build(x,.45,s*22.87,.38,.14,.44,cream)
  }
  if((i+s+6)%3===0)paper(span,tags[(i+3)%4],s>0?52:12,-1.37,s*22.76,3.95,1.73,.09).rotation.y=s>0?Math.PI:0
  const x=s>0?16:49
  pierDetail(span,build,x,s)
  for(const dx of [-3.5,3.5])for(const dz of [17.8,21.95])build(x+dx,-4.59,s*dz,.34,2.35,.34,0x553127)
  build(x,-3.74,s*20.2,8.4,.45,5.9,0x7b4538)
  for(const side of [-1,1]){
   build(x+side*3.5,-2.61,s*18.2,.25,4.9,.25,0x543526)
   build(x+side*2,-.27,s*20.3,4.7,.26,6.1,0xd6592e,-side*.42)
  }
  build(x,.72,s*20.3,.17,.21,6.35,brass)
 }
}
// Express ferries travel in the outer lanes, with a different roof color per direction.
// Plastic handles rotate with the carrying hand. The bag hangs below the grip.
const shoppingBag=new T.SphereGeometry(.5,10,7)
const handles=new T.TorusGeometry(.085,.014,6,14)
const bagColors=[0xfff3d4,0xa7e2f9,0xffbaba].map(color=>new T.MeshLambertMaterial({color,transparent:true,opacity:.8,depthWrite:false}))
function carry(parent,i,x,y,z){
 const load=group(parent);load.position.set(x,y,z)
 const bag=new T.Mesh(shoppingBag,bagColors[i%3]);bag.position.y=-.28;bag.scale.set(.33,.42,.28);load.add(bag)
 for(const s of [-1,1]){
  const loop=new T.Mesh(handles,bag.material);loop.position.set(s*.045,-.102,0);loop.scale.y=1.5;loop.rotation.y=.65;load.add(loop)
 }
 return load
}
function passenger(i){
 const root=group(river),body=batch(root,cube,6),legs=[]
 const shirt=[0xff9931,0x2b96c2,0xe16372,0x44af74][i%4]
 body(0,1.07,0,.44,.65,.31,shirt)
 body(0,1.56,0,.32,.34,.33,0xc88452)
 body(0,1.71,0,.36,.18,.36,dark)
 for(const s of [-1,1]){
  body(s*.275,1.06,0,.105,.6,.17,0xc88452)
  const leg=group(root);leg.position.set(.12*s,.8,0)
  batch(leg,cube,1)(0,-.39,0,.17,.78,.22,dark);legs.push(leg)
 }
 if(i%2===0)carry(root,i,.37,.78,0)
 root.scale.setScalar(.88)
 return {root,legs}
}
let pierCam=false,portTime=0,marketCamera=false,marketSince=0
const ease=(n,a,b)=>T.MathUtils.smoothstep(n,a,b)
function routeFerry(service,time){
 const {side,ferry,plank,queue}=service
 const t=time+(side===1?0:11),trip=Math.floor(t/24),phase=t%24
 const origin=side===1?16:49
 const dock=origin+side*trip*64
 const tripX=dock+side*64*ease(phase,8,24)
 const offset=mod(dock-river.position.x,192)
 const open=ease(phase,.15,1)*(1-ease(phase,6.85,7.65))
 const moored=1-ease(phase,8,12)+ease(phase,20,24)
 // The aft opening sits 5.85 units behind the cabin center.
 ferry.position.set(mod(tripX+side*5.85-river.position.x,192),-4.65+Math.sin(t*2)*.04,side*(12.65+1.93*moored))
 ferry.rotation.x=.015*Math.sin(t*1.8)*(.9-.8*moored)
 plank.visible=open>.01
 plank.scale.z=1.98*open
 plank.position.set(offset,-3.52-.22*open,side*(17.79-.97*open))
 plank.rotation.x=-side*.225
 for(const [i,{root,legs}] of queue.entries()){
  const step=phase-1-i*1.32
  const path=ease(step,0,2.75),into=ease(step,2.1,2.97)
  // Riders enter the aft door, then disappear inside. Queue reforms at the next stop.
  const next=phase>9
  root.visible=next||step<2.94
  const f=next?0:path
  const line=i*side*.57
  root.position.set(mod(dock+(next?side*64:0)-river.position.x,192)+line*(1-ease(f,0,.32))+side*(next?0:into)*.89,
   -3.51-.435*ease(f,.25,.81),side*(18.82+i*.29-(4.17+i*.29)*f))
  root.rotation.y=(side>0?0:Math.PI)-(next?0:into)*Math.PI/2
  for(let k=0;k<2;k++)legs[k].rotation.x=!next&&step>0&&step<2.94?(k?1:-1)*Math.sin(step*11)*.55:0
 }
}

const boats=[]
const cabinPaint=new T.MeshBasicMaterial({map:loadSurface(ferryURL)})
const ringPaint=new T.MeshPhongMaterial({color:0xff5018,shininess:30})
const ringShape=new T.TorusGeometry(.246,.067,8,20)
for(const side of [-1,1]){
 const ferry=group(river),boat=batch(ferry,cube,100)
 const roofColor=side>0?0xe14920:0x11827e
 const ivory=0xffefcb,glass=0x203b4b
 boat(-.44,.18,0,12.4,.78,2.74,0x193949)
 boat(-.44,.52,0,12.44,.36,2.8,ivory)
 boat(-.44,.365,0,12.48,.127,2.84,roofColor)
 boat(-.65,1.46,0,8.9,1.56,2.46,ivory)
 boat(-.8,2.27,0,9.47,.17,2.93,roofColor)
 boat(-.8,2.39,0,9.21,.12,2.63,ivory)
 for(let i=0;i<3;i++)boat(-3.4+i*2.8,2.54,0,1.4,.16,1.1,0x8da0a4)
 // Tapered bow and raised wheelhouse
 const bow=new T.Shape()
 bow.moveTo(5.7,-1.38);bow.quadraticCurveTo(7,-1.2,7.98,0);bow.quadraticCurveTo(7,1.2,5.7,1.38);bow.closePath()
 const nose=new T.Mesh(new T.ExtrudeGeometry(bow,{depth:.76,bevelEnabled:false}),new T.MeshPhongMaterial({color:ivory}))
 nose.rotation.x=-Math.PI/2;nose.position.y=-.06;ferry.add(nose)
 boat(4.61,1.6,0,1.76,1.82,2.26,ivory)
 boat(4.7,1.91,0,1.67,.86,2.31,glass)
 boat(4.66,2.54,0,2.23,.15,2.62,roofColor)
 boat(5.56,1.92,0,.07,.86,2.22,glass)
 boat(5.61,1.92,0,.054,.89,.06,ivory)
 boat(4.11,2.94,0,.055,.78,.055,dark)
 for(let k=0;k<5;k++)boat(3.8,3.22-k*.073,0,.56,.076,.04,[red,cream,0x214d8e,cream,red][k])
 for(const s of [-1,1]){
  skin(ferry,cabinPaint,-.65,1.51,s*1.246,8.91,1.37,s>0?0:Math.PI)
  fenders(ferry,-5.96,.42,s*1.46,6,2.21)
  boat(-.7,.82,s*1.26,9,.125,.052,roofColor)
  boat(-.7,2.17,s*1.26,9.18,.065,.08,brass)
  for(const x of [-6.36,-5.62,5.65,6.28,6.91]){
   const z=x<6?1.27:1.27-(x-6)*.59
   boat(x,1.026,s*z,.052,.72,.052,ivory)
  }
  boat(6.25,1.39,s*1.01,1.58,.054,.054,ivory,0,0,s*.39)
  if(s<0)boat(-5.76,1.39,s*1.27,1.38,.055,.055,ivory)
  const ring=new T.Mesh(ringShape,ringPaint)
  ring.position.set(-4.52,1.15,s*1.38);ferry.add(ring)
  boat(-4.52,1.15,s*1.38,.074,.62,.11,cream)
  boat(-5.14,1.6,s*.59,.05,.91,.91,glass)
  boat(-6.57,1.05,s*.95,.065,.78,.075,ivory)
  boat(-6.67,.52,s*.91,.09,.17,.34,s===1?red:cream)
 }
 boat(-6.57,1.4,0,.075,.05,2.58,ivory)
 ferry.position.z=side*13;ferry.rotation.y=side>0?0:Math.PI
 const plank=new T.Mesh(cube,new T.MeshLambertMaterial({color:0xc6ac72}));river.add(plank)
 plank.scale.set(1.13,.105,1);plank.visible=false
 boats.push({ferry,side,plank,queue:[0,1,2].map(i=>passenger(i+(side>0?1:0)))})
}

const temple=group(scene);temple.position.set(32,0,-32)
const stone=0xf6dfbc,trim=0xae8157
const tiers=batch(temple,new T.CylinderGeometry(.455,.5,1,12),470),walls=batch(temple,cube,850)
walls(0,.13,0,49,.26,49,0xc1a284)
function prang(x,z,scale){
 function ring(y,r,h,col){tiers(x,y*scale,z,r*2*scale,h*scale,r*2*scale,col)}
 for(let k=0;k<27;k++){
  const y=1+k*1.14,r=1.8+9.6*Math.pow(1-k/27,3)-.04*Math.max(0,k-20)
  ring(y,r,1.23,stone);ring(y+.48,r+.09,.18,k%3?trim:jade)
  if(k%2===0)for(let a=0;a<10;a++){
   const phi=a*Math.PI/5
   walls(x+Math.cos(phi)*r*scale,y*scale,z+Math.sin(phi)*r*scale,.41*scale,.84*scale,.41*scale,k%4?brass:0xfff1d6,0,0,-phi)
  }
 }
 for(let k=0;k<9;k++)ring(31.45+k*.48,1.45/(1+k*.62),.56,brass)
 ring(36,.1,2.8,brass)
}
prang(0,0,1)
for(const x of [-15,15])for(const z of [-15,15])prang(x,z,.49)
for(const x of [-20,20]){
 walls(x,2,0,6,3.6,17,stone)
 for(const s of [-1,1]){
  walls(x+s*2,5,0,5.2,.42,20,0xbf4525,-s*.62)
  walls(x+s*4,3.57,0,.25,.4,20,brass)
 }
}
// A compressed royal precinct on the east bank, with a clear sightline from the river.
const palace=group(scene)
palace.position.set(96,0,-160)
const masonry=batch(palace,cube,1150),gilded=batch(palace,round,560)
const porcelain=0xfff2db,ochre=0xffaa21,emerald=0x006e53,terracotta=0xb7301a
masonry(0,.12,0,49,.24,49,0x639347)
for(const s of [-1,1]){
 masonry(0,1.24,s*23.6,47,2.46,.62,porcelain)
 masonry(s*23.6,1.24,0,.62,2.46,47,porcelain)
 for(let k=-23;k<=23;k++){
  masonry(k,2.65,s*23.6,.71,.51,.6,porcelain)
  masonry(s*23.6,2.65,k,.6,.51,.71,porcelain)
 }
}
function finial(x,y,z,h){
 for(let k=0;k<10;k++){
  const f=1-k/10
  gilded(x,y+h*(k+.5)/10,z,h*.43*f*f+.09,h*.108,h*.43*f*f+.09,k%2?ochre:brass)
 }
}
function thaiRoof(x,y,z,w,d,layers){
 for(let tier=0;tier<layers;tier++){
  const width=w*(1-.17*tier),depth=d-tier*1.35,base=y+tier*1.47
  for(const s of [-1,1]){
   for(let band=0;band<5;band++){
    const along=(band+.5)*width/10
    masonry(x+s*along,base+(width*.5-along)*.87,z,width*.139,.23,depth,band===4?brass:band===3?emerald:terracotta,-s*.716)
   }
   for(const end of [-1,1]){
    masonry(x+s*width*.25,base+width*.217,z+end*depth*.5,width*.68,.24,.24,brass,-s*.716)
    masonry(x+s*width*.51,base+.34,z+end*depth*.5,.16,1.17,.18,brass,-s*.52)
   }
  }
  masonry(x,base+width*.435,z,.22,.21,depth+.32,brass)
  for(const end of [-1,1])finial(x,base+width*.43,z+end*depth*.5,1.8)
 }
}
// Chakri-inspired throne hall with three spired pavilions.
masonry(-10,5.7,-4,23,11.1,16,porcelain)
for(const h of [1,5.9,10.9])masonry(-10,h,-4,24,.38,16.66,0xe4bf83)
for(let i=-5;i<=5;i++)for(const h of [3.55,8.22]){
 masonry(-10+i*1.99,h,4.12,1.12,3.17,.31,0x124544)
 masonry(-10+i*1.99,h+1.69,4.29,1.37,.18,.43,brass)
 masonry(-10+i*1.99+.88,h,4.31,.24,4.6,.38,porcelain)
}
for(const offset of [-8,0,8]){
 const h=offset===0?14.5:11.7
 masonry(-10+offset,h*.5,5,6.63,h,4,porcelain)
 for(const sx of [-2,0,2])masonry(-10+offset+sx,h-2.88,7.12,1.14,3.81,.31,emerald)
 thaiRoof(-10+offset,h,3,8.4,11,3)
 finial(-10+offset,h+5.1,3,offset===0?12:8)
}
// Wat Phra Kaew ordination hall and stepped bell-shaped Phra Sri Rattana Chedi.
masonry(15,4.6,8,11,8.7,17,porcelain)
for(let i=-2;i<=2;i++){
 masonry(15+2*i,5.14,16.63,1.4,5.9,.23,terracotta)
 gilded(15+2*i,5.3,17.6,.41,7.64,.41,brass)
}
thaiRoof(15,9,8,14,21,3)
for(let i=0;i<9;i++){
 const width=12.85-i*1.47
 masonry(15,9.17+i*.62,18.5,width,.64,.18,i%2?0x04705b:0x0e5240)
 for(const sign of [-1,1])masonry(15+sign*width*.46,9.17+i*.62,18.64,.45,.42,.1,brass,.78)
}
for(let i=0;i<4;i++){
 const w=1+i*.54
 masonry(15,10.15+i*.71,18.76,w,w,.16,i%2?brass:0xc28318,.785)
}
for(const x of [-18,-10,-2]){
 const h=x===-10?14.5:11.7
 for(let i=0;i<5;i++)masonry(x,h+.4+i*.6,8.53,7.1-i*1.41,.63,.18,i%2?brass:emerald)
 for(const side of [-1,1])gilded(x+side*3.04,h*.49,7.23,.39,h,.39,brass)
}
for(let k=0;k<13;k++){
 const r=7.9-k*.23
 gilded(10,1+k*.69,-9,r*2,.78,r*2,k%3?brass:ochre)
}
const bellProfile=[[5.45,9],[5.2,10.6],[4.3,12],[4.15,14],[3.7,16],[2.73,18],[1.8,19],[1.65,20]].map(([r,y])=>new T.Vector2(r,y))
const bell=new T.Mesh(new T.LatheGeometry(bellProfile,32),new T.MeshPhongMaterial({color:0xffc124,emissive:0x7a3903,side:T.DoubleSide,shininess:28}))
bell.position.set(10,0,-9);palace.add(bell)
finial(10,19.65,-9,12)
for(let i=0;i<6;i++)gilded(10,19.7+i*.51,-9,6-i*.54,.19,6-i*.54,brass)
for(const x of [-19,0,20]){
 masonry(x,3.02,23.6,4.5,5.9,1.74,porcelain)
 masonry(x,2.43,24.52,2.78,4.65,.13,terracotta)
 thaiRoof(x,6,23.6,5.25,3,2)
}
const leafy=new T.IcosahedronGeometry(.5,1)
function grove(parent,count){
 const stems=batch(parent,round,count*2),crowns=batch(parent,leafy,count*7)
 return (x,y,z,h,k)=>{
  stems(x,y+.33*h,z,h*.078,.68*h,h*.078,0x71513b)
  for(let i=0;i<6;i++){
   const a=k+i*2.4,r=i?.197*h:0
   crowns(x+r*Math.sin(a),y+h*(i?.68+.07*Math.cos(a):.86),z+r*Math.cos(a),h*.47,h*.39,h*.45,
    [0x337842,0x7ba839,0x216244,0x448645,0x587f2a,0x80ac50][(i+k)%6])
  }
  if(k%5===0)crowns(x,y+h*.58,z+h*.18,.39*h,.17*h,.3*h,0xed6e89)
 }
}
// The local river runs along X. Positive X is upstream, negative Z is the east bank.
const watPho=group(scene)
watPho.position.set(32,0,-160)
const stucco=batch(watPho,cube,470)
const mosaic=batch(watPho,new T.CylinderGeometry(.445,.5,1,12),310)
stucco(0,.14,0,49,.28,49,0xcbb888)
for(const s of [-1,1]){
 stucco(0,1.36,s*23,46,2.7,.52,porcelain)
 stucco(s*23,1.36,0,.52,2.7,46,porcelain)
 stucco(0,2.74,s*23,46,.23,.75,terracotta)
 stucco(s*23,2.74,0,.75,.23,46,terracotta)
}
// Four Phra Maha Chedi with patterned glazed courses and narrow gilt crowns.
const tileColors=[0x126550,0xfff3d8,0xf1af29,0x2863af]
for(let i=0;i<4;i++){
 const x=(i-1.5)*10.65,z=i%2?3:-3.5,glaze=tileColors[i]
 for(let j=0;j<5;j++){
  const w=9.8-.69*j
  stucco(x,.69+j*.72,z,w,.74,w,j%2?glaze:porcelain)
 }
 for(let j=0;j<21;j++){
  const w=1.64+5.75*Math.pow(1-j/21,1.65)
  const y=4.35+j*.81
  mosaic(x,y,z,w,.84,w,glaze)
  mosaic(x,y+.34,z,w+.15,.13,w+.15,j%3===0?brass:0xffdfb1)
  if(j%3===0)for(let n=0;n<8;n++){
   const a=n*Math.PI/4
   stucco(x+Math.sin(a)*w*.47,y,z+Math.cos(a)*w*.47,.32,.32,.32,n%2?brass:0xf85936,.785)
  }
 }
 for(let j=0;j<16;j++){
  const w=.13+1.57*(1-j/16)
  mosaic(x,21.18+j*.49,z,w,.51,w,j%2===0?brass:glaze)
 }
 mosaic(x,29.62,z,.16,1.64,.16,ochre)
}
// Tiled hall and sheltered entrances facing the water.
stucco(0,4.4,-15,41,8.45,10,porcelain)
for(let x=-19;x<=19;x+=3.8)stucco(x,4.55,-9.96,1.55,5.85,.28,terracotta)
for(let j=0;j<3;j++)for(const s of [-1,1]){
 const d=8-j*1.74
 stucco(0,9.4+1.43*j,-15+d*s*.405,44-2*j,.39,d,j===1?emerald:terracotta,0,.59*s)
 stucco(0,9.55+1.43*j-d*.27,-15+d*s*.82,44-2*j,.18,.26,brass)
}
for(const x of [-16,0,16]){
 stucco(x,2.46,23,5.7,4.9,1.99,porcelain)
 stucco(x,2.13,24.04,3.02,4.27,.12,0x72201e)
 for(const s of [-1,1])for(let j=0;j<2;j++){
  stucco(x+1.67*s,5.3+.91*j,23,4.1,.32,3.6,j?emerald:terracotta,-s*.48)
  stucco(x+3.43*s,4.54+.91*j,23,.22,.26,3.94,brass)
 }
}
const phoTrees=grove(watPho,12)
for(let i=0;i<10;i++)phoTrees(-21+i*4.67,.25,16,3.4+Math.sin(i)*.72,i)

const royalTree=grove(palace,32)
for(let k=0;k<14;k++)for(const side of [-1,1])royalTree(-21+k*3.2,0,side*20,3+2*Math.abs(Math.sin(k)),k)
const streetTrees=grove(scene,66)
for(const x of [-64,0,64]){
 for(const z of [-51,-39,-25,-12,14,26,38,52]){
  for(const side of [-1,1]){
   if(x===64&&z<0||x===0&&Math.abs(z-12)<4&&side<0)continue
   streetTrees(x+side*8.4,.12,z,4.25+Math.abs(Math.sin(z))*1.75,Math.abs(x+z))
  }
 }
}
const park=group(scene);park.position.set(-32,0,-160)
const turf=batch(park,cube,6),parkTree=grove(park,100)
turf(0,.13,0,49,.26,49,0x76a743)
for(const s of [-1,1])turf(0,.28,s*11,48,.09,2.4,0xd3b486)
turf(0,.28,0,2.4,.09,48,0xd3b486)
for(let k=0;k<96;k++){
 const x=21*Math.sin(3.42*k),z=21*Math.cos(2.21*k)
 if(Math.abs(x)>2&&Math.abs(Math.abs(z)-11)>1.85)parkTree(x,.22,z,4+6*Math.abs(Math.sin(k*3.27)),k)
}
const gardenIsles=[]
for(const {span,infill,north,i} of spans){
 const tree=grove(span,22)
 for(let k=0;k<6;k++)for(const s of [-1,1]){
  const x=10+8.65*k
  if(s===-1&&i===1&&k>0&&k<5)continue
  if(s===1&&k>1&&k<4)continue
  tree(x,0,23.55*s,3.4+Math.abs(Math.sin(k+i))*3,k+4+i)
 }
 const isle=group(span),soil=batch(isle,leafy,8),mangrove=grove(isle,8)
 const s=i%2===0?1:-1
 isle.position.set(s===1?42:22,-4.85,s*18.82)
 soil(0,.07,0,16,1.6,5.85,0x856039)
 soil(0,.4,0,15.8,1.24,5.7,0x75993b)
 for(let k=0;k<7;k++)mangrove((k-3)*1.99,.59,Math.cos(k),2.5+Math.abs(Math.sin(k+i))*2.83,k)
 gardenIsles.push({isle,span,s})
}

const routeLabel=document.querySelector('footer small')
function riverfront(){
 river.position.x=Math.round(pos.x/64)*64
 for(const {span,infill,north,i} of spans){
  span.position.x=mod(i*64-river.position.x,448)
  infill.visible=!canals.includes(river.position.x+span.position.x+32)
  north.visible=!northCanals.includes(river.position.x+span.position.x+32)
 }
 for(const {isle,span,s} of gardenIsles){
  const x=river.position.x+span.position.x
  isle.visible=!(s<0?northCanals:canals).includes(x+32)
 }
 ripple.value=elapsed
 riverTraffic()
 for(const service of boats)routeFerry(service,portTime)
 const royalView=Math.abs(pos.x-96)<28&&pos.z<-78&&pos.z>-192
 const nearRiver=Math.abs(pos.z+96)<36
 const byTemples=Math.abs(pos.x-32)<25&&Math.abs(pos.z+96)<33
 const eastFacing=cruise&&circuitDistance!==null?pos.x>=32:Math.cos(angle)>=0
 routeLabel.textContent=byTemples?(eastFacing?"WAT PHO  /  EAST BANK":"WAT ARUN  /  WEST BANK"):royalView?"GRAND PALACE  /  WAT PHRA KAEW":afloat?"CHAO PHRAYA  /  LONG-TAIL":nearRiver?'CHAO PHRAYA  /  RIVER':Math.abs(pos.x)<16&&Math.abs(pos.z+19)<27?'YAOWARAT  /  CHINATOWN':'BANGKOK  /  17:45'
 for(const {person} of walkers)person.visible=Math.abs(person.position.z+96)>23.5
}

const tuk=group(scene),cab=group(tuk),b=batch(cab,cube,130),wheel=batch(tuk,round,24)
function shadow(parent,w,d){
 const s=new T.Mesh(plane,new T.MeshBasicMaterial({color:0x170f26,transparent:true,opacity:.61}))
 s.rotation.x=-Math.PI/2;s.scale.set(w,d,1);s.position.set(-.14,.028,.15);parent.add(s)
}
shadow(tuk,1.92,3.45)
for(const x of [-.79,.79,0]){
 const z=x?1:-1.22
 wheel(x,.36,z,.7,.24,.7,0x161526,Math.PI/2)
 wheel(x,.36,z,.4,.26,.4,cream,Math.PI/2)
 wheel(x,.36,z,.22,.28,.22,dark,Math.PI/2)
}
b(0,.55,.29,1.57,.34,2.35,blue)
b(0,.84,1.37,1.68,.65,.23,blue)
b(0,1.14,1.39,1.7,.27,.24,0x6c231b)
b(0,.43,1.56,1.8,.12,.15,0xccc4b4)
b(0,.74,1.52,.62,.22,.05,gold)
b(0,1.29,1.31,1.6,.23,.21,0x943326)

b(0,1,-1.07,1.25,.88,.28,blue,0,.18)
b(0,1.42,-1.14,1.4,.09,.25,gold)
for(const s of [-1,1]){
 for(const z of [1.37,-.22,-1.12])b(s*.8,1.38,z,.065,1.25,.065,0xb5aa9c)
 b(s*.85,.78,.85,.14,.25,1.22,blue)
 b(s*.86,.92,.85,.13,.06,1.22,gold)

 b(s*.97,1.48,-1,.09,.1,.52,dark)
 b(s*1.08,1.56,-1.2,.25,.23,.1,0x393446)
}
const chrome=new T.MeshPhongMaterial({color:0xabb7bf,specular:0xffffff,shininess:28})
function part(geometry,material,x,y,z){
 const o=new T.Mesh(geometry,material);o.position.set(x,y,z);cab.add(o);return o
}
const textile=new T.MeshPhongMaterial({color:0x262737,side:T.DoubleSide,shininess:12})
const canopy=new T.CylinderGeometry(1,1,2.92,36,1,false,0,Math.PI)
const roof=part(canopy,textile,0,1.99,.15);roof.rotation.x=Math.PI/2;roof.rotation.y=Math.PI/2
roof.scale.set(.31,1,.94)
function tube(points,r=.017,mat=chrome){
 const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
 part(new T.TubeGeometry(curve,24,r,8,false),mat,0,0,0)
}
for(const z of [1.61,-1.31]){
 tube(Array.from({length:21},(_,i)=>[.94*Math.cos(i*Math.PI/20),1.99+.31*Math.sin(i*Math.PI/20),z]))
 tube([[-.94,1.99,z],[.94,1.99,z]],.022)
}
for(const s of [-1,1]){
 tube([[.83*s,.53,1.56],[.85*s,1.48,1.55],[.82*s,1.98,1.54]])
 tube([[s*.84,1.02,1.56],[s*.47,1.23,1.56],[s*.21,1.04,1.56],[0,1.17,1.56]],.012)
 for(let i=0;i<2;i++){
 const x=s*(.52+i*.195)
 const ring=part(new T.CylinderGeometry(.098,.098,.065,24),chrome,x,.82,1.525);ring.rotation.x=Math.PI/2
 const lens=part(new T.SphereGeometry(.081,20,12),new T.MeshPhongMaterial({color:i?gold:red,emissive:i?0xee5500:0xe00b00}),x,.82,1.56)
 lens.scale.z=.51
 }
}
for(const y of [.49,.99,1.13,1.25])tube([[-.86,y,1.54],[0,y,1.57],[.86,y,1.54]],y===.49?.046:.014)
const beads=batch(cab,new T.SphereGeometry(.5,12,9),40)
for(let i=0;i<14;i++)beads(.072*Math.sin(i*.48),1.23-i*.016,1.59,.047,.05,.044,i%4?gold:0xff6622)
for(const [x,y,z,color] of [[0,1.68,-.63,dark],[-.37,1.57,.98,0xf87823],[.34,1.69,.98,0xc7ac88]]){
 beads(x,y-.43,z,.62,.72,.43,color)
 beads(x,y,z,.357,.414,.36,0xa76743)
 beads(x,y+.061,z+.033,.382,.36,.36,x>0?0xcfc5b5:0x221917)
}
tube([[.39,1.36,1.1],[.19,1.45,1.22],[-.09,1.42,1.24],[-.62,1.408,1.28]],.074,new T.MeshPhongMaterial({color:0xbf8356}))

const badge=document.createElement('canvas');badge.width=256;badge.height=90
const pen=badge.getContext('2d');pen.fillStyle='#ffbe3f';pen.fillRect(0,0,256,90);pen.fillStyle='#251c2c';pen.font='bold 60px monospace';pen.fillText('PJ  01',17,68)
const tag=new T.CanvasTexture(badge);tag.colorSpace=T.SRGBColorSpace
const plate=new T.Mesh(plane,new T.MeshBasicMaterial({map:tag}));plate.position.set(0,.74,1.552);plate.scale.set(.62,.22,1);cab.add(plate)
// Cross-town viaducts and two opposing electric trains.
const viaduct=group(scene),rail=batch(viaduct,cube,220)
const cement=0xa59488,indigo=0x1a3768,glazing=0x172638
rail(0,8.54,0,450,1.03,6.4,cement)
for(const s of [-1,1]){
 rail(0,9.22,s*3.12,450,.51,.19,0xcdbaa7)
 for(const offset of [-.69,.69])rail(0,9.13,s*1.5+offset,450,.14,.12,glazing)
}
for(let m=-4;m<4;m++)for(const dx of [15,32,49]){
 const x=64*m+dx
 for(const s of [-1,1]){
  rail(x,3.88,s*7.38,.9,7.76,.78,cement)
  rail(x,6.8,s*5.84,.89,.85,4.6,cement,0,s*-.61)
 }
 rail(x,8.03,0,1.21,.78,15.6,cement)
}
const trains=[]
for(const side of [-1,1]){
 const train=group(viaduct),carriage=batch(train,cube,240)
 for(let k=-1;k<=1;k++){
  const x=12.4*k
  carriage(x,10.72,0,12.1,2.88,2.59,0xfff9ed)
  carriage(x,12.23,0,10,.21,2,0x878990)
  carriage(x,10.96,0,12.14,1.33,2.62,indigo)
  carriage(x,9.89,0,12.16,.37,2.67,indigo)
  carriage(x,10.17,0,12.16,.16,2.67,red)
  for(let j=-4;j<=4;j++){
   const door=Math.abs(j)===3||j===0
   if(door)carriage(x+j*1.3,10.63,0,1.16,2.31,2.69,0xdeebe9)
   carriage(x+j*1.3,11.01,0,door?.92:1.16,1.05,2.7,glazing)
   if(door)carriage(x+j*1.3,10.61,0,.05,2.29,2.72,indigo)
  }
 }
 for(const s of [-1,1]){
  carriage(6.2*s,10.7,0,.32,2.75,2.42,dark)
  carriage(18.48*s,10.7,0,.23,2.55,2.45,red)
  carriage(18.62*s,11.14,0,.12,1.44,2.27,glazing)
  for(const lamp of [-1,1])carriage(18.62*s,10.09,lamp*.83,.16,.15,.42,cream)
 }
 trains.push({side,train})
}
function transit(){
 const avenue=Math.round(pos.z/192)*192
 viaduct.position.set(Math.round(pos.x/64)*64,0,avenue)
 for(const {side,train} of trains){
  train.position.set(mod(side*(elapsed*13-22)+(side<0?78:0)-viaduct.position.x,346),0,side*1.52)
 }
}
function cityBus(car,i){
 const bus=batch(car,cube,75),wheels=batch(car,round,8),color=i===4?0xe65831:0x00899d
 shadow(car,2.56,9.4)
 bus(0,1.87,0,2.42,2.94,9.16,0xfff2d7)
 bus(0,.92,0,2.48,1.01,9.24,color)
 bus(0,1.61,0,2.48,.11,9.22,color)
 bus(0,3.42,0,2.12,.18,6.48,0xc7c7c8)
 bus(0,2.33,0,2.49,1.15,9.25,glazing)
 for(let j=-3;j<=3;j++)bus(0,2.33,j*1.18,2.52,1.2,.12,cream)
 for(const s of [-1,1]){
  for(const z of [-3,3]){
   wheels(s*1.17,.52,z,1.02,.29,1.02,dark,Math.PI/2)
   wheels(s*1.18,.52,z,.57,.31,.57,cement,Math.PI/2)
  }
  bus(s*.88,.93,-4.64,.44,.27,.08,cream)
  bus(s*.99,.96,4.64,.22,.62,.08,red)
  bus(-1.26,1.8,s*1.95,.05,2.55,1.08,indigo)
 }
 bus(0,3.1,0,1.68,.33,9.27,0x21232f)
 for(let j=-3;j<=3;j++)bus(.18*j,3.11,0,.12,.18,9.29,gold)
}

// Each phase releases one axis. The other axis waits behind the crosswalk.
// Eased departures and arrivals keep the traffic separated during the handoff.
const phaseLength=6,cycle=2*phaseLength
function green(cross,time){
 const phase=time%cycle
 return cross?phase>=phaseLength:phase<phaseLength
}
function trafficAlong(cross,time){
 const tick=time+(cross?phaseLength:0)
 const progress=Math.min(1,(tick%cycle)/phaseLength)
 return 64*(Math.floor(tick/cycle)+progress*progress*(3-2*progress))
}
const signals=group(scene)
const lamps=[]
for(const cross of [false,true])for(const s of [-1,1]){
 const mast=group(signals)
 mast.position.set(cross?-s*9.7:s*7.08,0,cross?-s*7.08:-s*9.7)
 mast.rotation.y=(cross?Math.PI/2:0)+(s>0?Math.PI:0)
 const housing=batch(mast,cube,3)
 housing(0,1.94,0,.115,3.88,.115,glazing)
 housing(0,3.87,0,.73,1.59,.43,glazing)
 for(const go of [false,true]){
  const lamp=new T.Mesh(new T.SphereGeometry(1,12,8),new T.MeshBasicMaterial())
  lamp.scale.set(.245,.245,.09);lamp.position.set(0,go?3.54:4.2,.23)
  mast.add(lamp);lamps.push({lamp,cross,go})
 }
}
function updateSignals(){
 signals.position.set(Math.round(pos.x/64)*64,0,Math.round(pos.z/64)*64)
 for(const {lamp,cross,go} of lamps)lamp.material.color.setHex(green(cross,elapsed)===go?(go?0x28ff82:0xff3424):0x38313c)
}

const cars=[]
for(let i=0;i<8;i++){
 const car=group(scene)
 if(i===2||i===4){cityBus(car,i);cars.push(car);continue}
 const box=batch(car,cube,38),tire=batch(car,round,10)
 const taxi=i===0||i===5,suv=i===3||i===6
 const color=[0xff3687,0xfdeed9,0,0x23446a,0,0x168960,0xd55636,0xbec1d0][i]
 const height=suv?1.85:1.49
 shadow(car,2.05,4.4)
 box(0,.7,0,1.94,.7,4.23,color)
 box(0,1,-1.55,1.89,.16,.98,color,0,-.1)
 box(0,(height+1)/2,.15,1.77,height-1,2.19,glazing)
 box(0,(height+1)/2,-1.12,1.74,.13,Math.hypot(.54,height-1),glazing,0,-Math.atan2(height-1,.54))
 box(0,(height+1)/2,1.43,1.74,.14,Math.hypot(.42,height-1),glazing,0,Math.atan2(height-1,.42))
 box(0,height,.16,1.76,.1,2.26,taxi?gold:color)
 if(taxi)box(0,height+.13,-.22,.62,.2,.27,cream)
 box(0,.66,-2.13,1.04,.26,.055,dark)
 for(const s of [-1,1]){
  box(s*.89,(height+1)/2,.1,.04,height-1,.11,color)
  box(s*1.01,1.07,-.86,.18,.12,.15,color)
  box(s*.72,.85,2.12,.47,.19,.06,red);box(s*.72,.85,-2.12,.47,.19,.06,cream)
  for(const z of [-1.37,1.37]){
   tire(s*.95,.36,z,.72,.2,.72,dark,Math.PI/2)
   tire(s*.97,.36,z,.42,.19,.42,0xc1c5d3,Math.PI/2)
  }
 }
 cars.push(car)
}
const walkers=[],bikes=[]
for(let i=0;i<16;i++){
 const person=group(scene),body=batch(person,cube,9)
 const skin=[0xc67c51,0x995132,0xe3a071][i%3]
 body(0,1.11,0,.42,.63,.26,[red,blue,cream,gold][i%4])
 body(0,1.6,0,.31,.36,.31,skin);body(0,1.77,.02,.34,.16,.34,dark)
 const limbs=[]
 for(const s of [-1,1]){
 const leg=group(person),arm=group(person)
 leg.position.set(.115*s,.84,0);arm.position.set(.26*s,1.39,0)
 const foot=batch(leg,cube,2)
 foot(0,-.37,0,.18,.77,.21,dark);foot(0,-.76,-.05,.19,.13,.32,cream)
 batch(arm,cube,1)(0,-.29,0,.11,.61,.16,skin)
 limbs.push(leg,arm)
 }
 const bag=i%3===1?carry(limbs[3],Math.floor(i/3),.11,-.59,0):null
 walkers.push({person,limbs,bag})
}
for(let i=0;i<5;i++){
 const bike=group(scene),box=batch(bike,cube,26),tire=batch(bike,round,12)
 for(const z of [-.64,.64]){
 tire(0,.31,z,.61,.17,.61,dark,Math.PI/2)
 tire(0,.31,z,.36,.19,.36,cream,Math.PI/2)
 }
 box(0,.61,0,.46,.41,1.38,i%2?red:blue)
 const riders=[3,1,2,3,2][i]
 box(0,.81,.23,.45,.16,1.34,dark)
 for(let j=1;j<riders;j++){
  const z=.42*j-.03
  box(0,1.16,z,.45,.63,.35,j===1?0xfc7551:0x62e4dd)
  tire(0,1.63,z,.39,.39,.39,j===1?cream:red)
  for(const s of [-1,1]){
   box(s*.24,.77,z,.12,.52,.16,indigo)
   box(s*.25,1.28,z-.17,.1,.14,.45,0xdc9767)
  }
 }
 box(0,1.19,.08,.52,.72,.39,i%2?gold:0x0a948c,0,-.2)
 tire(0,1.73,-.06,.42,.44,.42,dark)
 box(0,1.08,-.62,.78,.08,.07,cream)
 for(const s of [-1,1])box(s*.29,1.19,-.31,.13,.14,.68,cream,0,-.32)
 box(0,.73,.94,.24,.13,.05,red)
 shadow(bike,.69,1.87);bikes.push(bike)
}
function neighborhood(){
 asphalt.position.set(pos.x,0,pos.z);sunset.position.set(pos.x+3,10,pos.z-80)
 const bx=Math.round(pos.x/64)*64,bz=Math.round(pos.z/64)*64
 walkers.forEach(({person,limbs,bag},i)=>{
 const side=i%2?1:-1,dir=i%4<2?1:-1,phase=elapsed*5+i
 const along=mod(i*17+dir*elapsed*1.22,80)
 const walk=32+Math.sign(along)*(19-Math.abs(Math.abs(along)-20)*.95)
 const away=side*(8.1+.23*(i%3))
 person.position.set(bx+away,.26+.021*Math.sin(phase*2),bz+walk-(i%8<4?64:0))
 person.rotation.y=dir*(Math.abs(along)<20?1:-1)>0?Math.PI:0
 limbs.forEach((l,k)=>l.rotation.x=Math.sin(phase)*([1,-1,-1,1][k])*.48)
 if(bag)bag.rotation.x=-limbs[3].rotation.x+Math.sin(phase-.6)*.19
 })
 bikes.forEach((bike,i)=>{
 const s=i%2?1:-1
 bike.position.set(bx+s*1.17,0,pos.z+mod(s*(trafficAlong(false,elapsed)-11+64*Math.floor(i/2))-pos.z,192))
 for(const [x,z] of circles)if(bx===x)bike.position.x+=s*2.45*Math.exp(-(((bike.position.z-z)/6)**2))
 bike.rotation.y=s>0?Math.PI:0
 })
}
// The boat uses the same heading and throttle as the tuk-tuk, but turns on water.
const longtail=group(scene),hull=batch(longtail,cube,120),details=batch(longtail,round,32)
const wood=0x803c20
hull(0,.18,0,1.44,.36,6.7,wood)
for(const s of [-1,1]){
 hull(.71*s,.48,0,.12,.5,6.82,wood,-s*.17)
 hull(.77*s,.72,0,.11,.09,6.86,gold)

 for(const z of [-2.1,.8])hull(s*.69,1.25,z,.043,1.36,.043,cream)
}
for(let k=-4;k<5;k++)hull(k*.19,1.94-.07*(k/4)**2,-.63,.195,.065,3.9,k%2?0x00788c:0xffb32e)
for(const z of [-2,-.6,.8,1.9])hull(0,.62,z,1.42,.09,.31,0xb36734)
for(const [x,y,z,color] of [[-.31,1.26,.8,0xf98d32],[.31,1.37,.8,cream],[.32,1.42,1.9,jade]]){
 hull(x,y-.38,z,.43,.54,.31,color)
 details(x,y,z,.35,.38,.35,0xad6542)
 details(x,y+.1,z,.38,.26,.38,color===cream?0xbab3a0:dark)
}
// A pivot-mounted long-tail diesel. Coordinates here are local to the swivel.
const motor=group(longtail),cast=batch(motor,cube,88),turned=batch(motor,round,90)
motor.position.set(0,.98,3.02)
const iron=0x252831,steel=0xa2aeb1,enamel=0xb72916
const casting=new T.MeshPhongMaterial({map:loadSurface(motorURL),color:0xb8b7bc,shininess:16})
const hose=new T.MeshPhongMaterial({color:0x141823})
const copper=new T.MeshPhongMaterial({color:0xcb743a,shininess:24})
function manifold(points,r,material){
 const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
 motor.add(new T.Mesh(new T.TubeGeometry(path,16,r,8,false),material))
}
hull(0,.66,3.04,1.42,.11,.79,iron)
details(0,.76,3,.44,.2,.44,steel)
cast(0,.11,0,.74,.58,1.06,iron)
skin(motor,casting,0,.115,.533,.74,.57)
for(const s of [-1,1]){
 skin(motor,casting,.373*s,.11,0,1.06,.54,Math.PI*s/2)
 cast(.34*s,.39,0,.095,.077,1.13,steel)
 for(let k=0;k<6;k++)turned(.33*s,.448,-.47+k*.19,.047,.046,.047,brass)
}
cast(0,.48,0,.63,.18,1.06,enamel)
for(let j=-2;j<=2;j++)cast(j*.104,.578,0,.038,.032,.97,0xee5a29)
turned(.13,.62,.29,.17,.08,.17,iron)
turned(.13,.671,.29,.145,.025,.145,brass)
for(let i=0;i<4;i++){
 const z=-.38+i*.25
 manifold([[-.36,.29,z],[-.49,.31,z],[-.57,.19,z],[-.57,.06,z+.09]],.052,chrome)
 manifold([[.33,.48,z],[.48,.42,z],[.49,.17,z],[.36,.08,z]],.022,copper)
}
manifold([[-.57,.06,-.31],[-.57,.06,.31],[-.58,.17,.59],[-.78,.34,.72]],.089,chrome)
turned(-.78,.34,.74,.215,.19,.215,steel,0,Math.PI/2)
turned(-.78,.34,.84,.163,.023,.163,iron,0,Math.PI/2)
turned(.56,.32,-.07,.29,.87,.29,iron,0,Math.PI/2)
for(const z of [-.38,.19,.35])turned(.56,.32,z,.31,.055,.31,steel,0,Math.PI/2)
manifold([[.03,.53,-.46],[.27,.72,-.49],[.52,.68,-.42],[.56,.36,-.41]],.058,hose)
manifold([[.4,-.12,-.29],[.72,-.17,.06],[.67,.07,.49],[.32,.13,.55]],.027,copper)
const flywheel=group(motor),rotor=batch(flywheel,round,16)
flywheel.position.set(0,.063,.62)
rotor(0,0,0,.53,.126,.53,iron,0,Math.PI/2)
rotor(0,0,.072,.46,.046,.46,steel,0,Math.PI/2)
rotor(0,0,.1,.38,.02,.38,enamel,0,Math.PI/2)
for(let j=0;j<6;j++)rotor(.133*Math.cos(j*Math.PI/3),.133*Math.sin(j*Math.PI/3),.12,.062,.028,.062,iron,0,Math.PI/2)
turned(0,.063,.78,.19,.2,.19,brass,0,Math.PI/2)
manifold([[0,.063,.85],[0,-.054,1.27],[0,-.98,4.36]],.05,chrome)
for(const x of [-.32,.32]){
 turned(x,.37,.582,.165,.099,.165,iron,0,Math.PI/2)
 turned(x,.37,.648,.105,.04,.105,brass,0,Math.PI/2)
}
manifold([[-.24,.04,.625],[-.397,.368,.625],[-.308,.45,.625],[.304,.45,.625],[.401,.364,.625],[.24,.04,.625]],.022,hose)

hull(0,1.29,-5.28,.13,1.37,.16,wood,0,-.15)
for(let k=0;k<6;k++)hull(0,1.55+k*.06,-5.32,.21,.065,.27,k%2?red:gold)
// Continuous planked sides taper to the high bow. The transom faces the chase camera.
for(const s of [-1,1]){
 const verts=[],uv=[],idx=[],railPoints=[]
 for(let j=0;j<=30;j++){
  const u=j/30,z=3.46-u*8.81,f=Math.max(0,(-z-3.3)/2.05)
  const width=.89*(1-f**1.17)
  railPoints.push(new T.Vector3(s*width,.741+f*f*.86,z))
  verts.push(s*Math.max(.01,width-.094),-.064+f*f*.84,z,s*width,.718+f*f*.86,z)
  uv.push(u*2,0,u*2,1)
  const a=j*2
  if(j)idx.push(a-2,a-1,a,a,a-1,a+1)
 }
 const side=new T.BufferGeometry()
 side.setIndex(idx);side.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 side.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 longtail.add(new T.Mesh(side,lacquer))
 const railCurve=new T.CatmullRomCurve3(railPoints)
 longtail.add(new T.Mesh(new T.TubeGeometry(railCurve,45,.046,8,false),new T.MeshPhongMaterial({color:0xffbd56})))
 hull(s*.82,.14,.04,.086,.089,6.9,0x03575d)
 for(let j=0;j<4;j++){
  hull(s*.91,.49,2.7-j*1.75,.064,.42,.1,0x694121)
 }
}
lacquer.map.wrapS=T.RepeatWrapping
skin(longtail,lacquer,0,.38,3.48,1.77,.78)
hull(0,.79,3.47,1.78,.067,.055,brass)
hull(0,.026,3.48,1.64,.078,.07,0x993726)
// Patterned valances and a garland near the canopy.
skin(longtail,lacquer,0,1.85,1.34,1.73,.26)
for(const s of [-1,1]){
 skin(longtail,lacquer,.853*s,1.84,-.63,3.93,.21,s*Math.PI/2)
 for(let i=0;i<8;i++)details(s*.714,1.69-i*.047,1.26,.084,.051,.084,i===7?red:gold)
 hull(s*.53,1.17,2.87,.077,.074,.96,0xa8aaa6)
 hull(s*.53,1.29,3.31,.095,.3,.085,0x22202c)
}
const wakeData={value:new T.Vector4(0,0,0,0)}
const headingData={value:new T.Vector2(0,1)}
water.material.uniforms.wakeData=wakeData
water.material.uniforms.headingData=headingData

const spray=new T.InstancedMesh(new T.SphereGeometry(.5,5,4),new T.MeshBasicMaterial({color:0xe1f9ec,transparent:true,opacity:.65,depthWrite:false}),130)
longtail.add(spray)
let sideView=false,engineView=false
const viewButton=$("#view")
function changeView(){
 if(marketCamera){marketCamera=false;viewButton.textContent='Side view';return}
 const next=sideView?2:engineView?0:1
 sideView=next===1;engineView=next===2
 viewButton.textContent=sideView?"Engine view":engineView?"Chase view":"Side view";viewButton.blur()
}
viewButton.onclick=changeView
let afloat=false,parked=[-3,-83,0]
const boarding=$('#board')
function boatMode(on){
 circuitDistance=null
 marketCamera=false
 keys.clear();speed=0;cruise=false
 sideView=engineView=false;viewButton.textContent="Side view"
 viewButton.hidden=!on;wakeData.value.z=0
 afloat=on;tuk.visible=!on;longtail.visible=on
 boarding.textContent=on?'Return to tuk-tuk':'Board long-tail'
 $('#hint').textContent=on?'WASD or arrows to pilot · Space to coast to a stop':'WASD or arrows to drive · Space to brake'
}
function board(){
 if(afloat){boatMode(false);pos.set(parked[0],0,parked[1]);angle=parked[2]}
 else{
  const atBridge=Math.abs(pos.z+96)<33
  parked=atBridge?[pos.x,pos.z,angle]:[-3,-83,0]
  start();boatMode(true)
  pos.set(Math.round(parked[0]/64)*64+21,0,-94)
  angle=-Math.PI/2;cruise=true
 }
 document.activeElement.blur()
}
boarding.onclick=board;$('#boat').onclick=board
function pilot(sx,cz,turn,deltaTime){
 longtail.visible=!marketCamera
 longtail.position.set(pos.x,-4.74+Math.sin(elapsed*3.4)*.055,pos.z)
 longtail.rotation.set(-.025*Math.sin(elapsed*2.75),angle,-turn*speed*.009+.019*Math.sin(elapsed*3),'YXZ')
 const strength=Math.min(1,Math.abs(speed)/8)
 motor.rotation.y=T.MathUtils.damp(motor.rotation.y,-turn*.24,9,deltaTime)
 motor.position.y=.98+Math.sin(elapsed*51)*(.003+strength*.006)
 flywheel.rotation.z=(flywheel.rotation.z+deltaTime*(4+strength*13))%(2*Math.PI)
 wakeData.value.set(pos.x,pos.z,strength,0)
 headingData.value.set(sx,cz)
 for(let i=0;i<130;i++){
  const f=(i*.618+elapsed*.71)%1
  dummy.position.set((i%2?1:-1)*(.68+f*2.5+.27*Math.sin(i*43)),.09+.12*Math.sin(i*51+f*4),2.4+f*10)
  dummy.scale.set(.24,.16,1.25).multiplyScalar(strength*(1-f))
  dummy.rotation.set(0,0,0);dummy.updateMatrix();spray.setMatrixAt(i,dummy.matrix)
 }
 spray.instanceMatrix.needsUpdate=true
 const behind=innerWidth<650?12:10
 const inCanal=Math.abs(pos.z+96)>16

 const camX=pos.x+sx*behind
 const clearance=T.MathUtils.smoothstep(Math.abs(mod(camX,64)),8.2,15)
 const camZ=inCanal?pos.z+cz*behind:T.MathUtils.clamp(pos.z+cz*behind,-112,-80)
 camera.position.set(camX,-1.23+(inCanal?0:clearance*1.22),camZ)
 camera.lookAt(pos.x-sx*5,-2.34,pos.z-cz*5-(inCanal?0:2*clearance))
 if(!engineView&&!sideView&&cruise&&circuitDistance!==null&&sx>.97&&Math.abs(pos.z+96)<2){
  // Look across the bow toward the two river landmarks only on the guided return.
  const west=pos.x<32
  const landmark=pos.x>64?96:west?21:43
  const blend=landmark===96?1-T.MathUtils.smoothstep(Math.abs(pos.x-96),7,24)
   :T.MathUtils.smoothstep(Math.abs(pos.x-32),0,8)*(1-T.MathUtils.smoothstep(Math.abs(pos.x-32),14,25))
  const yaw=blend*(west?-1.36:1.63)
  const range=innerWidth<650?13:12
  camera.position.set(pos.x+Math.cos(yaw)*range,-1.23+clearance*.38+blend*2.24,pos.z+Math.sin(yaw)*range)
  camera.position.y=Math.min(camera.position.y,-1.18+T.MathUtils.smoothstep(Math.abs(mod(camera.position.x,64)),7.7,11)*3)
  camera.lookAt(pos.x-Math.cos(yaw)*5+blend*(west?1.55:-1.7),-2.34+blend*(west?3.68:3.23),pos.z-Math.sin(yaw)*5)
 }
 if(!engineView&&!sideView&&!cruise&&(Math.abs(pos.x-96)<28||Math.abs(pos.x-32)<23)&&Math.abs(pos.z+96)<15&&Math.abs(cz)>.77){
  camera.position.y=2.15
  camera.lookAt(pos.x-sx*7,.97,pos.z-cz*7)
 }
 if(engineView){
  const dist=innerWidth<650?6.75:5.8
  const ex=pos.x+sx*dist+cz*1.05,ez=pos.z+cz*dist-sx*1.05
  camera.position.set(ex,-2.52,inCanal?ez:T.MathUtils.clamp(ez,-112,-80))
  camera.lookAt(pos.x+sx*2.85,-3.59,pos.z+cz*2.85)
 }
 if(sideView){
  const range=inCanal?6.6:innerWidth<650?11:8.5
  let dx=cz*range+sx*3,dz=-sx*range+cz*3
  if(inCanal?canalRadius(...localCanal(pos.x+dx,pos.z+dz))>7.4:Math.abs(pos.z+dz+96)>15.8){
   dx=-cz*range+sx*3;dz=sx*range+cz*3
  }
  if(!inCanal){
   for(const {ship} of cargo){
    if(Math.abs(pos.x+dx-river.position.x-ship.position.x)<10&&Math.abs(pos.z+dz-river.position.z-ship.position.z)<2.6){
     dx=cz*4+sx*7;dz=-sx*4+cz*7
    }
   }
  }
  camera.position.set(pos.x+dx,-1.55,inCanal?pos.z+dz:T.MathUtils.clamp(pos.z+dz,-111,-81))
  camera.lookAt(pos.x,-3.45,pos.z)
 }
 if(inCanal){
  const [x,z]=constrainView(camera.position.x,camera.position.z)
  camera.position.x=x;camera.position.z=z
  if(!sideView&&!engineView)camera.lookAt(pos.x-sx*5,-2.34,pos.z-cz*5)
 }
}

const market=group(scene);market.position.x=64
const stalls=batch(market,cube,1500),produce=batch(market,new T.SphereGeometry(.5,10,6),1200)
const names=['ชาไทย','ข้าวมันไก่','ผลไม้','หมูปิ้ง','ผัดไทย','ขนมหวาน','กาแฟ','ก๋วยเตี๋ยว']
const colors=[0xff6644,0xffb52e,0x11ac9a,0xf34376,0x4b84d9,0xaa5395]
function placard(name,i){
 const a=document.createElement('canvas');a.width=384;a.height=128
 const g=a.getContext('2d')
 g.fillStyle=['#a02924','#005857','#42234a','#123265'][i%4];g.fillRect(0,0,384,128)
 g.strokeStyle='#ffce57';g.lineWidth=6;g.strokeRect(5,5,374,118)
 g.textAlign='center';g.fillStyle='#fff6a1';g.font='bold 83px sans-serif';g.fillText(name,192,91,350)
 const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace
 return new T.MeshBasicMaterial({map})
}
const menus=names.map(placard)
const lampGeometry=new T.SphereGeometry(1,10,8)
const lampMaterial=new T.MeshBasicMaterial()
const bulbs=new T.InstancedMesh(lampGeometry,lampMaterial,256);bulbs.count=0;market.add(bulbs)
function lantern(x,y,z,size,color){
 dummy.position.set(x,y,z);dummy.rotation.set(0,0,0);dummy.scale.set(size,size*1.3,size);dummy.updateMatrix()
 bulbs.setMatrixAt(bulbs.count,dummy.matrix);bulbs.setColorAt(bulbs.count++,new T.Color(color))
}
const amber=new T.SpriteMaterial({map:halo,color:0xff9a41,blending:T.AdditiveBlending,transparent:true,depthWrite:false})

for(const s of [-1,1]){
 for(let i=0;i<15;i++){
 const z=-10.45-i*3.08,h=2.75+.16*(i%3),x=7.76*s,k=i+(s>0?3:0),color=colors[k%6]
 stalls(x,.86,z,.98,.88,2.93,color)
 stalls(x,1.33,z,1.07,.08,3,cream)
 for(const j of [-1,1]) {
 stalls(x,.32+h*.5,z+j*1.39,.061,h,.061,cream)
 stalls(x+s*1.55,.32+h*.5,z+j*1.39,.061,h,.061,dark)
 }
 for(let m=-3;m<=3;m++)stalls(x+s*.49,h+.41,z+m*.435,3.15,.11,.44,m%2?color:cream,s*.16)
 const panel=new T.Mesh(plane,menus[k%8]);panel.position.set(x-s*1.03,h-.04,z);panel.rotation.y=-s*1.24;panel.scale.set(2.35,.67,1);market.add(panel)
 lantern(x-s*.94,h-.44,z+1.13,.18,k%2?0xff532e:0xffcb62)
 const glowLight=new T.Sprite(amber);glowLight.scale.set(2.7,2.45,1);glowLight.position.set(x-s*.85,2.2,z);market.add(glowLight)
 // Trays of fruit, grill skewers, bottles and bowls.
 for(let m=0;m<8;m++){
 const pz=z-1.18+m*.33
 if(k%4===0){
 stalls(x,1.58,pz,.17,.42,.17,m%2?gold:0xee5643)
 stalls(x,1.83,pz,.087,.1,.087,cream)
 }else if(k%4===1){
 stalls(x,1.45,pz,.82,.05,.04,wood)
 for(let n=-1;n<=1;n++)produce(x+n*.18,1.52,pz,.2,.16,.2,0xea8633)
 }else if(k%4===2){
 for(let n=-1;n<=1;n++)produce(x+n*.25,1.53+.07*(n===0),pz,.27,.28,.28,[0xffb634,0xbbdb43,0xff654e][n+1])
 }else{
 produce(x,1.42,pz,.39,.24,.31,cream)
 produce(x,1.52,pz,.34,.11,.27,gold)
 }
 }
 const skin=[0xc77c50,0xf4b383,0x9e5730][k%3]
 const vx=x+.47*s
 stalls(vx,1.51,z,.43,.92,.58,colors[(k+2)%6])
 produce(vx,2.11,z,.4,.44,.39,skin)
 produce(vx,2.27,z,.47,.25,.46,dark)
 if(k%3===0)produce(vx,2.34,z,.68,.14,.66,gold)
 for(const j of [-1,1])stalls(vx-s*.27,1.71,z+j*.29,.56,.15,.15,skin,-.18*s)

 if(i%3!==0){
 const px=s*(6.15+.23*(k%3)),pz=z+.54
 for(const j of [-1,1])stalls(px,.39,pz+j*.13,.19,.78,.19,dark)
 stalls(px,1.09,pz,.37,.74,.5,colors[(k+3)%6])
 produce(px,1.65,pz,.37,.42,.39,skin)
 produce(px-s*.05,1.77,pz,.42,.31,.42,dark)
 stalls(px,1.04,pz+.39,.28,.42,.22,cream)
 }
 }
}
for(let i=0;i<7;i++){
 const z=-11-i*7
 for(let m=-9;m<=9;m++){
  const y=4.95+m*m*.019
  stalls(m*.86,y,z,.9,.034,.034,dark,m*.043)
  lantern(m*.86,y-.24,z,.15,(m+i)%2?0xff5334:0xffd368)
 }
}
const nightSky=sky.cloneNode(),ng=nightSky.getContext('2d'),g=ng.createLinearGradient(0,0,0,512)
g.addColorStop(0,'#080e32');g.addColorStop(.52,'#663c77');g.addColorStop(1,'#ffa077')
ng.fillStyle=g;ng.fillRect(0,0,8,512)
const duskTexture=new T.CanvasTexture(nightSky),dayTexture=scene.background
duskTexture.colorSpace=T.SRGBColorSpace
const marketLights=[]
for(let i=0;i<3;i++){
 const light=new T.PointLight(0xff9556,92,17,1.6)
 light.position.set(64,4,-14-i*17);scene.add(light);marketLights.push(light)
}
let night
function marketTime(on){
 if(night===on)return
 night=on;asphalt.material.uniforms.dusk.value=on?1:0;scene.background=on?duskTexture:dayTexture;sunset.visible=!on
 scene.fog.color.setHex(on?0x38264c:0xffc188);scene.fog.density=on?.019:.011
 sun.intensity=on?.45:2.1
 scene.children.find(o=>o.isHemisphereLight).intensity=on?.86:1.65
 for(const light of marketLights)light.visible=on
}
function updateMarket(){
 const here=Math.abs(pos.x-64)<20&&pos.z<2&&pos.z>-63
 marketTime(here)
 if(afloat&&Math.abs(pos.z+96)>16)routeLabel.textContent=pos.z<-96?'NORTH KHLONG  /  RIVER LOOP':'SOUTH KHLONG  /  RIVER LOOP' 
 if(here)routeLabel.textContent='NIGHT MARKET  /  19:30'
 for(const {person} of walkers)if(Math.abs(person.position.x-64)<11&&person.position.z<-8&&person.position.z>-56)person.visible=false
}

// Both banks use the same U-shaped waterway, rotated for the northern branch.
const canals=[-32,96]
const northCanals=[160,288]
function localCanal(x,z){
 const north=z < -96
 return north?[256-x,-192-z]:[x,z]
}
function canalRadius(x,z){
 if(z<128)return Math.abs(x-(x<32?-32:96))
 const dx=x-T.MathUtils.clamp(x,0,64)
 return Math.abs(Math.hypot(dx,z-128)-32)
}
function boatWater(x,z){
 return Math.abs(z+96)<15.8||canalRadius(...localCanal(x,z))<6.6
}
function constrainView(x,z){
 const [u,v]=localCanal(x,z)
 const center=T.MathUtils.clamp(u,0,64),dx=u-center,dz=Math.max(v-128,0)
 const length=Math.hypot(dx,dz)||1
 const r=T.MathUtils.clamp(length,25.4,38.6)/length
 const xx=center+dx*r,zz=Math.min(v,128)+dz*r
 return z < -96?[256-xx,-192-zz]:[xx,zz]
}
const canalDistrict=group(scene)
const curveBank=batch(canalDistrict,cube,1450)
const bankTrees=grove(canalDistrict,72)
const turnWater=water.clone()
turnWater.position.set(32,-4.8,146)
turnWater.scale.set(149,54,1)
canalDistrict.add(turnWater)
for(const side of [-1,1]){
 const r=32+side*10.06
 for(const cx of [0,64]){
  const dir=cx===0?-1:1
  for(let j=0;j<32;j++){
   const a=Math.PI*(j+.5)/64
   const x=cx+dir*r*Math.cos(a),z=128+r*Math.sin(a)
   curveBank(x,-2.29,z,.53,5.62,r*.052,0x715042,-0,0,-dir*a)
   curveBank(x,.46,z,.62,.22,r*.053,0xd1ac79,0,0,-dir*a)
   for(const y of [-1,-2.3,-3.6]){
    curveBank(x-dir*side*.25*Math.cos(a),y,z-side*.25*Math.sin(a),.12,.1,r*.052,0xa6825b,0,0,-dir*a)
   }
   if(j%4===0){
    curveBank(x-dir*side*.32*Math.cos(a),-2.13,z-side*.32*Math.sin(a),.34,5.99,.38,0x513529)
    curveBank(x-dir*side*.32*Math.cos(a),.62,z-side*.32*Math.sin(a),.39,.32,.39,cream)
   }
   if(j%4===1){
    const g=r+side*3.75
    bankTrees(cx+dir*g*Math.cos(a),0,128+g*Math.sin(a),4.8+j%4,j)
   }
  }
 }
 curveBank(32,-2.29,128+r,64,5.62,.49,0x715042)
 curveBank(32,.46,128+r,64,.22,.58,0xd1ac79)
 for(const y of [-1,-2.3,-3.6])curveBank(32,y,128+r-side*.24,64,.1,.14,0xa6825b)
 for(let x=0;x<=64;x+=4){
  curveBank(x,-2.13,128+r-side*.32,.32,5.99,.38,0x513529)
  curveBank(x,.62,128+r-side*.32,.37,.32,.39,cream)
 }
 for(let j=0;j<8;j++)bankTrees(12+j*5.7,0,128+r+side*3.4,4+j%3,j+8)
 for(const x of [0,64]){
  curveBank(x,-.46,160,15,.9,21,cement)
  curveBank(x+side*7.35,.58,160,.18,.14,21,brass)
  for(let k=-10;k<=10;k+=2)curveBank(x+side*7.35,.37,160+k,.14,.75,.15,cement)
 }
}
// Distances along a closed cruise path. Each bend shares its tangent
// with the straight before and after it, including both river entrances.
const legs=[]
let circuitLength=0,circuitDistance=null
function segment(length,point){
 legs.push({start:circuitLength,length,point});circuitLength+=length
}
function line(x,z,u,v){segment(Math.hypot(u-x,v-z),t=>[x+(u-x)*t,z+(v-z)*t])}
function arc(x,z,r,a,b){segment(r*Math.abs(b-a),t=>{
 const theta=a+t*(b-a)
 return [x+r*Math.cos(theta),z+r*Math.sin(theta)]
})}
const halfPI=Math.PI/2
line(-32,-84,-32,128)
arc(0,128,32,Math.PI,halfPI)
line(0,160,64,160)
arc(64,128,32,halfPI,0)
line(96,128,96,-84)
arc(108,-84,12,Math.PI,Math.PI+halfPI)
line(108,-96,148,-96)
arc(148,-108,12,halfPI,0)
const northStart=circuitLength
line(160,-108,160,-320)
arc(192,-320,32,Math.PI,Math.PI+halfPI)
line(192,-352,256,-352)
arc(256,-320,32,-halfPI,0)
line(288,-320,288,-108)
arc(276,-108,12,0,halfPI)
line(276,-96,-20,-96)
arc(-20,-84,12,-halfPI,-Math.PI)
function routePoint(distance){
 const d=(distance+circuitLength)%circuitLength
 const leg=legs.find(l=>d<l.start+l.length)
 return leg.point((d-leg.start)/leg.length)
}
for(const center of canals){
 const village=group(canalDistrict);village.position.x=center
 const houses=batch(village,cube,1800)
 const canal=water.clone();canal.position.set(0,-4.8,23);canal.scale.set(20,192,1);village.add(canal)
 
 for(const s of [-1,1]){
  houses(s*10.15,-2.22,23,.5,5.88,192,0x754139)
  houses(s*17.4,.04,23,14.5,.31,192,0xc6a477)
  for(let k=0;k<3;k++){
   const dz=k*64-32
   for(let j=-2;j<=2;j++){
    const z=dz+j*9,x=s*13.7
    const tint=[0xab583a,0x198178,0xcb9859,0x457395,0xe7c899][(j+3+k+s)%5]
    houses(x,2.43,z,8.8,4.65,8.12,tint)
    houses(s*10,-2.41,z,3.6,.36,8.25,wood)
    for(const q of [-1,1]){
     houses(s*8.93,-2.37,z+q*3.5,.31,5.83,.31,wood)
     houses(s*9.26,2.22,z+q*1.83,.18,2.39,2.27,glazing)
     houses(x,5.54,z+q*2.31,10.8,.32,5.61,k===1?jade:red,0,q*.48)
     houses(s*8.92,-2.18,z+q*1.09,.19,5.7,.19,wood)
    }
    houses(s*9.1,-1.42,z,.13,.12,8.57,cream)
    houses(s*9.83,-1.12,z,.48,2.3,8.12,tint)
    houses(s*8.82,.24,z,3.1,.14,8.29,k%2?jade:gold,s*.15)
    for(let w=-2;w<=2;w++){
     houses(s*9.5,-1.04,z+w*1.44,.15,1.38,1.19,w===0?wood:0xffbb55)
     houses(s*9.37,-1.04,z+w*1.44,.07,1.38,.057,wood)
    }
    houses(s*9.02,3.74,z,2.34,.13,8.29,gold,s*.2)
    houses(s*8.3,-2.26,z,.3,.3,8.29,wood)
    houses(s*19.72,4.67,z,.45,9.64,.45,wood)
    for(let m=0;m<9;m++){
     const a=m*.698
     houses(s*19.72+1.43*Math.sin(a),9.1+m%2*.41,z+1.43*Math.cos(a),.86,.24,4.25,m%2?0x427842:0x206855,0,0,a)
    }
   }
  }
  for(const z of [-64,0,64,128]){
   houses(0,-.47,z,20,.89,15,cement)
   houses(0,.57,z+s*7.34,20,.19,.22,cream)
   for(let m=-9;m<=9;m+=3)houses(m,.29,z+s*7.34,.13,.65,.13,cement)
  }
 }
 for(const side of [-1,1])houses(side*10.15,-2.22,123.5,.5,5.88,9,0x754139)
}
const northernDistrict=canalDistrict.clone()
northernDistrict.rotation.y=Math.PI
northernDistrict.position.set(256,0,-192)
scene.add(northernDistrict)
// Two working sampans per waterway, recycled by full blocks out of view.
const noodlePaint=new T.MeshBasicMaterial({map:loadSurface(noodleURL),side:T.DoubleSide})
const fruitPaint=new T.MeshBasicMaterial({map:loadSurface(produceURL)})
const blouse=new T.MeshBasicMaterial({map:loadSurface(vendorURL)})
const vendorsAfloat=[]
const strawMat=new T.MeshLambertMaterial({color:0xf5b756})
const hatCone=new T.ConeGeometry(.53,.34,24)
const kettle=new T.MeshPhongMaterial({color:0xbfbdb2,shininess:56})
const steamMat=new T.SpriteMaterial({map:halo,opacity:.78,transparent:true,depthWrite:false})
for(const cx of [...canals,...northCanals])for(const sign of [-1,1]){
 const craft=group(scene),planks=batch(craft,cube,60),goods=batch(craft,round,46)
 const noodle=sign<0
 const trim=noodle?0xad321b:0x148980
 planks(0,.14,0,1.54,.42,5.15,0x673421)
 for(const q of [-1,1]){
  planks(.79*q,.38,0,.11,.43,5.15,wood,-q*.18)
  planks(.82*q,.59,0,.12,.09,5.15,trim)
  planks(0,.39,q*3.02,1.36,.32,1.18,0x83472c,0,-q*.34)
  planks(0,.69,q*3.53,1.31,.14,.12,gold)
  planks(0,.42,q*1.87,1.59,.13,.32,0xb66a34)
 }
 const food=batch(craft,new T.SphereGeometry(.5,10,8),40)
 const work=group(craft)
 work.rotation.y=sign*Math.PI/2;work.position.set(.07*sign,0,.63)
 const figure=batch(work,round,15),spheres=batch(work,new T.SphereGeometry(.5,12,9),12)
 const complexion=noodle?0xcf8654:0xaf6a45
 figure(0,.63,0,.57,.38,.57,0x422653)
 const shirt=new T.Mesh(new T.CylinderGeometry(.224,.298,.6,16),blouse)
 shirt.position.y=1;work.add(shirt)
 spheres(0,1.53,-.03,.426,.51,.412,complexion)
 spheres(0,1.61,.056,.46,.49,.4,0x251822)
 spheres(0,1.66,.26,.24,.23,.23,0x251822)
 for(const m of [-1,1]){
  spheres(m*.084,1.54,-.223,.033,.036,.018,dark)
  spheres(m*.214,1.458,-.038,.05,.079,.05,gold)
  figure(m*.278,1.091,-.036,.139,.35,.139,0x162f64,m*.31)
 }
 const hat=new T.Mesh(hatCone,strawMat);work.add(hat);hat.position.y=1.92
 figure(0,1.758,0,1.06,.047,1.06,0xe1ac54)
 figure(0,1.82,0,.78,.046,.78,trim)
 const arm=group(work);arm.position.set(.32,.98,-.05)
 const hand=batch(arm,round,4)
 hand(0,.01,-.19,.105,.41,.105,complexion,0,1.45)
 hand(0,-.13,-.41,.034,.43,.034,steel)
 figure(-.29,.9,-.23,.111,.4,.11,complexion,0,1.22)
 const vapor=[]
 if(noodle){
  const pot=new T.Mesh(new T.CylinderGeometry(.334,.31,.51,18),kettle)
  pot.position.set(.37,.77,.32);craft.add(pot)
  goods(.37,1.03,.32,.57,.023,.57,0x813215)
  for(let i=0;i<5;i++){
   const puff=new T.Sprite(steamMat);craft.add(puff);vapor.push(puff)
  }
  for(const j of [-1,1])planks(.67,.96,-1.42+j*.95,.053,1.54,.053,wood)
  skin(craft,noodlePaint,.8,1.01,-1.54,1.92,.96,Math.PI*.5)

  for(let k=0;k<4;k++){
   food(.35,.68,1.14+k*.35,.34,.21,.34,cream)
   goods(.35,.738,1.14+k*.35,.282,.016,.282,cream)
   goods(.35,.753,1.14+k*.35,.25,.012,.25,0x834025)
   food(.32,.77,1.14+k*.35,.086,.075,.086,0x84bb48)
  }
 }else{
  const tray=skin(craft,fruitPaint,0,.97,-1.36,2.09,1.43,-Math.PI*.5)
  tray.rotation.order='YXZ';tray.rotation.x=-Math.PI*.41
  planks(0,.64,-1.36,1.48,.35,2.08,0x9e6025)
  for(let i=0;i<18;i++)food((i%3-1)*.31,.61,1+Math.floor(i/3)*.24,.31,.32,.31,[gold,0x8db12a,0xb83951][i%3])
 }
 craft.position.x=cx+sign*5.73
 vendorsAfloat.push({craft,cx,sign,arm,vapor})
}
function floatMarket(){
 for(const {craft,cx,sign,arm,vapor} of vendorsAfloat){
  const origin=sign<0?-27:-18
  const north=cx>96,local=north?-192-pos.z:pos.z
  const at=origin+T.MathUtils.clamp(Math.floor((local-origin+53)/64),0,2)*64
  const z=north?-192-at:at
  craft.visible=Math.abs(pos.x-cx)<63&&Math.abs(z-pos.z)<54
  if(!craft.visible)continue
  const t=elapsed+sign
  craft.position.z=z;craft.position.y=-4.78+.043*Math.sin(t*2.2)
  craft.rotation.z=.047*Math.sin(t*1.56)
  arm.rotation.x=.4*Math.sin(t*2.3)
  for(let i=0;i<vapor.length;i++){
   const u=(t*.48+i*.2+3)%1
   vapor[i].position.set(.34+.14*Math.sin(u*6),1.09+.85*u,.31-u*.23)
   vapor[i].scale.setScalar(.48*Math.sin(Math.PI*u))
  }
 }
}

const circles=[[0,0],[64,-64],[-64,64]]
const islands=batch(scene,round,32),petals=batch(scene,new T.SphereGeometry(.5,8,6),170)
for(const [x,z] of circles){
 islands(x,.16,z,5.4,.29,5.4,cream)
 islands(x,.39,z,5.1,.26,5.1,0x227450)
 islands(x,.95,z,1.25,.96,1.25,0xdaa245)
 for(let m=0;m<32;m++){
  const theta=Math.PI*m/16
  petals(x+2.12*Math.sin(theta),.62,z+2.12*Math.cos(theta),.59,.47,.59,m%2?0xf0614b:gold)
 }
 for(let m=0;m<9;m++){
  const theta=Math.PI*m/4.5
  petals(x+.42*Math.sin(theta),1.63,z+.42*Math.cos(theta),.52,1.33,.52,0xff87ad,0,.54,theta)
 }
 petals(x,1.98,z,.7,1.55,.7,brass)
}
function driveable(x,z){
 if(circles.some(([a,b])=>Math.hypot(x-a,z-b)<3.85))return false
 return street(x,z)<(Math.abs(x-64)<10&&z<-8&&z>-56?5:6.42)
}
// Draw the shop fascia locally so the storefronts need no network requests.
const fascia=document.createElement('canvas');fascia.width=1024;fascia.height=218
const brush=fascia.getContext('2d')
brush.fillStyle='#fffdf2';brush.fillRect(0,0,1024,218)
;['#ff8725','#ed2928','#008354'].forEach((color,k)=>{brush.fillStyle=color;brush.fillRect(0,27+58*k,1024,49)})
brush.fillStyle='#056344';brush.fillRect(394,0,236,218)
brush.fillStyle='#fffef7';brush.fillRect(412,10,200,198)
brush.fillStyle='#e82c22';brush.font='900 220px Arial';brush.textAlign='center';brush.fillText('7',512,189)
brush.fillStyle='#fffef7';brush.fillRect(413,100,196,44)
brush.fillStyle='#00764c';brush.font='900 41px Arial';brush.fillText('ELEVEN',512,136)
const shopMap=new T.CanvasTexture(fascia);shopMap.colorSpace=T.SRGBColorSpace;shopMap.anisotropy=4
const shopSign=new T.MeshBasicMaterial({map:shopMap})
function convenience(x,z,side){
 const shop=group(scene);shop.position.set(x,0,z);shop.rotation.y=side*Math.PI/2
 const boxes=batch(shop,cube,132)
 boxes(0,2.15,-.77,8.6,4.09,1.61,0x173c40)
 const sign=new T.Mesh(plane,shopSign);sign.position.set(0,3.67,1.05);sign.scale.set(8.6,1.84,1);shop.add(sign)
 boxes(0,3.69,.39,8.6,1.86,1.21,cream)
 for(const sx of [-1,1]){
  boxes(sx*2.52,1.49,.14,3.21,2.43,.11,0xc4ffeb)
  for(let j=0;j<4;j++){
   boxes(sx*2.52,.62+j*.46,.35,3.2,.07,.52,cream)
   for(let m=0;m<10;m++)boxes(sx*(1.14+m*.31),.81+j*.46,.33,.21,.32,.19,colors[(j*2+m)%6])
  }
  boxes(sx*.48,1.5,.69,.84,2.47,.13,0x689fa6)
  boxes(sx*.11,1.33,.77,.07,.56,.08,cream)
  boxes(sx*2.53,1.46,.61,.09,2.54,.09,dark)
 }
 const light=new T.Sprite(amber);light.position.set(0,2.51,1.22);light.scale.set(9,3.4,1);shop.add(light)
}
convenience(-9.7,12,1)
convenience(9.65,-34,-1)
convenience(54.6,-12,1)
convenience(73.48,-46,-1)
convenience(-54.6,-36,-1)

const dialog=$('dialog'),keys=new Set()
function projects(i=0){
 $('#items').replaceChildren()
 for(const n of i?[i]:[1,2,3,4,5,6,7]){
 const [title,desc,url]=stops[n],item=document.createElement(i&&url?'a':'button')
 item.textContent=i&&!url?'← All projects':title+(i&&url?' ↗':'')
 if(i===7){const photo=new Image();photo.src='memory.webp';photo.alt='Illustration of a boy and his grandfather in a Bangkok tuk-tuk';photo.style.width='100%';$('#items').append(photo)}
 if(i){const h=document.createElement("h2");h.textContent=title;$("#items").append(h);const p=document.createElement('p');p.textContent=desc;$('#items').append(p)}
 if(i&&url)item.href=url
 else item.onclick=()=>projects(i?0:n)
 $('#items').append(item)
 }
 if(!dialog.open)dialog.showModal()
 keys.clear();cruise=false;speed=0
 if(enabled)engine.frequency.setTargetAtTime(35,ctx.currentTime,.12)
}
$('#floating').onclick=()=>{
 reset();start();boatMode(true);parked=[-3,-83,0]
 pos.set(-32,0,-31);angle=Math.PI;marketCamera=true;marketSince=elapsed;viewButton.textContent='Pilot boat';$('#floating').blur()
}
$('#pier').onclick=()=>{
 reset();start();pierCam=true;portTime=58.1;pos.set(49,0,-113)
 document.body.classList.add('pier');tuk.visible=false
 $('#pier').blur()
}
$('#palace').onclick=()=>{
 reset();start();boatMode(true);parked=[61,-83,0]
 pos.set(96,0,-91);angle=0;$('#palace').blur()
}
$('#canal').onclick=()=>{
 reset();start();boatMode(true);parked=[-3,-83,0]
 pos.set(-32,0,-43);angle=Math.PI;cruise=true;circuitDistance=41;$('#canal').blur()
}
$('#north').onclick=()=>{
 reset();start();boatMode(true);parked=[125,-83,0]
 pos.set(160,0,-150);angle=0;cruise=true;circuitDistance=northStart+42;$('#north').blur()
}
$('#arun').onclick=()=>{
 reset();start();boatMode(true);parked=[-3,-83,0]
 pos.set(32,0,-101);angle=Math.PI;$('#arun').blur()
}
$('#pho').onclick=()=>{
 reset();start();boatMode(true);parked=[-3,-83,0]
 pos.set(32,0,-91);angle=0;$('#pho').blur()
}
$('#market').onclick=()=>{
 reset();start();pos.set(61.5,0,-5);$('#market').blur()
}
$('#river').onclick=()=>{
 reset();start();tuk.position.set(-3,0,-83);$('#river').blur()
}
$('#story').onclick=()=>projects(7);$('#list').onclick=()=>projects();$('#close').onclick=()=>dialog.close()
let speed=0,angle=0,started=false,cruise=false,elapsed=0,last=0,stop=0
function start(){started=true;$('#intro').hidden=true}
$('#start').onclick=()=>{start();cruise=true;$("#start").blur()}
$('#reset').onclick=reset
function reset(){pierCam=false;document.body.classList.remove('pier');boatMode(false);boarding.hidden=true;angle=0;tuk.rotation.y=0;speed=angle=0;cruise=started=false;tuk.position.set(-3,0,19);$('#intro').hidden=false;keys.clear()}
reset()
function press(k){if(dialog.open||pierCam)return;if(marketCamera)changeView();if(circuitDistance!==null){circuitDistance=null;cruise=false}start();if(['s','w',' '].includes(k))cruise=false;keys.add(k)}
const aliases={ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'}
addEventListener('keydown',e=>{
 if(dialog.open)return
 if(afloat&&e.key.toLowerCase()==="c"&&!e.repeat)changeView()
 const k=aliases[e.key]||e.key.toLowerCase()
 if(k==='e'&&stop)projects(stop)
 if(['w','a','s','d',' '].includes(k)){
 if(k===' '&&e.target.matches('button,a'))return
 e.preventDefault();press(k)
 }
})
addEventListener('keyup',e=>keys.delete(aliases[e.key]||e.key.toLowerCase()))
addEventListener('blur',()=>{keys.clear();cruise=false;speed=0})
for(const btn of document.querySelectorAll('[data-k]')){
 btn.onpointerdown=e=>{btn.setPointerCapture(e.pointerId);press(btn.dataset.k)}
 btn.onlostpointercapture=()=>keys.delete(btn.dataset.k)
}
$('#status').style.pointerEvents='auto';$('#status').onclick=()=>projects(stop)
const mod=(x,d)=>((x+d/2)%d+d)%d-d/2
const street=(x,z)=>Math.min(Math.abs(mod(x,64)),Math.abs(mod(z,64)))
const pos=tuk.position,look=new T.Vector3()
const sight=new T.Line3(),nearest=new T.Vector3()
function clearSightline(){
 sight.start.copy(pos);sight.end.copy(camera.position);sight.end.y=0
 for(const [i,vehicle] of cars.entries()){
  const bus=i===2||i===4
  const reach=bus?4.8:2.18
  // Test several points along the vehicle, including both ends.
  for(let j=-2;j<=2;j++){
   const x=vehicle.position.x+(i>=4?reach*j/2:0)
   const z=vehicle.position.z+(i<4?reach*j/2:0)
   nearest.set(x,0,z)
   const f=sight.closestPointToPointParameter(nearest,true)
   sight.at(f,nearest)
   if(f>.01&&Math.hypot(nearest.x-x,nearest.z-z)<(bus?2.05:1.42)){
    vehicle.visible=false;break
   }
  }
 }
}
function frame(now){
 requestAnimationFrame(frame)
 if(document.hidden||dialog.open){last=now;sample=frames=0;return}
 const dt=Math.min(.08,(now-last)/1000);last=now;elapsed+=dt;portTime+=dt
 const turn=Number(keys.has('a'))-Number(keys.has('d'))
 const templeCruise=afloat&&circuitDistance!==null&&Math.abs(pos.z+96)<.1&&pos.x>6&&pos.x<58
 let target=keys.has(' ')?0:keys.has('s')?-6:keys.has('w')?20:cruise?(circuitDistance!==null?(Math.abs(pos.z+96)<16?(templeCruise?5:12):9):10):0
 speed=T.MathUtils.damp(speed,target,keys.has(' ')?9:target?1.25:2,dt)
 angle+=turn*dt*1.68*Math.min(1,.48+Math.abs(speed)/3)*(speed<0?-1:1)
 let guided=null
 if(cruise&&afloat&&circuitDistance!==null){
  circuitDistance=(circuitDistance+speed*dt)%circuitLength
  guided=routePoint(circuitDistance)
  const ahead=routePoint(circuitDistance+.1)
  angle=Math.atan2(guided[0]-ahead[0],guided[1]-ahead[1])
 }
 const sx=Math.sin(angle),cz=Math.cos(angle)
 let nx=pos.x-speed*sx*dt,nz=pos.z-speed*cz*dt
 if(guided)[nx,nz]=guided
 if(cruise&&!afloat&&!turn&&Math.abs(angle)<.01){
  const stopLine=Math.round((pos.z-12)/64)*64+12
  if(!green(false,elapsed)&&pos.z>=stopLine&&nz<=stopLine){nz=stopLine;speed=0}
  for(const [a,b] of circles)if(Math.abs(pos.x-a)<6&&Math.abs(nz-b)<15){
   nx=a-3-2.2*Math.exp(-(((nz-b)/6)**2))
  }
 }
 if(afloat?boatWater(nx,nz):driveable(nx,nz))pos.set(nx,0,nz)
 else{speed=0;cruise=false}
 tuk.rotation.y=angle;cab.rotation.z=-turn*speed*.003;cab.position.y=Math.sin(elapsed*28)*.003*Math.abs(speed)
 if(enabled)engine.frequency.setTargetAtTime((afloat?48:34)+Math.abs(speed)*(afloat?4.2:3.4),ctx.currentTime,.085)
 for(const {block,i,j} of blocks){
 const x=i+4*Math.round((pos.x/64-i-.5)/4),z=j+4*Math.round((pos.z/64-j-.5)/4)
 block.position.set(x*64,0,z*64)
 const u=z<-2?3-x:x,v=z<-2?-4-z:z
 block.visible=!((u===-1||u===1)&&v>=-1&&v<=1)&&!(u>=-1&&u<=1&&v===2)&&z!==-2&&!(x===0&&z===-1)&&!(z===-3&&x>=-1&&x<=1)
 }
 for(const [i,car] of cars.entries()){
 const sign=i%2?1:-1,cross=i>=4
 const lane=Math.round((cross?pos.z:pos.x)/64)*64+sign*4.8
 const ref=cross?pos.x:pos.z
 const bus=i===2||i===4
 const offset=(i%4>=2?64:0)-(bus?15.2:12.8)
 const u=ref+mod(sign*(trafficAlong(cross,elapsed)+offset)-ref,128)
 car.position.set(cross?u:lane,0,cross?-sign*4.8+Math.round(pos.z/64)*64:u)
 car.visible=!(Math.abs(car.position.x-64)<8&&car.position.z<-7&&car.position.z>-57)
 car.rotation.y=(cross?Math.PI/2:0)+(sign>0?Math.PI:0)
 const reach=bus?5.9:3
 if(car.visible&&!afloat&&!cruise&&Math.abs(pos.x-car.position.x)<(cross?reach:1.85)&&Math.abs(pos.z-car.position.z)<(cross?1.85:reach)){
 speed=0;cruise=false
 }
 }
 let dist=innerWidth<700?6.9:5.7
 while(dist>1.7&&street(pos.x+sx*dist,pos.z+cz*dist)>7)dist-=.2
 const scenic=Math.exp(-((pos.z+89)**2)/780)*Math.exp(-(pos.x**2)/160)*Math.max(0,cz)
 const chinatown=Math.exp(-((pos.z-6)**2)/170)*Math.exp(-(pos.x**2)/160)*Math.max(0,cz)
 camera.position.set(pos.x+sx*dist-scenic*1.55,2.55+(6-dist)*.5+scenic*1.95,pos.z+cz*dist+scenic*2.6)
 look.set(pos.x-sx*5+scenic*2.35,1.38+scenic*1.84+chinatown*1.13,pos.z-cz*5);camera.lookAt(look)
 const x=Math.round(pos.x/64),z=Math.round(pos.z/64)
 boarding.hidden=pierCam||!afloat&&(!started||Math.abs(pos.z+96)>31)
 const n=!pierCam&&!night&&!afloat&&started&&Math.hypot(pos.x-x*64,pos.z-z*64)<14?((x-z+6)%7+7)%7+1:0
 if(n!==stop){stop=n;$('#status').hidden=!n;$('#status').textContent=n?(n===7?'Our ride':('0'+n+' / '+stops[n][0]))+'  ·  Open':''}
 $('#speed').textContent=String(Math.round(Math.abs(speed)*3.6)).padStart(2,'0')
 neighborhood()
 riverfront()
 updateSignals()
 transit()
 updateMarket()
 floatMarket()
 if(afloat)pilot(sx,cz,turn,dt)
 else clearSightline()
 if(marketCamera){
  const produce=(elapsed-marketSince)%10>=5
  const side=produce?1:-1,z=produce?-18:-27
  camera.position.set(-32+side*(innerWidth<650?-.4:1.83),-2.31,z-2.51)
  camera.lookAt(-32+side*5.69,-3.81,z-.22)
  routeLabel.textContent=produce?'FLOATING MARKET  /  FRUIT':'FLOATING MARKET  /  BOAT NOODLES'
 }
 if(pierCam){
  const t=(portTime+11)%24
  camera.position.set(52.23,-1.86,-116.11)
  camera.lookAt(48.74,-2.91,-113.23)
  routeLabel.textContent='RIVER PIER  /  '+(t>20?'ARRIVING':t<1?'DOCKED':t<7?'BOARDING':t<11?'DEPARTING':'NEXT FERRY')
 }
 // Keep vessels between the lens and the player's stern out of the landmark shot.
 for(const {ship} of cargo)ship.visible=true
 for(const {ferry} of boats)ferry.visible=true
 if(afloat&&!sideView&&!engineView&&!marketCamera&&Math.abs(pos.z+96)<15&&Math.abs(camera.position.z-pos.z)>6){
  const clearVessel=(v,width,depth)=>{
   const dx=v.position.x+river.position.x-camera.position.x
   const dz=v.position.z+river.position.z-camera.position.z
   v.visible=!(Math.abs(dx)<width&&Math.abs(dz)<depth)
  }
  for(const {ship} of cargo)clearVessel(ship,10.2,7.8)
  for(const {ferry} of boats)clearVessel(ferry,8.4,3.6)
 }
 renderer.render(scene,camera)
 if(!sample)sample=now
 if(now-sample>=1800){
 const fps=frames*1000/(now-sample)
 const next=Math.min(innerWidth<760?1:1.4,Math.max(.7,quality+(fps<35?-.15:fps>56?.1:0)))
 if(next!==quality){quality=next;resize()}
 sample=now;frames=0
 }
 frames++
}
requestAnimationFrame(frame)
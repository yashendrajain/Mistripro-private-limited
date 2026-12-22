import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const hero=document.querySelector('.model')
const mount=hero||document.querySelector('.sculpt')
function start(){
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
const root=new T.Scene(),cam=new T.OrthographicCamera(-7.1,7.1,7.1,-7.1,.1,70)

const scene=new T.Group()
let current=scene, seed=18
const rand=()=> (seed=seed*16807%2147483647)/2147483647
function put(g,c,x,y,z,a=0,b=0,d=0){let m=new T.Mesh(g);m.position.set(x,y,z);m.rotation.set(a,b,d);m.userData.c=c;current.add(m);return m}
function box(x,y,z,w,h,l,c,r=0,b=0){return put(r?new RoundedBoxGeometry(w,h,l,1,r):new T.BoxGeometry(w,h,l),c,x,y,z,0,b)}
function ball(x,y,z,w,h,l,c){let m=put(new T.SphereGeometry(1,14,10),c,x,y,z);m.scale.set(w,h,l);return m}
function cyl(x,y,z,r,h,c,a=0,b=0){return put(new T.CylinderGeometry(r,r,h,18),c,x,y,z,a,0,b)}
function group(x,y,z,b,fn){let p=current;current=new T.Group();current.position.set(x,y,z);current.rotation.y=b;p.add(current);fn();current=p}
const white=0xfff9ed,navy=0x243953,blue=0x1557ed,glass=0x477598,red=0xf46a34,yellow=0xffad19,gray=0xd4dce1,wood=0xab5e30,pi=Math.PI
if(hero){
box(0,-.35,0,9.8,.68,9.8,0xe5ebfa,.32)
box(0,-.035,0,9.77,.21,9.77,0x586777,.1)
box(-1.02,.1,-1.02,7.62,.22,7.62,0xe1dfd6,.11)
for(let i=-4;i<=4;i++){box(i,.077,3.86,.52,.014,.065,white);box(3.86,.077,i,.065,.014,.52,white)}
for(let i=0;i<6;i++){box(2,.08,3.08+.29*i,.68,.016,.13,white);box(3.08+.29*i,.08,2,.13,.016,.68,white)}
function tree(x,z,s){
cyl(x,.21+s*.47,z,.105*s,s*.96,wood)
for(let [u,v,w,r,c] of [[0,1.46,0,.61,0x65af36],[-.32,1.25,.09,.39,0x83bd33],[.32,1.29,-.09,.43,0x439732],[.01,1.85,0,.41,0x81bf37]])ball(x+u*s,.21+v*s,z+w*s,s*r,s*r*1.13,s*r,c)
}
function flowers(x,y,z,w){
box(x,y,z,w,.19,.27,0xd17851,.025)
for(let i=0;i<5;i++)ball(x+w*(i-2)/5,y+.14+rand()*.08,z,.14,.15,.14,i%2?0x549734:0x8dc43e)
}
function house(x,z,w,l,n,c,accent,shop,rot=0){
group(x,.21,z,rot,()=>{
let H=n*1.46
box(0,H/2,0,w,H,l,c,.045)
box(0,H+.04,0,w+.18,.14,l+.18,white,.03)
box(0,H+.11,0,w-.16,.04,l-.16,0xa3afbd)
for(let sign of [-1,1]){box(0,H+.19,sign*(l/2-.04),w,.2,.09,white);box(sign*(w/2-.04),H+.19,0,.09,.2,l,white)}
if(n>=2){box(-.47,H+.43,-.31,1,.62,.89,c,.03);box(-.47,H+.75,-.31,1.09,.09,.97,white,.025);cyl(.59,H+.49,-.39,.36,.69,navy);for(let i=0;i<4;i++)cyl(.59,H+.23+i*.18,-.39,.37,.04,0x425067);cyl(.59,H+.86,-.39,.22,.06,navy)}
for(let side=0;side<4;side++)group(0,0,0,side*pi/2,()=>{
let W=side%2?l:w,Z=(side%2?w:l)/2
for(let k=0;k<n;k++){
let y=k*1.46
if(k)box(0,y,Z,W+.08,.1,.16,white)
if(!side&&!k&&shop){
box(0,.55,Z,W-.37,1.09,.09,navy)
for(let i=-1;i<=1;i++)box(i*(W-.37)/3,.57,Z+.061,(W-.55)/3,.91,.04,glass)
for(let i=0;i<11;i++){let a=(W+.08)/11,X=(i-5)*a,C=i%2?white:accent;box(X,1.23,Z+.22,a,.09,.57,C).rotation.x=.32;box(X,1.075,Z+.47,a,.19,.086,C,.04)}
continue}
for(let j of [-1,1]){
let X=W*.228*j,door=!side&&k===0&&j===1,Y=y+(door?.59:.78),h=door?1.18:.8
box(X,Y,Z,W*.307,h+.1,.078,white);box(X,Y,Z+.05,W*.26,h,.05,door?wood:navy)
if(!door){box(X,Y,Z+.08,W*.22,h-.1,.035,glass);box(X,Y,Z+.11,.043,h,.04,white);box(X,Y-h*.5,Z+.09,W*.32,.08,.2,white)}
}
if(k&&!side){box(0,y+.06,Z+.19,W-.15,.12,.55,white,.018);box(0,y+.3,Z+.42,W-.24,.39,.074,accent);box(0,y+.52,Z+.42,W-.2,.054,.1,white);flowers(-.5,y+.56,Z+.42,.69)}
}
})
})}
house(-2.79,-2.72,2.72,2.42,2,0xffbf65,blue,false)
house(.27,-2.51,2.63,2.57,3,white,blue,false)
house(-2.68,.48,2.86,2.39,2,0xffdfae,0xf35d31,true)
house(.46,.48,2.34,2.36,1,0x4993ff,blue,true)
for(let [x,z,s] of [[-4.22,2.02,.94],[-1.03,2.08,.66],[2.13,1.85,.98],[2.14,-.81,.72],[2.18,-3.92,1.1],[-4.21,-.86,1.1],[-.99,-.86,.92],[-1.22,-4.17,1]])tree(x,z,s)
for(let i=0;i<12;i++)ball(-4.52,.41,i*.52-4.1,.29,.28+rand()*.15,.36,0x73ab37)
flowers(.18,.325,2.51,1.23);flowers(2.51,.325,-2.12,1.11)
function car(x,z,b,c){group(x,.08,z,b,()=>{
box(0,.36,0,1.75,.42,.86,c,.13);box(.06,.67,0,1.12,.44,.78,c,.12)
for(let s of [-1,1]){
box(.06,.687,s*.39,.96,.27,.028,navy,.013);box(.07,.69,s*.41,.07,.29,.03,c);box(.06+s*.559,.68,0,.036,.265,.66,glass,.018)
for(let i of [-1,1]){cyl(i*.54,.19,s*.401,.191,.134,0x182337,pi/2);cyl(i*.54,.19,s*.47,.098,.015,gray,pi/2);box(i*.865,.39,s*.246,.04,.115,.18,i===1?white:red,.02)}}
})}
car(-1.72,3.47,0,yellow);car(3.49,-2.08,-pi/2,white)
for(let [x,z] of [[-3.52,2.61],[2.6,.26],[2.6,-3.32]]){
cyl(x,1.08,z,.035,1.8,navy);cyl(x,.36,z,.076,.35,navy);box(x,1.96,z+.16,.12,.087,.44,navy,.038);box(x,1.91,z+.26,.1,.04,.24,white)}
}else{
const kind=mount.dataset.kind
function line(x,y,u,v,z,r,c){let t=box((x+u)/2,(y+v)/2,z,Math.hypot(x-u,y-v)+r,r,r,c,r*.46);t.rotation.z=Math.atan2(v-y,u-x)}
function ring(x,y,z,r,t,c){put(new T.TorusGeometry(r,t,14,56),c,x,y,z)}
function sheet(x,y,z,c=white){
box(x,y,z,6.6,8.4,.6,c,.28)
for(let i=0;i<5;i++)box(x-(i%2?.55:0),y+1.05-i*.87,z+.34,i%2?3.65:4.75,.23,.14,0xa2beef,.06)
box(x-1,y+2.6,z+.36,2.7,.58,.14,blue,.07)}
function badge(x,y,z,c){
cyl(x,y,z,2,.94,c,pi/2);ring(x,y,z+.45,1.75,.13,c===blue?0x75b2ff:0xffe98e)
line(x-.93,y,x-.26,y-.61,z+.58,.31,white);line(x-.26,y-.61,x+.94,y+.64,z+.58,.31,white)}
if(kind==='tools'){
 box(0,-.52,0,9.2,5.7,5.6,blue,.55)
 box(0,1.37,0,9.38,2.12,5.82,yellow,.4)
 box(0,.36,0,9.36,.2,5.79,navy,.06)
 box(0,3.52,0,4.3,.63,1.07,navy,.28)
 for(let i of [-1,1]){box(i*1.84,2.94,0,.62,1.52,1.07,navy,.23);box(i*2.8,.27,2.94,1.09,1.75,.37,gray,.18);box(i*2.8,.56,3.17,.72,.6,.16,navy,.05)}
 box(0,-1.4,2.8,2.75,.57,.15,white,.07)
}else if(kind==='mail'){
box(0,-.65,0,9.6,6.6,1.35,blue,.47)
for(let s of [-1,1]){line(4.33*s,2.12,0,-.97,.7,.32,white);line(4.19*s,-3.48,1.25,-.29,.68,.18,0x76adff)}
badge(3.7,2.5,1.1,yellow)
}else if(kind==='team'){
for(let i of [-1,1])group(i*2.22,i*.42,-i*.64,i*.18,()=>{
ball(0,1.6,0,1.73,1.84,1.73,i===1?blue:yellow);box(0,-1.86,0,4.4,2.95,3.35,i===1?blue:yellow,1.25)
box(0,-2,1.67,1.6,.3,.12,white,.06)})
}else if(kind==='blog'){
for(let i=0;i<3;i++)group(0,i*1.77-1.8,0,i%2?.22:-.13,()=>{let c=[blue,yellow,0x1253c3][i];box(0,0,0,8,1.5,6,c,.25);box(.12,0,.07,7.95,1.04,6,white,.13);box(-3.91,0,0,.54,1.44,6,c,.2);box(1.66,.3,3.15,.8,.13,1.1,red,.04)})
}else if(kind==='privacy'){
box(0,-1,0,7,5.65,2.6,blue,.72)
put(new T.TorusGeometry(2.22,.57,16,60,pi),gray,0,2.02,0)
for(let i of [-1,1])cyl(i*2.22,1.82,0,.57,.66,gray)
cyl(0,-.52,1.31,.71,.25,white,pi/2);box(0,-1.4,1.31,.55,1.61,.28,white,.13)
}else if(kind==='copyright'){
cyl(0,0,0,4.75,1.5,blue,pi/2);ring(0,0,.75,4.13,.2,0x649fff)
put(new T.TorusGeometry(2.33,.47,18,64,pi*1.55),white,0,0,.92,0,0,pi*.225)
}else if(kind==='about'){
for(let i=-1;i<=1;i++){let y=1.9+i*.94;box(i*2.65,y-3,0,2.35,y*2,4.7,i===1?blue:0x85bdff,.29)}
line(-4,1.03,3.6,4.86,0,.6,yellow);line(3.6,4.86,1.56,5.31,0,.6,yellow);line(3.6,4.86,3.04,2.99,0,.6,yellow)
}else{
box(-.75,0,-.4,7.48,9.2,1,blue,.45);sheet(-.75,0,.38)
badge(2.3,-1.71,1.31,kind==='registration'?yellow:blue)
}}
scene.updateMatrixWorld()
const pos=[],norm=[],colors=[]
scene.traverse(o=>{
 if(!o.isMesh)return
 const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry
 g.applyMatrix4(o.matrixWorld)
 const c=new T.Color(o.userData.c)
 for(let i=0;i<g.attributes.position.count;i++){const j=i*3,p=g.attributes.position.array,n=g.attributes.normal.array
 pos.push(p[j],p[j+1],p[j+2]);norm.push(n[j],n[j+1],n[j+2]);colors.push(c.r,c.g,c.b)}
})
const geom=new T.BufferGeometry()
for(const [key,data] of [['position',pos],['normal',norm],['color',colors]])geom.setAttribute(key,new T.Float32BufferAttribute(data,3))
const obj=new T.Mesh(geom,new T.MeshStandardMaterial({vertexColors:true,roughness:.67}))
root.add(obj)
obj.castShadow=obj.receiveShadow=true
const sun=new T.DirectionalLight(0xfff7e9,2.16)
sun.position.set(-6,12,7);sun.castShadow=true
Object.assign(sun.shadow.camera,{top:9,bottom:-9,left:-9,right:9,near:1,far:32})
sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.028;sun.shadow.bias=-.0003
root.add(sun,new T.HemisphereLight(0xffffff,0xc5ddff,1.84))
const rim=new T.DirectionalLight(0xc3e5ff,1.24);rim.position.set(4,4,-7);root.add(rim)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
const canvas=renderer.domElement;canvas.setAttribute('aria-hidden','true');mount.append(canvas)
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
let visible=true,frame=0,rot=0,tilt=0,angle=0
function size(){let w=mount.clientWidth;renderer.setPixelRatio(Math.min(1.85,devicePixelRatio));renderer.setSize(w,w,false);queue()}
function queue(){if(visible&&!frame)frame=requestAnimationFrame(draw)}
function draw(time){
 frame=0
 const offset=mount.getBoundingClientRect().top
 const target=hero?Number(mount.dataset.angle||0):0
 angle+=(target-angle)*(reduced?1:.22)
 const drift=reduced?0:Math.max(-.6,Math.min(.6,offset/innerHeight-.18))
 if(hero){
 let a=.576+angle,b=.49+tilt*.15
 cam.position.set(Math.sin(a)*Math.cos(b)*20,1.62+Math.sin(b)*20,Math.cos(a)*Math.cos(b)*20);cam.lookAt(0,1.62,0)
 }else{
 cam.position.set(0,0,20);cam.lookAt(0,0,0)
 const now=reduced?0:time*.001
 obj.rotation.set(.19+tilt*.24+drift*.43+(mount.dataset.kind==='blog'?.31:0),-.34+rot*.51+drift*.9+Math.sin(now*.74)*.1,-.1)
 obj.position.y=Math.sin(now*1.3)*.23
 }
 renderer.render(root,cam)
 if(!hero||Math.abs(Math.sin(angle/2))>.002||Math.abs(tilt)>.025)mount.classList.add('rendered')
 else mount.classList.remove('rendered')
 if((!hero&&!reduced)||Math.abs(target-angle)>.0004)queue()
}
mount.addEventListener('rotate3d',e=>{tilt=e.detail||0;queue()})
if(!hero)mount.addEventListener('pointermove',e=>{if(reduced)return;let b=mount.getBoundingClientRect();rot=(e.clientX-b.left)/b.width-.5;tilt=(e.clientY-b.top)/b.height-.5;queue()})
canvas.addEventListener('webglcontextlost',()=>{visible=false;mount.classList.remove('rendered');canvas.remove()})
new IntersectionObserver(([e])=>{visible=e.isIntersecting;queue()}).observe(mount)
new ResizeObserver(size).observe(mount);size()
}
if(mount)try{start()}catch(e){console.warn('Using static illustration',e)}

(()=>{
const cv=document.querySelector('canvas'),ctx=cv.getContext('2d'),tau=2*Math.PI,{sin,cos}=Math;
cv.width=1500;cv.height=1376;ctx.translate(750,688);
let seed=22;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
const pts=[];
for(let i=0;i<560;i++){
 let t=tau*i/560,r=345+95*cos(3*t),a=2*t+.45,x=r*cos(a),y=r*sin(a),z=182*sin(3*t);
 let dx=-285*sin(3*t)*cos(a)-2*y,dy=-285*sin(3*t)*sin(a)+2*x,dz=546*cos(3*t),h=Math.hypot(dx,dy),m=Math.hypot(h,dz);
 for(let j=0;j<104;j++){
 let b=tau*j/104+t*2,radius=131+19*sin(5*t+b*3)+8*cos(7*b+3*t)+(rand()<.09?rand()*80:0);
 let u=cos(b)*radius,v=sin(b)*radius;
 let X=x-u*dy/h-v*dx*dz/(m*h),Y=y+u*dx/h-v*dy*dz/(h*m),Z=z+v*h/m;
 pts.push([X,Y*.93-Z*.36,Z*.93+Y*.36, (.55+.45*cos(b*4+5*t)),t])
 }}
pts.sort((a,b)=>a[2]-b[2]);
for(let i=0;i<1400;i++){let x=rand()*1420-710,y=rand()*1300-650;ctx.fillStyle='rgba(134,209,255,'+rand()*.65+')';let d=rand()**4*3+.6;ctx.fillRect(x,y,d,d)}
for(let k=0;k<2;k++){ctx.beginPath();ctx.ellipse(0,0,685,365,-.53+k*1.65,0,tau);ctx.strokeStyle='#7ed6ff32';ctx.lineWidth=1.5;ctx.stroke()}
for(let [x,y,z,q,t] of pts){
 let hue=207+42*x/530+12*sin(t),light=58+q*17+z/25;
 ctx.fillStyle='hsla('+Math.round(hue)+',100%,'+Math.round(light)+'%,'+(.43+q*.4+z*.0005)+')';
 let w=2.3+q*2.7+z/185;ctx.fillRect(x,y,w,w)
}
for(let [x,y,col] of [[-538,390,'#5cfade'],[485,-429,'#979afe'],[322,457,'#91e8ff']]){
let g=ctx.createRadialGradient(x,y,0,x,y,43);g.addColorStop(0,col);g.addColorStop(1,col+'00');ctx.fillStyle=g;ctx.fillRect(x-44,y-44,88,88);ctx.fillStyle='white';ctx.beginPath();ctx.arc(x,y,6,0,tau);ctx.fill()}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
cv.style.transition='transform .5s ease-out';cv.onpointermove=e=>{if(e.pointerType==='mouse')cv.style.transform='perspective(900px) rotateY('+(e.offsetX/cv.clientWidth-.5)*16+'deg) rotateX('+(e.offsetY/cv.clientHeight-.5)*-16+'deg)'};cv.onpointerleave=()=>cv.style.transform='none'}
})();

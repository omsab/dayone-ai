// A choice of places whose pictures change by themselves. Darbify shows cities, TableQ kinds of businesses.
// A page with tours defines `lang` and `changed(tour)`, which draws the pictures and calls tour.show().
const assetRoot=new URL('assets/',document.currentScript.src).href,tours=[];
function query(){return '?lang='+lang.value+tours.map(t=>'&'+t.name+'='+t.key).join('')}
function createTour({name,keys,folder,root,words,names,file}){
const requested=new URLSearchParams(location.search).get(name);
const box=root.querySelector('.cities'),stage=root.querySelector('.land,.phones'),vista=root.querySelector('.vista');
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),delay=6500;
let stopped=reduce.matches,hover=false,touch=false,keyboard=false,clock=null;
const scene=key=>'url("'+assetRoot+folder+key+'.svg")';
const bar=document.createElement('div');bar.className='tourbar';
bar.innerHTML='<span class="tourname"></span><span class="tourcount" dir="ltr"></span><div class="track"><i></i></div><div class="tourtools"><button class="backCity">←</button><button class="playCity"></button><button class="forwardCity">→</button></div>';
box.after(bar);
const [back,play,forward]=bar.querySelectorAll('button'),track=bar.querySelector('i');
const tour={name,key:keys.includes(requested)?requested:keys[0],seen:0,sync,show,
 picture:(l,n)=>assetRoot+folder+file(tour.key,l,n)};
const index=()=>keys.indexOf(tour.key);
// Two tours never move at the same time: the one that fills more of the screen plays.
const visible=()=>tour.seen>=.38&&tours.find(t=>t.seen===Math.max(...tours.map(o=>o.seen)))===tour;
function controls(){
 const w=words[lang.value];
 [back,forward,play].forEach((el,i)=>{el.title=w[i===2&&stopped?3:i];el.setAttribute('aria-label',el.title)});
 play.innerHTML=stopped?'<svg viewBox="0 0 20 20"><path d="M5 3 17 10 5 17Z"/></svg>':'<svg viewBox="0 0 20 20"><path d="M5 4h3v12H5zm7 0h3v12h-3z"/></svg>';
 bar.querySelector('.tourname').setAttribute('aria-live',stopped?'polite':'off');
}
function sync(){
 const paused=stopped||!visible()||hover||touch||document.hidden||document.querySelector('dialog[open],nav.open');
 if(!clock)return;
 if(paused)clock.pause();else clock.play();
}
function reset(){
 clock?.cancel();clock=track.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:delay,fill:'forwards'});
 clock.onfinish=()=>{if(!stopped)move(1,false)};sync();
}
function stop(){stopped=true;controls();sync()}
function move(delta,manual=true){
 if(manual)stop();
 const next=keys[(index()+delta+keys.length)%keys.length];if(next===tour.key)return;
 const layers=[];
 if(!reduce.matches){
 for(const el of root.querySelectorAll('.vista:not(.outgoing),#screen,.phones img:not(.outgoing),#detail')){
 const ghost=el.cloneNode(false);ghost.removeAttribute('id');ghost.removeAttribute('data-n');ghost.setAttribute('aria-hidden','true');ghost.classList.add('outgoing');
 if(el.tagName==='IMG'){
 const parent=el.parentElement;ghost.style.cssText='position:absolute;inset:auto;left:'+el.offsetLeft+'px;top:'+el.offsetTop+'px;width:'+el.offsetWidth+'px;height:'+el.offsetHeight+'px;margin:0;transform:none';
 parent.append(ghost)
 }else el.after(ghost);
 layers.push(ghost)
 }}
 tour.key=next;changed(tour);history.replaceState(null,'',query()+location.hash);
 for(const ghost of layers)ghost.animate([{opacity:1},{opacity:0}],{duration:650,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>ghost.remove();
}
back.onclick=()=>move(-1);forward.onclick=()=>move(1);
play.onclick=()=>{stopped=!stopped;controls();sync()};
for(const [i,key] of keys.entries()){
 const b=document.createElement('button');b.style.setProperty('--scene',scene(key));
 b.onclick=()=>move(i-index());box.append(b)
}
for(const el of [box,bar,stage]){
 el.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move((e.key==='ArrowRight'?1:-1)*(lang.value==='ar'?-1:1))}});
 el.addEventListener('focusin',()=>{if(keyboard)stop()});
}
document.addEventListener('keydown',()=>keyboard=true,true);
document.addEventListener('pointerdown',()=>keyboard=false,true);
for(const el of [box,stage]){
 el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;sync()}});
 el.addEventListener('pointerleave',()=>{hover=false;sync()});
 let x,y,suppress=0;
 el.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;x=e.touches[0].clientX;y=e.touches[0].clientY;touch=true;sync()},{passive:true});
 el.addEventListener('touchend',e=>{if(!touch)return;touch=false;const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5){suppress=performance.now()+400;move(Math.sign(dx)*(lang.value==='ar'?1:-1))}sync()},{passive:true});
 el.addEventListener('touchcancel',()=>{touch=false;sync()});
 el.addEventListener('click',e=>{if(performance.now()<suppress){e.preventDefault();e.stopPropagation()}},true)
}
document.addEventListener('visibilitychange',sync);
for(const el of document.querySelectorAll('dialog,nav'))new MutationObserver(sync).observe(el,{attributes:true,attributeFilter:['open','class']});
document.querySelector('#features')?.addEventListener('click',stop);
reduce.addEventListener('change',()=>{if(reduce.matches)stop()});
new IntersectionObserver(entries=>{tour.seen=entries.at(-1).intersectionRatio;tours.forEach(t=>t.sync())},{threshold:[0,.2,.38,.6,.8,1]}).observe(stage);
function show(){
 const l=lang.value,w=names[l];box.setAttribute('aria-label',w[keys.length]);
 Array.from(box.children).forEach((b,i)=>{b.textContent=w[i];b.setAttribute('aria-pressed',i===index())});
 if(vista){vista.style.setProperty('--landmark',scene(tour.key));root.querySelector('.place span').textContent=w[index()]}
 bar.querySelector('.tourname').textContent=w[index()];bar.querySelector('.tourcount').textContent='0'+(index()+1)+' / 0'+keys.length;
 controls();reset();
}
tours.push(tour);
return tour;
}

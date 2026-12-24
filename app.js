// The page of one app. Its folder has the texts in content.js.
const $=s=>document.querySelector(s), lang=$('#lang'),dlg=$('dialog');
let active=0,slide=0;
function pic(id,i){let e=$(id);e.src=product.tour.picture(lang.value,i+1);e.alt=content[lang.value][10+i*2];e.parentNode.setAttribute('aria-label',labels[lang.value][9]+' · '+e.alt)}
function select(i){
 active=(i+6)%6;let t=content[lang.value];pic('#screen',active);pic('#detail',active);
 $('#heading').textContent=t[10+active*2];$('#desc').textContent=t[11+active*2];$('#number').textContent='0'+(active+1)+' / 06';
 document.querySelectorAll('#steps button').forEach((b,j)=>b.setAttribute('aria-pressed',j===active));
 document.querySelectorAll('#dots i').forEach((b,j)=>b.classList.toggle('on',j===active));
}
function render(){
 let l=lang.value,t=content[l],v=labels[l];document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';document.documentElement.classList.remove('swap');
 document.title=titles[l];$('meta[name=description]').content=t[5].replace(/[\u2066\u2069]/g,'');$('link[rel=canonical]').href='https://dayone-ai.de/'+product.folder+(l==='en'?'':'?lang='+l);
 document.querySelectorAll('.legal').forEach(e=>e.hash=l==='de'?'de':'en');
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t[+e.dataset.i+(+e.dataset.i>=16?6:0)]);
 document.querySelectorAll('.brand,.home').forEach(a=>a.href='../index.html'+query());document.querySelectorAll('.other').forEach(a=>a.href='../'+a.dataset.app+'/index.html?lang='+l);
 $('.maker').href='../index.html'+query()+'#founder';
 product.tour.show();$('#steps').replaceChildren();$('#dots').replaceChildren();
 icons.forEach((path,i)=>{const b=document.createElement('button');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>'+v[i];b.onclick=()=>select(i);$('#steps').append(b);$('#dots').append(document.createElement('i'))});
 ['#before','#after','#close','#prev','#next','#menu'].forEach((s,i)=>$(s).setAttribute('aria-label',v[[6,7,8,6,7,10][i]]));select(active);
}
function show(i){slide=(i+6)%6;pic('#zoom',slide);$('#count').textContent=(slide+1)+' / 6';if(!dlg.open)dlg.showModal()}
$('#prev').onclick=()=>show(slide-1);$('#next').onclick=()=>show(slide+1);$('#watch').onclick=()=>show(active);$('#close').onclick=()=>dlg.close();
$('#before').onclick=()=>select(active-1);$('#after').onclick=()=>select(active+1);
dlg.onkeydown=e=>{const step=lang.value==='ar'?-1:1;if(e.key==='ArrowRight')show(slide+step);if(e.key==='ArrowLeft')show(slide-step)};
let start;dlg.ontouchstart=e=>start=e.touches[0].clientX;dlg.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>55)show(slide-Math.sign(dx)*(lang.value==='ar'?-1:1))};
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
$('#open').onclick=$('#expand').onclick=()=>show(active);
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')};
lang.onchange=()=>{render();history.replaceState(null,'',query()+location.hash)};render();
function changed(){render()}

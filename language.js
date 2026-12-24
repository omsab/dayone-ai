(()=>{
 const select=document.querySelector('#lang'),label=select.closest('label');
 const storageKey='dayone-ai.language';
 const supported=value=>Array.from(select.options).some(option=>option.value===value);
 const requested=new URLSearchParams(location.search).get('lang');
 let saved=null;
 try { saved=localStorage.getItem(storageKey) } catch { /* Storage may be disabled. */ }
 // A shared link overrides the preference for this visit only.
 select.value=supported(requested)?requested:supported(saved)?saved:'en';
 function remember(value){
   try { localStorage.setItem(storageKey,value) } catch { /* Keep switching available. */ }
 }
 const picker=document.createElement('div');
 picker.className='language';
 const globe=label.querySelector('svg');
 picker.innerHTML='<button class="language-toggle" aria-expanded="false" aria-controls="languages"><bdi></bdi><svg class="chevron" viewBox="0 0 16 16"><path d="m3 6 5 5 5-5"/></svg></button><div id="languages" hidden></div>';
 const trigger=picker.firstElementChild,list=picker.lastElementChild;
 trigger.prepend(globe);
 label.replaceWith(picker);
 select.hidden=true;picker.append(select);
 const choices=Array.from(select.options,option=>{
   const button=document.createElement('button');
   button.innerHTML='<bdi></bdi><svg viewBox="0 0 24 24"><path d="m5 12 4 4 10-10"/></svg>';
   button.firstElementChild.lang=option.value;button.firstElementChild.textContent=option.text;
   button.onclick=()=>{
     close(true);
     remember(option.value);
     if(select.value!==option.value){select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}))}
   };
   list.append(button);return button;
 });
 const skip=document.querySelector('.skip');
 const skipText=skip?.textContent;
 function update(){
   if(skip)skip.textContent=select.value==='ar'?'انتقل إلى المحتوى':select.value==='de'?'Zum Inhalt springen':skipText;
   trigger.querySelector('bdi').textContent=select.selectedOptions[0].text;
   trigger.setAttribute('aria-label',({ar:'تغيير اللغة، ',de:'Sprache ändern, ',en:'Change language, '})[select.value]+select.selectedOptions[0].text);
   choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===select.selectedIndex)));
 }
 function close(refocus=false){
   list.hidden=true;trigger.setAttribute('aria-expanded','false');
   if(refocus)trigger.focus({preventScroll:true});
 }
 function align(){
   list.style.translate='0px';
   const r=list.getBoundingClientRect();
   list.style.translate=Math.max(10-r.left,Math.min(0,document.documentElement.clientWidth-10-r.right))+'px';
 }
 function open(){
   document.querySelector('nav').classList.remove('open');
   document.querySelector('#menu').setAttribute('aria-expanded','false');
   list.hidden=false;trigger.setAttribute('aria-expanded','true');align();
 }
 trigger.onclick=()=>list.hidden?open():close();
 picker.addEventListener('keydown',e=>{
   if(e.key==='Escape'){close(true);return}
   if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
   e.preventDefault();if(list.hidden)open();
   let index=choices.indexOf(document.activeElement);
   if(e.key==='Home')index=0;
   else if(e.key==='End')index=choices.length-1;
   else if(index<0)index=select.selectedIndex;
   else index=(index+(e.key==='ArrowDown'?1:-1)+choices.length)%choices.length;
   choices[index].focus();
 });
 document.addEventListener('pointerdown',e=>{if(!picker.contains(e.target))close()});
 document.addEventListener('focusin',e=>{if(!picker.contains(e.target))close()});
 window.addEventListener('resize',()=>{if(!list.hidden)align()});
 select.addEventListener('change',update);update();
})();

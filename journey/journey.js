(() => {
  const $ = q=>document.querySelector(q);
  const lang=$('#lang'), menu=$('#menu'), nav=$('nav'), motion=$('#motion');
  const years=['2010','2016','2018','2019','2021','2023','2026'];
  const stack=['Software Engineering','Ruby on Rails','CI/CD · Jenkins · Azure','Java · Spring Boot · Angular','Microservices · Angular · Contract testing','Java 21 · Spring Modulith · PostgreSQL','Flutter · Supabase · AI'];
  const skillStack=['Java · Spring Boot · REST','JUnit · Testcontainers · CI/CD','Flutter · TypeScript · Supabase'];
  const icons=['M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5','M12 2l9 4v6q-1 6-9 10-8-4-9-10V6ZM8 12l3 3 5-6','M10 3Q10 12 1 12Q10 12 10 21Q10 12 19 12Q10 12 10 3ZM19 2v6m-3-3h6'];
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let stopped=media.matches, current=-1, chapters=[], ticking=false;
  function show(n){
    if(n===current)return;
    const c=stories[lang.value];
    current=n;
    chapters.forEach((el,i)=>el.classList.toggle('active',n===i));
    $('#scene').innerHTML=illustration(n,'hero'+n);
    $('#chapterYear').textContent=years[n];
    $('#chapterName').textContent=c.steps[n][0];
    $('#counter').textContent='0'+(n+1)+' / 07';
    $('#segments').innerHTML=years.map((_,i)=>'<i class="'+(i<=n?'done':'')+'"></i>').join('');
  }
  function follow(){
    if(ticking)return;
    ticking=true;
    requestAnimationFrame(()=>{
      ticking=false;
      let active=0;
      chapters.forEach((el,i)=>{if(el.getBoundingClientRect().top<=innerHeight*.54)active=i});
      show(active);
    });
  }
  function localize(){
    const l=lang.value,c=stories[l],root=document.documentElement;
    root.lang=l;root.dir=l==='ar'?'rtl':'ltr';
    document.title=c.first+' '+c.last+' · '+c.journey+' | DayOne AI';
    $('meta[name=description]').content=c.lead;
    $('link[rel=canonical]').href='https://dayone-ai.de/journey/'+(l==='en'?'':'?lang='+l);
    document.querySelectorAll('[data-copy]').forEach(n=>n.textContent=c[n.dataset.copy]);
    document.querySelectorAll('.brand,[data-path],#return').forEach(n=>{
      n.href='../'+(n.dataset.path?n.dataset.path+'/':'')+'?lang='+l+(n.id==='return'?'#founder':'');
    });
    menu.setAttribute('aria-label',c.menu);
    $('#experience').innerHTML=c.numbers.map((label,i)=>`<span><b dir="ltr">${[10,8,3][i]}</b>${label}</span>`).join('');
    $('#years').setAttribute('aria-label',c.journey);
    $('#years').innerHTML=years.map((year,i)=>`<a href="#y${year}" aria-label="${year} · ${c.steps[i][1]}"><i></i><bdi dir="ltr">${year}</bdi></a>`).join('');
    $('#chapters').innerHTML=c.steps.map(([name,title,body],i)=>`<article id="y${years[i]}" class="chapter">
      <div class="date"><bdi dir="ltr">${years[i]}</bdi></div>
      <div class="smallArt">${illustration(i,'mini'+i)}</div>
      <h3>${title}</h3><p>${body}</p><div dir="ltr" class="tech">${stack[i]}</div></article>`).join('');
    $('#skills').innerHTML=c.skills.map(([title,text],i)=>`<article><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[i]}"/></svg><h3>${title}</h3><p>${text}</p><div class="tech" dir="ltr">${skillStack[i]}</div></article>`).join('');
    chapters=Array.from(document.querySelectorAll('.chapter'));
    current=-1;follow();updateMotion();
  }
  function close(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
  menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
  nav.onclick=close;
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();menu.focus()}});
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('header'))close()});
  lang.addEventListener('change',()=>{
    history.replaceState(null,'','?lang='+lang.value+location.hash);
    localize();
  });
  addEventListener('scroll',follow,{passive:true});

  // A ribbon of projected points, drawn in depth order over the portrait.
  const canvas=$('#wave'),ctx=canvas.getContext('2d'),hero=$('.hero');
  let frame=0,visible=true,last=0,phase=0,width=0,height=0,mobile=false,ribbonY=0;
  const sprite=document.createElement('canvas');
  sprite.width=sprite.height=64;
  const light=sprite.getContext('2d'),glow=light.createRadialGradient(32,32,0,32,32,32);
  glow.addColorStop(0,'#e1fff9');glow.addColorStop(.08,'#74fbe9ac');glow.addColorStop(.33,'#58edd640');glow.addColorStop(1,'#58edd600');
  light.fillStyle=glow;light.fillRect(0,0,64,64);
  function paint(){
    if(!width)return;
    ctx.clearRect(0,0,width,height);
    const t=phase, {sin,cos}=Math;
    const gradient=ctx.createLinearGradient(0,0,width,0);
    gradient.addColorStop(0,'#36c1c6');gradient.addColorStop(.37,'#76f4ec');gradient.addColorStop(.73,'#96fcdf');gradient.addColorStop(1,'#ffb979');
    ctx.fillStyle=ctx.strokeStyle=gradient;
    const count=Math.floor(width/5),amp=mobile?Math.min(width*.115,53):height*.133;
    function project(x,z){
      const f=sin(7*x+t+z*2.7)*.32+cos(12*x-t*.65+z*2)*.32+sin(4.5*x-z+t*.48)*.24;
      const horizon=ribbonY;
      const rise=mobile?0:Math.pow(x,3)*.65;
      return horizon+amp*(f+z*.44-rise);
    }
    for(let r=0;r<32;r++){
      let z=(r-15)/16;
      ctx.globalAlpha=.6-.32*Math.abs(z);
      ctx.beginPath();
      for(let j=0;j<=count;j++){
        const x=(j+.26*sin(t+r*.17))/count, y=project(x,z);
        const size=(1.15+.68*cos(j*.24+r*.14+t))*(1+.2*z);
        ctx.rect(x*width,y,size,size);
      }
      ctx.fill();
      if(r%5===0){
        ctx.beginPath();ctx.globalAlpha=r===15?.75:.22;ctx.lineWidth=r===15?1.1:.7;
        for(let j=0;j<=count;j++)ctx.lineTo(j*width/count,project(j/count,z));
        ctx.stroke();
        const pos=(.14+r*.173+t*.045)%1;
        ctx.globalAlpha=.88;ctx.drawImage(sprite,pos*width-16,project(pos,z)-16,32,32);
      }
    }
    for(let i=0;i<78;i++){
      const x=(i*.618034)%1,y=(.13+((i*.371)%1)*.7)*height+8*sin(i+t);
      ctx.globalAlpha=.25+.18*sin(i+t);
      ctx.fillRect(x*width,y,i%7?1.5:2.5,i%7?1.5:2.5);
    }
    ctx.globalAlpha=1;
  }
  function size(){
    const ratio=Math.min(devicePixelRatio||1,2);
    width=hero.clientWidth;height=hero.clientHeight;mobile=matchMedia('(max-width:880px)').matches;
    ribbonY=mobile?$('.portrait').getBoundingClientRect().bottom-hero.getBoundingClientRect().top-54:height-144;
    canvas.width=width*ratio;canvas.height=height*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);paint();follow();
  }
  function step(now){
    if(now-last>32){phase+=Math.min(now-last,80)*.00039;last=now;paint()}
    frame=requestAnimationFrame(step);
  }
  function updateMotion(){
    cancelAnimationFrame(frame);
    document.documentElement.classList.toggle('paused',stopped);
    const label=stories[lang.value][stopped?'play':'pause'];
    motion.title=label;motion.setAttribute('aria-label',label);
    if(visible&&!stopped&&!document.hidden)frame=requestAnimationFrame(step);
  }
  media.addEventListener('change',()=>{stopped=media.matches;updateMotion()});
  motion.onclick=()=>{stopped=!stopped;updateMotion()};
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;updateMotion()}).observe(hero);
  new ResizeObserver(size).observe(hero);
  document.addEventListener('visibilitychange',updateMotion);
  localize();size();
  addEventListener('load',()=>{
    if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
  });
})();

(() => {
  const canvas = document.querySelector('.art canvas');
  const ctx = canvas.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const tau = 2 * Math.PI;
  const arc = new Path2D('M4 23V4Q4 1 7 1H46A44 44 0 0 1 46 89H37V69H46A24 24 0 0 0 46 21H34L4 40Z');
  const one = new Path2D('M4 49 29 33V89H7Q4 89 4 86Z');
  const layers = document.createElement('canvas');
  const g = layers.getContext('2d');
  const size = 1440;
  layers.width = layers.height = canvas.width = canvas.height = size;
  g.scale(2,2);
  g.translate(360,360);

  // The illuminated ribs follow the same two curves as the small mark.
  function gradient(stops) {
    const grad = g.createLinearGradient(10,0,66,95);
    stops.forEach(([pos,color]) => grad.addColorStop(pos,color));
    return grad;
  }
  for(let i=32;i>=0;i--){
    const t=i/32;
    g.save();
    g.translate(-152-80*t,-194+83*t);
    g.transform(3.88,-.57,-.41,3.98,0,0);
    g.lineWidth=i===0?.55:.29;
    g.strokeStyle=gradient([[0,'#52ffee'],[.46,'#1197c9'],[.68,'#44e9fe'],[1,'#615aff']]);
    g.globalAlpha=1-.8*t;
    for(const shape of [arc,one]){
      g.fillStyle='#061525';
      if(i===0){
        g.fillStyle=shape===one ?
          gradient([[0,'#12485c'],[.38,'#ecffff'],[.6,'#53ffdf'],[1,'#0079a7']]) :
          gradient([[0,'#d7fffc'],[.14,'#5dffdd'],[.34,'#0e939f'],[.54,'#103a68'],[.79,'#37c7f7'],[1,'#756bff']]);
        g.strokeStyle='#c2fbff';
      }
      g.fill(shape);
      g.stroke(shape);
    }
    if(!i){
      g.clip(arc);
      for(let j=0;j<68;j++){
        g.beginPath();
        g.arc(46,45,24+j*.3,-Math.PI/2,Math.PI/2);
        g.strokeStyle='rgba(190,255,255,.24)';
        g.lineWidth=.09;
        g.stroke();
      }
    }
    g.restore();
  }

  let raf,visible=false;
  function paint(time){
    ctx.setTransform(2,0,0,2,720,720);
    ctx.clearRect(-360,-360,720,720);
    const clock=motion.matches?0:time/1000;
    for(let j=0;j<4;j++){
      ctx.save();
      ctx.rotate(-.64+j*.12);
      ctx.scale(1,.64+j*.07);
      const r=298+j*14;
      ctx.beginPath();
      ctx.arc(0,0,r,0,tau);
      ctx.lineWidth=.8;
      ctx.strokeStyle='#7ed6ff38';
      ctx.setLineDash(j%2?[1,6]:[]);
      ctx.stroke();
      const a=clock*(.12+j*.026)+j*2.33;
      ctx.fillStyle=j%2?'#91aeff':'#8cfff3';
      ctx.shadowColor=ctx.fillStyle;
      ctx.shadowBlur=15;
      ctx.beginPath();
      ctx.arc(r*Math.cos(a),r*Math.sin(a),3.3,0,tau);
      ctx.fill();
      ctx.restore();
    }
    ctx.drawImage(layers,-360,-360+Math.sin(clock*.85)*7,720,720);
    if(visible&&!motion.matches)raf=requestAnimationFrame(paint);
  }
  function update(){
    cancelAnimationFrame(raf);
    if(visible)paint(performance.now());
  }
  motion.addEventListener('change',update);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(canvas);
})();

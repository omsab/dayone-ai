// Seven illustrations share the same isometric drawing plane.
function illustration(index, key) {
  const jade='#7cf7e1', ice='#81ccff', gold='#ffd39c';
  const ink='#0b2936', light='#d1fff4';
  const paint=id=>'url(#'+key+id+')';
  const edge=(x,y,w,h)=>`M${x} ${y}l${w} ${w*.5}v${h}l${-w} ${-w*.5}z`;
  const path=(p,c=jade,f='none',w=1.6)=>`<path d="${p}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
  const line=(x,y,a,b,c=jade,w=1.6)=>path('M'+x+' '+y+'L'+a+' '+b,c,'none',w);
  const dot=(x,y,c=gold,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="none"/>`;
  const group=(s,cls='float',offset=0)=>`<g class="${cls}" style="animation-delay:${offset}s">${s}</g>`;
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  function slab(x,y,r,h,colour) {
    return path(edge(x-r,y,r,h),colour,paint('left'))+
      path(`M${x+r} ${y}l${-r} ${r/2}v${h}l${r} ${-r/2}Z`,colour,paint('right'))+
      path(`M${x-r} ${y}l${r} ${-r/2} ${r} ${r/2} ${-r} ${r/2}Z`,colour,paint('top'));
  }
  let s=repeat(3,i=>`<ellipse cx="200" cy="274" rx="${188-20*i}" ry="${91-10*i}" fill="none" stroke="#90d7ea" stroke-opacity=".22" stroke-dasharray="${i===1?'3 7':'1 0'}"/>`);
  s+=slab(200,265,131,12,'#508e9c');
  s+=repeat(8,i=>line(92+i*12,282+i*6,96+i*12,284+i*6,ice,2));
  switch(index) {
    case 0: { // An open book
      let book=path('M44 210l150 89 162-89-155-84Z',ice,ink,3);
      book+=path('M45 195l150 83 161-83v14l-161 85-150-85Z',ice,paint('left'));
      book+=path('M195 279Q154 222 45 191L176 120Q261 138 312 202Z',light,paint('top'));
      book+=path('M195 279Q250 207 356 191L223 118Q155 139 99 202Z',jade,paint('left'));
      book+=path('M195 279Q183 199 141 134L262 75Q309 130 317 217Z',jade,paint('right'));
      book+=repeat(5,i=>line(179+8*i,144+i*17,251+9*i,109+i*18,i===2?gold:jade,3));
      s+=group(book); break;
    }
    case 1: { // Conversation
      let b=path('M62 88l157 72v99l-88-41-34 11v-27l-35-16Z',jade,paint('left'),2);
      b+=line(88,127,190,174,light,4)+line(88,148,159,181,jade,4);
      s+=group(b);
      b=path('M169 202l161-76v103l-32 15v31l-34-15-95 45Z',ice,paint('right'),2);
      b+=repeat(3,i=>dot(218+i*29,230-i*14,gold,6));
      s+=group(b,'float',-2);break;
    }
    case 2: { // Power and delivery
      for(let j=0;j<3;j++){
        const y=243-34*j;
        s+=slab(200,y,101,22,j===2?jade:ice)+repeat(4,i=>dot(120+10*i,y+22+5*i,i===1?gold:jade,2.4));
      }
      s+=group(path('M224 36L141 150H193L171 219L258 104H206Z',gold,paint('gold'),3));break;
    }
    case 3: { // A time series
      const points=[[101,210],[165,189],[228,128],[294,101]];
      points.forEach(([x,y],i)=>{const h=251+(i%2)*30-y;s+=slab(x,y,28,h,i%2?ice:jade)});
      s+=group(path('M101 172L165 151 228 90 294 63',gold,'none',3)+points.map(([x,y])=>dot(x,y-38,gold,5)).join(''));break;
    }
    case 4: { // Branch and merge
      const nodes=[[200,102],[99,185],[301,185],[200,265]];
      s+=path('M200 102L99 185 200 265 301 185 200 102V265',jade,'none',3);
      s+=group(path('M200 102L99 185 200 265 301 185 200 102V265',light,'none',4),'pulse');
      nodes.forEach(([x,y],i)=>{s+=slab(x,y-15,37,20,i===0?gold:jade)+dot(x,y-15,i===0?gold:light,6)});break;
    }
    case 5: { // Modular architecture
      s+=repeat(4,i=>line(200+90*Math.cos(i*Math.PI/2),114+45*Math.sin(i*Math.PI/2),200+90*Math.cos(i*Math.PI/2),260+45*Math.sin(i*Math.PI/2),'#418993'));
      for(let i=0;i<3;i++)s+=group(slab(200,232-70*i,99,16,[ice,jade,gold][i])+repeat(4,j=>dot(120+j*10,250-70*i+5*j,j===3?gold:light,2)), 'float',i*-1.5);
      s+=path('M166 92l34-17 34 17-34 17Z',gold,paint('gold'));break;
    }
    case 6: { // City route in a handset
      let phone=path('M141 91L251 43Q267 37 276 52L279 249Q279 263 267 270L155 321Q133 328 130 311L128 111Q128 98 141 91Z',ice,paint('left'),2);
      phone+=path('M151 98L260 50Q276 44 276 58L277 248Q277 259 266 264L155 315Q140 320 140 304V115Q140 103 151 98Z',jade,ink,2.6);
      phone+=line(191,93,222,79,light,4)+line(192,283,224,269,light,3);
      phone+=repeat(5,i=>line(150,147+26*i,268,94+26*i,'#245260'));
      const route='M166 245L206 208 178 180 242 126';
      phone+=path(route,jade,'none',3)+group(path(route,gold,'none',4),'pulse')+dot(166,245,light,6)+dot(206,208,jade)+dot(178,180,jade);
      phone+=path('M242 128Q206 102 227 85C251 65 278 89 242 128Z',gold,paint('gold'))+dot(242,97,ink,6);
      s+=group(phone);break;
    }
  }
  return `<svg class="illustration" viewBox="0 0 400 400" aria-hidden="true"><defs>
    <linearGradient id="${key}left" x2="1" y2="1"><stop stop-color="#278789"/><stop offset="1" stop-color="#0b2a3e"/></linearGradient>
    <linearGradient id="${key}right" x2="0" y2="1"><stop stop-color="#214e68"/><stop offset="1" stop-color="#0d1b32"/></linearGradient>
    <linearGradient id="${key}top" x2="1" y2=".6"><stop stop-color="#286b7c"/><stop offset="1" stop-color="#11313f"/></linearGradient>
    <linearGradient id="${key}gold" x2="0" y2="1"><stop stop-color="#fff5c8"/><stop offset="1" stop-color="#f59457"/></linearGradient>
  </defs>${s}</svg>`;
}

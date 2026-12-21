/* Bouquet web animation — adapted from the supplied lily_bouquet.py concept.
   Standalone canvas animation; no MP4 or external library required. */
(() => {
  const canvas = document.getElementById('flowerCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const TAU = Math.PI * 2;
  const species = [
    {name:'Lily', petals:6, size:1.02, colors:['#fff0f5','#f58aae','#b92e68'], shape:'point'},
    {name:'Mawar', petals:34, size:.72, colors:['#ffd2df','#ee709b','#9d2857'], shape:'rose'},
    {name:'Peony', petals:22, size:.82, colors:['#ffe0ec','#f49cbd','#c94f82'], shape:'ruffle'},
    {name:'Tulip', petals:6, size:.78, colors:['#ffe6ed','#f28aa7','#b83d62'], shape:'cup'},
    {name:'Hydrangea', petals:4, size:.43, colors:['#d9d7ff','#9b9be6','#5559a8'], shape:'cluster'},
    {name:'Baby breath', petals:5, size:.20, colors:['#fff9f5','#f6dfe9','#dfb8ce'], shape:'tiny'},
    {name:'Lavender', petals:5, size:.30, colors:['#e6d9ff','#ad8bdb','#7354a6'], shape:'spike'},
    {name:'Anggrek', petals:5, size:.78, colors:['#ffe4fa','#d889d2','#8b438f'], shape:'orchid'},
    {name:'Krisan', petals:30, size:.67, colors:['#fff2c7','#f2c85e','#bd8730'], shape:'thin'},
    {name:'Cosmos', petals:8, size:.68, colors:['#ffe1ee','#e88cb6','#a94b7c'], shape:'round'},
    {name:'Ranunculus', petals:26, size:.60, colors:['#fff0d9','#f2a66f','#b85a49'], shape:'layer'},
    {name:'Gerbera', petals:18, size:.76, colors:['#ffe0d6','#f27d83','#a93e54'], shape:'long'}
  ];
  let w=0,h=0,dpr=1, particles=[], targets=[], start=performance.now();
  const rand=(a,b)=>a+Math.random()*(b-a);
  function resize(){const r=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);w=Math.max(1,r.width);h=Math.max(1,r.height);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);makeParticles();}
  function makeParticles(){targets=[];particles=[];const cx=w*.5, cy=h*.39, scale=Math.min(w,h)*.34;
    // Particle targets follow the silhouette of the bouquet and its flower heads.
    for(let i=0;i<720;i++){let a=Math.random()*TAU, rr=Math.sqrt(Math.random());let x=cx+Math.cos(a)*scale*.76*rr;let y=cy+Math.sin(a)*scale*.72*rr; if(y>cy+scale*.4)y=cy+scale*.4+(y-(cy+scale*.4))*.45;targets.push({x,y});}
    for(let i=0;i<targets.length;i++)particles.push({x:rand(-w,w*2),y:rand(-h,h*2),tx:targets[i].x,ty:targets[i].y,phase:Math.random()*TAU,size:rand(.6,1.8)});
  }
  function gradient(x,y,r,c){const g=ctx.createRadialGradient(x-r*.3,y-r*.4,r*.05,x,y,r);g.addColorStop(0,c[0]);g.addColorStop(.62,c[1]);g.addColorStop(1,c[2]);return g;}
  function petal(x,y,angle,len,width,colors,shape,alpha=1){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.globalAlpha=alpha;ctx.fillStyle=gradient(0,-len*.48,len,colors);ctx.beginPath();
    if(shape==='point'||shape==='thin'||shape==='long'){ctx.moveTo(0,0);ctx.bezierCurveTo(-width*.9,-len*.25,-width*.5,-len*.92,0,-len);ctx.bezierCurveTo(width*.5,-len*.92,width*.9,-len*.25,0,0);}
    else if(shape==='cup'||shape==='orchid'){ctx.moveTo(0,0);ctx.bezierCurveTo(-width*1.2,-len*.25,-width*.95,-len*.9,0,-len);ctx.bezierCurveTo(width*.95,-len*.9,width*1.2,-len*.25,0,0);}
    else {ctx.ellipse(0,-len*.48,width,len*.53,0,0,TAU);}
    ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,245,250,.25)';ctx.lineWidth=.7;ctx.stroke();ctx.restore();}
  function flower(x,y,s,sp,t){const c=sp.colors, petals=sp.petals;ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*.45+x)*.035);
    if(sp.shape==='cluster'){
      for(let k=0;k<12;k++){const a=k*TAU/12;for(let j=0;j<4;j++){const b=a+j*TAU/4;petal(Math.cos(a)*s*.48,Math.sin(a)*s*.48,b,s*.28,s*.13,c,'round');}}
    } else if(sp.shape==='spike'){
      for(let k=0;k<7;k++){const yy=-s*.65+k*s*.19;for(let j=0;j<4;j++)petal(Math.sin(k*1.8+j)*s*.08,yy,j*TAU/4,s*.19,s*.09,c,'tiny');}
    } else {
      const layers=sp.shape==='rose'||sp.shape==='layer'||sp.shape==='ruffle'?3:1;
      for(let layer=layers-1;layer>=0;layer--){const n=petals+(layer?Math.round(petals*.28):0);for(let k=0;k<n;k++){const a=k*TAU/n+layer*.18;const len=s*sp.size*(1-layer*.22);const ww=sp.shape==='thin'?s*.055:sp.shape==='long'?s*.14:s*.22;petal(Math.cos(a)*s*.025,Math.sin(a)*s*.025,a,len,ww,c,sp.shape==='rose'?'cup':sp.shape==='layer'?'round':sp.shape);}}
    }
    const center=sp.shape==='lily'?'#d5a64e':sp.shape==='orchid'?'#e9bd55':'#f7d17b';ctx.fillStyle=center;ctx.beginPath();ctx.arc(0,0,s*.13,0,TAU);ctx.fill();ctx.fillStyle='#fff0b5';for(let k=0;k<7;k++){const a=k*TAU/7;ctx.beginPath();ctx.arc(Math.cos(a)*s*.09,Math.sin(a)*s*.09,s*.025,0,TAU);ctx.fill();}ctx.restore();}
  const layout=[[-.35,-.05,0],[-.05,-.18,1],[.30,-.04,2],[.02,-.38,3],[-.55,-.31,4],[.55,-.30,5],[-.30,-.48,6],[.36,-.47,7],[.0,-.04,8],[-.67,-.10,9],[.68,-.11,10],[.18,-.58,11]];
  function drawBouquet(t){const cx=w*.5, cy=h*.44, unit=Math.min(w,h)*.30;ctx.save();ctx.translate(cx,cy);
    // stems and foliage
    for(let i=0;i<13;i++){const x=(i-6)*unit*.075;ctx.beginPath();ctx.moveTo(x,unit*.05);ctx.quadraticCurveTo(x*1.2+rand(-2,2),unit*.52,x*.45,unit*1.42);ctx.strokeStyle=i%2?'#54794b':'#31583b';ctx.lineWidth=2.5;ctx.stroke();}
    for(let i=0;i<18;i++){const x=rand(-unit*.65,unit*.65), y=rand(unit*.25,unit*.95);ctx.save();ctx.translate(x,y);ctx.rotate(rand(-1.1,1.1));ctx.fillStyle=i%2?'#52794c':'#78945d';ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(unit*.23,-unit*.13,unit*.38,-unit*.02);ctx.quadraticCurveTo(unit*.18,unit*.17,0,0);ctx.fill();ctx.restore();}
    layout.forEach(([x,y,id],i)=>flower(x*unit,y*unit,unit*(i<4?.32:.24),species[id],t));
    // bouquet wrapping and ribbon
    ctx.beginPath();ctx.moveTo(-unit*.72,unit*.23);ctx.lineTo(unit*.72,unit*.23);ctx.lineTo(unit*.36,unit*1.38);ctx.lineTo(-unit*.36,unit*1.38);ctx.closePath();const paper=ctx.createLinearGradient(-unit,0,unit,0);paper.addColorStop(0,'#8f596e');paper.addColorStop(.5,'#e5b8ad');paper.addColorStop(1,'#9d6577');ctx.fillStyle=paper;ctx.fill();ctx.strokeStyle='#f4c9ce';ctx.lineWidth=1.4;ctx.stroke();
    ctx.beginPath();ctx.moveTo(-unit*.10,unit*.53);ctx.quadraticCurveTo(-unit*.42,unit*.30,-unit*.45,unit*.57);ctx.quadraticCurveTo(-unit*.35,unit*.79,-unit*.06,unit*.62);ctx.moveTo(unit*.10,unit*.53);ctx.quadraticCurveTo(unit*.42,unit*.30,unit*.45,unit*.57);ctx.quadraticCurveTo(unit*.35,unit*.79,unit*.06,unit*.62);ctx.strokeStyle='#f5c6d1';ctx.lineWidth=unit*.075;ctx.stroke();ctx.beginPath();ctx.arc(0,unit*.58,unit*.08,0,TAU);ctx.fillStyle='#f8d5dc';ctx.fill();ctx.restore();
    // small floating butterfly
    const bx=cx+Math.sin(t*.7)*unit*.9, by=cy-unit*1.05+Math.cos(t*.9)*unit*.1;ctx.save();ctx.translate(bx,by);ctx.rotate(Math.sin(t)*.2);ctx.fillStyle='rgba(142,206,255,.8)';const flap=.35+Math.abs(Math.sin(t*9))*.65;ctx.beginPath();ctx.ellipse(-5,0,8*flap,13, -.5,0,TAU);ctx.ellipse(5,0,8*flap,13,.5,0,TAU);ctx.fill();ctx.restore();
  }
  function frame(now){const t=(now-start)/1000, cycle=17.4, p=t%cycle, intro=4, outro=2.4;ctx.clearRect(0,0,w,h);const fadeIn=Math.min(1,p/intro),fadeOut=p>intro+11?Math.max(0,1-(p-intro-11)/outro):1,alpha=Math.min(fadeIn,fadeOut);ctx.save();ctx.globalAlpha=alpha;drawBouquet(t);ctx.restore();
    const gathering=p<intro, leaving=p>intro+11;particles.forEach((q,i)=>{let targetAlpha=1;if(gathering){const k=Math.min(1,Math.max(0,p/intro));const ease=1-Math.pow(1-k,3);q.x+=(q.tx-q.x)*(.018+ease*.055);q.y+=(q.ty-q.y)*(.018+ease*.055);targetAlpha=1-k*.65;}else if(leaving){const k=(p-intro-11)/outro;q.x+=Math.cos(i*12.3+t*2)*(1+k*4);q.y+=Math.sin(i*8.7+t*2)*(1+k*4);targetAlpha=1-k;}else{q.x+=(q.tx-q.x)*.025;q.y+=(q.ty-q.y)*.025;targetAlpha=.13;}
      if(targetAlpha>.01){ctx.globalAlpha=targetAlpha*(.4+.6*Math.sin(t*2+q.phase)**2);ctx.fillStyle=i%7===0?'#ffe5f1':'#f6b5d0';ctx.beginPath();ctx.arc(q.x,q.y,q.size,0,TAU);ctx.fill();}});ctx.globalAlpha=1;requestAnimationFrame(frame);}
  if('ResizeObserver'in window)new ResizeObserver(resize).observe(canvas.parentElement);else window.addEventListener('resize',resize);resize();requestAnimationFrame(frame);
})();

/* Heart web animation — inspired by the supplied love_heart.py particle heart. */
(() => {
  const canvas=document.getElementById('heartCanvas');if(!canvas)return;const ctx=canvas.getContext('2d');const TAU=Math.PI*2;
  const phrases=['I love you','Te amo',"Je t'aime",'Ti amo','Ich liebe dich','Eu te amo','愛してる','사랑해요','我爱你','Nakupenda','Te iubesc','Szeretlek','Anh yêu em'];
  let w=0,h=0,dpr=1,start=performance.now(),pts=[];
  const rand=(a,b)=>a+Math.random()*(b-a);
  function resize(){const r=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);w=Math.max(1,r.width);h=Math.max(1,r.height);canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);build();}
  function build(){pts=[];const n=2100;for(let i=0;i<n;i++){const a=Math.random()*TAU, rr=Math.sqrt(Math.random());const x=16*Math.pow(Math.sin(a),3)*rr/18;const y=(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*rr/18;pts.push({x,y,z:rand(-.22,.22),size:rand(.55,1.65),phase:rand(0,TAU),scatter:rand(1.8,3.2)});}}
  function heartPath(cx,cy,s){ctx.beginPath();ctx.moveTo(cx,cy+s*.28);ctx.bezierCurveTo(cx-s*.95,cy-s*.38,cx-s*.62,cy-s*.98,cx,cy-s*.48);ctx.bezierCurveTo(cx+s*.62,cy-s*.98,cx+s*.95,cy-s*.38,cx,cy+s*.28);}
  function frame(now){const t=(now-start)/1000,cycle=17.4,p=t%cycle,intro=3,outro=2.4;const gather=Math.min(1,p/intro),leave=p>intro+12?Math.min(1,(p-intro-12)/outro):0;const beat=1+.035*(Math.sin(TAU*1.15*t)+.32*Math.sin(TAU*2.3*t-.7));const rot=t*.32;ctx.clearRect(0,0,w,h);const cx=w*.5,cy=h*.47,s=Math.min(w,h)*.36;
    // subtle outer aura
    const aura=ctx.createRadialGradient(cx,cy,2,cx,cy,s*1.2);aura.addColorStop(0,'rgba(238,66,119,.18)');aura.addColorStop(1,'rgba(238,66,119,0)');ctx.fillStyle=aura;ctx.fillRect(0,0,w,h);
    pts.forEach((q,i)=>{let x=q.x*s*beat,y=-q.y*s*beat,z=q.z*s;const rx=x*Math.cos(rot)-z*Math.sin(rot),rz=x*Math.sin(rot)+z*Math.cos(rot);const depth=1+rz/(s*2.6);let px=cx+rx*depth,py=cy+y*depth;let alpha=1;
      if(p<intro){const k=1-Math.pow(1-gather,3);const sx=cx+Math.cos(q.phase+i)*s*q.scatter,sy=cy+Math.sin(q.phase*1.3+i)*s*q.scatter;px=sx+(px-sx)*k;py=sy+(py-sy)*k;alpha=.12+.88*k;}
      if(leave>0){const a=q.phase+i*.017;px+=(Math.cos(a)*s*q.scatter)*leave;py+=(Math.sin(a)*s*q.scatter)*leave;alpha=1-leave;}
      const glow=.55+.45*Math.sin(t*2.2+q.phase)**2;ctx.globalAlpha=alpha*glow;ctx.fillStyle=i%9===0?'#fff0f5':i%3===0?'#ffb6cc':'#f04b7a';ctx.shadowColor='#ff4d85';ctx.shadowBlur=5;ctx.beginPath();ctx.arc(px,py,q.size*depth,0,TAU);ctx.fill();});
    ctx.shadowBlur=0;ctx.globalAlpha=1;
    // Rotating rim keeps the 3D impression while preserving a clean heart silhouette.
    ctx.save();ctx.translate(cx,cy);ctx.scale(beat,beat);ctx.rotate(Math.sin(rot)*.08);ctx.strokeStyle='rgba(255,185,207,.32)';ctx.lineWidth=1.2;heartPath(0,0,s);ctx.stroke();ctx.restore();
    if(p>=intro&&p<intro+12){ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`600 ${Math.max(10,w*.032)}px Georgia,serif`;ctx.fillStyle='rgba(255,238,245,.9)';ctx.shadowColor='#ff7fa5';ctx.shadowBlur=9;phrases.forEach((v,i)=>{const yy=cy-s*.49+i*Math.min(17,s*.095);if(yy<cy+s*.42)ctx.fillText(v,cx,yy);});ctx.shadowBlur=0;ctx.font=`bold ${Math.max(12,w*.045)}px Arial,sans-serif`;ctx.fillStyle='#fff0f5';ctx.fillText('I LOVE YOU',cx,cy+s*.08);}
    requestAnimationFrame(frame);
  }
  if('ResizeObserver'in window)new ResizeObserver(resize).observe(canvas.parentElement);else window.addEventListener('resize',resize);resize();requestAnimationFrame(frame);
})();

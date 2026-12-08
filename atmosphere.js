(()=>{
 const canvas=document.getElementById('atmosphere'),ctx=canvas.getContext('2d'),rand=randomSource(1210);
 const motes=Array.from({length:140},()=>({x:rand(),y:rand(),phase:rand()*6.28,speed:.4+rand(),size:.6+rand()*1.6}));
 const streaks=Array.from({length:24},(_,i)=>({angle:i*2.39996,phase:rand(),speed:.1+rand()*.12}));
 let width,height,elapsed=0,previous=0,raf;
 function resize(){width=innerWidth;height=innerHeight;let d=Math.min(devicePixelRatio,1.5);canvas.width=width*d;canvas.height=height*d;ctx.setTransform(d,0,0,d,0,0)}
 function tail(x,y,endX,endY,alpha){let grad=ctx.createLinearGradient(x,y,endX,endY);grad.addColorStop(0,'rgba(170,154,255,0)');grad.addColorStop(.78,'rgba(214,175,255,'+alpha*.6+')');grad.addColorStop(1,'rgba(255,237,255,'+alpha+')');ctx.strokeStyle=grad;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(endX,endY);ctx.stroke();sparkle(ctx,endX,endY,alpha*4,'rgba(255,235,255,'+alpha+')')}
 function draw(now){if(previous && now-previous<32){raf=requestAnimationFrame(draw);return}elapsed+=previous?Math.min((now-previous)/1000,.1):0;previous=now;const t=motion?elapsed:0;ctx.clearRect(0,0,width,height);
   motes.slice(0,width<700?65:110).forEach((p,i)=>{let x=(width*p.x+Math.sin(t*.15+p.phase)*13),y=((height*p.y-t*p.speed*(scene===1?5:2))%height+height)%height;const alpha=(.45+.3*Math.sin(t*p.speed+p.phase));ctx.fillStyle='rgba(247,208,255,'+alpha+')';if(i%8===0)sparkle(ctx,x,y,p.size*2.8,ctx.fillStyle);else{ctx.beginPath();ctx.arc(x,y,p.size*.75,0,7);ctx.fill()}
     if(scene===1&&i%7===0){ctx.save();ctx.translate(x,y);ctx.rotate(p.phase+t*.22);ctx.beginPath();ctx.ellipse(0,0,2.3,5.4,0,0,7);ctx.fillStyle='rgba(232,180,221,.42)';ctx.fill();ctx.restore()}
   });
   if(scene===2){const cx=width*.5,cy=height*.49;for(const s of streaks){let z=(s.phase+t*s.speed)%1,r=z**2.35,k=(.7+.1*z)*Math.max(width,height),dx=Math.cos(s.angle)*r*k,dy=Math.sin(s.angle)*r*k;tail(cx+dx*(1-.24*z),cy+dy*(1-.24*z),cx+dx,cy+dy,Math.sin(z*Math.PI)*.85)}}else if(motion){for(let i=0;i<2;i++){let q=(t+i*4.7)%9/1.8;if(q>1)continue;let x=width*(.09+i*.39+q*.46),y=height*(.07+q*.29);tail(x-width*.09,y-height*.057,x,y,Math.sin(q*Math.PI)*.65)}}
   if(motion)raf=requestAnimationFrame(draw)
 }
 function resume(){cancelAnimationFrame(raf);previous=0;if(!document.hidden)raf=requestAnimationFrame(draw)}
 resize();resume();addEventListener('resize',()=>{resize();if(!motion)draw(performance.now())});document.addEventListener('visibilitychange',resume)
})();

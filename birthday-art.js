const TAU=Math.PI*2;
function surface(id){
 const el=document.getElementById(id),c=el.getContext('2d'),w=el.clientWidth,h=el.clientHeight,d=Math.min(devicePixelRatio,1.6);
 if(el.width!==Math.round(w*d)||el.height!==Math.round(h*d)){el.width=Math.round(w*d);el.height=Math.round(h*d)}
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);return {c,w,h}
}
const sugar=(()=>{
 const pts=[],r=randomSource(1012);
 function dot(a,rad,y,icing){pts.push([Math.cos(a)*rad,y,Math.sin(a)*rad,icing,r()])}
 for(const [radius,base,height] of [[.94,.61,.42],[.73,.18,.37],[.49,-.20,.32]]){
   for(let i=0;i<1150*radius;i++)dot(r()*TAU,radius,base-r()*height,false);
   for(let i=0;i<400*radius;i++)dot(r()*TAU,Math.sqrt(r())*radius,base-height,false);
   for(let i=0;i<400;i++){const a=i*TAU/400;dot(a,radius,base-height,true);dot(a,radius,base,true);dot(a,radius+.008,base-height+.048+.084*Math.abs(Math.sin(a*5)),true)}
 }return pts
})();
function drawCake(t){
 const {c,w,h}=surface('cake'),unit=Math.min(w/2.25,h/2.1),cy=h*.55,angle=t*.16,cos=Math.cos(angle),sin=Math.sin(angle);
 const glow=c.createRadialGradient(w/2,cy,1,w/2,cy,w*.47);glow.addColorStop(0,'#e44dc324');glow.addColorStop(1,'#d734eb00');c.fillStyle=glow;c.fillRect(0,0,w,h);
 const palette=['#a82f95','#cf46b1','#e76bce','#ff9fe3','#ffd3ef','#fff0ff'];for(const [x,y,z,icing,k] of sugar){const xx=x*cos-z*sin,zz=x*sin+z*cos,lum=(zz+1)*.46+.08*k;const size=(icing?1.25:.94)*unit/110;c.fillStyle=palette[icing?(zz>0?4:2):Math.min(4,Math.floor(lum*4.25))];c.fillRect(w/2+xx*unit,cy+(y+zz*.22)*unit,size,size)}
 const x=w/2,y=cy-.51*unit;c.fillStyle='#ffd6ef';c.fillRect(x-unit*.018,y-unit*.25,unit*.036,unit*.25);
 const flameY=y-unit*.3;const light=c.createRadialGradient(x,flameY,0,x,flameY,unit*.16);light.addColorStop(0,'#ffda91cc');light.addColorStop(1,'#ffb2c600');c.fillStyle=light;c.fillRect(x-unit*.16,flameY-unit*.16,unit*.32,unit*.32);c.fillStyle='#fff0c3';c.beginPath();c.ellipse(x,flameY,unit*.025,unit*(.048+.006*Math.sin(t*3)),.13,0,TAU);c.fill()
}
function drawParty(t){
 const {c,w,h}=surface('party'),u=Math.min(w*.00125,h*.00155,1.55);
 function balloon(x,y,r,palette,i){
   c.save();c.translate(x+Math.sin(t*.32+i)*4,y+Math.cos(t*.37+i)*5);c.rotate(.1*Math.sin(t*.4+i));c.strokeStyle='#b78e9880';c.lineWidth=1;
   c.beginPath();c.moveTo(0,r*1.23);c.bezierCurveTo(-r*.7,r*2,r*.6,r*2.5,-r*.24,r*3.3);c.stroke();
   const g=c.createRadialGradient(-r*.32,-r*.42,r*.04,r*.18,r*.16,r*1.31);g.addColorStop(0,'#fffcf6');g.addColorStop(.36,palette[0]);g.addColorStop(.82,palette[1]);g.addColorStop(1,palette[0]);c.fillStyle=g;c.beginPath();c.ellipse(0,0,r,r*1.19,0,0,TAU);c.fill();c.beginPath();c.moveTo(0,r*1.15);c.lineTo(-r*.10,r*1.31);c.lineTo(r*.10,r*1.31);c.fill();c.restore()
 }
 const colors=[['#ffdfec','#efaac9'],['#f3dffa','#cba9db'],['#ffecd2','#f0c0a3']];
 [[.025,.09,46,0],[.085,.02,31,0],[.93,.001,43,1],[.992,.09,49,0],[.965,.5,48,2],[1,.61,47,0],[.93,.66,38,1],[.978,.75,43,2]].forEach(([x,y,r,col],i)=>balloon(w*x,h*y,r*u,colors[col],i));
 c.save();c.translate(w*.045,h*.94);c.scale(u,u);c.rotate(-.035);
 function layer(x,y,width,height){let g=c.createLinearGradient(x,y,x+width,y);g.addColorStop(0,'#f4abc2');g.addColorStop(.45,'#ffdbe2');g.addColorStop(1,'#eaa3bc');c.fillStyle=g;c.beginPath();c.roundRect(x,y,width,height,12);c.fill();c.fillStyle='#fff0e7';c.beginPath();c.roundRect(x,y,width,13,7);c.fill();for(let k=0;k<width/15;k++){c.beginPath();c.ellipse(x+8+k*15,y+9,7,6+3*Math.sin(k*2),0,0,TAU);c.fill()}}
 layer(-72,-51,145,53);layer(-55,-91,110,42);for(let i=-1;i<=1;i++){c.fillStyle='#ffdbad';c.fillRect(i*24-2,-110,5,20);c.fillStyle='#efac62';c.beginPath();c.ellipse(i*24,-115,2.5,5+.6*Math.sin(t*3+i),0,0,TAU);c.fill()}c.restore();
 c.save();c.translate(w*.94,h*.94);c.rotate(-.36);c.scale(u,u);c.fillStyle='#e5bdab';c.fillRect(-2,-7,4,78);c.fillStyle='#ffe5ec';c.beginPath();c.arc(0,-15,33,0,TAU);c.fill();c.lineWidth=5;c.strokeStyle='#eca4c3';c.beginPath();for(let i=0;i<130;i++){const a=i*.119,r=i*.235;c.lineTo(Math.cos(a)*r,-15+Math.sin(a)*r)}c.stroke();c.restore();
}
let lastParty=-1000;
function partyLoop(now){if(scene!==1)return;if(!motion||now-lastParty>45||now===start){drawParty(motion?now*.001:0);lastParty=now}if(motion)frame=requestAnimationFrame(partyLoop)}
window.addEventListener('resize',()=>{if(document.body.dataset.scene==='1'&&!motion)drawParty(0)});

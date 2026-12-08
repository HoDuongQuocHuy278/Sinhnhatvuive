const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
function randomSource(seed){return ()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)}
function sparkle(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x,y,x+r*.7,y);c.quadraticCurveTo(x,y,x,y+r);c.quadraticCurveTo(x,y,x-r*.7,y);c.quadraticCurveTo(x,y,x,y-r);c.fill()}
function drawSky(){
 const el=document.querySelector('#sky'),c=el.getContext('2d'),w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio,1.5),rand=randomSource(1012);el.width=w*d;el.height=h*d;c.scale(d,d);c.fillStyle='#100c21';c.fillRect(0,0,w,h);
 function glow(x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
 glow(w*.85,h*.42,w*.58,'#442353');glow(w*.15,h*1.1,w*.55,'#322542');
 for(let i=0;i<300;i++){let x=rand()*w,y=h*(1.02-.77*x/w+.08*Math.sin(6*x/w)+(rand()+rand()+rand()-1.5)*.24);glow(x,y,(.016+rand()*.07)*w,'rgba(178,118,208,.025)')}
 for(let i=0;i<Math.min(4300,w*3);i++){let x=rand()*w,y=i%3?h*(1.02-.77*x/w+.08*Math.sin(6*x/w)+(rand()+rand()+rand()-1.5)*.23):rand()*h;c.fillStyle='rgba(239,215,255,'+(.12+rand()*.58)+')';c.beginPath();c.arc(x,y,.22+rand()*.68,0,7);c.fill()}
 for(let i=0;i<22;i++){let x=rand()*w,y=rand()*h,r=2+rand()*3.7;sparkle(c,x,y,r,'#d2b7e2');glow(x,y,r*2,'#cdb3eb22')}
 c.save();c.translate(w*.66,h*.53);c.rotate(-.29);c.strokeStyle='#d7b4e21b';c.lineWidth=.8;for(const n of [1,1.27]){c.beginPath();c.ellipse(0,0,w*.57*n,h*.23*n,0,0,Math.PI*2);c.stroke()}c.restore()
}
function drawJewel(){
 const el=document.querySelector('#jewel'),c=el.getContext('2d'),N=840;el.width=el.height=N;c.scale(N/600,N/600);let rand=randomSource(412);
 function pt(a,r){const x=16*Math.sin(a)**3,y=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a);return [300+x*12.4*r,290-y*12.4*r]}
 let halo=c.createRadialGradient(300,295,30,300,295,275);halo.addColorStop(0,'#e887d843');halo.addColorStop(1,'transparent');c.fillStyle=halo;c.fillRect(0,0,600,600);
 const ring=(front)=>{c.save();c.translate(300,320);c.rotate(-.32);for(let k=0;k<3;k++){c.beginPath();c.ellipse(0,0,250+k*9,66+k*6,0,front?0:Math.PI,front?Math.PI:2*Math.PI);c.strokeStyle=k===0?'#e9c6f2aa':'#c19bcf48';c.lineWidth=k===0?1.3:.75;c.stroke()}for(let i=0;i<70;i++){let a=(front?0:Math.PI)+rand()*Math.PI;c.fillStyle='#f5cfff99';c.beginPath();c.arc(Math.cos(a)*257,Math.sin(a)*70,rand()*1.6,0,7);c.fill()}c.restore()};ring(false);
 const rings=[Array.from({length:84},()=>[300,290])];for(let j=1;j<=20;j++){rings.push(Array.from({length:84},(_,i)=>pt((i+(rand()-.5)*.5)*Math.PI/42,(j+(j===20?0:(rand()-.5)*.7))/20)))}
 for(let j=1;j<=20;j++)for(let i=0;i<84;i++){let k=(i+1)%84,a=rings[j][i],b=rings[j][k],e=rings[j-1][i],f=rings[j-1][k];for(let tri of [[a,b,e],[b,f,e]]){let v=rand(),l=29+17*(1-j/20)+23*(1-a[0]/600)+17*Math.sin(i/8)+15*v+(j>18?15:0);c.fillStyle='hsl('+(290+v*42)+' 53% '+l+'%)';c.strokeStyle=c.fillStyle;c.lineWidth=.7;c.beginPath();c.moveTo(...tri[0]);c.lineTo(...tri[1]);c.lineTo(...tri[2]);c.closePath();c.fill();c.stroke()}}
 for(let i=0;i<5000;i++){let a=rand()*Math.PI*2,r=Math.sqrt(rand()),[x,y]=pt(a,r);c.fillStyle='rgba(255,226,255,'+(rand()*.62)+')';c.fillRect(x,y,rand()*1.8+.4,.9)}
 for(let i=0;i<60;i++){let [x,y]=pt(rand()*6.28,.5+rand()*.5);sparkle(c,x,y,rand()*4+1,'#ffe8ffcc')}ring(true);for(let [x,y,s] of [[95,188,9],[498,277,12],[190,456,6],[412,99,10],[72,340,5]])sparkle(c,x,y,s,'#ffeaff')
}
drawSky();drawJewel();window.addEventListener('resize',drawSky);

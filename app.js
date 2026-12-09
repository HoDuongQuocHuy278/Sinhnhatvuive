const $=s=>document.querySelector(s),sections=[...document.querySelectorAll('main>section')],hashes=['loi-mo','thiep','thien-ha','smile'];
const photos=Array.from({length:7}, (_,i) => 'assets/photo-'+(i+1)+'.jpg');
const cardPhotos=[1,2,7,6].map(i=>'assets/album-'+i+'.jpg');
const planetTextures=photos.map((_,i)=>{const img=new Image();img.src='assets/planet-'+(i+1)+'.jpg';return img});
const wishes=['Chúc em sinh nhật vui vẻ','Chúc em luôn hạnh phúc','Chúc em mãi xinh đẹp','Chúc em tất cả những điều dịu dàng','Chúc em luôn vui tươi','Chúc em luôn yêu đời','Mong em luôn được yêu thương','Chúc em ngủ ngon, mơ đẹp','Mong em có thật nhiều ngày bình yên','Chúc em vững bước trên đường mình chọn','Mong em luôn tìm thấy lý do để cười','Chúc em đi đến những nơi em mơ','Mong mọi dịu dàng đều tìm đến em','Chúc em một tuổi mới rực rỡ','Mong em có người lắng nghe mỗi ngày','Chúc em gặp nhiều điều bất ngờ đẹp','Mong hôm nay là một kỷ niệm thật vui','Chúc ước mơ của em thành hiện thực'];
let scene=-1,page=0,frame=0,start=0;
const flights=Array.from({length:7},(_,i)=>{
 const sat=document.createElement('div'),cube=document.createElement('div');
 sat.className='sat flight';cube.className='cube';cube.style.animationDuration=(21+i*2)+'s';cube.style.animationDelay=-i*3+'s';
 const faces=Array.from({length:6},()=>{const img=new Image();img.alt='';cube.append(img);return img});
 sat.append(cube);$('#orbits').append(sat);return {sat,faces,round:-1,animation:null}
});
const wishFlights=Array.from({length:3},()=>{
 const sat=document.createElement('div'),label=document.createElement('span');
 sat.className='sat flight wish-flight';label.className='flying-line';sat.append(label);
 document.querySelector('#orbits').append(sat);return {sat,label,round:-1,animation:null}
});
function launch(f,i,round,age){
 f.animation?.cancel();f.round=round;
 const index=(round+i)%photos.length;
 if(f.label)f.label.textContent=wishes[(round*wishFlights.length+i)%wishes.length];
 else for(const face of f.faces)face.src=planetTextures[index].src;
 const angle=(i+.5+(Math.random()-.5)*.72)*TAU/(f.label?3:7)+round*.51+(f.label ? .41 : 0);
 const dx=Math.cos(angle),dy=Math.sin(angle),w=$('#orbits').clientWidth,h=$('#orbits').clientHeight;
 const radius=.30+Math.random()*.12, bend=(Math.random()-.5)*.13;
 const labelWidth=f.label?f.label.offsetWidth:0;
 const pos=(r,offset,scale)=>{
   const limit=Math.max(0,(w-labelWidth*scale)/2-8);
   const x=Math.max(-limit,Math.min(limit,(dx*r-dy*offset)*w));
   return 'translate3d('+x+'px,'+((dy*r+dx*offset)*h)+'px,0) scale('+scale+')'
 };
 f.sat.style.zIndex=String(54+i);
 const poses=[
   {offset:0,opacity:0,transform:pos(radius*.42,0,.11)},
   {offset:.18,opacity:.86,transform:pos(radius*.52,bend*.25,.30)},
   {offset:.68,opacity:1,transform:pos(radius*.82,bend*.75,.84)},
   {offset:.86,opacity:1,transform:pos(radius,bend,1.12)},
   {offset:1,opacity:0,transform:pos(radius*1.17,bend,1.32)}
 ];
 if(!motion){f.sat.style.transform=poses[2].transform;f.sat.style.opacity=1;return}
 f.animation=f.sat.animate(poses,{duration:8100,fill:'both',easing:'linear'});f.animation.currentTime=age*1000
}const album=$('.album'),left=album.querySelector('.left'),right=album.querySelector('.right');
const letter='Hôm nay là ngày em có mặt trên đời. Anh mong tuổi mới sẽ cho em thêm nhiều buổi sáng thức dậy thấy lòng thật nhẹ, nhiều cuộc hẹn khiến em cười đến quên cả giờ về. Cứ làm những điều em thích, đi đến những nơi em mơ nhé. Chúc mừng sinh nhật em!';
function fillPaper(el,n){
 el.replaceChildren();el.classList.toggle('has-photo',n>0);
 if(n<0){el.innerHTML='<div class="dedication"><i>❦</i><em>Mừng<br>sinh nhật</em><span>10 · 12</span><i>❧</i></div>';return}
 if(n===0){const wrap=document.createElement('div'),heading=document.createElement('h2'),text=document.createElement('p');wrap.className='letter';heading.textContent='Gửi Hân,';text.textContent=letter;wrap.append(heading,text);el.append(wrap);return}
 const img=new Image();img.src=cardPhotos[n-1];img.alt='Ảnh sinh nhật trang '+(n+1);img.draggable=false;img.style.objectPosition=["50% 34%","50% 42%","50% 24%","50% 4%"][n-1];el.append(img)
}
const sheets=Array.from({length:6},(_,i)=>{const paper=document.createElement('div');fillPaper(paper,i-1);return paper});
const letterMeasure=document.createElement('div');
letterMeasure.className='paper letter-measure';
letterMeasure.setAttribute('aria-hidden','true');
letterMeasure.append(sheets[1].firstElementChild.cloneNode(true));
album.append(letterMeasure);
new ResizeObserver(([entry])=>{
 if(entry.contentRect.height>0)album.style.setProperty('--letter-height',Math.ceil(entry.contentRect.height+12)+'px');
}).observe(letterMeasure);
const albumReady=Promise.all(sheets.flatMap(p=>[...p.querySelectorAll('img')].map(img=>img.decode().catch(()=>{}))));
function mountPaper(el,n){
 const original=sheets[n+1];el.classList.toggle('has-photo',n>0);el.replaceChildren(original.firstElementChild.cloneNode(true))
}
let turning=false,turnToken=0;
const FLIP_MS=1000;
// Nhanh dần lúc nhấc trang, chậm dần lúc đặt xuống
const flipEase=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
function flipShade(el,cls){const s=document.createElement('div');s.className='flip-shade '+cls;s.setAttribute('aria-hidden','true');el.append(s);return s}
function imagesReady(...els){return Promise.all(els.flatMap(el=>[...el.querySelectorAll('img')].map(img=>img.complete&&img.naturalWidth?img.decode().catch(()=>{}):new Promise(r=>{img.onload=img.onerror=r}).then(()=>img.decode().catch(()=>{})))))}
function reportPage(){ $('#count').textContent=(page+1)+' / 5';$('#next').setAttribute('aria-label',page===4?'Mở thiên hà':'Trang tiếp theo') }
function resetAlbum(){turnToken++;turning=false;album.querySelector('.fold')?.remove();album.querySelectorAll('.flip-shade').forEach(s=>s.remove());page=0;mountPaper(left,-1);mountPaper(right,0);reportPage()}
async function showPage(n){
 if(turning||page===n||n<0||n>4)return;
 turning=true;const token=++turnToken,forward=n>page;
 await albumReady;if(token!==turnToken||scene!==1)return;
 const moving=forward?right:left,landing=forward?left:right;
 const oldSide=forward?page:page-1,newSide=forward?n-1:n;
 const sheet=document.createElement('div');sheet.className='fold '+(forward?'forward':'backward');sheet.setAttribute('aria-hidden','true');
 const faces=[];
 for(const [side,num] of [['front',oldSide],['reverse',newSide]]){
   const face=document.createElement('div');face.className='paper '+side;mountPaper(face,num);sheet.append(face);faces.push(face)
 }
 // Chờ ảnh của tờ lật giải mã xong rồi mới đặt lên, tránh khung hình trống gây giật
 await imagesReady(...faces);if(token!==turnToken||scene!==1)return;
 if(!motion){mountPaper(moving,forward?n:n-1);mountPaper(landing,newSide);page=n;turning=false;reportPage();return}
 // Gáy cục bộ: front khớp trang xuất phát (moving), reverse bị xoay 180° nên khớp trang đích (landing)
 const movingSpine=forward?'from-left':'from-right',landingSpine=forward?'from-right':'from-left';
 const frontShade=flipShade(faces[0],'face '+movingSpine),backShade=flipShade(faces[1],'face '+landingSpine);
 sheet.style.transform='rotateY(0deg)';
 album.append(sheet);mountPaper(moving,forward?n:n-1);
 await imagesReady(moving);if(token!==turnToken||scene!==1){sheet.remove();return}
 const movingCast=flipShade(moving,'cast '+movingSpine);
 const landingCast=flipShade(landing,'cast '+landingSpine);
 const dir=forward?-1:1;
 function paint(p){
   const deg=180*flipEase(p),rad=deg*Math.PI/180,c=Math.cos(rad),s=Math.sin(rad);
   sheet.style.transform='rotateY('+(dir*deg)+'deg)';
   // Mặt trước tối dần khi dựng lên (0°->90°), mặt sau sáng dần khi hạ xuống (90°->180°); hai đầu về 0 để khớp trang phẳng
   frontShade.style.opacity=(.48*(1-Math.max(c,0))).toFixed(3);
   backShade.style.opacity=(.48*(1-Math.max(-c,0))).toFixed(3);
   // Bóng đổ co/duỗi mượt theo hình chiếu mép tờ giấy (cos) + phần bóng mềm gần gáy (sin)
   const wMove=Math.min(1,Math.max(c,0)+.22*s),oMove=Math.min(.85,Math.max(c,0)*.72+s*.36);
   const wLand=Math.min(1,Math.max(-c,0)+.22*s),oLand=Math.min(.85,Math.max(-c,0)*.72+s*.36);
   movingCast.style.opacity=oMove.toFixed(3);movingCast.style.transform='scaleX('+wMove.toFixed(4)+')';
   landingCast.style.opacity=oLand.toFixed(3);landingCast.style.transform='scaleX('+wLand.toFixed(4)+')';
 }
 paint(0);
 await new Promise(done=>{
   let t0=null;
   requestAnimationFrame(function step(now){
     if(token!==turnToken){done();return}
     if(t0===null)t0=now;
     const p=Math.max(0,Math.min(1,(now-t0)/FLIP_MS));paint(p);
     if(p<1)requestAnimationFrame(step);else done()
   })
 });
 if(token!==turnToken||scene!==1){sheet.remove();movingCast.remove();landingCast.remove();return}
 // Dựng trang đích dưới tờ giấy, chờ ảnh sẵn sàng rồi mới gỡ tờ lật (không nháy)
 mountPaper(landing,newSide);movingCast.remove();
 await imagesReady(landing);
 requestAnimationFrame(()=>{sheet.remove();if(token===turnToken){page=n;turning=false;reportPage()}})
}
function next(){if(turning)return;if(page<4)showPage(page+1);else go(2)}
$('#prev').onclick=()=>{if(!turning){if(page)showPage(page-1);else go(0)}};$('#next').onclick=next;let touch=null, ignoreClickUntil=0;
const book=album,leaf=album;
leaf.onclick=()=>{if(performance.now()>ignoreClickUntil)next()};
leaf.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();next()}};
book.addEventListener('touchstart',e=>{touch=e.touches[0].clientX},{passive:true});
book.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touch;if(Math.abs(dx)>45){ignoreClickUntil=performance.now()+500;if(dx<0)next();else $('#prev').click()}});function go(n){if(location.hash!=='#'+hashes[n])location.hash=hashes[n];else display(n)}
function route(){display(Math.max(0,hashes.indexOf(location.hash.slice(1))))}
function display(n){cancelAnimationFrame(frame);scene=n;document.body.dataset.scene=n;start=performance.now();sections.forEach((el,i)=>el.hidden=i!==n);document.querySelectorAll('nav button').forEach((b,i)=>{b.classList.toggle('active',i===n);if(i===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});$('#step').textContent='0'+(n+1);if(n===1){resetAlbum();partyLoop(start)}if(n===2){nextCakeFrame=-1;[...flights,...wishFlights].forEach(f=>{f.round=-1;f.animation?.cancel();f.sat.style.opacity=0});galaxy(start)}if(n===3){$('#end').classList.remove('reveal');setupRain();rain(start)}}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));window.addEventListener('hashchange',route);
document.addEventListener('keydown',e=>{if(scene===1&&e.key==='ArrowRight')next();if(scene===1&&e.key==='ArrowLeft')$('#prev').click();if(scene===2&&(e.key==='ArrowRight'||e.key==='Enter'||e.key===' ')){e.preventDefault();go(3)}});
$('#galaxy').onclick=()=>{if(scene===2&&performance.now()-start>350)go(3)};
const GALAXY_DURATION=18;
function galaxy(now){
 const t=(now-start)/1000;
 if(t>=GALAXY_DURATION){go(3);return}
 wishFlights.forEach((f,i)=>{
   const elapsed=t-i*2.7;
   if(elapsed<0)return;
   const round=Math.floor(elapsed/8.1);
   if(round!==f.round)launch(f,i,round,elapsed-round*8.1)
 }); if(t>=nextCakeFrame){drawCake(motion?t:0);nextCakeFrame=t+1/24}
 flights.forEach((f,i)=>{
   const elapsed=t-i*8.1/flights.length;if(elapsed<0)return;
   const round=Math.floor(elapsed/8.1);
   if(round!==f.round)launch(f,i,round,elapsed-round*8.1)
 });
 frame=requestAnimationFrame(galaxy)
}
let nextCakeFrame=-1;const rainEl=$('#rain'),ctx=rainEl.getContext('2d');let targets=[],drops=[],rw,rh,lastTick=-1;
function setupRain(){rw=rainEl.clientWidth;rh=rainEl.clientHeight;const d=Math.min(devicePixelRatio,2);rainEl.width=rw*d;rainEl.height=rh*d;ctx.setTransform(d,0,0,d,0,0);let mask=document.createElement('canvas');mask.width=rw;mask.height=rh;let c=mask.getContext('2d'),size=Math.min(rw*.112,rh*.2,110);c.font='bold '+size+'px Arial';c.textAlign='center';c.textBaseline='middle';c.fillStyle='white';['CHÚC MỪNG','SINH NHẬT','10/12'].forEach((s,i)=>c.fillText(s,rw/2,rh/2+(i-1)*size*1.22));let pix=c.getImageData(0,0,rw,rh).data;targets=[];let gap=rw<600?3.3:5.7;for(let y=0;y<rh;y+=gap)for(let x=0;x<rw;x+=gap)if(pix[(Math.floor(y)*rw+Math.floor(x))*4+3]>100)targets.push([x,y,Math.random()*rh,Math.floor(Math.random()*10),gap]);drops=Array.from({length:Math.ceil(rw/16)},()=>[Math.random()*rh,40+Math.random()*65]);lastTick=-1}
function rain(now){let t=(now-start)/1000;if(t>=9){ctx.clearRect(0,0,rw,rh);$('#end').classList.add('reveal');return}let tick=Math.floor(t*24);if(tick!==lastTick){lastTick=tick;ctx.clearRect(0,0,rw,rh);ctx.font='13px monospace';drops.forEach(([offset,speed],i)=>{let y=(offset+(motion?t*speed:0))%(rh+130);for(let j=0;j<9;j++){ctx.fillStyle='rgba(218,158,250,'+((1-j/9)*.45)+')';ctx.fillText('10<>/{}01'[(tick+i+j)%9],i*16,y-j*14)}});let progress=motion?Math.min(1,Math.max(0,(t-1.3)/2.2)):1;ctx.fillStyle='#ffe5ff';if(t>1.3)for(let [x,y,off,d,gap] of targets){ctx.font=gap*1.33+'px monospace';ctx.fillText((d+Math.floor(t*2))%10,x,y-off*(1-progress)**2)}}frame=requestAnimationFrame(rain)}
window.addEventListener('resize',()=>{if(scene===3&&!$('#end').classList.contains('reveal'))setupRain()});
route();

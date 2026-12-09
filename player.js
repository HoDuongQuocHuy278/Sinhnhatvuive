(()=>{
 const audio=document.getElementById('audio');
 const toggle=document.getElementById('music-toggle');
 const label=toggle.querySelector('.music-label');
 const track=(window.birthdaySongs&&window.birthdaySongs[0])||{title:'1209',src:'music/1209.MP3'};
 let userPaused=false;

 audio.src=track.src;
 audio.loop=true;

 function sync(){
  const playing=!audio.paused&&!audio.ended;
  toggle.classList.toggle('playing',playing);
  toggle.setAttribute('aria-pressed',String(playing));
  label.textContent=playing?'Dừng':'Phát';
  toggle.title=playing?'Dừng nhạc':'Phát nhạc';
 }

 const gestureEvents=['pointerdown','touchstart','keydown','click'];
 function detachGestures(){
  for(const ev of gestureEvents)document.removeEventListener(ev,onFirstGesture,true);
 }
 async function start(){
  try{
   await audio.play();
   detachGestures();
  }catch{}
 }
 function onFirstGesture(e){
  if(userPaused||!audio.paused)return;
  if(e.target&&e.target.closest&&e.target.closest('#music-toggle'))return;
  start();
 }

 toggle.onclick=()=>{
  if(audio.paused){userPaused=false;start()}
  else{userPaused=true;detachGestures();audio.pause()}
 };

 audio.addEventListener('play',()=>{detachGestures();sync()});
 audio.addEventListener('pause',sync);
 audio.addEventListener('ended',sync);

 for(const ev of gestureEvents)document.addEventListener(ev,onFirstGesture,{capture:true,passive:true});
 sync();
 start();
})();

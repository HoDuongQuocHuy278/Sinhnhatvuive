(()=>{
 const get=id=>document.getElementById(id);
 const audio=get('audio'),menu=get('player'),toggle=get('music-toggle'),select=get('playlist'),status=get('audio-status');
 const tracks=[...window.birthdaySongs];let index=0,db;
 function list(){select.replaceChildren(...tracks.map((track,i)=>new Option(track.title,i)));select.value=String(index)}
 function choose(i){index=(i+tracks.length)%tracks.length;audio.src=tracks[index].src;get('song').textContent=tracks[index].title;select.value=String(index);status.textContent=''}
 async function play(){try{await audio.play()}catch(error){if(error.name!=='AbortError')status.textContent='Trình duyệt chưa phát được bài này.'}}
 function skip(offset){choose(index+offset);play()}
 function sync(){get('play').textContent=audio.paused?'Phát':'Tạm dừng';toggle.classList.toggle('playing',!audio.paused)}
 toggle.onclick=()=>{menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden))};
 document.addEventListener('click',e=>{if(!e.target.closest('.music'))close()});
 function close(){menu.hidden=true;toggle.setAttribute('aria-expanded','false')}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){close();toggle.focus()}});
 get('play').onclick=()=>audio.paused?play():audio.pause();
 get('stop').onclick=()=>{audio.pause();if(audio.readyState)audio.currentTime=0};
 get('back-song').onclick=()=>skip(-1);get('forward-song').onclick=()=>skip(1);
 select.onchange=()=>{choose(Number(select.value));play()};audio.onended=()=>skip(1);audio.onplay=sync;audio.onpause=sync;audio.onerror=()=>status.textContent='Trình duyệt chưa phát được bài này.';
 function append(file){tracks.push({title:file.name.replace(/\.[^.]+$/,''),src:URL.createObjectURL(file)})}
 list();choose(0);
 const ready=new Promise(resolve=>{try{const req=indexedDB.open('smile-birthday-music',1);req.onupgradeneeded=()=>req.result.createObjectStore('tracks',{autoIncrement:true});req.onerror=req.onblocked=()=>resolve();req.onsuccess=()=>{db=req.result;const read=db.transaction('tracks').objectStore('tracks').getAll();read.onsuccess=()=>{read.result.forEach(append);list();resolve()};read.onerror=()=>resolve()}}catch{resolve()}});
 get('files').onchange=async e=>{const files=[...e.target.files];e.target.value='';if(!files.length)return;await ready;const first=tracks.length;files.forEach(append);list();choose(first);play();
   if(db){try{const tx=db.transaction('tracks','readwrite');files.forEach(f=>tx.objectStore('tracks').add(f));tx.onabort=()=>status.textContent='Nhạc đã thêm cho lần mở này.'}catch{status.textContent='Nhạc đã thêm cho lần mở này.'}}
 };
})();

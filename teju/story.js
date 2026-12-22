'use strict';
const $=sel=>document.querySelector(sel), $$=sel=>Array.from(document.querySelectorAll(sel));
const chapters=['cover','beginning','little-things','gratitude','family','child','memories','distance','party','film','letter','bouquet'];
let active='cover', audioCtx=null, playing=false, musicTimer=null, micStream=null, micContext=null, micFrame=null, micRun=0;
function go(target,changeHash=true){
 if(!chapters.includes(target))target='cover';
 if(active==='party'&&target!=='party')stopMic();
 if(active==='film'&&target!=='film')$('#loveFilm').pause();
 active=target;
 $$('.story-scene').forEach(s=>s.classList.toggle('active',s.id===target));
 document.body.classList.toggle('cover-state',target==='cover');
 document.body.classList.toggle('film-state',target==='film');
 $('#homeBtn').hidden=target==='cover';
 if(changeHash&&location.hash!=='#'+target)history.pushState(null,'','#'+target);
 window.scrollTo({top:0,behavior:'instant'});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
$('#homeBtn').onclick=()=>go('cover');
$('#openGift').onclick=()=>{let b=$('#openGift');if(b.classList.contains('opening'))return;b.classList.add('opening');hearts(b);setTimeout(()=>{b.classList.remove('opening');go('beginning')},650)};
window.addEventListener('hashchange',()=>go(location.hash.slice(1),false));
function confetti(){for(let i=0;i<75;i++){let d=document.createElement('i');d.className='confetti';let colors=['#ad3e50','#eec275','#91badd','#eab5c1','#f5e4b6','#70ab95'];d.style.left=Math.random()*100+'vw';d.style.background=colors[i%colors.length];d.style.animationDelay=Math.random()*.65+'s';d.style.setProperty('--drift',(Math.random()*180-90)+'px');d.style.rotate=Math.random()*360+'deg';document.body.appendChild(d);setTimeout(()=>d.remove(),3500)}}
function hearts(el){let r=el.getBoundingClientRect();for(let i=0;i<15;i++){let h=document.createElement('span');h.textContent=['♥','♡','✦'][i%3];h.className='floating-heart';h.style.left=r.left+r.width/2+(Math.random()*70-35)+'px';h.style.top=r.top+r.height/2+'px';h.style.setProperty('--drift',(Math.random()*220-110)+'px');document.body.append(h);setTimeout(()=>h.remove(),1700)}}
function tone(freq,at,duration=.22,gain=.025){if(!audioCtx)return;const osc=audioCtx.createOscillator(),vol=audioCtx.createGain();osc.type='sine';osc.frequency.value=freq;vol.gain.setValueAtTime(.0001,at);vol.gain.exponentialRampToValueAtTime(gain,at+.015);vol.gain.exponentialRampToValueAtTime(.0001,at+duration);osc.connect(vol).connect(audioCtx.destination);osc.start(at);osc.stop(at+duration+.03)}
// An original gentle music-box phrase, not an existing song.
const melody=[392,494,523,659,587,494,440,392,330,392,440,523,494,392,349,330,392,494,587,523,440,392,330,392];
let noteIndex=0;
function tickMusic(){if(!playing||!audioCtx)return;let t=audioCtx.currentTime+.03;tone(melody[noteIndex%melody.length],t,.4,.027);if(noteIndex%4===0)tone([196,220,175,165][Math.floor(noteIndex/4)%4],t,.7,.012);noteIndex++}
$('#sound').addEventListener('click',async()=>{if(playing){playing=false;clearInterval(musicTimer);$('#sound').setAttribute('aria-pressed','false');$('#sound span').textContent='Play music';return}try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();await audioCtx.resume();playing=true;$('#sound').setAttribute('aria-pressed','true');$('#sound span').textContent='Pause music';tickMusic();musicTimer=setInterval(tickMusic,450)}catch{$('#sound span').textContent='Sound unavailable'}});
let phase=0;let lit=Array(5).fill(false);const prompt=$('#partyPrompt'),action=$('#partyAction'),party=$('#partyCard');
for(let i=0;i<5;i++){const b=document.createElement('button');b.className='candle';b.type='button';b.disabled=true;b.setAttribute('aria-label','Light candle '+(i+1));b.innerHTML='<span class="wick"></span><span class="candle-stick"></span><span class="flame"></span>';b.onclick=()=>{if(phase===2){lit[i]=true;updateParty()}};$('#candles').append(b)}
function updateParty(){party.classList.toggle('lights',phase>=1);party.classList.toggle('decorated',phase>=2);$$('.candle').forEach((c,i)=>{c.disabled=phase!==2||lit[i];c.classList.toggle('lit',lit[i]);c.setAttribute('aria-label','Candle '+(i+1)+(lit[i]?' is lit':phase===3?' is out':' — tap to light'));if(phase!==3)c.classList.remove('blown')});$('#micBtn').hidden=true;$('#partyNext').hidden=true;$('#partyReset').hidden=true;action.hidden=false;
 if(phase===0){prompt.textContent='First, turn on the party lights!';action.textContent='Turn on the lights ✦'}
 if(phase===1){prompt.textContent='Time to decorate your birthday cake.';action.textContent='Add the decorations ♡'}
 if(phase===2){const n=lit.filter(Boolean).length;if(n<5){prompt.textContent='Tap each candle to light it ('+n+'/5).';action.textContent='Light all candles'}else{prompt.textContent='Close your eyes, Kannaya. Make a wish!';action.textContent='Blow out the candles';$('#micBtn').hidden=false}}
 if(phase===3){prompt.textContent='Happy birthday, Mahi! I hope all your wishes come true. ♥';action.hidden=true;$('#partyNext').hidden=false;$('#partyReset').hidden=false}
}
function blow(){if(phase!==2||!lit.every(Boolean))return;stopMic();phase=3;lit.fill(false);updateParty();$$('.candle').forEach(c=>c.classList.add('blown'));confetti();$('#micStatus').textContent='';}
action.addEventListener('click',()=>{if(phase===0)phase=1;else if(phase===1)phase=2;else if(phase===2){if(lit.every(Boolean)){blow();return}lit.fill(true)}updateParty()});
$('#partyReset').addEventListener('click',()=>{stopMic();phase=0;lit.fill(false);$('#micStatus').textContent='';updateParty()});
function stopMic(){micRun++;if(micFrame)cancelAnimationFrame(micFrame);micFrame=null;if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null}if(micContext){micContext.close().catch(()=>{});micContext=null}$('#micBtn').disabled=false;$('#micBtn').textContent='Blow using microphone'}
$('#micBtn').addEventListener('click',async()=>{if(micStream){stopMic();$('#micStatus').textContent='Microphone off. You can tap to blow.';return}if(!navigator.mediaDevices?.getUserMedia){$('#micStatus').textContent='Microphone not supported here. Tap “Blow out the candles” instead.';return}let run=++micRun;try{$('#micBtn').disabled=true;$('#micStatus').textContent='Allow microphone access to make your wish.';const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});if(run!==micRun||active!=='party'){stream.getTracks().forEach(x=>x.stop());return}micStream=stream;micContext=new (window.AudioContext||window.webkitAudioContext)();await micContext.resume();let ana=micContext.createAnalyser();ana.fftSize=1024;micContext.createMediaStreamSource(micStream).connect(ana);let arr=new Uint8Array(ana.fftSize),loud=0,started=performance.now();$('#micBtn').disabled=false;$('#micBtn').textContent='Stop microphone';$('#micStatus').textContent='Blow steadily toward the mic! No audio is recorded or uploaded.';let frame=()=>{if(!micStream||run!==micRun)return;ana.getByteTimeDomainData(arr);let sq=0;for(let i=0;i<arr.length;i++)sq+=((arr[i]-128)/128)**2;let rms=Math.sqrt(sq/arr.length);if(performance.now()-started>500){loud=rms>.065?loud+1:Math.max(0,loud-2);if(loud>7){blow();return}}micFrame=requestAnimationFrame(frame)};frame()}catch{if(run===micRun){stopMic();$('#micStatus').textContent='Microphone unavailable or permission denied. Tap the blow button instead.'}}});
updateParty();
const printMessages=[
'My favorite person.','I still feel lucky that I met you.','That smile, Kannaya.','My favorite place is beside you.','We will never stop being silly.','I want more little days like this.','My heart feels at home with you.','You and your Buddi, always.','Thank you for letting me be myself.','Nuvvu navvithe naaku chaalu.','Everything is sweeter when you’re here.','Naa Kannaya, my Mahi.','This is what happiness looks like to me.','Just one more photo, please!','Thank you for all the adventures.','May we always find time for each other.','My favorite travel companion.','Naa Chinnu, so cute kada?','I love our little world.','Even in difficult times, you stood beside me.','More sunsets with you, please.','You listen to me; you understand me.','I love the child in us.','Being silly together is my favorite.','If I could keep a moment, it would be one like this.','You have made the ordinary days special.','Naa maataki viluva ichinanduku thank you.','I love you, Kannaya.','My little peace in a big world.','More trips, more pictures, more memories.','You always treat me with respect.','Just you, with that smile I love.','Thank you for being so patient with me.','Our little adventures mean so much.','A moment I am grateful for.','Manam iddaram, a perfect little team.','With you, I can be myself.','Every season, more of us.','To everything still waiting for us.'
];
let printIndex=-1;
function printMemory(index){const n=memoryFiles.length;if(index<0||index>=n)return;printIndex=index;const f=memoryFiles[index],caption=printMessages[index%printMessages.length];const p=$('#cameraPrint');p.hidden=false;p.dataset.memory=f;p.dataset.memoryCaption=caption;$('#printImage').src='memories/'+f;$('#printCaption').textContent=caption; p.style.animation='none';void p.offsetWidth;p.style.animation='';$('#printStatus').textContent=(index+1)+' / '+n;$('#printPrev').disabled=index===0;$('#printNext').textContent=index===n-1?'Print again':'Next print';if(playing&&audioCtx){tone(523,audioCtx.currentTime,.09,.03);tone(659,audioCtx.currentTime+.08,.12,.025)}}
const nextPrint=()=>printMemory(printIndex>=memoryFiles.length-1?0:printIndex+1);
$('#shutter').addEventListener('click',nextPrint);$('#printNext').addEventListener('click',nextPrint);$('#printPrev').addEventListener('click',()=>printMemory(printIndex-1)); 
document.addEventListener('click',e=>{const b=e.target.closest('[data-memory]');if(!b||!b.dataset.memory)return;$('#fullPhoto').src='memories/'+b.dataset.memory;$('#fullCaption').textContent=b.dataset.memoryCaption;$('#memoryDialog').showModal()});
$('#memoryDialog').querySelector('.close').onclick=()=>$('#memoryDialog').close();$('#memoryDialog').addEventListener('click',e=>{if(e.target===$('#memoryDialog'))$('#memoryDialog').close()});
$('#laughBtn').onclick=()=>{hearts($('#laughBtn'));$('#laughText').textContent='You + me = two little kids who somehow became adults. ♥';$('#laughBtn').textContent='Hehe, again!'};
$('#replayFilm').onclick=()=>{let v=$('#loveFilm');v.currentTime=0;v.play().catch(()=>{})};
$('#loveFilm').addEventListener('play',()=>{if(playing){playing=false;clearInterval(musicTimer);$('#sound').setAttribute('aria-pressed','false');$('#sound span').textContent='Music'}});
$('#hugBtn').onclick=()=>{hearts($('#hugBtn'));$('#hugReply').textContent='A biggg hug, Kannaya. I love you. — Your Titthi ♡'};
go(location.hash.slice(1)||'cover',false);

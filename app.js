'use strict';
const $=id=>document.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const path=k=>'assets/'+k+'.webp';
const photo=(key,caption,cls='',alt=caption)=>`<button class="polaroid ${cls}" data-photo="${key}" data-caption="${caption}"><span class="photo-window"><img src="${path(key)}" alt="${alt}"></span><span class="photo-caption">${caption}</span></button>`;
const doodle=(sym,cls='')=>`<span aria-hidden="true" class="doodle ${cls}">${sym}</span>`;
const te=(line)=>`<p class="telugu" lang="te">${line}</p>`;
const family=[
 {name:'Kannaya',role:'Amma’s Kannaya',pics:[['mom-child','Amma feeding her little Kannaya'],['mom-garden','A little moment with Amma'],['family-car','That laugh in the car']],message:'Mahi, that old photo of Amma feeding you is one of my favourites. You were such a tiny fellow then! Now, you’re the one who wants to make sure everyone at home is okay. I hope Amma gets to see you happy and carefree, just as you were in that little picture. Of all the things you’ll become in life, being her Kannaya will always be the sweetest.',telugu:'ఎంత పెద్దవాడైనా అమ్మకి నువ్వు ఎప్పటికీ తన చిన్న కన్నయ్యవే.'},
 {name:'Chinnu',role:'Nanna’s Chinnu',pics:[['family-outside','Together with Nanna and family'],['family-temple','A family temple visit'],['blessing1','Nanna’s and Amma’s blessings']],message:'There’s something about the pictures of Nanna blessing you on your birthdays that stays with me. The little boy in the party hat grew into a son who wants to stand beside his family through everything. That says so much about you, Mahi. I hope you give Nanna plenty more reasons to smile, and that he gets to watch you live the happy life you deserve.',telugu:'ఎంత ఎదిగినా నాన్నకి నువ్వు ఎప్పటికీ తన చిన్నువే.'},
 {name:'Laddu',role:'Guddu’s Laddu',pics:[['sister-smiles','Laddu and Guddu, all smiles'],['sister-selfie','One normal photo… almost!'],['sister-scooter','A little roadside mischief']],message:'Laddu and Guddu — even your nicknames for each other are adorable! Looking through your photos, I love how you can go from a perfectly respectable picture to making faces or teasing each other. Mahi, the way you care about your family makes me wish every sister could have a brother like you. Keep annoying Guddu just a little, and keep being the brother she can count on, always.',telugu:'లడ్డూ, గుడ్డూ… మీ ఇద్దరి అనుబంధం ఎప్పటికీ ఇలాగే ఉండాలి.'}
];
const openedNames=new Set();
const pages=[
 {mark:'A birthday wish',next:'Meet little Mahi',left:()=>`<div class="greeting-page"><span class="hand gold">Hooray, it’s your day!</span><h2>Happy<br>birthday,<br><em>Mahi!</em></h2><p class="body-copy">Twenty-seven years ago, a little boy came into this world. And somehow, after all these years, he’s still that sweet kid who finds it almost impossible to say no to the people he cares about.</p>${te("పుట్టినరోజు శుభాకాంక్షలు, మహి!")}<span class="hand note">Today is all about you, for once!</span>${doodle('✧','top-right')}${doodle('✦','bottom-left')}</div>`,
 right:()=>`<div class="birthday-portrait">${photo('hero','happy 27th, Mahi!','hero-photo','Mahi smiling in a checked shirt')}<div class="age-badge">27<span>years of you</span></div>${photo('baby','always a kid at heart','baby-mini','Mahi as a toddler')}</div><p class="photo-note">Same sweet kid, just a little taller. ♡</p>`},
 {mark:'The little years',next:'Birthday memories',left:()=>`<span class="hand">28 December 1999</span><h2>And so,<br>the story<br><em>began.</em></h2><p class="body-copy">I didn’t know you when you were this little, but looking at these pictures makes me smile. That serious little face, the folded hands, the school days… who knew that tiny boy would grow into someone who means so much to so many people?</p><p class="hand note">Little Mahi had no idea how loved he would be.</p>${doodle('✿','bottom-right')}`,
 right:()=>`<div class="child-collage">${photo('baby','little Kannaya','child-one','Mahi as a toddler')}${photo('prayer','the sweetest little smile','child-two','Young Mahi sitting with folded hands')}${photo('teen','the school years','child-three','Mahi as a teenager')}${photo('college','a classroom memory','child-four','Mahi smiling in a classroom')}</div><p class="photo-note">Tap any photo to revisit the moment.</p>`},
 {mark:'Birthday memories',next:'The people who mean home',left:()=>`<span class="hand">Then and now</span><h2>Different cakes,<br><em>same love.</em></h2><p class="body-copy">Look at you in that little suit, letting Nanna feed you cake. Years later, there you are between Amma and Nanna receiving their blessings. And then, at another birthday, laughing so hard you hide your face! I love that the little boy in you is still there.</p><div class="little-cake-icon" aria-hidden="true"><i></i><b>✦</b><span>♡</span></div><p class="hand note">May you always have people to share your cake with.</p>`,
 right:()=>`<div class="birthday-album">${photo('child-birthday','the little gentleman','old-bday','Mahi celebrating a childhood birthday')}${photo('blessing-cake','Amma and Nanna’s blessings','new-bday','Mahi receiving blessings from parents beside a cake')}${photo('adult-cake','that familiar laugh','last-bday','Mahi laughing on his birthday')}</div>`},
 {mark:'Home',next:'The grown-up kid',left:()=>`<div class="family-left"><span class="hand">Three names, a thousand memories</span><h2>Home<br>has <em>three<br>little names.</em></h2><p class="body-copy">What I love most about you is how much your family matters to you. When they need you, you’re there. Their happiness is yours, too. No matter how grown-up you get, these three little names take you right back home.</p><p class="hand note">Some names are a whole world of love.</p>${photo('family-temple','all four together','family-mini','Mahi with his family at a temple')}</div>`,
 right:()=>`<div class="envelopes">${family.map((f,i)=>`<button class="envelope-button ${openedNames.has(i)?'read':''}" data-family="${i}"><span class="envelope envelope-${i}"><span class="envelope-paper"><img src="${path(f.pics[0][0])}" alt=""></span><b>${openedNames.has(i)?'✓':f.name[0]}</b></span><span class="envelope-label"><strong>${f.name}</strong><small>${f.role}</small><span>${openedNames.has(i)?'Read again':'Open the letter'}</span></span></button>`).join('')}</div><p class="photo-note">Three little envelopes, three reasons you’re so loved.</p>`},
 {mark:'Still a little kid',next:'A few adventures',left:()=>`<span class="hand">All grown up… kind of!</span><h2>27 going on<br><em>7.</em></h2><p class="body-copy">Please tell me how someone can be so responsible one minute and make the funniest face the next! These photos make me laugh every time. You’re a good guy, Mahi, but honestly, the little kid in you is just as special.</p><p class="hand note">Tap the mystery pictures!</p>${doodle('✧','top-right')}`,
 right:()=>`<div class="flip-photos">${[['funny','the legendary smile'],['glasses','the coolest guy'],['dog','the best little sidekick']].map(([k,label],i)=>`<button class="flip-photo" data-flip="${i}" aria-label="Reveal mystery photo ${i+1}" aria-pressed="false"><span class="flip-inner"><span class="flip-back"><b>✦</b><span>Guess what’s inside?</span></span><span class="flip-front"><img src="${path(k)}" alt="${label}"><span>${label}</span></span></span></button>`).join('')}</div>`},
 {mark:'Adventures',next:'Time for cake!',left:()=>`<span class="hand">Oh, the places you’ll go!</span><h2>Keep<br>collecting<br><em>moments.</em></h2><p class="body-copy">I love seeing you out in the world doing things just for yourself — exploring new places, cycling through the trees, standing by the water. I hope you get a thousand more moments like these, with no worries about what you need to do for everyone else.</p><p class="hand note">More places, more peace, more reasons to smile.</p>`,
 right:()=>`<div class="postcards">${photo('chicago','new places','post-one','Mahi by the Chicago river')}${photo('bike','little adventures','post-two','Mahi on a bicycle in the woods')}${photo('lake-new','a little peace by the water','post-three','Mahi by the lake')}${photo('campfire','warm little moments','post-four','Mahi sitting near a campfire')}</div><p class="photo-note">Tap any postcard to revisit the moment.</p>`},
 {mark:'Make a wish',next:'One last little letter',left:()=>`<div class="wish-copy"><span class="hand gold">Before the last page…</span><h2>Make<br><em>a wish.</em></h2><p class="body-copy">You’re always ready to say yes when someone needs you. So here’s my birthday request: for these two candles, make a wish that’s just yours. Not for work, not for the family, not for anyone else. You deserve to be looked after, too.</p>${te("ఎప్పుడూ ఇలాగే నవ్వుతూ, సంతోషంగా ఉండాలి.")}<p class="hand note">This one’s for your happiness.</p><button id="blowAll" class="inline-btn">Blow out the candles</button><p class="wish-status" id="wishStatus" aria-live="polite">Tap the candles or blow them all out.</p></div>`,
 right:()=>`<div class="cake-stage"><div class="cake-sparkle">✦</div><div class="cake-sparkle right">✧</div><div class="cake"><div class="candles"><button class="candle c2" data-candle aria-label="Blow out candle 2"><i></i>2</button><button class="candle c7" data-candle aria-label="Blow out candle 7"><i></i>7</button></div><div class="cake-top"></div><div class="cake-middle"><span>Mahi</span><i></i><i></i><i></i></div><div class="cake-base"></div><div class="cake-plate"></div></div><p class="hand">Happy birthday!</p></div>`},
 {mark:'A little letter',next:'Read from the beginning',left:()=>`<div class="final-left"><span class="hand gold">For all the years still ahead</span><h2>Dear<br><em>Mahi,</em></h2><p class="body-copy">Some things are easier to write than to say out loud. So here’s one last little note from a friend who feels genuinely lucky to know you.</p><button class="final-envelope" id="openLetter" aria-label="Open the final birthday letter"><span class="final-flap"></span><b>✦</b><span class="hand">For Mahi</span></button><span class="photo-note">Open this one last letter.</span></div>`,
 right:()=>`<div class="final-photo">${photo('hero','the best is still to come','final-hero','Mahi smiling')}${doodle('✦','top-right')}</div><p class="hand final-note">Never lose that smile, okay?</p><p class="final-date">28 December 2026</p>`}
];
const letter=`<div class="letter-paper"><span class="hand gold">A little birthday note</span><h2 id="popTitle">Dear Mahi,</h2><p>While putting these pictures together, I kept stopping to smile at the little boy in the old photos. I wish he could see you now. Not because of how much you’ve grown, or how far you’ve travelled, but because of the person you’ve become.</p><p>You have this lovely habit of saying yes to the people you care about, even when it might be easier to say no. It’s one of the things I admire most about you. Amma has her Kannaya, Nanna has his Chinnu, and Guddu has her Laddu. I think they’re incredibly lucky to have you.</p><p>But on your 27th birthday, I want to tell you something as a friend: you don’t have to be the strong one all the time. I hope this year brings you people who check on you without being asked, days where you can put your feet up and laugh without a care, and little surprises that make you as happy as you make others.</p><p>And please, never change that big heart of yours. The world could use more people like you.</p>${te("నీ మంచి మనసుకి ఎప్పుడూ మంచే జరగాలి. ఎప్పుడూ సంతోషంగా ఉండాలి, మహి!") }<p class="hand signoff">Happy 27th, Mahi. I’m really glad I know you. ♡</p></div>`;


let index=0,busy=false,opened=false,openTimer;
const mobileProgress=$('mobileProgress');
pages.forEach(()=>mobileProgress.append(document.createElement('span')));
mobileProgress.setAttribute('aria-valuemax',pages.length);
function updateMobileChapter(i){
 $('mobileChapter').textContent=pages[i].mark;
 $('mobileCount').textContent=(i+1)+' / '+pages.length;
 mobileProgress.setAttribute('aria-valuenow',i+1);
 mobileProgress.setAttribute('aria-valuetext',pages[i].mark+', chapter '+(i+1)+' of '+pages.length);
 Array.from(mobileProgress.children).forEach((segment,n)=>segment.className=n<i?'past':n===i?'current':'');
 $('book').dataset.chapter=String(i);
}

const pocketMedia=matchMedia('(max-width:650px)');
function buildPocketScene(p,i){
 const left=document.createElement('template'),right=document.createElement('template');
 left.innerHTML=p.left();right.innerHTML=p.right();
 const l=left.content,r=right.content;
 const markup=(scope,selector)=>scope.querySelector(selector)?.outerHTML||'';
 const heading=l.querySelector('h2');
 const title=heading.innerHTML.replace(/<br\s*\/?\s*>/gi,' ');
 const kicker=l.querySelector('.hand')?.textContent||p.mark;
 const body=markup(l,'.body-copy'),telugu=markup(l,'.telugu'),note=markup(l,'.note');
 let visual='',after='';
 switch(i){
 case 0: visual=markup(r,'.birthday-portrait');after=markup(r,'.photo-note');break;
 case 1: visual=markup(r,'.child-collage');after=markup(r,'.photo-note');break;
 case 2: visual=markup(r,'.birthday-album');break;
 case 3: visual='<div class="pocket-home">'+markup(l,'.family-mini')+markup(r,'.envelopes')+'</div>';after=markup(r,'.photo-note');break;
 case 4: visual=markup(r,'.flip-photos');break;
 case 5: visual=markup(r,'.postcards');after=markup(r,'.photo-note');break;
 case 6: visual=markup(r,'.cake-stage')+'<div class="pocket-wish-controls">'+markup(l,'#blowAll')+markup(l,'#wishStatus')+'</div>';break;
 case 7: visual='<div class="pocket-finale">'+markup(r,'.final-photo')+'<div class="pocket-final-letter">'+markup(l,'#openLetter')+markup(l,'.photo-note')+'</div></div>';after=markup(r,'.final-note')+markup(r,'.final-date');break;
 }
 return '<div class="scene-heading"><p class="hand scene-kicker">'+kicker+'</p><h2>'+title+'</h2></div><div class="scene-memories">'+visual+'</div><div class="scene-paper">'+body+telugu+note+after+'</div>';
}
function renderPage(i){
 index=i;const p=pages[i];
 const mobile=pocketMedia.matches;
 $('leftPage').hidden=mobile;$('rightPage').hidden=mobile;$('mobileScene').hidden=!mobile;
 if(mobile){$('leftPage').replaceChildren();$('rightPage').replaceChildren();$('mobileScene').innerHTML=buildPocketScene(p,i)}
 else{$('mobileScene').replaceChildren();$('leftPage').innerHTML=p.left();$('rightPage').innerHTML=p.right()}
 $('pageMark').textContent=p.mark;$('prev').textContent=i===0?'Close book':'Previous page';$('next').textContent=p.next;
 updateMobileChapter(i);
 $('reader').scrollIntoView({block:'start',behavior:'instant'});
}
pocketMedia.addEventListener('change',()=>{if(opened&&!busy&&!$('popup').open)renderPage(index)});
function openBook(){
 if(opened)return;opened=true;if(!muteChosen)startMusic();$('opening').classList.add('opening-book');$('openBook').disabled=true;$('readBook').disabled=true;
 openTimer=setTimeout(()=>{$('opening').hidden=true;$('reader').hidden=false;renderPage(0);$('book').classList.add('arrive');burst(120);setTimeout(()=>$('book').classList.remove('arrive'),550)},reduced?0:700);
}
function closeBook(){
 audio.pause();clearTimeout(openTimer);opened=false;busy=false;$('reader').hidden=true;$('opening').hidden=false;$('opening').classList.remove('opening-book');$('openBook').disabled=false;$('readBook').disabled=false;window.scrollTo({top:0,behavior:'instant'});$('openBook').focus({preventScroll:true});
}
function turn(i){
 if(busy)return;cancelAnimationFrame(raf);ctx.clearRect(0,0,innerWidth,innerHeight);if(i<0||i>=pages.length){closeBook();return}busy=true;const el=$('pageTurn');el.classList.toggle('reverse',i<index);el.classList.add('turning');
 setTimeout(()=>{renderPage(i);if(i===0)burst(85)},reduced?0:240);
 setTimeout(()=>{el.classList.remove('turning');busy=false;$('next').focus({preventScroll:true})},reduced?20:520)
}
$('openBook').addEventListener('click',openBook);$('readBook').addEventListener('click',openBook);$('next').addEventListener('click',()=>turn(index+1));$('prev').addEventListener('click',()=>turn(index-1));
let swipeStart=null,lastSwipe=0;
$('spread').addEventListener('touchstart',e=>{
 if(!matchMedia('(max-width:650px)').matches||e.touches.length!==1){swipeStart=null;return}
 const t=e.touches[0];swipeStart={x:t.clientX,y:t.clientY};
},{passive:true});
$('spread').addEventListener('touchend',e=>{
 if(!swipeStart||$('popup').open){swipeStart=null;return}
 const t=e.changedTouches[0],dx=t.clientX-swipeStart.x,dy=t.clientY-swipeStart.y;swipeStart=null;
 if(Math.abs(dx)>68&&Math.abs(dx)>Math.abs(dy)*1.65){lastSwipe=Date.now();turn(index+(dx<0?1:-1))}
},{passive:true});
$('spread').addEventListener('touchcancel',()=>{swipeStart=null},{passive:true});
$('spread').addEventListener('click',e=>{if(lastSwipe&&Date.now()-lastSwipe<450){e.stopImmediatePropagation();e.preventDefault()}},true);
document.addEventListener('keydown',e=>{if(!opened||$('popup').open||['BUTTON','INPUT'].includes(document.activeElement.tagName))return;if(e.key==='ArrowRight')turn(index+1);else if(e.key==='ArrowLeft')turn(index-1)});
function popup(html){$('popContent').innerHTML=html;$('popup').showModal()}
$('closePopup').addEventListener('click',()=>$('popup').close());$('popup').addEventListener('click',e=>{if(e.target===$('popup'))$('popup').close()});
function openFamily(i){
 const f=family[i];openedNames.add(i);const b=document.querySelector('[data-family="'+i+'"]');b?.classList.add('read');if(b){b.querySelector('.envelope b').textContent='✓';b.querySelector('.envelope-label>span').textContent='Read again'}
 popup(`<div class="family-popup"><div class="family-pics"><figure class="family-feature"><img id="familyFocus" src="${path(f.pics[0][0])}" alt="${f.pics[0][1]}"><figcaption id="familyCaption">${f.pics[0][1]}</figcaption></figure><div class="family-thumbs" aria-label="Family photographs">${f.pics.map(([key,label],n)=>`<button class="family-thumb" data-family-item="${n}" aria-label="${label}" aria-pressed="${n===0}"><img src="${path(key)}" alt="${label}"></button>`).join('')}</div></div><div class="family-message"><span class="hand">${f.role}</span><h2 id="popTitle">${f.name}</h2><p>${f.message}</p>${te(f.telugu)}</div></div>`);
 const content=$('popContent');
 content.querySelectorAll('[data-family-item]').forEach(btn=>btn.addEventListener('click',()=>{const [key,label]=f.pics[Number(btn.dataset.familyItem)];$('familyFocus').src=path(key);$('familyFocus').alt=label;$('familyCaption').textContent=label;content.querySelectorAll('[data-family-item]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));}));

}
function blow(c){
 if(c.classList.contains('out'))return;c.classList.add('out');c.disabled=true;const remains=document.querySelectorAll('[data-candle]:not(.out)').length;
 if(remains){$('wishStatus').textContent='One more candle!'}else{$('wishStatus').textContent='Wish made! May it come true. ✦';$('blowAll').textContent='Happy birthday, Mahi!';$('blowAll').disabled=true;burst(160)}
}
$('spread').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.photo){popup(`<div class="photo-popup"><img src="${path(b.dataset.photo)}" alt="${b.querySelector('img').alt}"><h2 class="hand" id="popTitle">${b.dataset.caption}</h2></div>`)}
 else if(b.dataset.family!==undefined)openFamily(Number(b.dataset.family));
 else if(b.dataset.flip!==undefined){b.classList.toggle('flipped');b.setAttribute('aria-pressed',String(b.classList.contains('flipped')));if(b.classList.contains('flipped'))burst(25)}
 else if(b.hasAttribute('data-candle'))blow(b);
 else if(b.id==='blowAll')document.querySelectorAll('[data-candle]').forEach(blow);
 else if(b.id==='openLetter'){popup(letter);burst(85)}
});
const palette=['#e5ba6c','#ffdc88','#f2a988','#abdaed','#adcbab','#fcf1d5'];
const canvas=$('confetti'),ctx=canvas.getContext('2d');let raf;
function burst(count=100){if(reduced)return;cancelAnimationFrame(raf);const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);const bits=Array.from({length:count},()=>({x:w/2+(Math.random()-.5)*140,y:h*.45,dx:(Math.random()-.5)*13,dy:-7-Math.random()*13,g:.21+Math.random()*.13,s:3+Math.random()*7,a:Math.random()*6.3,r:(Math.random()-.5)*.25,color:palette[Math.floor(Math.random()*palette.length)]}));let f=0;function frame(){ctx.clearRect(0,0,w,h);bits.forEach(b=>{b.x+=b.dx;b.y+=b.dy;b.dy+=b.g;b.a+=b.r;ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a);ctx.fillStyle=b.color;ctx.globalAlpha=Math.min(1,(160-f)/25);ctx.fillRect(-b.s/2,-b.s/2,b.s,b.s*.7);ctx.restore()});if(++f<160)raf=requestAnimationFrame(frame);else ctx.clearRect(0,0,w,h)}frame()}
const stars=$('stars');for(let i=0;i<28;i++){const s=document.createElement('span');s.textContent=i%5===0?'✧':'✦';s.style.cssText=`--x:${Math.random()*100}%;--y:${Math.random()*100}%;--s:${5+Math.random()*14}px;--delay:${Math.random()*5}s;--dur:${3+Math.random()*4}s`;stars.append(s)}
const audio=$('backgroundMusic');audio.volume=.48;
let muteChosen=false;
function setMusicState(on){$('music').setAttribute('aria-pressed',String(on));$('music').setAttribute('aria-label',on?'Pause background music':'Play background music');$('music').title=on?'Pause music':'Play music';}
async function startMusic(){try{await audio.play();setMusicState(true)}catch{setMusicState(false)}}
$('music').addEventListener('click',()=>{if(!audio.paused){muteChosen=true;audio.pause();setMusicState(false)}else{muteChosen=false;startMusic()}});
audio.addEventListener('pause',()=>setMusicState(false));audio.addEventListener('play',()=>setMusicState(true));

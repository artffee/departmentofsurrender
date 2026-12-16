(() => {
'use strict';
const $ = id => document.getElementById(id);
const rooms = {emergency:'Emergency button',oracle:'Flamingo oracle',test:'Overthinking test',shred:'Paper shredder',wheel:'Advice wheel',files:'Classified files',watch:'The 4:17 mystery',hunt:'Find the birds',certificate:'Certificate',passport:'Passport'};
const ids = Object.keys(rooms), desk = $('desk');
let certUrl, room, audio, sound = false, timer, last = {};
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const stamps = new Set();
function found(n) {
  try { return localStorage.getItem('dos.bird.' + n)==='1'; } catch { return false; }
}
function refresh() {
  try {
    for(const id of ids) if(localStorage.getItem('dos.stamp.'+id)==='1') stamps.add(id);
  } catch { $('privacy').textContent='Storage unavailable. Progress may disappear when you leave.'; }
  if([1,2,3].every(found)) earn('hunt');
}
function earn(id=room) {
  stamps.add(id);
  try {localStorage.setItem('dos.stamp.'+id,'1')} catch {}
  directory();
}
function directory() {
  $('book').textContent='Passport '+stamps.size+'/10';
  $('menu').innerHTML=ids.map((id,i)=>'<a href="#'+id+'" '+(room===id?'aria-current="page"':'')+'><b>'+String(i+1).padStart(2,'0')+'</b>'+rooms[id]+(stamps.has(id)?'<span aria-label="completed">✓</span>':'')+'</a>').join('');
  if($('seal')) $('seal').textContent=stamps.has(room)?'✓ STAMP ISSUED':'STAMP PENDING';
}
function tone(hz=142,duration=.12) {
  if(!sound) return;
  try {
    audio ||= new AudioContext();
    audio.resume();
    const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;
    o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(hz*.4,t+duration);
    o.type='triangle';g.gain.value=.18;g.gain.exponentialRampToValueAtTime(.001,t+duration);
    o.connect(g).connect(audio.destination);o.start();o.stop(t+duration);
  } catch {sound=false;$('sound').textContent='Sound unavailable';$('sound').disabled=true}
}
$('sound').onclick=()=>{sound=!sound;$('sound').setAttribute('aria-pressed',String(sound));$('sound').textContent=sound?'Sound on':'Sound off';tone(440)};
function reply(text,done=true) {
  $('reply').textContent=text;
  if(done) earn();
  tone();
}
function pick(list) {
  const options=list.filter(s=>s!==last[room]);
  return last[room]=options[Math.floor(Math.random()*options.length)];
}
function form(label,action,limit=120,area=false) {
  const tag=area?'textarea':'input';
  return '<form autocomplete="off"><label>'+label+'<'+tag+' id="entry" required spellcheck="false" maxlength="'+limit+'">'+(area?'</textarea>':'')+'</label><button>'+action+'</button></form>';
}
function submit(fn){
  desk.querySelector('form').onsubmit=e=>{e.preventDefault();const v=$('entry').value.trim();if(v)fn(v);else $('entry').focus()};
}
const questions=[
  ['A friend texts “OK.” What happens next?','I put down my phone.','I reread the period.','I consult a punctuation expert.'],
  ['You have a free afternoon.','I waste it beautifully.','I plan a little downtime.','I build a spreadsheet for spontaneity.'],
  ['The elevator is silent.','Lovely.','Should I say something?','I rehearse three weather reports.'],
  ['You send an email.','Done.','I check Sent.','I reread it as opposing counsel.'],
  ['Someone waves across the street.','Wave back.','Check behind me.','Change countries if I was wrong.'],
  ['You wake up at 4:17.','Back to sleep.','Calculate sleep remaining.','Reopen a conversation from 2009.'],
  ['The menu has 42 dishes.','Soup.','What’s everyone having?','Read reviews of the soup farm.'],
  ['You buy a notebook.','Write in it.','Wait for the right pen.','Buy a practice notebook.'],
  ['You make a small mistake.','Correct it.','Apologize twice.','Prepare a six-part documentary.'],
  ['The test is over.','Good.','Did I pass?','Can I revise my answer to question one?']
];
const advice=['Cancel a meeting with your imaginary critics.','Take a walk without recording the distance.','Leave one perfectly good opinion unposted.','Drink something warm before it goes cold.','Give a boring cloud your undivided attention.','Read three pages without underlining a thing.','Let the last word go home early.','Spend ten minutes being gloriously unqualified.'];
const cases=[
 ['01 / The unpaid employee','I work all night reviewing conversations that ended years ago. I have no office, only the inside of your head.','overthinking','The test at counter 03 is named after me.','The night shift is abolished. Your old conversations may now sleep.'],
 ['02 / The collector','People pay me to tell them how well they slept. I have a face and hands but never close an eye.','watch','See the officer’s wrist in The 4:17 Mystery. Five letters.','The watch has been relieved of its supervisory duties.'],
 ['03 / The missing word','I am the word that turns “just one more” into a full stop. What did the age remove?','enough','Look for the last quotation in Classified Transmissions.','File closed. Further evidence would be excessive.']
];
function certificate(name) {
  const c=$('cert'),ctx=c.getContext('2d');
  c.hidden=true;
  ctx.fillStyle='#fff5da';ctx.fillRect(0,0,1500,1050);
  ctx.strokeStyle='#483725';ctx.lineWidth=5;ctx.strokeRect(38,38,1424,974);ctx.lineWidth=2;ctx.strokeRect(53,53,1394,944);
  function line(text,font,y,color='#292018'){
    ctx.fillStyle=color;ctx.font=font;ctx.textAlign='center';ctx.fillText(text,750,y,1280);
  }
  line('D / S     +     DEPARTMENT OF SURRENDER','bold 34px monospace',155);
  line('Certificate of Surrender','italic 110px Georgia',320);
  line('This certifies that','40px Georgia',422);
  line(name,'bold 90px Georgia',550,'#922f21');
  line('is hereby excused from having everything figured out.','44px Georgia',670);
  line('Effective immediately. No appeal necessary.','36px Georgia',743);
  line('APPROVED   /   OFFICER PEMBERTON   /   04:17','bold 38px monospace',865,'#922f21');
  line('THE ORION PROTOCOL   •   ORION SAINT   •   departmentofsurrender.com','26px monospace',951);
  const preview=$('preview'),save=$('save');
  c.toBlob(blob=>{
    if(!blob || !save.isConnected || $('entry').value.trim()!==name)return;
    if(certUrl)URL.revokeObjectURL(certUrl);
    certUrl=URL.createObjectURL(blob);
    preview.src=save.href=certUrl;
    preview.hidden=save.hidden=false;
  },'image/png');
  reply('Approved. Please display somewhere your inner critic can see it.');
}
function openRoom(scroll=true){
  clearTimeout(timer);
  if(certUrl){URL.revokeObjectURL(certUrl);certUrl=null;}
  room=ids.includes(location.hash.slice(1))?location.hash.slice(1):'emergency';
  refresh();
  let i=ids.indexOf(room);
  const next=ids[(i+1)%ids.length];
  desk.innerHTML='<div class="row"><small>COUNTER '+String(i+1).padStart(2,'0')+'</small><small id="seal"></small></div><h2 id="name">'+rooms[room]+'</h2><div id="work"></div><div id="reply" role="status"></div><div class="row bottom"><a href="/#read">Read a passage</a><a href="#'+next+'">Next · '+rooms[next]+' →</a></div>';
  if(room==='passport')earn();
  directory();
  const work=$('work');
  switch(room){
  case 'emergency':
    work.innerHTML='<p>Press if you are taking life too seriously.</p><button id="press" aria-label="Press the emergency button">PRESS</button><div class="center">FOR EXISTENTIAL INCONVENIENCES ONLY</div>';
    $('press').onclick=()=>reply(pick(['Your application to control the universe has been denied.','Permission granted to disappoint people.','Your importance has been temporarily suspended.','Your problems have been forwarded to a department that does not exist.','Please remain calm. Nobody knows what they’re doing.','Your deadline has been moved to a parallel universe.','The committee has decided to blame gravity.','The Department regrets to inform you that you are allowed to rest.','You are excused from the next three imaginary arguments.','Your five-year plan has requested a day off.','No further action is required. This includes worrying about further action.','Emergency downgraded to a sandwich break.']));
    break;
  case 'oracle':
    work.innerHTML='<img class="bird" src="/orion-flamingo.webp" alt="The Department flamingo"><p>The Bird will consider your question on one leg. Expect satire, selected at random. No question is sent or saved.</p>'+form('Your question','Consult the Bird');
    submit(()=>{$('entry').value='';reply(pick(['Yes, but try it without announcing a new era.','The answer is buried under seven browser tabs. Close six.','I stood on one leg for this? You already know.','Ask again after lunch. The future is hungry.','The universe sent a sign. Your inbox marked it as spam.','Possibly. Has the person you’re trying to impress even noticed?','The stars abstained. The pigeon voted yes.','Try the smaller version before ordering a commemorative plaque.','Your crystal ball is buffering. Go outside.']))});
    break;
  case 'test':{
    let n=0,score=0;
    function ask(){
      const q=questions[n];
      work.innerHTML='<small>QUESTION '+(n+1)+' / 10</small><progress aria-label="Questions answered" max="10" value="'+n+'"></progress><h3 tabindex="-1">'+q[0]+'</h3><div class="stack">'+q.slice(1).map(a=>'<button>'+a+'</button>').join('')+'</div>';
      if(n)work.querySelector('h3').focus();
      work.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{
        score+=j;tone(320);
        if(++n<10)return ask();
        work.innerHTML='<p>Official score · '+score+'/20 · Satire only</p><button id="again">Request a recount</button>';
        reply(score<6?'Honorary Hammock Inspector. You appear dangerously comfortable with uncertainty.':score<13?'Deputy Director of What If. Please submit one less draft.':'Minister of Parallel Outcomes. You have successfully worried in every available timeline.');
        $('again').onclick=()=>openRoom();
      });
    }ask();break;
  }
  case 'shred':
    work.innerHTML='<p>Write one thing you’re ready to let go of. This symbolic shredder clears the box locally. Skip sensitive details.</p>'+form('For immediate disposal','Shred it',360,true)+'<div id="bin">D/S &nbsp; PAPER DISPOSAL</div><div id="strips"></div>';
    submit(()=>{$('entry').value='';$('strips').innerHTML='<div class="shred"></div>';tone(85,.65);reply('Gone. The Department kept no copy.');timer=setTimeout(()=>{$('strips').replaceChildren()},1050)});
    break;
  case 'wheel':{
    work.innerHTML='<p>One unnecessary instruction for today. Appeals accepted in the form of another spin.</p><div class="center"><div class="pointer">▼</div><div id="wheel">'+advice.map((_,j)=>'<b style="transform:rotate('+(22.5+j*45)+'deg)">'+(j+1)+'</b>').join('')+'</div><button id="spin">Spin the wheel</button></div>';
    let turns=0;
    $('spin').onclick=()=>{
      const index=Math.floor(Math.random()*8);
      $('spin').disabled=true;$('reply').textContent='';tone(490);
      $('wheel').style.transform='rotate('+(++turns*1800-index*45-22.5)+'deg)';
      timer=setTimeout(()=>{$('spin').disabled=false;reply('Order '+(index+1)+' · '+advice[index])},reduce.matches?0:2450);
    };break;
  }
  case 'files':{
    let n=0;
    function unlock(){
      const [title,clue,answer,hint,doc]=cases[n];
      work.innerHTML='<small>SEALED FILE '+title+'</small><p>'+clue+'</p>'+form('One-word password','Open file',40)+'<details><summary>Request a hint</summary><p>'+hint+'</p></details>';
      $('reply').textContent='';
      submit(v=>{
        if(v.toLowerCase().replace(/^a |^the |[.!?]+$/g,'')!==answer)return reply('Seal intact. Try again or request a hint.',false);
        work.innerHTML='<h3>Declassified · '+title+'</h3><p>'+doc+'</p><button id="another">'+(n===2?'Reopen the files':'Next sealed file →')+'</button>';
        reply('Cleared '+(n+1)+' of 3.',n===2);
        $('another').onclick=()=>{n=(n+1)%3;unlock()};
      });
    }unlock();break;
  }
  case 'watch':{
    const clues=[
      ['4:12 / Tea left on the desk','4:19 / A clerk finds the office empty','4:17 / Officer reaches for the watch'],
      ['4:17 / Officer reaches for the watch','4:12 / Tea left on the desk','4:19 / A clerk finds the office empty'],
      ['4:19 / A clerk finds the office empty','4:17 / Officer reaches for the watch','4:12 / Tea left on the desk']
    ];
    let n=0;
    function investigate(){
      work.innerHTML='<div id="clock">04:17</div><p>Reconstruct the last seven minutes in Pemberton’s office. Select the '+['first','second','last'][n]+' event.</p><div class="stack">'+clues[n].filter(a=>Number(a.slice(2,4))>=[12,17,19][n]).map(a=>'<button>'+a+'</button>').join('')+'</div>';
      work.querySelectorAll('button').forEach(b=>b.onclick=()=>{
        if(!b.textContent.startsWith(['4:12','4:17','4:19'][n]))return reply('Check the time on that report.',false);
        $('reply').textContent='';tone();
        if(++n<3)return investigate();
        work.innerHTML='<h3>Evidence found under the saucer</h3><p>“At precisely 4:17, I pulled out the crown. For once I wanted to take a walk without knowing how long it took.”</p><p>Why did the silver watch stop?</p><div class="stack"><button id="fault">Mechanical failure</button><button id="choice">Pemberton stopped it himself</button></div>';
        $('fault').onclick=()=>reply('Look again at what he did with the crown.',false);
        $('choice').onclick=()=>{work.innerHTML='<div id="clock">04:17</div><a href="/transmissions/productive-leisure.html">Read The Crime of Productive Leisure →</a>';reply('Case closed. The watch stopped. The officer kept walking.')};
      });
    }investigate();break;
  }
  case 'hunt':
    work.innerHTML='<p>Three birds have escaped into the archive. Follow each clue and tap the little flamingo beside the matching section. Return here after each find.</p><div class="stack">'+[['/#author','The writer’s personnel file'],['/transmissions.html#escaped','Where the archive asks you to keep a file open'],['/bulletin.html#escaped','The bulletin’s recommended surrender']].map(([href,title],j)=>'<a class="action" href="'+href+'">'+(found(j+1)?'✓ ':'')+title+' →</a>').join('')+'</div>';
    reply([1,2,3].filter(found).length+' / 3 recovered.'+(stamps.has('hunt')?' The Bird denies all involvement.':''),false);
    break;
  case 'certificate':
    work.innerHTML='<p>A fictional release from the obligation to have it all figured out. Use a name or nickname. It stays in your browser.</p>'+form('Issued to','Issue my certificate',38)+'<canvas id="cert" width="1500" height="1050" hidden aria-label="Personalized certificate of surrender"></canvas><img id="preview" alt="Your certificate of surrender" style="width:100%;height:auto;margin:16px 0" hidden><a class="action" id="save" download="Certificate-of-Surrender.png" hidden>Download certificate ↓</a>';
    submit(certificate);
    $('entry').oninput=()=>{$('save').hidden=true;$('preview').hidden=true;$('reply').textContent=''};
    break;
  case 'passport':
    work.innerHTML='<p>'+stamps.size+' / 10 stamps. Your first visit to this counter earns the passport stamp. Select any missing stamp to visit its counter.</p><div class="stamps">'+ids.map(id=>'<a href="#'+id+'" class="'+(stamps.has(id)?'done':'')+'">'+(stamps.has(id)?'✓ ':'')+rooms[id]+'</a>').join('')+'</div>';
    if(stamps.size===10)reply('All ten stamps. You are officially free to leave the Department without asking for permission.',false);
    break;
  }
  if(scroll){desk.focus({preventScroll:true});desk.scrollIntoView({block:'start'})}
}
window.addEventListener('hashchange',()=>openRoom());
window.addEventListener('pageshow',e=>{if(e.persisted)openRoom(false)});
window.addEventListener('storage',()=>{refresh();directory();if(room==='hunt'||room==='passport')openRoom(false)});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a && a.hash==='#'+room && a.pathname===location.pathname && location.hash===a.hash){e.preventDefault();desk.scrollIntoView();desk.focus()}});
openRoom(Boolean(location.hash));
})();

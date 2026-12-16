(() => {
'use strict';
const $ = id => document.getElementById(id);
const rooms = {emergency:'Emergency button',oracle:'Flamingo oracle',test:'Overthinking test',shred:'Paper shredder',wheel:'Advice wheel',files:'Classified files',watch:'The 4:17 mystery',hunt:'Find the birds',certificate:'Certificate',phone:'Telephone to Nowhere',booth:'Confession booth',resign:'Resign from reality',member:'Membership ID',passport:'Passport'};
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
  $('book').textContent='Passport '+stamps.size+'/'+ids.length;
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
$('sound').onclick=()=>{sound=!sound;$('sound').setAttribute('aria-pressed',String(sound));$('sound').textContent=sound?'Effects on':'Effects off';tone(440)};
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
const lines = {"101":["The Bird’s private line","You found the private line. I taught the officer how to stand still. He taught me how to forge his signature. We are even.","awb"],"417":["Pemberton’s office","This is Officer Pemberton. At four seventeen, I went for a walk. If anyone asks, I am still in a meeting with the sky.","awb"],"808":["Complaints","Your complaint about the universe has reached the universe. It would like to know who gave you this number.","rms"],"000":["Lost time","Lost time, how may I help you? We found your Sunday under a pile of errands. Come alone. Leave your list at home.","slt"]};
function telephone(work) {
  const keys=Array.from('1234567890',(digit,i)=>{
    const angle=(i*32-44)*Math.PI/180;
    return '<button type="button" class="digit" style="left:'+(50+37*Math.cos(angle))+'%;top:'+(50-37*Math.sin(angle))+'%">'+digit+'</button>';
  }).join('');
  work.innerHTML=`
    <p>Tap three digits, then call. Each line plays a short fictional recording. The operator has also left a transcript.</p>
    <div class="switchboard">
      <div class="phone">
        <svg viewBox="0 0 320 88" aria-hidden="true">
          <defs><linearGradient id="bakelite" x2="0" y2="1"><stop stop-color="#181410"/><stop offset=".19" stop-color="#565045"/><stop offset=".4" stop-color="#191611"/><stop offset=".82" stop-color="#090806"/><stop offset="1" stop-color="#44372c"/></linearGradient></defs>
          <path fill="url(#bakelite)" stroke="#20170e" stroke-width="3" d="M12 63 Q10 19 61 12 Q160 -1 259 12 Q310 19 308 63 L246 64 L231 40 Q160 30 89 40 L74 64Z"/>
          <path d="M7 62H79V78H7Z M241 62H313V78H241Z" fill="#221d17" stroke="#ad8343" stroke-width="4"/>
        </svg>
        <div class="dial">${keys}<output id="display" aria-label="Extension">···</output></div>
        <div class="row"><button id="clearLine">Clear</button><button id="call" disabled>Call</button></div>
      </div>
      <div class="lines"><small>EXTENSIONS</small>
        <p><b>417</b> Pemberton’s office</p><p><b>000</b> Lost time</p><p><b>808</b> Complaints</p>
        <p><b>???</b> The Bird’s private line</p><details><summary>Wiretap clue</summary>One bird. Zero alibis. One signature.</details>
      </div>
    </div>
    <div id="record" hidden><h3 id="lineName"></h3><audio id="voice" controls preload="none"></audio><p id="transcript"></p></div>`;
  let number='';
  const player=$('voice');
  function dial(value){
    player.pause();
    $('record').hidden=true;
    number=value;
    $('display').textContent=number.padEnd(3,'·');
    $('call').disabled=number.length!==3;
    $('reply').textContent='';
    tone(580,0.07);
  }
  work.querySelectorAll('.digit').forEach(key=>key.onclick=()=>dial((number.length===3?'':number)+key.textContent));
  $('clearLine').onclick=()=>dial('');
  $('call').onclick=()=>{
    const line=lines[number];
    if(!line){reply('No answer. Check the directory and dial again.',false);return}
    $('record').hidden=false;
    $('lineName').textContent=line[0];
    $('transcript').textContent='“'+line[1]+'”';
    player.src='/lines/'+number+'.mp3';
    reply(number==='101'?'Private line reached. The Bird owes you a favor.':'Message received. No callback required.');
    player.play().catch(()=>{if(player.isConnected&&!$('record').hidden)$('reply').textContent='Press play or read the transcript.'});
    $('record').scrollIntoView({block:'nearest'});
  };
}
function booth(work) {
  work.innerHTML=`
    <div class="curtain"><span>BOOTH № 7</span><strong>In complete discretion<br>we trust.</strong><span>NO RECORD KEPT</span></div>
    <p>Admit a harmless offense, or keep it to yourself and choose the silent option. The booth clears your text and selects a playful pardon at random. Skip sensitive details.</p>
    <form autocomplete="off"><label>My small offense<textarea id="admission" maxlength="320" spellcheck="false" placeholder="I bought a planner to avoid making plans."></textarea></label>
    <div class="row"><button>Request a pardon</button><button class="plain" id="silent" type="button">Plead in silence</button></div></form>`;
  const field=$('admission');
  function pardon(){
    field.value='';
    reply(pick([
      'Pardoned. The only witness was a flamingo with a very poor grasp of dates.',
      'Case dismissed. The judge was doing exactly the same thing.',
      'Sentence reduced to one cup of coffee, served sitting down.',
      'Absolved. Your file has been folded into a remarkably good paper airplane.',
      'Pardon granted. You may now stop rehearsing your defense in the shower.',
      'The jury has voted to mind its own business. You are free to go.',
      'You have been acquitted on the grounds that it was a very long Tuesday.'
    ]));
  }
  work.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    if(!field.value.trim()){field.focus();reply('Write a line or plead in silence.',false);return}
    pardon();
  };
  $('silent').onclick=pardon;
}
const duties=['Pleasing everyone','Understanding everything','Being productive on Sundays','Winning imaginary arguments','Pretending I know what I’m doing','Replying to emails in my dreams','Explaining my art at dinner'];
const titles=['Inspector of Unfinished Business','Keeper of the Missing Hour','Minister of Taking It Easy','Director of Imaginary Arguments','Ambassador to Parallel Realities','Deputy Flamingo'];
function drawPaper(isID,person,items,serial,bird) {
  const canvas=document.createElement('canvas');
  const W=1500,H=isID?930:1875;
  canvas.width=W; canvas.height=H;
  const c=canvas.getContext('2d');
  const red='#992e20', ink='#241f19',gold='#e2bc73',cream='#f7edd5';
  const text=(s,x,y,font,max,color=ink,align='left')=>{
    c.fillStyle=color;c.font=font;c.textAlign=align;c.fillText(s,x,y,max);
  };
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
  const rule=(y)=>rect(90,y,1320,3,ink);
  const seal=(x,y,word)=>{
    c.save();c.translate(x,y);c.rotate(-.12);c.strokeStyle=red;c.lineWidth=7;
    c.strokeRect(-195,-60,390,120);c.lineWidth=2;c.strokeRect(-184,-49,368,98);
    text(word,0,20,'bold 60px monospace',335,red,'center');c.restore();
  };
  rect(0,0,W,H,cream);
  for(let y=0;y<H;y+=7)rect(0,y,W,1,'#85673f10');
  c.strokeStyle=ink;c.lineWidth=5;c.strokeRect(32,32,W-64,H-64);
  c.lineWidth=1.5;c.strokeRect(45,45,W-90,H-90);
  rect(58,58,W-116,142,ink);
  text('D/S',92,159,'bold 86px Georgia',185,gold);
  text('DEPARTMENT OF SURRENDER',310,151,'bold 50px monospace',1090,cream);
  if(isID){
    rect(90,250,425,443,'#000');
    if(bird)c.drawImage(bird,90,259,425,425);
    else text('D/S',302,520,'italic 130px Georgia',350,gold,'center');
    text('FICTIONAL CLUB MEMBERSHIP',568,287,'bold 37px monospace',830,red);
    text(person,563,424,'bold 90px Georgia',836);
    text(items[0],568,510,'italic 52px Georgia',826);
    rect(568,565,830,2,ink);
    text('№ '+serial,568,653,'bold 48px monospace',820);
    rule(750);
    text('THE ORION PROTOCOL   /   ORION SAINT',90,813,'bold 31px monospace',790);
    text('departmentofsurrender.com',90,858,'30px monospace',780);
    seal(1170,809,'MEMBER');
  } else {
    text('FORM 04:17  /  NOTICE OF VOLUNTARY REST',90,292,'bold 35px monospace',1310,red);
    text('Resignation from Reality',85,452,'italic 125px Georgia',1320);
    rule(525);
    text('I,',90,630,'54px Georgia',100);
    text(person,155,630,'bold 75px Georgia',1240,red);
    text('hereby resign from the following duties, effective immediately.',90,721,'46px Georgia',1310);
    items.forEach((s,i)=>{
      const y=838+i*82;
      text(String(i+1).padStart(2,'0'),90,y,'bold 34px monospace',77,red);
      text(s,195,y,'48px Georgia',1190);
    });
    text('Please forward any objections to the nearest available pigeon.',90,1465,'italic 46px Georgia',1310);
    rule(1528);
    text('Approved by the Flamingo',90,1620,'italic 58px Georgia',815);
    text('Office of Voluntary Inconvenience',90,1680,'32px monospace',835);
    seal(1168,1622,'RELEASED');
    text('THE ORION PROTOCOL  /  ORION SAINT   •   departmentofsurrender.com',90,1783,'bold 30px monospace',1310);
  }
  return canvas;
}
function paperwork(work,isID) {
  const serial='DS-'+Array.from(crypto.getRandomValues(new Uint8Array(7)),x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();
  const options=isID?
    '<label>Choose your office<select id="office">'+titles.map(t=>'<option>'+t+'</option>').join('')+'</select></label>':
    '<fieldset><legend>Duties I’m giving up</legend>'+duties.map((d,i)=>'<label><input type="checkbox" '+(i<5?'checked':'')+'>'+d+'</label>').join('')+'</fieldset>';
  work.innerHTML='<p>'+(isID?'Claim a fictional club card with a random member number. Save the image to keep your number.':'Leave the job nobody remembers applying for. Tick the duties you’re ready to give up.')+' Your name stays in this browser.</p>'+
    '<form autocomplete="off"><label>Name or nickname<input id="entry" maxlength="32" required spellcheck="false"></label>'+options+
    '<button id="issue">'+(isID?'Issue my membership card':'Sign my resignation')+'</button></form>'+
    '<div id="result" hidden><img id="proof" alt=""><div class="row"><a class="action" id="download" download="'+(isID?'Bureau-Membership':'Resignation-from-Reality')+'.png">Download PNG ↓</a><button type="button" class="plain" id="printDoc">Print</button></div></div>';
  const result=$('result'),issue=$('issue'),proof=$('proof');
  let version=0;
  work.querySelector('form').oninput=()=>{
    ++version;result.hidden=true;issue.disabled=false;$('reply').textContent='';
  };
  $('printDoc').onclick=()=>window.print();
  submit(async person=>{
    const chosen=isID?[$('office').value]:Array.from(work.querySelectorAll('input:checked'),el=>el.parentElement.textContent);
    if(!chosen.length){reply('Select at least one duty to surrender.',false);return}
    const request=++version;
    issue.disabled=true;
    try {
      let bird=null;
      if(isID){
        const img=new Image();
        img.src='/orion-flamingo.webp';
        bird=await img.decode().then(()=>img,()=>null);
      }
      const canvas=drawPaper(isID,person,chosen,serial,bird);
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
      if(!result.isConnected || version!==request)return;
      if(!blob)throw Error();
      if(certUrl)URL.revokeObjectURL(certUrl);
      certUrl=URL.createObjectURL(blob);
      $('download').href=proof.src=certUrl;
      proof.alt=(isID?'Fictional member '+serial:'Resignation from Reality')+' · '+person+' · '+chosen.join(', ');
      result.hidden=false;
      reply(isID?'Welcome aboard. Attendance is strictly unnecessary.':'Resignation accepted. Your replacement is a houseplant.');
      result.scrollIntoView({block:'nearest'});
    } catch {
      if(result.isConnected && version===request)reply('The printer jammed. Please try again.',false);
    } finally {issue.disabled=false}
  });
}

function openRoom(scroll=true){
  $('voice')?.pause();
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
  case 'phone': telephone(work); break;
  case 'booth': booth(work); break;
  case 'resign': paperwork(work,false); break;
  case 'member': paperwork(work,true); break;
  case 'passport':
    work.innerHTML='<p>'+stamps.size+' / '+ids.length+' stamps. Your first visit to this counter earns the passport stamp. Select any missing stamp to visit its counter.</p><div class="stamps">'+ids.map(id=>'<a href="#'+id+'" class="'+(stamps.has(id)?'done':'')+'">'+(stamps.has(id)?'✓ ':'')+rooms[id]+'</a>').join('')+'</div>';
    if(stamps.size===ids.length)reply('All fourteen stamps. You are officially free to leave the Department without asking for permission.',false);
    break;
  }
  if(scroll){desk.focus({preventScroll:true});desk.scrollIntoView({block:'start'})}
}
window.addEventListener('pagehide',()=>{
  $('voice')?.pause();
  if($('admission')) $('admission').value='';
});
window.addEventListener('hashchange',()=>openRoom());
window.addEventListener('pageshow',e=>{if(e.persisted)openRoom(false)});
window.addEventListener('storage',()=>{refresh();directory();if(room==='hunt'||room==='passport')openRoom(false)});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a && a.hash==='#'+room && a.pathname===location.pathname && location.hash===a.hash){e.preventDefault();desk.scrollIntoView();desk.focus()}});
openRoom(Boolean(location.hash));
})();


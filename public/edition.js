'use strict';
const hashes={
  "BeforeStock": "56f342ff1fa33da4c8cbd9bd1dd3bba35dd700b3",
  "BeforeBell": "5838424bd35c2405585ab006538d20b82613ab5c",
  "PatientFence": "4314fee4d5f3c366541861752ae38737a93236aa",
  "ROUNDTRIP": "e721869c5554ff925b8e06a207157bf0d3006327"
};
const $=id=>document.getElementById(id);
const art=file=>file;
const projects=[
 {name:'BeforeStock',date:'21 DEC',type:'Group buying',title:['One extra kit.','18 more buyers'],unit:'Tidepool / 18 waiting',
 intro:'Three keyboard shops have 232 of the 250 orders they need. For 18 more buyers, the set costs $6 too much.',
 note:'The number I’d circle here is 149. Even if I count the 18 people who can’t afford the set yet, the shops are still one accent kit short of the discount.',
 detail:'107 people want a base kit. Another 125 can pay $187 for both kits. Add the 18 waiting buyers and six spare accents for the shelves. That makes 149 possible accents. One more for Loop Supply brings it to 150, dropping the price of every accent from $52 to $46. A $135 base plus $46 hits the buyers’ $181 limit.',
 after:'The original planner checks each shop’s budget and share before a joint Stellar payment. This scene stops at the quote.',
 file:'src/sample.ts',icon:'M2 8H46V32H2ZM7 14h4m4 0h4m4 0h4m4 0h4m4 0h2M7 20h4m4 0h4m4 0h4m4 0h4m4 0h2M10 26h25'},
 {name:'BeforeBell',date:'06 SEP',type:'School cover',title:['Approved.','Still one short'],unit:'Grade 7 / Science',
 intro:'Daniel Reed is absent. Two classes have cover. Approve a substitute for period five and watch the empty desk.',
 note:'I built an agent to find cover before the first bell. The most revealing moment came after a human said yes. If the dashboard turned green then, it would be telling the school that a teacher was on the way.',
 detail:'In scenario B, routine policy covers periods two and three. Period five reaches the administrator. BeforeBell records permission to use an external substitute, checks that the assignment can still go ahead, then creates it. Only that last event changes the count.',
 after:'This replay separates approval from assignment. The original workflow uses Strands Agents, Amazon Bedrock AgentCore and a DynamoDB event history.',
 file:'README.md',icon:'M6 7H42V25H6ZM11 25L6 36M37 25L42 36M23 25V36M13 12v7m11-7v7m11-7v7'},
 {name:'PatientFence',date:'09 DEC',type:'Patient identity',title:['A late result.','Whose is it?'],unit:'QNX 8 / Fictional patients',
 intro:'Maya’s test finishes with Jordan’s name on screen. Move the start time to see who gets the result.',
 note:'I could make a result land in the wrong record with just two names and a delay. The easy mistake was to look up the patient on screen when the measurement finished.',
 detail:'The QNX resource manager fixes ownership when it accepts the work. A test accepted for Maya stays hers. During the switch, the system refuses new tests. After the switch it accepts work for Jordan.',
 after:'This diagram compresses the timing. The trace is illustrative. The original repository includes a separate ledger check and the native demonstration.',
 file:'evidence/ledger_verify.py',icon:'M1 22H12L18 12L23 33L30 5L35 22H47'},
 {name:'ROUNDTRIP',date:'29 DEC',type:'Training log',title:['Twenty rounds.','Two edits'],unit:'Double kettlebells / 2 × 16 kg',
 intro:'Two cleans, one press, three squats a minute. You missed round ten and finished with one squat. Log just those changes.',
 note:'I wanted to put the phone down between sets. With a plan this repetitive, I can remember the two things that went differently. I don’t want to enter the other eighteen rounds by hand.',
 detail:'I keep one three-digit code for each round. A full round is 213, a missed one is 000 and the short finish is 211. Each nonzero digit becomes a set in the history of that lift. The two edits remove three sets and eight reps.',
 after:'The walkthrough uses sample data. In the original app you review the reconstructed session before saving it to Hevy.',
 file:'core.ts',icon:'M13 15C3 0 45 0 35 15L31 21M17 21L13 15M13 35C5 20 15 15 24 15S43 20 35 35Z'}
];
const live={stock:false,bell:0,start:22,skip:false,short:false};
let index=0,tour=0;
const names=projects.map(p=>p.name.toLowerCase());
const src=p=>'https://github.com/chizzydev/'+p.name;
const nextLabel=()=>index===3?'Read the ending':'Next / '+projects[index+1].name;
const icon=p=>'<svg aria-hidden="true" viewBox="0 0 48 40" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"><path d="'+p.icon+'"/></svg>';
const chapters=$('chapters');
projects.forEach((p,i)=>{
 const button=document.createElement('button');
 button.innerHTML=icon(p)+'<span><b>'+p.name+'</b><small>'+p.type+'</small></span>';
 button.onclick=()=>go(i);chapters.append(button);
});
function go(i){
 const hash='#'+names[i];if(location.hash!==hash)location.hash=hash;
 else show(i,true);
}
function hashIndex(){return Math.max(0,names.indexOf(location.hash.slice(1)))}
window.addEventListener('hashchange',()=>show(hashIndex(),true));
function values(...pairs){
 $('values').innerHTML=pairs.map(([a,b])=>'<div><span class="label">'+a+'</span><b>'+b+'</b></div>').join('');
}
function controls(markup){$('inputs').innerHTML=markup}
function object(name,alt,cls=''){
 return '<button class="object '+cls+'" id="model" aria-label="'+alt+'"><img src="'+art(name+'0.webp')+'" alt=""><img src="'+art(name+'1.webp')+'" alt=""></button>'
}
function key(id,title,extra=''){return '<button id="'+id+'" class="key '+extra+'">'+title+'</button>'}
function show(i,focus){
 stop();index=i;const p=projects[i];$('sheet').dataset.scene=i;
 [...chapters.children].forEach((a,j)=>a.setAttribute('aria-current',String(j===i)));
 $('kicker').innerHTML='<b>'+p.name+'</b> / '+p.date+' 2026<span class="step">0'+(i+1)+' / 04</span>';
 $('headline').innerHTML='<span>'+p.title[0]+'</span> <span>'+p.title[1]+(i===2?'':'<em>.</em>')+'</span>';
 $('setup').textContent=p.intro;$('unit').textContent=p.unit;$('forward').textContent=nextLabel();
 $('stage').classList.remove('enter');
 if(i===0){
  $('stage').innerHTML=object('keys','Toggle one extra accent kit');
  controls(key('change',''));
  $('model').onclick=$('change').onclick=()=>{live.stock=!live.stock;draw()};
 }else if(i===1){
  $('stage').innerHTML=object('class','Advance the substitute request','school')+'<div id="stamp">APPROVED</div>';
  controls(key('change',''));
  $('model').onclick=$('change').onclick=()=>{live.bell=(live.bell+1)%3;draw()};
 }else if(i===2){
  $('stage').innerHTML='<div class="object monitor"><img src="'+art('scope.webp')+'" alt=""><div id="display"><div class="readout"><span>MAYA</span><span>SWITCH</span><span>JORDAN</span></div><svg viewBox="0 0 500 130" preserveAspectRatio="none" aria-hidden="true"><path d="M200 0V130M300 0V130" stroke="#95a475" stroke-dasharray="3 6"/><path stroke="#d0fe36" stroke-width="3.4" fill="none" id="wave"/><path id="scan" stroke="white" stroke-width="2" d="M0 0V130"/></svg><div class="readout"><span id="owner"></span><span id="signal"></span></div></div></div>';
  controls('<div class="slider"><div class="sliderlabels"><label for="when">Test start</label><button id="replay">Play sequence</button></div><input id="when" type="range" min="0" max="100" value="'+live.start+'"><div class="sliderlabels" id="times"><button>Earlier</button><button>In the gap</button><button>Later</button></div></div>');
  $('when').oninput=()=>{stop();live.start=+$('when').value;draw()};
  [...$('times').children].forEach((b,j)=>b.onclick=()=>{stop();live.start=[22,50,78][j];draw()});
  $('replay').onclick=()=>{if(tour)return stop();live.start=0;draw();$('replay').textContent='Pause';tour=setInterval(()=>{live.start++;draw();if(live.start>=100)stop()},65)};
 }else{
  $('stage').innerHTML='<div class="object weights"><img src="'+art('bell.webp')+'" alt="Two 16 kilogram kettlebells"></div><div id="rounds" aria-hidden="true">'+Array.from({length:20},(_,j)=>'<span>'+String(j+1).padStart(2,'0')+'</span>').join('')+'</div>';
  controls(key('skip','Skip round 10','secondary')+key('short','Round 20 · 1 squat','secondary'));
  for(const s of ['skip','short'])$(s).onclick=()=>{live[s]=!live[s];draw()};
 }
 draw();void $('stage').offsetWidth;$('stage').classList.add('enter');
 if(focus){window.scrollTo(0,0);$('headline').focus({preventScroll:true})}
}
function stop(){clearInterval(tour);tour=0;if($('replay'))$('replay').textContent='Play sequence'}
function draw(){
 let message='';
 if(index===0){
  const active=live.stock,r=Before.stock(active);
  $('change').textContent=active?'−   Remove the extra kit':'+   Add one accent kit';
  $('model').classList.toggle('engaged',active);$('model').setAttribute('aria-pressed',active);
  $('unit').textContent=active?'Tidepool / 18 included':projects[0].unit;
  values(['Accent kits',r.possible+' <small>/ 150</small>'],['Set price','$'+r.price],['Buyers',r.orders+' <small>/ 250</small>']);
  message=active?'<strong>All 18 are in.</strong> The set drops to $181. The $40,650 order fits all three shops’ budgets.':'Each white key is a waiting buyer. Press +1 to unlock a bulk discount on the coloured keys.';
 }else if(index===1){
  const n=live.bell,r=Before.bell(n);
  $('change').textContent=['Approve substitute','Confirm assignment','Run again'][n];
  $('model').classList.toggle('engaged',n===2);$('model').setAttribute('aria-label','Desks · '+$('change').textContent);
  $('stamp').hidden=n!==1;
  values(['Permission',r.decision],['Period 5',r.period],['Covered',r.count+' <small>/ 3</small>']);
  message=['The agent needs permission to bring in an outside teacher.','<strong>Still 2 of 3.</strong> Permission granted. Nobody has been assigned to period five.','<strong>Now it’s 3 of 3.</strong> Period five has a teacher. The school can close the request.'][n];
 }else if(index===2){
  const r=Before.patient(live.start),j=r.phase;
  $('when').value=live.start;$('when').setAttribute('aria-valuetext',['Maya active','During switch','Jordan active'][j]);
  $('scan').setAttribute('transform','translate('+(live.start*4.94+3)+' 0)');
  $('wave').setAttribute('d',j===1?'M0 66H500':'M0 66H39l12 -10 11 10h13l7 14 9 -67 10 99 8 -46h14q19 -28 35 0H214l12 -10 11 10h13l7 14 9 -67 10 99 8 -46h14q19 -28 35 0H384l12 -10 11 10h13l7 14 9 -67 10 99 8 -46h14q19 -28 32 0');
  $('owner').textContent=['01 / MAYA','LOCKED','02 / JORDAN'][j];$('signal').textContent=j===1?'NO TEST':'ACCEPTED';
  values(['At start',['Maya','Switch','Jordan'][j]],['On screen',j===1?'—':'Jordan'],['Saved to',r.result]);
  message=['<strong>Maya keeps the reading.</strong> The device accepted her test before it switched to Jordan.','<strong>No test starts.</strong> The device pauses new measurements during a patient switch.','<strong>Jordan gets the reading.</strong> This test began after the switch.'][j];
 }else{
  const r=Before.workout(live.skip,live.short);
  for(const s of ['short','skip'])$(s).setAttribute('aria-pressed',live[s]);
  $('rounds').children[9].className=live.skip?'miss':'';
  $('rounds').children[19].className=live.short?'partial':'';
  values(['Sets',r.sets],['Reps',r.reps],['Volume (kg)',r.kg.toLocaleString('en-US')]);
  message=live.skip&&live.short?'<strong>57 sets in two edits.</strong> 38 cleans, 19 presses and 55 squats. Each lift keeps its own history.':live.skip?'One missed round removes three sets. Change the last round to a single squat.':live.short?'Two squats come off the total. The last set still counts. Now skip round ten.':'Start with all 60 sets. Mark the two exceptions in either order.';
 }
 if($('feedback').innerHTML!==message)$('feedback').innerHTML=message;
}
$('reset').onclick=()=>{stop();[()=>live.stock=false,()=>live.bell=0,()=>live.start=22,()=>live.skip=live.short=false][index]();draw()};
function panel(topic,title,html){
 $('over').textContent=topic;$('page').innerHTML='<h2 id="panelTitle">'+title+'</h2>'+html;
 $('panel').showModal();$('panel').scrollTop=0;$('close').focus();
}
$('close').onclick=()=>$('panel').close();
$('panel').onclick=e=>{if(e.target===$('panel')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}};
$('evidence').onclick=()=>{
 stop();const p=projects[index],sha=hashes[p.name];
 panel('BUILD NOTES / '+p.date+' 2026',p.name+'<em>.</em>','<p>'+p.note+'</p><p>'+p.detail+'</p><p>'+p.after+'</p><a class="mini" target="_blank" rel="noopener" href="'+src(p)+'/blob/'+sha+'/'+p.file+'">Inspect '+p.file+' / '+sha.slice(0,7)+'</a><a class="mini" target="_blank" rel="noopener" href="'+src(p)+'">Full project on GitHub</a>');
};
$('essay').onclick=()=>{
 stop();panel('FIELD NOTES / CHIZARAM CHUKWUKA','What I kept<em>.</em>',
 '<p>I wanted to end 2026 with a win. After months of entering competitions, I went back through my code. The number I kept coming back to was two.</p><p>One click on a keyboard brought eighteen buyers in. One click at a school gave permission to hire a substitute. The count stayed at two because nobody had taken the third class yet.</p><p>A test that finishes late still belongs to Maya. A missed minute in the gym still counts as three sets I didn’t do. Four projects, one question I’m taking into 2027.</p><blockquote>Before a number changes on screen, what changed for the person behind it?</blockquote><p>Chizaram Chukwuka</p><p class="mini">Four interactive reconstructions using original project examples. Dates refer to the linked GitHub revisions. All records are illustrative. Nothing is submitted to a live system.</p>'+[1,2,0,3].map(j=>'<button class="jump" data-i="'+j+'">'+projects[j].date+' &nbsp; '+projects[j].name+'</button>').join(''));
 document.querySelectorAll('.jump').forEach(b=>b.onclick=()=>{$('panel').close();go(+b.dataset.i)});
};
$('home').onclick=()=>go(0);$('forward').onclick=()=>index===3?$('essay').click():go(index+1);
show(hashIndex(),false);


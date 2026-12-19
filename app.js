const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$$('nav button').forEach(b=>b.onclick=()=>{$$('nav button').forEach(x=>x.classList.toggle('on',x==b));$$('main>section').forEach(s=>s.hidden=s.id!=b.dataset.t);if(b.dataset.t=='log')showLog()});
const MO='January February March April May June July August September October November December'.split(' ');
const SP={daily:['Card of the day'],single:['Your card'],three:['Past','Present','Future'],mbs:['Mind','Body','Spirit'],decision:['Option A','Option B','Hidden factor','Advice'],relationship:['You','Them','The connection','Challenge','Outlook'],horseshoe:['Past','Present','Hidden influences','You','Others','Obstacle','Outcome'],celtic:['Present','Challenge','Foundation','Recent past','Crown','Near future','Self','Environment','Hopes and fears','Outcome'],year:['Overview',...MO]};
const CC=[[2,2],[2,2],[2,3],[1,2],[2,1],[3,2],[4,4],[4,3],[4,2],[4,1]];
const face=(c,rv)=>`<div class="f ${c.cls}"><b>${c.num}</b><span class="g ${rv?'rv':''}">${c.glyph}</span><span>${c.name}</span></div>`;
const rnd=n=>crypto.getRandomValues(new Uint32Array(1))[0]/2**32*n|0;
const hash=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
function draw(n,rv){const d=[...DECK];for(let i=d.length-1;i>0;i--){const j=rnd(i+1);[d[i],d[j]]=[d[j],d[i]]}return d.slice(0,n).map(c=>({c,rv:rv&&rnd(2)==1}))}
let cur=null;
$('#go').onclick=()=>{const k=$('#sp').value,pos=SP[k],day=new Date().toDateString(),rv=$('#rev').checked,
h=k=='daily'?[{c:DECK[hash(day)%78],rv:rv&&hash(day+'r')%4==0}]:draw(pos.length,rv),cc=k=='celtic';
cur={spread:k,q:$('#q').value,date:new Date().toLocaleString(),cards:h.map((x,i)=>`${pos[i]}: ${x.c.name}${x.rv?' (reversed)':''}`)};
$('#spread').className='cards'+(cc?' celtic':'');
$('#spread').innerHTML=h.map((x,i)=>`<div class="slot${cc&&i==1?' cross':''}"${cc?` style="grid-column:${CC[i][0]};grid-row:${CC[i][1]}"`:''}><div class="tc"><div class="in"><div class="b"></div>${face(x.c,x.rv)}</div></div><span class="lbl">${pos[i]}</span></div>`).join('');
$$('#spread .tc').forEach((t,i)=>setTimeout(()=>t.classList.add('up'),300+i*300));
$('#meaning').innerHTML=h.map((x,i)=>`<article><h3>${pos[i]}: ${x.c.name}${x.rv?' (reversed)':''}</h3><p>${x.rv?x.c.rev:x.c.up}.</p><p class="info">${info(DECK.indexOf(x.c))}</p></article>`).join('');$('#save').hidden=false;$('#save').textContent='Save to journal'};
const getLog=()=>{try{return JSON.parse(localStorage.getItem('arcana-log'))||[]}catch{return[]}};
$('#save').onclick=()=>{try{localStorage.setItem('arcana-log',JSON.stringify([cur,...getLog()]))}catch{}$('#save').textContent='Saved'};
function showLog(){const l=getLog();$('#entries').innerHTML=l.length?l.map((e,i)=>`<article><h3>${e.date}: ${e.spread}</h3>${e.q?`<p><i>${e.q}</i></p>`:''}<p>${e.cards.join('<br>')}</p><button class="x" data-i="${i}">Delete</button></article>`).join(''):'<p>No saved readings yet. Draw cards and choose Save to journal.</p>';
$$('.x').forEach(b=>b.onclick=()=>{const l=getLog();l.splice(+b.dataset.i,1);localStorage.setItem('arcana-log',JSON.stringify(l));showLog()})}
$('#exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(getLog(),null,2)],{type:'application/json'}));a.download='arcana-journal.json';a.click()};
function renderDeck(){const f=$('#flt').value,q=$('#srch').value.toLowerCase();
$('#grid').innerHTML=DECK.map((c,i)=>[c,i]).filter(([c])=>(!f||c.suit==f)&&(!q||(c.name+c.up+c.rev).toLowerCase().includes(q))).map(([c,i])=>`<div class="slot mini" data-i="${i}"><div class="tc up"><div class="in"><div class="b"></div>${face(c)}</div></div></div>`).join('');
$$('#grid .slot').forEach(s=>s.onclick=()=>{const i=+s.dataset.i,c=DECK[i];$('#detail').innerHTML=`<article><h3>${c.name}</h3><p><b>Upright:</b> ${c.up}.</p><p><b>Reversed:</b> ${c.rev}.</p><p class="info">${info(i)}</p></article>`;$('#detail').scrollIntoView({behavior:'smooth'})})}
$('#flt').onchange=$('#srch').oninput=renderDeck;renderDeck();
// charts
const tzs=Intl.supportedValuesOf?Intl.supportedValuesOf('timeZone'):['UTC'],here=Intl.DateTimeFormat().resolvedOptions().timeZone;
$$('#tz,#tz2').forEach(s=>s.innerHTML=tzs.map(z=>`<option${z==here?' selected':''}>${z}</option>`).join(''));
$('#td').value=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,16);$('#yr').value=new Date().getFullYear();
$('#mode').onchange=()=>{const m=$('#mode').value;$('#b').hidden=m!='syn'&&m!='comp';$('#tdw').hidden=m!='transit'&&m!='prog';$('#yrw').hidden=m!='sr'};
$$('.find').forEach(b=>b.onclick=async()=>{const s=b.dataset.s;try{const r=await(await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q='+encodeURIComponent($('#place'+s).value))).json();if(!r[0])throw 0;$('#lat'+s).value=(+r[0].lat).toFixed(4);$('#lon'+s).value=(+r[0].lon).toFixed(4);$('#pl').textContent=r[0].display_name+'. Check that the time zone matches this place.'}catch{$('#pl').textContent='Place not found. Enter latitude and longitude manually.'}});
const card=i=>`<div class="slot"><div class="tc up"><div class="in"><div class="b"></div>${face(DECK[i])}</div></div></div>`;
const place=s=>({d:$('#d'+s).value.split('-').map(Number),t:$('#t'+s).value.split(':').map(Number),tz:$('#tz'+s).value,lat:+$('#lat'+s).value,lon:+$('#lon'+s).value});
const mk=s=>{const p=place(s);return calc(...p.d,...p.t,p.tz,p.lat,p.lon,$('#hs').value)};
const tbl=ch=>`<table><tr><th>Point<th>Position<th>House</tr><tr><td>Ascendant<td>${fmt(ch.asc)}<td>1</tr><tr><td>Midheaven<td>${fmt(ch.mc)}<td>${ch.ang[1].house}</tr>`+ch.pl.map(p=>`<tr><td>${p.g} ${p.n}${p.rx?' ℞':''}<td>${fmt(p.l)}<td>${p.house}</tr>`).join('')+`<tr><td>⊗ Part of Fortune<td>${fmt(ch.pof)}<td>${hse(ch.pof,ch.cusps)}</tr></table>`;
const al=(a,f)=>a.length?a.sort((x,y)=>x.orb-y.orb).map(f).join('<br>'):'None within orb.';
const asp=a=>`${a.a.n} ${a.s} ${a.b.n} (${a.orb.toFixed(1)}°): ${ASPM[a.t]}`;
const rd=c=>`<details open><summary>Planet by planet</summary>${reading(c)}</details>`;
const dec=l=>22+[0,3,2,1][(l/30|0)%4]*14+1+(l/10|0)%9;
const cardsFor=(c,extra='')=>{const pts=[['Sun',c.pl[0].l],['Moon',c.pl[1].l],['Rising',c.asc]];
return '<h2>Sign cards</h2><div class="trio">'+pts.map(([k,l])=>`<div class="slot">${card(SIGN_CARD[l/30|0])}${k} in ${SIGNS[l/30|0]}</div>`).join('')+extra+'</div><h2>Decan cards</h2><p>Each 10° decan has a Minor Arcana card (Golden Dawn system).</p><div class="trio">'+pts.map(([k,l])=>`<div class="slot">${card(dec(l))}${k}: ${DECK[dec(l)].name}</div>`).join('')+'</div>'};
const jdOf=v=>new Date(v).getTime()/864e5+2440587.5,bar=t=>`<p class="note">${t}</p>`;
$('#cf').onsubmit=e=>{e.preventDefault();const m=$('#mode').value,A=mk(''),P0=place(''),fb=m!='comp'&&A.fb?bar('Placidus cannot be calculated at this latitude, so equal houses were used.'):'';let h,B;
if(m=='syn'||m=='comp'){if(!$('#d2').value||!$('#t2').value||$('#lat2').value===''||$('#lon2').value===''){$('#out').innerHTML=bar('Enter Person B’s date, time, and location.');return}B=mk('2')}
if(m=='transit'){const tp=pos(jdOf($('#td').value)).map(p=>({...p,house:hse(p.l,A.cusps)})),xa=aspects(A.pts,tp,.4);
h=wheel(A,tp,xa)+bar('Inner ring: natal planets. Outer ring: transiting planets.')+'<table><tr><th>Transit<th>Position<th>Natal house</tr>'+tp.map(p=>`<tr><td>${p.g} ${p.n}${p.rx?' ℞':''}<td>${fmt(p.l)}<td>${p.house}</tr>`).join('')+'</table><h2>Transits to your natal planets and angles</h2><p>'+al(xa,a=>`Transit ${a.b.n} ${a.s} natal ${a.a.n} (${a.orb.toFixed(1)}°)`)+'</p>'}
else if(m=='prog'){const yrs=(jdOf($('#td').value)-A.jd)/365.2422,P=calcJD(A.jd+yrs,P0.lat,P0.lon,$('#hs').value),xa=aspects(A.pts,P.pts,.2);
h=bar(`Secondary progressions (a day for a year) at age ${yrs.toFixed(1)}. Progressed Sun in ${SIGNS[P.pl[0].l/30|0]}, progressed Moon in ${SIGNS[P.pl[1].l/30|0]}.`)+wheel(A,P.pl,xa)+bar('Inner ring: natal. Outer ring: progressed.')+tbl(P)+summary(P)+'<h2>Progressed to natal aspects</h2><p>'+al(xa,a=>`Progressed ${a.b.n} ${a.s} natal ${a.a.n} (${a.orb.toFixed(1)}°)`)+'</p>'}
else if(m=='sr'){const yr=+$('#yr').value||new Date().getFullYear();let jd=Date.UTC(yr,P0.d[1]-1,P0.d[2],12)/864e5+2440587.5;for(let i=0;i<6;i++)jd+=((A.pl[0].l-lon('Sun',jd)+540)%360-180)/.9856;
const S=calcJD(jd,P0.lat,P0.lon,$('#hs').value),xa=aspects(S.pts,A.pts,.5);
h=bar(`Solar return ${yr}: the Sun returns to its natal degree on ${new Date((jd-2440587.5)*864e5).toUTCString()}, cast for the birthplace.`)+wheel(S,A.pl,xa)+bar('Inner ring: solar return. Outer ring: natal planets.')+tbl(S)+summary(S)+'<h2>Return to natal aspects</h2><p>'+al(xa,a=>`Return ${a.a.n} ${a.s} natal ${a.b.n} (${a.orb.toFixed(1)}°)`)+'</p>'}
else if(m=='syn'){const xa=aspects(A.pts,B.pts,.75),sun=c=>card(SIGN_CARD[c.pl[0].l/30|0]);
h=wheel(A,B.pl,xa)+bar('Inner ring: Person A. Outer ring: Person B. Aspects include both people’s Ascendant and Midheaven.')+'<table><tr><th>Planet<th>Person A<th>In B’s house<th>Person B<th>In A’s house</tr>'+A.pl.map((p,i)=>`<tr><td>${p.g} ${p.n}<td>${fmt(p.l)}<td>${hse(p.l,B.cusps)}<td>${fmt(B.pl[i].l)}<td>${hse(B.pl[i].l,A.cusps)}</tr>`).join('')+'</table><h2>Aspects between you</h2><p>'+al(xa,a=>`A ${a.a.n} ${a.s} B ${a.b.n} (${a.orb.toFixed(1)}°): ${ASPM[a.t]}`)+'</p><div class="trio">'+sun(A)+sun(B)+'</div><p style="text-align:center">Sun-sign cards: Person A, Person B</p>'}
else if(m=='comp'){const asc=mid(A.asc,B.asc),c0=$('#hs').value=='whole'?Math.floor(asc/30)*30:asc,
C=finish({asc,mc:mid(A.mc,B.mc),cusps:[...Array(12)].map((_,i)=>mod(c0+30*i)),pl:A.pl.map((p,i)=>({n:p.n,g:p.g,l:mid(p.l,B.pl[i].l),rx:false}))});
h=bar('Composite chart: the midpoint of each pair of points. Houses are equal (or whole-sign) from the composite Ascendant, since Placidus is not defined for midpoints.')+wheel(C)+tbl(C)+summary(C)+rd(C)+'<h2>Aspects</h2><p>'+al(C.asp,asp)+'</p>'+cardsFor(C)}
else{const[y,mo,d]=P0.d;let n=[...`${y}${mo}${d}`].reduce((a,b)=>a+ +b,0);while(n>22)n=[...`${n}`].reduce((a,b)=>a+ +b,0);
h=wheel(A)+tbl(A)+summary(A)+rd(A)+'<h2>Aspects</h2><p>'+al(A.asp,asp)+'</p>'+cardsFor(A,`<div class="slot">${card(n==22?0:n)}Birth card</div>`)}
$('#out').innerHTML=fb+h};

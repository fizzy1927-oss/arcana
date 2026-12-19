const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$$('nav button').forEach(b=>b.onclick=()=>{$$('nav button').forEach(x=>x.classList.toggle('on',x==b));$$('main>section').forEach(s=>s.hidden=s.id!=b.dataset.t);if(b.dataset.t=='log')showLog()});
const SP={single:['Your card'],three:['Past','Present','Future'],relationship:['You','Them','The connection','Challenge','Outlook'],celtic:['Present','Challenge','Foundation','Recent past','Crown','Near future','Self','Environment','Hopes and fears','Outcome']};
const face=(c,rv)=>`<div class="f ${c.cls}"><b>${c.num}</b><span class="g ${rv?'rv':''}">${c.glyph}</span><span>${c.name}</span></div>`;
const rnd=n=>crypto.getRandomValues(new Uint32Array(1))[0]/2**32*n|0;
function draw(n,rv){const d=[...DECK];for(let i=d.length-1;i>0;i--){const j=rnd(i+1);[d[i],d[j]]=[d[j],d[i]]}return d.slice(0,n).map(c=>({c,rv:rv&&rnd(2)==1}))}
let cur=null;
$('#go').onclick=()=>{const k=$('#sp').value,pos=SP[k],h=draw(pos.length,$('#rev').checked);cur={spread:k,q:$('#q').value,date:new Date().toLocaleString(),cards:h.map((x,i)=>`${pos[i]}: ${x.c.name}${x.rv?' (reversed)':''}`)};
$('#spread').innerHTML=h.map((x,i)=>`<div class="slot"><div class="tc"><div class="in"><div class="b"></div>${face(x.c,x.rv)}</div></div>${pos[i]}</div>`).join('');
$$('#spread .tc').forEach((t,i)=>setTimeout(()=>t.classList.add('up'),300+i*350));
$('#meaning').innerHTML=h.map((x,i)=>`<article><h3>${pos[i]}: ${x.c.name}${x.rv?' (reversed)':''}</h3><p>${x.rv?x.c.rev:x.c.up}.</p></article>`).join('');$('#save').hidden=false};
const getLog=()=>{try{return JSON.parse(localStorage.getItem('arcana-log'))||[]}catch{return[]}};
$('#save').onclick=()=>{try{localStorage.setItem('arcana-log',JSON.stringify([cur,...getLog()]))}catch{}$('#save').textContent='Saved'};
function showLog(){const l=getLog();$('#entries').innerHTML=l.length?l.map((e,i)=>`<article><h3>${e.date} – ${e.spread}</h3>${e.q?`<p><i>${e.q}</i></p>`:''}<p>${e.cards.join('<br>')}</p><button class="x" data-i="${i}">Delete</button></article>`).join(''):'<p>No saved readings yet. Draw cards and choose Save to journal.</p>';
$$('.x').forEach(b=>b.onclick=()=>{const l=getLog();l.splice(+b.dataset.i,1);localStorage.setItem('arcana-log',JSON.stringify(l));showLog()})}
$('#grid').innerHTML=DECK.map((c,i)=>`<div class="slot mini" data-i="${i}"><div class="tc up"><div class="in"><div class="b"></div>${face(c)}</div></div></div>`).join('');
$$('#grid .slot').forEach(s=>s.onclick=()=>{const c=DECK[s.dataset.i];$('#detail').innerHTML=`<article><h3>${c.name}</h3><p><b>Upright:</b> ${c.up}.</p><p><b>Reversed:</b> ${c.rev}.</p></article>`;$('#detail').scrollIntoView({behavior:'smooth'})});
// birth chart
const tzs=Intl.supportedValuesOf?Intl.supportedValuesOf('timeZone'):['UTC'],here=Intl.DateTimeFormat().resolvedOptions().timeZone;
$('#tz').innerHTML=tzs.map(z=>`<option${z==here?' selected':''}>${z}</option>`).join('');
$('#find').onclick=async()=>{try{const r=await(await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q='+encodeURIComponent($('#place').value))).json();if(!r[0])throw 0;$('#lat').value=(+r[0].lat).toFixed(4);$('#lon').value=(+r[0].lon).toFixed(4);$('#pl').textContent=r[0].display_name+'. Check the time zone matches this place.'}catch{$('#pl').textContent='Place not found. Enter latitude and longitude manually.'}};
const card=i=>`<div class="slot"><div class="tc up"><div class="in"><div class="b"></div>${face(DECK[i])}</div></div></div>`;
$('#cf').onsubmit=e=>{e.preventDefault();const[y,m,d]=$('#d').value.split('-').map(Number),[h,mi]=$('#t').value.split(':').map(Number);
const ch=calc(y,m,d,h,mi,$('#tz').value,+$('#lat').value,+$('#lon').value,$('#hs').value);
let n=[...`${y}${m}${d}`].reduce((a,b)=>a+ +b,0);while(n>22)n=[...`${n}`].reduce((a,b)=>a+ +b,0);const birth=n==22?0:n,big=[['Sun',ch.pl[0].l],['Moon',ch.pl[1].l],['Rising',ch.asc]];
$('#out').innerHTML=wheel(ch)+`<table><tr><th>Point<th>Position<th>House</tr><tr><td>Ascendant<td>${fmt(ch.asc)}<td>1</tr><tr><td>Midheaven<td>${fmt(ch.mc)}<td></tr>`+ch.pl.map(p=>`<tr><td>${p.g} ${p.n}${p.rx?' ℞':''}<td>${fmt(p.l)}<td>${p.house}</tr>`).join('')+'</table>'
+'<h2>Aspects</h2><p>'+(ch.asp.map(a=>`${a.a.g} ${a.s} ${a.b.g} (${a.orb.toFixed(1)}°)`).join(' &nbsp; ')||'None within orb.')+'</p>'
+'<h2>Your tarot cards</h2><p>Each sign and planet has a Major Arcana correspondence. Your birth card comes from the digits of your birth date.</p><div class="trio">'
+big.map(([n,l])=>`<div class="slot">${card(SIGN_CARD[l/30|0])}${n}: ${SIGNS[l/30|0]}</div>`).join('')+`<div class="slot">${card(birth)}Birth card</div></div>`};

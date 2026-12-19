const R=Math.PI/180,mod=x=>(x%360+360)%360;
const SIGNS=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'],SG='♈♉♊♋♌♍♎♏♐♑♒♓';
const PL=[['Sun','☉'],['Moon','☽'],['Mercury','☿'],['Venus','♀'],['Mars','♂'],['Jupiter','♃'],['Saturn','♄'],['Uranus','♅'],['Neptune','♆'],['Pluto','♇']];
// JPL approximate elements (1800-2050): a,da,e,de,I,dI,L,dL,varpi,dvarpi,Omega,dOmega (per century)
const EL={Mercury:[.38709927,.00000037,.20563593,.00001906,7.00497902,-.00594749,252.2503235,149472.67411175,77.45779628,.16047689,48.33076593,-.12534081],
Venus:[.72333566,.0000039,.00677672,-.00004107,3.39467605,-.0007889,181.9790995,58517.81538729,131.60246718,.00268329,76.67984255,-.27769418],
Earth:[1.00000261,.00000562,.01671123,-.00004392,-.00001531,-.01294668,100.46457166,35999.37244981,102.93768193,.32327364,0,0],
Mars:[1.52371034,.00001847,.0933941,.00007882,1.84969142,-.00813131,-4.55343205,19140.30268499,-23.94362959,.44441088,49.55953891,-.29257343],
Jupiter:[5.202887,-.00011607,.04838624,-.00013253,1.30439695,-.00183714,34.39644051,3034.74612775,14.72847983,.21252668,100.47390909,.20469106],
Saturn:[9.53667594,-.0012506,.05386179,-.00050991,2.48599187,.00193609,49.95424423,1222.49362201,92.59887831,-.41897216,113.66242448,-.28867794],
Uranus:[19.18916464,-.00196176,.04725744,-.00004397,.77263783,-.00242939,313.23810451,428.48202785,170.9542763,.40805281,74.01692503,.04240589],
Neptune:[30.06992276,.00026291,.00859048,.00005105,1.77004347,.00035372,-55.12002969,218.45945325,44.96476227,-.32241464,131.78422574,-.00508664],
Pluto:[39.48211675,-.00031596,.2488273,.0000517,17.14001206,.00004818,238.92903833,145.20780515,224.06891629,-.04062942,110.30393684,-.01183482]};
function helio(k,T){const q=i=>EL[k][2*i]+EL[k][2*i+1]*T,a=q(0),e=q(1),I=q(2)*R,w=q(4),O=q(5)*R,M=mod(q(3)-w)*R,o=(w-q(5))*R,c=Math.cos,s=Math.sin;
let E=M;for(let i=0;i<8;i++)E=M+e*s(E);const x=a*(c(E)-e),y=a*Math.sqrt(1-e*e)*s(E);
return{x:(c(o)*c(O)-s(o)*s(O)*c(I))*x+(-s(o)*c(O)-c(o)*s(O)*c(I))*y,y:(c(o)*s(O)+s(o)*c(O)*c(I))*x+(-s(o)*s(O)+c(o)*c(O)*c(I))*y}}
function lon(k,jd){const T=(jd-2451545)/36525,p=1.3969713*T;
if(k=='Moon'){const s=(a,b)=>Math.sin((a+b*T)*R);return mod(218.32+481267.881*T+6.29*s(135,477198.87)-1.27*s(259.3,-413335.36)+.66*s(235.7,890534.22)+.21*s(269.9,954397.74)-.19*s(357.5,35999.05)-.11*s(186.5,966404.03))}
const e=helio('Earth',T);if(k=='Sun')return mod(Math.atan2(-e.y,-e.x)/R+p);const h=helio(k,T);return mod(Math.atan2(h.y-e.y,h.x-e.x)/R+p)}
function off(tz,t){const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(new Date(t)).map(x=>[x.type,+x.value]));
return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-Math.floor(t/1000)*1000}
function toUTC(y,m,d,h,mi,tz){const w=Date.UTC(y,m-1,d,h,mi);let t=w;for(let i=0;i<3;i++)t=w-off(tz,t);return t}
const ASP=[['☌',0,8],['⚹',60,4],['□',90,6],['△',120,6],['☍',180,8]];
function calc(y,m,d,h,mi,tz,lat,lng,hs){
const jd=toUTC(y,m,d,h,mi,tz)/864e5+2440587.5,T=(jd-2451545)/36525,eps=(23.4393-.013*T)*R,ramc=mod(280.46061837+360.98564736629*(jd-2451545)+lng)*R;
const mc=mod(Math.atan2(Math.sin(ramc),Math.cos(ramc)*Math.cos(eps))/R),asc=mod(Math.atan2(Math.cos(ramc),-(Math.sin(ramc)*Math.cos(eps)+Math.tan(lat*R)*Math.sin(eps)))/R);
const c0=hs=='whole'?Math.floor(asc/30)*30:asc,cusps=[...Array(12)].map((_,i)=>mod(c0+30*i));
const pl=PL.map(([n,g])=>{const l=lon(n,jd);return{n,g,l,house:Math.floor(mod(l-c0)/30)+1,rx:n!='Sun'&&n!='Moon'&&mod(lon(n,jd+.5)-lon(n,jd-.5)+180)-180<0}});
const asp=[];pl.forEach((a,i)=>pl.slice(i+1).forEach(b=>{let x=Math.abs(a.l-b.l);if(x>180)x=360-x;ASP.forEach(([s,ang,orb],t)=>{if(Math.abs(x-ang)<=orb)asp.push({a,b,t,s,orb:Math.abs(x-ang)})})}));
return{asc,mc,cusps,pl,asp}}
const fmt=l=>`${Math.floor(l%30)}°${String(Math.floor(l%1*60)).padStart(2,'0')}′ ${SG[l/30|0]} ${SIGNS[l/30|0]}`;
function wheel(ch){const A=ch.asc,P=(l,r)=>{const a=(180-(l-A))*R;return[210+r*Math.cos(a),210-r*Math.sin(a)]},
L=(a,b,c)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="${c}"/>`,
T=(p,t,c)=>`<text x="${p[0]}" y="${p[1]}" class="${c}" text-anchor="middle" dominant-baseline="central">${t}</text>`;
let s='<svg viewBox="0 0 420 420" class="wheel" role="img" aria-label="Birth chart wheel"><circle cx="210" cy="210" r="200"/><circle cx="210" cy="210" r="165"/><circle cx="210" cy="210" r="105"/>';
for(let i=0;i<12;i++)s+=L(P(i*30,165),P(i*30,200),'sg')+T(P(i*30+15,182),SG[i],'zg');
ch.cusps.forEach((c,i)=>s+=L(P(c,105),P(c,165),i%3?'hc':'ax'));
ch.asp.forEach(a=>s+=L(P(a.a.l,105),P(a.b.l,105),'a'+a.t));
let prev=-99;[...ch.pl].sort((x,y)=>x.l-y.l).forEach(p=>{const d=Math.max(p.l,prev+8);prev=d;s+=L(P(p.l,165),P(p.l,158),'sg')+T(P(d,140),p.g,'pg')});
return s+'</svg>'}

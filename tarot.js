const MAJOR=`The Fool|new beginnings, leap of faith, innocence|recklessness, naivety, hesitation|♅
The Magician|willpower, skill, manifestation|manipulation, untapped talent|☿
The High Priestess|intuition, mystery, the inner voice|secrets, ignoring your intuition|☽
The Empress|abundance, nurture, creativity|dependence, creative block|♀
The Emperor|structure, authority, stability|rigidity, domination|♈
The Hierophant|tradition, guidance, shared belief|rebellion, dogma|♉
The Lovers|union, values, meaningful choice|disharmony, misalignment|♊
The Chariot|determination, victory, control|lack of direction, aggression|♋
Strength|courage, compassion, quiet power|self-doubt, raw emotion|♌
The Hermit|solitude, soul-searching, wisdom|isolation, withdrawal|♍
Wheel of Fortune|cycles, fate, a turning point|bad luck, resisting change|♃
Justice|fairness, truth, accountability|unfairness, dishonesty|♎
The Hanged Man|surrender, a new perspective, pause|stalling, needless sacrifice|♆
Death|endings, transformation, release|resisting change, stagnation|♏
Temperance|balance, patience, moderation|excess, imbalance|♐
The Devil|attachment, shadow, temptation|release, breaking free|♑
The Tower|upheaval, revelation, sudden change|averted disaster, fear of change|♂
The Star|hope, renewal, serenity|despair, disconnection|♒
The Moon|illusion, intuition, the unconscious|confusion clearing, repressed fear|♓
The Sun|joy, vitality, success|temporary sadness, over-optimism|☉
Judgement|reckoning, rebirth, a calling|self-doubt, avoiding the call|♇
The World|completion, wholeness, achievement|incompletion, loose ends|♄`.split('\n');
const ROMAN='0 I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI'.split(' ');
const SUITS=[['Wands','🔥','passion, action and ambition'],['Cups','💧','emotion, love and intuition'],['Swords','🌬️','thought, truth and conflict'],['Pentacles','🪙','work, money and the material world']];
const RANKS=`Ace|A|new beginnings and potential|a blocked or delayed start
Two|2|balance, choice and partnership|imbalance or indecision
Three|3|growth and collaboration|delay or friction
Four|4|stability and rest|stagnation or restlessness
Five|5|conflict and change|recovery after conflict
Six|6|harmony and generosity|clinging to the past
Seven|7|reflection and perseverance|impatience or doubt
Eight|8|momentum and mastery|feeling stuck or scattered
Nine|9|resilience and near completion|burnout or anxiety
Ten|10|culmination and fullness|overload or collapse
Page|P|curiosity and messages|immaturity or delays
Knight|Kn|pursuit and adventure|impulsiveness or stalling
Queen|Q|nurture and inner command|moodiness or insecurity
King|K|authority and leadership|abuse of power or rigidity`.split('\n');
const DECK=[...MAJOR.map((l,i)=>{const[name,up,rev,glyph]=l.split('|');return{name,up,rev,glyph,num:ROMAN[i],cls:'m',suit:'Major Arcana'}}),
...SUITS.flatMap(([s,g,th],si)=>RANKS.map(r=>{const[n,a,u,v]=r.split('|');return{name:`${n} of ${s}`,glyph:g,num:a,cls:'s'+si,suit:s,up:`${u}, in matters of ${th}`,rev:`${v}, in matters of ${th}`}}))];
// astrological correspondences (index into DECK's Major Arcana)
const SIGN_CARD=[4,5,6,7,8,9,11,13,14,15,17,18],PLANET_CARD={Sun:19,Moon:2,Mercury:1,Venus:3,Mars:16,Jupiter:10,Saturn:21,Uranus:0,Neptune:12,Pluto:20};
// extra card lore: astrology, element, number and decan
const MAJ_ASTRO=['Uranus','Mercury','the Moon','Venus','Aries','Taurus','Gemini','Cancer','Leo','Virgo','Jupiter','Libra','Neptune','Scorpio','Sagittarius','Capricorn','Mars','Aquarius','Pisces','the Sun','Pluto','Saturn'];
const ELEM=['Fire','Water','Air','Earth'],NUMS=['seeds and potential','duality and choice','expression and growth','structure and stability','challenge and change','harmony and exchange','assessment and faith','action and skill','near completion','completion and release'];
function info(i){if(i<22)return `Major Arcana ${ROMAN[i]}. Astrology: ${MAJ_ASTRO[i]}.`;
const j=i-22,s=j/14|0,r=j%14;let t=`${DECK[i].suit}: element of ${ELEM[s]}.`;if(r<10)t+=` Number ${r+1} means ${NUMS[r]}.`;
if(r>0&&r<10){const k=r-1;t+=` Decan: ${k%3*10} to ${k%3*10+10}° ${SIGNS[[0,3,2,1][s]+4*(k/3|0)]}.`}return t}

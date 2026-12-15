/* Boss battles: villains, spells, legendary loot (all original art and text). */
window.BATTLE = (function(){
"use strict";

/* ---------- villain art (viewBox 0 0 100 100) ---------- */
const brows = (c) => `<path d="M30 34 L44 40 M70 34 L56 40" stroke="${c||'#2a1a1a'}" stroke-width="4" stroke-linecap="round"/>`;
const ART = {
  bookworm: `<circle cx="16" cy="82" r="11" fill="#6fbf5a"/><circle cx="30" cy="76" r="13" fill="#7cc96a"/><circle cx="45" cy="70" r="14" fill="#6fbf5a"/>
    <circle cx="16" cy="82" r="4" fill="#5aa34b"/><circle cx="30" cy="76" r="4.5" fill="#5aa34b"/><circle cx="45" cy="70" r="5" fill="#5aa34b"/>
    <circle cx="66" cy="44" r="25" fill="#86d374"/><path d="M58 22 q-6 -14 -14 -12 M74 22 q6 -14 14 -12" stroke="#5aa34b" stroke-width="3" fill="none"/><circle cx="44" cy="10" r="3.5" fill="#e0475b"/><circle cx="88" cy="10" r="3.5" fill="#e0475b"/>
    <g fill="#fff" stroke="#2b2b35" stroke-width="2.5"><circle cx="57" cy="42" r="8"/><circle cx="76" cy="42" r="8"/></g><path d="M65 42 h3" stroke="#2b2b35" stroke-width="2.5"/>
    <circle cx="58" cy="43" r="3" fill="#2b2b35"/><circle cx="75" cy="43" r="3" fill="#2b2b35"/><path d="M49 31 L62 36 M84 31 L71 36" stroke="#2b2b35" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M54 56 Q66 66 80 56 Z" fill="#3b1f1f"/><path d="M58 57 l3 4 3 -4 M70 57 l3 4 3 -4" fill="#fff"/>
    <g transform="translate(60 72) rotate(-8)"><rect x="-4" y="0" width="34" height="22" rx="2" fill="#b5462e"/><rect x="0" y="2" width="13" height="18" fill="#fff6e0"/><rect x="15" y="2" width="13" height="18" fill="#fff6e0"/><path d="M2 7h9M2 11h9M2 15h7M17 7h9M17 11h9M17 15h7" stroke="#b9a98a" stroke-width="1.2"/></g>`,
  babyworm: `<circle cx="22" cy="80" r="9" fill="#9fe08d"/><circle cx="34" cy="75" r="10" fill="#b3ea9f"/><circle cx="46" cy="70" r="11" fill="#9fe08d"/>
    <circle cx="64" cy="50" r="23" fill="#b3ea9f"/><path d="M42 44 Q44 20 64 20 Q84 20 86 44 Q76 34 64 34 Q52 34 42 44Z" fill="#ff9cc8"/><circle cx="64" cy="20" r="4" fill="#ff6fa3"/>
    <circle cx="56" cy="50" r="5.5" fill="#2b2b35"/><circle cx="73" cy="50" r="5.5" fill="#2b2b35"/><circle cx="57.5" cy="48" r="1.8" fill="#fff"/><circle cx="74.5" cy="48" r="1.8" fill="#fff"/>
    <path d="M49 42 L60 45 M80 42 L69 45" stroke="#2b2b35" stroke-width="3" stroke-linecap="round"/>
    <circle cx="65" cy="63" r="7" fill="#7fd3e8" stroke="#3b9bb5" stroke-width="2"/><circle cx="65" cy="63" r="2.5" fill="#fff"/><circle cx="50" cy="58" r="3" fill="#ffb3c4" opacity=".7"/><circle cx="80" cy="58" r="3" fill="#ffb3c4" opacity=".7"/>
    <g transform="translate(72 74) rotate(10)"><rect width="20" height="14" rx="2" fill="#2f6fed"/><rect x="2" y="2" width="7" height="10" fill="#fff"/><rect x="11" y="2" width="7" height="10" fill="#fff"/></g>`,
  blackhole: `<path d="M10 70 L22 30 L34 58 L50 24 L66 58 L78 30 L90 70 Z" fill="#8e1b2e"/><path d="M16 70 L24 44 L34 62 L50 36 L66 62 L76 44 L84 70Z" fill="#1a0f22"/>
    <circle cx="50" cy="60" r="30" fill="#1b1530"/><path d="M50 32 A28 28 0 0 1 78 60" stroke="#8b5cf6" stroke-width="3" fill="none"/><path d="M22 60 A28 28 0 0 1 50 32" stroke="#c084fc" stroke-width="2" fill="none" opacity=".7"/>
    <path d="M30 70 A22 22 0 0 0 70 70" stroke="#6d28d9" stroke-width="2.5" fill="none"/><path d="M38 52 A12 12 0 1 1 62 56" stroke="#a78bfa" stroke-width="2" fill="none" opacity=".8"/>
    <circle cx="40" cy="55" r="5" fill="#ffe066"/><circle cx="60" cy="55" r="5" fill="#ffe066"/><circle cx="40" cy="55" r="2" fill="#1b1530"/><circle cx="60" cy="55" r="2" fill="#1b1530"/>
    <path d="M32 45 L45 50 M68 45 L55 50" stroke="#c084fc" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M40 70 Q50 76 60 70" stroke="#fff" stroke-width="2" fill="none"/><path d="M43 71 l2 6 2 -5 M53 71 l2 5 2 -6" fill="#fff"/>
    <circle cx="12" cy="16" r="1.6" fill="#fff"/><circle cx="88" cy="20" r="1.4" fill="#fff"/><circle cx="84" cy="88" r="1.5" fill="#fff"/><circle cx="14" cy="88" r="1.2" fill="#fff"/>`,
  taxalot: `<g fill="#f4f4f4" stroke="#d8d8d8" stroke-width="1.5"><circle cx="24" cy="44" r="9"/><circle cx="22" cy="60" r="9"/><circle cx="76" cy="44" r="9"/><circle cx="78" cy="60" r="9"/><circle cx="50" cy="22" r="16"/><circle cx="34" cy="28" r="10"/><circle cx="66" cy="28" r="10"/></g>
    <ellipse cx="50" cy="52" rx="23" ry="25" fill="#f6c9a8"/><circle cx="41" cy="48" r="3" fill="#2b2b35"/><circle cx="60" cy="48" r="7" fill="rgba(255,255,255,.3)" stroke="#c9a24a" stroke-width="2.5"/><circle cx="60" cy="48" r="3" fill="#2b2b35"/>
    <path d="M34 40 L46 43 M68 39 L56 43" stroke="#7a5a3a" stroke-width="3" stroke-linecap="round"/><path d="M67 54 Q70 70 72 80" stroke="#c9a24a" stroke-width="1.2" fill="none"/>
    <circle cx="36" cy="58" r="4" fill="#ff9aa8" opacity=".6"/><path d="M38 64 Q44 60 50 64 Q56 60 62 64 Q56 68 50 66 Q44 68 38 64Z" fill="#7a5a3a"/><path d="M44 70 Q50 73 56 70" stroke="#a0453a" stroke-width="2" fill="none"/>
    <path d="M30 6 L36 16 L43 8 L50 16 L57 8 L64 16 L70 6 L68 20 L32 20Z" fill="#f2c94c" stroke="#b8902f" stroke-width="1.5"/>
    <g transform="translate(70 70)"><path d="M6 6 Q-2 26 14 28 Q30 26 22 6Z" fill="#c9a24a"/><path d="M4 6 h20" stroke="#8a6a1a" stroke-width="3"/><text x="14" y="22" font-size="8" font-weight="900" text-anchor="middle" fill="#5d4710" font-family="sans-serif">TAX</text></g>`,
  runon: `<path d="M18 92 Q10 50 24 24 Q40 4 62 12 Q88 22 84 56 Q82 80 90 92 Q76 86 70 92 Q62 84 54 92 Q46 84 38 92 Q30 84 18 92Z" fill="#b8b3d9"/>
    <path d="M30 60h38M28 66h42M30 72h36M32 78h30" stroke="#8e88b8" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="6 3"/>
    <circle cx="38" cy="32" r="7" fill="#fff"/><circle cx="58" cy="26" r="8" fill="#fff"/><circle cx="72" cy="38" r="6" fill="#fff"/><circle cx="39" cy="33" r="3" fill="#2b2b35"/><circle cx="57" cy="27" r="3.5" fill="#2b2b35"/><circle cx="71" cy="39" r="2.6" fill="#2b2b35"/>
    <path d="M30 22 L44 26 M50 16 L64 20" stroke="#4b4570" stroke-width="3" stroke-linecap="round"/>
    <path d="M38 48 Q56 58 74 46" stroke="#4b4570" stroke-width="3" fill="#6b3a4a"/>
    <text x="56" y="8" font-size="7" font-weight="900" fill="#4b4570" font-family="sans-serif" text-anchor="middle">and then and then</text>`,
  muncher: `<path d="M50 8 L56 24 L44 24Z" fill="#ffd166"/><circle cx="50" cy="56" r="38" fill="#8b5cf6"/><circle cx="36" cy="36" r="9" fill="#fff"/><circle cx="64" cy="36" r="9" fill="#fff"/><circle cx="38" cy="38" r="4" fill="#2b2b35"/><circle cx="62" cy="38" r="4" fill="#2b2b35"/>
    <path d="M26 26 L42 30 M74 26 L58 30" stroke="#3b1f6b" stroke-width="4" stroke-linecap="round"/>
    <path d="M22 56 Q50 96 78 56 Z" fill="#3b1f3b"/><path d="M24 57 L30 66 L36 58 L42 68 L48 58 L54 68 L60 58 L66 66 L76 57Z" fill="#fff"/><ellipse cx="50" cy="80" rx="12" ry="5" fill="#ff6fa3"/>
    <g font-family="sans-serif" font-weight="900" fill="#ffd166"><text x="6" y="20" font-size="13">7</text><text x="84" y="22" font-size="12">+</text><text x="86" y="90" font-size="13">3</text><text x="4" y="92" font-size="12">9</text></g>`,
  scrambler: `<path d="M14 40 L30 46 L28 56Z M86 40 L70 46 L72 56Z" fill="#5fae3e"/><ellipse cx="50" cy="52" rx="26" ry="28" fill="#6cc04a"/><path d="M34 18 Q50 0 66 18 Q50 28 34 18Z" fill="#7b4fd6"/><circle cx="50" cy="6" r="4" fill="#ffd166"/>
    <circle cx="40" cy="46" r="6" fill="#fff59d"/><circle cx="60" cy="46" r="6" fill="#fff59d"/><circle cx="41" cy="47" r="2.6" fill="#2b2b35"/><circle cx="59" cy="47" r="2.6" fill="#2b2b35"/>
    <path d="M30 36 L45 41 M70 36 L55 41" stroke="#2f5a1f" stroke-width="3.5" stroke-linecap="round"/><path d="M47 52 Q50 64 56 56" fill="#4c9a2f"/>
    <path d="M38 66 Q50 74 64 64" stroke="#2f5a1f" stroke-width="3" fill="none"/><path d="M44 68 l2 4 2 -3 M54 68 l2 3 2 -4" fill="#fff"/>
    <g font-family="sans-serif" font-weight="900" font-size="12"><rect x="2" y="70" width="16" height="16" rx="3" fill="#ffd166"/><text x="10" y="82.5" text-anchor="middle" fill="#7a3d00">Z</text><rect x="82" y="66" width="16" height="16" rx="3" fill="#7fd3e8"/><text x="90" y="78.5" text-anchor="middle" fill="#0b4a5b">Q</text><rect x="74" y="86" width="14" height="14" rx="3" fill="#ff9cc8"/><text x="81" y="97" text-anchor="middle" font-size="10" fill="#7a1f45">K</text></g>`
};
function villainSVG(id, cls){ return `<svg viewBox="0 0 100 100" class="${cls||'vsvg'}" aria-hidden="true">${ART[id]||""}</svg>`; }

/* ---------- villains by subject ---------- */
const VILLAINS = {
  reading:  {art:"bookworm", name:"The Giant Bookworm", intro:"I've eaten ten thousand books and I'm still HUNGRY. Your brain looks like a snack!",
             taunt:["Chomp! I just ate your bookmark!","Ha! You read that like a cereal box!","Hmmm, tastes like a wrong answer!","I'll gobble every page in your library!"],
             hurt:["Ow! My spine! My BOOK spine!","Hey! Not the reading glasses!","That one was a real page-turner. OUCH."],
             defeat:"Nooo! I've been... closed. THE END.", escape:"Ha! I'm wriggling back into the library! Catch me next time!"},
  science:  {art:"blackhole", name:"Count Black Hole", intro:"Bleh! I am Count Black Hole. I suck up light, stars, and good grades!",
             taunt:["Bleh! I absorbed your answer!","Not even light escapes me. Neither will you!","Your answer fell past my event horizon!","Mwah-ha-ha! Gravity is on MY side!"],
             hurt:["Argh! Too much light!","My cape! My beautiful cape!","Bleh! That actually hurt!"],
             defeat:"Nooo! I'm collapsing into... a tiny harmless pebble.", escape:"Ha! I'm spinning away into deep space!"},
  social:   {art:"taxalot", name:"Sir Taxalot", intro:"Hear ye! I am Sir Taxalot! I shall tax your tea, your stamps, and your STARS!",
             taunt:["That wrong answer costs one tax!","Ha! I'm taxing your brain cells!","No representation for YOU!","I'll put a tax on your kitten!"],
             hurt:["My powdered wig!","How DARE you! I'm telling the King!","Ow! That's going in my complaint letter!"],
             defeat:"Fine! FINE! No more taxes! I'm sailing back to England!", escape:"Hmph! I'm off to collect taxes elsewhere!"},
  ela:      {art:"runon", name:"The Run-On Monster", intro:"I am the Run-On Monster and I never stop talking and I never use periods and I and then and then",
             taunt:["And then you missed it and then I laughed and then","No period can stop me and then and then","Grammar is boring and so are commas and then","Ha ha ha ha and then ha ha"],
             hurt:["Ow that hurt and then it hurt more and","A comma?! Noooo","Stop putting punctuation on me"],
             defeat:"Oh no... a... period. I have... stopped.", escape:"I'm running on and on and away and then"},
  reading1: {art:"babyworm", name:"Baby Bookworm", intro:"Goo goo! I'm Baby Bookworm and I wanna EAT your storybooks!",
             taunt:["Nom nom! I ate a page!","Hee hee! Wrong one!","Goo goo GAH! Gimme the books!","I'm gonna chew your crayons too!"],
             hurt:["Waaah! That tickles!","No fair! My bonnet!","Hey! I'm telling my mommy!"],
             defeat:"Okay okay! I'll read the books instead of eating them!", escape:"Hee hee! I'm crawling away fast!"},
  math1:    {art:"muncher", name:"The Number Muncher", intro:"MUNCH MUNCH! I eat numbers for breakfast! Give me all your sevens!",
             taunt:["Munch! I ate a number!","Ha! That answer was delicious!","Yum! Wrong answers taste like candy!","Count THIS! Munch munch!"],
             hurt:["Ouch! That one was spicy!","My tummy! Too many numbers!","Hey! I'm still hungry!"],
             defeat:"Burp! I'm too full! You win!", escape:"Munch munch! I'm rolling away!"},
  spelling1:{art:"scrambler", name:"The Letter Scrambler", intro:"Hee hee! I'm the Letter Scrambler! I mix up ALL the letters! C-A-T spells... D-O-G!",
             taunt:["Hee hee! I scrambled that word!","Q-Z-K! That's how I spell everything!","Oopsie! Letters everywhere!","Spelling is for SLOWPOKES!"],
             hurt:["Yikes! You un-scrambled me!","Ow! My letter blocks!","No fair! You know your vowels!"],
             defeat:"My letters! They're all in the right order! Noooo!", escape:"Hee hee! I'm sneaking away to scramble somewhere else!"}
};

/* ---------- spells ---------- */
const SPELLS = [
  {id:"missile", name:"Magic Missile", price:0, dmg:1, emoji:"✨", color:"#a855f7", desc:"Sparkly bolts of pure sass. 1 damage."},
  {id:"purr", name:"Healing Purr", price:150, dmg:1, heal:1, emoji:"💗", color:"#ec4899", desc:"1 damage + heals 1 heart."},
  {id:"freeze", name:"Freeze Ray", price:200, dmg:1, shield:true, emoji:"❄️", color:"#38bdf8", desc:"1 damage + freezes the villain's next attack."},
  {id:"hairball", name:"Hairball Hurricane", price:250, dmg:2, emoji:"🌀", color:"#a3a3a3", desc:"Gross but powerful. 2 damage."},
  {id:"rainbow", name:"Rainbow Blast", price:350, dmg:2, heal:1, emoji:"🌈", color:"#f59e0b", desc:"2 damage + heals 1 heart."},
  {id:"starstorm", name:"Star Storm", price:500, dmg:3, emoji:"🌠", color:"#eab308", desc:"A storm of shooting stars. 3 damage!"},
  {id:"snowball", name:"Snowball Barrage", price:275, dmg:2, shield:true, emoji:"⛄", color:"#7dd3fc", holiday:true, desc:"Holiday spell! 2 damage + freezes the villain's next attack."},
  {id:"candystrike", name:"Candy Cane Strike", price:300, dmg:2, heal:1, emoji:"🍬", color:"#ef4444", holiday:true, desc:"Holiday spell! 2 damage + heals 1 heart."}
];
/* ---------- legendary loot (3 per boss: outfit, trophy, spell) ---------- */
const LOOT = {
  reading:  {outfit:{id:"scholar", slot:"eyes", name:"Scholar's Spectacles"}, trophy:{id:"t_bookmark", name:"Golden Bookmark", emoji:"🔖"}, spell:{id:"pagetornado", name:"Page Tornado", dmg:3, heal:1, emoji:"📖", color:"#16a34a", desc:"Legendary! A whirlwind of pages. 3 damage + heals 1."}},
  science:  {outfit:{id:"supernova", slot:"hat", name:"Supernova Crown"}, trophy:{id:"t_starjar", name:"Star in a Jar", emoji:"🌟"}, spell:{id:"supernovaburst", name:"Supernova Burst", dmg:3, heal:1, emoji:"💥", color:"#f97316", desc:"Legendary! Explodes like a dying star. 3 damage + heals 1."}},
  social:   {outfit:{id:"tricorn", slot:"hat", name:"Colonial Tricorn Hat"}, trophy:{id:"t_bell", name:"Liberty Bell", emoji:"🔔"}, spell:{id:"teaparty", name:"Tea Party Splash", dmg:3, heal:1, emoji:"☕", color:"#92400e", desc:"Legendary! No taxes on THIS tea. 3 damage + heals 1."}},
  ela:      {outfit:{id:"periodpendant", slot:"neck", name:"Period Pendant"}, trophy:{id:"t_quill", name:"Golden Quill", emoji:"✒️"}, spell:{id:"fullstop", name:"Full Stop", dmg:3, heal:1, emoji:"⏹️", color:"#334155", desc:"Legendary! Ends any sentence. And any villain. 3 damage + heals 1."}},
  reading1: {outfit:{id:"bookbow", slot:"hat", name:"Bookworm Bow"}, trophy:{id:"t_storybook", name:"Storybook Trophy", emoji:"📚"}, spell:{id:"bedtime", name:"Bedtime Story", dmg:3, heal:1, emoji:"💤", color:"#6366f1", desc:"Legendary! Reads the villain to sleep. 3 damage + heals 1."}},
  math1:    {outfit:{id:"numnecklace", slot:"neck", name:"Number Necklace"}, trophy:{id:"t_abacus", name:"Golden Abacus", emoji:"🧮"}, spell:{id:"timestwister", name:"Times Twister", dmg:3, heal:1, emoji:"✖️", color:"#7c3aed", desc:"Legendary! A tornado of numbers. 3 damage + heals 1."}},
  spelling1:{outfit:{id:"abccrown", slot:"hat", name:"ABC Crown"}, trophy:{id:"t_bee", name:"Spelling Bee Trophy", emoji:"🐝"}, spell:{id:"abcavalanche", name:"ABC Avalanche", dmg:3, heal:1, emoji:"🔤", color:"#0ea5e9", desc:"Legendary! Buries the villain in letters. 3 damage + heals 1."}}
};
const LEG_SPELLS = Object.values(LOOT).map(l=>Object.assign({legendary:true, price:0}, l.spell));
const LEG_OUTFITS = Object.values(LOOT).map(l=>Object.assign({legendary:true, price:0}, l.outfit));
const TROPHIES = Object.entries(LOOT).map(([boss,l])=>Object.assign({boss}, l.trophy));
function spell(id){ return SPELLS.find(s=>s.id===id) || LEG_SPELLS.find(s=>s.id===id); }

/* legendary outfit art, in the kitten's coordinates */
function itemArt(id){
  switch(id){
    case "scholar": return '<g fill="rgba(255,240,180,.25)" stroke="#c9a24a" stroke-width="3"><rect x="28" y="43" width="19" height="14" rx="3"/><rect x="53" y="43" width="19" height="14" rx="3"/></g><path d="M47 49 h6" stroke="#c9a24a" stroke-width="3"/><path d="M28 50 Q20 62 26 76" stroke="#c9a24a" stroke-width="1.4" fill="none"/><path d="M33 46 l4 -1" stroke="#fff" stroke-width="1.5"/>';
    case "supernova": return '<g transform="translate(50 15)"><path d="M0 -16 L4 -5 L15 -9 L8 0 L15 9 L4 5 L0 16 L-4 5 L-15 9 L-8 0 L-15 -9 L-4 -5Z" fill="#f97316"/><path d="M0 -10 L3 -3 L10 -5 L5 0 L10 5 L3 3 L0 10 L-3 3 L-10 5 L-5 0 L-10 -5 L-3 -3Z" fill="#ffe066"/><circle r="3.5" fill="#fff"/></g><rect x="32" y="27" width="36" height="7" rx="3" fill="#7c3aed"/><circle cx="40" cy="30.5" r="1.8" fill="#ffe066"/><circle cx="50" cy="30.5" r="1.8" fill="#ffe066"/><circle cx="60" cy="30.5" r="1.8" fill="#ffe066"/>';
    case "tricorn": return '<path d="M12 34 Q30 26 50 -4 Q70 26 88 34 Q68 26 50 30 Q32 26 12 34Z" fill="#1f2937" stroke="#c9a24a" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="16" r="6" fill="#f4f4f4" stroke="#2f6fed" stroke-width="2.5"/><circle cx="50" cy="16" r="2" fill="#e0475b"/>';
    case "bookbow": return '<g transform="translate(50 22)"><path d="M0 0 L-16 -10 L-16 10 Z M0 0 L16 -10 L16 10 Z" fill="#86d374" stroke="#4c9a2f" stroke-width="1.5"/><rect x="-6" y="-6" width="12" height="11" rx="1.5" fill="#b5462e"/><rect x="-4.5" y="-4.5" width="4" height="8" fill="#fff6e0"/><rect x="0.5" y="-4.5" width="4" height="8" fill="#fff6e0"/></g>';
    case "abccrown": return '<path d="M30 32 L30 12 L40 22 L50 6 L60 22 L70 12 L70 32 Z" fill="#7fd3e8" stroke="#0ea5e9" stroke-width="2"/><g font-family="sans-serif" font-weight="900" font-size="8" text-anchor="middle"><text x="40" y="30" fill="#e0475b">A</text><text x="50" y="30" fill="#f59e0b">B</text><text x="60" y="30" fill="#16a34a">C</text></g>';
    case "periodpendant": return '<path d="M30 76 Q50 88 70 76" stroke="#c9a24a" stroke-width="2.5" fill="none"/><circle cx="50" cy="90" r="7.5" fill="#1f2937" stroke="#c9a24a" stroke-width="2.5"/><circle cx="47.5" cy="87.5" r="1.8" fill="#fff" opacity=".6"/>';
    case "numnecklace": return '<path d="M28 76 Q50 92 72 76" stroke="#7c3aed" stroke-width="2" fill="none"/><g font-family="sans-serif" font-weight="900" font-size="7" text-anchor="middle">'+[["1",34,82,"#e0475b"],["2",42,86.5,"#f59e0b"],["3",50,88,"#16a34a"],["4",58,86.5,"#2f6fed"],["5",66,82,"#a855f7"]].map(([t,x,y,c])=>`<circle cx="${x}" cy="${y-2.5}" r="4.5" fill="#fff" stroke="${c}" stroke-width="1.5"/><text x="${x}" y="${y}" fill="${c}">${t}</text>`).join("")+'</g>';
  }
  return "";
}

/* ---------- Dad report: loot jokes ---------- */
const DAD = {
  reading:  "Your daughter defeated The Giant Bookworm. The library is safe. The bookworm has been sentenced to read the dictionary. Cover to cover.",
  science:  "Your daughter defeated Count Black Hole. He has been reduced to a small, harmless space pebble. NASA has not called yet, but we assume they will.",
  social:   "Your daughter defeated Sir Taxalot. He has been sent back to England with no tea and no taxes. History repeats itself.",
  ela:      "Your daughter defeated The Run-On Monster. She used a period. On a monster. It was beautiful.",
  reading1: "Your first grader defeated Baby Bookworm. Baby Bookworm now reads books instead of eating them. Character development.",
  math1:    "Your daughter defeated The Number Muncher. He ate so many numbers he burped out a fraction. She knew which one it was.",
  spelling1:"Your daughter defeated The Letter Scrambler. Every letter is back in order. The goblin has been grounded."
};

return {VILLAINS, villainSVG, SPELLS, LEG_SPELLS, LEG_OUTFITS, TROPHIES, LOOT, spell, itemArt, DAD, HP:4, HEARTS:3, CHARGE:3};
})();

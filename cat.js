/* Sidekick cat: art, shop items, and personality lines (all original). */
window.CAT = (function(){
"use strict";

const BREEDS = {
  marmalade: {label:"Marmalade", desc:"Orange tabby. Loud. Proud.", fur:"#f4b46a", dark:"#d98a3a", inner:"#ffd9e2", muzzle:"#fde4c4", eye:"#3fae5a"},
  smokey:    {label:"Smokey", desc:"Fluffy gray. Extremely dramatic.", fur:"#a3adbf", dark:"#7d879c", inner:"#ffd9e2", muzzle:"#dfe4ec", eye:"#e8b923"},
  patches:   {label:"Patches", desc:"Calico. Thinks she's royalty.", fur:"#fff6ec", dark:"#f0a050", dark2:"#3a3330", inner:"#ffd0dc", muzzle:"#ffffff", eye:"#3b82f6"},
  midnight:  {label:"Midnight", desc:"Black cat. Mysterious. Sassy.", fur:"#2f2c36", dark:"#1d1b22", inner:"#f7a9be", muzzle:"#f3f0f5", eye:"#b6e34a"}
};

/* ---------- shop ---------- */
const SLOTS = [
  {id:"hat", label:"Hats", icon:"🎩"},
  {id:"eyes", label:"Glasses", icon:"🕶️"},
  {id:"neck", label:"Neckwear", icon:"🎀"},
  {id:"bg", label:"Rooms", icon:"🏰"}
];
const ITEMS = [
  {id:"santa", slot:"hat", name:"Santa Hat", price:120, holiday:true},
  {id:"elf", slot:"hat", name:"Elf Hat", price:100, holiday:true},
  {id:"antlers", slot:"hat", name:"Reindeer Antlers", price:150, holiday:true},
  {id:"rudolph", slot:"eyes", name:"Glowing Red Nose", price:80, holiday:true},
  {id:"snowspecs", slot:"eyes", name:"Snowflake Specs", price:130, holiday:true},
  {id:"candycane", slot:"neck", name:"Candy Cane Scarf", price:110, holiday:true},
  {id:"lights", slot:"neck", name:"Christmas Lights", price:160, holiday:true},
  {id:"holly", slot:"neck", name:"Holly Collar", price:90, holiday:true},
  {id:"winter", slot:"bg", name:"Winter Wonderland", price:200, holiday:true},
  {id:"fireplace", slot:"bg", name:"Cozy Fireplace", price:250, holiday:true},
  {id:"party", slot:"hat", name:"Party Hat", price:50},
  {id:"bow", slot:"hat", name:"Pink Bow", price:60},
  {id:"beanie", slot:"hat", name:"Cozy Beanie", price:90},
  {id:"tophat", slot:"hat", name:"Fancy Top Hat", price:140},
  {id:"tiara", slot:"hat", name:"Sparkle Tiara", price:200},
  {id:"wizard", slot:"hat", name:"Wizard Hat", price:250},
  {id:"crown", slot:"hat", name:"Royal Crown", price:500},
  {id:"round", slot:"eyes", name:"Smart Glasses", price:70},
  {id:"hearts", slot:"eyes", name:"Heart Shades", price:110},
  {id:"monocle", slot:"eyes", name:"Monocle", price:150},
  {id:"stars", slot:"eyes", name:"Star Shades", price:180},
  {id:"bell", slot:"neck", name:"Bell Collar", price:40},
  {id:"bowtie", slot:"neck", name:"Bow Tie", price:70},
  {id:"scarf", slot:"neck", name:"Blue Scarf", price:100},
  {id:"pearls", slot:"neck", name:"Pearl Necklace", price:180},
  {id:"medal", slot:"neck", name:"Gold Medal", price:300},
  {id:"night", slot:"bg", name:"Starry Night", price:100},
  {id:"beach", slot:"bg", name:"Beach Sunset", price:150},
  {id:"rainbow", slot:"bg", name:"Rainbow Room", price:180},
  {id:"castle", slot:"bg", name:"Pink Castle", price:250},
  {id:"throne", slot:"bg", name:"Throne Room", price:600}
];
const BG = {
  none:    {css:"linear-gradient(180deg,#e3eeff,#f6f9ff)", deco:""},
  night:   {css:"linear-gradient(180deg,#1b2a5c,#3b4f9a)", deco:"✨ ⭐ ✨ 🌙 ⭐"},
  beach:   {css:"linear-gradient(180deg,#ff9a76 0%,#ffcf8b 45%,#7fd3e8 70%,#f3dfb1 100%)", deco:"🌴 ☀️ 🐚"},
  rainbow: {css:"linear-gradient(180deg,#ffd6e0,#ffe9c7,#fffbc7,#d6f5d6,#d6e9ff,#e7d6ff)", deco:"🌈 ☁️ 🦄"},
  castle:  {css:"linear-gradient(180deg,#ffd1e8,#ffeaf4)", deco:"🏰 💖 🎀"},
  winter:  {css:"linear-gradient(180deg,#bfe3ff 0%,#e8f6ff 60%,#ffffff 100%)", deco:"❄️ ⛄ 🌲 ❄️"},
  fireplace:{css:"linear-gradient(180deg,#7a2e1f 0%,#b8452a 55%,#5a2a1a 100%)", deco:"🧦 🎄 🔥 🎁"},
  throne:  {css:"linear-gradient(180deg,#5a1730,#a0283f)", deco:"👑 🕯️ 💎 🕯️"}
};

/* ---------- art ---------- */
function hat(id){
  switch(id){
    case "santa": return '<path d="M24 30 Q34 -2 62 2 Q84 6 88 30 L80 31 Q78 16 66 12 Q72 22 74 30 Z" fill="#e0242f"/><path d="M62 4 Q80 8 84 24" stroke="#b5141e" stroke-width="2" fill="none" opacity=".6"/><rect x="20" y="25" width="60" height="10" rx="5" fill="#fff"/><circle cx="85" cy="33" r="6.5" fill="#fff"/>';
    case "elf": return '<path d="M30 30 L70 30 Q66 10 76 -2 Q52 2 30 30 Z" fill="#1f9d4a"/><path d="M28 26 h44 v8 h-44z" fill="#e0242f"/><path d="M32 26 l4 8 4 -8 4 8 4 -8 4 8 4 -8 4 8 4 -8 4 8" stroke="#fff" stroke-width="1.2" fill="none"/><circle cx="76" cy="-2" r="4.5" fill="#f2c94c" stroke="#b8902f" stroke-width="1"/>';
    case "antlers": return '<g stroke="#8b5a2b" stroke-width="4.5" stroke-linecap="round" fill="none"><path d="M30 26 Q22 12 26 0 M25 12 Q15 10 12 2 M26 4 Q32 -2 34 -6"/><path d="M70 26 Q78 12 74 0 M75 12 Q85 10 88 2 M74 4 Q68 -2 66 -6"/></g><circle cx="40" cy="28" r="3" fill="#e0242f"/><circle cx="44" cy="27" r="3" fill="#e0242f"/><path d="M42 24 q-6 -6 -10 -2 q4 4 10 2 q6 -6 10 -2 q-4 4 -10 2" fill="#1f9d4a"/>';
    case "party": return '<path d="M38 30 L62 30 L50 0 Z" fill="#ff7aa8"/><path d="M41 22 L59 22 M44 14 L56 14 M47 7 L53 7" stroke="#ffe066" stroke-width="3"/><circle cx="50" cy="1" r="4" fill="#ffe066"/>';
    case "bow": return '<g transform="translate(66 22) rotate(18)"><path d="M0 0 L-13 -8 L-13 8 Z M0 0 L13 -8 L13 8 Z" fill="#ff6fa3" stroke="#d94680" stroke-width="1.5"/><circle r="4" fill="#d94680"/></g>';
    case "beanie": return '<path d="M20 36 Q22 6 50 6 Q78 6 80 36 Z" fill="#3b7bf0"/><rect x="18" y="30" width="64" height="10" rx="5" fill="#245bc4"/><path d="M30 16 v14 M40 10 v20 M50 8 v22 M60 10 v20 M70 16 v14" stroke="#5a92f5" stroke-width="2"/><circle cx="50" cy="5" r="6" fill="#ffffff"/>';
    case "tophat": return '<rect x="28" y="24" width="44" height="7" rx="3" fill="#1d1d26"/><rect x="36" y="-2" width="28" height="28" rx="3" fill="#24242f"/><rect x="36" y="16" width="28" height="6" fill="#e0475b"/>';
    case "tiara": return '<path d="M30 30 L34 20 L40 26 L45 14 L50 24 L55 14 L60 26 L66 20 L70 30 Z" fill="#f2c94c" stroke="#c9a24a" stroke-width="1.5"/><circle cx="50" cy="22" r="3" fill="#ff6fa3"/><circle cx="40" cy="25" r="2" fill="#7fd3e8"/><circle cx="60" cy="25" r="2" fill="#7fd3e8"/>';
    case "wizard": return '<path d="M26 32 Q50 24 74 32 L58 -2 Q54 -6 52 0 Z" fill="#6a4bc9"/><ellipse cx="50" cy="32" rx="28" ry="5" fill="#553aa8"/><path d="M48 12 l1.5 3 3.3 .5 -2.4 2.3 .6 3.3 -3 -1.6 -3 1.6 .6 -3.3 -2.4 -2.3 3.3 -.5z" fill="#ffe066"/><circle cx="60" cy="22" r="1.6" fill="#ffe066"/><circle cx="40" cy="26" r="1.4" fill="#ffe066"/>';
    case "crown": return '<path d="M32 32 L32 12 L41 22 L50 4 L59 22 L68 12 L68 32 Z" fill="#f2c94c" stroke="#b8902f" stroke-width="2"/><rect x="32" y="27" width="36" height="6" fill="#e0b83c"/><circle cx="50" cy="20" r="3.5" fill="#e0475b"/><circle cx="40" cy="28" r="2.2" fill="#3b82f6"/><circle cx="60" cy="28" r="2.2" fill="#1f9d63"/><circle cx="50" cy="4" r="2.5" fill="#fff"/>';
  }
  return (id && window.BATTLE) ? BATTLE.itemArt(id) : "";
}
function eyes(id){
  switch(id){
    case "rudolph": return '<circle cx="50" cy="59" r="6.5" fill="#ff2a3a"/><circle cx="48" cy="57" r="2" fill="#fff" opacity=".7"/><circle cx="50" cy="59" r="10" fill="#ff2a3a" opacity=".18"/>';
    case "snowspecs": return '<g fill="rgba(200,235,255,.45)" stroke="#5bb8f0" stroke-width="2.5"><circle cx="38" cy="50" r="9"/><circle cx="62" cy="50" r="9"/></g><path d="M47 49 q3 -3 6 0" stroke="#5bb8f0" stroke-width="2.5" fill="none"/><g stroke="#fff" stroke-width="1.4" stroke-linecap="round"><path d="M38 44 v12 M33 47 l10 6 M33 53 l10 -6"/><path d="M62 44 v12 M57 47 l10 6 M57 53 l10 -6"/></g>';
    case "round": return '<g fill="rgba(255,255,255,.25)" stroke="#2b2b35" stroke-width="2.5"><circle cx="38" cy="50" r="9"/><circle cx="62" cy="50" r="9"/></g><path d="M47 49 q3 -3 6 0" stroke="#2b2b35" stroke-width="2.5" fill="none"/>';
    case "hearts": return '<g fill="#e0475b" stroke="#a82b3c" stroke-width="1.2"><path d="M38 59 L28 49 A5.5 5.5 0 0 1 38 43 A5.5 5.5 0 0 1 48 49 Z"/><path d="M62 59 L52 49 A5.5 5.5 0 0 1 62 43 A5.5 5.5 0 0 1 72 49 Z"/></g><path d="M48 48 h4" stroke="#a82b3c" stroke-width="2"/><path d="M33 47 l3 -2" stroke="#fff" stroke-width="1.5" opacity=".7"/>';
    case "monocle": return '<circle cx="62" cy="50" r="9" fill="rgba(255,255,255,.25)" stroke="#c9a24a" stroke-width="3"/><path d="M70 55 Q76 70 72 82" stroke="#c9a24a" stroke-width="1.5" fill="none"/>';
    case "stars": return '<g fill="#f2c94c" stroke="#b8902f" stroke-width="1.2"><path d="M38 40 l3 7 7.5 .6 -5.7 4.9 1.8 7.3 -6.6 -4 -6.6 4 1.8 -7.3 -5.7 -4.9 7.5 -.6z"/><path d="M62 40 l3 7 7.5 .6 -5.7 4.9 1.8 7.3 -6.6 -4 -6.6 4 1.8 -7.3 -5.7 -4.9 7.5 -.6z"/></g><path d="M47 49 h6" stroke="#b8902f" stroke-width="2"/>';
  }
  return (id && window.BATTLE) ? BATTLE.itemArt(id) : "";
}
function neck(id){
  switch(id){
    case "candycane": return '<rect x="27" y="74" width="46" height="10" rx="5" fill="#fff"/><g stroke="#e0242f" stroke-width="3.5"><path d="M31 84 l6 -10 M39 84 l6 -10 M47 84 l6 -10 M55 84 l6 -10 M63 84 l6 -10"/></g><path d="M60 80 l5 22 l8 -2 l-4 -20z" fill="#fff" stroke="#e0242f" stroke-width="1.5"/><path d="M62 86 l8 -2 M63 92 l8 -2 M64 98 l7 -2" stroke="#e0242f" stroke-width="2"/>';
    case "lights": return '<path d="M26 76 Q38 86 50 80 Q62 86 74 76" stroke="#2f4f2f" stroke-width="1.6" fill="none"/>'+[["#e0242f",31,82],["#f2c94c",39,86],["#2f6fed",47,83],["#1f9d4a",55,85],["#e0559a",63,84],["#f2c94c",70,80]].map(([c,x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.6" ry="4" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="5" ry="6" fill="${c}" opacity=".25"/>`).join("");
    case "holly": return '<rect x="30" y="77" width="40" height="6" rx="3" fill="#1f9d4a"/><g fill="#157a38"><path d="M50 84 q-10 -2 -14 6 q8 2 14 -6z"/><path d="M50 84 q10 -2 14 6 q-8 2 -14 -6z"/></g><circle cx="47" cy="85" r="2.6" fill="#e0242f"/><circle cx="53" cy="85" r="2.6" fill="#e0242f"/><circle cx="50" cy="88" r="2.6" fill="#e0242f"/>';
    case "bell": return '<rect x="30" y="76" width="40" height="7" rx="3.5" fill="#e0475b"/><circle cx="50" cy="87" r="5" fill="#f2c94c" stroke="#b8902f" stroke-width="1.2"/><path d="M47 88 h6" stroke="#8a6a1a" stroke-width="1.2"/>';
    case "bowtie": return '<path d="M50 82 L37 74 L37 90 Z M50 82 L63 74 L63 90 Z" fill="#2f6fed" stroke="#1d4fbf" stroke-width="1.2"/><rect x="46" y="78" width="8" height="8" rx="2" fill="#1d4fbf"/>';
    case "scarf": return '<rect x="27" y="74" width="46" height="10" rx="5" fill="#3b7bf0"/><path d="M33 74 v10 M41 74 v10 M49 74 v10 M57 74 v10 M65 74 v10" stroke="#9cc0ff" stroke-width="2"/><path d="M58 80 l6 22 l9 -3 l-5 -19z" fill="#3b7bf0"/>';
    case "pearls": return '<g fill="#fffaf0" stroke="#d8cfc0" stroke-width=".8">'+[0,1,2,3,4,5,6,7,8].map(i=>{const a=Math.PI*(0.15+0.7*i/8);return `<circle cx="${(50-21*Math.cos(a)).toFixed(1)}" cy="${(74+11*Math.sin(a)).toFixed(1)}" r="3.2"/>`;}).join("")+'</g>';
    case "medal": return '<path d="M42 72 L50 90 L58 72" stroke="#2f6fed" stroke-width="6" fill="none"/><circle cx="50" cy="93" r="8" fill="#f2c94c" stroke="#b8902f" stroke-width="1.5"/><path d="M50 88 l1.5 3 3.3 .5 -2.4 2.3 .6 3.3 -3 -1.6 -3 1.6 .6 -3.3 -2.4 -2.3 3.3 -.5z" fill="#fff6c8"/>';
  }
  return (id && window.BATTLE) ? BATTLE.itemArt(id) : "";
}
function svg(breed, eq, mood){
  const b = BREEDS[breed] || BREEDS.marmalade; eq = eq || {};
  const eyesOpen = `<circle cx="38" cy="50" r="5.5" fill="${b.eye}"/><circle cx="62" cy="50" r="5.5" fill="${b.eye}"/><ellipse cx="38" cy="50" rx="2" ry="4.5" fill="#15151c"/><ellipse cx="62" cy="50" rx="2" ry="4.5" fill="#15151c"/><circle cx="39.5" cy="48" r="1.4" fill="#fff"/><circle cx="63.5" cy="48" r="1.4" fill="#fff"/>`;
  const lid = breed==="midnight" ? "#cfc9d6" : "#2a2a3a";
  const eyeSvg = mood==="happy" ? `<path d="M32 51 q6 -7 12 0 M56 51 q6 -7 12 0" stroke="${lid}" stroke-width="3" fill="none" stroke-linecap="round"/>`
               : mood==="sassy" ? eyesOpen + `<path d="M31 46 h14 M55 46 h14" stroke="${b.fur}" stroke-width="5"/><path d="M31 44 l14 3 M69 44 l-14 3" stroke="${lid}" stroke-width="2" stroke-linecap="round"/>`
               : eyesOpen;
  const mline = breed==="midnight" ? "#6b5f70" : "#5a3d2b";
  const mouth = mood==="sad" ? `<path d="M44 67 q6 -5 12 0" stroke="${mline}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
             : mood==="sassy" ? `<path d="M45 64 q5 3 11 -1" stroke="${mline}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
             : `<path d="M44 63 q3 5 6 0 q3 5 6 0" stroke="${mline}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  let marks = "";
  if(breed==="marmalade") marks = `<path d="M40 30 l3 9 M50 28 v10 M60 30 l-3 9" stroke="${b.dark}" stroke-width="3.2" stroke-linecap="round"/><path d="M20 52 h7 M20 58 h6 M80 52 h-7 M80 58 h-6" stroke="${b.dark}" stroke-width="3" stroke-linecap="round"/>`;
  if(breed==="smokey") marks = `<path d="M19 58 l-6 3 6 2 -5 4 7 0 M81 58 l6 3 -6 2 5 4 -7 0" fill="${b.fur}" stroke="${b.fur}" stroke-width="3" stroke-linejoin="round"/><path d="M44 30 q6 -4 12 0" stroke="${b.dark}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if(breed==="patches") marks = `<path d="M22 44 Q22 26 40 27 Q42 40 30 48 Z" fill="${b.dark}"/><path d="M78 46 Q80 30 64 28 Q58 36 66 46 Z" fill="${b.dark2}"/>`;
  const earL = breed==="patches" ? b.dark : b.fur, earR = breed==="patches" ? b.dark2 : b.fur;
  const chest = breed==="midnight" ? `<ellipse cx="50" cy="96" rx="12" ry="11" fill="${b.muzzle}"/>` : "";
  return `<svg viewBox="0 -6 100 118" class="catsvg" aria-hidden="true">
    <ellipse cx="50" cy="100" rx="27" ry="17" fill="${b.fur}"/>${chest}
    <path d="M76 104 Q96 96 90 76" stroke="${b.fur}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M20 42 L25 10 L46 28 Z" fill="${earL}"/><path d="M80 42 L75 10 L54 28 Z" fill="${earR}"/>
    <path d="M26 36 L27.5 18 L39 28 Z" fill="${b.inner}"/><path d="M74 36 L72.5 18 L61 28 Z" fill="${b.inner}"/>
    <ellipse cx="50" cy="52" rx="31" ry="27" fill="${b.fur}"/>${marks}
    <ellipse cx="50" cy="63" rx="13" ry="9" fill="${b.muzzle}"/>
    ${eyeSvg}<path d="M47 58 h6 l-3 3.5 z" fill="#ff8fa8"/>${mouth}
    <path d="M16 58 h15 M16 64 l15 -3 M84 58 h-15 M84 64 l-15 -3" stroke="${breed==='midnight'?'#bdb6c4':'#8a6a50'}" stroke-width="1.3" stroke-linecap="round"/>
    <circle cx="29" cy="63" r="4" fill="#ffb3c4" opacity=".55"/><circle cx="71" cy="63" r="4" fill="#ffb3c4" opacity=".55"/>
    ${neck(eq.neck)}${eyes(eq.eyes)}${hat(eq.hat)}
  </svg>`;
}
function itemPreview(item){
  if(item.slot==="bg"){ const g=BG[item.id]; return `<div class="bgprev" style="background:${g.css}">${g.deco.split(" ")[0]||""}</div>`; }
  const vb = item.slot==="hat" ? "15 -6 70 46" : item.slot==="eyes" ? "22 34 56 32" : "24 66 52 38";
  const inner = item.slot==="hat" ? hat(item.id) : item.slot==="eyes" ? eyes(item.id) : neck(item.id);
  return `<svg viewBox="${vb}" class="itemsvg">${inner}</svg>`;
}

/* ---------- personality (original lines; a royal diva who is secretly her biggest fan) ---------- */
const LINES = {
  adopt: ["Finally. Someone worthy of me. I'm {c}, and we are going to be LEGENDARY.",
          "Oh good, you picked me. Obviously. I'm {c}. Let's go be iconic."],
  home: ["Oh, you're back. I was NOT waiting by the door. Anyway, let's study.",
         "Hello, {a}. I've decided we're studying today. Also I want a hat.",
         "Every star you earn makes me 2% more fabulous. Do the math.",
         "I've been practicing my acceptance speech for when you ace these tests.",
         "Study first, shop second. I'm fabulous AND responsible.",
         "Did you know I'm the smartest cat in Cullman? Now prove you're the smartest human.",
         "My crown fund is looking a little sad, {a}. Just saying.",
         "Let's make your teacher cry happy tears today."],
  start: ["Alright, {a}, let's crush some questions. I'll supervise from this pillow.",
          "Test time! Focus. My shopping list depends on you.",
          "Deep breaths. You're smart, I'm gorgeous. We literally cannot lose.",
          "Ready? Let's make this test regret existing.",
          "I've stretched, I've groomed, I'm ready. Are YOU ready?"],
  right: ["Great answer, {a}! That should buy me a new hat.",
          "Correct! Obviously. I taught you that.",
          "Brains AND a stunning sidekick. You're welcome.",
          "Nailed it. I'd clap but my nails are drying.",
          "Correct! Keep this up and I'm demanding a tiara.",
          "I knew it. I always know. It's exhausting being this smart.",
          "Putting that one on my highlight reel.",
          "Right again! The crowd goes wild. The crowd is me.",
          "Flawless. Like my fur.",
          "Ooh, correct. Somebody's earning me a shopping spree.",
          "That's my human! Tell everyone I raised you.",
          "Correct. I'm mentioning this in my memoir."],
  wrong: ["Ugh. That question was clearly rigged. We'll destroy it next time.",
          "Wrong? No. That question just doesn't deserve us yet.",
          "Let's pretend that didn't happen. I already have.",
          "It's fine. Even I miss sometimes. Once. Years ago.",
          "Read the fun fact, {a}. Then we never speak of this again.",
          "That answer was brave. Wrong, but brave.",
          "Shake it off, queen. The next question is going DOWN.",
          "I blame the question. And possibly Mondays."],
  streak: ["{n} in a row! I'm getting dizzy from all this winning.",
           "STREAK! Somebody fan me, I'm overheating from your brilliance.",
           "{n} straight! Stars are falling from the sky directly into my shopping bag.",
           "You're on FIRE! Not literally. Please don't. I'm very fluffy."],
  perfect: ["PERFECT SCORE! Alert the media. Alert the other cats. Alert EVERYONE.",
            "100%?! I'm going to need a bigger crown."],
  pass: ["WE PASSED! I'd like my reward in crowns, please.",
         "That's how royalty does it, {a}.",
         "I'm so proud I might even let you pet me. Briefly."],
  boss: ["BOSS DEFEATED! Bow down, everyone. Not you, {a}. You stand next to me."],
  fail: ["Not quite 90 yet. Lucky for you, I believe in comebacks. Mostly mine.",
         "Rematch! This time we show NO mercy.",
         "Practice round. Nobody saw. Okay, I saw. I'm choosing to ignore it."],
  retry: ["Second chances are for winners. Let's fix these.",
          "Round two. The questions remember us now. Good. Let them be scared."],
  buy: ["Oh, it's PERFECT. I look like a celebrity. I AM a celebrity.",
        "Finally, an outfit that matches my personality: iconic.",
        "You have excellent taste. You get it from me.",
        "I'm wearing this to bed. And to breakfast. Forever."],
  broke: ["We can't afford that yet. Go answer some questions. Chop chop!",
          "Our wallet is crying, {a}. Go study and make it smile."]
};
let grade = 6;
function setGrade(g){ grade = g; }
const LINES1 = {
  adopt: ["Hi! I'm {c}. I am the fanciest kitty ever. Let's be best friends!"],
  home: ["Hi {a}! Let's learn! Then buy me a bow.","I'm the smartest kitty in town. You're the smartest kid!","Every star makes me sparkle more! Let's get stars!","I was NOT waiting for you. Okay, I was. Let's play!","Reading makes me purr. Math makes me purr louder!"],
  start: ["Let's go, {a}! You've got this!","Test time! I'll sit right here and look fabulous.","Ready? Let's be super smart!"],
  right: ["Great job, {a}! That should buy me a bow!","You got it! I knew you would!","Yes! You are so smart. Like me!","Purr-fect! Do it again!","Wow! I'm doing a happy dance!","Correct! I want a crown now, please."],
  wrong: ["Oopsie! That one was tricky. Next one!","That's okay! Even kitties make mistakes. Sometimes.","Shake it off! You'll get the next one!","Let's read the fun fact together. Then we zoom!"],
  streak: ["{n} in a row! You're a superstar!","WOW! {n} right! My whiskers are wiggling!","{n} in a row! You're on fire! But please don't burn my fur!"],
  perfect: ["ALL OF THEM RIGHT?! I need a party hat!","100%! You're the best! I'm the second best."],
  pass: ["You passed! Hooray! Now, about my new hat...","Yay! Let's tell Dad! And buy me something!"],
  boss: ["You beat the BOSS! Bow down, everybody!"],
  fail: ["Almost! Let's try again. I believe in you!","So close! One more try!"],
  retry: ["Let's fix the tricky ones! Ready?"],
  buy: ["I LOVE it! I look so pretty!","Ooh, so fancy! Thank you!","I'm never taking this off!"],
  broke: ["We need more stars for that! Let's go learn!"]
};
function line(kind, vars){
  const arr = (grade<=2 && LINES1[kind]) || LINES[kind] || [""]; let t = arr[Math.floor(Math.random()*arr.length)];
  Object.entries(vars||{}).forEach(([k,v])=>{ t = t.split("{"+k+"}").join(v); });
  return t;
}

/* ---------- Dad's daily report: a dramatic, sarcastic "system announcer" (original text) ---------- */
const ACH = {
  first: ["First Paw-step", "Your daughter has completed her very first test. She has now done more voluntary studying than most of the adults reading this.", "A sense of accomplishment. Non-refundable."],
  perfect: null, // handled per subject below
  streak5: ["Hot Streak", "Five correct answers in a row. Statistically unlikely. Emotionally devastating for the questions.", "Bragging rights. Use them at dinner."],
  streak10: ["Unstoppable Pup", "TEN in a row. The questions have filed a formal complaint.", "The complaint has been denied."],
  retry: ["Never Give Up", "She went back and fixed every single question she missed. Spite is a powerful motivator.", "Growth. Gross, but important."],
  tests10: ["Study Buddy", "Ten tests completed. At this point the app is studying HER.", "Nothing. Ten tests is just Tuesday for a champion."],
  days3: ["3-Day Streak", "Three days in a row of studying. Willingly. We have checked for signs of mind control. None found.", "Continued suspicion."],
  pts1000: ["1,000 Club", "She has earned 1,000 stars. These stars have no cash value, which is lucky for you.", "Your wallet survives another day."],
  boss_science: ["Top Dog: Science", "She defeated the Science Boss Level. She now understands the life cycle of a star better than the stars do.", "The universe remains indifferent. Classic universe."],
  boss_social: ["Top Dog: Social Studies", "She conquered the 13 Colonies Boss Level. That's 13 colonies. You can probably name 9.", "Taxation without representation."],
  boss_ela: ["Top Dog: ELA", "Grammar Boss defeated. She will now correct your text messages.", "You're welcome. Your welcome. One of those."],
  boss_reading: ["Top Dog: Reading", "Reading Boss defeated. Her figurative language is now 'off the charts,' which is, ironically, figurative language.", "A metaphorical trophy."],
  boss_reading1: ["Top Dog: Reading", "Your first grader defeated the Reading Boss Level. She read words with two meanings and figured out stories from clues. Detective-level stuff.", "A library card. Metaphorically. Okay, maybe literally."],
  boss_math1: ["Top Dog: Math", "Math Boss defeated, including borrowing and carrying. She is six or seven years old. Let that sink in.", "She now knows exactly how much allowance she should be getting."],
  boss_spelling1: ["Top Dog: Spelling", "Spelling Boss defeated. Bossy R, tricky words, the whole gang. The dictionary is nervous.", "The right to correct your grocery list."],
  champ: ["Bearcat Champion", "EVERY BOSS LEVEL DEFEATED. This has never been done before. By her. Today.", "Ice cream. This one is actually on you, Dad."],
  adopt: ["Cat Parent", "Your daughter has adopted a sidekick kitten. The kitten has already demanded a crown.", "Responsibility. Litter box not included (it's digital)."],
  vanquish: ["Villain Vanquisher", "Your daughter defeated her first boss villain using a magic kitten and her brain. This is a normal sentence now.", "Glory. And a treasure chest."],
  legend: ["Legendary!", "She claimed her first piece of Legendary Loot. The kitten has not stopped talking about it.", "The loot itself. Obviously."],
  fashion: ["Fashionista", "She has made her first purchase in the cat boutique. Retail therapy has been unlocked.", "Your real credit card is safe. For now."]
};
const PERFECT = {
  reading: "Your daughter knows how to read. She just scored 100% on her Reading test. Reward: There is no reward. She is in the 6th grade. She should know how to read.",
  science: "Your daughter scored 100% on the Life Cycle of a Star. She now knows what a red supergiant is. You do not. Reward: None. The stars do not care about your feelings.",
  social: "Your daughter scored 100% on the 13 Colonies. King James I would be proud. Or furious. Hard to say with kings. Reward: A charter to do absolutely nothing.",
  reading1: "Your first grader got every Reading question right. She is now officially overqualified for picture books. Reward: Bedtime stories, except now SHE reads them to YOU.",
  math1: "Your daughter can add. And subtract. She just got 100% on Math. Reward: She will now count exactly how many cookies you owe her.",
  spelling1: "Your daughter spelled every single word right. She can spell 'because.' Many adults on the internet cannot. Reward: None. B-E-C-A-U-S-E.",
  ela: "Your daughter scored 100% on Grammar. She can identify a run-on sentence from across the room and she will tell you about it. Reward: Proper punctuation, which is its own reward, apparently."
};
function tierLine(p){
  if(p===100) return "Flawless. Suspiciously flawless. We checked. It's legit.";
  if(p>=90) return "Level cleared! Next level unlocked. Try to look impressed.";
  if(p>=70) return "So close. Not close enough. She'll be back, and she's angry.";
  return "Rough round. The questions won this time. They have been warned.";
}

return {BREEDS, SLOTS, ITEMS, BG, svg, itemPreview, line, setGrade, ACH, PERFECT, tierLine};
})();

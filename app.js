/* Aubrey's Study Buddy — app logic */
(function(){
"use strict";

const VERSION = "4.1.0";
let NAME = "Aubrey", GRADE = 6;
const PIN = "8008";
const PASS = 90;              // % needed to unlock the next level
const PER_TEST = 15;
let SUBJECTS = ["science","social","ela","reading"];
const KIDS = [
  {id:"aubrey", name:"Aubrey", grade:6, theme:"blue", school:"Cullman City<br>Middle School", subjects:["science","social","ela","reading"]},
  {id:"river", name:"River", grade:1, theme:"pink", school:"Cullman City<br>Schools", subjects:["reading1","math1","spelling1"]}
];
const LEVELS = [
  {name:"Warm-up", icon:"🐾", desc:"Get your paws wet"},
  {name:"Easy", icon:"🐱", desc:"Kitten level"},
  {name:"Medium", icon:"🐶", desc:"Puppy power"},
  {name:"Boss Level", icon:"👑", desc:"Top dog challenge"}
];
const KEY = "aubreyStudyBuddy_v1";      // v1/v2 single-player save (migrated)
const KEY3 = "studyBuddy_v3";

/* ---------- storage ---------- */
function blank(){ return {points:0, wallet:0, history:[], best:{}, badges:{}, bestStreak:0, days:[], cat:null, purchases:[], spells:[], loot:{}, lootLog:[]}; }
let S, STORE;
function fixUp(p){ p = Object.assign(blank(), p||{}); if (p.wallet == null || (p.wallet === 0 && p.points > 0 && !(p.purchases||[]).length)) p.wallet = p.points; return p; }
try { STORE = JSON.parse(localStorage.getItem(KEY3) || "null"); } catch(e){ STORE = null; }
if (!STORE){
  STORE = {profiles:{}, current:null};
  try { const old = JSON.parse(localStorage.getItem(KEY) || "null"); if (old) STORE.profiles.aubrey = old; } catch(e){}   // bring Aubrey's v1/v2 progress over
}
KIDS.forEach(k=>{ STORE.profiles[k.id] = fixUp(STORE.profiles[k.id]); });
function kid(id){ return KIDS.find(k=>k.id===(id||STORE.current)); }
function useProfile(id){
  const k = kid(id); if(!k) return;
  STORE.current = id; S = STORE.profiles[id]; NAME = k.name; GRADE = k.grade; SUBJECTS = k.subjects;
  if (window.CAT && CAT.setGrade) CAT.setGrade(GRADE);
  document.body.className = "theme-"+k.theme+" grade-"+k.grade;
}
function save(){ try { if (STORE.current) STORE.profiles[STORE.current] = S; localStorage.setItem(KEY3, JSON.stringify(STORE)); } catch(e){} }
if (STORE.current && kid()) useProfile(STORE.current); else { STORE.current = null; S = STORE.profiles.aubrey; }
function best(s,l){ return (S.best[s] && S.best[s][l] != null) ? S.best[s][l] : null; }
function unlocked(s,l){ return l === 0 || (best(s,l-1) || 0) >= PASS; }

/* ---------- helpers ---------- */
const $app = document.getElementById("app");
const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const today = () => { const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const fmtDate = iso => new Date(iso).toLocaleDateString(undefined,{month:"short",day:"numeric"});
const fmtTime = iso => new Date(iso).toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"});
const fmtDur = s => s < 60 ? s+"s" : Math.floor(s/60)+"m "+String(s%60).padStart(2,"0")+"s";
function norm(t){
  return String(t).toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9.\s'-]/g," ").replace(/-/g," ")
    .replace(/\s+/g," ").trim().replace(/^(the|a|an) /,"").replace(/\.$/,"");
}
function lev(a,b){
  const m=a.length,n=b.length; if(!m) return n; if(!n) return m;
  let p=Array.from({length:n+1},(_,i)=>i);
  for(let i=1;i<=m;i++){ const c=[i]; for(let j=1;j<=n;j++){ c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); } p=c; }
  return p[n];
}
function checkFill(input, answers, exactOnly){
  const v = norm(input); if(!v) return {ok:false};
  for (const a of answers){ if (norm(a) === v) return {ok:true, exact:true}; }
  if (exactOnly) return {ok:false};
  if (/^[\d.]+$/.test(v)) return {ok:false};          // numbers must be exact
  for (const a of answers){
    const n = norm(a); const tol = n.length >= 9 ? 2 : n.length >= 5 ? 1 : 0;
    if (tol && lev(v,n) <= tol) return {ok:true, exact:false};
  }
  return {ok:false};
}
function speak(text){
  try{ const ss=window.speechSynthesis; if(!ss) return; ss.cancel();
    const u=new SpeechSynthesisUtterance(String(text).replace(/[🔊🍕🍪⭐🍎🐟🎈🐚🖍️🐱☐]/gu," ").replace(/___/g,"blank").replace(/−/g," minus ").replace(/\+/g," plus ").replace(/=/g," equals "));
    u.rate = GRADE<=2 ? 0.85 : 1; u.pitch = 1.1; ss.speak(u); }catch(e){}
}
function toast(msg){ const t=document.createElement("div"); t.className="toast"; t.textContent=msg; document.body.appendChild(t); setTimeout(()=>t.remove(),2400); }
function modal(title, text, buttons){
  const m=document.createElement("div"); m.className="modal";
  m.innerHTML=`<div class="box"><h3>${esc(title)}</h3><p>${esc(text)}</p><div class="row-btns"></div></div>`;
  const row=m.querySelector(".row-btns");
  buttons.forEach(b=>{ const el=document.createElement("button"); el.className="btn "+(b.cls||""); el.textContent=b.label; el.onclick=()=>{ m.remove(); b.fn&&b.fn(); }; row.appendChild(el); });
  if (buttons.length===1) row.style.gridTemplateColumns="1fr";
  document.body.appendChild(m);
}
function confetti(n){
  const em=["🐾","⭐","💙","🐱","🐶","✨","🏆"];
  for(let i=0;i<(n||36);i++){ const c=document.createElement("div"); c.className="confetti"; c.textContent=em[i%em.length];
    c.style.left=Math.random()*100+"vw"; c.style.animationDuration=(1.8+Math.random()*1.8)+"s"; c.style.animationDelay=(Math.random()*.6)+"s";
    document.body.appendChild(c); setTimeout(()=>c.remove(),4500); }
}
function floatPts(n){ const p=document.createElement("div"); p.className="plus"; p.textContent="+"+n; document.body.appendChild(p); setTimeout(()=>p.remove(),1000); }

/* ---------- original mascot art ---------- */
function kitten(mood){
  const mouth = mood==="sad" ? '<path d="M44 66 q6 -5 12 0" stroke="#5a3d2b" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
                             : '<path d="M44 62 q3 5 6 0 q3 5 6 0" stroke="#5a3d2b" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  const eyes = mood==="happy" ? '<path d="M33 48 q5 -6 10 0 M57 48 q5 -6 10 0" stroke="#2a2a3a" stroke-width="3" fill="none" stroke-linecap="round"/>'
                              : '<circle cx="38" cy="48" r="5" fill="#2a2a3a"/><circle cx="62" cy="48" r="5" fill="#2a2a3a"/><circle cx="39.5" cy="46.5" r="1.6" fill="#fff"/><circle cx="63.5" cy="46.5" r="1.6" fill="#fff"/>';
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M20 40 L24 10 L44 28 Z" fill="#f4b46a"/><path d="M80 40 L76 10 L56 28 Z" fill="#f4b46a"/><path d="M26 34 L27 18 L38 28 Z" fill="#ffd9e2"/><path d="M74 34 L73 18 L62 28 Z" fill="#ffd9e2"/><ellipse cx="50" cy="55" rx="34" ry="30" fill="#f4b46a"/><path d="M40 30 l3 10 M50 28 v11 M60 30 l-3 10" stroke="#d98a3a" stroke-width="3" stroke-linecap="round"/>${eyes}<path d="M47 56 h6 l-3 3.5 z" fill="#ff8fa8"/>${mouth}<path d="M18 56 h16 M18 62 l16 -3 M82 56 h-16 M82 62 l-16 -3" stroke="#8a6a50" stroke-width="1.5" stroke-linecap="round"/><circle cx="30" cy="62" r="4" fill="#ffb3c4" opacity=".6"/><circle cx="70" cy="62" r="4" fill="#ffb3c4" opacity=".6"/></svg>`;
}
function puppy(mood){
  const mouth = mood==="sad" ? '<path d="M44 72 q6 -5 12 0" stroke="#3b2a20" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
                             : '<path d="M43 66 q7 8 14 0" stroke="#3b2a20" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M47 69 q3 9 6 0" fill="#ff7f96"/>';
  const eyes = mood==="happy" ? '<path d="M32 50 q5 -6 10 0 M58 50 q5 -6 10 0" stroke="#2a2a3a" stroke-width="3" fill="none" stroke-linecap="round"/>'
                              : '<circle cx="37" cy="50" r="5" fill="#2a2a3a"/><circle cx="63" cy="50" r="5" fill="#2a2a3a"/><circle cx="38.5" cy="48.5" r="1.6" fill="#fff"/><circle cx="64.5" cy="48.5" r="1.6" fill="#fff"/>';
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="54" rx="31" ry="30" fill="#f6e7d2"/><ellipse cx="62" cy="44" rx="11" ry="10" fill="#c9965f" opacity=".8"/><path d="M22 30 q-14 6 -8 34 q4 8 12 0 q4 -18 6 -28 z" fill="#8b5a33"/><path d="M78 30 q14 6 8 34 q-4 8 -12 0 q-4 -18 -6 -28 z" fill="#8b5a33"/>${eyes}<ellipse cx="50" cy="61" rx="6" ry="4.5" fill="#2a2a3a"/>${mouth}<circle cx="29" cy="62" r="4" fill="#ffb3c4" opacity=".6"/><circle cx="71" cy="62" r="4" fill="#ffb3c4" opacity=".6"/></svg>`;
}

/* ---------- badges ---------- */
const BASE_BADGES = [
  {id:"first", e:"🐾", n:"First Paw-step", d:"Finish your first test"},
  {id:"perfect", e:"😻", n:"Purr-fect Score", d:"Get 100% on any test"},
  {id:"streak5", e:"🔥", n:"Hot Streak", d:"5 right in a row"},
  {id:"streak10", e:"🚀", n:"Unstoppable Pup", d:"10 right in a row"},
  {id:"retry", e:"💪", n:"Never Give Up", d:"Fix every miss in a retry round"},
  {id:"tests10", e:"📚", n:"Study Buddy", d:"Finish 10 tests"},
  {id:"days3", e:"📅", n:"3-Day Streak", d:"Study 3 days in a row"},
  {id:"pts1000", e:"💰", n:"1,000 Club", d:"Earn 1,000 points"},
  {id:"champ", e:"🏆", n:"Bearcat Champion", d:"Beat every boss level"},
  {id:"adopt", e:"🐱", n:"Cat Parent", d:"Adopt your sidekick kitten"},
  {id:"fashion", e:"👒", n:"Fashionista", d:"Buy your cat something fancy"},
  {id:"vanquish", e:"⚔️", n:"Villain Vanquisher", d:"Defeat your first boss villain"},
  {id:"legend", e:"🎁", n:"Legendary!", d:"Claim your first Legendary Loot"}
];
function badgesList(){ return BASE_BADGES.slice(0,8).concat(SUBJECTS.map(s=>({id:"boss_"+s, e:BANK[s].icon, n:"Top Dog: "+BANK[s].name, d:"Beat the "+BANK[s].name+" boss"})), BASE_BADGES.slice(8)); }
function award(id, list){ if(!S.badges[id]){ S.badges[id]=new Date().toISOString(); list.push(id); } }
function dayStreak(){
  const set=new Set(S.days); let n=0; const d=new Date();
  if(!set.has(today())) d.setDate(d.getDate()-1);
  while(true){ const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); if(set.has(k)){n++; d.setDate(d.getDate()-1);} else break; }
  return n;
}

/* ---------- routing (hash based so the phone's back gesture works too) ---------- */
let quiz = null;    // active quiz state
function go(hash){ location.hash = hash; }
function parentHash(){
  const p = (location.hash || "#/").slice(2).split("/");
  if (p[0]==="quiz") return "#/subject/"+p[1];
  return "#/";                       // subject, badges, parent, report, cat, shop, adopt -> home
}
function back(){
  const target = parentHash();
  if (quiz && quiz.active && !quiz.done){
    modal("Leave this test?", "Your progress on this test won't be saved.", [
      {label:"Keep going", cls:"primary"},
      {label:"Leave", fn:()=>{ quiz.active=false; quiz=null; go(target); }}
    ]);
    return;
  }
  if (quiz && quiz.done) quiz = null;
  if (location.hash === target) route(); else go(target);
}
window.addEventListener("hashchange", route);
function route(){
  const parts = (location.hash || "#/").slice(2).split("/");
  if (!STORE.current || parts[0]==="login"){ document.querySelectorAll('.confetti,.modal,.plus,.catpop,.vilpop,.proj,.dmg').forEach(e=>e.remove()); return loginScreen(); }
  if (quiz && quiz.active && !quiz.done && parts[0] !== "quiz"){ quiz.active=false; }
  window.scrollTo(0,0);
  document.querySelectorAll('.confetti,.modal,.plus,.catpop,.vilpop,.proj,.dmg').forEach(e=>e.remove());
  switch(parts[0]){
    case "subject": return subjectScreen(parts[1]);
    case "quiz":    return quizScreen(parts[1], +parts[2], parts[3]==="retry");
    case "badges":  return badgesScreen();
    case "cat":     return S.cat ? catScreen() : adoptScreen();
    case "adopt":   return S.cat ? catScreen() : adoptScreen();
    case "parent":  return pinScreen();
    case "report":  return parentUnlocked ? parentScreen() : go("#/parent");
    default:        return homeScreen();
  }
}
function bar(title, showBack){
  return `<div class="bar">${showBack?'<button class="back" data-back>‹ Back</button>':''}<h1>${esc(title)}</h1><span class="pts">⭐ ${S.wallet}</span></div>`;
}
function wireBack(){ $app.querySelectorAll("[data-back]").forEach(b=>b.onclick=back); }

/* ---------- HOME ---------- */
function homeScreen(){
  const tests=S.history.length, streak=dayStreak();
  const hr=new Date().getHours(); const greet = hr<12?"Good morning":hr<17?"Good afternoon":"Good evening";
  $app.innerHTML = `
    <div class="hero">
      <div class="school"><img src="img/ccs-cougar.png" alt="Cullman City Bearcats logo"><span>${kid().school}</span></div>
      <button class="switch" id="bSwitch">👋 Switch</button>
      <h2>Hi, ${NAME}! 👋</h2>
      <p>${greet}! Ready to study?</p>
      <div class="pets">${S.cat ? CAT.svg(S.cat.breed,S.cat.eq,"happy") : kitten()+puppy()}</div>
    </div>
    <div class="stats">
      <div class="stat"><b>${S.wallet}</b><small>stars to spend</small></div>
      <div class="stat"><b>${tests}</b><small>tests done</small></div>
      <div class="stat"><b>${streak}🔥</b><small>day streak</small></div>
    </div>
    ${S.cat ? `<button class="sidekick" id="bCat"><span class="sk-art">${CAT.svg(S.cat.breed,S.cat.eq,"sassy")}</span><span class="sk-txt"><b>${esc(S.cat.name)}</b><span class="bubble-mini">“${esc(CAT.line("home",{a:NAME,c:S.cat.name}))}”</span><small>👗 Room &amp; boutique · ⭐ ${S.wallet} to spend</small></span></button>`
      : `<button class="sidekick adopt" id="bCat"><span class="sk-art">${kitten()}</span><span class="sk-txt"><b>Adopt a sidekick kitten!</b><small>Pick your kitten, name her, and spend your stars on hats, glasses &amp; more.</small></span></button>`}
    <div class="section-title">Pick a subject</div>
    <div class="subjects">${SUBJECTS.map(s=>{ const b=BANK[s];
      const paws=LEVELS.map((_,l)=>`<i class="${(best(s,l)||0)>=PASS?'on':''}">${(best(s,l)||0)>=PASS?'✓':l+1}</i>`).join("");
      return `<button class="subj" data-s="${s}"><span class="ic">${b.icon}</span><b>${esc(b.name)}</b><small>${esc(b.title)}</small><div class="paws">${paws}</div></button>`; }).join("")}
    </div>
    <div class="row-btns">
      <button class="btn" id="bBadges">🏅 My Badges</button>
      <button class="btn" id="bShare">📊 Quick Report</button>
    </div>
    <button class="btn gold block" id="bDone">🌙 Done for today: Send results to Dad</button>
    <button class="btn ghost block" id="bParent">🔒 Parent Screen</button>
    <div class="foot">Pass each level with ${PASS}% to unlock the next one. Go Bearcats! 🐾<br>Version ${VERSION}</div>`;
  $app.querySelectorAll(".subj").forEach(b=>b.onclick=()=>go("#/subject/"+b.dataset.s));
  document.getElementById("bBadges").onclick=()=>go("#/badges");
  document.getElementById("bParent").onclick=()=>go("#/parent");
  document.getElementById("bShare").onclick=shareReport;
  document.getElementById("bDone").onclick=sendDaily;
  document.getElementById("bSwitch").onclick=()=>{ quiz=null; parentUnlocked=false; save(); STORE.current=null; save(); go("#/login"); };
  document.getElementById("bCat").onclick=()=>go("#/cat");
}

/* ---------- SUBJECT (levels) ---------- */
function subjectScreen(s){
  const b=BANK[s]; if(!b) return go("#/");
  $app.innerHTML = bar(b.icon+" "+b.name, true) + `
    <p style="font-weight:800;color:var(--muted);margin:4px 4px 0">${esc(b.title)}</p>
    ${LEVELS.map((L,l)=>{ const u=unlocked(s,l), bs=best(s,l), passed=(bs||0)>=PASS;
      return `<button class="level ${u?'':'locked'} ${passed?'passed':''}" data-l="${l}" ${u?'':'aria-disabled="true"'}>
        <span class="badge">${l===3&&BATTLE.VILLAINS[s]?BATTLE.villainSVG(BATTLE.VILLAINS[s].art,"tile-vil"+(u?"":" gray")):u?L.icon:'🔒'}</span>
        <span class="info"><b>Test ${l+1}: ${L.name}</b><small>${l===3&&BATTLE.VILLAINS[s]?`⚔️ vs ${esc(BATTLE.VILLAINS[s].name)}`+(u?` · 🎁 ${(S.loot[s]||[]).length}/3 loot`:` · pass Test 3 to unlock`):u?L.desc+" · "+PER_TEST+" questions":"Pass Test "+l+" with "+PASS+"% to unlock"}</small></span>
        <span class="best">${bs==null?(u?'New!':''):(passed?'🏆 ':'')+bs+'%'}</span></button>`; }).join("")}
    <div class="tip">💡 Missed a question? The right answer and a fun fact pop up right away. At the end you get a retry round!</div>`;
  wireBack();
  $app.querySelectorAll(".level").forEach(el=>el.onclick=()=>{
    const l=+el.dataset.l;
    if(!unlocked(s,l)){ el.classList.add("shake"); setTimeout(()=>el.classList.remove("shake"),300); toast("🔒 Score "+PASS+"% on Test "+l+" first!"); return; }
    go("#/quiz/"+s+"/"+l);
  });
}

/* ---------- QUIZ ---------- */
function startQuiz(s,l){
  const lv = BANK[s].levels[l];
  const pool = typeof lv === "function" ? lv() : lv;
  const qs = shuffle(pool).slice(0, Math.min(PER_TEST, pool.length)).map(q=>prep(q));
  const battle = (l===3 && BATTLE.VILLAINS[s]) ? {boss:s, hp:BATTLE.HP, hearts:BATTLE.HEARTS, shield:false, charge:0, ready:false, state:"fight"} : null;
  return {s, l, qs, i:0, score:0, streak:0, maxStreak:0, pts:0, missed:[], start:Date.now(), active:true, done:false, retry:false, battle};
}
function prep(q){
  const src = q._src || q;
  q = Object.assign({}, q, {_src:src});
  if (q.t==="spell"){ q.t="fill"; q.spell=true; q.q="🔊 Listen, then spell the word."; q.a=[q.w]; q.exact=true; q.say=`Spell ${q.w}. ${q.s} ${q.w}.`; }
  if (q.t==="mc"){ q.correct=q.c[0]; q.opts=shuffle(q.c); }
  if (q.t==="match"){ q.defs=shuffle(q.p.map(p=>p[1])); }
  return q;
}
function quizScreen(s,l,isRetry){
  if(!BANK[s] || !BANK[s].levels[l]) return go("#/");
  if (isRetry){
    if(!quiz || !quiz.missed.length) return go("#/subject/"+s);
    if(!quiz.retry){ quiz = {s,l,qs:quiz.missed.map(m=>prep(m.q)), i:0, score:0, streak:0, maxStreak:0, pts:0, missed:[], start:Date.now(), active:true, done:false, retry:true, parent:quiz}; }
  } else if (quiz && quiz.done && quiz.s===s && (quiz.l===l || quiz.retry)){
    quiz=null; history.replaceState(null,"","#/subject/"+s); return subjectScreen(s);
  } else if (!quiz || quiz.s!==s || quiz.l!==l || quiz.done || quiz.retry || !quiz.active){
    if(!unlocked(s,l)) return go("#/subject/"+s);
    quiz = startQuiz(s,l);
  }
  renderQ();
  if (quiz.battle && !quiz.retry && quiz.i===0 && !quiz.greeted){ quiz.greeted=true; setTimeout(()=>villainSays(BATTLE.VILLAINS[quiz.s].intro), 300); }
  else if (S.cat && quiz.i===0 && !quiz.greeted){ quiz.greeted=true; setTimeout(()=>catSays(CAT.line(quiz.retry?"retry":"start",{a:NAME,c:S.cat.name}),"sassy"),300); }
}
function renderQ(){
  const Q=quiz, q=Q.qs[Q.i], n=Q.qs.length;
  const title = Q.retry ? "🔁 Retry Round" : BANK[Q.s].icon+" "+LEVELS[Q.l].name;
  const label = q.spell ? "Spelling" : {mc:"Multiple choice", tf:"True or false", fill:"Type the answer", match:"Matching"}[q.t];
  const canSpeak = "speechSynthesis" in window && (GRADE<=2 || q.spell);
  let body="";
  if(q.t==="mc") body = q.opts.map((o,k)=>`<button class="choice" data-k="${k}">${esc(o)}</button>`).join("");
  if(q.t==="tf") body = `<div class="tf"><button class="choice" data-v="true">👍 True</button><button class="choice" data-v="false">👎 False</button></div>`;
  if(q.t==="fill") body = (q.spell?`<button class="btn gold block hear" id="hear">🔊 Hear the word</button>`:"") + `<input class="fill" id="fillIn" ${q.exact&&/^\d+$/.test(q.a[0])?'inputmode="numeric" pattern="[0-9]*"':''} autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer…" enterkeyhint="done"><button class="btn primary block" id="submit">Check answer</button>`;
  if(q.t==="match") body = q.p.map((p,k)=>`<div class="mrow" data-k="${k}"><b>${esc(p[0])}</b><select data-k="${k}"><option value="">Choose…</option>${q.defs.map(d=>`<option>${esc(d)}</option>`).join("")}</select></div>`).join("") + `<button class="btn primary block" id="submit" disabled>Check answers</button>`;
  $app.innerHTML = bar(title, true) + `
    ${Q.battle && !Q.retry ? arenaHTML() : ""}
    <div class="qmeta"><span>Question ${Q.i+1} of ${n}</span><span class="streak">${Q.streak>=2?"🔥 "+Q.streak+" in a row":""}</span></div>
    <div class="progress"><div style="width:${(Q.i/n)*100}%"></div></div>
    <div class="qcard"><span class="qtype">${label}</span>${canSpeak&&!q.spell?'<button class="speak" id="speak" aria-label="Read out loud">🔊</button>':''}<div class="qtext">${esc(q.q)}</div><div id="ans">${body}</div><div id="fb"></div></div>`;
  wireBack();
  const A=document.getElementById("ans"); window.__cur = q;
  const sayIt = ()=> speak(q.spell ? q.say : q.q + (q.t==="mc" ? ". Is it: " + q.opts.join("? ") + "?" : q.t==="tf" ? ". True or false?" : ""));
  const sp=document.getElementById("speak"), hr=document.getElementById("hear");
  if(sp) sp.onclick=sayIt; if(hr) hr.onclick=sayIt;
  if(canSpeak) setTimeout(sayIt, 350);
  if(q.t==="mc") A.querySelectorAll(".choice").forEach(b=>b.onclick=()=>{
    const pick=q.opts[+b.dataset.k], ok=pick===q.correct;
    A.querySelectorAll(".choice").forEach(x=>{ x.disabled=true; if(q.opts[+x.dataset.k]===q.correct) x.classList.add("right"); });
    if(!ok) b.classList.add("wrong");
    answer(ok, q.correct);
  });
  if(q.t==="tf") A.querySelectorAll(".choice").forEach(b=>b.onclick=()=>{
    const ok=(b.dataset.v==="true")===q.a;
    A.querySelectorAll(".choice").forEach(x=>{ x.disabled=true; if((x.dataset.v==="true")===q.a) x.classList.add("right"); });
    if(!ok) b.classList.add("wrong");
    answer(ok, q.a?"True":"False");
  });
  if(q.t==="fill"){
    const inp=document.getElementById("fillIn"), sub=document.getElementById("submit");
    const go2=()=>{ if(!inp.value.trim()){ inp.classList.add("shake"); setTimeout(()=>inp.classList.remove("shake"),300); return; }
      const r=checkFill(inp.value,q.a,q.exact); inp.disabled=true; sub.remove();
      inp.style.borderColor = r.ok?"var(--good)":"var(--bad)"; inp.style.background = r.ok?"var(--good-l)":"var(--bad-l)";
      answer(r.ok, q.a[0], r.ok && !r.exact ? "Close enough! Check your spelling: "+q.a[0] : null); };
    sub.onclick=go2; inp.onkeydown=e=>{ if(e.key==="Enter") go2(); };
    setTimeout(()=>inp.focus(),50);
  }
  if(q.t==="match"){
    const sels=[...A.querySelectorAll("select")], sub=document.getElementById("submit");
    sels.forEach(s=>s.onchange=()=>{ sub.disabled = sels.some(x=>!x.value); });
    sub.onclick=()=>{
      let allOk=true;
      sels.forEach(sel=>{ const k=+sel.dataset.k, row=sel.parentElement, ok=sel.value===q.p[k][1]; sel.disabled=true;
        row.classList.add(ok?"right":"wrong"); if(!ok){ allOk=false; row.insertAdjacentHTML("beforeend",`<div class="fix">✓ ${esc(q.p[k][1])}</div>`);} });
      sub.remove();
      answer(allOk, allOk?null:"See the green answers above");
    };
  }
}
function answer(ok, correctText, note){
  const Q=quiz, q=Q.qs[Q.i];
  let gained=0;
  if(ok){ Q.score++; Q.streak++; Q.maxStreak=Math.max(Q.maxStreak,Q.streak);
    gained = Q.retry ? 5 : 10 + (Q.streak>=3 ? 5 : 0); Q.pts+=gained; S.points+=gained; S.wallet+=gained; save(); floatPts(gained);
  } else { Q.streak=0; Q.missed.push({q:q._src || q}); if(navigator.vibrate) try{navigator.vibrate(80);}catch(e){} }
  const goodLines=["Purr-fect! 😺","Pawsome! 🐶","You nailed it! ⭐","Fur-tastic! 🐾","Way to go, "+NAME+"! 💙","Correct! You're on fire! 🔥"];
  const badLines=["Not quite — but now you know! 💙","Oops! Let's learn this one. 🐾","So close! Here's the answer. ⭐"];
  const head = ok ? goodLines[Math.floor(Math.random()*goodLines.length)] : badLines[Math.floor(Math.random()*badLines.length)];
  const pet = S.cat ? CAT.svg(S.cat.breed, S.cat.eq, ok?"happy":"sad") : (Q.i%2 ? kitten : puppy)(ok?"happy":"sad");
  // sidekick pops up every 3-4 questions, and on streak milestones
  Q.sinceCat = (Q.sinceCat||0) + 1;
  let battleNote = "";
  if (Q.battle && !Q.retry && Q.battle.state==="fight"){
    const B=Q.battle, V=BATTLE.VILLAINS[Q.s];
    if(ok){ B.charge++; if(B.charge>=BATTLE.CHARGE){ B.charge=0; B.ready=true; } }
    else if(B.shield){ B.shield=false; battleNote="❄️ The villain is frozen! Its attack missed!"; villainSays("Brrr! I c-c-can't move!"); }
    else { B.hearts--; setTimeout(()=>villainAttack(),250);
      if(B.hearts<=0){ B.state="escaped"; battleNote="💨 "+V.name+" escaped! Keep going — your test still counts."; setTimeout(()=>villainSays(V.escape),900); }
      else { battleNote="💥 "+V.name+" attacks! Your kitten lost a heart."; setTimeout(()=>villainSays(V.taunt[Math.floor(Math.random()*V.taunt.length)]),900); } }
    updateArena();
  } else if (S.cat){
    if (ok && [3,5,10,15].includes(Q.streak)) { catSays(CAT.line("streak",{n:Q.streak,a:NAME,c:S.cat.name}), "happy"); Q.sinceCat=0; }
    else if (Q.sinceCat >= (Q.catEvery||3)) { catSays(CAT.line(ok?"right":"wrong",{a:NAME,c:S.cat.name}), ok?"happy":"sassy"); Q.sinceCat=0; Q.catEvery = 3 + Math.floor(Math.random()*2); }
  }
  const last = Q.i===Q.qs.length-1;
  document.getElementById("fb").innerHTML = `
    <div class="fb ${ok?'good':'bad'}">
      <div class="head">${pet}<span>${esc(head)}${ok&&Q.streak>=3&&!Q.retry?'<br><small style="font-size:14px;color:#e2671b">🔥 Streak bonus +5!</small>':''}</span></div>
      ${note?`<div class="ans">${esc(note)}</div>`:""}
      ${battleNote?`<div class="ans battle-note">${esc(battleNote)}</div>`:""}
      ${!ok && correctText ? `<div class="ans">Correct answer:<br><span>✓ ${esc(correctText)}</span></div>`:""}
      <div class="dyk"><b>${ok?"⭐ Fun fact:":"💡 Did you know?"}</b> ${esc(q.i)}</div>
      ${Q.battle&&Q.battle.ready?`<button class="btn gold block cast" id="cast">✨ Spell charged! Cast a spell!</button>`:""}
      <button class="btn primary block" id="next" ${Q.battle&&Q.battle.ready?'style="display:none"':''}>${last?"See my results 🎉":"Next question ›"}</button>
    </div>`;
  const nx=document.getElementById("next"); nx.focus({preventScroll:true});
  document.getElementById("fb").scrollIntoView({behavior:"smooth",block:"nearest"});
  nx.onclick=()=>{ if(last) finish(); else { Q.i++; renderQ(); window.scrollTo(0,0); } };
  const cb=document.getElementById("cast"); if(cb) cb.onclick=()=>{ cb.disabled=true; cb.textContent="✨ Casting…"; openSpellbook(()=>{ cb.remove(); nx.style.display=""; nx.focus({preventScroll:true}); }); };
}
function finish(){
  const Q=quiz; Q.done=true; Q.active=false;
  const secs=Math.round((Date.now()-Q.start)/1000), n=Q.qs.length, pct=Math.round(Q.score/n*100);
  const newB=[];
  if(!S.days.includes(today())) S.days.push(today());
  if(Q.maxStreak>=5) award("streak5",newB);
  if(Q.maxStreak>=10) award("streak10",newB);
  S.bestStreak=Math.max(S.bestStreak||0,Q.maxStreak);
  if(Q.retry){
    const last=S.history[S.history.length-1];
    if(last && last.s===Q.s && last.l===Q.l){ last.retryFixed=Q.score; last.retryTotal=n; }
    if(Q.score===n) award("retry",newB);
  } else {
    S.best[Q.s]=S.best[Q.s]||{};
    const prev=S.best[Q.s][Q.l];
    if(prev==null || pct>prev) S.best[Q.s][Q.l]=pct;
    if(Q.battle){ if(Q.battle.state==="won") award("vanquish",newB); }
    S.history.push({s:Q.s,l:Q.l,score:Q.score,total:n,pct,date:new Date().toISOString(),secs,pts:Q.pts, battle:Q.battle?Q.battle.state:undefined,
      missed:Q.missed.map(m=>({q:m.q.t==="spell"?"Spell: "+m.q.w:m.q.q,k:m.q.k}))});
    award("first",newB);
    if(pct===100) award("perfect",newB);
    if(S.history.length>=10) award("tests10",newB);
    if(Q.l===3 && pct>=PASS) award("boss_"+Q.s,newB);
    if(SUBJECTS.every(s=>(best(s,3)||0)>=PASS)) award("champ",newB);
  }
  if(dayStreak()>=3) award("days3",newB);
  if(S.points>=1000) award("pts1000",newB);
  save();
  resultsScreen(secs,pct,newB);
}
function resultsScreen(secs,pct,newB){
  const Q=quiz, n=Q.qs.length, pass=pct>=PASS;
  const unlockedNext = !Q.retry && pass && Q.l<3;
  let title, msg;
  if(Q.retry){ title = Q.score===n ? "You fixed them all! 💪" : "Nice practice!"; msg = `You got ${Q.score} of ${n} missed questions right this time.`; }
  else if(pct===100){ title="PURR-FECT SCORE! 😻"; msg="Every single one right. Amazing!"; }
  else if(pass){ title = Q.l===3 && (!Q.battle || Q.battle.state==="won") ? "BOSS DEFEATED! 👑" : "You passed! 🎉"; msg = unlockedNext ? `Test ${Q.l+2}: ${LEVELS[Q.l+1].name} is unlocked!` : "You beat every level in this subject!"; }
  else if(pct>=70){ title="So close! 🐾"; msg=`You need ${PASS}% to unlock the next level. You've got this!`; }
  else { title="Keep practicing! 💙"; msg="Every try makes your brain stronger. Review the misses and go again!"; }
  const missedList = Q.missed.length ? `<div class="missed"><b>📝 Questions to review (${Q.missed.length})</b><ul>${Q.missed.map(m=>{ const q=m.q;
      const ans = q.t==="spell"?q.w:q.t==="mc"?q.c[0]:q.t==="tf"?(q.a?"True":"False"):q.t==="fill"?q.a[0]:q.p.map(p=>p[0]+" → "+p[1]).join("; ");
      return `<li>${esc(q.t==="spell"?"Spelling word: "+q.s:q.q)}<br><b>✓ ${esc(ans)}</b></li>`; }).join("")}</ul></div>` : "";
  $app.innerHTML = bar(Q.retry?"Retry Results":"Results", true) + `
    <div class="result ${pass||Q.retry?'pass':''}">
      ${S.cat ? `<div class="res-cat">${CAT.svg(S.cat.breed,S.cat.eq,(pass||(Q.retry&&Q.score===n))?"happy":"sassy")}<div class="speech">${esc(CAT.line(Q.retry?(Q.score===n?"pass":"fail"):pct===100?"perfect":(pass&&Q.l===3)?"boss":pass?"pass":"fail",{a:NAME,c:S.cat.name}))}</div></div>`
        : (pass||(Q.retry&&Q.score===n)) ? kitten("happy")+puppy("happy") : puppy()}
      <div class="big">${Q.retry? Q.score+"/"+n : pct+"%"}</div>
      <h2>${esc(title)}</h2>
      <p>${esc(msg)}</p>
      <p>${Q.retry?"":`${Q.score} of ${n} correct · `}⏱ ${fmtDur(secs)} · ⭐ +${Q.pts} points</p>
      ${newB.length?`<div class="newbadges">${newB.map(id=>{const b=badgesList().find(x=>x.id===id);return `<span class="chip">${b.e} ${esc(b.n)}</span>`;}).join("")}</div><p style="margin-top:8px">New badge${newB.length>1?"s":""} earned!</p>`:""}
    </div>
    ${battleBox(pct)}
    ${Q.missed.length && !Q.retry ? `<button class="btn gold block" id="bRetry">🔁 Retry the ${Q.missed.length} I missed</button>`:""}
    ${unlockedNext?`<button class="btn primary block" id="bNext">Start Test ${Q.l+2}: ${LEVELS[Q.l+1].name} ›</button>`:""}
    ${!pass && !Q.retry?`<button class="btn primary block" id="bAgain">Try Test ${Q.l+1} again</button>`:""}
    <button class="btn block" id="bDone">Back to ${esc(BANK[Q.s].name)}</button>
    ${missedList}`;
  wireBack();
  if(pass || newB.length || (Q.retry && Q.score===n)) confetti();
  const r=document.getElementById("bRetry"); if(r) r.onclick=()=>go("#/quiz/"+Q.s+"/"+Q.l+"/retry");
  const nx=document.getElementById("bNext"); if(nx) nx.onclick=()=>{ quiz=null; go("#/quiz/"+Q.s+"/"+(Q.l+1)); };
  const ag=document.getElementById("bAgain"); if(ag) ag.onclick=()=>{ quiz=null; if(location.hash==="#/quiz/"+Q.s+"/"+Q.l) route(); else go("#/quiz/"+Q.s+"/"+Q.l); };
  document.getElementById("bDone").onclick=()=>{ quiz=null; go("#/subject/"+Q.s); };
  const lt=document.getElementById("bLoot"); if(lt) lt.onclick=()=>lootScreen(secs,pct,newB);
  const fg=document.getElementById("bFight"); if(fg) fg.onclick=()=>{ quiz=null; if(location.hash==="#/quiz/"+Q.s+"/"+Q.l) route(); else go("#/quiz/"+Q.s+"/"+Q.l); };
}

/* ---------- BADGES ---------- */
function badgesScreen(){
  const got=Object.keys(S.badges).length;
  $app.innerHTML = bar("🏅 My Badges", true) + `
    <p style="font-weight:800;color:var(--muted);margin:4px">${got} of ${badgesList().length} earned · Best streak: ${S.bestStreak||0} in a row</p>
    <div class="badges">${badgesList().map(b=>`<div class="bdg ${S.badges[b.id]?'':'off'}"><div class="e">${b.e}</div><b>${esc(b.n)}</b><small>${S.badges[b.id]?"Earned "+fmtDate(S.badges[b.id]):esc(b.d)}</small></div>`).join("")}</div>`;
  wireBack();
}

/* ---------- REPORT TEXT (share with Dad) ---------- */
function reportText(){
  const lines=[`🐾 ${NAME}'s Study Buddy Report — ${new Date().toLocaleDateString()}`,
    `Points: ${S.points} · Tests taken: ${S.history.length} · Day streak: ${dayStreak()}`, ""];
  SUBJECTS.forEach(s=>{ lines.push(`${BANK[s].icon} ${BANK[s].name}: `+LEVELS.map((L,l)=>{const b=best(s,l);return `T${l+1} ${b==null?"–":b+"%"}`;}).join("  ")); });
  const recent=S.history.slice(-8).reverse();
  if(recent.length){ lines.push("","Recent tests:"); recent.forEach(h=>lines.push(`• ${fmtDate(h.date)} ${fmtTime(h.date)} — ${BANK[h.s].name} Test ${h.l+1}: ${h.score}/${h.total} (${h.pct}%) in ${fmtDur(h.secs)}`)); }
  const weak=weakTopics().slice(0,4);
  if(weak.length){ lines.push("","Needs practice: "+weak.map(w=>w.label).join(", ")); }
  return lines.join("\n");
}
async function shareReport(){
  const text=reportText();
  if(navigator.share){ try{ await navigator.share({title:NAME+"'s Study Report", text}); return; }catch(e){ if(e && e.name==="AbortError") return; } }
  try{ await navigator.clipboard.writeText(text); toast("📋 Report copied! Paste it in a text to Dad."); }
  catch(e){ modal("Your report", text, [{label:"OK",cls:"primary"}]); }
}
function weakTopics(){
  const c={};
  S.history.slice(-20).forEach(h=>(h.missed||[]).forEach(m=>{ const key=h.s+"|"+(m.k||"Other"); c[key]=(c[key]||0)+1; }));
  return Object.entries(c).sort((a,b)=>b[1]-a[1]).map(([k,v])=>{ const [s,t]=k.split("|"); return {label:BANK[s].name+" – "+t, n:v}; });
}

/* ---------- PARENT ---------- */
let parentUnlocked=false, pinBuf="";
function pinScreen(){
  if(parentUnlocked) return parentScreen();
  pinBuf="";
  $app.innerHTML = bar("🔒 Parent Screen", true) + `
    <div class="pin"><b style="font-size:19px">Enter parent PIN</b>
      <div class="dots">${[0,1,2,3].map(()=>'<i></i>').join("")}</div>
      <div class="keys">${[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map(k=>k===""?'<span></span>':`<button data-k="${k}">${k}</button>`).join("")}</div>
    </div>`;
  wireBack();
  const dots=[...$app.querySelectorAll(".dots i")];
  $app.querySelectorAll(".keys button").forEach(b=>b.onclick=()=>{
    const k=b.dataset.k;
    if(k==="⌫") pinBuf=pinBuf.slice(0,-1); else if(pinBuf.length<4) pinBuf+=k;
    dots.forEach((d,i)=>d.classList.toggle("on",i<pinBuf.length));
    if(pinBuf.length===4){
      if(pinBuf===PIN){ parentUnlocked=true; history.replaceState(null,"","#/report"); parentScreen(); }
      else { const el=$app.querySelector(".dots"); el.classList.add("shake"); setTimeout(()=>{ el.classList.remove("shake"); pinBuf=""; dots.forEach(d=>d.classList.remove("on")); },350); }
    }
  });
}
function chartSVG(){
  const h=S.history.slice(-20); if(h.length<1) return "<p class='note'>No tests yet — the chart will appear after the first test.</p>";
  const W=320,H=150,p=26, pal=["#2f6fed","#c9a24a","#1f9d63","#e0475b"], colors={}; SUBJECTS.forEach((x,i)=>colors[x]=pal[i]);
  const x=i=> p + (h.length===1?(W-2*p)/2:i*(W-2*p)/(h.length-1)), y=v=> H-p - v/100*(H-2*p);
  let g=`<line x1="${p}" x2="${W-p}" y1="${y(PASS)}" y2="${y(PASS)}" stroke="#1f9d63" stroke-dasharray="4 4" stroke-width="1.5"/><text x="${W-p}" y="${y(PASS)-4}" text-anchor="end" font-size="10" fill="#1f9d63" font-weight="800">${PASS}% pass</text>`;
  [0,50,100].forEach(v=>g+=`<text x="${p-6}" y="${y(v)+4}" text-anchor="end" font-size="10" fill="#5b6b8c">${v}</text><line x1="${p}" x2="${W-p}" y1="${y(v)}" y2="${y(v)}" stroke="#eef2f9"/>`);
  g+=`<polyline fill="none" stroke="#9fb3d9" stroke-width="2" points="${h.map((t,i)=>x(i)+","+y(t.pct)).join(" ")}"/>`;
  h.forEach((t,i)=>g+=`<circle cx="${x(i)}" cy="${y(t.pct)}" r="5" fill="${colors[t.s]}" stroke="#fff" stroke-width="1.5"/>`);
  const legend=SUBJECTS.map(s=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px;font-size:12px;font-weight:800"><i style="width:10px;height:10px;border-radius:50%;background:${colors[s]};display:inline-block"></i>${BANK[s].name}</span>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" width="100%">${g}</svg><div>${legend}</div>`;
}
function parentScreen(){
  const H=S.history, totalSecs=H.reduce((a,h)=>a+(h.secs||0),0), last=H[H.length-1];
  const wk=Date.now()-7*864e5, thisWeek=H.filter(h=>new Date(h.date).getTime()>wk);
  const weak=weakTopics().slice(0,6);
  const cell=v=> v==null?'<div class="c">–</div>':`<div class="c ${v>=PASS?'ok':v>=70?'mid':'no'}">${v}%</div>`;
  $app.innerHTML = bar("👨‍👧 Parent Report", true) + `
    <div class="kidtabs">${KIDS.map(k=>`<button class="tab ${k.id===STORE.current?'on':''}" data-kid="${k.id}">${k.name}</button>`).join("")}</div>
    <div class="stats">
      <div class="stat"><b>${H.length}</b><small>tests total</small></div>
      <div class="stat"><b>${thisWeek.length}</b><small>this week</small></div>
      <div class="stat"><b>${Math.round(totalSecs/60)}m</b><small>study time</small></div>
    </div>
    <div class="panel"><h3>Last studied</h3><p style="margin:0;font-weight:700">${last?`${fmtDate(last.date)} at ${fmtTime(last.date)} — ${BANK[last.s].name} Test ${last.l+1} (${last.pct}%)`:"Not yet"}</p>
      <p class="note">Day streak: ${dayStreak()} · Days studied: ${S.days.length} · Points: ${S.points} · Badges: ${Object.keys(S.badges).length}/${badgesList().length}</p></div>
    <div class="panel"><h3>Best score by level</h3>
      <div class="grid4"><div></div>${LEVELS.map((L,l)=>`<div class="h">Test ${l+1}<br>${L.icon}</div>`).join("")}
      ${SUBJECTS.map(s=>`<div>${BANK[s].icon} ${BANK[s].name}</div>${LEVELS.map((_,l)=>cell(best(s,l))).join("")}`).join("")}</div>
      <p class="note">Green = passed (${PASS}%+), gold = 70–89%, red = under 70%.</p></div>
    <div class="panel"><h3>Score trend (last 20 tests)</h3>${chartSVG()}</div>
    <div class="panel"><h3>Topics she misses most</h3>${weak.length?`<ul class="weak">${weak.map(w=>`<li>${esc(w.label)} <span>× ${w.n}</span></li>`).join("")}</ul>`:"<p class='note'>Nothing yet!</p>"}</div>
    <div class="panel"><h3>Test history</h3>${H.length?`<table><tr><th>When</th><th>Test</th><th>Score</th><th>Time</th></tr>${H.slice().reverse().slice(0,40).map(h=>`<tr><td>${fmtDate(h.date)}<br><small style="color:var(--muted)">${fmtTime(h.date)}</small></td><td>${BANK[h.s].icon} ${BANK[h.s].name}<br><small style="color:var(--muted)">Test ${h.l+1}${h.retryTotal?` · retry ${h.retryFixed}/${h.retryTotal}`:""}</small></td><td class="p ${h.pct>=PASS?'ok':'no'}">${h.pct}%<br><small>${h.score}/${h.total}</small></td><td>${fmtDur(h.secs)}</td></tr>`).join("")}</table>`:"<p class='note'>No tests yet.</p>"}</div>
    <div class="panel"><h3>Move ${esc(NAME)} to another device / backup</h3>
      <p class="note" style="margin-top:0">Progress is saved on each device separately. To move ${esc(NAME)}'s progress: tap <b>Copy ${esc(NAME)}'s code</b> here, text it to the other device, then on that device open Parent Screen → ${esc(NAME)} → <b>Load a code</b>. Doubles as a backup.</p>
      <div class="row-btns"><button class="btn" id="bCopy">📋 Copy ${esc(NAME)}'s code</button><button class="btn" id="bRestore">📥 Load a code</button></div>
      <button class="btn block" id="bRep">📤 Share ${esc(NAME)}'s report</button>
      <button class="btn ghost block" id="bPinReset">🔑 Reset ${esc(NAME)}'s PIN</button>
      <button class="btn ghost block" id="bReset" style="color:var(--bad)">Reset ${esc(NAME)}'s progress</button></div>
    <div class="panel"><h3>App version</h3><p style="margin:0;font-weight:800">This phone has version ${VERSION}</p><p class="note">Stars: ${S.points} earned all-time · ${S.wallet} in her wallet · ${(S.purchases||[]).length} cat items bought${S.cat?` · Sidekick: ${esc(S.cat.name)} the ${CAT.BREEDS[S.cat.breed].label}`:""}</p><button class="btn ghost block" id="bUpd">🔄 Check for updates</button></div>
    <button class="btn primary block" id="bLock">🔒 Lock parent screen</button>`;
  wireBack();
  const code=()=>"ASB3:"+btoa(unescape(encodeURIComponent(JSON.stringify(Object.assign({kidId:STORE.current, savedAt:new Date().toISOString()}, S)))));
  $app.querySelectorAll("[data-kid]").forEach(b=>b.onclick=()=>{ useProfile(b.dataset.kid); save(); parentScreen(); });
  document.getElementById("bPinReset").onclick=()=>modal("Reset "+NAME+"'s PIN?", NAME+" will make a new PIN the next time she logs in.", [{label:"Cancel",cls:"primary"},{label:"Reset PIN",fn:()=>{ S.pin=null; save(); toast(NAME+"'s PIN was reset"); }}]);
  document.getElementById("bCopy").onclick=async()=>{ try{ await navigator.clipboard.writeText(code()); toast("Backup code copied ✔"); }catch(e){ modal("Backup code","Select and copy this code:\n"+code(),[{label:"Done",cls:"primary"}]); } };
  document.getElementById("bRep").onclick=shareReport;
  document.getElementById("bUpd").onclick=()=>checkUpdate(true);
  document.getElementById("bLock").onclick=()=>{ parentUnlocked=false; STORE.current=null; save(); go("#/login"); };
  document.getElementById("bRestore").onclick=()=>{
    const m=document.createElement("div"); m.className="modal";
    m.innerHTML=`<div class="box"><h3>Load a code</h3><p>Paste a code from another device. It replaces that girl's progress on this device.</p><textarea id="rc"></textarea><div class="row-btns" style="margin-top:10px"><button class="btn" id="rcX">Cancel</button><button class="btn primary" id="rcOk">Restore</button></div></div>`;
    document.body.appendChild(m);
    m.querySelector("#rcX").onclick=()=>m.remove();
    m.querySelector("#rcOk").onclick=()=>{ try{ const t=m.querySelector("#rc").value.trim().replace(/^ASB[13]:/,""); const d=JSON.parse(decodeURIComponent(escape(atob(t))));
        if(!d || !Array.isArray(d.history)) throw 0;
        const id = d.kidId && kid(d.kidId) ? d.kidId : STORE.current; delete d.kidId; delete d.savedAt;
        STORE.profiles[id]=fixUp(d); useProfile(id); save(); m.remove(); toast(kid(id).name+"'s progress loaded ✔"); parentScreen(); }
      catch(e){ toast("That code didn't work — check it was copied fully."); } };
  };
  document.getElementById("bReset").onclick=()=>modal("Reset "+NAME+"'s progress?","This erases "+NAME+"'s scores, badges, stars, cat, and history on this device.",[
    {label:"Cancel",cls:"primary"},{label:"Reset",fn:()=>{ const pin=S.pin; S=blank(); S.pin=pin; save(); toast("Progress reset"); parentScreen(); }}]);
}

/* ---------- LOGIN (pick your picture + kid PIN) ---------- */
let loginKid=null, loginBuf="", newPin=null;
function loginScreen(){
  document.body.className = "theme-blue";
  if(!loginKid){
    $app.innerHTML = `<div class="login-head"><img src="img/ccs-cougar.png" alt=""><h1>Who's studying?</h1><p>Tap your picture</p></div>
      <div class="who">${KIDS.map(k=>{ const p=STORE.profiles[k.id];
        return `<button class="who-card theme-${k.theme}" data-k="${k.id}">${p.cat?CAT.svg(p.cat.breed,p.cat.eq,"happy"):kitten("happy")}<b>${k.name}</b><small>${k.grade===1?"1st grade":k.grade+"th grade"} · ⭐ ${p.points}</small></button>`; }).join("")}</div>
      <div class="foot">Version ${VERSION} · Go Bearcats! 🐾</div>`;
    $app.querySelectorAll(".who-card").forEach(b=>b.onclick=()=>{ loginKid=b.dataset.k; loginBuf=""; newPin=null; loginScreen(); });
    return;
  }
  const k=kid(loginKid), p=STORE.profiles[loginKid], creating=!p.pin;
  document.body.className = "theme-"+k.theme+" grade-"+k.grade;
  const title = creating ? (newPin ? "Type your secret PIN again" : "Make a secret 4-number PIN") : "Hi "+k.name+"! Type your PIN";
  $app.innerHTML = `<div class="bar"><button class="back" id="lgBack">‹ Back</button><h1></h1></div>
    <div class="pin">${p.cat?CAT.svg(p.cat.breed,p.cat.eq,"sassy"):kitten()}<b style="font-size:20px;display:block">${esc(title)}</b>
    ${creating?`<p class="note">Don't tell your sister! 🤫</p>`:""}
    <div class="dots">${[0,1,2,3].map(()=>'<i></i>').join("")}</div>
    <div class="keys">${[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map(x=>x===""?'<span></span>':`<button data-k="${x}">${x}</button>`).join("")}</div>
    ${!creating?`<p class="note" style="margin-top:14px">Forgot your PIN? Ask Dad to reset it on the Parent Screen.</p>`:""}</div>`;
  document.getElementById("lgBack").onclick=()=>{ loginKid=null; loginScreen(); };
  const dots=[...$app.querySelectorAll(".dots i")];
  $app.querySelectorAll(".keys button").forEach(b=>b.onclick=()=>{
    const x=b.dataset.k; if(x==="⌫") loginBuf=loginBuf.slice(0,-1); else if(loginBuf.length<4) loginBuf+=x;
    dots.forEach((d,i)=>d.classList.toggle("on",i<loginBuf.length));
    if(loginBuf.length<4) return;
    const entered=loginBuf; loginBuf="";
    const bad=()=>{ const el=$app.querySelector(".dots"); el.classList.add("shake"); setTimeout(()=>{ el.classList.remove("shake"); dots.forEach(d=>d.classList.remove("on")); },350); };
    if(creating){
      if(!newPin){ newPin=entered; return loginScreen(); }
      if(entered!==newPin){ newPin=null; toast("Those didn't match. Let's try again!"); return loginScreen(); }
      p.pin=newPin; newPin=null;
    } else if(entered!==p.pin && entered!==PIN){ return bad(); }
    const id=loginKid; loginKid=null; useProfile(id); save();
    if(location.hash==="#/" || location.hash==="") route(); else go("#/");
  });
}

/* ---------- BOSS BATTLES ---------- */
function ownedSpells(){
  const leg = Object.entries(S.loot||{}).filter(([b,k])=>k.includes("spell")).map(([b])=>BATTLE.LOOT[b].spell.id);
  return ["missile"].concat(S.spells||[], leg).map(id=>BATTLE.spell(id)).filter(Boolean);
}
function kitArt(mood){ return S.cat ? CAT.svg(S.cat.breed,S.cat.eq,mood||"sassy") : kitten(mood); }
function arenaHTML(){
  const B=quiz.battle, V=BATTLE.VILLAINS[quiz.s];
  const hearts=[...Array(BATTLE.HEARTS)].map((_,i)=>i<B.hearts?"❤️":"🖤").join("");
  const pips=[...Array(BATTLE.CHARGE)].map((_,i)=>`<i class="${B.ready||i<B.charge?'on':''}"></i>`).join("");
  return `<div class="arena ${B.state}" id="arena">
    <div class="ar-kit"><div class="ar-art" id="arKit">${kitArt(B.state==="won"?"happy":"sassy")}</div><div class="hearts">${hearts}${B.shield?" ❄️":""}</div></div>
    <div class="ar-mid"><b>VS</b><div class="pips" title="Spell charge">${pips}</div><small>${B.ready?"✨ READY!":"spell charge"}</small></div>
    <div class="ar-vil"><div class="ar-art" id="arVil">${BATTLE.villainSVG(V.art)}${B.state==="won"?'<span class="stamp">DEFEATED</span>':B.state==="escaped"?'<span class="stamp esc">ESCAPED</span>':""}</div>
      <div class="vname">${esc(V.name)}</div><div class="hp"><div style="width:${Math.max(0,B.hp)/BATTLE.HP*100}%"></div></div></div>
  </div>`;
}
function updateArena(){ const a=document.getElementById("arena"); if(a) a.outerHTML=arenaHTML(); }
function villainSays(text){
  if(!quiz || !quiz.battle) return;
  document.querySelectorAll(".vilpop").forEach(e=>e.remove());
  const el=document.createElement("div"); el.className="vilpop";
  el.innerHTML=`<div class="vp-art">${BATTLE.villainSVG(BATTLE.VILLAINS[quiz.s].art)}</div><div class="speech vspeech">${esc(text)}</div>`;
  el.onclick=()=>el.remove(); document.body.appendChild(el);
  setTimeout(()=>{ el.classList.add("out"); setTimeout(()=>el.remove(),400); }, 4000);
}
function fly(fromEl, toEl, emoji, count, color, done){
  const a=fromEl.getBoundingClientRect(), b=toEl.getBoundingClientRect();
  const x0=a.left+a.width/2, y0=a.top+a.height/2, x1=b.left+b.width/2, y1=b.top+b.height/2;
  let left=count;
  for(let i=0;i<count;i++){
    const e=document.createElement("div"); e.className="proj"; e.textContent=emoji;
    e.style.left=x0+"px"; e.style.top=y0+"px"; e.style.textShadow=`0 0 12px ${color}`;
    document.body.appendChild(e);
    const wob=(Math.random()-.5)*80;
    const an=e.animate([{transform:"translate(-50%,-50%) scale(.5)",opacity:0},{transform:`translate(calc(-50% + ${(x1-x0)/2}px), calc(-50% + ${(y1-y0)/2+wob}px)) scale(1.2)`,opacity:1,offset:.5},{transform:`translate(calc(-50% + ${x1-x0}px), calc(-50% + ${y1-y0}px)) scale(1.5)`,opacity:.9}],{duration:650,delay:i*110,easing:"ease-in",fill:"forwards"});
    an.onfinish=()=>{ e.remove(); if(--left===0 && done) done(); };
  }
}
function hitFx(el, text, cls){
  el.classList.remove("hit"); void el.offsetWidth; el.classList.add("hit");
  const r=el.getBoundingClientRect(), f=document.createElement("div"); f.className="dmg "+(cls||""); f.textContent=text;
  f.style.left=(r.left+r.width/2)+"px"; f.style.top=(r.top+10)+"px"; document.body.appendChild(f); setTimeout(()=>f.remove(),1100);
}
function villainAttack(){
  const v=document.getElementById("arVil"), k=document.getElementById("arKit"); if(!v||!k) return;
  window.scrollTo({top:0,behavior:"smooth"});
  setTimeout(()=>fly(v,k,"💢",2,"#e0475b",()=>{ const kk=document.getElementById("arKit"); if(kk) hitFx(kk,"-1 ❤️","bad"); }),250);
}
function openSpellbook(after){
  const m=document.createElement("div"); m.className="modal";
  m.innerHTML=`<div class="box spellbook"><h3>📖 ${S.cat?esc(S.cat.name)+"'s":"Your"} Spellbook</h3><p>Pick a spell to cast!</p>
    <div class="spells">${ownedSpells().map(sp=>`<button class="spellbtn ${sp.legendary?'leg':''}" data-sp="${sp.id}" style="--c:${sp.color}"><span class="se">${sp.emoji}</span><b>${esc(sp.name)}</b><small>${esc(sp.desc)}</small></button>`).join("")}</div></div>`;
  document.body.appendChild(m);
  m.querySelectorAll(".spellbtn").forEach(b=>b.onclick=()=>{ m.remove(); castSpell(BATTLE.spell(b.dataset.sp), after); });
}
function castSpell(sp, after){
  const B=quiz.battle, V=BATTLE.VILLAINS[quiz.s];
  B.ready=false;
  window.scrollTo({top:0,behavior:"smooth"});
  if(S.cat) catSays(sp.name.toUpperCase()+"! Take THAT!","sassy");
  setTimeout(()=>{
    const k=document.getElementById("arKit"), v=document.getElementById("arVil");
    fly(k, v, sp.emoji, 3+sp.dmg, sp.color, ()=>{
      B.hp-=sp.dmg; if(sp.heal) B.hearts=Math.min(BATTLE.HEARTS,B.hearts+sp.heal); if(sp.shield) B.shield=true;
      const vv=document.getElementById("arVil"); if(vv) hitFx(vv,"-"+sp.dmg);
      setTimeout(()=>{
        if(B.hp<=0){ B.hp=0; B.state="won"; updateArena(); confetti(30); villainSays(V.defeat);
          setTimeout(()=>{ if(S.cat) catSays(CAT.line("boss",{a:NAME,c:S.cat.name}),"happy"); }, 2200); }
        else { updateArena(); villainSays(V.hurt[Math.floor(Math.random()*V.hurt.length)]); }
        if(after) after();
      }, 350);
    });
  }, 350);
}
function battleBox(pct){
  const Q=quiz, B=Q.battle; if(!B || Q.retry) return "";
  const V=BATTLE.VILLAINS[Q.s], got=(S.loot[Q.s]||[]).length;
  let html=`<div class="battlebox ${B.state}"><div class="bb-art">${BATTLE.villainSVG(V.art)}</div><div>`;
  if(B.state==="won" && pct>=PASS){
    html+= `<b>⚔️ You defeated ${esc(V.name)}!</b><small>Legendary Loot collected: ${got}/3</small>`;
    html+= `</div></div>` + (Q.lootClaimed ? "" : `<button class="btn gold block cast" id="bLoot">🎁 Claim your Legendary Loot!</button>`) + `<button class="btn block" id="bFight">⚔️ Battle ${esc(V.name)} again</button>`;
  } else if(B.state==="won"){
    html+= `<b>⚔️ You defeated ${esc(V.name)}!</b><small>But you need ${PASS}% on the test to win Legendary Loot. So close!</small></div></div>`;
  } else {
    html+= `<b>💨 ${esc(V.name)} ${B.state==="escaped"?"escaped":"survived"}!</b><small>Defeat the villain AND score ${PASS}% to win Legendary Loot.</small></div></div>`;
    if(pct>=PASS) html+=`<button class="btn block" id="bFight">⚔️ Battle ${esc(V.name)} again</button>`;
  }
  return html;
}
function lootScreen(secs,pct,newB){
  const Q=quiz, boss=Q.s, L=BATTLE.LOOT[boss], have=S.loot[boss]||[];
  const kinds=[["outfit","👑","Outfit",L.outfit.name,"A legendary piece for "+(S.cat?S.cat.name:"your kitten")+" to wear"],
               ["trophy",L.trophy.emoji,"Trophy",L.trophy.name,"Shows off in "+(S.cat?S.cat.name+"'s":"your kitten's")+" room"],
               ["spell",L.spell.emoji,"Legendary Spell",L.spell.name,L.spell.desc.replace("Legendary! ","")]];
  const left=kinds.filter(k=>!have.includes(k[0]));
  document.querySelectorAll(".confetti,.toast").forEach(e=>e.remove()); window.scrollTo(0,0);
  const done=(msg)=>{ Q.lootClaimed=true; save(); confetti(40); toast(msg); resultsScreen(secs,pct,newB); };
  if(!left.length){ S.wallet+=200; S.points+=200; return done("🎁 You already own all 3! Bonus treasure: +200 stars!"); }
  $app.innerHTML = bar("🎁 Legendary Loot", false) + `
    <div class="loot-head">${BATTLE.villainSVG(BATTLE.VILLAINS[boss].art)}<p><b>${esc(BATTLE.VILLAINS[boss].name)}</b> dropped a treasure chest! Pick <b>one</b>. Beat the boss again to win the others!</p></div>
    <div class="loot">${kinds.map(k=>{ const own=have.includes(k[0]);
      return `<button class="lootcard ${own?'own':''}" data-k="${k[0]}" ${own?'disabled':''}><span class="le">${k[0]==="outfit"?'<svg viewBox="'+(L.outfit.slot==="hat"?"10 -8 80 50":L.outfit.slot==="eyes"?"18 34 64 34":"22 66 56 40")+'" class="itemsvg">'+BATTLE.itemArt(L.outfit.id)+'</svg>':k[1]}</span><small class="lk">${k[2]}</small><b>${esc(k[3])}</b><small>${own?"✓ Already yours":esc(k[4])}</small></button>`; }).join("")}</div>`;
  $app.querySelectorAll(".lootcard:not(.own)").forEach(b=>b.onclick=()=>{
    const kind=b.dataset.k; S.loot[boss]=(S.loot[boss]||[]).concat(kind);
    let name;
    if(kind==="outfit"){ name=L.outfit.name; S.purchases=(S.purchases||[]).concat(L.outfit.id); if(S.cat) S.cat.eq[L.outfit.slot]=L.outfit.id; }
    if(kind==="trophy") name=L.trophy.name;
    if(kind==="spell") name=L.spell.name;
    S.lootLog=(S.lootLog||[]).concat({date:new Date().toISOString(), boss, kind, name});
    const nb=[]; award("legend",nb); newB.push(...nb);
    if(S.cat) setTimeout(()=>catSays(kind==="outfit"?"LEGENDARY fashion! I'm wearing it right now. Forever.":kind==="trophy"?"Put it on the shelf! No, higher! Where everyone can see!":"A legendary spell?! The villains should be VERY scared.","happy"),500);
    done("✨ You got: "+name+"!");
  });
}

/* ---------- SIDEKICK: speech bubble ---------- */
function catSays(text, mood){
  if(!S.cat) return;
  document.querySelectorAll(".catpop").forEach(e=>e.remove());
  const el=document.createElement("div"); el.className="catpop";
  el.innerHTML=`<div class="speech">${esc(text)}</div><div class="cp-art">${CAT.svg(S.cat.breed,S.cat.eq,mood||"happy")}</div>`;
  el.onclick=()=>el.remove();
  document.body.appendChild(el);
  setTimeout(()=>{ el.classList.add("out"); setTimeout(()=>el.remove(),400); }, 4200);
}

/* ---------- SIDEKICK: adopt (permanent) ---------- */
let adoptPick=null;
function adoptScreen(){
  $app.innerHTML = bar("🐱 Adopt a Sidekick", true) + `
    <p class="lead">Pick your kitten. Choose wisely: <b>this is forever!</b> Your kitten will cheer you on during tests and you can dress her up with the stars you earn.</p>
    <div class="adopt-grid">${Object.entries(CAT.BREEDS).map(([id,b])=>`<button class="adopt-card ${adoptPick===id?'sel':''}" data-b="${id}">${CAT.svg(id,{},"happy")}<b>${b.label}</b><small>${b.desc}</small></button>`).join("")}</div>
    <div id="nameBox" style="display:${adoptPick?'block':'none'}">
      <div class="section-title">Name your kitten</div>
      <input class="fill" id="catName" maxlength="16" placeholder="Type a name…" autocomplete="off">
      <button class="btn primary block" id="bAdopt">💙 Adopt forever</button>
    </div>`;
  wireBack();
  $app.querySelectorAll(".adopt-card").forEach(b=>b.onclick=()=>{ adoptPick=b.dataset.b;
    $app.querySelectorAll(".adopt-card").forEach(x=>x.classList.toggle("sel",x===b));
    document.getElementById("nameBox").style.display="block";
    setTimeout(()=>{ document.getElementById("catName").focus(); document.getElementById("nameBox").scrollIntoView({behavior:"smooth"}); },50); });
  const btn=document.getElementById("bAdopt");
  if(btn) btn.onclick=()=>{
    const nm=(document.getElementById("catName").value||"").trim().replace(/[<>]/g,"");
    if(!adoptPick){ toast("Pick a kitten first!"); return; }
    if(!nm){ toast("Your kitten needs a name!"); return; }
    modal("Adopt "+nm+" forever?", "You can't swap kittens later. "+nm+" the "+CAT.BREEDS[adoptPick].label+" will be your sidekick for good!", [
      {label:"Wait, go back"},
      {label:"Yes! 💙", cls:"primary", fn:()=>{
        S.cat={breed:adoptPick, name:nm, eq:{}, adopted:new Date().toISOString()};
        const nb=[]; award("adopt",nb); save(); confetti();
        history.replaceState(null,"","#/cat"); catScreen();
        setTimeout(()=>catSays(CAT.line("adopt",{a:NAME,c:nm}),"happy"),400);
      }}]);
  };
}

/* ---------- SIDEKICK: room + boutique ---------- */
let shopTab = new Date().getMonth()===11 ? "holiday" : "hat";
function catScreen(){
  const c=S.cat, owned=new Set(S.purchases||[]), bg=CAT.BG[c.eq.bg||"none"];
  const items=shopTab==="holiday" ? CAT.ITEMS.filter(i=>i.holiday) : CAT.ITEMS.filter(i=>i.slot===shopTab).concat(BATTLE.LEG_OUTFITS.filter(i=>i.slot===shopTab && owned.has(i.id)));
  const tabs=[{id:"holiday",label:"Holiday",icon:"🎄"}].concat(CAT.SLOTS, [{id:"spells",label:"Spells",icon:"🪄"}]);
  const trophies=BATTLE.TROPHIES.filter(t=>(S.loot[t.boss]||[]).includes("trophy"));
  $app.innerHTML = bar("🐱 "+c.name+"'s Room", true) + `
    <div class="room" style="background:${bg.css}">
      <div class="deco">${bg.deco}</div>
      <div class="room-cat" id="roomCat">${CAT.svg(c.breed,c.eq,"happy")}</div>
      <div class="room-name">${esc(c.name)} <small>the ${CAT.BREEDS[c.breed].label}</small></div>
      <div class="shelf">${trophies.length?trophies.map(t=>`<span title="${esc(t.name)}"><i>${t.emoji}</i><small>${esc(t.name)}</small></span>`).join(""):'<em>🏆 Beat a Boss Level to win trophies for this shelf!</em>'}</div>
    </div>
    <div class="wallet">⭐ ${S.wallet} stars to spend <small>· ${S.points} earned all-time</small></div>
    <div class="tabs six">${tabs.map(t=>`<button class="tab ${t.id===shopTab?'on':''}" data-t="${t.id}">${t.icon}<br>${t.label}</button>`).join("")}</div>
    ${shopTab==="spells" ? `<p class="note" style="text-align:center;margin:4px 0 8px">Spells are cast during Boss Level battles. Every 3 right answers charges one!</p><div class="shop spellshop">${BATTLE.SPELLS.concat(BATTLE.LEG_SPELLS.filter(x=>ownedSpells().some(o=>o.id===x.id))).map(sp=>{ const own=ownedSpells().some(o=>o.id===sp.id);
        return `<button class="item spellitem ${own?'own on':''} ${sp.legendary?'leg':''}" data-sp="${sp.id}"><span class="se" style="--c:${sp.color}">${sp.emoji}</span><b>${esc(sp.name)}</b><small>${own?(sp.legendary?'⭐ Legendary':'✓ In spellbook'):'⭐ '+sp.price}</small><small class="sd">${esc(sp.desc.replace("Legendary! ",""))}</small></button>`; }).join("")}</div>` :
    `<div class="shop">${items.map(it=>{ const own=owned.has(it.id), on=c.eq[it.slot]===it.id;
      return `<button class="item ${own?'own':''} ${on?'on':''} ${it.legendary?'leg':''}" data-i="${it.id}">${it.legendary?`<svg viewBox="${it.slot==="hat"?"10 -8 80 50":it.slot==="eyes"?"18 34 64 34":"22 66 56 40"}" class="itemsvg">${BATTLE.itemArt(it.id)}</svg>`:CAT.itemPreview(it)}<b>${esc(it.name)}</b><small>${on?'✓ Wearing':own?(it.legendary?'⭐ Legendary · tap':'Tap to wear'):'⭐ '+it.price}</small></button>`; }).join("")}
      ${shopTab==="holiday"?`<button class="item spellitem holspell" data-sp="snowball"><span class="se" style="--c:#7dd3fc">⛄</span><b>Snowball Barrage</b><small>${ownedSpells().some(o=>o.id==="snowball")?"✓ In spellbook":"⭐ 275"}</small><small class="sd">Spell: 2 damage + freeze</small></button><button class="item spellitem holspell" data-sp="candystrike"><span class="se" style="--c:#ef4444">🍬</span><b>Candy Cane Strike</b><small>${ownedSpells().some(o=>o.id==="candystrike")?"✓ In spellbook":"⭐ 300"}</small><small class="sd">Spell: 2 damage + heal</small></button>`:""}
      ${c.eq[shopTab]?`<button class="item off" data-off="1"><div class="noneprev">🚫</div><b>Take off</b><small>Remove</small></button>`:""}
    </div>`}`;
  wireBack();
  document.getElementById("roomCat").onclick=()=>catSays(CAT.line("home",{a:NAME,c:c.name}),"sassy");
  $app.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{ shopTab=t.dataset.t; catScreen(); });
  $app.querySelectorAll(".spellitem").forEach(b=>b.onclick=()=>{
    const sp=BATTLE.spell(b.dataset.sp); if(ownedSpells().some(o=>o.id===sp.id)) return catSays(sp.name+"? I already know that one. Obviously.","sassy");
    if(S.wallet<sp.price){ catSays(CAT.line("broke",{a:NAME,c:c.name}),"sassy"); b.classList.add("shake"); setTimeout(()=>b.classList.remove("shake"),300); return; }
    modal("Learn "+sp.name+"?", sp.desc+" Costs ⭐ "+sp.price+". You'll have ⭐ "+(S.wallet-sp.price)+" left.", [{label:"Not yet"},{label:"Learn it!",cls:"primary",fn:()=>{
      S.wallet-=sp.price; S.spells=(S.spells||[]).concat(sp.id); save(); catScreen(); confetti(18);
      setTimeout(()=>catSays("I learned "+sp.name+"! Villains, beware. Also, I look amazing doing it.","happy"),300); }}]);
  });
  $app.querySelectorAll(".item:not(.spellitem)").forEach(b=>b.onclick=()=>{
    if(b.dataset.off){ delete c.eq[shopTab]; save(); return catScreen(); }
    const it=CAT.ITEMS.find(x=>x.id===b.dataset.i) || BATTLE.LEG_OUTFITS.find(x=>x.id===b.dataset.i);
    if(owned.has(it.id)){ c.eq[it.slot] = c.eq[it.slot]===it.id ? undefined : it.id; if(!c.eq[it.slot]) delete c.eq[it.slot]; save(); return catScreen(); }
    if(S.wallet < it.price){ catSays(CAT.line("broke",{a:NAME,c:c.name}),"sassy"); b.classList.add("shake"); setTimeout(()=>b.classList.remove("shake"),300); return; }
    modal("Buy "+it.name+"?", "This costs ⭐ "+it.price+". You'll have ⭐ "+(S.wallet-it.price)+" left.", [
      {label:"Not yet"},
      {label:"Buy it!", cls:"primary", fn:()=>{
        S.wallet-=it.price; S.purchases=(S.purchases||[]).concat(it.id); c.eq[it.slot]=it.id;
        const nb=[]; award("fashion",nb); save(); catScreen(); confetti(18);
        setTimeout(()=>catSays(CAT.line("buy",{a:NAME,c:c.name}),"happy"),300);
      }}]);
  });
}

/* ---------- DAD'S DAILY REPORT (dramatic system-announcer style) ---------- */
function dailyText(){
  const t=today(), dayOf=iso=>{ const d=new Date(iso); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
  const tests=S.history.filter(h=>dayOf(h.date)===t);
  const mins=Math.round(tests.reduce((a,h)=>a+(h.secs||0),0)/60);
  const stars=tests.reduce((a,h)=>a+(h.pts||0),0);
  const L=[];
  L.push("📡 ATTENTION, PARENT OF "+NAME.toUpperCase()+".");
  L.push("This is your automated Daily Study Report for "+new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"})+". Complaints may be submitted to the nearest void.");
  L.push("");
  if(!tests.length){
    L.push("⚠️ ALERT: Zero tests were completed today. The questions are confused and a little lonely. Please advise.");
  } else {
    L.push("📊 TODAY'S STATS");
    L.push("• Tests completed: "+tests.length);
    L.push("• Time spent studying: "+(mins<1?"less than a minute (we saw that)":mins+" min"));
    L.push("• Stars earned: ⭐ "+stars+" (lifetime: "+S.points+")");
    L.push("");
    L.push("📝 TEST LOG");
    tests.forEach(h=>L.push("• "+BANK[h.s].name+", Test "+(h.l+1)+" ("+LEVELS[h.l].name+"): "+h.pct+"% ("+h.score+"/"+h.total+"). "+CAT.tierLine(h.pct)+(h.battle?(" ⚔️ "+BATTLE.VILLAINS[h.s].name+": "+(h.battle==="won"?"DEFEATED.":h.battle==="escaped"?"escaped. It will be back.":"survived. Barely.")):"")));
  }
  const achToday=Object.entries(S.badges).filter(([id,d])=>dayOf(d)===t).map(([id])=>id);
  const perfSubjects=[...new Set(tests.filter(h=>h.pct===100).map(h=>h.s))];
  if(achToday.length || perfSubjects.length){
    L.push("");
    perfSubjects.forEach(s=>{ L.push("🔔 NEWWWW ACHIEVEMENT! 🔔"); L.push(CAT.PERFECT[s]); L.push(""); });
    achToday.forEach(id=>{ const a=CAT.ACH[id]; if(!a) return;
      L.push("🔔 NEWWWW ACHIEVEMENT! "+a[0].toUpperCase()+" 🔔");
      L.push(id==="adopt"&&S.cat ? "Your daughter has adopted a sidekick kitten named "+S.cat.name+". "+S.cat.name+" has already demanded a crown." : a[1]);
      L.push("Reward: "+a[2]); L.push(""); });
  }
  (S.lootLog||[]).filter(x=>dayOf(x.date)===t).forEach(x=>{
    L.push("🏆 LEGENDARY LOOT DROP! 🏆"); L.push(BATTLE.DAD[x.boss]);
    L.push("She chose: "+x.name+" ("+(x.kind==="outfit"?"legendary outfit":x.kind==="trophy"?"trophy":"legendary spell")+"). Reward: An actual reward, for once. We're as surprised as you are."); L.push(""); });
  if(S.cat){
    const worn=Object.entries(S.cat.eq).filter(([k,v])=>v&&k!=="bg").map(([k,v])=>(CAT.ITEMS.find(i=>i.id===v)||BATTLE.LEG_OUTFITS.find(i=>i.id===v)||{name:"something fabulous"}).name.toLowerCase());
    L.push("🐱 SIDEKICK STATUS: "+S.cat.name+" is currently wearing "+(worn.length?(worn.length>1?worn.slice(0,-1).join(", ")+" and "+worn[worn.length-1]:worn[0]):"absolutely nothing, which she considers a human rights violation")+". "+S.cat.name+" would like you to know she wants more.");
  }
  L.push("");
  L.push("Best scores so far:");
  SUBJECTS.forEach(s=>L.push(BANK[s].icon+" "+BANK[s].name+": "+LEVELS.map((x,l)=>{const b=best(s,l);return "T"+(l+1)+" "+(b==null?"–":b+"%");}).join(" · ")));
  L.push("");
  L.push("End of report. Please remain calm. (Study Buddy v"+VERSION+")");
  return L.join("\n");
}
async function sendDaily(){
  const text=dailyText();
  if(S.cat) catSays("Make sure he reads the part about how fabulous I am.","sassy");
  if(navigator.share){ try{ await navigator.share({title:NAME+"'s Daily Study Report", text}); return; }catch(e){ if(e && e.name==="AbortError") return; } }
  try{ await navigator.clipboard.writeText(text); toast("📋 Report copied! Paste it in a text to Dad."); }
  catch(e){ modal("Today's report", text, [{label:"OK",cls:"primary"}]); }
}

/* ---------- VERSION CHECK ---------- */
let latestVersion=null;
function newer(a,b){ const x=a.split(".").map(Number), y=b.split(".").map(Number); for(let i=0;i<3;i++){ if((x[i]||0)!==(y[i]||0)) return (x[i]||0)>(y[i]||0); } return false; }
async function checkUpdate(manual){
  try{
    const r=await fetch("version.json?t="+Date.now(),{cache:"no-store"}); const j=await r.json(); latestVersion=j.version;
    if(newer(j.version,VERSION)){
      const b=document.createElement("div"); b.className="update"; b.innerHTML=`🎉 New version ${esc(j.version)} is ready! <button>Update now</button>`;
      b.querySelector("button").onclick=()=>{ location.href=location.pathname+"?v="+encodeURIComponent(j.version)+location.hash; };
      document.querySelectorAll(".update").forEach(e=>e.remove()); document.body.appendChild(b);
    } else if(manual) toast("✅ You're on the latest version ("+VERSION+")");
  }catch(e){ if(manual) toast("Couldn't check right now. Try again with internet."); }
}

route();
checkUpdate(false);
})();

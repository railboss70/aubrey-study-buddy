// River — Math (end of 1st grade / start of 2nd grade).
// Each level is a GENERATOR: every test makes brand-new questions.
(function(){
  const R = (a,b) => a + Math.floor(Math.random()*(b-a+1));
  const pick = arr => arr[Math.floor(Math.random()*arr.length)];
  const names = ["River","Mia","Leo","Zoe","Ben","Ava","Max","Lily","Sam","Nora"];
  const things = [["apples","🍎"],["stickers","⭐"],["cookies","🍪"],["fish","🐟"],["balloons","🎈"],["shells","🐚"],["crayons","🖍️"],["kittens","🐱"]];
  // multiple choice with nearby wrong answers
  function mcNum(q, ans, k, i){
    const set = new Set([ans]); let tries=0;
    while(set.size<4 && tries<50){ tries++; const d = ans + pick([-10,-2,-1,1,2,10,-3,3]); if(d>=0) set.add(d); }
    while(set.size<4) set.add(ans+set.size+5);
    return {t:"mc", k, q, c:[...set].map(String), i};
  }
  const fill = (q, ans, k, i) => ({t:"fill", k, q, a:[String(ans)], i, exact:true});
  const makeTen = (a,b) => a+b>10 && a<10 && b<10 ? ` Make a ten: ${a} + ${10-a} = 10, then ${b-(10-a)} more is ${a+b}.` : "";

  const T = {
    add20(){ const a=R(3,9), b=R(4,9); return fill(`${a} + ${b} = ?`, a+b, "Adding", `${a} + ${b} = ${a+b}.`+makeTen(a,b)); },
    sub20(){ const a=R(11,18), b=R(3,9); return fill(`${a} − ${b} = ?`, a-b, "Subtracting", `${a} − ${b} = ${a-b}. Think: ${b} + ? = ${a}.`); },
    compare(){ const a=R(10,99); let b=R(10,99); while(b===a) b=R(10,99);
      return {t:"mc", k:"Comparing", q:`Which number is BIGGER?`, c:[String(Math.max(a,b)), String(Math.min(a,b))], i:`Look at the tens first. ${Math.max(a,b)} is bigger than ${Math.min(a,b)}.`}; },
    tens(){ const n=R(21,98); return mcNum(`How many TENS are in ${n}?`, Math.floor(n/10), "Place value", `${n} = ${Math.floor(n/10)} tens and ${n%10} ones.`); },
    ones(){ const n=R(21,98); return mcNum(`How many ONES are in ${n}?`, n%10, "Place value", `${n} = ${Math.floor(n/10)} tens and ${n%10} ones. The ones digit is on the right.`); },
    skip10(){ const s=R(1,6)*10; return fill(`Count by 10s: ${s}, ${s+10}, ${s+20}, ___`, s+30, "Counting", `Counting by tens: ${s}, ${s+10}, ${s+20}, ${s+30}!`); },
    skip5(){ const s=R(1,8)*5; return fill(`Count by 5s: ${s}, ${s+5}, ${s+10}, ___`, s+15, "Counting", `Counting by fives: ${s+15}. Fives end in 0 or 5.`); },
    word1(){ const n=pick(names), [t,e]=pick(things), a=R(3,9), b=R(2,9);
      return fill(`${n} has ${a} ${t} ${e}. ${n} gets ${b} more. How many ${t} now?`, a+b, "Word problems", `"Gets more" means add: ${a} + ${b} = ${a+b}.`); },
    missing(){ const a=R(3,9), c=R(11,18); return fill(`${a} + ___ = ${c}`, c-a, "Adding", `Count up from ${a} to ${c}: that's ${c-a}. Check: ${a} + ${c-a} = ${c}.`); },
    add3(){ const a=R(2,8), b=R(2,8), c=R(2,8); return fill(`${a} + ${b} + ${c} = ?`, a+b+c, "Adding", `Add two first: ${a} + ${b} = ${a+b}, then + ${c} = ${a+b+c}.`); },
    add2d1d(){ const a=R(2,8)*10+R(0,4), b=R(1,5); return fill(`${a} + ${b} = ?`, a+b, "Adding", `Add the ones: ${a%10} + ${b} = ${a%10+b}. Keep the ${Math.floor(a/10)} tens. Answer: ${a+b}.`); },
    subTens(){ const a=R(5,9)*10, b=R(1,4)*10; return fill(`${a} − ${b} = ?`, a-b, "Subtracting", `${a/10} tens − ${b/10} tens = ${(a-b)/10} tens = ${a-b}.`); },
    evenOdd(){ const n=R(10,40); return {t:"mc", k:"Even & odd", q:`Is ${n} EVEN or ODD?`, c: n%2? ["Odd","Even"]:["Even","Odd"], i:`Look at the last digit. ${n%10} is ${n%2?"odd":"even"}, so ${n} is ${n%2?"odd":"even"}. Even numbers end in 0, 2, 4, 6, 8.`}; },
    timeHour(){ const h=R(1,11), half=Math.random()<.5;
      const q = half ? `The short hand is halfway between ${h} and ${h+1}. The long hand points to 6. What time is it?`
                     : `The short hand points to ${h}. The long hand points to 12. What time is it?`;
      const ans = `${h}:${half?"30":"00"}`;
      const c = [ans, `${h}:${half?"00":"30"}`, `${h+1}:${half?"30":"00"}`, half?`6:${h<10?"0"+h:h}`:`12:${h<10?"0"+h:h}`];
      return {t:"mc", k:"Time", q, c, i: half ? `Long hand on 6 means half past: ${ans}. The short hand is past ${h}, so the hour is ${h}.` : `Long hand on 12 means o'clock: ${ans}.`}; },
    word2(){ const n=pick(names), [t,e]=pick(things), a=R(11,18), b=R(3,9);
      return fill(`${n} had ${a} ${t} ${e}. ${n} gave away ${b}. How many are left?`, a-b, "Word problems", `"Gave away" means subtract: ${a} − ${b} = ${a-b}.`); },
    add2d2d(){ const a1=R(1,6), a0=R(0,5), b1=R(1,3), b0=R(0,4); const a=a1*10+a0, b=b1*10+b0;
      return fill(`${a} + ${b} = ?`, a+b, "Adding", `Tens: ${a1*10} + ${b1*10} = ${(a1+b1)*10}. Ones: ${a0} + ${b0} = ${a0+b0}. Together: ${a+b}.`); },
    sub2d2d(){ const a1=R(5,9), a0=R(5,9), b1=R(1,4), b0=R(0,a0); const a=a1*10+a0, b=b1*10+b0;
      return fill(`${a} − ${b} = ?`, a-b, "Subtracting", `Ones: ${a0} − ${b0} = ${a0-b0}. Tens: ${a1} − ${b1} = ${a1-b1}. Answer: ${a-b}.`); },
    money(){ const d=R(1,4), n=R(1,3), p=R(1,4); const tot=d*10+n*5+p;
      return fill(`How many cents? ${d} dime${d>1?"s":""}, ${n} nickel${n>1?"s":""}, and ${p} penn${p>1?"ies":"y"}.`, tot, "Money", `Dimes = 10¢, nickels = 5¢, pennies = 1¢. ${d*10} + ${n*5} + ${p} = ${tot}¢.`); },
    hundreds(){ const n=R(101,989); return mcNum(`How many HUNDREDS are in ${n}?`, Math.floor(n/100), "Place value", `${n} = ${Math.floor(n/100)} hundreds, ${Math.floor(n/10)%10} tens, ${n%10} ones.`); },
    fraction(){ const o=pick([["half",2],["third",3],["fourth",4]]);
      return {t:"mc", k:"Fractions", q:`A pizza is cut into ${o[1]} equal slices 🍕. You eat 1 slice. What fraction did you eat?`,
        c:[`1 ${o[0]}`, ...["1 half","1 third","1 fourth","1 whole"].filter(x=>x!==`1 ${o[0]}`).slice(0,3)], i:`${o[1]} equal parts means each part is 1 ${o[0]}.`}; },
    symbols(){ const a=R(20,99); let b=R(20,99); const r=Math.random(); if(r<.2) b=a;
      const ans = a>b?">":a<b?"<":"=";
      return {t:"mc", k:"Comparing", q:`Which symbol goes in the box?  ${a} ☐ ${b}`, c:[ans, ...[">","<","="].filter(x=>x!==ans)], i:`The alligator mouth eats the bigger number! ${a} ${ans} ${b}.`}; },
    howMany(){ const n1=pick(names), n2=pick(names.filter(x=>x!==n1)), a=R(12,19), b=R(4,10);
      return fill(`${n1} has ${a} stickers. ${n2} has ${b} stickers. How many MORE does ${n1} have?`, a-b, "Word problems", `"How many more" means subtract: ${a} − ${b} = ${a-b}.`); },
    addRegroup(){ const a=R(15,59), b=R(16,39); const fixA = a%10<5? a+5:a, fixB = b%10<5? b+5:b;
      return fill(`${fixA} + ${fixB} = ?`, fixA+fixB, "Adding", `Ones: ${fixA%10} + ${fixB%10} = ${fixA%10+fixB%10}. That's 1 ten and ${(fixA%10+fixB%10)%10} ones — carry the ten! Answer: ${fixA+fixB}.`); },
    subRegroup(){ const a1=R(4,9), a0=R(0,4), b1=R(1,a1-1), b0=R(a0+1,9); const a=a1*10+a0, b=b1*10+b0;
      return fill(`${a} − ${b} = ?`, a-b, "Subtracting", `You can't take ${b0} from ${a0}, so borrow a ten: ${a0+10} − ${b0} = ${a0+10-b0}. Tens: ${a1-1} − ${b1} = ${a1-1-b1}. Answer: ${a-b}.`); },
    digitValue(){ const n=R(123,987); const d=pick([0,1,2]); const digits=String(n).split("");
      const place=["hundreds","tens","ones"][d], val=Number(digits[d])*[100,10,1][d];
      return mcNum(`In ${n}, what is the VALUE of the ${digits[d]}?`, val, "Place value", `The ${digits[d]} is in the ${place} place, so it's worth ${val}.`); },
    twoStep(){ const n=pick(names), a=R(5,9), b=R(3,8), c=R(2,6);
      return fill(`${n} had ${a} cookies 🍪. Grandma gave ${b} more. Then ${n} ate ${c}. How many are left?`, a+b-c, "Word problems", `Step 1: ${a} + ${b} = ${a+b}. Step 2: ${a+b} − ${c} = ${a+b-c}.`); },
    quarters(){ const q=R(1,3), d=R(0,3), p=R(0,4); const tot=q*25+d*10+p;
      return fill(`How many cents? ${q} quarter${q>1?"s":""}${d?`, ${d} dime${d>1?"s":""}`:""}${p?`, ${p} penn${p>1?"ies":"y"}`:""}.`, tot, "Money", `Quarter = 25¢, dime = 10¢, penny = 1¢. Total: ${tot}¢.`); },
    skip2(){ const s=R(5,30)*2; return fill(`Count by 2s: ${s}, ${s+2}, ${s+4}, ___`, s+6, "Counting", `Counting by twos: ${s+6}.`); },
    skip100(){ const s=R(1,5)*100; return fill(`Count by 100s: ${s}, ${s+100}, ${s+200}, ___`, s+300, "Counting", `Counting by hundreds: ${s+300}!`); },
    shapes(){ const s=pick([["triangle",3],["square",4],["hexagon",6],["pentagon",5],["rectangle",4]]);
      return mcNum(`How many sides does a ${s[0]} have?`, s[1], "Shapes", `A ${s[0]} has ${s[1]} sides.`); }
  };
  const PLAN = [
    ["add20","add20","add20","sub20","sub20","sub20","compare","tens","ones","skip10","skip5","word1","word1","shapes","evenOdd"],
    ["missing","missing","add3","add2d1d","add2d1d","subTens","subTens","evenOdd","timeHour","timeHour","word1","word2","word2","skip5","sub20"],
    ["add2d2d","add2d2d","add2d2d","sub2d2d","sub2d2d","money","money","hundreds","fraction","fraction","symbols","symbols","howMany","howMany","skip2"],
    ["addRegroup","addRegroup","addRegroup","subRegroup","subRegroup","subRegroup","digitValue","digitValue","twoStep","twoStep","quarters","quarters","skip100","howMany","symbols"]
  ];
  function gen(l){ return function(){ const seen=new Set(), out=[];
    for(const key of PLAN[l]){ let q, tries=0; do { q=T[key](); tries++; } while(seen.has(q.q) && tries<20); seen.add(q.q); out.push(q); }
    return out; }; }
  BANK.math1 = { name:"Math", title:"Numbers & Problem Solving", icon:"🔢", grade:1, levels:[gen(0),gen(1),gen(2),gen(3)], generated:true };
})();

// River — Spelling (end of 1st grade / start of 2nd grade)
// t:"spell" = the app reads the word + sentence aloud, she types it (must be exact).
(function(){
  const S = (w, s, k, i) => ({t:"spell", k, w, s, i: i || ""});
  BANK.spelling1 = {
    name: "Spelling",
    title: "Listen & Spell",
    icon: "🔤",
    grade: 1,
    levels: [
      // LEVEL 1: short vowels + sh, ch, th, ck
      [
        S("ship","The ship sailed on the sea.","Short vowels","S-H makes one sound: shhh. Ship = sh + i + p."),
        S("fish","My cat wants to eat the fish.","Short vowels","F-I-S-H. The SH team comes at the end!"),
        S("chin","He has jam on his chin.","Short vowels","C-H together make the 'ch' sound, like a choo-choo train."),
        S("duck","The duck swims in the pond.","Short vowels","After a short vowel, the K sound is spelled C-K: du-CK."),
        S("frog","The green frog can hop.","Short vowels","F-R blend at the start: fr-o-g."),
        S("jump","I can jump very high.","Short vowels","Don't forget the M before the P: ju-M-P."),
        S("sand","We built a castle in the sand.","Short vowels","S-A-N-D. Listen for the N and D at the end."),
        S("bath","The puppy needs a bath.","Short vowels","T-H makes the 'th' sound. Stick your tongue out a little!"),
        S("sock","I lost my red sock.","Short vowels","Short O, then C-K: so-CK."),
        S("nest","The bird sat on her nest.","Short vowels","N-E-S-T. Short E sound like in 'egg.'"),
        S("drum","He bangs on the drum.","Short vowels","D-R blend: dr-u-m."),
        S("crab","The crab walks sideways.","Short vowels","C-R blend: cr-a-b."),
        S("then","First we eat, then we play.","Short vowels","TH at the start: th-e-n."),
        S("with","Come and play with me.","Short vowels","W-I-T-H. TH at the end."),
        S("much","Thank you very much.","Short vowels","M-U-C-H. CH at the end."),
        {t:"mc", k:"Which is right?", q:"Which word is spelled right?", c:["duck","duk","dukc","duc"], i:"After a short vowel, use C-K for the K sound: duck."},
        {t:"mc", k:"Which is right?", q:"Which word is spelled right?", c:["fish","fsh","fich","fihs"], i:"F-I-S-H. The SH team stays together."}
      ],
      // LEVEL 2: silent e (magic e) + blends
      [
        S("cake","We ate cake at the party.","Magic e","The magic E at the end makes the A say its name: c-A-k-e."),
        S("bike","I ride my bike to the park.","Magic e","Magic E makes I say its name: b-I-k-e."),
        S("rope","She can jump rope.","Magic e","Magic E makes O say its name: r-O-p-e."),
        S("cute","The kitten is so cute.","Magic e","Magic E makes U say its name: c-U-t-e."),
        S("slide","I went down the slide.","Magic e","S-L blend + magic E: sl-i-d-e."),
        S("smile","Your smile is happy.","Magic e","S-M blend + magic E: sm-i-l-e."),
        S("stone","I found a smooth stone.","Magic e","S-T blend + magic E: st-o-n-e."),
        S("plane","The plane flew in the sky.","Magic e","P-L blend + magic E: pl-a-n-e."),
        S("snake","The snake is long.","Magic e","S-N blend + magic E: sn-a-k-e."),
        S("home","It is time to go home.","Magic e","H-O-M-E. The E is silent but makes the O long."),
        S("white","Snow is white.","Magic e","W-H-I-T-E. WH sounds like W."),
        S("grape","I ate a purple grape.","Magic e","G-R blend + magic E: gr-a-p-e."),
        S("these","These shoes are new.","Magic e","T-H-E-S-E. The last E makes the first E say its name."),
        S("drive","Mom will drive the car.","Magic e","D-R blend + magic E: dr-i-v-e."),
        S("those","Those cats are sleepy.","Magic e","T-H-O-S-E. Magic E makes the O long."),
        {t:"mc", k:"Which is right?", q:"Which word is spelled right?", c:["bike","bik","biek","byke"], i:"Bike needs the magic E at the end to make the I say its name."},
        {t:"mc", k:"Magic e", q:"Add a magic E to 'kit'. What word do you make?", c:["kite","kitt","kiet","kitee"], i:"kit + e = kite! The I now says its name."}
      ],
      // LEVEL 3: vowel teams + endings
      [
        S("rain","I like to play in the rain.","Vowel teams","A-I team: when two vowels go walking, the first one does the talking! r-AI-n."),
        S("play","Can you come out to play?","Vowel teams","A-Y says 'ay' at the END of a word: pl-AY."),
        S("feet","I have two feet.","Vowel teams","Double E says 'ee': f-EE-t."),
        S("boat","We rode in a boat.","Vowel teams","O-A team says 'oh': b-OA-t."),
        S("snow","The snow is cold.","Vowel teams","O-W can say 'oh' at the end: sn-OW."),
        S("green","Grass is green.","Vowel teams","G-R blend + EE: gr-EE-n."),
        S("train","The train goes choo choo.","Vowel teams","T-R blend + AI: tr-AI-n."),
        S("sleep","My cat likes to sleep.","Vowel teams","S-L blend + EE: sl-EE-p."),
        S("light","Turn on the light.","Vowel teams","I-G-H says 'I': l-IGH-t. The G and H are silent!"),
        S("night","The moon comes out at night.","Vowel teams","N-I-G-H-T. IGH says 'I.'"),
        S("beach","We found shells at the beach.","Vowel teams","E-A says 'ee', then CH: b-EA-ch."),
        S("jumping","She is jumping on the bed.","Endings","jump + ing = jumping."),
        S("played","We played tag at recess.","Endings","play + ed = played. ED means it already happened."),
        S("wished","I wished on a star.","Endings","wish + ed = wished. It sounds like 'wisht' but we write E-D!"),
        S("boxes","The boxes are heavy.","Endings","Words ending in X get E-S: box + es = boxes."),
        {t:"mc", k:"Which is right?", q:"Which word is spelled right?", c:["rain","rane","rayn","ran"], i:"The long A in the middle of a word is often A-I: rain."},
        {t:"mc", k:"Endings", q:"Which word means 'more than one fox'?", c:["foxes","foxs","foxxs","foxies"], i:"Words ending in X add E-S: foxes."}
      ],
      // LEVEL 4: r-controlled vowels + tricky sight words
      [
        S("bird","A bird sang in the tree.","Bossy R","I-R says 'er': b-IR-d."),
        S("park","Let's go to the park.","Bossy R","A-R says 'ar' like a pirate: p-AR-k."),
        S("storm","The storm was loud.","Bossy R","O-R says 'or': st-OR-m."),
        S("shirt","I have a pink shirt.","Bossy R","SH + IR: sh-IR-t."),
        S("turn","It is your turn.","Bossy R","U-R says 'er' too: t-UR-n."),
        S("because","I am happy because it is my birthday.","Tricky words","Be-cause: B-E-C-A-U-S-E. A tricky one, but you can do it!"),
        S("friend","You are my best friend.","Tricky words","F-R-I-E-N-D. Remember: I before E, and 'fri' + 'end' — a friend to the END!"),
        S("would","Would you like a snack?","Tricky words","W-O-U-L-D. The L is silent!"),
        S("could","I could see the stars.","Tricky words","C-O-U-L-D. Just like 'would' with a C."),
        S("were","We were at the zoo.","Tricky words","W-E-R-E. Short but tricky!"),
        S("again","Can we play again?","Tricky words","A-G-A-I-N."),
        S("people","Lots of people came to the show.","Tricky words","P-E-O-P-L-E. There's a sneaky O after the E."),
        S("before","Wash your hands before you eat.","Tricky words","be + fore = before."),
        S("around","The dog ran around the yard.","Tricky words","a + round = around."),
        S("little","The little kitten said meow.","Tricky words","Double T: L-I-T-T-L-E."),
        {t:"mc", k:"Which is right?", q:"Which word is spelled right?", c:["because","becuz","becaus","beacuse"], i:"B-E-C-A-U-S-E. Some people remember: Big Elephants Can Always Understand Small Elephants!"},
        {t:"mc", k:"Which is right?", q:"Which word is spelled right?", c:["friend","freind","frend","frind"], i:"F-R-I-E-N-D. A friend to the END!"}
      ]
    ]
  };
})();

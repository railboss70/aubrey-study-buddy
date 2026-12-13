// Science — Life Cycle of a Star
// Types: mc (first choice is correct; shuffled in app), tf, fill (a = accepted answers), match (p = [term, definition])
// k = topic tag used by the parent tracker
BANK.science = {
  name: "Science",
  title: "Life Cycle of a Star",
  icon: "⭐",
  levels: [
    // ---------- LEVEL 1: WARM-UP ----------
    [
      {t:"mc", k:"Star basics", q:"A giant ball of gas that releases energy is known as a…", c:["Star","Planet","Moon","Comet"], i:"Stars make energy deep in their cores and give it off as light and heat. Our Sun is a star!"},
      {t:"mc", k:"Star stages", q:"What is the FIRST stage in the life of every star?", c:["Nebula","Protostar","Red giant","White dwarf"], i:"Every star is born in a nebula, a giant cloud of gas and dust. Think of it as the star's 'new baby' stage."},
      {t:"mc", k:"Star stages", q:"A nebula is a…", c:["Cloud of gas and dust","Explosion of a star","Very dense, whitish-blue star","Group of stars in a stick-figure shape"], i:"Nebulae (more than one nebula) are the 'star nurseries' of space where new stars form."},
      {t:"tf", k:"Star basics", q:"Our Sun is a star.", a:true, i:"Yes! The Sun is an average-sized, main sequence star. It's just much closer to us than other stars."},
      {t:"mc", k:"HR Diagram", q:"The HR in HR Diagram stands for…", c:["Hertzsprung-Russell","Herbert-Russell","Hertz-Roman","Herschel-Redstrum"], i:"The diagram is named after two astronomers, Ejnar Hertzsprung and Henry Norris Russell, who each made versions of it."},
      {t:"mc", k:"Brightness", q:"The brightness of a star is known as its…", c:["Luminosity","Gravity","Nebula","Light-year"], i:"Luminosity means how much light a star actually gives off — its true brightness."},
      {t:"mc", k:"Distance", q:"Earth is a small piece of what galaxy?", c:["The Milky Way","Andromeda","The Big Dipper","Orion"], i:"Our solar system is one tiny part of the Milky Way galaxy, which has hundreds of billions of stars."},
      {t:"tf", k:"Black holes", q:"A black hole has gravity so strong that not even light can escape.", a:true, i:"That's why it looks black — no light can get out to reach our eyes."},
      {t:"mc", k:"Constellations", q:"A group of stars that forms a stick-figure shape in the sky is called a…", c:["Constellation","Galaxy","Nebula","Supernova"], i:"Constellations like Orion and the Big Dipper are patterns people have used for thousands of years to find their way."},
      {t:"mc", k:"Star stages", q:"A supernova is…", c:["The explosion of a star","A cloud of gas and dust","A small, cool, red star","A planet with rings"], i:"Only massive stars end with a supernova — one of the brightest events in the universe!"},
      {t:"tf", k:"Star stages", q:"A protostar comes BEFORE the main sequence stage.", a:true, i:"Order: nebula → protostar → main sequence. A protostar is a baby star still pulling in gas and getting hotter."},
      {t:"mc", k:"Distance", q:"A light-year is equal to about how many miles?", c:["6 trillion miles","6 million miles","6 thousand miles","6 billion miles"], i:"A light-year is how far light travels in one year — about 6 trillion miles! It measures distance, not time."},
      {t:"mc", k:"Star stages", q:"Which stage is a 'large, red, cool star'?", c:["Red giant","White dwarf","Nebula","Neutron star"], i:"When an average star like the Sun gets old, it swells up into a red giant."},
      {t:"tf", k:"Star stages", q:"A white dwarf is very dense and whitish-blue in color.", a:true, i:"A white dwarf is the hot leftover core of an average star — about the size of Earth but super heavy."},
      {t:"mc", k:"Brightness", q:"Measuring a star's brightness is known as…", c:["Magnitude","Gravity","Orbit","Luminosity"], i:"Magnitude is the number scale astronomers use to measure how bright a star is."},
      {t:"tf", k:"Distance", q:"A light-year measures time.", a:false, i:"Trick question! Even though it has 'year' in it, a light-year measures DISTANCE — how far light goes in a year."},
      {t:"mc", k:"Star stages", q:"Which star stage is the LAST one for our Sun?", c:["White dwarf","Supernova","Black hole","Neutron star"], i:"The Sun isn't big enough to explode. It will end as a white dwarf."}
    ],
    // ---------- LEVEL 2: EASY ----------
    [
      {t:"mc", k:"Star stages", q:"What comes right after the nebula stage?", c:["Protostar","Main sequence","Red giant","Supernova"], i:"Gravity pulls gas in the nebula together into a hot clump — a protostar."},
      {t:"mc", k:"Star stages", q:"An average-sized, yellow/orange star is in which stage?", c:["Main sequence","Red supergiant","White dwarf","Nebula"], i:"Main sequence is the 'adult' stage — the longest part of a star's life. Our Sun is here right now."},
      {t:"mc", k:"Star stages", q:"Which stage is a 'very large, red, cool star'?", c:["Red supergiant","Red giant","Main sequence","Protostar"], i:"Red SUPERgiant = VERY large. Red giant = large. Supergiants come from massive stars."},
      {t:"mc", k:"Star stages", q:"An extremely small and dense star left after a supernova is a…", c:["Neutron star","White dwarf","Red giant","Protostar"], i:"Neutron stars are so dense that a teaspoon of one would weigh billions of tons!"},
      {t:"mc", k:"Brightness", q:"How bright an object appears from Earth is called…", c:["Apparent magnitude","Absolute magnitude","Luminosity","Light-year"], i:"'Apparent' means how it APPEARS to us. A close dim star can look brighter than a far bright one."},
      {t:"fill", k:"Star basics", q:"A giant ball of gas that releases energy is known as a ______.", a:["star","a star"], i:"Stars release energy as light and heat."},
      {t:"fill", k:"Distance", q:"Earth is a small piece of the ______ galaxy.", a:["milky way","the milky way","milkyway"], i:"We live in the Milky Way galaxy."},
      {t:"tf", k:"Star stages", q:"Our Sun will someday explode in a supernova.", a:false, i:"False! The Sun is an average star. It will become a red giant, then a planetary nebula, then a white dwarf."},
      {t:"tf", k:"Star stages", q:"Massive stars have a red supergiant stage.", a:true, i:"Massive stars swell into red supergiants before exploding as supernovas."},
      {t:"mc", k:"Distance", q:"The closest star to our Sun is about how far away?", c:["4.2 light-years","4.2 miles","42 light-years","1 light-year"], i:"That star is Proxima Centauri. Even at 4.2 light-years, it's about 25 trillion miles away!"},
      {t:"match", k:"Star stages", q:"Match each stage to its description.", p:[["Nebula","Cloud of gas and dust"],["Supernova","Explosion of a star"],["Red giant","Large, red, cool star"],["Black dwarf","Left behind when a white dwarf cools down"]], i:"A black dwarf is what a white dwarf would become after cooling for a very, very long time."},
      {t:"mc", k:"Black holes", q:"Which of these is a black hole?", c:["A collapsed star where gravity is so strong not even light escapes","A cloud of gas and dust","A star that is cool and red","A group of stars in a pattern"], i:"Some of the most massive stars collapse into black holes after a supernova."},
      {t:"tf", k:"Star stages", q:"Both average stars and massive stars begin as a nebula.", a:true, i:"All stars start the same way: nebula → protostar → main sequence. Their size decides how they end."},
      {t:"mc", k:"HR Diagram", q:"Which of these is used to classify stars on the HR Diagram?", c:["Temperature","Number of planets","Age of the universe","Distance from the Moon"], i:"The HR Diagram compares stars by things like color, temperature, and luminosity (brightness)."},
      {t:"mc", k:"Star stages", q:"What does a white dwarf eventually cool into?", c:["Black dwarf","Black hole","Neutron star","Nebula"], i:"A black dwarf is a white dwarf that has cooled all the way down. It takes so long none may exist yet!"},
      {t:"fill", k:"Constellations", q:"A group of stars in stick-figure shapes are called ______.", a:["constellations","constellation"], i:"Constellations are star patterns, like Orion the Hunter."},
      {t:"mc", k:"Brightness", q:"Which word means the true brightness of a star (how much light it gives off)?", c:["Luminosity","Apparent magnitude","Constellation","Nebula"], i:"Luminosity is the star's real power output, no matter how far away it is."}
    ],
    // ---------- LEVEL 3: MEDIUM ----------
    [
      {t:"fill", k:"Star stages", q:"Stage 2 in every star's life, a baby star still forming, is called a ______.", a:["protostar","proto star","proto-star"], i:"PROTO means 'first.' A protostar is the first form of a star."},
      {t:"fill", k:"Star stages", q:"The longest, 'adult' stage of a star's life is the ______ stage.", a:["main sequence","main-sequence","mainsequence"], i:"Stars spend about 90% of their lives on the main sequence."},
      {t:"fill", k:"Brightness", q:"The brightness of a star is known as ______.", a:["luminosity"], i:"Memory trick: LUMINosity sounds like 'illuminate' — to light up."},
      {t:"fill", k:"Brightness", q:"Measuring a star's brightness is known as ______.", a:["magnitude"], i:"Magnitude is the measurement scale. Apparent and absolute magnitude are two kinds."},
      {t:"fill", k:"HR Diagram", q:"The HR Diagram is named for Hertzsprung and ______.", a:["russell","russel"], i:"Hertzsprung-Russell — two astronomers from Denmark and the United States."},
      {t:"match", k:"Star stages", q:"Match each stage to its description.", p:[["Neutron star","Extremely small and dense star"],["White dwarf","Very dense, whitish-blue in color"],["Main sequence","Average-sized star, yellow/orange in color"],["Red supergiant","Very large, red, cool star"]], i:"Tip: 'super' = VERY large. White dwarfs are whitish-blue because they are still very hot."},
      {t:"mc", k:"Star stages", q:"Put the AVERAGE star stages in order:", c:["Nebula → Protostar → Main sequence → Red giant → Planetary nebula → White dwarf","Nebula → Protostar → Main sequence → Red supergiant → Supernova → Neutron star","Protostar → Nebula → Red giant → Main sequence → White dwarf → Planetary nebula","Nebula → Main sequence → Protostar → Red giant → White dwarf → Planetary nebula"], i:"Average star: new baby (nebula), kid (protostar), adult (main sequence), grandpa (red giant), planetary nebula, white dwarf."},
      {t:"mc", k:"Star stages", q:"Put the MASSIVE star stages in order:", c:["Nebula → Protostar → Main sequence → Red supergiant → Supernova → Neutron star or black hole","Nebula → Protostar → Main sequence → Red giant → Planetary nebula → White dwarf","Nebula → Red supergiant → Protostar → Main sequence → Supernova → Neutron star","Protostar → Nebula → Main sequence → Supernova → Red supergiant → Black hole"], i:"Massive stars live fast and end with a BANG: supergiant → supernova → neutron star or black hole."},
      {t:"mc", k:"Star stages", q:"After our Sun becomes a red giant, what comes next?", c:["Planetary nebula","Supernova","Neutron star","Protostar"], i:"The Sun's outer layers will drift off into a glowing shell called a planetary nebula, leaving a white dwarf behind."},
      {t:"tf", k:"Star stages", q:"A planetary nebula has something to do with planets forming.", a:false, i:"Tricky name! Early astronomers thought they looked like planets in their telescopes. It's really the puffed-off outer layers of a dying average star."},
      {t:"mc", k:"Brightness", q:"Star A looks brighter than Star B from Earth. Which word describes how bright they LOOK?", c:["Apparent magnitude","Absolute magnitude","Light-year","Main sequence"], i:"Apparent = how it appears from Earth. A star can look bright just because it's close."},
      {t:"fill", k:"Distance", q:"A light-year is equal to about ______ trillion miles. (type a number)", a:["6","six","5.88","5.9"], i:"About 6 trillion miles — light travels about 186,000 miles every second!"},
      {t:"fill", k:"Distance", q:"The closest star to our Sun is about ______ light-years away. (type a number)", a:["4.2","4.24","4.3"], i:"Proxima Centauri is about 4.2 light-years away."},
      {t:"tf", k:"Black holes", q:"A neutron star and a black hole can both form after a supernova.", a:true, i:"After a massive star explodes, the core becomes a neutron star — or if it's massive enough, a black hole."},
      {t:"mc", k:"HR Diagram", q:"Which list shows things used to classify stars on the HR Diagram?", c:["Color, temperature, and luminosity","Shape, age, and number of moons","Distance from Earth, orbit, and gravity","Planets, comets, and asteroids"], i:"On the HR Diagram, hot stars are blue-white and cool stars are red. Brighter stars are higher up."},
      {t:"mc", k:"Black holes", q:"Why can't we see a black hole directly?", c:["Its gravity is so strong that light can't escape","It is too far away","It is hidden behind the Sun","It only comes out at night"], i:"Scientists find black holes by watching how they pull on nearby stars and gas."},
      {t:"mc", k:"Star stages", q:"Which pair of stages happens ONLY to massive stars?", c:["Red supergiant and supernova","Nebula and protostar","Red giant and white dwarf","Protostar and main sequence"], i:"Average stars get red giants and white dwarfs. Massive stars get supergiants and supernovas."}
    ],
    // ---------- LEVEL 4: BOSS ----------
    [
      {t:"fill", k:"Star stages", q:"Our Sun's life cycle will follow these stages: red giant → ______ → white dwarf.", a:["planetary nebula","planetary nebulae"], i:"Red giant → planetary nebula → white dwarf. The planetary nebula is the shell of gas the Sun puffs off."},
      {t:"fill", k:"Star stages", q:"A massive star's red supergiant explodes in a ______.", a:["supernova","super nova"], i:"A supernova can briefly outshine an entire galaxy!"},
      {t:"fill", k:"Star stages", q:"An extremely small and dense star left behind after a supernova is a ______ star.", a:["neutron"], i:"Neutron stars are only about 12 miles across but heavier than our Sun."},
      {t:"fill", k:"Black holes", q:"Finish the definition: A black hole is a place in space where gravity pulls so hard that not even ______ can escape.", a:["light"], i:"Nothing travels faster than light — so if light can't escape, nothing can."},
      {t:"fill", k:"Brightness", q:"How bright an object appears from Earth is known as ______ magnitude.", a:["apparent"], i:"APParent = how it APPears."},
      {t:"fill", k:"Constellations", q:"Orion and the Big Dipper are examples of ______.", a:["constellations","constellation"], i:"Constellations are groups of stars that form stick-figure shapes."},
      {t:"match", k:"Star stages", q:"Match each term to its definition.", p:[["Black hole","Collapsed star, extremely dense"],["Black dwarf","Left behind when a white dwarf cools down"],["Nebulae","Clouds of gas and dust"],["Neutron star","Extremely small and dense star"],["Supernova","Explosion of a star"]], i:"Watch the 'black' twins: a black HOLE is a collapsed massive star; a black DWARF is a cooled-off white dwarf."},
      {t:"match", k:"Brightness", q:"Match each word to its meaning.", p:[["Luminosity","The brightness of a star"],["Magnitude","Measuring a star's brightness"],["Apparent magnitude","How bright a star looks from Earth"],["Light-year","Distance light travels in a year"]], i:"Luminosity is the brightness itself; magnitude is how we measure it."},
      {t:"mc", k:"Brightness", q:"A dim star that is very close to Earth can look brighter than a powerful star far away. This shows the difference between…", c:["Apparent magnitude and luminosity","Nebula and protostar","Red giant and red supergiant","Constellation and galaxy"], i:"How bright it LOOKS (apparent magnitude) depends on distance. How bright it REALLY is (luminosity) doesn't."},
      {t:"mc", k:"Star stages", q:"A star is very large, red, and cool, and it will soon explode. Which stage is it in?", c:["Red supergiant","Red giant","White dwarf","Main sequence"], i:"Only red SUPERgiants explode as supernovas. Red giants (average stars) become planetary nebulas instead."},
      {t:"mc", k:"Star stages", q:"Which statement is TRUE?", c:["The size (mass) of a star decides how its life ends","All stars end as black holes","Average stars become neutron stars","Massive stars end as white dwarfs"], i:"Average stars → white dwarf. Massive stars → neutron star or black hole."},
      {t:"tf", k:"Distance", q:"If a star is 100 light-years away, the light we see tonight left that star 100 years ago.", a:true, i:"Looking at stars is like looking back in time! Light needs a year to travel each light-year."},
      {t:"mc", k:"Star stages", q:"Which comes LAST for a massive star?", c:["Neutron star or black hole","Red supergiant","Main sequence","Protostar"], i:"Massive star order: nebula, protostar, main sequence, red supergiant, supernova, neutron star or black hole."},
      {t:"mc", k:"Star stages", q:"What is the 4th stage for an AVERAGE star?", c:["Red giant","Main sequence","Planetary nebula","White dwarf"], i:"1 nebula, 2 protostar, 3 main sequence, 4 red giant, 5 planetary nebula, 6 white dwarf."},
      {t:"mc", k:"Star stages", q:"What is the 5th stage for a MASSIVE star?", c:["Supernova","Red supergiant","Neutron star","Main sequence"], i:"1 nebula, 2 protostar, 3 main sequence, 4 red supergiant, 5 supernova, 6 neutron star or black hole."},
      {t:"fill", k:"HR Diagram", q:"HR Diagram stands for the ______-Russell Diagram.", a:["hertzsprung","hertzsprung's","hertsprung","hertzsprung russell"], i:"Hertzsprung is tricky to spell: H-E-R-T-Z-S-P-R-U-N-G."},
      {t:"tf", k:"Star stages", q:"A white dwarf and a black dwarf are the same thing.", a:false, i:"A white dwarf is still hot and glowing. A black dwarf is what's left after it cools completely."}
    ]
  ]
};

// ELA — Prepositions, Prepositional Phrases, Subjects & Predicates, Sentence Types
BANK.ela = {
  name: "ELA",
  title: "Grammar: Prepositions, Subjects & Sentences",
  icon: "✏️",
  levels: [
    // ---------- LEVEL 1: WARM-UP ----------
    [
      {t:"mc", k:"Prepositions", q:"Which word is a preposition?", c:["under","jump","happy","quickly"], i:"Prepositions show where or when something is: under, over, in, on, beside, after, during…"},
      {t:"mc", k:"Prepositions", q:"Which of these words is a preposition?", c:["between","kitten","soft","run"], i:"Trick: a preposition is anything a kitten can do with a box — in the box, on the box, under the box, between the boxes!"},
      {t:"mc", k:"Prepositions", q:"Find the preposition: The puppy hid under the bed.", c:["under","puppy","hid","bed"], i:"'Under' tells WHERE the puppy hid."},
      {t:"mc", k:"Prepositions", q:"Find the preposition: We ate popcorn during the movie.", c:["during","ate","popcorn","movie"], i:"Some prepositions tell WHEN: during, after, before, until."},
      {t:"mc", k:"Subjects & predicates", q:"The SUBJECT of a sentence tells…", c:["Who or what the sentence is about","What the subject does","Where something happens","How many there are"], i:"Subject = WHO or WHAT. Predicate = what the subject DOES or IS."},
      {t:"mc", k:"Subjects & predicates", q:"The PREDICATE of a sentence tells…", c:["What the subject does or is","Who the sentence is about","The name of a place","The title of a book"], i:"The predicate always has the verb in it."},
      {t:"mc", k:"Subjects & predicates", q:"What is the subject? The kitten chased the yarn.", c:["The kitten","chased","the yarn","chased the yarn"], i:"Who chased? The kitten! That's the subject."},
      {t:"mc", k:"Subjects & predicates", q:"What is the predicate? Aubrey studied for her test.", c:["studied for her test","Aubrey","her test","for"], i:"What did Aubrey do? She studied for her test — that's the predicate."},
      {t:"mc", k:"Sentence types", q:"Which is a COMPLETE sentence?", c:["My dog loves treats.","Loves treats.","My fluffy dog.","Because my dog."], i:"A complete sentence has a subject AND a predicate and expresses a complete thought."},
      {t:"mc", k:"Sentence types", q:"A sentence FRAGMENT is…", c:["An incomplete sentence missing a subject, a verb, or a complete thought","Two sentences smashed together","A sentence with a preposition","A very long sentence"], i:"Fragments are only a PIECE of a sentence."},
      {t:"mc", k:"Sentence types", q:"A RUN-ON sentence is…", c:["Two or more sentences joined without correct punctuation","A sentence missing a subject","A sentence with only one word","A question"], i:"Run-ons keep 'running' when they should stop or use a comma + and/but/or."},
      {t:"tf", k:"Sentence types", q:"'Running down the hallway.' is a complete sentence.", a:false, i:"It's a fragment — WHO was running? There's no subject."},
      {t:"tf", k:"Sentence types", q:"'The cat slept.' is a complete sentence.", a:true, i:"Short but complete! Subject: The cat. Predicate: slept."},
      {t:"mc", k:"Prepositional phrases", q:"Which is a prepositional phrase?", c:["in the backyard","the happy puppy","ran very fast","and then"], i:"A prepositional phrase starts with a preposition and ends with a noun: IN the BACKYARD."},
      {t:"tf", k:"Prepositions", q:"'Beside' is a preposition.", a:true, i:"Beside tells where: The dog sat beside me."},
      {t:"mc", k:"Sentence types", q:"A COMPOUND sentence is…", c:["Two complete sentences joined with a comma and a word like and, but, or so","A sentence missing its verb","A sentence with two prepositions","Any sentence that is very short"], i:"FANBOYS join compound sentences: For, And, Nor, But, Or, Yet, So."},
      {t:"mc", k:"Prepositions", q:"Find the preposition: The bird flew over the house.", c:["over","bird","flew","house"], i:"'Over' tells where the bird flew."}
    ],
    // ---------- LEVEL 2: EASY ----------
    [
      {t:"mc", k:"Prepositional phrases", q:"Find the prepositional phrase: The cookies are in the jar.", c:["in the jar","The cookies","are in","the cookies are"], i:"Preposition (in) + object (jar) = in the jar."},
      {t:"mc", k:"Prepositional phrases", q:"Find the prepositional phrase: After lunch, we played soccer.", c:["After lunch","we played","played soccer","we played soccer"], i:"Prepositional phrases can start a sentence too!"},
      {t:"mc", k:"Prepositional phrases", q:"In 'across the street,' what is the OBJECT of the preposition?", c:["street","across","the","across the"], i:"The object of the preposition is the noun or pronoun at the end of the phrase."},
      {t:"mc", k:"Subjects & predicates", q:"What is the complete subject? The little brown puppy barked loudly.", c:["The little brown puppy","puppy","barked loudly","barked"], i:"The COMPLETE subject includes all the describing words: The little brown puppy."},
      {t:"mc", k:"Subjects & predicates", q:"What is the SIMPLE subject? The little brown puppy barked loudly.", c:["puppy","The little brown puppy","barked","little"], i:"The SIMPLE subject is just the main noun: puppy."},
      {t:"mc", k:"Subjects & predicates", q:"What is the SIMPLE predicate? My best friend sings in the choir.", c:["sings","sings in the choir","friend","in the choir"], i:"The SIMPLE predicate is just the verb."},
      {t:"mc", k:"Sentence types", q:"What kind of sentence is this? Because it was raining.", c:["Fragment","Complete","Run-on","Compound"], i:"'Because it was raining' leaves you hanging — what happened because it was raining?"},
      {t:"mc", k:"Sentence types", q:"What kind of sentence is this? I like pizza my brother likes tacos.", c:["Run-on","Fragment","Complete","Compound"], i:"Two complete thoughts with no punctuation. Fix it: I like pizza, but my brother likes tacos."},
      {t:"mc", k:"Sentence types", q:"What kind of sentence is this? I like pizza, but my brother likes tacos.", c:["Compound","Run-on","Fragment","Complete but not compound"], i:"Two complete sentences joined by a comma + 'but' = compound."},
      {t:"mc", k:"Sentence types", q:"What kind of sentence is this? The fluffy white kitten.", c:["Fragment","Complete","Run-on","Compound"], i:"It has a subject but no verb. What did the kitten DO?"},
      {t:"tf", k:"Sentence types", q:"A compound sentence can use a semicolon (;) to join two complete sentences.", a:true, i:"Example: It was late; we went home."},
      {t:"fill", k:"Prepositions", q:"Type the preposition: The ball rolled behind the couch.", a:["behind"], i:"'Behind' tells where the ball rolled."},
      {t:"fill", k:"Subjects & predicates", q:"Type the simple subject: The teacher handed out the tests.", a:["teacher"], i:"Who handed out the tests? The teacher."},
      {t:"match", k:"Sentence types", q:"Match each sentence type to its example.", p:[["Complete","The dog barked."],["Fragment","Under the big oak tree."],["Run-on","The dog barked it was loud."],["Compound","The dog barked, and the cat ran."]], i:"Look for: subject + verb (complete), missing part (fragment), no punctuation (run-on), comma + FANBOYS (compound)."},
      {t:"mc", k:"Prepositions", q:"Which list has ONLY prepositions?", c:["on, with, near, through","on, cat, near, sing","jump, run, swim, hop","big, small, tall, short"], i:"Prepositions connect a noun to the rest of the sentence: on, with, near, through, from, to…"},
      {t:"tf", k:"Prepositional phrases", q:"A prepositional phrase can be the subject of a sentence.", a:false, i:"The subject is NEVER inside a prepositional phrase. In 'One of the dogs barked,' the subject is 'One,' not 'dogs.'"},
      {t:"mc", k:"Sentence types", q:"Which word is one of the FANBOYS used in compound sentences?", c:["so","because","when","under"], i:"FANBOYS: For, And, Nor, But, Or, Yet, So."}
    ],
    // ---------- LEVEL 3: MEDIUM ----------
    [
      {t:"fill", k:"Prepositional phrases", q:"Type the prepositional phrase: My cat sleeps on my pillow.", a:["on my pillow"], i:"on (preposition) + my pillow (object with its describing word)."},
      {t:"fill", k:"Prepositional phrases", q:"Type the OBJECT of the preposition: The dog ran through the mud.", a:["mud","the mud"], i:"Through what? The mud! That's the object."},
      {t:"fill", k:"Subjects & predicates", q:"Type the complete predicate: The students cheered for their team.", a:["cheered for their team"], i:"Everything that tells what the students did: cheered for their team."},
      {t:"fill", k:"Subjects & predicates", q:"Type the simple predicate (the verb): Aubrey's puppy wagged its tail happily.", a:["wagged"], i:"The verb is the action word: wagged."},
      {t:"mc", k:"Subjects & predicates", q:"What is the simple subject? One of the kittens is sleeping.", c:["One","kittens","sleeping","is"], i:"Tricky! 'of the kittens' is a prepositional phrase, and the subject is never in one. The subject is 'One.'"},
      {t:"mc", k:"Subjects & predicates", q:"What is the simple subject? The box of crayons is on the desk.", c:["box","crayons","desk","on"], i:"Cross out 'of crayons' (prepositional phrase). What is on the desk? The box."},
      {t:"mc", k:"Subjects & predicates", q:"Which sentence has a COMPOUND SUBJECT?", c:["Aubrey and her dad went fishing.","Aubrey went fishing and caught a fish.","Aubrey went fishing.","Aubrey went fishing, and she had fun."], i:"Compound subject = two subjects sharing one predicate: Aubrey AND her dad."},
      {t:"mc", k:"Subjects & predicates", q:"Which sentence has a COMPOUND PREDICATE?", c:["The puppy jumped and barked.","The puppy and kitten played.","The puppy barked, and the kitten hissed.","The puppy in the yard."], i:"Compound predicate = one subject doing two things: jumped AND barked."},
      {t:"mc", k:"Sentence types", q:"Which is a run-on sentence?", c:["We went to the park, we played tag.","We went to the park and played tag.","We went to the park, and we played tag.","We went to the park."], i:"A comma alone can't join two sentences — that's a run-on called a comma splice. Add 'and' or use a period."},
      {t:"mc", k:"Sentence types", q:"Which is a fragment?", c:["Since the bus was late.","The bus was late.","The bus was late, so we walked.","The bus was late; we walked."], i:"'Since…' needs another part to finish the thought."},
      {t:"mc", k:"Sentence types", q:"How can you fix this run-on? It snowed all night school was canceled.", c:["It snowed all night, so school was canceled.","It snowed all night school, was canceled.","It snowed, all night school was canceled.","Snowed all night school canceled."], i:"Add a comma + FANBOYS word (so), or split it into two sentences."},
      {t:"mc", k:"Sentence types", q:"'Aubrey and her friend went to the mall and bought shoes.' What type is it?", c:["Complete (not compound)","Compound","Run-on","Fragment"], i:"It has a compound subject and compound predicate, but only ONE complete thought — so it is NOT a compound sentence."},
      {t:"match", k:"Grammar terms", q:"Match each term to its meaning.", p:[["Preposition","Word that shows where or when (in, on, after)"],["Object of the preposition","Noun at the end of a prepositional phrase"],["Simple subject","The main noun the sentence is about"],["Simple predicate","The main verb"]], i:"Prepositional phrase = preposition + object."},
      {t:"mc", k:"Prepositional phrases", q:"How many prepositional phrases? The cat on the porch looked at the bird in the tree.", c:["3","2","1","4"], i:"on the porch, at the bird, in the tree = 3!"},
      {t:"tf", k:"Sentence types", q:"A sentence can be very short and still be complete.", a:true, i:"'Dogs bark.' is complete: subject (Dogs) + predicate (bark)."},
      {t:"tf", k:"Sentence types", q:"A group of words can be very long and still be a fragment.", a:true, i:"True! A long group of words with no main verb is still a fragment. Example: 'The huge, fluffy, golden puppy with the red collar from next door.' Length doesn't decide it."},
      {t:"fill", k:"Prepositions", q:"Type the TWO prepositions, separated by a space: We walked to the store after school.", a:["to after","to, after","after to","to and after"], i:"to the store, after school — two prepositional phrases."}
    ],
    // ---------- LEVEL 4: BOSS ----------
    [
      {t:"fill", k:"Subjects & predicates", q:"Type the simple subject: Each of the students in my class has a laptop.", a:["each"], i:"Cross out 'of the students' and 'in my class.' Who has a laptop? Each."},
      {t:"fill", k:"Prepositional phrases", q:"Type the prepositional phrase that tells WHEN: Before dinner, the dogs napped by the fire.", a:["before dinner"], i:"'Before dinner' tells when; 'by the fire' tells where."},
      {t:"fill", k:"Sentence types", q:"Type the sentence type (complete, fragment, run-on, or compound): Whenever my dog sees a squirrel.", a:["fragment"], i:"'Whenever…' starts a thought it never finishes."},
      {t:"fill", k:"Sentence types", q:"Type the sentence type (complete, fragment, run-on, or compound): My kitten is tiny, but she is brave.", a:["compound"], i:"Two complete sentences + comma + 'but' = compound."},
      {t:"fill", k:"Sentence types", q:"Type the sentence type (complete, fragment, run-on, or compound): The game ended we went home.", a:["run-on","run on","runon"], i:"Two complete thoughts with no punctuation or joining word."},
      {t:"fill", k:"Sentence types", q:"Type the sentence type (complete, fragment, run-on, or compound): Under the table in the kitchen sat a sleepy puppy.", a:["complete"], i:"Sneaky! It starts with prepositional phrases, but it has a subject (puppy) and a verb (sat). It's complete."},
      {t:"mc", k:"Subjects & predicates", q:"What is the complete subject? Under the bridge lived a grumpy troll.", c:["a grumpy troll","Under the bridge","lived","the bridge"], i:"When a sentence is flipped, ask 'Who lived?' A grumpy troll. The subject comes after the verb here."},
      {t:"mc", k:"Sentence types", q:"Which sentence is correctly written as COMPOUND?", c:["I studied hard, so I passed the test.","I studied hard so I passed the test it was easy.","I studied hard, I passed the test.","Studied hard and passed."], i:"Comma + FANBOYS between two complete sentences."},
      {t:"mc", k:"Sentence types", q:"Which is NOT a run-on?", c:["The dog barked; the mailman ran.","The dog barked the mailman ran.","The dog barked, the mailman ran.","The dog barked the mailman ran away fast he was scared."], i:"A semicolon correctly joins two complete sentences."},
      {t:"mc", k:"Prepositions", q:"In which sentence is 'up' used as a preposition?", c:["The cat climbed up the tree.","Please pick it up.","Time is up!","She woke up early."], i:"A preposition needs an object. 'Up the tree' has one (tree). In the others, 'up' has no object."},
      {t:"mc", k:"Subjects & predicates", q:"Find the simple subject: Here are the cookies for the bake sale.", c:["cookies","Here","bake sale","are"], i:"In 'Here are…' sentences, the subject comes after the verb. What are here? The cookies."},
      {t:"match", k:"Sentence types", q:"Match each sentence to its type.", p:[["Walking to school in the rain.","Fragment"],["I love dogs, and I love cats.","Compound"],["I love dogs I love cats.","Run-on"],["My dog and my cat love me.","Complete"]], i:"Compound subjects (dog and cat) don't make a sentence compound — it needs two complete sentences."},
      {t:"mc", k:"Sentence types", q:"How should you fix this fragment? After the game ended.", c:["After the game ended, we got ice cream.","After the game. Ended.","The game after ended.","After, the game ended, and."], i:"Add a complete thought to finish what 'After…' started."},
      {t:"mc", k:"Prepositional phrases", q:"Which sentence has a prepositional phrase that describes a NOUN?", c:["The girl with the blue backpack is Aubrey.","Aubrey ran quickly.","Aubrey is smart.","Aubrey laughed."], i:"'with the blue backpack' tells WHICH girl — it describes the noun 'girl.'"},
      {t:"tf", k:"Subjects & predicates", q:"In a command like 'Feed the dog,' the subject is 'you' (understood).", a:true, i:"Commands have a hidden subject: (You) feed the dog."},
      {t:"mc", k:"Sentence types", q:"Which group of words is a COMPLETE sentence?", c:["Stop!","When the bell rings.","The tall girl in the front row.","Because I said so."], i:"'Stop!' is a command with a hidden subject (you) — that makes it complete."},
      {t:"fill", k:"Subjects & predicates", q:"Type the complete predicate: My grandma and I baked cookies on Saturday.", a:["baked cookies on saturday"], i:"Everything after the subject that tells what they did."}
    ]
  ]
};

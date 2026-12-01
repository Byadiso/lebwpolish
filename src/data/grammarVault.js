export const GRAMMAR_VAULT = [
  { 
    id: 'Genders', label: 'Basics', icon: "[icon:sparkles]",
    difficulty: 'B1 Foundation',
    concept: "The Gender Trio",
    lesson: "Gender is the 'DNA' of Polish. Every noun, adjective, and past-tense verb must align with this identity to maintain structural integrity.",
    memory: "Think of Polish nouns as having a 'personality type'. The noun's last letter is its ID card — consonants often suggest masculine, -a often feminine, and -o/-e/-ę often neuter, with exceptions. The adjective is a chameleon that must match.",
    sections: [
      { title: "Masculine", content: "Often ends in a consonant; exceptions include mężczyzna and kolega. Adjectives take -y / -i.", ex: "Nowy projekt (New project)" },
      { title: "Feminine", content: "Often ends in -a; exceptions include noc, rzecz and mysz. Adjectives take -a.", ex: "Wielka szansa (Great chance)" },
      { title: "Neuter", content: "Ends in -o, -e, -ę. Adjectives take -e.", ex: "Dobre życie (Good life)" }
    ],
    mistake: { wrong: "Młody dziecko", explanation: "Dziecko ends in -o → it's neuter. The adjective must take the neuter ending -e, not masculine -y." },
    challenge: {
        q: "Select the correct phrase for 'A young child' (Child = Dziecko, Young = Młody)",
        options: ["Młody dziecko", "Młoda dziecko", "Młode dziecko"],
        correct: "Młode dziecko",
        why: "Dziecko ends in -o, making it neuter. Neuter adjectives must use the -e ending: Młode."
    },
    tip: "The last letter is a useful first clue to gender, but learn common exceptions: mężczyzna is masculine and pani is feminine. Check a dictionary when unsure."
  },
  { 
    id: 'Aspects', label: 'B1 Core', icon: "[icon:clock]",
    difficulty: 'B1 Essential',
    concept: "Aspect: Done vs. Doing",
    lesson: "In B1, verbs come in pairs. 'Imperfective' for habits/processes, and 'Perfective' for a single, completed strike of action.",
    memory: "Imperfective = a film playing on screen (ongoing). Perfective = a photograph of the finished result. Ask yourself: am I describing a movie or a snapshot?",
    sections: [
      { title: "Imperfective (Robić)", content: "Focus on the duration or repetition.", ex: "Robiłem obiad (I was making dinner)" },
      { title: "Perfective (Zrobić)", content: "Focus on the finished result.", ex: "Zrobiłem obiad (Dinner is done)" }
    ],
    mistake: { wrong: "Pisałem raport (when the report is done)", explanation: "Pisałem focuses on the activity without asserting whether it was completed. To say it's finished and ready, use the perfective Napisałem." },
    challenge: {
        q: "You finished writing a report and it's ready to send. Which verb do you use?",
        options: ["Pisałem raport", "Napisałem raport"],
        correct: "Napisałem raport",
        why: "Napisałem is perfective — it conveys a completed result. Pisałem describes the activity without asserting its completion."
    },
    tip: "If you can say 'I finished it', you almost always need the Perfective (usually with a prefix like za-, z-, na-)."
  },
  { 
    id: 'Cases_1', label: 'Syntax', icon: "[icon:target]",
    difficulty: 'B1 Essential',
    concept: "Biernik (The Target)",
    lesson: "The Accusative case transforms the 'Object' of your action. It is the most frequent transition in daily Polish.",
    memory: "Think of Accusative as 'the target in your crosshairs.' The action hits the object, and the feminine -a takes the hit, changing to -ę. Adjectives follow suit with -ą.",
    sections: [
      { title: "Feminine Shift", content: "Many feminine nouns ending in -a take -ę; pani takes -ą.", ex: "Kawa ➔ Piję kawę" },
      { title: "Masculine Inanimate", content: "Physical objects usually remain unchanged.", ex: "Kupuję komputer" }
    ],
    mistake: { wrong: "Widzę piękna kobieta", explanation: "Both the noun (kobieta → kobietę) and the adjective (piękna → piękną) must shift to accusative. Leaving them in nominative is the #1 learner error." },
    challenge: {
        q: "Translate: 'I see a beautiful woman' (Woman = Kobieta, Beautiful = Piękna)",
        options: ["Widzę piękna kobieta", "Widzę piękną kobietę", "Widzę pięknej kobiecie"],
        correct: "Widzę piękną kobietę",
        why: "Both noun and adjective are accusative targets. Kobieta → kobietę, Piękna → piękną. The -ą adjective ending and -ę noun ending must move together."
    },
    tip: "B1 precision requires matching the adjective (-ą) with the noun (-ę)."
  },
  { 
    id: 'Negation', label: 'Logic', icon: "[icon:warning]",
    difficulty: 'B1 Essential',
    concept: "The Genitive Trap",
    lesson: "A simple 'Nie' (Negation) is a powerful force that pulls objects from the Accusative into the Genitive case.",
    memory: "NIE acts like a magnet that pulls the object one case 'further away'. Accusative becomes Genitive. Think: when something disappears (negation), it recedes into Genitive.",
    sections: [
      { title: "Positive", content: "Uses Accusative (Biernik).", ex: "Mam czas" },
      { title: "Negative", content: "Forces Genitive (Dopełniacz).", ex: "Nie mam czasu" }
    ],
    mistake: { wrong: "Nie mam auto", explanation: "After NIE, the accusative object auto must shift to genitive. Auto (neuter) → auta in genitive. Leaving it as auto is accusative — incorrect after negation." },
    challenge: {
        q: "How do you say 'I don't have a car' (Car = Auto)?",
        options: ["Nie mam auto", "Nie mam auta", "Nie mam autu"],
        correct: "Nie mam auta",
        why: "Negating mam changes its accusative object to genitive. Auto is neuter; the genitive of neuter nouns ending in -o replaces it with -a: auta."
    },
    tip: "Negation normally changes an accusative direct object to genitive, not every noun."
  },
  {
    id: 'Genitive', label: 'Possession', icon: "[icon:lock]",
    difficulty: 'B1 Foundation',
    concept: "Dopełniacz (The Possessive)",
    lesson: "Genitive is the case of 'of' — it expresses possession, origin, and absence. It also follows critical prepositions: do, bez, dla, z, od, u.",
    memory: "The English word 'of' is almost always Genitive in Polish. 'A cup of coffee' = filiżanka kawy. Ownership = Genitive. Absence = Genitive. Prepositions do/bez/dla = always Genitive.",
    sections: [
      { title: "Possession", content: "Replaces 'apostrophe-s'. Masculine singular may take -a or -u; feminine forms often take -y/-i.", ex: "Samochód brata (Brother's car)" },
      { title: "Prepositions", content: "Do (to/of), Bez (without), Dla (for), Z (from).", ex: "Idę do sklepu / Kawa bez cukru" },
      { title: "Quantities", content: "Used after numbers 5+ and words like dużo, mało, trochę.", ex: "Dużo czasu / Pięć minut" }
    ],
    mistake: { wrong: "Idę do sklep", explanation: "Do always requires Genitive. Sklep (masc.) → sklepu in genitive. Never use nominative after do." },
    challenge: {
        q: "How do you say 'I am going to the shop' (Shop = Sklep)?",
        options: ["Idę do sklep", "Idę do sklepu", "Idę do sklepie"],
        correct: "Idę do sklepu",
        why: "Do always triggers Genitive. Masculine nouns like sklep take the -u ending in genitive: sklepu."
    },
    tip: "Memorize the prepositions that trigger Genitive: do, bez, dla, z, od, u, koło, obok, podczas."
  },
  {
    id: 'Dative', label: 'Recipients', icon: "[icon:gift]",
    difficulty: 'B1 Advanced',
    concept: "Celownik (The Giver)",
    lesson: "Dative marks the indirect object — the recipient of an action. It is also the case behind the 'podoba mi się' construction, the #1 B1 exam trap.",
    memory: "Celownik = 'Celować' (to aim at someone). You are 'directing' something towards a recipient. In English: 'to/for someone'. The personal pronouns (mi, ci, mu, jej) are its shorthand forms.",
    sections: [
      { title: "Recipient", content: "Marks who receives something. Many masculine nouns take -owi, neuter nouns usually -u; feminine endings vary.", ex: "Dałem książkę bratu (I gave a book to my brother)" },
      { title: "Podoba mi się", content: "Literally 'It pleases to me.' The thing you like is the subject, not you.", ex: "Podoba mi się ten film (I like this film)" },
      { title: "Pronouns", content: "Mnie/Mi (me), Tobie/Ci (you), Jemu/Mu (him), Jej (her).", ex: "To mi nie odpowiada (That doesn't suit me)" }
    ],
    mistake: { wrong: "Podobam mi się ten film", explanation: "Use Podoba mi się ten film. The film is the subject, so the verb is podoba, not podobam. Lubię ten film is also correct." },
    challenge: {
        q: "How do you say 'Do you like this song?' using the podoba construction? (Song = Piosenka)",
        options: ["Lubisz tę piosenkę?", "Podoba ci się ta piosenka?", "Podobasz ci tę piosenkę?"],
        correct: "Podoba ci się ta piosenka?",
        why: "Podoba ci się = 'it pleases to you'. The song (ta piosenka) is nominative subject. Ci is dative 'to you'. The verb agrees with piosenka, not with 'you'."
    },
    tip: "'Podoba mi się' is singular. 'Podobają mi się' is plural (for multiple things you like). This agreement is tested heavily."
  },
  { 
    id: 'Conditional', label: 'Hypotheticals', icon: "[icon:sparkles]",
    difficulty: 'B1 Advanced',
    concept: "Tryb Przypuszczający",
    lesson: "The marker '-by' is the 'magic particle' of Polish. It allows you to exit reality and enter the realm of possibility, politeness, and dreams.",
    memory: "The -by particle is like a 'dream mode' switch. Past tense form + by + person ending = 'would do'. Chciałbym = I would want. Gdybym = If I were. Learn these two structures cold.",
    sections: [
      { title: "The Formula", content: "Past-tense base + by + person ending.", ex: "Zrobiłbym (I would do)" },
      { title: "Polite Requests", content: "Softens a command into a suggestion.", ex: "Chciałabym kawę (I would like a coffee)" },
      { title: "If... Then...", content: "Essential for hypothetical logic.", ex: "Gdybym był bogaty... (If I were rich...)" }
    ],
    mistake: { wrong: "Poszedłbym (said by a woman)", explanation: "The conditional encodes gender through the past tense base. A woman uses poszłabym (feminine past poszła + by + m). Using the masculine form poszedłbym is a grammatical gender error." },
    challenge: {
        q: "How would a woman say 'I would go' (to go = pójść)?",
        options: ["Poszedłbym", "Poszłabym", "Poszłybyśmy"],
        correct: "Poszłabym",
        why: "The conditional uses the past tense base. Feminine singular past of pójść is poszła → add by + m for first person: poszłabym. Gender must match the speaker."
    },
    tip: "The '-by' particle usually attaches to the 3rd person past tense form. Precision in gender is mandatory here."
  },
  { 
    id: 'Instrumental', label: 'Identity', icon: "[icon:sparkles]",
    difficulty: 'B1 Essential',
    concept: "Narzędnik (The Bridge)",
    lesson: "This case defines who you are (profession/nationality) and what you use to navigate the world.",
    memory: "Narzędnik comes from narzędzie (tool). It's the 'by means of' case. I travel by car → Jadę autem. I write by pen → Piszę długopisem. I am [role] → Jestem + Instrumental.",
    sections: [
      { title: "Identity", content: "Use after 'Jestem' for roles.", ex: "Jestem menedżerem" },
      { title: "Tools / Transport", content: "Use for 'by means of'.", ex: "Jadę autem / Piszę długopisem" }
    ],
    mistake: { wrong: "Jestem Polak", explanation: "After Jestem for identity/role, Polish requires Instrumental. Polak → Polakiem. Leaving it in nominative (Polak) is a very common error — it sounds ungrammatical to native speakers." },
    challenge: {
        q: "How do you say 'I am a Pole' (masculine)? (Pole = Polak)",
        options: ["Jestem Polak", "Jestem Polakiem", "Jestem Polaka"],
        correct: "Jestem Polakiem",
        why: "A noun describing a profession or nationality after jestem normally takes instrumental. Polak → Polakiem (masculine -em ending)."
    },
    tip: "Whenever you describe a 'permanent role' or 'transport mode', Narzędnik is your go-to tool."
  },
  { 
    id: 'RelativeClauses', label: 'Architecture', icon: "[icon:link]",
    difficulty: 'B1 Advanced',
    concept: "The 'Który' Connector",
    lesson: "B1 sentences aren't short. To build complex thoughts, you must master 'Który'. It acts as a bridge between two ideas.",
    memory: "Który = 'which/who/that' but it's a chameleon. Step 1: match the gender of the noun it replaces. Step 2: match the case its role demands in the second clause. Two-step rule, never skip.",
    sections: [
      { title: "Gender Agreement", content: "Matches the noun it describes.", ex: "Kobieta, która wie... (The woman who knows...)" },
      { title: "Case Shift", content: "The ending changes based on the action in the second clause.", ex: "Dom, w którym mieszkam (The house in which I live)" }
    ],
    mistake: { wrong: "To jest książka, która czytam", explanation: "Która is nominative, but in the second clause czytam needs an accusative object. Book is the thing being read = accusative target. So który must take the feminine accusative form: którą." },
    challenge: {
        q: "Choose the correct connector: 'To jest książka, ____ czytam.' (This is the book that I am reading - Book is Fem. Accusative target)",
        options: ["Która", "Którą", "Którym"],
        correct: "Którą",
        why: "Książka is feminine. In the second clause, it is the object of czytam (I am reading it) → accusative. Feminine accusative of który = którą."
    },
    tip: "Always identify the role of the object in the *second* clause to choose the correct case for 'Który'."
  },
  { 
    id: 'Motion', label: 'B1 Strategy', icon: "[icon:plane]",
    difficulty: 'B1 Essential',
    concept: "Motion Dynamics",
    lesson: "Polish distinguishes between movement on foot and movement by vehicle. Swapping these is a common indicator of a beginner.",
    memory: "Polish has a verb for every vehicle. Feet → Iść/Chodzić. Wheels → Jechać/Jeździć. Plane → Lecieć/Latać. Boat → Płynąć/Pływać. Match the method of travel, not just the destination.",
    sections: [
      { title: "Pedestrian", content: "Iść / Chodzić (On foot).", ex: "Idę do kina" },
      { title: "Vehicular", content: "Jechać / Jeździć (By engine/wheels).", ex: "Jadę do Krakowa" }
    ],
    mistake: { wrong: "Jadę do Nowego Jorku (for a flight)", explanation: "Jadę implies ground transport with wheels. A transatlantic journey uses Lecę (to fly). Using jadę for a flight sounds like you're driving across the Atlantic — a native-speaker red flag." },
    challenge: {
        q: "You are taking a flight to New York. Which verb is appropriate?",
        options: ["Idę do Nowego Jorku", "Jadę do Nowego Jorku", "Lecę do Nowego Jorku"],
        correct: "Lecę do Nowego Jorku",
        why: "Lecę (I am flying) is from lecieć — the correct verb for air travel. Jadę = ground/wheeled transport. Idę = on foot. Precision in motion verbs is a key B1 marker."
    },
    tip: "B1 mastery requires choosing the specific mode of transport (Lecę, Jadę, Płynę) rather than a generic 'go'."
  },
  {
    id: 'Numbers', label: 'Counting', icon: "[icon:sparkles]",
    difficulty: 'B1 Advanced',
    concept: "Number Agreement",
    lesson: "Polish numbers are grammatical landmines. The noun's case changes depending on whether the quantity is 1, 2–4, or 5+. This three-way split is one of the most tested B1 rules.",
    memory: "The 1/2-4/5+ rule: 1 = nominative singular. 2-4 = nominative plural. 5+ = genitive plural. Think of it as: small numbers let the noun 'stand up' (nominative), large numbers 'press it down' (genitive).",
    sections: [
      { title: "1 → Nominative Singular", content: "The noun uses its base form.", ex: "Jeden pies (One dog)" },
      { title: "2–4 → Nominative Plural", content: "Ordinary non-personal nouns in nominative use plural; masculine-personal nouns have additional patterns, e.g. dwaj studenci / dwóch studentów.", ex: "Dwa / Trzy / Cztery psy" },
      { title: "5+ → Genitive Plural", content: "In this nominative counting construction, the noun takes genitive plural; other cases have other patterns.", ex: "Pięć psów / Dziesięć minut" }
    ],
    mistake: { wrong: "Pięć psy", explanation: "In this counting pattern, psy is used with 2–4; pięć requires genitive plural. Pies → psy (nom. pl.) → psów (gen. pl.). So: pięć psów." },
    challenge: {
        q: "How do you say 'seven minutes' (Minute = Minuta)?",
        options: ["Siedem minuta", "Siedem minuty", "Siedem minut"],
        correct: "Siedem minut",
        why: "In this counting phrase, seven requires genitive plural. Minuta → minuty (gen. sg.) → minut (gen. pl., with the -a dropped). Siedem minut."
    },
    tip: "Memorize genitive plural forms separately — they're irregular and don't follow nominative plural rules."
  }
];

GRAMMAR_VAULT.push(...[
  {
    "id": "deep-lesson-1",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "dopełniacz · pracy",
    "lesson": "Szukać takes the genitive.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "I am looking for a new job.",
        "ex": "Szukam nowej pracy."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Szukam nowej ___."
      }
    ],
    "mistake": {
      "wrong": "Szukam nowej pracę.",
      "explanation": "Szukać takes the genitive."
    },
    "challenge": {
      "q": "Szukam nowej ___.",
      "options": [
        "pracę",
        "pracą",
        "pracy"
      ],
      "correct": "pracy",
      "why": "Szukać takes the genitive."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-5",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "celownik · bratu",
    "lesson": "Pomagać takes the dative.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "I help my younger brother.",
        "ex": "Pomagam młodszemu bratu."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Pomagam młodszemu ___."
      }
    ],
    "mistake": {
      "wrong": "Pomagam młodszemu brata.",
      "explanation": "Pomagać takes the dative."
    },
    "challenge": {
      "q": "Pomagam młodszemu ___.",
      "options": [
        "bratem",
        "bratu",
        "brata"
      ],
      "correct": "bratu",
      "why": "Pomagać takes the dative."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-9",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "biernik · książkę",
    "lesson": "Czytać takes an accusative object.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "I am reading an interesting book.",
        "ex": "Czytam ciekawą książkę."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Czytam ciekawą ___."
      }
    ],
    "mistake": {
      "wrong": "Czytam ciekawą książka.",
      "explanation": "Czytać takes an accusative object."
    },
    "challenge": {
      "q": "Czytam ciekawą ___.",
      "options": [
        "książkę",
        "książka",
        "książką"
      ],
      "correct": "książkę",
      "why": "Czytać takes an accusative object."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-13",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "narzędnik · historią",
    "lesson": "Interesować się takes the instrumental.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "I am interested in history.",
        "ex": "Interesuję się historią."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Interesuję się ___."
      }
    ],
    "mistake": {
      "wrong": "Interesuję się historię.",
      "explanation": "Interesować się takes the instrumental."
    },
    "challenge": {
      "q": "Interesuję się ___.",
      "options": [
        "historię",
        "historii",
        "historią"
      ],
      "correct": "historią",
      "why": "Interesować się takes the instrumental."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-17",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "miejscownik · mieście",
    "lesson": "W for location takes locative.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "We live in a small town.",
        "ex": "Mieszkamy w małym mieście."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Mieszkamy w małym ___."
      }
    ],
    "mistake": {
      "wrong": "Mieszkamy w małym miasta.",
      "explanation": "W for location takes locative."
    },
    "challenge": {
      "q": "Mieszkamy w małym ___.",
      "options": [
        "miastem",
        "mieście",
        "miasta"
      ],
      "correct": "mieście",
      "why": "W for location takes locative."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-22",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "mianownik · zmęczone",
    "lesson": "Dzieci takes non-masculine-personal plural agreement.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "These children are tired.",
        "ex": "Te dzieci są zmęczone."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Te dzieci są ___."
      }
    ],
    "mistake": {
      "wrong": "Te dzieci są zmęczeni.",
      "explanation": "Dzieci takes non-masculine-personal plural agreement."
    },
    "challenge": {
      "q": "Te dzieci są ___.",
      "options": [
        "zmęczeni",
        "zmęczonych",
        "zmęczone"
      ],
      "correct": "zmęczone",
      "why": "Dzieci takes non-masculine-personal plural agreement."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-23",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "wołacz · Marku",
    "lesson": "Use vocative when addressing someone directly.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "Mr Marek, please wait.",
        "ex": "Panie Marku, proszę zaczekać."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Panie ___, proszę zaczekać."
      }
    ],
    "mistake": {
      "wrong": "Panie Marek, proszę zaczekać.",
      "explanation": "Use vocative when addressing someone directly."
    },
    "challenge": {
      "q": "Panie ___, proszę zaczekać.",
      "options": [
        "Markiem",
        "Marku",
        "Marek"
      ],
      "correct": "Marku",
      "why": "Use vocative when addressing someone directly."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-25",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "Aspect · napisałem",
    "lesson": "The completed past action uses perfective.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "I finally wrote the whole report.",
        "ex": "Wreszcie napisałem cały raport."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Wreszcie ___ cały raport."
      }
    ],
    "mistake": {
      "wrong": "Wreszcie piszę cały raport.",
      "explanation": "The completed past action uses perfective."
    },
    "challenge": {
      "q": "Wreszcie ___ cały raport.",
      "options": [
        "piszę",
        "napiszę",
        "napisałem"
      ],
      "correct": "napisałem",
      "why": "The completed past action uses perfective."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-26",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "Aspect · czytam",
    "lesson": "A regular present habit uses imperfective.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "I read every day before bed.",
        "ex": "Codziennie czytam przed snem."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Codziennie ___ przed snem."
      }
    ],
    "mistake": {
      "wrong": "Codziennie przeczytam przed snem.",
      "explanation": "A regular present habit uses imperfective."
    },
    "challenge": {
      "q": "Codziennie ___ przed snem.",
      "options": [
        "czytać",
        "czytam",
        "przeczytam"
      ],
      "correct": "czytam",
      "why": "A regular present habit uses imperfective."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-27",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "Conditional · poszedłbym",
    "lesson": "Use the conditional for the hypothetical result.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "If I had time, I would go to the pool.",
        "ex": "Gdybym miał czas, poszedłbym na basen."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Gdybym miał czas, ___ na basen."
      }
    ],
    "mistake": {
      "wrong": "Gdybym miał czas, poszedłem na basen.",
      "explanation": "Use the conditional for the hypothetical result."
    },
    "challenge": {
      "q": "Gdybym miał czas, ___ na basen.",
      "options": [
        "poszedłbym",
        "poszedłem",
        "pójdę"
      ],
      "correct": "poszedłbym",
      "why": "Use the conditional for the hypothetical result."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-28",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "Comparison · większy",
    "lesson": "Niż introduces a comparative.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "This room is bigger than that one.",
        "ex": "Ten pokój jest większy niż tamten."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Ten pokój jest ___ niż tamten."
      }
    ],
    "mistake": {
      "wrong": "Ten pokój jest największy niż tamten.",
      "explanation": "Niż introduces a comparative."
    },
    "challenge": {
      "q": "Ten pokój jest ___ niż tamten.",
      "options": [
        "największy",
        "duży",
        "większy"
      ],
      "correct": "większy",
      "why": "Niż introduces a comparative."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-29",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "Pronouns · której",
    "lesson": "Ufać takes dative.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "This is a person I trust.",
        "ex": "To jest osoba, której ufam."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "To jest osoba, ___ ufam."
      }
    ],
    "mistake": {
      "wrong": "To jest osoba, którą ufam.",
      "explanation": "Ufać takes dative."
    },
    "challenge": {
      "q": "To jest osoba, ___ ufam.",
      "options": [
        "która",
        "której",
        "którą"
      ],
      "correct": "której",
      "why": "Ufać takes dative."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-30",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "Connectors · ponieważ",
    "lesson": "Ponieważ introduces a reason.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "I stayed home because I was ill.",
        "ex": "Zostałem w domu, ponieważ byłem chory."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Zostałem w domu, ___ byłem chory."
      }
    ],
    "mistake": {
      "wrong": "Zostałem w domu, dlatego byłem chory.",
      "explanation": "Ponieważ introduces a reason."
    },
    "challenge": {
      "q": "Zostałem w domu, ___ byłem chory.",
      "options": [
        "ponieważ",
        "dlatego",
        "więc"
      ],
      "correct": "ponieważ",
      "why": "Ponieważ introduces a reason."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-31",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "Connectors · więc",
    "lesson": "Więc introduces a consequence.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "It was cold, so I put on a jacket.",
        "ex": "Było zimno, więc założyłam kurtkę."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Było zimno, ___ założyłam kurtkę."
      }
    ],
    "mistake": {
      "wrong": "Było zimno, ponieważ założyłam kurtkę.",
      "explanation": "Więc introduces a consequence."
    },
    "challenge": {
      "q": "Było zimno, ___ założyłam kurtkę.",
      "options": [
        "ponieważ",
        "żeby",
        "więc"
      ],
      "correct": "więc",
      "why": "Więc introduces a consequence."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-32",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "Imperative · poczekać",
    "lesson": "Proszę plus infinitive is a polite instruction.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "Please wait for your turn.",
        "ex": "Proszę poczekać na swoją kolej."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Proszę ___ na swoją kolej."
      }
    ],
    "mistake": {
      "wrong": "Proszę poczekam na swoją kolej.",
      "explanation": "Proszę plus infinitive is a polite instruction."
    },
    "challenge": {
      "q": "Proszę ___ na swoją kolej.",
      "options": [
        "poczekałem",
        "poczekać",
        "poczekam"
      ],
      "correct": "poczekać",
      "why": "Proszę plus infinitive is a polite instruction."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-33",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "Agreement · zdali",
    "lesson": "Masculine-personal plural takes -li.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "Yesterday the students passed the exam.",
        "ex": "Wczoraj studenci zdali egzamin."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Wczoraj studenci ___ egzamin."
      }
    ],
    "mistake": {
      "wrong": "Wczoraj studenci zdały egzamin.",
      "explanation": "Masculine-personal plural takes -li."
    },
    "challenge": {
      "q": "Wczoraj studenci ___ egzamin.",
      "options": [
        "zdali",
        "zdały",
        "zdał"
      ],
      "correct": "zdali",
      "why": "Masculine-personal plural takes -li."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-34",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "Future · pracować",
    "lesson": "Będę plus infinitive forms the imperfective future.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "Tomorrow I will work from home.",
        "ex": "Jutro będę pracować w domu."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "Jutro będę ___ w domu."
      }
    ],
    "mistake": {
      "wrong": "Jutro będę pracuję w domu.",
      "explanation": "Będę plus infinitive forms the imperfective future."
    },
    "challenge": {
      "q": "Jutro będę ___ w domu.",
      "options": [
        "pracuję",
        "pracowałem",
        "pracować"
      ],
      "correct": "pracować",
      "why": "Będę plus infinitive forms the imperfective future."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  },
  {
    "id": "deep-lesson-35",
    "label": "B1 Practice",
    "icon": "[icon:book]",
    "difficulty": "B1 Essential",
    "concept": "Orthography · przyszłym",
    "lesson": "Remember the spelling of przyszły.",
    "memory": "Read the whole sentence aloud. Remember the short phrase, not just the ending.",
    "sections": [
      {
        "title": "Polish in context",
        "content": "Next week I will visit friends.",
        "ex": "W przyszłym tygodniu odwiedzę przyjaciół."
      },
      {
        "title": "Try it yourself",
        "content": "Cover the missing word and recall it.",
        "ex": "W ___ tygodniu odwiedzę przyjaciół."
      }
    ],
    "mistake": {
      "wrong": "W pszyszłym tygodniu odwiedzę przyjaciół.",
      "explanation": "Remember the spelling of przyszły."
    },
    "challenge": {
      "q": "W ___ tygodniu odwiedzę przyjaciół.",
      "options": [
        "przyszłum",
        "przyszłym",
        "pszyszłym"
      ],
      "correct": "przyszłym",
      "why": "Remember the spelling of przyszły."
    },
    "tip": "Say the correct sentence twice, then make a similar sentence about your own life."
  }
]);

GRAMMAR_VAULT.push(...[{"id": "final-pattern-0", "label": "B1 Practice", "icon": "[icon:book]", "difficulty": "B1 Essential", "concept": "Dzięki takes dative", "lesson": "Dzięki takes dative.", "memory": "Remember the whole phrase.", "sections": [{"title": "Example", "content": "Thanks to the help, we caught the train.", "ex": "Dzięki pomocy zdążyliśmy na pociąg."}], "mistake": {"wrong": "Dzięki pomocą (pomoc) zdążyliśmy na pociąg.", "explanation": "Dzięki takes dative."}, "challenge": {"q": "Dzięki ___ (pomoc) zdążyliśmy na pociąg.", "options": ["pomocy", "pomocą", "pomoc"], "correct": "pomocy", "why": "Dzięki takes dative."}, "tip": "Make a similar sentence."}, {"id": "final-pattern-1", "label": "B1 Practice", "icon": "[icon:book]", "difficulty": "B1 Essential", "concept": "Wbrew takes dative", "lesson": "Wbrew takes dative.", "memory": "Remember the whole phrase.", "sections": [{"title": "Example", "content": "Against the doctor's advice, he went to work.", "ex": "Wbrew radzie lekarza poszedł do pracy."}], "mistake": {"wrong": "Wbrew radę (rada) lekarza poszedł do pracy.", "explanation": "Wbrew takes dative."}, "challenge": {"q": "Wbrew ___ (rada) lekarza poszedł do pracy.", "options": ["radę", "radą", "radzie"], "correct": "radzie", "why": "Wbrew takes dative."}, "tip": "Make a similar sentence."}, {"id": "final-pattern-2", "label": "B1 Practice", "icon": "[icon:book]", "difficulty": "B1 Essential", "concept": "Negated direct object takes genitive", "lesson": "Negated direct object takes genitive.", "memory": "Remember the whole phrase.", "sections": [{"title": "Example", "content": "I cannot find the keys.", "ex": "Nie mogę znaleźć kluczy."}], "mistake": {"wrong": "Nie mogę znaleźć klucze (klucz, plural).", "explanation": "Negated direct object takes genitive."}, "challenge": {"q": "Nie mogę znaleźć ___ (klucz, plural).", "options": ["kluczami", "kluczy", "klucze"], "correct": "kluczy", "why": "Negated direct object takes genitive."}, "tip": "Make a similar sentence."}, {"id": "final-pattern-3", "label": "B1 Practice", "icon": "[icon:book]", "difficulty": "B1 Essential", "concept": "Przyglądać się takes dative", "lesson": "Przyglądać się takes dative.", "memory": "Remember the whole phrase.", "sections": [{"title": "Example", "content": "I am looking closely at the painting.", "ex": "Przyglądam się obrazowi."}], "mistake": {"wrong": "Przyglądam się obrazem (obraz).", "explanation": "Przyglądać się takes dative."}, "challenge": {"q": "Przyglądam się ___ (obraz).", "options": ["obrazowi", "obrazem", "obrazu"], "correct": "obrazowi", "why": "Przyglądać się takes dative."}, "tip": "Make a similar sentence."}, {"id": "final-pattern-4", "label": "B1 Practice", "icon": "[icon:book]", "difficulty": "B1 Essential", "concept": "Zależeć na takes locative", "lesson": "Zależeć na takes locative.", "memory": "Remember the whole phrase.", "sections": [{"title": "Example", "content": "Peace matters to me.", "ex": "Zależy mi na spokoju."}], "mistake": {"wrong": "Zależy mi na spokój (spokój).", "explanation": "Zależeć na takes locative."}, "challenge": {"q": "Zależy mi na ___ (spokój).", "options": ["spokój", "spokojem", "spokoju"], "correct": "spokoju", "why": "Zależeć na takes locative."}, "tip": "Make a similar sentence."}, {"id": "final-pattern-5", "label": "B1 Practice", "icon": "[icon:book]", "difficulty": "B1 Essential", "concept": "O takes locative here", "lesson": "O takes locative here.", "memory": "Remember the whole phrase.", "sections": [{"title": "Example", "content": "We are talking about trips.", "ex": "Rozmawiamy o podróżach."}], "mistake": {"wrong": "Rozmawiamy o podróże (podróż, plural).", "explanation": "O takes locative here."}, "challenge": {"q": "Rozmawiamy o ___ (podróż, plural).", "options": ["podróżami", "podróżach", "podróże"], "correct": "podróżach", "why": "O takes locative here."}, "tip": "Make a similar sentence."}, {"id": "final-pattern-6", "label": "B1 Practice", "icon": "[icon:book]", "difficulty": "B1 Essential", "concept": "Z meaning from takes genitive", "lesson": "Z meaning from takes genitive.", "memory": "Remember the whole phrase.", "sections": [{"title": "Example", "content": "I am returning from the library.", "ex": "Wracam z biblioteki."}], "mistake": {"wrong": "Wracam z bibliotece (biblioteka).", "explanation": "Z meaning from takes genitive."}, "challenge": {"q": "Wracam z ___ (biblioteka).", "options": ["biblioteki", "bibliotece", "biblioteką"], "correct": "biblioteki", "why": "Z meaning from takes genitive."}, "tip": "Make a similar sentence."}, {"id": "final-pattern-7", "label": "B1 Practice", "icon": "[icon:book]", "difficulty": "B1 Essential", "concept": "Z meaning with takes instrumental", "lesson": "Z meaning with takes instrumental.", "memory": "Remember the whole phrase.", "sections": [{"title": "Example", "content": "I am going with my sister.", "ex": "Idę z siostrą."}], "mistake": {"wrong": "Idę z siostry (siostra).", "explanation": "Z meaning with takes instrumental."}, "challenge": {"q": "Idę z ___ (siostra).", "options": ["siostry", "siostrę", "siostrą"], "correct": "siostrą", "why": "Z meaning with takes instrumental."}, "tip": "Make a similar sentence."}, {"id": "final-pattern-8", "label": "B1 Practice", "icon": "[icon:book]", "difficulty": "B1 Essential", "concept": "Na with destination takes accusative", "lesson": "Na with destination takes accusative.", "memory": "Remember the whole phrase.", "sections": [{"title": "Example", "content": "I put the phone on the table.", "ex": "Położyłem telefon na stół."}], "mistake": {"wrong": "Położyłem telefon na stole (stół).", "explanation": "Na with destination takes accusative."}, "challenge": {"q": "Położyłem telefon na ___ (stół).", "options": ["stołem", "stół", "stole"], "correct": "stół", "why": "Na with destination takes accusative."}, "tip": "Make a similar sentence."}, {"id": "final-pattern-9", "label": "B1 Practice", "icon": "[icon:book]", "difficulty": "B1 Essential", "concept": "Na with location takes locative", "lesson": "Na with location takes locative.", "memory": "Remember the whole phrase.", "sections": [{"title": "Example", "content": "The phone is lying on the table.", "ex": "Telefon leży na stole."}], "mistake": {"wrong": "Telefon leży na stół (stół).", "explanation": "Na with location takes locative."}, "challenge": {"q": "Telefon leży na ___ (stół).", "options": ["stole", "stół", "stołem"], "correct": "stole", "why": "Na with location takes locative."}, "tip": "Make a similar sentence."}, {"id": "final-pattern-10", "label": "B1 Practice", "icon": "[icon:book]", "difficulty": "B1 Essential", "concept": "Negation takes genitive here", "lesson": "Negation takes genitive here.", "memory": "Remember the whole phrase.", "sections": [{"title": "Example", "content": "I do not know this man.", "ex": "Nie znam tego człowieka."}], "mistake": {"wrong": "Nie znam ten człowiek (ten człowiek).", "explanation": "Negation takes genitive here."}, "challenge": {"q": "Nie znam ___ (ten człowiek).", "options": ["ten człowiek", "tym człowiekiem", "tego człowieka"], "correct": "tego człowieka", "why": "Negation takes genitive here."}, "tip": "Make a similar sentence."}, {"id": "final-pattern-11", "label": "B1 Practice", "icon": "[icon:book]", "difficulty": "B1 Essential", "concept": "Masculine animate accusative matches genitive", "lesson": "Masculine animate accusative matches genitive.", "memory": "Remember the whole phrase.", "sections": [{"title": "Example", "content": "I see a new student.", "ex": "Widzę nowego studenta."}], "mistake": {"wrong": "Widzę nowy student (nowy student).", "explanation": "Masculine animate accusative matches genitive."}, "challenge": {"q": "Widzę ___ (nowy student).", "options": ["nowym studentem", "nowego studenta", "nowy student"], "correct": "nowego studenta", "why": "Masculine animate accusative matches genitive."}, "tip": "Make a similar sentence."}, {"id": "final-pattern-12", "label": "B1 Practice", "icon": "[icon:book]", "difficulty": "B1 Essential", "concept": "Masculine personal nominative plural", "lesson": "Masculine personal nominative plural.", "memory": "Remember the whole phrase.", "sections": [{"title": "Example", "content": "All students arrived on time.", "ex": "Wszyscy studenci przyszli punktualnie."}], "mistake": {"wrong": "Wszyscy studentów (student) przyszli punktualnie.", "explanation": "Masculine personal nominative plural."}, "challenge": {"q": "Wszyscy ___ (student) przyszli punktualnie.", "options": ["studenci", "studentów", "studentami"], "correct": "studenci", "why": "Masculine personal nominative plural."}, "tip": "Make a similar sentence."}, {"id": "final-pattern-13", "label": "B1 Practice", "icon": "[icon:book]", "difficulty": "B1 Essential", "concept": "Dwie takes nominative plural here", "lesson": "Dwie takes nominative plural here.", "memory": "Remember the whole phrase.", "sections": [{"title": "Example", "content": "Two women are waiting for the bus.", "ex": "Dwie kobiety czekają na autobus."}], "mistake": {"wrong": "Dwie kobiet (kobieta) czekają na autobus.", "explanation": "Dwie takes nominative plural here."}, "challenge": {"q": "Dwie ___ (kobieta) czekają na autobus.", "options": ["kobiet", "kobietami", "kobiety"], "correct": "kobiety", "why": "Dwie takes nominative plural here."}, "tip": "Make a similar sentence."}]);

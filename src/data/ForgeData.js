export const FORGE_DATA = [
  // ── TIER 1: NOMINATIVE ────────────────────────────────────────────────────
  {
    id: "nominative_01",
    tier: "The Subject",
    concept: "Nominative Case",
    icon: "[icon:crown]",
    task: "The woman is beautiful.",
    translation: "Kobieta jest piękna.",
    correctSequence: ["Kobieta", "jest", "piękna"],
    distractors: ["Kobiety", "kobietę", "piękną", "pięknej"],
    xp: 100,
    difficulty: 1,
    grammar_note: "Nominative (Mianownik) is the subject — who or what is doing the action.",
    hint: "The subject of a sentence uses the base (dictionary) form.",
  },
  {
    id: "nominative_02",
    tier: "The Subject",
    concept: "Nominative Plural",
    icon: "[icon:crown]",
    task: "The children are happy.",
    translation: "Dzieci są szczęśliwe.",
    correctSequence: ["Dzieci", "są", "szczęśliwe"],
    distractors: ["Dziecko", "dziecka", "szczęśliwy", "szczęśliwych"],
    xp: 120,
    difficulty: 2,
    grammar_note: "Plural Nominative often ends in -y/-i (masculine) or -e (neuter/feminine).",
    hint: "'Dzieci' is the plural of 'dziecko' — an irregular neuter noun.",
  },

  // ── TIER 2: ACCUSATIVE ───────────────────────────────────────────────────
  {
    id: "accusative_01",
    tier: "The Target",
    concept: "Accusative Case",
    icon: "[icon:target]",
    task: "I see a big dog.",
    translation: "Widzę dużego psa.",
    correctSequence: ["Widzę", "dużego", "psa"],
    distractors: ["duży", "pies", "psu", "dużym"],
    xp: 150,
    difficulty: 2,
    grammar_note: "Masculine animate nouns in Accusative look like Genitive. 'pies' → 'psa'.",
    hint: "For masculine animate nouns (like dog), Accusative = Genitive form.",
  },
  {
    id: "accusative_02",
    tier: "The Target",
    concept: "Accusative — Direct Object",
    icon: "[icon:target]",
    task: "She reads a book every day.",
    translation: "Ona czyta książkę każdego dnia.",
    correctSequence: ["Ona", "czyta", "książkę", "każdego", "dnia"],
    distractors: ["książka", "książki", "każdy", "dzień"],
    xp: 180,
    difficulty: 2,
    grammar_note: "Feminine nouns: Accusative ends in -ę. 'książka' → 'książkę'.",
    hint: "Feminine nouns swap -a ending for -ę in the Accusative.",
  },

  // ── TIER 3: GENITIVE ─────────────────────────────────────────────────────
  {
    id: "genitive_01",
    tier: "The Shadow",
    concept: "Genitive — Negation",
    icon: "[icon:moon]",
    task: "I don't have a car.",
    translation: "Nie mam samochodu.",
    correctSequence: ["Nie", "mam", "samochodu"],
    distractors: ["samochód", "samochodzie", "samochodem"],
    xp: 150,
    difficulty: 2,
    grammar_note: "After 'nie mam' (I don't have), the object takes Genitive, not Accusative.",
    hint: "Negating 'mam' (I have) forces the object into Genitive.",
  },
  {
    id: "genitive_02",
    tier: "The Shadow",
    concept: "Genitive — Possession",
    icon: "[icon:moon]",
    task: "This is my mother's house.",
    translation: "To jest dom mojej mamy.",
    correctSequence: ["To", "jest", "dom", "mojej", "mamy"],
    distractors: ["moja", "mama", "moją", "domowi"],
    xp: 160,
    difficulty: 2,
    grammar_note: "Possession uses Genitive: 'dom mamy' = 'the house of mum'.",
    hint: "Polish expresses possession with Genitive — no apostrophe-s needed.",
  },
  {
    id: "genitive_03",
    tier: "The Shadow",
    concept: "Genitive — Quantity",
    icon: "[icon:moon]",
    task: "A glass of water, please.",
    translation: "Szklankę wody, proszę.",
    correctSequence: ["Szklankę", "wody", "proszę"],
    distractors: ["woda", "wodę", "szklanka", "szklanki"],
    xp: 170,
    difficulty: 3,
    grammar_note: "Quantities take Genitive: 'szklanka wody' = a glass OF water.",
    hint: "After containers and quantities, the noun goes into Genitive.",
  },

  // ── TIER 4: DATIVE ───────────────────────────────────────────────────────
  {
    id: "dative_01",
    tier: "The Gift",
    concept: "Dative Case",
    icon: "[icon:gift]",
    task: "I give the book to my friend.",
    translation: "Daję książkę mojemu przyjacielowi.",
    correctSequence: ["Daję", "książkę", "mojemu", "przyjacielowi"],
    distractors: ["przyjaciel", "przyjaciela", "mój", "moim"],
    xp: 200,
    difficulty: 3,
    grammar_note: "Dative (Celownik) = the indirect object. Who receives? Masculine: -owi ending.",
    hint: "The person receiving something takes Dative. Masculine: add -owi.",
  },
  {
    id: "dative_02",
    tier: "The Gift",
    concept: "Dative — Feelings",
    icon: "[icon:gift]",
    task: "I am cold.",
    translation: "Jest mi zimno.",
    correctSequence: ["Jest", "mi", "zimno"],
    distractors: ["ja", "mnie", "ciepło", "mam"],
    xp: 220,
    difficulty: 3,
    grammar_note: "'Mi' is Dative of 'ja'. Feelings use Dative: 'zimno mi' = cold to me.",
    hint: "Feelings and states use Dative pronouns: mi, ci, mu, jej, nam, wam, im.",
  },

  // ── TIER 5: INSTRUMENTAL ─────────────────────────────────────────────────
  {
    id: "instrumental_01",
    tier: "The Weapon",
    concept: "Instrumental — Tool",
    icon: "[icon:shield]",
    task: "I am eating with a fork.",
    translation: "Jem widelcem.",
    correctSequence: ["Jem", "widelcem"],
    distractors: ["widelec", "widelca", "widelcowi"],
    xp: 200,
    difficulty: 2,
    grammar_note: "Instrumental (Narzędnik) describes the tool. Masculine: -em / -iem ending.",
    hint: "The tool you use takes Instrumental. 'widelec' → 'widelcem'.",
  },
  {
    id: "instrumental_02",
    tier: "The Weapon",
    concept: "Instrumental — Identity",
    icon: "[icon:shield]",
    task: "She is a doctor.",
    translation: "Ona jest lekarką.",
    correctSequence: ["Ona", "jest", "lekarką"],
    distractors: ["lekarka", "lekarki", "lekarzem", "lekarz"],
    xp: 210,
    difficulty: 2,
    grammar_note: "After 'jest' (is), profession/identity takes Instrumental. Feminine: -ą ending.",
    hint: "Professions after 'jest' use Instrumental. Feminine nouns get -ą.",
  },
  {
    id: "instrumental_03",
    tier: "The Weapon",
    concept: "Instrumental — Travel",
    icon: "[icon:shield]",
    task: "We are travelling by train.",
    translation: "Jedziemy pociągiem.",
    correctSequence: ["Jedziemy", "pociągiem"],
    distractors: ["pociąg", "pociągowi", "pociągu", "pociągiem"],
    xp: 190,
    difficulty: 2,
    grammar_note: "Mode of transport uses Instrumental: 'pociągiem' = by train.",
    hint: "Transport method takes Instrumental — no preposition needed.",
  },

  // ── TIER 6: LOCATIVE ─────────────────────────────────────────────────────
  {
    id: "locative_01",
    tier: "The Realm",
    concept: "Locative Case",
    icon: "[icon:building]",
    task: "I am in the office.",
    translation: "Jestem w biurze.",
    correctSequence: ["Jestem", "w", "biurze"],
    distractors: ["biuro", "biura", "biurem", "biurowi"],
    xp: 180,
    difficulty: 2,
    grammar_note: "Locative (Miejscownik) always follows prepositions: w, na, o, przy, po.",
    hint: "Locative is always paired with a preposition. 'biuro' → 'biurze'.",
  },
  {
    id: "locative_02",
    tier: "The Realm",
    concept: "Locative — na (on/at)",
    icon: "[icon:building]",
    task: "She is at the concert.",
    translation: "Ona jest na koncercie.",
    correctSequence: ["Ona", "jest", "na", "koncercie"],
    distractors: ["koncert", "koncertu", "koncertem", "w"],
    xp: 185,
    difficulty: 2,
    grammar_note: "'Na' + Locative for events and surfaces. 'koncert' → 'koncercie'.",
    hint: "Events use 'na' + Locative. Hard consonant softens: t → ci.",
  },

  // ── TIER 7: VOCATIVE ─────────────────────────────────────────────────────
  {
    id: "vocative_01",
    tier: "The Call",
    concept: "Vocative Case",
    icon: "[icon:volume]",
    task: "Marek, come here!",
    translation: "Marku, chodź tu!",
    correctSequence: ["Marku", "chodź", "tu"],
    distractors: ["Marek", "Marka", "Markowi", "idź"],
    xp: 220,
    difficulty: 3,
    grammar_note: "Vocative (Wołacz) is used to address someone directly. Marek → Marku.",
    hint: "Direct address uses Vocative. Masculine names in -ek lose the -ek, add -ku.",
  },

  // ── TIER 8: ASPECT ───────────────────────────────────────────────────────
  {
    id: "aspect_01",
    tier: "The Time Bender",
    concept: "Perfective Aspect",
    icon: "[icon:clock]",
    task: "I will finish the work (once, completely).",
    translation: "Skończę pracę.",
    correctSequence: ["Skończę", "pracę"],
    distractors: ["Kończę", "kończyć", "pracą", "pracy"],
    xp: 250,
    difficulty: 3,
    grammar_note: "Perfective verbs describe a completed action. 'Skończyć' = to finish (fully).",
    hint: "'Skończyć' is perfective — the action will be completed once and fully.",
  },
  {
    id: "aspect_02",
    tier: "The Time Bender",
    concept: "Imperfective Aspect",
    icon: "[icon:clock]",
    task: "I am reading every morning. (habit)",
    translation: "Czytam każdego ranka.",
    correctSequence: ["Czytam", "każdego", "ranka"],
    distractors: ["Przeczytam", "czytać", "każdy", "ranek"],
    xp: 240,
    difficulty: 3,
    grammar_note: "Imperfective describes ongoing or habitual actions. 'Czytam' = I am reading / I read.",
    hint: "Habits and ongoing actions use imperfective. 'Czytam' = reading (process).",
  },

  // ── TIER 9: GENDER & AGREEMENT ───────────────────────────────────────────
  {
    id: "gender_01",
    tier: "The Identity",
    concept: "Gender Agreement",
    icon: "[icon:scales]",
    task: "The new teacher (female) is strict.",
    translation: "Nowa nauczycielka jest surowa.",
    correctSequence: ["Nowa", "nauczycielka", "jest", "surowa"],
    distractors: ["Nowy", "nauczyciel", "surowy", "surowej"],
    xp: 200,
    difficulty: 2,
    grammar_note: "Adjectives must agree in gender. Feminine adjectives end in -a.",
    hint: "All adjectives match their noun's gender. Feminine noun → feminine adjective (-a).",
  },
  {
    id: "gender_02",
    tier: "The Identity",
    concept: "Masculine Personal Plural",
    icon: "[icon:scales]",
    task: "The men are tired.",
    translation: "Mężczyźni są zmęczeni.",
    correctSequence: ["Mężczyźni", "są", "zmęczeni"],
    distractors: ["Mężczyzna", "Mężczyźnie", "zmęczone", "zmęczona"],
    xp: 230,
    difficulty: 3,
    grammar_note: "Masculine personal plural (virile): adjectives end in -i/-y. 'zmęczony' → 'zmęczeni'.",
    hint: "Groups with men use masculine-personal plural. Adjective ending: -i (after soft) or -y.",
  },

  // ── TIER 10: COMMON VERBS ────────────────────────────────────────────────
  {
    id: "verbs_01",
    tier: "The Force",
    concept: "Verb Conjugation — być",
    icon: "[icon:bolt]",
    task: "We are Polish.",
    translation: "Jesteśmy Polakami.",
    correctSequence: ["Jesteśmy", "Polakami"],
    distractors: ["Jesteś", "Jestem", "Polaków", "Polacy"],
    xp: 160,
    difficulty: 2,
    grammar_note: "'Być' (to be): jestem, jesteś, jest, jesteśmy, jesteście, są.",
    hint: "'My jesteśmy' = We are. After 'jesteśmy', nationality uses Instrumental.",
  },
  {
    id: "verbs_02",
    tier: "The Force",
    concept: "Reflexive Verbs",
    icon: "[icon:bolt]",
    task: "He is called Piotr.",
    translation: "On nazywa się Piotr.",
    correctSequence: ["On", "nazywa", "się", "Piotr"],
    distractors: ["nazwy", "nazwisko", "jest", "nazywam"],
    xp: 210,
    difficulty: 2,
    grammar_note: "'Się' marks reflexive verbs. 'Nazywać się' = to be called (literally: to call oneself).",
    hint: "Reflexive verbs use 'się'. 'Nazywa się' = is called.",
  },
];

FORGE_DATA.push(...[
  {
    "id": "deep-forge-0",
    "tier": "B1 in Context",
    "concept": "dopełniacz",
    "icon": "[icon:book]",
    "task": "I have no free time.",
    "translation": "Nie mam wolnego czasu.",
    "correctSequence": [
      "Nie",
      "mam",
      "wolnego",
      "czasu"
    ],
    "distractors": [
      "czas",
      "czasem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "After nie mam, use the genitive.",
    "hint": "Build this model sentence: Nie mam wolnego czasu."
  },
  {
    "id": "deep-forge-1",
    "tier": "B1 in Context",
    "concept": "dopełniacz",
    "icon": "[icon:book]",
    "task": "I am looking for a new job.",
    "translation": "Szukam nowej pracy.",
    "correctSequence": [
      "Szukam",
      "nowej",
      "pracy"
    ],
    "distractors": [
      "pracę",
      "pracą"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Szukać takes the genitive.",
    "hint": "Build this model sentence: Szukam nowej pracy."
  },
  {
    "id": "deep-forge-2",
    "tier": "B1 in Context",
    "concept": "dopełniacz",
    "icon": "[icon:book]",
    "task": "I return from work at six.",
    "translation": "Wracam z pracy o szóstej.",
    "correctSequence": [
      "Wracam",
      "z",
      "pracy",
      "o",
      "szóstej"
    ],
    "distractors": [
      "pracę",
      "pracą"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Z meaning from takes the genitive.",
    "hint": "Build this model sentence: Wracam z pracy o szóstej."
  },
  {
    "id": "deep-forge-3",
    "tier": "B1 in Context",
    "concept": "dopełniacz",
    "icon": "[icon:book]",
    "task": "I need an important document.",
    "translation": "Potrzebuję ważnego dokumentu.",
    "correctSequence": [
      "Potrzebuję",
      "ważnego",
      "dokumentu"
    ],
    "distractors": [
      "dokument",
      "dokumentem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Potrzebować takes the genitive.",
    "hint": "Build this model sentence: Potrzebuję ważnego dokumentu."
  },
  {
    "id": "deep-forge-4",
    "tier": "B1 in Context",
    "concept": "dopełniacz",
    "icon": "[icon:book]",
    "task": "I do not drink coffee in the evening.",
    "translation": "Nie piję kawy wieczorem.",
    "correctSequence": [
      "Nie",
      "piję",
      "kawy",
      "wieczorem"
    ],
    "distractors": [
      "kawę",
      "kawą"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Negation changes this direct object to genitive.",
    "hint": "Build this model sentence: Nie piję kawy wieczorem."
  },
  {
    "id": "deep-forge-5",
    "tier": "B1 in Context",
    "concept": "celownik",
    "icon": "[icon:book]",
    "task": "I help my younger brother.",
    "translation": "Pomagam młodszemu bratu.",
    "correctSequence": [
      "Pomagam",
      "młodszemu",
      "bratu"
    ],
    "distractors": [
      "brata",
      "bratem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Pomagać takes the dative.",
    "hint": "Build this model sentence: Pomagam młodszemu bratu."
  },
  {
    "id": "deep-forge-6",
    "tier": "B1 in Context",
    "concept": "celownik",
    "icon": "[icon:book]",
    "task": "Thank you, madam, for your help.",
    "translation": "Dziękuję pani za pomoc.",
    "correctSequence": [
      "Dziękuję",
      "pani",
      "za",
      "pomoc"
    ],
    "distractors": [
      "panią",
      "paniom"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Dziękować takes the dative.",
    "hint": "Build this model sentence: Dziękuję pani za pomoc."
  },
  {
    "id": "deep-forge-7",
    "tier": "B1 in Context",
    "concept": "celownik",
    "icon": "[icon:book]",
    "task": "I am looking closely at the new building.",
    "translation": "Przyglądam się nowemu budynkowi.",
    "correctSequence": [
      "Przyglądam",
      "się",
      "nowemu",
      "budynkowi"
    ],
    "distractors": [
      "budynku",
      "budynkiem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Przyglądać się takes the dative.",
    "hint": "Build this model sentence: Przyglądam się nowemu budynkowi."
  },
  {
    "id": "deep-forge-8",
    "tier": "B1 in Context",
    "concept": "celownik",
    "icon": "[icon:book]",
    "task": "Thanks to my friend I found a job.",
    "translation": "Dzięki koleżance znalazłam pracę.",
    "correctSequence": [
      "Dzięki",
      "koleżance",
      "znalazłam",
      "pracę"
    ],
    "distractors": [
      "koleżankę",
      "koleżanką"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Dzięki takes the dative.",
    "hint": "Build this model sentence: Dzięki koleżance znalazłam pracę."
  },
  {
    "id": "deep-forge-9",
    "tier": "B1 in Context",
    "concept": "biernik",
    "icon": "[icon:book]",
    "task": "I am reading an interesting book.",
    "translation": "Czytam ciekawą książkę.",
    "correctSequence": [
      "Czytam",
      "ciekawą",
      "książkę"
    ],
    "distractors": [
      "książka",
      "książką"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Czytać takes an accusative object.",
    "hint": "Build this model sentence: Czytam ciekawą książkę."
  },
  {
    "id": "deep-forge-10",
    "tier": "B1 in Context",
    "concept": "biernik",
    "icon": "[icon:book]",
    "task": "I am waiting for the bus.",
    "translation": "Czekam na autobus.",
    "correctSequence": [
      "Czekam",
      "na",
      "autobus"
    ],
    "distractors": [
      "autobusu",
      "autobusem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Czekać na takes the accusative.",
    "hint": "Build this model sentence: Czekam na autobus."
  },
  {
    "id": "deep-forge-11",
    "tier": "B1 in Context",
    "concept": "biernik",
    "icon": "[icon:book]",
    "task": "I invited a good male friend.",
    "translation": "Zaprosiłam dobrego kolegę.",
    "correctSequence": [
      "Zaprosiłam",
      "dobrego",
      "kolegę"
    ],
    "distractors": [
      "kolega",
      "kolegą"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Zaprosić takes the accusative.",
    "hint": "Build this model sentence: Zaprosiłam dobrego kolegę."
  },
  {
    "id": "deep-forge-12",
    "tier": "B1 in Context",
    "concept": "biernik",
    "icon": "[icon:book]",
    "task": "We are visiting our parents.",
    "translation": "Odwiedzamy naszych rodziców.",
    "correctSequence": [
      "Odwiedzamy",
      "naszych",
      "rodziców"
    ],
    "distractors": [
      "rodzice",
      "rodzicami"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Masculine-personal plural accusative matches genitive.",
    "hint": "Build this model sentence: Odwiedzamy naszych rodziców."
  },
  {
    "id": "deep-forge-13",
    "tier": "B1 in Context",
    "concept": "narzędnik",
    "icon": "[icon:book]",
    "task": "I am interested in history.",
    "translation": "Interesuję się historią.",
    "correctSequence": [
      "Interesuję",
      "się",
      "historią"
    ],
    "distractors": [
      "historię",
      "historii"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Interesować się takes the instrumental.",
    "hint": "Build this model sentence: Interesuję się historią."
  },
  {
    "id": "deep-forge-14",
    "tier": "B1 in Context",
    "concept": "narzędnik",
    "icon": "[icon:book]",
    "task": "I am talking with my neighbour.",
    "translation": "Rozmawiam z sąsiadem.",
    "correctSequence": [
      "Rozmawiam",
      "z",
      "sąsiadem"
    ],
    "distractors": [
      "sąsiada",
      "sąsiadzie"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Z meaning with takes the instrumental.",
    "hint": "Build this model sentence: Rozmawiam z sąsiadem."
  },
  {
    "id": "deep-forge-15",
    "tier": "B1 in Context",
    "concept": "narzędnik",
    "icon": "[icon:book]",
    "task": "I am going to town by tram.",
    "translation": "Jadę do miasta tramwajem.",
    "correctSequence": [
      "Jadę",
      "do",
      "miasta",
      "tramwajem"
    ],
    "distractors": [
      "tramwaju",
      "tramwaj"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Use instrumental for means of transport.",
    "hint": "Build this model sentence: Jadę do miasta tramwajem."
  },
  {
    "id": "deep-forge-16",
    "tier": "B1 in Context",
    "concept": "narzędnik",
    "icon": "[icon:book]",
    "task": "My sister is a doctor.",
    "translation": "Moja siostra jest lekarką.",
    "correctSequence": [
      "Moja",
      "siostra",
      "jest",
      "lekarką"
    ],
    "distractors": [
      "lekarka",
      "lekarkę"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "A profession after być uses instrumental.",
    "hint": "Build this model sentence: Moja siostra jest lekarką."
  },
  {
    "id": "deep-forge-17",
    "tier": "B1 in Context",
    "concept": "miejscownik",
    "icon": "[icon:book]",
    "task": "We live in a small town.",
    "translation": "Mieszkamy w małym mieście.",
    "correctSequence": [
      "Mieszkamy",
      "w",
      "małym",
      "mieście"
    ],
    "distractors": [
      "miasta",
      "miastem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "W for location takes locative.",
    "hint": "Build this model sentence: Mieszkamy w małym mieście."
  },
  {
    "id": "deep-forge-18",
    "tier": "B1 in Context",
    "concept": "miejscownik",
    "icon": "[icon:book]",
    "task": "I am thinking about the future.",
    "translation": "Myślę o przyszłości.",
    "correctSequence": [
      "Myślę",
      "o",
      "przyszłości"
    ],
    "distractors": [
      "przyszłość",
      "przyszłością"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Myśleć o takes locative.",
    "hint": "Build this model sentence: Myślę o przyszłości."
  },
  {
    "id": "deep-forge-19",
    "tier": "B1 in Context",
    "concept": "miejscownik",
    "icon": "[icon:book]",
    "task": "We will meet by the station.",
    "translation": "Spotkamy się przy dworcu.",
    "correctSequence": [
      "Spotkamy",
      "się",
      "przy",
      "dworcu"
    ],
    "distractors": [
      "dworca",
      "dworcem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Przy takes locative.",
    "hint": "Build this model sentence: Spotkamy się przy dworcu."
  },
  {
    "id": "deep-forge-20",
    "tier": "B1 in Context",
    "concept": "miejscownik",
    "icon": "[icon:book]",
    "task": "After lunch we will go for a walk.",
    "translation": "Po obiedzie pójdziemy na spacer.",
    "correctSequence": [
      "Po",
      "obiedzie",
      "pójdziemy",
      "na",
      "spacer"
    ],
    "distractors": [
      "obiadu",
      "obiadem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Po meaning after takes locative.",
    "hint": "Build this model sentence: Po obiedzie pójdziemy na spacer."
  },
  {
    "id": "deep-forge-21",
    "tier": "B1 in Context",
    "concept": "mianownik",
    "icon": "[icon:book]",
    "task": "The new neighbours live next door.",
    "translation": "Nowi sąsiedzi mieszkają obok.",
    "correctSequence": [
      "Nowi",
      "sąsiedzi",
      "mieszkają",
      "obok"
    ],
    "distractors": [
      "sąsiadów",
      "sąsiadami"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "The subject uses nominative.",
    "hint": "Build this model sentence: Nowi sąsiedzi mieszkają obok."
  },
  {
    "id": "deep-forge-22",
    "tier": "B1 in Context",
    "concept": "mianownik",
    "icon": "[icon:book]",
    "task": "These children are tired.",
    "translation": "Te dzieci są zmęczone.",
    "correctSequence": [
      "Te",
      "dzieci",
      "są",
      "zmęczone"
    ],
    "distractors": [
      "zmęczeni",
      "zmęczonych"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Dzieci takes non-masculine-personal plural agreement.",
    "hint": "Build this model sentence: Te dzieci są zmęczone."
  },
  {
    "id": "deep-forge-23",
    "tier": "B1 in Context",
    "concept": "wołacz",
    "icon": "[icon:book]",
    "task": "Mr Marek, please wait.",
    "translation": "Panie Marku, proszę zaczekać.",
    "correctSequence": [
      "Panie",
      "Marku",
      "proszę",
      "zaczekać"
    ],
    "distractors": [
      "Marek",
      "Markiem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Use vocative when addressing someone directly.",
    "hint": "Build this model sentence: Panie Marku, proszę zaczekać."
  },
  {
    "id": "deep-forge-24",
    "tier": "B1 in Context",
    "concept": "wołacz",
    "icon": "[icon:book]",
    "task": "Dear Ania, thank you for the letter.",
    "translation": "Droga Aniu, dziękuję za list.",
    "correctSequence": [
      "Droga",
      "Aniu",
      "dziękuję",
      "za",
      "list"
    ],
    "distractors": [
      "Ania",
      "Anią"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Ania becomes Aniu in vocative.",
    "hint": "Build this model sentence: Droga Aniu, dziękuję za list."
  },
  {
    "id": "deep-forge-25",
    "tier": "B1 in Context",
    "concept": "Aspect",
    "icon": "[icon:book]",
    "task": "I finally wrote the whole report.",
    "translation": "Wreszcie napisałem cały raport.",
    "correctSequence": [
      "Wreszcie",
      "napisałem",
      "cały",
      "raport"
    ],
    "distractors": [
      "piszę",
      "napiszę"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "The completed past action uses perfective.",
    "hint": "Build this model sentence: Wreszcie napisałem cały raport."
  },
  {
    "id": "deep-forge-26",
    "tier": "B1 in Context",
    "concept": "Aspect",
    "icon": "[icon:book]",
    "task": "I read every day before bed.",
    "translation": "Codziennie czytam przed snem.",
    "correctSequence": [
      "Codziennie",
      "czytam",
      "przed",
      "snem"
    ],
    "distractors": [
      "przeczytam",
      "czytać"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "A regular present habit uses imperfective.",
    "hint": "Build this model sentence: Codziennie czytam przed snem."
  },
  {
    "id": "deep-forge-27",
    "tier": "B1 in Context",
    "concept": "Conditional",
    "icon": "[icon:book]",
    "task": "If I had time, I would go to the pool.",
    "translation": "Gdybym miał czas, poszedłbym na basen.",
    "correctSequence": [
      "Gdybym",
      "miał",
      "czas",
      "poszedłbym",
      "na",
      "basen"
    ],
    "distractors": [
      "poszedłem",
      "pójdę"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Use the conditional for the hypothetical result.",
    "hint": "Build this model sentence: Gdybym miał czas, poszedłbym na basen."
  },
  {
    "id": "deep-forge-28",
    "tier": "B1 in Context",
    "concept": "Comparison",
    "icon": "[icon:book]",
    "task": "This room is bigger than that one.",
    "translation": "Ten pokój jest większy niż tamten.",
    "correctSequence": [
      "Ten",
      "pokój",
      "jest",
      "większy",
      "niż",
      "tamten"
    ],
    "distractors": [
      "największy",
      "duży"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Niż introduces a comparative.",
    "hint": "Build this model sentence: Ten pokój jest większy niż tamten."
  },
  {
    "id": "deep-forge-29",
    "tier": "B1 in Context",
    "concept": "Pronouns",
    "icon": "[icon:book]",
    "task": "This is a person I trust.",
    "translation": "To jest osoba, której ufam.",
    "correctSequence": [
      "To",
      "jest",
      "osoba",
      "której",
      "ufam"
    ],
    "distractors": [
      "którą",
      "która"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Ufać takes dative.",
    "hint": "Build this model sentence: To jest osoba, której ufam."
  },
  {
    "id": "deep-forge-30",
    "tier": "B1 in Context",
    "concept": "Connectors",
    "icon": "[icon:book]",
    "task": "I stayed home because I was ill.",
    "translation": "Zostałem w domu, ponieważ byłem chory.",
    "correctSequence": [
      "Zostałem",
      "w",
      "domu",
      "ponieważ",
      "byłem",
      "chory"
    ],
    "distractors": [
      "dlatego",
      "więc"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Ponieważ introduces a reason.",
    "hint": "Build this model sentence: Zostałem w domu, ponieważ byłem chory."
  },
  {
    "id": "deep-forge-31",
    "tier": "B1 in Context",
    "concept": "Connectors",
    "icon": "[icon:book]",
    "task": "It was cold, so I put on a jacket.",
    "translation": "Było zimno, więc założyłam kurtkę.",
    "correctSequence": [
      "Było",
      "zimno",
      "więc",
      "założyłam",
      "kurtkę"
    ],
    "distractors": [
      "ponieważ",
      "żeby"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Więc introduces a consequence.",
    "hint": "Build this model sentence: Było zimno, więc założyłam kurtkę."
  },
  {
    "id": "deep-forge-32",
    "tier": "B1 in Context",
    "concept": "Imperative",
    "icon": "[icon:book]",
    "task": "Please wait for your turn.",
    "translation": "Proszę poczekać na swoją kolej.",
    "correctSequence": [
      "Proszę",
      "poczekać",
      "na",
      "swoją",
      "kolej"
    ],
    "distractors": [
      "poczekam",
      "poczekałem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Proszę plus infinitive is a polite instruction.",
    "hint": "Build this model sentence: Proszę poczekać na swoją kolej."
  },
  {
    "id": "deep-forge-33",
    "tier": "B1 in Context",
    "concept": "Agreement",
    "icon": "[icon:book]",
    "task": "Yesterday the students passed the exam.",
    "translation": "Wczoraj studenci zdali egzamin.",
    "correctSequence": [
      "Wczoraj",
      "studenci",
      "zdali",
      "egzamin"
    ],
    "distractors": [
      "zdały",
      "zdał"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Masculine-personal plural takes -li.",
    "hint": "Build this model sentence: Wczoraj studenci zdali egzamin."
  },
  {
    "id": "deep-forge-34",
    "tier": "B1 in Context",
    "concept": "Future",
    "icon": "[icon:book]",
    "task": "Tomorrow I will work from home.",
    "translation": "Jutro będę pracować w domu.",
    "correctSequence": [
      "Jutro",
      "będę",
      "pracować",
      "w",
      "domu"
    ],
    "distractors": [
      "pracuję",
      "pracowałem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Będę plus infinitive forms the imperfective future.",
    "hint": "Build this model sentence: Jutro będę pracować w domu."
  },
  {
    "id": "deep-forge-35",
    "tier": "B1 in Context",
    "concept": "Orthography",
    "icon": "[icon:book]",
    "task": "Next week I will visit friends.",
    "translation": "W przyszłym tygodniu odwiedzę przyjaciół.",
    "correctSequence": [
      "W",
      "przyszłym",
      "tygodniu",
      "odwiedzę",
      "przyjaciół"
    ],
    "distractors": [
      "pszyszłym",
      "przyszłum"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Remember the spelling of przyszły.",
    "hint": "Build this model sentence: W przyszłym tygodniu odwiedzę przyjaciół."
  }
]);

FORGE_DATA.push(...[
  {
    "id": "phase2-grammar-0",
    "tier": "B1 in Context",
    "concept": "dopełniacz",
    "icon": "[icon:book]",
    "task": "I have not yet received a reply to my letter.",
    "translation": "Nie otrzymałam jeszcze odpowiedzi na mój list.",
    "correctSequence": [
      "Nie",
      "otrzymałam",
      "jeszcze",
      "odpowiedzi",
      "na",
      "mój",
      "list"
    ],
    "distractors": [
      "odpowiedź",
      "odpowiedzią"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Negated direct object: genitive.",
    "hint": "Build this model sentence: Nie otrzymałam jeszcze odpowiedzi na mój list."
  },
  {
    "id": "phase2-grammar-1",
    "tier": "B1 in Context",
    "concept": "dopełniacz",
    "icon": "[icon:book]",
    "task": "We lack free time.",
    "translation": "Brakuje nam wolnego czasu.",
    "correctSequence": [
      "Brakuje",
      "nam",
      "wolnego",
      "czasu"
    ],
    "distractors": [
      "czas",
      "czasem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Brakować takes genitive for what is missing.",
    "hint": "Build this model sentence: Brakuje nam wolnego czasu."
  },
  {
    "id": "phase2-grammar-2",
    "tier": "B1 in Context",
    "concept": "dopełniacz",
    "icon": "[icon:book]",
    "task": "I am just returning from work.",
    "translation": "Wracam właśnie z pracy.",
    "correctSequence": [
      "Wracam",
      "właśnie",
      "z",
      "pracy"
    ],
    "distractors": [
      "pracę",
      "pracą"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Z meaning from takes genitive.",
    "hint": "Build this model sentence: Wracam właśnie z pracy."
  },
  {
    "id": "phase2-grammar-3",
    "tier": "B1 in Context",
    "concept": "celownik",
    "icon": "[icon:book]",
    "task": "I am looking closely at the new building.",
    "translation": "Przyglądam się nowemu budynkowi.",
    "correctSequence": [
      "Przyglądam",
      "się",
      "nowemu",
      "budynkowi"
    ],
    "distractors": [
      "budynek",
      "budynkiem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Przyglądać się takes dative.",
    "hint": "Build this model sentence: Przyglądam się nowemu budynkowi."
  },
  {
    "id": "phase2-grammar-4",
    "tier": "B1 in Context",
    "concept": "celownik",
    "icon": "[icon:book]",
    "task": "We thank all participants.",
    "translation": "Dziękujemy wszystkim uczestnikom.",
    "correctSequence": [
      "Dziękujemy",
      "wszystkim",
      "uczestnikom"
    ],
    "distractors": [
      "uczestników",
      "uczestnikami"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Dziękować takes dative for the person.",
    "hint": "Build this model sentence: Dziękujemy wszystkim uczestnikom."
  },
  {
    "id": "phase2-grammar-5",
    "tier": "B1 in Context",
    "concept": "celownik",
    "icon": "[icon:book]",
    "task": "I returned the book to my friend.",
    "translation": "Oddałam książkę koleżance.",
    "correctSequence": [
      "Oddałam",
      "książkę",
      "koleżance"
    ],
    "distractors": [
      "koleżankę",
      "koleżanką"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "The recipient takes dative.",
    "hint": "Build this model sentence: Oddałam książkę koleżance."
  },
  {
    "id": "phase2-grammar-6",
    "tier": "B1 in Context",
    "concept": "biernik",
    "icon": "[icon:book]",
    "task": "I invited the new neighbours to dinner.",
    "translation": "Zaprosiłem nowych sąsiadów na kolację.",
    "correctSequence": [
      "Zaprosiłem",
      "nowych",
      "sąsiadów",
      "na",
      "kolację"
    ],
    "distractors": [
      "sąsiedzi",
      "sąsiadami"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Masculine-personal plural accusative matches genitive.",
    "hint": "Build this model sentence: Zaprosiłem nowych sąsiadów na kolację."
  },
  {
    "id": "phase2-grammar-7",
    "tier": "B1 in Context",
    "concept": "biernik",
    "icon": "[icon:book]",
    "task": "Please sign this agreement.",
    "translation": "Proszę podpisać tę umowę.",
    "correctSequence": [
      "Proszę",
      "podpisać",
      "tę",
      "umowę"
    ],
    "distractors": [
      "umowa",
      "umową"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "The direct object takes accusative.",
    "hint": "Build this model sentence: Proszę podpisać tę umowę."
  },
  {
    "id": "phase2-grammar-8",
    "tier": "B1 in Context",
    "concept": "biernik",
    "icon": "[icon:book]",
    "task": "We are waiting for an important message.",
    "translation": "Czekamy na ważną wiadomość.",
    "correctSequence": [
      "Czekamy",
      "na",
      "ważną",
      "wiadomość"
    ],
    "distractors": [
      "ważnej",
      "ważna"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Czekać na takes accusative.",
    "hint": "Build this model sentence: Czekamy na ważną wiadomość."
  },
  {
    "id": "phase2-grammar-9",
    "tier": "B1 in Context",
    "concept": "narzędnik",
    "icon": "[icon:book]",
    "task": "I deal with customer service.",
    "translation": "Zajmuję się obsługą klientów.",
    "correctSequence": [
      "Zajmuję",
      "się",
      "obsługą",
      "klientów"
    ],
    "distractors": [
      "obsługę",
      "obsługi"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Zajmować się takes instrumental.",
    "hint": "Build this model sentence: Zajmuję się obsługą klientów."
  },
  {
    "id": "phase2-grammar-10",
    "tier": "B1 in Context",
    "concept": "narzędnik",
    "icon": "[icon:book]",
    "task": "I spoke with the new manager.",
    "translation": "Rozmawiałam z nowym kierownikiem.",
    "correctSequence": [
      "Rozmawiałam",
      "z",
      "nowym",
      "kierownikiem"
    ],
    "distractors": [
      "kierownika",
      "kierownikowi"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Z meaning with takes instrumental.",
    "hint": "Build this model sentence: Rozmawiałam z nowym kierownikiem."
  },
  {
    "id": "phase2-grammar-11",
    "tier": "B1 in Context",
    "concept": "narzędnik",
    "icon": "[icon:book]",
    "task": "We are going to the seaside by car.",
    "translation": "Jedziemy nad morze samochodem.",
    "correctSequence": [
      "Jedziemy",
      "nad",
      "morze",
      "samochodem"
    ],
    "distractors": [
      "samochodu",
      "samochód"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Means of transport takes instrumental.",
    "hint": "Build this model sentence: Jedziemy nad morze samochodem."
  },
  {
    "id": "phase2-grammar-12",
    "tier": "B1 in Context",
    "concept": "miejscownik",
    "icon": "[icon:book]",
    "task": "We are thinking about a trip together.",
    "translation": "Myślimy o wspólnym wyjeździe.",
    "correctSequence": [
      "Myślimy",
      "o",
      "wspólnym",
      "wyjeździe"
    ],
    "distractors": [
      "wyjazd",
      "wyjazdem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "O meaning about takes locative.",
    "hint": "Build this model sentence: Myślimy o wspólnym wyjeździe."
  },
  {
    "id": "phase2-grammar-13",
    "tier": "B1 in Context",
    "concept": "miejscownik",
    "icon": "[icon:book]",
    "task": "We will meet by the main entrance.",
    "translation": "Spotkamy się przy głównym wejściu.",
    "correctSequence": [
      "Spotkamy",
      "się",
      "przy",
      "głównym",
      "wejściu"
    ],
    "distractors": [
      "wejście",
      "wejściem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Przy takes locative.",
    "hint": "Build this model sentence: Spotkamy się przy głównym wejściu."
  },
  {
    "id": "phase2-grammar-14",
    "tier": "B1 in Context",
    "concept": "miejscownik",
    "icon": "[icon:book]",
    "task": "After a long break I returned to studying.",
    "translation": "Po długiej przerwie wróciłam do nauki.",
    "correctSequence": [
      "Po",
      "długiej",
      "przerwie",
      "wróciłam",
      "do",
      "nauki"
    ],
    "distractors": [
      "przerwę",
      "przerwą"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Po in this time expression takes locative.",
    "hint": "Build this model sentence: Po długiej przerwie wróciłam do nauki."
  },
  {
    "id": "phase2-grammar-15",
    "tier": "B1 in Context",
    "concept": "mianownik",
    "icon": "[icon:book]",
    "task": "Both female friends are ready.",
    "translation": "Obie koleżanki są gotowe.",
    "correctSequence": [
      "Obie",
      "koleżanki",
      "są",
      "gotowe"
    ],
    "distractors": [
      "gotowi",
      "gotowych"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Non-masculine-personal plural agreement.",
    "hint": "Build this model sentence: Obie koleżanki są gotowe."
  },
  {
    "id": "phase2-grammar-16",
    "tier": "B1 in Context",
    "concept": "mianownik",
    "icon": "[icon:book]",
    "task": "These employees are very experienced.",
    "translation": "Ci pracownicy są bardzo doświadczeni.",
    "correctSequence": [
      "Ci",
      "pracownicy",
      "są",
      "bardzo",
      "doświadczeni"
    ],
    "distractors": [
      "doświadczone",
      "doświadczonych"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Masculine-personal plural agreement.",
    "hint": "Build this model sentence: Ci pracownicy są bardzo doświadczeni."
  },
  {
    "id": "phase2-grammar-17",
    "tier": "B1 in Context",
    "concept": "wołacz",
    "icon": "[icon:book]",
    "task": "Dear Piotr, thank you for your help.",
    "translation": "Drogi Piotrze, dziękuję za pomoc.",
    "correctSequence": [
      "Drogi",
      "Piotrze",
      "dziękuję",
      "za",
      "pomoc"
    ],
    "distractors": [
      "Piotr",
      "Piotrem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Direct address uses vocative.",
    "hint": "Build this model sentence: Drogi Piotrze, dziękuję za pomoc."
  },
  {
    "id": "phase2-grammar-18",
    "tier": "B1 in Context",
    "concept": "wołacz",
    "icon": "[icon:book]",
    "task": "Ms Anna, do you have a moment?",
    "translation": "Pani Anno, czy ma pani chwilę?",
    "correctSequence": [
      "Pani",
      "Anno",
      "czy",
      "ma",
      "pani",
      "chwilę"
    ],
    "distractors": [
      "Anna",
      "Anną"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Anna becomes Anno in direct address.",
    "hint": "Build this model sentence: Pani Anno, czy ma pani chwilę?"
  },
  {
    "id": "phase2-grammar-19",
    "tier": "B1 in Context",
    "concept": "Aspect",
    "icon": "[icon:book]",
    "task": "Every morning I read the news.",
    "translation": "Codziennie rano czytam wiadomości.",
    "correctSequence": [
      "Codziennie",
      "rano",
      "czytam",
      "wiadomości"
    ],
    "distractors": [
      "przeczytam",
      "czytałem"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Repeated present actions use imperfective.",
    "hint": "Build this model sentence: Codziennie rano czytam wiadomości."
  },
  {
    "id": "phase2-grammar-20",
    "tier": "B1 in Context",
    "concept": "Aspect",
    "icon": "[icon:book]",
    "task": "Yesterday I read the whole book from beginning to end.",
    "translation": "Wczoraj przeczytałam całą książkę od początku do końca.",
    "correctSequence": [
      "Wczoraj",
      "przeczytałam",
      "całą",
      "książkę",
      "od",
      "początku",
      "do",
      "końca"
    ],
    "distractors": [
      "przeczytam",
      "czytam"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "A completed past action uses perfective here.",
    "hint": "Build this model sentence: Wczoraj przeczytałam całą książkę od początku do końca."
  },
  {
    "id": "phase2-grammar-21",
    "tier": "B1 in Context",
    "concept": "Conditional",
    "icon": "[icon:book]",
    "task": "In your place I would talk to the boss.",
    "translation": "Na twoim miejscu porozmawiałbym z szefem.",
    "correctSequence": [
      "Na",
      "twoim",
      "miejscu",
      "porozmawiałbym",
      "z",
      "szefem"
    ],
    "distractors": [
      "porozmawiam",
      "porozmawiasz"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "-bym expresses hypothetical advice.",
    "hint": "Build this model sentence: Na twoim miejscu porozmawiałbym z szefem."
  },
  {
    "id": "phase2-grammar-22",
    "tier": "B1 in Context",
    "concept": "Conditional",
    "icon": "[icon:book]",
    "task": "If we had more time, we would go to the mountains.",
    "translation": "Gdybyśmy mieli więcej czasu, pojechalibyśmy w góry.",
    "correctSequence": [
      "Gdybyśmy",
      "mieli",
      "więcej",
      "czasu",
      "pojechalibyśmy",
      "w",
      "góry"
    ],
    "distractors": [
      "pojedziemy",
      "jedziemy"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Match gdybyśmy with the conditional plural.",
    "hint": "Build this model sentence: Gdybyśmy mieli więcej czasu, pojechalibyśmy w góry."
  },
  {
    "id": "phase2-grammar-23",
    "tier": "B1 in Context",
    "concept": "Pronouns",
    "icon": "[icon:book]",
    "task": "This is a person whom I trust.",
    "translation": "To jest osoba, której ufam.",
    "correctSequence": [
      "To",
      "jest",
      "osoba",
      "której",
      "ufam"
    ],
    "distractors": [
      "którą",
      "która"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Ufać takes dative; feminine relative pronoun is której.",
    "hint": "Build this model sentence: To jest osoba, której ufam."
  },
  {
    "id": "phase2-grammar-24",
    "tier": "B1 in Context",
    "concept": "Pronouns",
    "icon": "[icon:book]",
    "task": "I do not know the man who lives here.",
    "translation": "Nie znam człowieka, który tu mieszka.",
    "correctSequence": [
      "Nie",
      "znam",
      "człowieka",
      "który",
      "tu",
      "mieszka"
    ],
    "distractors": [
      "którego",
      "którym"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "The relative pronoun is the subject of mieszka.",
    "hint": "Build this model sentence: Nie znam człowieka, który tu mieszka."
  },
  {
    "id": "phase2-grammar-25",
    "tier": "B1 in Context",
    "concept": "Connectors",
    "icon": "[icon:book]",
    "task": "Although it was cold, we went for a walk.",
    "translation": "Chociaż było zimno, poszliśmy na spacer.",
    "correctSequence": [
      "Chociaż",
      "było",
      "zimno",
      "poszliśmy",
      "na",
      "spacer"
    ],
    "distractors": [
      "Ponieważ",
      "Dlatego"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Chociaż introduces contrast.",
    "hint": "Build this model sentence: Chociaż było zimno, poszliśmy na spacer."
  },
  {
    "id": "phase2-grammar-26",
    "tier": "B1 in Context",
    "concept": "Connectors",
    "icon": "[icon:book]",
    "task": "I stayed at home because I felt unwell.",
    "translation": "Zostałam w domu, ponieważ źle się czułam.",
    "correctSequence": [
      "Zostałam",
      "w",
      "domu",
      "ponieważ",
      "źle",
      "się",
      "czułam"
    ],
    "distractors": [
      "dlatego",
      "żeby"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Ponieważ introduces a reason.",
    "hint": "Build this model sentence: Zostałam w domu, ponieważ źle się czułam."
  },
  {
    "id": "phase2-grammar-27",
    "tier": "B1 in Context",
    "concept": "Comparison",
    "icon": "[icon:book]",
    "task": "This room is bigger than that one.",
    "translation": "Ten pokój jest większy od tamtego.",
    "correctSequence": [
      "Ten",
      "pokój",
      "jest",
      "większy",
      "od",
      "tamtego"
    ],
    "distractors": [
      "największy",
      "dużego"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Use comparative with od.",
    "hint": "Build this model sentence: Ten pokój jest większy od tamtego."
  },
  {
    "id": "phase2-grammar-28",
    "tier": "B1 in Context",
    "concept": "Comparison",
    "icon": "[icon:book]",
    "task": "It was the most interesting lecture in the whole course.",
    "translation": "To był najciekawszy wykład na całym kursie.",
    "correctSequence": [
      "To",
      "był",
      "najciekawszy",
      "wykład",
      "na",
      "całym",
      "kursie"
    ],
    "distractors": [
      "ciekawszego",
      "ciekawym"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Naj- forms the superlative.",
    "hint": "Build this model sentence: To był najciekawszy wykład na całym kursie."
  },
  {
    "id": "phase2-grammar-29",
    "tier": "B1 in Context",
    "concept": "Imperative",
    "icon": "[icon:book]",
    "task": "Please close the window before leaving.",
    "translation": "Proszę, zamknij okno przed wyjściem.",
    "correctSequence": [
      "Proszę",
      "zamknij",
      "okno",
      "przed",
      "wyjściem"
    ],
    "distractors": [
      "zamkniesz",
      "zamknął"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Informal singular imperative.",
    "hint": "Build this model sentence: Proszę, zamknij okno przed wyjściem."
  },
  {
    "id": "phase2-grammar-30",
    "tier": "B1 in Context",
    "concept": "Future",
    "icon": "[icon:book]",
    "task": "Tomorrow we will be discussing the test results.",
    "translation": "Jutro będziemy omawiać wyniki badań.",
    "correctSequence": [
      "Jutro",
      "będziemy",
      "omawiać",
      "wyniki",
      "badań"
    ],
    "distractors": [
      "omówimy",
      "omawiamy"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Będziemy plus imperfective infinitive.",
    "hint": "Build this model sentence: Jutro będziemy omawiać wyniki badań."
  },
  {
    "id": "phase2-grammar-31",
    "tier": "B1 in Context",
    "concept": "Orthography",
    "icon": "[icon:book]",
    "task": "You will receive an answer soon.",
    "translation": "Wkrótce otrzymasz odpowiedź.",
    "correctSequence": [
      "Wkrótce",
      "otrzymasz",
      "odpowiedź"
    ],
    "distractors": [
      "Wkrutce",
      "W krótce"
    ],
    "xp": 100,
    "difficulty": 2,
    "grammar_note": "Wkrótce is written together with ó.",
    "hint": "Build this model sentence: Wkrótce otrzymasz odpowiedź."
  }
]);

FORGE_DATA.push(...[{"id": "final-pattern-0", "tier": "B1 Practice", "concept": "Dzięki takes dative.", "icon": "[icon:book]", "task": "Thanks to the help, we caught the train.", "translation": "Dzięki pomocy zdążyliśmy na pociąg.", "correctSequence": ["Dzięki", "pomocy", "zdążyliśmy", "na", "pociąg"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Dzięki takes dative.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-1", "tier": "B1 Practice", "concept": "Wbrew takes dative.", "icon": "[icon:book]", "task": "Against the doctor's advice, he went to work.", "translation": "Wbrew radzie lekarza poszedł do pracy.", "correctSequence": ["Wbrew", "radzie", "lekarza", "poszedł", "do", "pracy"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Wbrew takes dative.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-2", "tier": "B1 Practice", "concept": "Negated direct object takes genitive.", "icon": "[icon:book]", "task": "I cannot find the keys.", "translation": "Nie mogę znaleźć kluczy.", "correctSequence": ["Nie", "mogę", "znaleźć", "kluczy"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Negated direct object takes genitive.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-4", "tier": "B1 Practice", "concept": "Zależeć na takes locative.", "icon": "[icon:book]", "task": "Peace matters to me.", "translation": "Zależy mi na spokoju.", "correctSequence": ["Zależy", "mi", "na", "spokoju"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Zależeć na takes locative.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-8", "tier": "B1 Practice", "concept": "Na with destination takes accusative.", "icon": "[icon:book]", "task": "I put the phone on the table.", "translation": "Położyłem telefon na stół.", "correctSequence": ["Położyłem", "telefon", "na", "stół"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Na with destination takes accusative.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-9", "tier": "B1 Practice", "concept": "Na with location takes locative.", "icon": "[icon:book]", "task": "The phone is lying on the table.", "translation": "Telefon leży na stole.", "correctSequence": ["Telefon", "leży", "na", "stole"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Na with location takes locative.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-10", "tier": "B1 Practice", "concept": "Negation takes genitive here.", "icon": "[icon:book]", "task": "I do not know this man.", "translation": "Nie znam tego człowieka.", "correctSequence": ["Nie", "znam", "tego", "człowieka"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Negation takes genitive here.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-12", "tier": "B1 Practice", "concept": "Masculine personal nominative plural.", "icon": "[icon:book]", "task": "All students arrived on time.", "translation": "Wszyscy studenci przyszli punktualnie.", "correctSequence": ["Wszyscy", "studenci", "przyszli", "punktualnie"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Masculine personal nominative plural.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-13", "tier": "B1 Practice", "concept": "Dwie takes nominative plural here.", "icon": "[icon:book]", "task": "Two women are waiting for the bus.", "translation": "Dwie kobiety czekają na autobus.", "correctSequence": ["Dwie", "kobiety", "czekają", "na", "autobus"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Dwie takes nominative plural here.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-14", "tier": "B1 Practice", "concept": "Pięć takes genitive plural here.", "icon": "[icon:book]", "task": "Five people signed up for the course.", "translation": "Pięć osób zapisało się na kurs.", "correctSequence": ["Pięć", "osób", "zapisało", "się", "na", "kurs"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Pięć takes genitive plural here.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-15", "tier": "B1 Practice", "concept": "Z meaning with takes instrumental.", "icon": "[icon:book]", "task": "I spoke with five people.", "translation": "Rozmawiałam z pięcioma osobami.", "correctSequence": ["Rozmawiałam", "z", "pięcioma", "osobami"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Z meaning with takes instrumental.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-16", "tier": "B1 Practice", "concept": "Lepsze agrees with neuter rozwiązanie.", "icon": "[icon:book]", "task": "This is a better solution than the previous one.", "translation": "To jest lepsze rozwiązanie niż poprzednie.", "correctSequence": ["To", "jest", "lepsze", "rozwiązanie", "niż", "poprzednie"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Lepsze agrees with neuter rozwiązanie.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-17", "tier": "B1 Practice", "concept": "Compare actions with an adverb.", "icon": "[icon:book]", "task": "Ania runs faster than I do.", "translation": "Ania biega szybciej niż ja.", "correctSequence": ["Ania", "biega", "szybciej", "niż", "ja"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Compare actions with an adverb.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-18", "tier": "B1 Practice", "concept": "Gdybym pairs with conditional.", "icon": "[icon:book]", "task": "If I had time, I would go to the cinema.", "translation": "Gdybym miała czas, poszłabym do kina.", "correctSequence": ["Gdybym", "miała", "czas", "poszłabym", "do", "kina"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Gdybym pairs with conditional.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-20", "tier": "B1 Practice", "concept": "Zapomnij is the imperative.", "icon": "[icon:book]", "task": "Do not forget the meeting!", "translation": "Nie zapomnij o spotkaniu!", "correctSequence": ["Nie", "zapomnij", "o", "spotkaniu"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Zapomnij is the imperative.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-21", "tier": "B1 Practice", "concept": "The relative pronoun is accusative here.", "icon": "[icon:book]", "task": "This is the book I received from my mother.", "translation": "To jest książka, którą dostałam od mamy.", "correctSequence": ["To", "jest", "książka", "którą", "dostałam", "od", "mamy"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "The relative pronoun is accusative here.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-22", "tier": "B1 Practice", "concept": "Masculine personal nominative plural.", "icon": "[icon:book]", "task": "These are the people who helped me.", "translation": "To są ludzie, którzy mi pomogli.", "correctSequence": ["To", "są", "ludzie", "którzy", "mi", "pomogli"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Masculine personal nominative plural.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-23", "tier": "B1 Practice", "concept": "Gdzie asks about location.", "icon": "[icon:book]", "task": "I do not know where he lives.", "translation": "Nie wiem, gdzie on mieszka.", "correctSequence": ["Nie", "wiem", "gdzie", "on", "mieszka"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Gdzie asks about location.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-24", "tier": "B1 Practice", "concept": "Ponieważ introduces a reason.", "icon": "[icon:book]", "task": "I stayed home because it was raining.", "translation": "Zostałam w domu, ponieważ padał deszcz.", "correctSequence": ["Zostałam", "w", "domu", "ponieważ", "padał", "deszcz"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Ponieważ introduces a reason.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-25", "tier": "B1 Practice", "concept": "Chociaż introduces contrast.", "icon": "[icon:book]", "task": "I went for a walk although it was raining.", "translation": "Poszłam na spacer, chociaż padał deszcz.", "correctSequence": ["Poszłam", "na", "spacer", "chociaż", "padał", "deszcz"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Chociaż introduces contrast.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-26", "tier": "B1 Practice", "concept": "Żeby introduces purpose.", "icon": "[icon:book]", "task": "I learn Polish to speak better with neighbors.", "translation": "Uczę się polskiego, żeby lepiej rozmawiać z sąsiadami.", "correctSequence": ["Uczę", "się", "polskiego", "żeby", "lepiej", "rozmawiać", "z", "sąsiadami"], "distractors": ["wczoraj", "bardzo", "tutaj"], "xp": 100, "difficulty": 2, "grammar_note": "Żeby introduces purpose.", "hint": "Build the model sentence. Other word orders may also be grammatical."}, {"id": "final-pattern-27", "tier": "B1 Practice", "concept": "Perfective past emphasizes completion.", "icon": "[icon:book]", "task": "Yesterday I wrote the whole letter.", "translation": "Wczoraj napisałam cały list.", "correctSequence": ["Wczoraj", "napisałam", "cały", "list"], "distractors": ["zawsze", "nigdy", "tam"], "xp": 100, "difficulty": 2, "grammar_note": "Perfective past emphasizes completion.", "hint": "Build the model sentence. Other word orders may also be grammatical."}]);

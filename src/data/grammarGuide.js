// Beginner-first explanations; IDs deliberately match the existing completion records.
export const GRAMMAR_GUIDE = {
 Genders: {title:'Gender: matching words',rule:'A noun names a person, place or thing. In Polish each noun has a gender. In the basic singular form, adjectives (describing words) change to match it.', examples:[['Nowy projekt','A new project','nowy'],['Wielka szansa','A great chance','wielka'],['Dobre życie','A good life','dobre']], deeper:'Endings are clues, not guarantees: mężczyzna is masculine, pani is feminine. Past-tense verbs agree with their subject, not every noun in the sentence.', check:['Which phrase means a good life?',['Dobry życie','Dobre życie','Dobra życie'],1,'Życie is neuter, so use dobre.']},
 Aspects:{title:'Actions: process or result?',rule:'Aspect tells us how we view an action. Use imperfective for an activity, habit or process; use perfective when you present an action as a completed whole or intended result.',examples:[['Robiłem obiad','I was making dinner','robiłem'],['Zrobiłem obiad','I made dinner','zrobiłem']],deeper:'Imperfective does not necessarily mean unfinished. Perfective has no present-tense meaning; zrobię means I will do it. Prefixes are not a reliable universal test.',check:['Which sentence focuses on the completed report?',['Pisałem raport','Napisałem raport'],1,'Napisałem presents the writing as completed.']},
 Cases_1:{title:'Accusative: what do I see or buy?',rule:'A case is a form of a noun that shows its job in a sentence. Many verbs use the accusative for the person or thing affected by the action.',examples:[['Piję kawę','I drink coffee','kawę'],['Kupuję komputer','I buy a computer','komputer'],['Widzę piękną kobietę','I see a beautiful woman','piękną kobietę']],deeper:'Many feminine nouns ending in -a change to -ę; feminine adjectives usually take -ą. Masculine inanimate nouns often stay unchanged; masculine animate nouns often take the genitive form.',check:['Choose the correct form after piję.',['kawa','kawę','kawy'],1,'Kawa is a feminine direct object here: kawę.']},
 Negation:{title:'Negation: mam → nie mam',rule:'When you negate a verb with an accusative direct object, that object normally changes to genitive. Nie does not change every noun in a sentence.',examples:[['Mam czas','I have time','czas'],['Nie mam czasu','I have no time','czasu'],['Nie jestem lekarzem','I am not a doctor','lekarzem']],deeper:'The last example stays instrumental because the original construction uses instrumental. Some verbs already require genitive even without negation.',check:['Which means I have no time?',['Nie mam czas','Nie mam czasu'],1,'The accusative object czas changes to genitive czasu.']},
 Genitive:{title:'Genitive: of, without and to',rule:'Genitive is a noun form used for possession, quantities and after certain prepositions (small words such as do and bez). Learn these as useful phrases.',examples:[['Samochód brata','My brother’s car','brata'],['Idę do sklepu','I am going to the shop','sklepu'],['Kawa bez cukru','Coffee without sugar','cukru'],['Dużo czasu','A lot of time','czasu']],deeper:'Masculine singular nouns may take -a or -u. Z meaning from takes genitive; z meaning with takes instrumental. Learn the forms with examples.',check:['Choose the phrase for coffee without sugar.',['Kawa bez cukier','Kawa bez cukru'],1,'Bez requires genitive: cukru.']},
 Dative:{title:'Dative: to whom?',rule:'Dative marks a recipient or someone affected by an action. In podoba mi się, the thing you like is the subject (the thing the sentence is about).',examples:[['Dałem książkę bratu','I gave a book to my brother','bratu'],['Podoba mi się ten film','I like this film','mi'],['To mi nie odpowiada','That does not suit me','mi']],deeper:'Many masculine nouns take -owi, but brat takes -u. Neuter nouns commonly take -u. Lubię ten film is also correct Polish; it uses a different construction.',check:['Which means I like these films?',['Podoba mi się te filmy','Podobają mi się te filmy'],1,'Filmy is plural, so the verb is podobają.']},
 Conditional:{title:'Conditional: saying would',rule:'Use the conditional for polite requests and imagined situations. Build it from the past-tense base plus by and a person ending: chciał + by + m.',examples:[['Zrobiłbym','I would do it (male speaker)','bym'],['Chciałabym kawę','I would like a coffee (female speaker)','bym']],deeper:'The base reflects gender and number: poszedłbym / poszłabym. The particle can also attach to words such as gdy: gdybym.',check:['Which would a woman say to order coffee politely?',['Chciałbym kawę','Chciałabym kawę'],1,'Chciała is the feminine base; add bym.']},
 Instrumental:{title:'Instrumental: roles and tools',rule:'Use instrumental for a noun describing a role after być (to be), and often for the tool or means of transport you use.',examples:[['Jestem menedżerem','I am a manager','menedżerem'],['Jadę autem','I am travelling by car','autem'],['Piszę długopisem','I write with a pen','długopisem']],deeper:'An adjective alone after być normally stays nominative: jestem zmęczony. A noun phrase describing a role normally uses instrumental: jestem dobrym lekarzem.',check:['Which means I write with a pen?',['Piszę długopis','Piszę długopisem'],1,'The pen is the tool, so use instrumental.']},
 RelativeClauses:{title:'Który: joining two ideas',rule:'Który means who, which or that. First match the noun’s gender and number; then choose the case required by its job in the second part of the sentence.',examples:[['To jest książka, którą czytam.','This is the book I am reading.','którą'],['Dom, w którym mieszkam','The house where I live','w którym']],deeper:'The noun in the first clause and the relative pronoun need not have the same case. Czytam requires accusative; w for a location requires locative.',check:['Choose the missing word: To jest kobieta, ___ pracuje tutaj.',['która','którą'],0,'The woman is the subject of pracuje, so use która.']},
 Motion:{title:'Movement: walking or travelling?',rule:'Choose a movement verb by how you travel and whether you describe one directed journey or a habit.',examples:[['Idę do kina','I am walking to the cinema','idę'],['Jadę do Krakowa','I am travelling to Kraków by vehicle','jadę'],['Lecę do Nowego Jorku','I am flying to New York','lecę']],deeper:'Idę and jadę describe directed movement; chodzę and jeżdżę often describe habits or movement in different directions. Jadę can also be used more generally for a trip.',check:['Which describes a regular trip by bus?',['Jadę teraz autobusem','Jeżdżę autobusem codziennie'],1,'Jeżdżę describes repeated travel.']},
 Numbers:{title:'Counting: one, two, five',rule:'Start with ordinary non-personal nouns in the nominative: one uses singular, two to four use plural, and five to ten use genitive plural.',examples:[['Jeden pies','One dog','pies'],['Dwa psy','Two dogs','psy'],['Pięć psów','Five dogs','psów'],['Dziesięć minut','Ten minutes','minut']],deeper:'Compound numbers ending in 2–4 usually follow the two-to-four pattern, except 12–14: 22 psy, 12 psów. Masculine-personal nouns and other sentence cases have additional rules.',check:['Which means seven minutes?',['Siedem minuty','Siedem minut'],1,'Seven takes genitive plural: minut.']}
};

Object.assign(GRAMMAR_GUIDE, {
  "deep-lesson-1": {
    "title": "dopełniacz · pracy",
    "rule": "Szukać takes the genitive.",
    "examples": [
      [
        "Szukam nowej pracy.",
        "I am looking for a new job.",
        "pracy"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Szukam nowej ___.",
      [
        "pracę",
        "pracą",
        "pracy"
      ],
      2,
      "Szukać takes the genitive."
    ]
  },
  "deep-lesson-5": {
    "title": "celownik · bratu",
    "rule": "Pomagać takes the dative.",
    "examples": [
      [
        "Pomagam młodszemu bratu.",
        "I help my younger brother.",
        "bratu"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Pomagam młodszemu ___.",
      [
        "bratem",
        "bratu",
        "brata"
      ],
      1,
      "Pomagać takes the dative."
    ]
  },
  "deep-lesson-9": {
    "title": "biernik · książkę",
    "rule": "Czytać takes an accusative object.",
    "examples": [
      [
        "Czytam ciekawą książkę.",
        "I am reading an interesting book.",
        "książkę"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Czytam ciekawą ___.",
      [
        "książkę",
        "książka",
        "książką"
      ],
      0,
      "Czytać takes an accusative object."
    ]
  },
  "deep-lesson-13": {
    "title": "narzędnik · historią",
    "rule": "Interesować się takes the instrumental.",
    "examples": [
      [
        "Interesuję się historią.",
        "I am interested in history.",
        "historią"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Interesuję się ___.",
      [
        "historię",
        "historii",
        "historią"
      ],
      2,
      "Interesować się takes the instrumental."
    ]
  },
  "deep-lesson-17": {
    "title": "miejscownik · mieście",
    "rule": "W for location takes locative.",
    "examples": [
      [
        "Mieszkamy w małym mieście.",
        "We live in a small town.",
        "mieście"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Mieszkamy w małym ___.",
      [
        "miastem",
        "mieście",
        "miasta"
      ],
      1,
      "W for location takes locative."
    ]
  },
  "deep-lesson-22": {
    "title": "mianownik · zmęczone",
    "rule": "Dzieci takes non-masculine-personal plural agreement.",
    "examples": [
      [
        "Te dzieci są zmęczone.",
        "These children are tired.",
        "zmęczone"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Te dzieci są ___.",
      [
        "zmęczeni",
        "zmęczonych",
        "zmęczone"
      ],
      2,
      "Dzieci takes non-masculine-personal plural agreement."
    ]
  },
  "deep-lesson-23": {
    "title": "wołacz · Marku",
    "rule": "Use vocative when addressing someone directly.",
    "examples": [
      [
        "Panie Marku, proszę zaczekać.",
        "Mr Marek, please wait.",
        "Marku"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Panie ___, proszę zaczekać.",
      [
        "Markiem",
        "Marku",
        "Marek"
      ],
      1,
      "Use vocative when addressing someone directly."
    ]
  },
  "deep-lesson-25": {
    "title": "Aspect · napisałem",
    "rule": "The completed past action uses perfective.",
    "examples": [
      [
        "Wreszcie napisałem cały raport.",
        "I finally wrote the whole report.",
        "napisałem"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Wreszcie ___ cały raport.",
      [
        "piszę",
        "napiszę",
        "napisałem"
      ],
      2,
      "The completed past action uses perfective."
    ]
  },
  "deep-lesson-26": {
    "title": "Aspect · czytam",
    "rule": "A regular present habit uses imperfective.",
    "examples": [
      [
        "Codziennie czytam przed snem.",
        "I read every day before bed.",
        "czytam"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Codziennie ___ przed snem.",
      [
        "czytać",
        "czytam",
        "przeczytam"
      ],
      1,
      "A regular present habit uses imperfective."
    ]
  },
  "deep-lesson-27": {
    "title": "Conditional · poszedłbym",
    "rule": "Use the conditional for the hypothetical result.",
    "examples": [
      [
        "Gdybym miał czas, poszedłbym na basen.",
        "If I had time, I would go to the pool.",
        "poszedłbym"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Gdybym miał czas, ___ na basen.",
      [
        "poszedłbym",
        "poszedłem",
        "pójdę"
      ],
      0,
      "Use the conditional for the hypothetical result."
    ]
  },
  "deep-lesson-28": {
    "title": "Comparison · większy",
    "rule": "Niż introduces a comparative.",
    "examples": [
      [
        "Ten pokój jest większy niż tamten.",
        "This room is bigger than that one.",
        "większy"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Ten pokój jest ___ niż tamten.",
      [
        "największy",
        "duży",
        "większy"
      ],
      2,
      "Niż introduces a comparative."
    ]
  },
  "deep-lesson-29": {
    "title": "Pronouns · której",
    "rule": "Ufać takes dative.",
    "examples": [
      [
        "To jest osoba, której ufam.",
        "This is a person I trust.",
        "której"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "To jest osoba, ___ ufam.",
      [
        "która",
        "której",
        "którą"
      ],
      1,
      "Ufać takes dative."
    ]
  },
  "deep-lesson-30": {
    "title": "Connectors · ponieważ",
    "rule": "Ponieważ introduces a reason.",
    "examples": [
      [
        "Zostałem w domu, ponieważ byłem chory.",
        "I stayed home because I was ill.",
        "ponieważ"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Zostałem w domu, ___ byłem chory.",
      [
        "ponieważ",
        "dlatego",
        "więc"
      ],
      0,
      "Ponieważ introduces a reason."
    ]
  },
  "deep-lesson-31": {
    "title": "Connectors · więc",
    "rule": "Więc introduces a consequence.",
    "examples": [
      [
        "Było zimno, więc założyłam kurtkę.",
        "It was cold, so I put on a jacket.",
        "więc"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Było zimno, ___ założyłam kurtkę.",
      [
        "ponieważ",
        "żeby",
        "więc"
      ],
      2,
      "Więc introduces a consequence."
    ]
  },
  "deep-lesson-32": {
    "title": "Imperative · poczekać",
    "rule": "Proszę plus infinitive is a polite instruction.",
    "examples": [
      [
        "Proszę poczekać na swoją kolej.",
        "Please wait for your turn.",
        "poczekać"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Proszę ___ na swoją kolej.",
      [
        "poczekałem",
        "poczekać",
        "poczekam"
      ],
      1,
      "Proszę plus infinitive is a polite instruction."
    ]
  },
  "deep-lesson-33": {
    "title": "Agreement · zdali",
    "rule": "Masculine-personal plural takes -li.",
    "examples": [
      [
        "Wczoraj studenci zdali egzamin.",
        "Yesterday the students passed the exam.",
        "zdali"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Wczoraj studenci ___ egzamin.",
      [
        "zdali",
        "zdały",
        "zdał"
      ],
      0,
      "Masculine-personal plural takes -li."
    ]
  },
  "deep-lesson-34": {
    "title": "Future · pracować",
    "rule": "Będę plus infinitive forms the imperfective future.",
    "examples": [
      [
        "Jutro będę pracować w domu.",
        "Tomorrow I will work from home.",
        "pracować"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "Jutro będę ___ w domu.",
      [
        "pracuję",
        "pracowałem",
        "pracować"
      ],
      2,
      "Będę plus infinitive forms the imperfective future."
    ]
  },
  "deep-lesson-35": {
    "title": "Orthography · przyszłym",
    "rule": "Remember the spelling of przyszły.",
    "examples": [
      [
        "W przyszłym tygodniu odwiedzę przyjaciół.",
        "Next week I will visit friends.",
        "przyszłym"
      ]
    ],
    "deeper": "Say the correct sentence twice, then make a similar sentence about your own life.",
    "check": [
      "W ___ tygodniu odwiedzę przyjaciół.",
      [
        "przyszłum",
        "przyszłym",
        "pszyszłym"
      ],
      1,
      "Remember the spelling of przyszły."
    ]
  }
});

Object.assign(GRAMMAR_GUIDE,{"final-pattern-0": {"title": "Dzięki takes dative", "rule": "Dzięki takes dative.", "examples": [["Dzięki pomocy zdążyliśmy na pociąg.", "Thanks to the help, we caught the train."]], "deeper": "Say the phrase aloud.", "check": ["Dzięki ___ (pomoc) zdążyliśmy na pociąg.", ["pomocy", "pomocą", "pomoc"], 0, "Dzięki takes dative."]}, "final-pattern-1": {"title": "Wbrew takes dative", "rule": "Wbrew takes dative.", "examples": [["Wbrew radzie lekarza poszedł do pracy.", "Against the doctor's advice, he went to work."]], "deeper": "Say the phrase aloud.", "check": ["Wbrew ___ (rada) lekarza poszedł do pracy.", ["radę", "radą", "radzie"], 2, "Wbrew takes dative."]}, "final-pattern-2": {"title": "Negated direct object takes genitive", "rule": "Negated direct object takes genitive.", "examples": [["Nie mogę znaleźć kluczy.", "I cannot find the keys."]], "deeper": "Say the phrase aloud.", "check": ["Nie mogę znaleźć ___ (klucz, plural).", ["kluczami", "kluczy", "klucze"], 1, "Negated direct object takes genitive."]}, "final-pattern-3": {"title": "Przyglądać się takes dative", "rule": "Przyglądać się takes dative.", "examples": [["Przyglądam się obrazowi.", "I am looking closely at the painting."]], "deeper": "Say the phrase aloud.", "check": ["Przyglądam się ___ (obraz).", ["obrazowi", "obrazem", "obrazu"], 0, "Przyglądać się takes dative."]}, "final-pattern-4": {"title": "Zależeć na takes locative", "rule": "Zależeć na takes locative.", "examples": [["Zależy mi na spokoju.", "Peace matters to me."]], "deeper": "Say the phrase aloud.", "check": ["Zależy mi na ___ (spokój).", ["spokój", "spokojem", "spokoju"], 2, "Zależeć na takes locative."]}, "final-pattern-5": {"title": "O takes locative here", "rule": "O takes locative here.", "examples": [["Rozmawiamy o podróżach.", "We are talking about trips."]], "deeper": "Say the phrase aloud.", "check": ["Rozmawiamy o ___ (podróż, plural).", ["podróżami", "podróżach", "podróże"], 1, "O takes locative here."]}, "final-pattern-6": {"title": "Z meaning from takes genitive", "rule": "Z meaning from takes genitive.", "examples": [["Wracam z biblioteki.", "I am returning from the library."]], "deeper": "Say the phrase aloud.", "check": ["Wracam z ___ (biblioteka).", ["biblioteki", "bibliotece", "biblioteką"], 0, "Z meaning from takes genitive."]}, "final-pattern-7": {"title": "Z meaning with takes instrumental", "rule": "Z meaning with takes instrumental.", "examples": [["Idę z siostrą.", "I am going with my sister."]], "deeper": "Say the phrase aloud.", "check": ["Idę z ___ (siostra).", ["siostry", "siostrę", "siostrą"], 2, "Z meaning with takes instrumental."]}, "final-pattern-8": {"title": "Na with destination takes accusative", "rule": "Na with destination takes accusative.", "examples": [["Położyłem telefon na stół.", "I put the phone on the table."]], "deeper": "Say the phrase aloud.", "check": ["Położyłem telefon na ___ (stół).", ["stołem", "stół", "stole"], 1, "Na with destination takes accusative."]}, "final-pattern-9": {"title": "Na with location takes locative", "rule": "Na with location takes locative.", "examples": [["Telefon leży na stole.", "The phone is lying on the table."]], "deeper": "Say the phrase aloud.", "check": ["Telefon leży na ___ (stół).", ["stole", "stół", "stołem"], 0, "Na with location takes locative."]}, "final-pattern-10": {"title": "Negation takes genitive here", "rule": "Negation takes genitive here.", "examples": [["Nie znam tego człowieka.", "I do not know this man."]], "deeper": "Say the phrase aloud.", "check": ["Nie znam ___ (ten człowiek).", ["ten człowiek", "tym człowiekiem", "tego człowieka"], 2, "Negation takes genitive here."]}, "final-pattern-11": {"title": "Masculine animate accusative matches genitive", "rule": "Masculine animate accusative matches genitive.", "examples": [["Widzę nowego studenta.", "I see a new student."]], "deeper": "Say the phrase aloud.", "check": ["Widzę ___ (nowy student).", ["nowym studentem", "nowego studenta", "nowy student"], 1, "Masculine animate accusative matches genitive."]}, "final-pattern-12": {"title": "Masculine personal nominative plural", "rule": "Masculine personal nominative plural.", "examples": [["Wszyscy studenci przyszli punktualnie.", "All students arrived on time."]], "deeper": "Say the phrase aloud.", "check": ["Wszyscy ___ (student) przyszli punktualnie.", ["studenci", "studentów", "studentami"], 0, "Masculine personal nominative plural."]}, "final-pattern-13": {"title": "Dwie takes nominative plural here", "rule": "Dwie takes nominative plural here.", "examples": [["Dwie kobiety czekają na autobus.", "Two women are waiting for the bus."]], "deeper": "Say the phrase aloud.", "check": ["Dwie ___ (kobieta) czekają na autobus.", ["kobiet", "kobietami", "kobiety"], 2, "Dwie takes nominative plural here."]}});

const extraExamples = {"deep-lesson-1": ["Szukamy nowego mieszkania.", "We are looking for a new flat.", "nowego mieszkania"], "deep-lesson-5": ["Pomagam starszej sąsiadce.", "I help my elderly neighbour.", "starszej sąsiadce"], "deep-lesson-9": ["Czytam polską gazetę.", "I am reading a Polish newspaper.", "polską gazetę"], "deep-lesson-13": ["Interesujemy się muzyką.", "We are interested in music.", "muzyką"], "deep-lesson-17": ["Mieszkam w dużym domu.", "I live in a big house.", "dużym domu"], "deep-lesson-22": ["Te dziewczynki są zadowolone.", "These girls are happy.", "zadowolone"], "deep-lesson-23": ["Pani Anno, proszę wejść.", "Ms Anna, please come in.", "Anno"], "deep-lesson-25": ["Wczoraj skończyłam zadanie.", "Yesterday I finished the task.", "skończyłam"], "deep-lesson-26": ["Co rano piję kawę.", "Every morning I drink coffee.", "piję"], "deep-lesson-27": ["Gdybym miała pieniądze, kupiłabym rower.", "If I had money, I would buy a bike.", "kupiłabym"], "deep-lesson-28": ["Ten bilet jest tańszy niż tamten.", "This ticket is cheaper than that one.", "tańszy"], "deep-lesson-29": ["To jest kolega, któremu ufam.", "This is a friend I trust.", "któremu"], "deep-lesson-30": ["Nie wyszłam, ponieważ padało.", "I did not go out because it was raining.", "ponieważ"], "deep-lesson-31": ["Padało, więc wzięłam parasol.", "It was raining, so I took an umbrella.", "więc"], "deep-lesson-32": ["Proszę podpisać dokument.", "Please sign the document.", "podpisać"], "deep-lesson-33": ["Koledzy wrócili do domu.", "The friends returned home.", "wrócili"], "deep-lesson-34": ["Jutro będziemy gotować obiad.", "Tomorrow we will cook dinner.", "gotować"], "deep-lesson-35": ["Myślę o przyszłym roku.", "I am thinking about next year.", "przyszłym"], "final-pattern-0": ["Dzięki nauczycielowi rozumiem gramatykę.", "Thanks to the teacher, I understand grammar.", "nauczycielowi"], "final-pattern-1": ["Wbrew zasadom zaparkował na chodniku.", "Against the rules, he parked on the pavement.", "zasadom"], "final-pattern-2": ["Nie kupiłam chleba.", "I did not buy bread.", "chleba"], "final-pattern-3": ["Przyglądamy się ptakom.", "We are watching the birds closely.", "ptakom"], "final-pattern-4": ["Zależy nam na zdrowiu.", "Health matters to us.", "zdrowiu"], "final-pattern-5": ["Rozmawiamy o pracy.", "We are talking about work.", "pracy"], "final-pattern-6": ["Wracam z pracy.", "I am returning from work.", "pracy"], "final-pattern-7": ["Jadę z kolegą.", "I am travelling with a friend.", "kolegą"], "final-pattern-8": ["Kładę książkę na półkę.", "I put the book on the shelf.", "półkę"], "final-pattern-9": ["Książka leży na półce.", "The book is on the shelf.", "półce"], "final-pattern-10": ["Nie znam tej kobiety.", "I do not know this woman.", "tej kobiety"], "final-pattern-11": ["Widzę małego psa.", "I see a small dog.", "małego psa"], "final-pattern-12": ["Moi koledzy są gotowi.", "My friends are ready.", "gotowi"], "final-pattern-13": ["Dwie książki leżą na stole.", "Two books are lying on the table.", "książki"]};
for (const [id, example] of Object.entries(extraExamples)) {
 const guide = GRAMMAR_GUIDE[id];
 if (guide.examples[0].length === 2) guide.examples[0].push(guide.check[1][guide.check[2]]);
 guide.examples.push(example);
}

export const missions = [
  { id: 'cafe', level: 'A1', icon: "[icon:coffee]", title: 'Your first café order', subtitle: 'A little Polish. A real conversation.', rule: 'One useful pattern: poproszę + what you want.', explanation: 'Poproszę means “I would like”. Many feminine nouns ending in -a change to -ę when they are the thing you order. Start with kawa → kawę. This is the accusative (biernik).', example: 'Poproszę kawę i wodę.', translation: 'I would like a coffee and water.', words: [{id:'kawa',pl:'kawę',en:'a coffee',example:'Poproszę kawę.'},{id:'woda',pl:'wodę',en:'water',example:'Poproszę wodę.'}], tasks: [
    {prompt:'Order a coffee: Poproszę ___.', answers:['kawę'],hint:'kawa → kawę',why:'Kawa becomes kawę because it is what you are ordering.'},
    {prompt:'Now order water: Poproszę ___.',answers:['wodę'],hint:'woda follows the same pattern.',why:'Woda → wodę. One pattern, two useful words.'},
    {prompt:'Put it together: “I would like a coffee and water.”',answers:['Poproszę kawę i wodę'],hint:'Poproszę … i …',why:'You have just built a complete café order.'}], transfer:'Say your order aloud, then try it in a café. Add “proszę” or “dziękuję” when speaking to the barista.' },
  { id:'weekend',level:'A2',icon:"[icon:leaf]",title:'Tell a weekend story',subtitle:'Move from single words to your own story.',rule:'One past-tense pattern: byłem / byłam + place.',explanation:'Use byłem (masculine speaker) or byłam (feminine speaker) for “I was”. For this place, learn the whole chunk: w parku = in the park. Park → parku after w when describing location. This is the locative (miejscownik).',example:'Wczoraj byłem w parku.',translation:'Yesterday I was in the park. You can also say: Wczoraj byłam w parku.',words:[{id:'wczoraj',pl:'wczoraj',en:'yesterday',example:'Wczoraj byłam w parku.'},{id:'park',pl:'w parku',en:'in the park',example:'Byłem w parku.'}],tasks:[
    {prompt:'“Yesterday” in Polish is ___.',answers:['wczoraj'],hint:'Look at the first word of the example.',why:'Wczoraj places your story in the past.'},
    {prompt:'Complete the place: Byłam w ___.',answers:['parku'],hint:'Learn w parku as one chunk.',why:'We use w parku for a location: in the park.'},
    {prompt:'Say “Yesterday I was in the park.”',answers:['Wczoraj byłem w parku','Wczoraj byłam w parku'],hint:'Wczoraj + byłem/byłam + w parku.',why:'Both speaker forms are accepted. You can now describe where you were.'}],transfer:'Tell someone where you were yesterday. Then add who you were with or how you felt.' },
  { id:'opinion',level:'B1',icon:"[icon:chat]",title:'Give your opinion',subtitle:'A small bridge to a B1 conversation.',rule:'Opinion → reason → contrast.',explanation:'Build one idea at a time: Moim zdaniem… (In my opinion…), ponieważ… (because…), ale… (but…). These connectors help you explain a view rather than just name a preference.',example:'Moim zdaniem warto uczyć się polskiego, ponieważ pomaga w pracy.',translation:'In my opinion, it is worth learning Polish because it helps at work.',words:[{id:'poniewaz',pl:'ponieważ',en:'because',example:'Uczę się, ponieważ chcę rozmawiać.'},{id:'opinion',pl:'moim zdaniem',en:'in my opinion',example:'Moim zdaniem warto czytać.'}],tasks:[
    {prompt:'Start an opinion: “In my opinion” = ___.',answers:['moim zdaniem'],hint:'A two-word phrase from the example.',why:'Moim zdaniem introduces your personal view.'},
    {prompt:'Give a reason: Uczę się polskiego, ___ pomaga w pracy.',answers:['ponieważ','bo'],hint:'“Because”: ponieważ. The shorter bo also works.',why:'A reason makes your answer more developed.'},
    {prompt:'Translate: “In my opinion, it is worth learning Polish.”',answers:['Moim zdaniem warto uczyć się polskiego'],hint:'Moim zdaniem + warto + uczyć się polskiego.',why:'This is a useful opening. In speaking practice, add your own reason and example.'}],transfer:'Speak for one minute: Is it better to live in a city or in the countryside? Give your opinion, a reason, and an example.' },
{"id": "shop", "level": "A1", "icon": "[icon:bag]", "title": "A quick shop", "subtitle": "Ask for the essentials.", "rule": "Learn the chunk: poproszę chleb.", "explanation": "Not every ordered noun changes. Chleb keeps its form as the direct object here. Learn whole useful chunks alongside the rule for kawa → kawę.", "example": "Poproszę chleb i mleko.", "translation": "I would like bread and milk.", "words": [{"id": "chleb", "pl": "chleb", "en": "bread", "example": "Poproszę chleb."}, {"id": "mleko", "pl": "mleko", "en": "milk", "example": "Poproszę mleko."}], "tasks": [{"prompt": "“Bread” in Polish is ___.", "answers": ["chleb"], "hint": "It begins with ch-.", "why": "Chleb is a masculine inanimate noun; its accusative form stays chleb."}, {"prompt": "Order milk: Poproszę ___.", "answers": ["mleko"], "hint": "Milk = mleko.", "why": "Mleko is neuter; its accusative form stays mleko."}, {"prompt": "Say “I would like bread and milk.”", "answers": ["Poproszę chleb i mleko"], "hint": "Poproszę … i …", "why": "A complete request works even with two different noun genders."}], "transfer": "Use one of these phrases on your next shopping trip. Ask “Ile kosztuje?” to find out the price."},
{"id": "introduce", "level": "A1", "icon": "[icon:user]", "title": "Meet someone new", "subtitle": "Make your first connection.", "rule": "Two chunks: mam na imię… / mieszkam w…", "explanation": "Mam na imię introduces your first name. Mieszkam w tells someone where you live. Learn city forms as chunks: Poznań → w Poznaniu.", "example": "Mam na imię Adam. Mieszkam w Poznaniu.", "translation": "My name is Adam. I live in Poznań.", "words": [{"id": "namephrase", "pl": "mam na imię", "en": "my name is", "example": "Mam na imię Adam."}, {"id": "poznan", "pl": "w Poznaniu", "en": "in Poznań", "example": "Mieszkam w Poznaniu."}], "tasks": [{"prompt": "Complete “My name is”: Mam na ___.", "answers": ["imię"], "hint": "Notice the ę at the end.", "why": "Mam na imię is a useful phrase to remember as a whole."}, {"prompt": "Complete the city: Mieszkam w ___.", "answers": ["Poznaniu"], "hint": "Poznań → Poznaniu after w for this location.", "why": "Here you are describing where you live, using the locative."}, {"prompt": "Say “I live in Poznań.”", "answers": ["Mieszkam w Poznaniu"], "hint": "Mieszkam + w Poznaniu.", "why": "Now add your own first name in a separate sentence."}], "transfer": "Introduce yourself aloud using your actual name and city. Look up your city’s form if needed."},
{"id": "directions", "level": "A1", "icon": "[icon:pin]", "title": "Find your way", "subtitle": "One question opens a city.", "rule": "Ask: gdzie jest…?", "explanation": "Gdzie jest means “where is”. Start with one place: dworzec (station). You do not need a full grammar chart to ask this useful question.", "example": "Przepraszam, gdzie jest dworzec?", "translation": "Excuse me, where is the station?", "words": [{"id": "gdzie", "pl": "gdzie", "en": "where", "example": "Gdzie jest dworzec?"}, {"id": "dworzec", "pl": "dworzec", "en": "station", "example": "Gdzie jest dworzec?"}], "tasks": [{"prompt": "“Where” in Polish is ___.", "answers": ["gdzie"], "hint": "The first word of the question.", "why": "Gdzie asks about a location."}, {"prompt": "Complete “Where is the station?”: Gdzie jest ___?", "answers": ["dworzec"], "hint": "Station = dworzec.", "why": "Dworzec is the subject here and keeps its dictionary form."}, {"prompt": "Say “Excuse me, where is the station?”", "answers": ["Przepraszam gdzie jest dworzec", "Przepraszam, gdzie jest dworzec"], "hint": "Przepraszam + gdzie jest dworzec?", "why": "You can ask for help politely, one short question at a time."}], "transfer": "Ask where a place is, then listen for left (w lewo), right (w prawo), or straight ahead (prosto)."},
{"id": "plan", "level": "A2", "icon": "[icon:calendar]", "title": "Make a plan", "subtitle": "Turn a maybe into a meeting.", "rule": "Future plan: jutro + idę…", "explanation": "Polish often uses the present tense for a planned future action when the time is clear. Jutro idę do kina = Tomorrow I am going to the cinema. Learn do kina as one chunk.", "example": "Jutro idę do kina.", "translation": "Tomorrow I am going to the cinema.", "words": [{"id": "jutro", "pl": "jutro", "en": "tomorrow", "example": "Jutro idę do kina."}, {"id": "kino", "pl": "do kina", "en": "to the cinema", "example": "Idę do kina."}], "tasks": [{"prompt": "“Tomorrow” in Polish is ___.", "answers": ["jutro"], "hint": "Jutro points to the next day.", "why": "A time word makes your plan clear."}, {"prompt": "Complete: Idę do ___. (cinema)", "answers": ["kina"], "hint": "kino → kina after do.", "why": "Do takes the genitive: do kina."}, {"prompt": "Say “Tomorrow I am going to the cinema.”", "answers": ["Jutro idę do kina"], "hint": "Jutro + idę + do kina.", "why": "A present-tense verb can describe an arranged future plan here."}], "transfer": "Invite a friend with “Idziesz ze mną?” (Are you coming with me?) and suggest a time."},
{"id": "needs", "level": "A2", "icon": "[icon:chat]", "title": "Say what you need", "subtitle": "Make everyday requests easier.", "rule": "Potrzebuję + a useful phrase.", "explanation": "Potrzebuję means “I need” and takes the genitive. Learn pomoc → pomocy and czas → czasu through two useful requests.", "example": "Potrzebuję pomocy i trochę czasu.", "translation": "I need help and a little time.", "words": [{"id": "pomoc", "pl": "pomocy", "en": "help (after potrzebuję)", "example": "Potrzebuję pomocy."}, {"id": "czas", "pl": "czasu", "en": "time (after potrzebuję)", "example": "Potrzebuję czasu."}], "tasks": [{"prompt": "Complete “I need help”: Potrzebuję ___.", "answers": ["pomocy"], "hint": "pomoc → pomocy.", "why": "Potrzebować takes the genitive even without negation."}, {"prompt": "Complete “I need time”: Potrzebuję ___.", "answers": ["czasu"], "hint": "czas → czasu.", "why": "Learn potrzebuję czasu as one reusable chunk."}, {"prompt": "Say “I need help.”", "answers": ["Potrzebuję pomocy"], "hint": "Potrzebuję + pomocy.", "why": "This phrase is useful in shops, at work, and when learning."}], "transfer": "Use “Potrzebuję pomocy” and add “Czy możesz mi pomóc?” when asking someone you know."},
{"id": "travel", "level": "A2", "icon": "[icon:train]", "title": "Tell your travel plan", "subtitle": "A ticket to a new conversation.", "rule": "Travel by: pociągiem / autobusem.", "explanation": "To say how you travel, use the instrumental without a preposition in these phrases: pociąg → pociągiem, autobus → autobusem.", "example": "Jadę do Krakowa pociągiem.", "translation": "I am going to Kraków by train.", "words": [{"id": "pociag", "pl": "pociągiem", "en": "by train", "example": "Jadę pociągiem."}, {"id": "autobus", "pl": "autobusem", "en": "by bus", "example": "Jadę autobusem."}], "tasks": [{"prompt": "Say “by train”: ___.", "answers": ["pociągiem"], "hint": "pociąg → pociągiem.", "why": "The instrumental describes the means of transport here."}, {"prompt": "Complete: Jadę ___. (by bus)", "answers": ["autobusem"], "hint": "autobus + -em.", "why": "Jadę autobusem = I am travelling by bus."}, {"prompt": "Say “I am going to Kraków by train.”", "answers": ["Jadę do Krakowa pociągiem"], "hint": "Jadę + do Krakowa + pociągiem.", "why": "You have combined a destination with a way of travelling."}], "transfer": "Describe a trip you want to take. Say where, how, and when."},
{"id": "contrast", "level": "B1", "icon": "[icon:scales]", "title": "See both sides", "subtitle": "Make an opinion more nuanced.", "rule": "Contrast: chociaż… / ale…", "explanation": "Chociaż means “although”. Ale means “but”. They help you acknowledge another idea. Keep each clause short while learning the pattern.", "example": "Chociaż pada deszcz, idę na spacer.", "translation": "Although it is raining, I am going for a walk.", "words": [{"id": "chociaz", "pl": "chociaż", "en": "although", "example": "Chociaż pada, idę na spacer."}, {"id": "spacer", "pl": "na spacer", "en": "for a walk", "example": "Idę na spacer."}], "tasks": [{"prompt": "“Although” in Polish is ___.", "answers": ["chociaż", "choć", "mimo że"], "hint": "Remember ż at the end.", "why": "Chociaż introduces a contrast with the main clause."}, {"prompt": "Complete: Idę na ___. (for a walk)", "answers": ["spacer"], "hint": "Learn na spacer as a chunk.", "why": "Idę na spacer expresses the activity you are going to do."}, {"prompt": "Say “Although it is raining, I am going for a walk.”", "answers": ["Chociaż pada deszcz, idę na spacer", "Chociaż pada deszcz idę na spacer"], "hint": "Chociaż pada deszcz + idę na spacer.", "why": "A short contrast helps you develop a spoken or written answer."}], "transfer": "Give an opinion and then mention a drawback. Try “Lubię…, chociaż…” with something from your own life."},
{"id": "reason", "level": "B1", "icon": "[icon:lightbulb]", "title": "Explain a decision", "subtitle": "Connect a reason to a result.", "rule": "Reason with bo; result with dlatego.", "explanation": "Bo introduces why something happens. Dlatego introduces the result: Pada deszcz, dlatego zostaję w domu. Learn a complete sentence, then swap one part.", "example": "Pada deszcz, dlatego zostaję w domu.", "translation": "It is raining, so I am staying at home.", "words": [{"id": "dlatego", "pl": "dlatego", "en": "therefore / so", "example": "Pada, dlatego zostaję w domu."}, {"id": "dom", "pl": "w domu", "en": "at home", "example": "Zostaję w domu."}], "tasks": [{"prompt": "“Therefore / so” in Polish is ___.", "answers": ["dlatego"], "hint": "It introduces the result.", "why": "Dlatego joins a situation to its consequence."}, {"prompt": "Complete “I am staying at home”: Zostaję w ___.", "answers": ["domu"], "hint": "dom → domu in this location phrase.", "why": "W domu is a common locative chunk."}, {"prompt": "Say “It is raining, so I am staying at home.”", "answers": ["Pada deszcz, dlatego zostaję w domu", "Pada deszcz dlatego zostaję w domu"], "hint": "Pada deszcz + dlatego + zostaję w domu.", "why": "Your answer now includes a situation and a consequence."}], "transfer": "Explain a real decision using dlatego, then retell it with bo or ponieważ."},
{"id": "polite", "level": "B1", "icon": "[icon:briefcase]", "title": "Make a polite request", "subtitle": "Sound clear and considerate.", "rule": "A softer request: czy mogę…?", "explanation": "Czy mogę means “may I / can I”. Follow it with an infinitive, for example zmienić (change). Learn the phrase zmienić termin = change the appointment date or time.", "example": "Czy mogę zmienić termin?", "translation": "May I change the appointment date or time?", "words": [{"id": "moge", "pl": "czy mogę", "en": "may I / can I", "example": "Czy mogę zmienić termin?"}, {"id": "termin", "pl": "zmienić termin", "en": "change the appointment date or time", "example": "Chcę zmienić termin."}], "tasks": [{"prompt": "Complete “May I”: Czy ___?", "answers": ["mogę"], "hint": "Remember the final ę.", "why": "Mogę is the first-person form of móc."}, {"prompt": "Complete “change the appointment”: zmienić ___.", "answers": ["termin"], "hint": "Appointment date/time = termin.", "why": "Termin stays unchanged as a masculine inanimate direct object."}, {"prompt": "Say “May I change the appointment date or time?”", "answers": ["Czy mogę zmienić termin"], "hint": "Czy mogę + zmienić termin?", "why": "A clear, polite question is a useful starting point for a formal message."}], "transfer": "Open the writing studio and draft a message asking to change an appointment."}
];
export const examSkills = [
  {title:'Listening',time:'25 min',path:'/practice',desc:'Listen for the main idea, then specific details.'},
  {title:'Reading',time:'45 min',path:'/reading-practice',desc:'Read notices, messages, and longer everyday texts.'},
  {title:'Grammar',time:'45 min',path:'/grammar',desc:'Use cases, verb forms, and connectors in context.'},
  {title:'Writing',time:'75 min',path:'/B1-writing',desc:'Practise purposeful texts and check the task requirements.'},
  {title:'Speaking',time:'Up to 15 min',path:'/PolishRolePlay',desc:'Describe, give opinions, and respond in a conversation.'}
];

missions.push(...[
  {
    "id": "deep-journey-1",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "dopełniacz · pracy",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Szukać takes the genitive.",
    "explanation": "Szukać takes the genitive. Learn the whole phrase in context.",
    "example": "Szukam nowej pracy.",
    "translation": "I am looking for a new job.",
    "words": [
      {
        "id": "target",
        "pl": "pracy",
        "en": "Missing form in: I am looking for a new job.",
        "example": "Szukam nowej pracy."
      }
    ],
    "tasks": [
      {
        "prompt": "Szukam nowej ___. (I am looking for a new job.)",
        "answers": [
          "pracy"
        ],
        "hint": "Szukać takes the genitive.",
        "why": "Szukać takes the genitive."
      },
      {
        "prompt": "Say in Polish: I am looking for a new job.",
        "answers": [
          "Szukam nowej pracy"
        ],
        "hint": "Szukam nowej pracy.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-5",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "celownik · bratu",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Pomagać takes the dative.",
    "explanation": "Pomagać takes the dative. Learn the whole phrase in context.",
    "example": "Pomagam młodszemu bratu.",
    "translation": "I help my younger brother.",
    "words": [
      {
        "id": "target",
        "pl": "bratu",
        "en": "Missing form in: I help my younger brother.",
        "example": "Pomagam młodszemu bratu."
      }
    ],
    "tasks": [
      {
        "prompt": "Pomagam młodszemu ___. (I help my younger brother.)",
        "answers": [
          "bratu"
        ],
        "hint": "Pomagać takes the dative.",
        "why": "Pomagać takes the dative."
      },
      {
        "prompt": "Say in Polish: I help my younger brother.",
        "answers": [
          "Pomagam młodszemu bratu"
        ],
        "hint": "Pomagam młodszemu bratu.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-9",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "biernik · książkę",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Czytać takes an accusative object.",
    "explanation": "Czytać takes an accusative object. Learn the whole phrase in context.",
    "example": "Czytam ciekawą książkę.",
    "translation": "I am reading an interesting book.",
    "words": [
      {
        "id": "target",
        "pl": "książkę",
        "en": "Missing form in: I am reading an interesting book.",
        "example": "Czytam ciekawą książkę."
      }
    ],
    "tasks": [
      {
        "prompt": "Czytam ciekawą ___. (I am reading an interesting book.)",
        "answers": [
          "książkę"
        ],
        "hint": "Czytać takes an accusative object.",
        "why": "Czytać takes an accusative object."
      },
      {
        "prompt": "Say in Polish: I am reading an interesting book.",
        "answers": [
          "Czytam ciekawą książkę"
        ],
        "hint": "Czytam ciekawą książkę.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-13",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "narzędnik · historią",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Interesować się takes the instrumental.",
    "explanation": "Interesować się takes the instrumental. Learn the whole phrase in context.",
    "example": "Interesuję się historią.",
    "translation": "I am interested in history.",
    "words": [
      {
        "id": "target",
        "pl": "historią",
        "en": "Missing form in: I am interested in history.",
        "example": "Interesuję się historią."
      }
    ],
    "tasks": [
      {
        "prompt": "Interesuję się ___. (I am interested in history.)",
        "answers": [
          "historią"
        ],
        "hint": "Interesować się takes the instrumental.",
        "why": "Interesować się takes the instrumental."
      },
      {
        "prompt": "Say in Polish: I am interested in history.",
        "answers": [
          "Interesuję się historią"
        ],
        "hint": "Interesuję się historią.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-17",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "miejscownik · mieście",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "W for location takes locative.",
    "explanation": "W for location takes locative. Learn the whole phrase in context.",
    "example": "Mieszkamy w małym mieście.",
    "translation": "We live in a small town.",
    "words": [
      {
        "id": "target",
        "pl": "mieście",
        "en": "Missing form in: We live in a small town.",
        "example": "Mieszkamy w małym mieście."
      }
    ],
    "tasks": [
      {
        "prompt": "Mieszkamy w małym ___. (We live in a small town.)",
        "answers": [
          "mieście"
        ],
        "hint": "W for location takes locative.",
        "why": "W for location takes locative."
      },
      {
        "prompt": "Say in Polish: We live in a small town.",
        "answers": [
          "Mieszkamy w małym mieście"
        ],
        "hint": "Mieszkamy w małym mieście.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-22",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "mianownik · zmęczone",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Dzieci takes non-masculine-personal plural agreement.",
    "explanation": "Dzieci takes non-masculine-personal plural agreement. Learn the whole phrase in context.",
    "example": "Te dzieci są zmęczone.",
    "translation": "These children are tired.",
    "words": [
      {
        "id": "target",
        "pl": "zmęczone",
        "en": "Missing form in: These children are tired.",
        "example": "Te dzieci są zmęczone."
      }
    ],
    "tasks": [
      {
        "prompt": "Te dzieci są ___. (These children are tired.)",
        "answers": [
          "zmęczone"
        ],
        "hint": "Dzieci takes non-masculine-personal plural agreement.",
        "why": "Dzieci takes non-masculine-personal plural agreement."
      },
      {
        "prompt": "Say in Polish: These children are tired.",
        "answers": [
          "Te dzieci są zmęczone"
        ],
        "hint": "Te dzieci są zmęczone.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-23",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "wołacz · Marku",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Use vocative when addressing someone directly.",
    "explanation": "Use vocative when addressing someone directly. Learn the whole phrase in context.",
    "example": "Panie Marku, proszę zaczekać.",
    "translation": "Mr Marek, please wait.",
    "words": [
      {
        "id": "target",
        "pl": "Marku",
        "en": "Missing form in: Mr Marek, please wait.",
        "example": "Panie Marku, proszę zaczekać."
      }
    ],
    "tasks": [
      {
        "prompt": "Panie ___, proszę zaczekać. (Mr Marek, please wait.)",
        "answers": [
          "Marku"
        ],
        "hint": "Use vocative when addressing someone directly.",
        "why": "Use vocative when addressing someone directly."
      },
      {
        "prompt": "Say in Polish: Mr Marek, please wait.",
        "answers": [
          "Panie Marku, proszę zaczekać"
        ],
        "hint": "Panie Marku, proszę zaczekać.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-25",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Aspect · napisałem",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "The completed past action uses perfective.",
    "explanation": "The completed past action uses perfective. Learn the whole phrase in context.",
    "example": "Wreszcie napisałem cały raport.",
    "translation": "I finally wrote the whole report.",
    "words": [
      {
        "id": "target",
        "pl": "napisałem",
        "en": "Missing form in: I finally wrote the whole report.",
        "example": "Wreszcie napisałem cały raport."
      }
    ],
    "tasks": [
      {
        "prompt": "Wreszcie ___ cały raport. (I finally wrote the whole report.)",
        "answers": [
          "napisałem"
        ],
        "hint": "The completed past action uses perfective.",
        "why": "The completed past action uses perfective."
      },
      {
        "prompt": "Say in Polish: I finally wrote the whole report.",
        "answers": [
          "Wreszcie napisałem cały raport"
        ],
        "hint": "Wreszcie napisałem cały raport.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-26",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Aspect · czytam",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "A regular present habit uses imperfective.",
    "explanation": "A regular present habit uses imperfective. Learn the whole phrase in context.",
    "example": "Codziennie czytam przed snem.",
    "translation": "I read every day before bed.",
    "words": [
      {
        "id": "target",
        "pl": "czytam",
        "en": "Missing form in: I read every day before bed.",
        "example": "Codziennie czytam przed snem."
      }
    ],
    "tasks": [
      {
        "prompt": "Codziennie ___ przed snem. (I read every day before bed.)",
        "answers": [
          "czytam"
        ],
        "hint": "A regular present habit uses imperfective.",
        "why": "A regular present habit uses imperfective."
      },
      {
        "prompt": "Say in Polish: I read every day before bed.",
        "answers": [
          "Codziennie czytam przed snem"
        ],
        "hint": "Codziennie czytam przed snem.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-27",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Conditional · poszedłbym",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Use the conditional for the hypothetical result.",
    "explanation": "Use the conditional for the hypothetical result. Learn the whole phrase in context.",
    "example": "Gdybym miał czas, poszedłbym na basen.",
    "translation": "If I had time, I would go to the pool.",
    "words": [
      {
        "id": "target",
        "pl": "poszedłbym",
        "en": "Missing form in: If I had time, I would go to the pool.",
        "example": "Gdybym miał czas, poszedłbym na basen."
      }
    ],
    "tasks": [
      {
        "prompt": "Gdybym miał czas, ___ na basen. (If I had time, I would go to the pool.)",
        "answers": [
          "poszedłbym"
        ],
        "hint": "Use the conditional for the hypothetical result.",
        "why": "Use the conditional for the hypothetical result."
      },
      {
        "prompt": "Say in Polish: If I had time, I would go to the pool.",
        "answers": [
          "Gdybym miał czas, poszedłbym na basen"
        ],
        "hint": "Gdybym miał czas, poszedłbym na basen.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-28",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Comparison · większy",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Niż introduces a comparative.",
    "explanation": "Niż introduces a comparative. Learn the whole phrase in context.",
    "example": "Ten pokój jest większy niż tamten.",
    "translation": "This room is bigger than that one.",
    "words": [
      {
        "id": "target",
        "pl": "większy",
        "en": "Missing form in: This room is bigger than that one.",
        "example": "Ten pokój jest większy niż tamten."
      }
    ],
    "tasks": [
      {
        "prompt": "Ten pokój jest ___ niż tamten. (This room is bigger than that one.)",
        "answers": [
          "większy"
        ],
        "hint": "Niż introduces a comparative.",
        "why": "Niż introduces a comparative."
      },
      {
        "prompt": "Say in Polish: This room is bigger than that one.",
        "answers": [
          "Ten pokój jest większy niż tamten"
        ],
        "hint": "Ten pokój jest większy niż tamten.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-29",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Pronouns · której",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Ufać takes dative.",
    "explanation": "Ufać takes dative. Learn the whole phrase in context.",
    "example": "To jest osoba, której ufam.",
    "translation": "This is a person I trust.",
    "words": [
      {
        "id": "target",
        "pl": "której",
        "en": "Missing form in: This is a person I trust.",
        "example": "To jest osoba, której ufam."
      }
    ],
    "tasks": [
      {
        "prompt": "To jest osoba, ___ ufam. (This is a person I trust.)",
        "answers": [
          "której"
        ],
        "hint": "Ufać takes dative.",
        "why": "Ufać takes dative."
      },
      {
        "prompt": "Say in Polish: This is a person I trust.",
        "answers": [
          "To jest osoba, której ufam"
        ],
        "hint": "To jest osoba, której ufam.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-30",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Connectors · ponieważ",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Ponieważ introduces a reason.",
    "explanation": "Ponieważ introduces a reason. Learn the whole phrase in context.",
    "example": "Zostałem w domu, ponieważ byłem chory.",
    "translation": "I stayed home because I was ill.",
    "words": [
      {
        "id": "target",
        "pl": "ponieważ",
        "en": "Missing form in: I stayed home because I was ill.",
        "example": "Zostałem w domu, ponieważ byłem chory."
      }
    ],
    "tasks": [
      {
        "prompt": "Zostałem w domu, ___ byłem chory. (I stayed home because I was ill.)",
        "answers": [
          "ponieważ"
        ],
        "hint": "Ponieważ introduces a reason.",
        "why": "Ponieważ introduces a reason."
      },
      {
        "prompt": "Say in Polish: I stayed home because I was ill.",
        "answers": [
          "Zostałem w domu, ponieważ byłem chory"
        ],
        "hint": "Zostałem w domu, ponieważ byłem chory.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-31",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Connectors · więc",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Więc introduces a consequence.",
    "explanation": "Więc introduces a consequence. Learn the whole phrase in context.",
    "example": "Było zimno, więc założyłam kurtkę.",
    "translation": "It was cold, so I put on a jacket.",
    "words": [
      {
        "id": "target",
        "pl": "więc",
        "en": "Missing form in: It was cold, so I put on a jacket.",
        "example": "Było zimno, więc założyłam kurtkę."
      }
    ],
    "tasks": [
      {
        "prompt": "Było zimno, ___ założyłam kurtkę. (It was cold, so I put on a jacket.)",
        "answers": [
          "więc"
        ],
        "hint": "Więc introduces a consequence.",
        "why": "Więc introduces a consequence."
      },
      {
        "prompt": "Say in Polish: It was cold, so I put on a jacket.",
        "answers": [
          "Było zimno, więc założyłam kurtkę"
        ],
        "hint": "Było zimno, więc założyłam kurtkę.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-32",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Imperative · poczekać",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Proszę plus infinitive is a polite instruction.",
    "explanation": "Proszę plus infinitive is a polite instruction. Learn the whole phrase in context.",
    "example": "Proszę poczekać na swoją kolej.",
    "translation": "Please wait for your turn.",
    "words": [
      {
        "id": "target",
        "pl": "poczekać",
        "en": "Missing form in: Please wait for your turn.",
        "example": "Proszę poczekać na swoją kolej."
      }
    ],
    "tasks": [
      {
        "prompt": "Proszę ___ na swoją kolej. (Please wait for your turn.)",
        "answers": [
          "poczekać"
        ],
        "hint": "Proszę plus infinitive is a polite instruction.",
        "why": "Proszę plus infinitive is a polite instruction."
      },
      {
        "prompt": "Say in Polish: Please wait for your turn.",
        "answers": [
          "Proszę poczekać na swoją kolej"
        ],
        "hint": "Proszę poczekać na swoją kolej.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-33",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Agreement · zdali",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Masculine-personal plural takes -li.",
    "explanation": "Masculine-personal plural takes -li. Learn the whole phrase in context.",
    "example": "Wczoraj studenci zdali egzamin.",
    "translation": "Yesterday the students passed the exam.",
    "words": [
      {
        "id": "target",
        "pl": "zdali",
        "en": "Missing form in: Yesterday the students passed the exam.",
        "example": "Wczoraj studenci zdali egzamin."
      }
    ],
    "tasks": [
      {
        "prompt": "Wczoraj studenci ___ egzamin. (Yesterday the students passed the exam.)",
        "answers": [
          "zdali"
        ],
        "hint": "Masculine-personal plural takes -li.",
        "why": "Masculine-personal plural takes -li."
      },
      {
        "prompt": "Say in Polish: Yesterday the students passed the exam.",
        "answers": [
          "Wczoraj studenci zdali egzamin"
        ],
        "hint": "Wczoraj studenci zdali egzamin.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-34",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Future · pracować",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Będę plus infinitive forms the imperfective future.",
    "explanation": "Będę plus infinitive forms the imperfective future. Learn the whole phrase in context.",
    "example": "Jutro będę pracować w domu.",
    "translation": "Tomorrow I will work from home.",
    "words": [
      {
        "id": "target",
        "pl": "pracować",
        "en": "Missing form in: Tomorrow I will work from home.",
        "example": "Jutro będę pracować w domu."
      }
    ],
    "tasks": [
      {
        "prompt": "Jutro będę ___ w domu. (Tomorrow I will work from home.)",
        "answers": [
          "pracować"
        ],
        "hint": "Będę plus infinitive forms the imperfective future.",
        "why": "Będę plus infinitive forms the imperfective future."
      },
      {
        "prompt": "Say in Polish: Tomorrow I will work from home.",
        "answers": [
          "Jutro będę pracować w domu"
        ],
        "hint": "Jutro będę pracować w domu.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  },
  {
    "id": "deep-journey-35",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Orthography · przyszłym",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Remember the spelling of przyszły.",
    "explanation": "Remember the spelling of przyszły. Learn the whole phrase in context.",
    "example": "W przyszłym tygodniu odwiedzę przyjaciół.",
    "translation": "Next week I will visit friends.",
    "words": [
      {
        "id": "target",
        "pl": "przyszłym",
        "en": "Missing form in: Next week I will visit friends.",
        "example": "W przyszłym tygodniu odwiedzę przyjaciół."
      }
    ],
    "tasks": [
      {
        "prompt": "W ___ tygodniu odwiedzę przyjaciół. (Next week I will visit friends.)",
        "answers": [
          "przyszłym"
        ],
        "hint": "Remember the spelling of przyszły.",
        "why": "Remember the spelling of przyszły."
      },
      {
        "prompt": "Say in Polish: Next week I will visit friends.",
        "answers": [
          "W przyszłym tygodniu odwiedzę przyjaciół"
        ],
        "hint": "W przyszłym tygodniu odwiedzę przyjaciół.",
        "why": "Repeat the complete sentence aloud."
      }
    ],
    "transfer": "Make one similar sentence about your life."
  }
]);

missions.push(...[
  {
    "id": "phase2-grammar-0",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "dopełniacz · odpowiedzi",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Negated direct object: genitive.",
    "explanation": "Negated direct object: genitive.",
    "example": "Nie otrzymałam jeszcze odpowiedzi na mój list.",
    "translation": "I have not yet received a reply to my letter.",
    "words": [
      {
        "id": "target",
        "pl": "odpowiedzi",
        "en": "Missing form in: I have not yet received a reply to my letter.",
        "example": "Nie otrzymałam jeszcze odpowiedzi na mój list."
      }
    ],
    "tasks": [
      {
        "prompt": "Nie otrzymałam jeszcze ___ na mój list. (I have not yet received a reply to my letter.)",
        "answers": [
          "odpowiedzi"
        ],
        "hint": "Negated direct object: genitive.",
        "why": "Negated direct object: genitive."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-1",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "dopełniacz · czasu",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Brakować takes genitive for what is missing.",
    "explanation": "Brakować takes genitive for what is missing.",
    "example": "Brakuje nam wolnego czasu.",
    "translation": "We lack free time.",
    "words": [
      {
        "id": "target",
        "pl": "czasu",
        "en": "Missing form in: We lack free time.",
        "example": "Brakuje nam wolnego czasu."
      }
    ],
    "tasks": [
      {
        "prompt": "Brakuje nam wolnego ___. (We lack free time.)",
        "answers": [
          "czasu"
        ],
        "hint": "Brakować takes genitive for what is missing.",
        "why": "Brakować takes genitive for what is missing."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-2",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "dopełniacz · pracy",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Z meaning from takes genitive.",
    "explanation": "Z meaning from takes genitive.",
    "example": "Wracam właśnie z pracy.",
    "translation": "I am just returning from work.",
    "words": [
      {
        "id": "target",
        "pl": "pracy",
        "en": "Missing form in: I am just returning from work.",
        "example": "Wracam właśnie z pracy."
      }
    ],
    "tasks": [
      {
        "prompt": "Wracam właśnie z ___. (I am just returning from work.)",
        "answers": [
          "pracy"
        ],
        "hint": "Z meaning from takes genitive.",
        "why": "Z meaning from takes genitive."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-3",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "celownik · budynkowi",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Przyglądać się takes dative.",
    "explanation": "Przyglądać się takes dative.",
    "example": "Przyglądam się nowemu budynkowi.",
    "translation": "I am looking closely at the new building.",
    "words": [
      {
        "id": "target",
        "pl": "budynkowi",
        "en": "Missing form in: I am looking closely at the new building.",
        "example": "Przyglądam się nowemu budynkowi."
      }
    ],
    "tasks": [
      {
        "prompt": "Przyglądam się nowemu ___. (I am looking closely at the new building.)",
        "answers": [
          "budynkowi"
        ],
        "hint": "Przyglądać się takes dative.",
        "why": "Przyglądać się takes dative."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-4",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "celownik · uczestnikom",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Dziękować takes dative for the person.",
    "explanation": "Dziękować takes dative for the person.",
    "example": "Dziękujemy wszystkim uczestnikom.",
    "translation": "We thank all participants.",
    "words": [
      {
        "id": "target",
        "pl": "uczestnikom",
        "en": "Missing form in: We thank all participants.",
        "example": "Dziękujemy wszystkim uczestnikom."
      }
    ],
    "tasks": [
      {
        "prompt": "Dziękujemy wszystkim ___. (We thank all participants.)",
        "answers": [
          "uczestnikom"
        ],
        "hint": "Dziękować takes dative for the person.",
        "why": "Dziękować takes dative for the person."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-5",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "celownik · koleżance",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "The recipient takes dative.",
    "explanation": "The recipient takes dative.",
    "example": "Oddałam książkę koleżance.",
    "translation": "I returned the book to my friend.",
    "words": [
      {
        "id": "target",
        "pl": "koleżance",
        "en": "Missing form in: I returned the book to my friend.",
        "example": "Oddałam książkę koleżance."
      }
    ],
    "tasks": [
      {
        "prompt": "Oddałam książkę ___. (I returned the book to my friend.)",
        "answers": [
          "koleżance"
        ],
        "hint": "The recipient takes dative.",
        "why": "The recipient takes dative."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-6",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "biernik · sąsiadów",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Masculine-personal plural accusative matches genitive.",
    "explanation": "Masculine-personal plural accusative matches genitive.",
    "example": "Zaprosiłem nowych sąsiadów na kolację.",
    "translation": "I invited the new neighbours to dinner.",
    "words": [
      {
        "id": "target",
        "pl": "sąsiadów",
        "en": "Missing form in: I invited the new neighbours to dinner.",
        "example": "Zaprosiłem nowych sąsiadów na kolację."
      }
    ],
    "tasks": [
      {
        "prompt": "Zaprosiłem nowych ___ na kolację. (I invited the new neighbours to dinner.)",
        "answers": [
          "sąsiadów"
        ],
        "hint": "Masculine-personal plural accusative matches genitive.",
        "why": "Masculine-personal plural accusative matches genitive."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-7",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "biernik · umowę",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "The direct object takes accusative.",
    "explanation": "The direct object takes accusative.",
    "example": "Proszę podpisać tę umowę.",
    "translation": "Please sign this agreement.",
    "words": [
      {
        "id": "target",
        "pl": "umowę",
        "en": "Missing form in: Please sign this agreement.",
        "example": "Proszę podpisać tę umowę."
      }
    ],
    "tasks": [
      {
        "prompt": "Proszę podpisać tę ___. (Please sign this agreement.)",
        "answers": [
          "umowę"
        ],
        "hint": "The direct object takes accusative.",
        "why": "The direct object takes accusative."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-8",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "biernik · ważną",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Czekać na takes accusative.",
    "explanation": "Czekać na takes accusative.",
    "example": "Czekamy na ważną wiadomość.",
    "translation": "We are waiting for an important message.",
    "words": [
      {
        "id": "target",
        "pl": "ważną",
        "en": "Missing form in: We are waiting for an important message.",
        "example": "Czekamy na ważną wiadomość."
      }
    ],
    "tasks": [
      {
        "prompt": "Czekamy na ___ wiadomość. (We are waiting for an important message.)",
        "answers": [
          "ważną"
        ],
        "hint": "Czekać na takes accusative.",
        "why": "Czekać na takes accusative."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-9",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "narzędnik · obsługą",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Zajmować się takes instrumental.",
    "explanation": "Zajmować się takes instrumental.",
    "example": "Zajmuję się obsługą klientów.",
    "translation": "I deal with customer service.",
    "words": [
      {
        "id": "target",
        "pl": "obsługą",
        "en": "Missing form in: I deal with customer service.",
        "example": "Zajmuję się obsługą klientów."
      }
    ],
    "tasks": [
      {
        "prompt": "Zajmuję się ___ klientów. (I deal with customer service.)",
        "answers": [
          "obsługą"
        ],
        "hint": "Zajmować się takes instrumental.",
        "why": "Zajmować się takes instrumental."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-10",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "narzędnik · kierownikiem",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Z meaning with takes instrumental.",
    "explanation": "Z meaning with takes instrumental.",
    "example": "Rozmawiałam z nowym kierownikiem.",
    "translation": "I spoke with the new manager.",
    "words": [
      {
        "id": "target",
        "pl": "kierownikiem",
        "en": "Missing form in: I spoke with the new manager.",
        "example": "Rozmawiałam z nowym kierownikiem."
      }
    ],
    "tasks": [
      {
        "prompt": "Rozmawiałam z nowym ___. (I spoke with the new manager.)",
        "answers": [
          "kierownikiem"
        ],
        "hint": "Z meaning with takes instrumental.",
        "why": "Z meaning with takes instrumental."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-11",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "narzędnik · samochodem",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Means of transport takes instrumental.",
    "explanation": "Means of transport takes instrumental.",
    "example": "Jedziemy nad morze samochodem.",
    "translation": "We are going to the seaside by car.",
    "words": [
      {
        "id": "target",
        "pl": "samochodem",
        "en": "Missing form in: We are going to the seaside by car.",
        "example": "Jedziemy nad morze samochodem."
      }
    ],
    "tasks": [
      {
        "prompt": "Jedziemy nad morze ___. (We are going to the seaside by car.)",
        "answers": [
          "samochodem"
        ],
        "hint": "Means of transport takes instrumental.",
        "why": "Means of transport takes instrumental."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-12",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "miejscownik · wyjeździe",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "O meaning about takes locative.",
    "explanation": "O meaning about takes locative.",
    "example": "Myślimy o wspólnym wyjeździe.",
    "translation": "We are thinking about a trip together.",
    "words": [
      {
        "id": "target",
        "pl": "wyjeździe",
        "en": "Missing form in: We are thinking about a trip together.",
        "example": "Myślimy o wspólnym wyjeździe."
      }
    ],
    "tasks": [
      {
        "prompt": "Myślimy o wspólnym ___. (We are thinking about a trip together.)",
        "answers": [
          "wyjeździe"
        ],
        "hint": "O meaning about takes locative.",
        "why": "O meaning about takes locative."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-13",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "miejscownik · wejściu",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Przy takes locative.",
    "explanation": "Przy takes locative.",
    "example": "Spotkamy się przy głównym wejściu.",
    "translation": "We will meet by the main entrance.",
    "words": [
      {
        "id": "target",
        "pl": "wejściu",
        "en": "Missing form in: We will meet by the main entrance.",
        "example": "Spotkamy się przy głównym wejściu."
      }
    ],
    "tasks": [
      {
        "prompt": "Spotkamy się przy głównym ___. (We will meet by the main entrance.)",
        "answers": [
          "wejściu"
        ],
        "hint": "Przy takes locative.",
        "why": "Przy takes locative."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-14",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "miejscownik · przerwie",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Po in this time expression takes locative.",
    "explanation": "Po in this time expression takes locative.",
    "example": "Po długiej przerwie wróciłam do nauki.",
    "translation": "After a long break I returned to studying.",
    "words": [
      {
        "id": "target",
        "pl": "przerwie",
        "en": "Missing form in: After a long break I returned to studying.",
        "example": "Po długiej przerwie wróciłam do nauki."
      }
    ],
    "tasks": [
      {
        "prompt": "Po długiej ___ wróciłam do nauki. (After a long break I returned to studying.)",
        "answers": [
          "przerwie"
        ],
        "hint": "Po in this time expression takes locative.",
        "why": "Po in this time expression takes locative."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-15",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "mianownik · gotowe",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Non-masculine-personal plural agreement.",
    "explanation": "Non-masculine-personal plural agreement.",
    "example": "Obie koleżanki są gotowe.",
    "translation": "Both female friends are ready.",
    "words": [
      {
        "id": "target",
        "pl": "gotowe",
        "en": "Missing form in: Both female friends are ready.",
        "example": "Obie koleżanki są gotowe."
      }
    ],
    "tasks": [
      {
        "prompt": "Obie koleżanki są ___. (Both female friends are ready.)",
        "answers": [
          "gotowe"
        ],
        "hint": "Non-masculine-personal plural agreement.",
        "why": "Non-masculine-personal plural agreement."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-16",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "mianownik · doświadczeni",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Masculine-personal plural agreement.",
    "explanation": "Masculine-personal plural agreement.",
    "example": "Ci pracownicy są bardzo doświadczeni.",
    "translation": "These employees are very experienced.",
    "words": [
      {
        "id": "target",
        "pl": "doświadczeni",
        "en": "Missing form in: These employees are very experienced.",
        "example": "Ci pracownicy są bardzo doświadczeni."
      }
    ],
    "tasks": [
      {
        "prompt": "Ci pracownicy są bardzo ___. (These employees are very experienced.)",
        "answers": [
          "doświadczeni"
        ],
        "hint": "Masculine-personal plural agreement.",
        "why": "Masculine-personal plural agreement."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-17",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "wołacz · Piotrze",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Direct address uses vocative.",
    "explanation": "Direct address uses vocative.",
    "example": "Drogi Piotrze, dziękuję za pomoc.",
    "translation": "Dear Piotr, thank you for your help.",
    "words": [
      {
        "id": "target",
        "pl": "Piotrze",
        "en": "Missing form in: Dear Piotr, thank you for your help.",
        "example": "Drogi Piotrze, dziękuję za pomoc."
      }
    ],
    "tasks": [
      {
        "prompt": "Drogi ___, dziękuję za pomoc. (Dear Piotr, thank you for your help.)",
        "answers": [
          "Piotrze"
        ],
        "hint": "Direct address uses vocative.",
        "why": "Direct address uses vocative."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-18",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "wołacz · Anno",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Anna becomes Anno in direct address.",
    "explanation": "Anna becomes Anno in direct address.",
    "example": "Pani Anno, czy ma pani chwilę?",
    "translation": "Ms Anna, do you have a moment?",
    "words": [
      {
        "id": "target",
        "pl": "Anno",
        "en": "Missing form in: Ms Anna, do you have a moment?",
        "example": "Pani Anno, czy ma pani chwilę?"
      }
    ],
    "tasks": [
      {
        "prompt": "Pani ___, czy ma pani chwilę? (Ms Anna, do you have a moment?)",
        "answers": [
          "Anno"
        ],
        "hint": "Anna becomes Anno in direct address.",
        "why": "Anna becomes Anno in direct address."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-19",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Aspect · czytam",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Repeated present actions use imperfective.",
    "explanation": "Repeated present actions use imperfective.",
    "example": "Codziennie rano czytam wiadomości.",
    "translation": "Every morning I read the news.",
    "words": [
      {
        "id": "target",
        "pl": "czytam",
        "en": "Missing form in: Every morning I read the news.",
        "example": "Codziennie rano czytam wiadomości."
      }
    ],
    "tasks": [
      {
        "prompt": "Codziennie rano ___ wiadomości. (Every morning I read the news.)",
        "answers": [
          "czytam"
        ],
        "hint": "Repeated present actions use imperfective.",
        "why": "Repeated present actions use imperfective."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-20",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Aspect · przeczytałam",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "A completed past action uses perfective here.",
    "explanation": "A completed past action uses perfective here.",
    "example": "Wczoraj przeczytałam całą książkę od początku do końca.",
    "translation": "Yesterday I read the whole book from beginning to end.",
    "words": [
      {
        "id": "target",
        "pl": "przeczytałam",
        "en": "Missing form in: Yesterday I read the whole book from beginning to end.",
        "example": "Wczoraj przeczytałam całą książkę od początku do końca."
      }
    ],
    "tasks": [
      {
        "prompt": "Wczoraj ___ całą książkę od początku do końca. (Yesterday I read the whole book from beginning to end.)",
        "answers": [
          "przeczytałam"
        ],
        "hint": "A completed past action uses perfective here.",
        "why": "A completed past action uses perfective here."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-21",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Conditional · porozmawiałbym",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "-bym expresses hypothetical advice.",
    "explanation": "-bym expresses hypothetical advice.",
    "example": "Na twoim miejscu porozmawiałbym z szefem.",
    "translation": "In your place I would talk to the boss.",
    "words": [
      {
        "id": "target",
        "pl": "porozmawiałbym",
        "en": "Missing form in: In your place I would talk to the boss.",
        "example": "Na twoim miejscu porozmawiałbym z szefem."
      }
    ],
    "tasks": [
      {
        "prompt": "Na twoim miejscu ___ z szefem. (In your place I would talk to the boss.)",
        "answers": [
          "porozmawiałbym"
        ],
        "hint": "-bym expresses hypothetical advice.",
        "why": "-bym expresses hypothetical advice."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-22",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Conditional · pojechalibyśmy",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Match gdybyśmy with the conditional plural.",
    "explanation": "Match gdybyśmy with the conditional plural.",
    "example": "Gdybyśmy mieli więcej czasu, pojechalibyśmy w góry.",
    "translation": "If we had more time, we would go to the mountains.",
    "words": [
      {
        "id": "target",
        "pl": "pojechalibyśmy",
        "en": "Missing form in: If we had more time, we would go to the mountains.",
        "example": "Gdybyśmy mieli więcej czasu, pojechalibyśmy w góry."
      }
    ],
    "tasks": [
      {
        "prompt": "Gdybyśmy mieli więcej czasu, ___ w góry. (If we had more time, we would go to the mountains.)",
        "answers": [
          "pojechalibyśmy"
        ],
        "hint": "Match gdybyśmy with the conditional plural.",
        "why": "Match gdybyśmy with the conditional plural."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-23",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Pronouns · której",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Ufać takes dative; feminine relative pronoun is której.",
    "explanation": "Ufać takes dative; feminine relative pronoun is której.",
    "example": "To jest osoba, której ufam.",
    "translation": "This is a person whom I trust.",
    "words": [
      {
        "id": "target",
        "pl": "której",
        "en": "Missing form in: This is a person whom I trust.",
        "example": "To jest osoba, której ufam."
      }
    ],
    "tasks": [
      {
        "prompt": "To jest osoba, ___ ufam. (This is a person whom I trust.)",
        "answers": [
          "której"
        ],
        "hint": "Ufać takes dative; feminine relative pronoun is której.",
        "why": "Ufać takes dative; feminine relative pronoun is której."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-24",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Pronouns · który",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "The relative pronoun is the subject of mieszka.",
    "explanation": "The relative pronoun is the subject of mieszka.",
    "example": "Nie znam człowieka, który tu mieszka.",
    "translation": "I do not know the man who lives here.",
    "words": [
      {
        "id": "target",
        "pl": "który",
        "en": "Missing form in: I do not know the man who lives here.",
        "example": "Nie znam człowieka, który tu mieszka."
      }
    ],
    "tasks": [
      {
        "prompt": "Nie znam człowieka, ___ tu mieszka. (I do not know the man who lives here.)",
        "answers": [
          "który"
        ],
        "hint": "The relative pronoun is the subject of mieszka.",
        "why": "The relative pronoun is the subject of mieszka."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-25",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Connectors · Chociaż",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Chociaż introduces contrast.",
    "explanation": "Chociaż introduces contrast.",
    "example": "Chociaż było zimno, poszliśmy na spacer.",
    "translation": "Although it was cold, we went for a walk.",
    "words": [
      {
        "id": "target",
        "pl": "Chociaż",
        "en": "Missing form in: Although it was cold, we went for a walk.",
        "example": "Chociaż było zimno, poszliśmy na spacer."
      }
    ],
    "tasks": [
      {
        "prompt": "___ było zimno, poszliśmy na spacer. (Although it was cold, we went for a walk.)",
        "answers": [
          "Chociaż"
        ],
        "hint": "Chociaż introduces contrast.",
        "why": "Chociaż introduces contrast."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-26",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Connectors · ponieważ",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Ponieważ introduces a reason.",
    "explanation": "Ponieważ introduces a reason.",
    "example": "Zostałam w domu, ponieważ źle się czułam.",
    "translation": "I stayed at home because I felt unwell.",
    "words": [
      {
        "id": "target",
        "pl": "ponieważ",
        "en": "Missing form in: I stayed at home because I felt unwell.",
        "example": "Zostałam w domu, ponieważ źle się czułam."
      }
    ],
    "tasks": [
      {
        "prompt": "Zostałam w domu, ___ źle się czułam. (I stayed at home because I felt unwell.)",
        "answers": [
          "ponieważ"
        ],
        "hint": "Ponieważ introduces a reason.",
        "why": "Ponieważ introduces a reason."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-27",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Comparison · większy",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Use comparative with od.",
    "explanation": "Use comparative with od.",
    "example": "Ten pokój jest większy od tamtego.",
    "translation": "This room is bigger than that one.",
    "words": [
      {
        "id": "target",
        "pl": "większy",
        "en": "Missing form in: This room is bigger than that one.",
        "example": "Ten pokój jest większy od tamtego."
      }
    ],
    "tasks": [
      {
        "prompt": "Ten pokój jest ___ od tamtego. (This room is bigger than that one.)",
        "answers": [
          "większy"
        ],
        "hint": "Use comparative with od.",
        "why": "Use comparative with od."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-28",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Comparison · najciekawszy",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Naj- forms the superlative.",
    "explanation": "Naj- forms the superlative.",
    "example": "To był najciekawszy wykład na całym kursie.",
    "translation": "It was the most interesting lecture in the whole course.",
    "words": [
      {
        "id": "target",
        "pl": "najciekawszy",
        "en": "Missing form in: It was the most interesting lecture in the whole course.",
        "example": "To był najciekawszy wykład na całym kursie."
      }
    ],
    "tasks": [
      {
        "prompt": "To był ___ wykład na całym kursie. (It was the most interesting lecture in the whole course.)",
        "answers": [
          "najciekawszy"
        ],
        "hint": "Naj- forms the superlative.",
        "why": "Naj- forms the superlative."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-29",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Imperative · zamknij",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Informal singular imperative.",
    "explanation": "Informal singular imperative.",
    "example": "Proszę, zamknij okno przed wyjściem.",
    "translation": "Please close the window before leaving.",
    "words": [
      {
        "id": "target",
        "pl": "zamknij",
        "en": "Missing form in: Please close the window before leaving.",
        "example": "Proszę, zamknij okno przed wyjściem."
      }
    ],
    "tasks": [
      {
        "prompt": "Proszę, ___ okno przed wyjściem. (Please close the window before leaving.)",
        "answers": [
          "zamknij"
        ],
        "hint": "Informal singular imperative.",
        "why": "Informal singular imperative."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-30",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Future · omawiać",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Będziemy plus imperfective infinitive.",
    "explanation": "Będziemy plus imperfective infinitive.",
    "example": "Jutro będziemy omawiać wyniki badań.",
    "translation": "Tomorrow we will be discussing the test results.",
    "words": [
      {
        "id": "target",
        "pl": "omawiać",
        "en": "Missing form in: Tomorrow we will be discussing the test results.",
        "example": "Jutro będziemy omawiać wyniki badań."
      }
    ],
    "tasks": [
      {
        "prompt": "Jutro będziemy ___ wyniki badań. (Tomorrow we will be discussing the test results.)",
        "answers": [
          "omawiać"
        ],
        "hint": "Będziemy plus imperfective infinitive.",
        "why": "Będziemy plus imperfective infinitive."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  },
  {
    "id": "phase2-grammar-31",
    "level": "B1",
    "icon": "[icon:book]",
    "title": "Orthography · Wkrótce",
    "subtitle": "One useful pattern in five minutes.",
    "rule": "Wkrótce is written together with ó.",
    "explanation": "Wkrótce is written together with ó.",
    "example": "Wkrótce otrzymasz odpowiedź.",
    "translation": "You will receive an answer soon.",
    "words": [
      {
        "id": "target",
        "pl": "Wkrótce",
        "en": "Missing form in: You will receive an answer soon.",
        "example": "Wkrótce otrzymasz odpowiedź."
      }
    ],
    "tasks": [
      {
        "prompt": "___ otrzymasz odpowiedź. (You will receive an answer soon.)",
        "answers": [
          "Wkrótce"
        ],
        "hint": "Wkrótce is written together with ó.",
        "why": "Wkrótce is written together with ó."
      }
    ],
    "transfer": "Say the model aloud, then make a similar sentence about your own life."
  }
]);

missions.push(...[{"id": "final-pattern-0", "level": "B1", "icon": "[icon:book]", "title": "Dzięki takes dative", "subtitle": "One useful pattern", "rule": "Dzięki takes dative.", "explanation": "Dzięki takes dative.", "example": "Dzięki pomocy zdążyliśmy na pociąg.", "translation": "Thanks to the help, we caught the train.", "words": [{"id": "final-pattern-0-word", "pl": "pomocy", "en": "Form used in this example", "example": "Dzięki pomocy zdążyliśmy na pociąg."}], "tasks": [{"prompt": "Dzięki ___ (pomoc) zdążyliśmy na pociąg.", "answers": ["pomocy"], "hint": "Dzięki takes dative.", "why": "Dzięki takes dative."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-1", "level": "B1", "icon": "[icon:book]", "title": "Wbrew takes dative", "subtitle": "One useful pattern", "rule": "Wbrew takes dative.", "explanation": "Wbrew takes dative.", "example": "Wbrew radzie lekarza poszedł do pracy.", "translation": "Against the doctor's advice, he went to work.", "words": [{"id": "final-pattern-1-word", "pl": "radzie", "en": "Form used in this example", "example": "Wbrew radzie lekarza poszedł do pracy."}], "tasks": [{"prompt": "Wbrew ___ (rada) lekarza poszedł do pracy.", "answers": ["radzie"], "hint": "Wbrew takes dative.", "why": "Wbrew takes dative."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-2", "level": "B1", "icon": "[icon:book]", "title": "Negated direct object takes genitive", "subtitle": "One useful pattern", "rule": "Negated direct object takes genitive.", "explanation": "Negated direct object takes genitive.", "example": "Nie mogę znaleźć kluczy.", "translation": "I cannot find the keys.", "words": [{"id": "final-pattern-2-word", "pl": "kluczy", "en": "Form used in this example", "example": "Nie mogę znaleźć kluczy."}], "tasks": [{"prompt": "Nie mogę znaleźć ___ (klucz, plural).", "answers": ["kluczy"], "hint": "Negated direct object takes genitive.", "why": "Negated direct object takes genitive."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-3", "level": "B1", "icon": "[icon:book]", "title": "Przyglądać się takes dative", "subtitle": "One useful pattern", "rule": "Przyglądać się takes dative.", "explanation": "Przyglądać się takes dative.", "example": "Przyglądam się obrazowi.", "translation": "I am looking closely at the painting.", "words": [{"id": "final-pattern-3-word", "pl": "obrazowi", "en": "Form used in this example", "example": "Przyglądam się obrazowi."}], "tasks": [{"prompt": "Przyglądam się ___ (obraz).", "answers": ["obrazowi"], "hint": "Przyglądać się takes dative.", "why": "Przyglądać się takes dative."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-4", "level": "B1", "icon": "[icon:book]", "title": "Zależeć na takes locative", "subtitle": "One useful pattern", "rule": "Zależeć na takes locative.", "explanation": "Zależeć na takes locative.", "example": "Zależy mi na spokoju.", "translation": "Peace matters to me.", "words": [{"id": "final-pattern-4-word", "pl": "spokoju", "en": "Form used in this example", "example": "Zależy mi na spokoju."}], "tasks": [{"prompt": "Zależy mi na ___ (spokój).", "answers": ["spokoju"], "hint": "Zależeć na takes locative.", "why": "Zależeć na takes locative."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-5", "level": "B1", "icon": "[icon:book]", "title": "O takes locative here", "subtitle": "One useful pattern", "rule": "O takes locative here.", "explanation": "O takes locative here.", "example": "Rozmawiamy o podróżach.", "translation": "We are talking about trips.", "words": [{"id": "final-pattern-5-word", "pl": "podróżach", "en": "Form used in this example", "example": "Rozmawiamy o podróżach."}], "tasks": [{"prompt": "Rozmawiamy o ___ (podróż, plural).", "answers": ["podróżach"], "hint": "O takes locative here.", "why": "O takes locative here."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-6", "level": "B1", "icon": "[icon:book]", "title": "Z meaning from takes genitive", "subtitle": "One useful pattern", "rule": "Z meaning from takes genitive.", "explanation": "Z meaning from takes genitive.", "example": "Wracam z biblioteki.", "translation": "I am returning from the library.", "words": [{"id": "final-pattern-6-word", "pl": "biblioteki", "en": "Form used in this example", "example": "Wracam z biblioteki."}], "tasks": [{"prompt": "Wracam z ___ (biblioteka).", "answers": ["biblioteki"], "hint": "Z meaning from takes genitive.", "why": "Z meaning from takes genitive."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-7", "level": "B1", "icon": "[icon:book]", "title": "Z meaning with takes instrumental", "subtitle": "One useful pattern", "rule": "Z meaning with takes instrumental.", "explanation": "Z meaning with takes instrumental.", "example": "Idę z siostrą.", "translation": "I am going with my sister.", "words": [{"id": "final-pattern-7-word", "pl": "siostrą", "en": "Form used in this example", "example": "Idę z siostrą."}], "tasks": [{"prompt": "Idę z ___ (siostra).", "answers": ["siostrą"], "hint": "Z meaning with takes instrumental.", "why": "Z meaning with takes instrumental."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-8", "level": "B1", "icon": "[icon:book]", "title": "Na with destination takes accusative", "subtitle": "One useful pattern", "rule": "Na with destination takes accusative.", "explanation": "Na with destination takes accusative.", "example": "Położyłem telefon na stół.", "translation": "I put the phone on the table.", "words": [{"id": "final-pattern-8-word", "pl": "stół", "en": "Form used in this example", "example": "Położyłem telefon na stół."}], "tasks": [{"prompt": "Położyłem telefon na ___ (stół).", "answers": ["stół"], "hint": "Na with destination takes accusative.", "why": "Na with destination takes accusative."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-9", "level": "B1", "icon": "[icon:book]", "title": "Na with location takes locative", "subtitle": "One useful pattern", "rule": "Na with location takes locative.", "explanation": "Na with location takes locative.", "example": "Telefon leży na stole.", "translation": "The phone is lying on the table.", "words": [{"id": "final-pattern-9-word", "pl": "stole", "en": "Form used in this example", "example": "Telefon leży na stole."}], "tasks": [{"prompt": "Telefon leży na ___ (stół).", "answers": ["stole"], "hint": "Na with location takes locative.", "why": "Na with location takes locative."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-10", "level": "B1", "icon": "[icon:book]", "title": "Negation takes genitive here", "subtitle": "One useful pattern", "rule": "Negation takes genitive here.", "explanation": "Negation takes genitive here.", "example": "Nie znam tego człowieka.", "translation": "I do not know this man.", "words": [{"id": "final-pattern-10-word", "pl": "tego człowieka", "en": "Form used in this example", "example": "Nie znam tego człowieka."}], "tasks": [{"prompt": "Nie znam ___ (ten człowiek).", "answers": ["tego człowieka"], "hint": "Negation takes genitive here.", "why": "Negation takes genitive here."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-11", "level": "B1", "icon": "[icon:book]", "title": "Masculine animate accusative matches genitive", "subtitle": "One useful pattern", "rule": "Masculine animate accusative matches genitive.", "explanation": "Masculine animate accusative matches genitive.", "example": "Widzę nowego studenta.", "translation": "I see a new student.", "words": [{"id": "final-pattern-11-word", "pl": "nowego studenta", "en": "Form used in this example", "example": "Widzę nowego studenta."}], "tasks": [{"prompt": "Widzę ___ (nowy student).", "answers": ["nowego studenta"], "hint": "Masculine animate accusative matches genitive.", "why": "Masculine animate accusative matches genitive."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-12", "level": "B1", "icon": "[icon:book]", "title": "Masculine personal nominative plural", "subtitle": "One useful pattern", "rule": "Masculine personal nominative plural.", "explanation": "Masculine personal nominative plural.", "example": "Wszyscy studenci przyszli punktualnie.", "translation": "All students arrived on time.", "words": [{"id": "final-pattern-12-word", "pl": "studenci", "en": "Form used in this example", "example": "Wszyscy studenci przyszli punktualnie."}], "tasks": [{"prompt": "Wszyscy ___ (student) przyszli punktualnie.", "answers": ["studenci"], "hint": "Masculine personal nominative plural.", "why": "Masculine personal nominative plural."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-13", "level": "B1", "icon": "[icon:book]", "title": "Dwie takes nominative plural here", "subtitle": "One useful pattern", "rule": "Dwie takes nominative plural here.", "explanation": "Dwie takes nominative plural here.", "example": "Dwie kobiety czekają na autobus.", "translation": "Two women are waiting for the bus.", "words": [{"id": "final-pattern-13-word", "pl": "kobiety", "en": "Form used in this example", "example": "Dwie kobiety czekają na autobus."}], "tasks": [{"prompt": "Dwie ___ (kobieta) czekają na autobus.", "answers": ["kobiety"], "hint": "Dwie takes nominative plural here.", "why": "Dwie takes nominative plural here."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-14", "level": "B1", "icon": "[icon:book]", "title": "Pięć takes genitive plural here", "subtitle": "One useful pattern", "rule": "Pięć takes genitive plural here.", "explanation": "Pięć takes genitive plural here.", "example": "Pięć osób zapisało się na kurs.", "translation": "Five people signed up for the course.", "words": [{"id": "final-pattern-14-word", "pl": "osób", "en": "Form used in this example", "example": "Pięć osób zapisało się na kurs."}], "tasks": [{"prompt": "Pięć ___ (osoba) zapisało się na kurs.", "answers": ["osób"], "hint": "Pięć takes genitive plural here.", "why": "Pięć takes genitive plural here."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-15", "level": "B1", "icon": "[icon:book]", "title": "Z meaning with takes instrumental", "subtitle": "One useful pattern", "rule": "Z meaning with takes instrumental.", "explanation": "Z meaning with takes instrumental.", "example": "Rozmawiałam z pięcioma osobami.", "translation": "I spoke with five people.", "words": [{"id": "final-pattern-15-word", "pl": "osobami", "en": "Form used in this example", "example": "Rozmawiałam z pięcioma osobami."}], "tasks": [{"prompt": "Rozmawiałam z pięcioma ___ (osoba).", "answers": ["osobami"], "hint": "Z meaning with takes instrumental.", "why": "Z meaning with takes instrumental."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-16", "level": "B1", "icon": "[icon:book]", "title": "Lepsze agrees with neuter rozwiązanie", "subtitle": "One useful pattern", "rule": "Lepsze agrees with neuter rozwiązanie.", "explanation": "Lepsze agrees with neuter rozwiązanie.", "example": "To jest lepsze rozwiązanie niż poprzednie.", "translation": "This is a better solution than the previous one.", "words": [{"id": "final-pattern-16-word", "pl": "lepsze", "en": "Form used in this example", "example": "To jest lepsze rozwiązanie niż poprzednie."}], "tasks": [{"prompt": "To jest ___ (dobry, comparative) rozwiązanie niż poprzednie.", "answers": ["lepsze"], "hint": "Lepsze agrees with neuter rozwiązanie.", "why": "Lepsze agrees with neuter rozwiązanie."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-17", "level": "B1", "icon": "[icon:book]", "title": "Compare actions with an adverb", "subtitle": "One useful pattern", "rule": "Compare actions with an adverb.", "explanation": "Compare actions with an adverb.", "example": "Ania biega szybciej niż ja.", "translation": "Ania runs faster than I do.", "words": [{"id": "final-pattern-17-word", "pl": "szybciej", "en": "Form used in this example", "example": "Ania biega szybciej niż ja."}], "tasks": [{"prompt": "Ania biega ___ (szybko, comparative) niż ja.", "answers": ["szybciej"], "hint": "Compare actions with an adverb.", "why": "Compare actions with an adverb."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-18", "level": "B1", "icon": "[icon:book]", "title": "Gdybym pairs with conditional", "subtitle": "One useful pattern", "rule": "Gdybym pairs with conditional.", "explanation": "Gdybym pairs with conditional.", "example": "Gdybym miała czas, poszłabym do kina.", "translation": "If I had time, I would go to the cinema.", "words": [{"id": "final-pattern-18-word", "pl": "poszłabym", "en": "Form used in this example", "example": "Gdybym miała czas, poszłabym do kina."}], "tasks": [{"prompt": "Gdybym miała czas, ___ (pójść, conditional) do kina.", "answers": ["poszłabym"], "hint": "Gdybym pairs with conditional.", "why": "Gdybym pairs with conditional."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-19", "level": "B1", "icon": "[icon:book]", "title": "Proszę plus infinitive is a polite instruction", "subtitle": "One useful pattern", "rule": "Proszę plus infinitive is a polite instruction.", "explanation": "Proszę plus infinitive is a polite instruction.", "example": "Proszę otworzyć okno.", "translation": "Please open the window.", "words": [{"id": "final-pattern-19-word", "pl": "otworzyć", "en": "Form used in this example", "example": "Proszę otworzyć okno."}], "tasks": [{"prompt": "Proszę ___ (otworzyć) okno.", "answers": ["otworzyć"], "hint": "Proszę plus infinitive is a polite instruction.", "why": "Proszę plus infinitive is a polite instruction."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-20", "level": "B1", "icon": "[icon:book]", "title": "Zapomnij is the imperative", "subtitle": "One useful pattern", "rule": "Zapomnij is the imperative.", "explanation": "Zapomnij is the imperative.", "example": "Nie zapomnij o spotkaniu!", "translation": "Do not forget the meeting!", "words": [{"id": "final-pattern-20-word", "pl": "zapomnij", "en": "Form used in this example", "example": "Nie zapomnij o spotkaniu!"}], "tasks": [{"prompt": "Nie ___ (zapomnieć, imperative, ty) o spotkaniu!", "answers": ["zapomnij"], "hint": "Zapomnij is the imperative.", "why": "Zapomnij is the imperative."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-21", "level": "B1", "icon": "[icon:book]", "title": "The relative pronoun is accusative here", "subtitle": "One useful pattern", "rule": "The relative pronoun is accusative here.", "explanation": "The relative pronoun is accusative here.", "example": "To jest książka, którą dostałam od mamy.", "translation": "This is the book I received from my mother.", "words": [{"id": "final-pattern-21-word", "pl": "którą", "en": "Form used in this example", "example": "To jest książka, którą dostałam od mamy."}], "tasks": [{"prompt": "To jest książka, ___ (który) dostałam od mamy.", "answers": ["którą"], "hint": "The relative pronoun is accusative here.", "why": "The relative pronoun is accusative here."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-22", "level": "B1", "icon": "[icon:book]", "title": "Masculine personal nominative plural", "subtitle": "One useful pattern", "rule": "Masculine personal nominative plural.", "explanation": "Masculine personal nominative plural.", "example": "To są ludzie, którzy mi pomogli.", "translation": "These are the people who helped me.", "words": [{"id": "final-pattern-22-word", "pl": "którzy", "en": "Form used in this example", "example": "To są ludzie, którzy mi pomogli."}], "tasks": [{"prompt": "To są ludzie, ___ (który) mi pomogli.", "answers": ["którzy"], "hint": "Masculine personal nominative plural.", "why": "Masculine personal nominative plural."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-23", "level": "B1", "icon": "[icon:book]", "title": "Gdzie asks about location", "subtitle": "One useful pattern", "rule": "Gdzie asks about location.", "explanation": "Gdzie asks about location.", "example": "Nie wiem, gdzie on mieszka.", "translation": "I do not know where he lives.", "words": [{"id": "final-pattern-23-word", "pl": "gdzie", "en": "Form used in this example", "example": "Nie wiem, gdzie on mieszka."}], "tasks": [{"prompt": "Nie wiem, ___ on mieszka. (where)", "answers": ["gdzie"], "hint": "Gdzie asks about location.", "why": "Gdzie asks about location."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-24", "level": "B1", "icon": "[icon:book]", "title": "Ponieważ introduces a reason", "subtitle": "One useful pattern", "rule": "Ponieważ introduces a reason.", "explanation": "Ponieważ introduces a reason.", "example": "Zostałam w domu, ponieważ padał deszcz.", "translation": "I stayed home because it was raining.", "words": [{"id": "final-pattern-24-word", "pl": "ponieważ", "en": "Form used in this example", "example": "Zostałam w domu, ponieważ padał deszcz."}], "tasks": [{"prompt": "Zostałam w domu, ___ padał deszcz. (because)", "answers": ["ponieważ", "bo", "gdyż"], "hint": "Ponieważ introduces a reason.", "why": "Ponieważ introduces a reason."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-25", "level": "B1", "icon": "[icon:book]", "title": "Chociaż introduces contrast", "subtitle": "One useful pattern", "rule": "Chociaż introduces contrast.", "explanation": "Chociaż introduces contrast.", "example": "Poszłam na spacer, chociaż padał deszcz.", "translation": "I went for a walk although it was raining.", "words": [{"id": "final-pattern-25-word", "pl": "chociaż", "en": "Form used in this example", "example": "Poszłam na spacer, chociaż padał deszcz."}], "tasks": [{"prompt": "Poszłam na spacer, ___ padał deszcz. (although)", "answers": ["chociaż", "choć", "mimo że"], "hint": "Chociaż introduces contrast.", "why": "Chociaż introduces contrast."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-26", "level": "B1", "icon": "[icon:book]", "title": "Żeby introduces purpose", "subtitle": "One useful pattern", "rule": "Żeby introduces purpose.", "explanation": "Żeby introduces purpose.", "example": "Uczę się polskiego, żeby lepiej rozmawiać z sąsiadami.", "translation": "I learn Polish to speak better with neighbors.", "words": [{"id": "final-pattern-26-word", "pl": "żeby", "en": "Form used in this example", "example": "Uczę się polskiego, żeby lepiej rozmawiać z sąsiadami."}], "tasks": [{"prompt": "Uczę się polskiego, ___ lepiej rozmawiać z sąsiadami. (in order to)", "answers": ["żeby", "aby", "by"], "hint": "Żeby introduces purpose.", "why": "Żeby introduces purpose."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}, {"id": "final-pattern-27", "level": "B1", "icon": "[icon:book]", "title": "Perfective past emphasizes completion", "subtitle": "One useful pattern", "rule": "Perfective past emphasizes completion.", "explanation": "Perfective past emphasizes completion.", "example": "Wczoraj napisałam cały list.", "translation": "Yesterday I wrote the whole letter.", "words": [{"id": "final-pattern-27-word", "pl": "napisałam", "en": "Form used in this example", "example": "Wczoraj napisałam cały list."}], "tasks": [{"prompt": "Wczoraj ___ (napisać, ja, feminine) cały list.", "answers": ["napisałam"], "hint": "Perfective past emphasizes completion.", "why": "Perfective past emphasizes completion."}], "transfer": "Say the complete sentence aloud. Make a similar sentence about your own life."}]);

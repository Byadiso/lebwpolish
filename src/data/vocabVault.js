export const VOCAB_VAULT = [
  {
    id: 'Emotions_B1', label: 'Psychology', icon: "[icon:brain]",
    concept: "Advanced Emotions",
    lesson: "B1 speakers move beyond basic states. You don't just feel 'happy' (wesoły); you express degrees of satisfaction, gratitude, and concern to sound more native.",
    sections: [
      { title: "Positive Nuance", content: "Expressing deeper levels of satisfaction.", ex: "Zachwycony (delighted), Wdzięczny (grateful)" },
      { title: "Negative Nuance", content: "Expressing frustration or doubt with precision.", ex: "Rozczarowany (disappointed), Zaniepokojony (concerned)" }
    ],
    challenge: {
        q: "If someone did a great favor for you, how would you describe your state?",
        options: ["Rozczarowany", "Wdzięczny", "Zaniepokojony", "Wściekły"],
        correct: "Wdzięczny"
    },
    tip: "Use 'Wdzięczny' followed by the preposition 'za' + Accusative (e.g., Wdzięczny za pomoc)."
  },
  {
    id: 'Digital_B1', label: 'Modern Life', icon: "[icon:screen]",
    concept: "The Digital World",
    lesson: "To function in a Polish office or remote environment, you must master technical verbs that describe digital interactions beyond just 'kliknąć'.",
    sections: [
      { title: "Actions", content: "Essential verbs for the internet age.", ex: "Udostępniać (to share), Pobierać (to download), Załączyć (to attach)" },
      { title: "Security", content: "Terms for maintaining digital safety.", ex: "Hasło (password), Prywatność (privacy)" }
    ],
    challenge: {
        q: "How do you say 'to share a photo' in a social media context?",
        options: ["Pobierać zdjęcie", "Udostępniać zdjęcie", "Kasować zdjęcie", "Drukować zdjęcie"],
        correct: "Udostępniać zdjęcie"
    },
    tip: "Most digital verbs like 'Udostępniać' are imperfective; use 'Udostępnić' if you are referring to a single, completed post."
  },
  {
    id: 'Debate_B1', label: 'Diplomacy', icon: "[icon:scales]",
    concept: "Conflict & Agreement",
    lesson: "B1 proficiency is defined by your ability to navigate disagreements. You need 'softeners' to express your opinion without being confrontational.",
    sections: [
      { title: "Softening", content: "Phrases used to disagree politely or express a subjective view.", ex: "Wydaje mi się, że... (It seems to me...), Mam wrażenie... (I have the impression...)" },
      { title: "Resolution", content: "Reaching a middle ground in a discussion.", ex: "Dogadać się (to reach an understanding), Przekonać (to convince)" }
    ],
    challenge: {
        q: "Which phrase is the most professional way to start a polite disagreement?",
        options: ["Nie masz racji!", "Wydaje mi się, że...", "To jest głupie", "Nienawidzę tego"],
        correct: "Wydaje mi się, że..."
    },
    tip: "Starting with 'Moim zdaniem' (In my opinion) or 'Wydaje mi się' allows you to disagree while staying respectful in Polish culture."
  },
  {
    id: 'Wellness_B1', label: 'Survival', icon: "[icon:building]",
    concept: "Health & Wellness",
    lesson: "Moving beyond 'I am sick'. At this level, you must describe specific symptoms and preventive measures to doctors or colleagues.",
    sections: [
      { title: "Symptoms", content: "Describing physical ailments with detail.", ex: "Przeziębienie (a cold), Zawroty głowy (dizziness), Skutki uboczne (side effects)" },
      { title: "Prevention", content: "Discussing healthy habits and biology.", ex: "Odżywiać się (to nourish oneself), Odporność (immunity)" }
    ],
    challenge: {
        q: "What is the specific Polish word for 'Immunity'?",
        options: ["Choroba", "Odporność", "Apteka", "Lekarstwo"],
        correct: "Odporność"
    },
    tip: "To say 'I have a cold', use 'Mam przeziębienie' or simply 'Jestem przeziębiony/a'."
  },
  {
    id: 'Ecology_B1', label: 'Social Issues', icon: "[icon:leaf]",
    concept: "Environment & Ecology",
    lesson: "Ecology is a standard B1 exam topic. You need the vocabulary to discuss climate change and your daily 'green' habits.",
    sections: [
      { title: "Sustainability", content: "Terms for environmentally friendly living.", ex: "Oszczędzać energię (save energy), Segregować śmieci (sort trash)" },
      { title: "Threats", content: "Common environmental issues in the media.", ex: "Zanieczyszczenie (pollution), Zmiany klimatu (climate change)" }
    ],
    challenge: {
        q: "How do you say 'to sort the trash'?",
        options: ["Wyrzucać śmieci", "Segregować śmieci", "Kupować śmieci", "Palić śmieci"],
        correct: "Segregować śmieci"
    },
    tip: "In Poland, 'Segregować' specifically refers to the act of dividing glass, plastic, and paper into different bins."
  },
  {
    id: 'Logistics_B1', label: 'Travel', icon: "[icon:plane]",
    concept: "Travel & Logistics",
    lesson: "Travel at B1 isn't just about buying a ticket; it's about managing logistics when things go wrong, like delays or cancellations.",
    sections: [
      { title: "Delays", content: "Vocabulary for transport issues.", ex: "Opóźnienie (delay), Odwołany (cancelled), Przesiąść się (to change trains/planes)" },
      { title: "Booking", content: "Managing accommodation and finance.", ex: "Zaliczka (deposit), Potwierdzenie (confirmation)" }
    ],
    challenge: {
        q: "If the departures board says your flight is 'odwołany', what happened?",
        options: ["It's late", "It's on time", "It's cancelled", "It's overbooked"],
        correct: "It's cancelled"
    },
    tip: "Use 'Przesiąść się' when you have a connecting flight or train (a 'przesiadka')."
  },
  {
    id: 'Finance_B1', label: 'Economy', icon: "[icon:wallet]",
    concept: "Banking & Finance",
    lesson: "Essential for residents. You need to understand the difference between a simple payment and a bank transfer or mortgage.",
    sections: [
      { title: "Operations", content: "Daily banking actions.", ex: "Przelew (transfer), Konto oszczędnościowe (savings account), Pobrać pieniądze (withdraw money)" },
      { title: "Loans", content: "Long-term financial commitments.", ex: "Kredyt hipoteczny (mortgage), Odsetki (interest)" }
    ],
    challenge: {
        q: "You want to send money digitally to a friend. You need to make a:",
        options: ["Kredyt", "Przelew", "Podatek", "Portfel"],
        correct: "Przelew"
    },
    tip: "The word 'Przelew' is also used colloquially to ask if someone has sent your salary yet."
  },
  {
    id: 'Skills_B1', label: 'Career', icon: "[icon:sparkles]",
    concept: "Education & Skills",
    lesson: "B1 students focus on mastery. Use specific verbs to describe how you perfect your skills or master a new language.",
    sections: [
      { title: "Learning", content: "Verbs describing the educational process.", ex: "Opanować (to master), Doskonalić (to perfect), Kurs doszkalający (refresher course)" },
      { title: "Results", content: "Terms for academic and professional achievement.", ex: "Dyplom (degree), Stypendium (scholarship)" }
    ],
    challenge: {
        q: "Which verb specifically means 'to master' a language or a difficult skill?",
        options: ["Zapomnieć", "Opanować", "Zacząć", "Szukać"],
        correct: "Opanować"
    },
    tip: "'Opanować' comes from 'Pan' (Master/Lord) — literally 'to become the master' of a subject."
  },
  {
    id: 'Law_B1', label: 'Politics', icon: "[icon:scales]",
    concept: "Society & Law",
    lesson: "To engage with Polish news or legal requirements, you must understand your rights (prawa) and your duties (obowiązki).",
    sections: [
      { title: "Citizenship", content: "Legal rights and social roles.", ex: "Obowiązek (duty), Prawo (law/right), Obywatel (citizen)" },
      { title: "Social Issues", content: "Economic and social challenges.", ex: "Bezrobocie (unemployment), Ubóstwo (poverty)" }
    ],
    challenge: {
        q: "What is the term for 'Unemployment' in a social context?",
        options: ["Praca", "Bezrobocie", "Zatrudnienie", "Wynagrodzenie"],
        correct: "Bezrobocie"
    },
    tip: "The prefix 'bez-' means 'without'. 'Bezrobocie' is literally the state of being 'without work'."
  },
  {
    id: 'Character_B1', label: 'Identity', icon: "[icon:sparkles]",
    concept: "Description & Character",
    lesson: "Move beyond 'miły' (nice). Describe personality with nuance to tell stories or explain why you trust or dislike someone.",
    sections: [
      { title: "Virtues", content: "Positive traits and character strengths.", ex: "Cierpliwy (patient), Uczciwy (honest), Odważny (brave)" },
      { title: "Flaws", content: "Negative traits or difficult personalities.", ex: "Uparty (stubborn), Skąpy (stingy), Nieśmiały (shy)" }
    ],
    challenge: {
        q: "A person who is 'patient' and doesn't get angry easily is:",
        options: ["Uparty", "Cierpliwy", "Szybki", "Głośny"],
        correct: "Cierpliwy"
    },
    tip: "Adjectives like 'Uczciwy' (honest) are crucial in professional and legal contexts."
  }
];
VOCAB_VAULT.push(...[
  {
    "id": "vault-deep-work",
    "label": "Work",
    "icon": "[icon:book]",
    "concept": "Work in everyday Polish",
    "lesson": "Learn these expressions as complete phrases. Say them aloud and connect them to your own life.",
    "sections": [
      {
        "title": "apply for a position",
        "content": "Learn the complete expression: ubiegać się o stanowisko = apply for a position. Say it aloud, then use it in a sentence.",
        "ex": "ubiegać się o stanowisko"
      },
      {
        "title": "sign a contract",
        "content": "Learn the complete expression: podpisać umowę = sign a contract. Say it aloud, then use it in a sentence.",
        "ex": "podpisać umowę"
      },
      {
        "title": "receive pay",
        "content": "Learn the complete expression: otrzymać wynagrodzenie = receive pay. Say it aloud, then use it in a sentence.",
        "ex": "otrzymać wynagrodzenie"
      },
      {
        "title": "take leave",
        "content": "Learn the complete expression: wziąć urlop = take leave. Say it aloud, then use it in a sentence.",
        "ex": "wziąć urlop"
      },
      {
        "title": "work shifts",
        "content": "Learn the complete expression: pracować na zmiany = work shifts. Say it aloud, then use it in a sentence.",
        "ex": "pracować na zmiany"
      },
      {
        "title": "gain experience",
        "content": "Learn the complete expression: zdobyć doświadczenie = gain experience. Say it aloud, then use it in a sentence.",
        "ex": "zdobyć doświadczenie"
      },
      {
        "title": "have a job interview",
        "content": "Learn the complete expression: odbyć rozmowę kwalifikacyjną = have a job interview. Say it aloud, then use it in a sentence.",
        "ex": "odbyć rozmowę kwalifikacyjną"
      },
      {
        "title": "give notice",
        "content": "Learn the complete expression: złożyć wypowiedzenie = give notice. Say it aloud, then use it in a sentence.",
        "ex": "złożyć wypowiedzenie"
      }
    ],
    "challenge": {
      "q": "Which phrase means “apply for a position”?",
      "options": [
        "ubiegać się o stanowisko",
        "podpisać umowę",
        "wziąć urlop"
      ],
      "correct": "ubiegać się o stanowisko"
    },
    "tip": "Write three connected Polish sentences using expressions from this topic."
  },
  {
    "id": "vault-deep-housing",
    "label": "Housing",
    "icon": "[icon:book]",
    "concept": "Housing in everyday Polish",
    "lesson": "Learn these expressions as complete phrases. Say them aloud and connect them to your own life.",
    "sections": [
      {
        "title": "rent a flat",
        "content": "Learn the complete expression: wynająć mieszkanie = rent a flat. Say it aloud, then use it in a sentence.",
        "ex": "wynająć mieszkanie"
      },
      {
        "title": "pay a deposit",
        "content": "Learn the complete expression: wpłacić kaucję = pay a deposit. Say it aloud, then use it in a sentence.",
        "ex": "wpłacić kaucję"
      },
      {
        "title": "cover costs",
        "content": "Learn the complete expression: pokryć koszty = cover costs. Say it aloud, then use it in a sentence.",
        "ex": "pokryć koszty"
      },
      {
        "title": "report a breakdown",
        "content": "Learn the complete expression: zgłosić awarię = report a breakdown. Say it aloud, then use it in a sentence.",
        "ex": "zgłosić awarię"
      },
      {
        "title": "extend a contract",
        "content": "Learn the complete expression: przedłużyć umowę = extend a contract. Say it aloud, then use it in a sentence.",
        "ex": "przedłużyć umowę"
      },
      {
        "title": "pay a bill",
        "content": "Learn the complete expression: opłacić rachunek = pay a bill. Say it aloud, then use it in a sentence.",
        "ex": "opłacić rachunek"
      },
      {
        "title": "share a room",
        "content": "Learn the complete expression: dzielić pokój = share a room. Say it aloud, then use it in a sentence.",
        "ex": "dzielić pokój"
      },
      {
        "title": "move house",
        "content": "Learn the complete expression: przeprowadzić się = move house. Say it aloud, then use it in a sentence.",
        "ex": "przeprowadzić się"
      }
    ],
    "challenge": {
      "q": "Which phrase means “rent a flat”?",
      "options": [
        "wynająć mieszkanie",
        "wpłacić kaucję",
        "zgłosić awarię"
      ],
      "correct": "wynająć mieszkanie"
    },
    "tip": "Write three connected Polish sentences using expressions from this topic."
  },
  {
    "id": "vault-deep-health",
    "label": "Health",
    "icon": "[icon:book]",
    "concept": "Health in everyday Polish",
    "lesson": "Learn these expressions as complete phrases. Say them aloud and connect them to your own life.",
    "sections": [
      {
        "title": "make an appointment",
        "content": "Learn the complete expression: umówić się na wizytę = make an appointment. Say it aloud, then use it in a sentence.",
        "ex": "umówić się na wizytę"
      },
      {
        "title": "have a fever",
        "content": "Learn the complete expression: mieć gorączkę = have a fever. Say it aloud, then use it in a sentence.",
        "ex": "mieć gorączkę"
      },
      {
        "title": "feel pain",
        "content": "Learn the complete expression: odczuwać ból = feel pain. Say it aloud, then use it in a sentence.",
        "ex": "odczuwać ból"
      },
      {
        "title": "fill a prescription",
        "content": "Learn the complete expression: wykupić receptę = fill a prescription. Say it aloud, then use it in a sentence.",
        "ex": "wykupić receptę"
      },
      {
        "title": "measure blood pressure",
        "content": "Learn the complete expression: mierzyć ciśnienie = measure blood pressure. Say it aloud, then use it in a sentence.",
        "ex": "mierzyć ciśnienie"
      },
      {
        "title": "get some rest",
        "content": "Learn the complete expression: odpocząć = get some rest. Say it aloud, then use it in a sentence.",
        "ex": "odpocząć"
      },
      {
        "title": "recover",
        "content": "Learn the complete expression: wrócić do zdrowia = recover. Say it aloud, then use it in a sentence.",
        "ex": "wrócić do zdrowia"
      },
      {
        "title": "be allergic to pollen",
        "content": "Learn the complete expression: mieć uczulenie na pyłki = be allergic to pollen. Say it aloud, then use it in a sentence.",
        "ex": "mieć uczulenie na pyłki"
      }
    ],
    "challenge": {
      "q": "Which phrase means “make an appointment”?",
      "options": [
        "umówić się na wizytę",
        "mieć gorączkę",
        "wykupić receptę"
      ],
      "correct": "umówić się na wizytę"
    },
    "tip": "Write three connected Polish sentences using expressions from this topic."
  },
  {
    "id": "vault-deep-travel",
    "label": "Travel",
    "icon": "[icon:book]",
    "concept": "Travel in everyday Polish",
    "lesson": "Learn these expressions as complete phrases. Say them aloud and connect them to your own life.",
    "sections": [
      {
        "title": "buy a return ticket",
        "content": "Learn the complete expression: kupić bilet powrotny = buy a return ticket. Say it aloud, then use it in a sentence.",
        "ex": "kupić bilet powrotny"
      },
      {
        "title": "change vehicles",
        "content": "Learn the complete expression: przesiąść się = change vehicles. Say it aloud, then use it in a sentence.",
        "ex": "przesiąść się"
      },
      {
        "title": "cancel a reservation",
        "content": "Learn the complete expression: odwołać rezerwację = cancel a reservation. Say it aloud, then use it in a sentence.",
        "ex": "odwołać rezerwację"
      },
      {
        "title": "lose luggage",
        "content": "Learn the complete expression: zgubić bagaż = lose luggage. Say it aloud, then use it in a sentence.",
        "ex": "zgubić bagaż"
      },
      {
        "title": "reach the destination",
        "content": "Learn the complete expression: dotrzeć na miejsce = reach the destination. Say it aloud, then use it in a sentence.",
        "ex": "dotrzeć na miejsce"
      },
      {
        "title": "check the timetable",
        "content": "Learn the complete expression: sprawdzić rozkład jazdy = check the timetable. Say it aloud, then use it in a sentence.",
        "ex": "sprawdzić rozkład jazdy"
      },
      {
        "title": "book accommodation",
        "content": "Learn the complete expression: zarezerwować nocleg = book accommodation. Say it aloud, then use it in a sentence.",
        "ex": "zarezerwować nocleg"
      },
      {
        "title": "get off at the stop",
        "content": "Learn the complete expression: wysiąść na przystanku = get off at the stop. Say it aloud, then use it in a sentence.",
        "ex": "wysiąść na przystanku"
      }
    ],
    "challenge": {
      "q": "Which phrase means “buy a return ticket”?",
      "options": [
        "kupić bilet powrotny",
        "przesiąść się",
        "zgubić bagaż"
      ],
      "correct": "kupić bilet powrotny"
    },
    "tip": "Write three connected Polish sentences using expressions from this topic."
  },
  {
    "id": "vault-deep-education",
    "label": "Education",
    "icon": "[icon:book]",
    "concept": "Education in everyday Polish",
    "lesson": "Learn these expressions as complete phrases. Say them aloud and connect them to your own life.",
    "sections": [
      {
        "title": "pass an exam",
        "content": "Learn the complete expression: zdać egzamin = pass an exam. Say it aloud, then use it in a sentence.",
        "ex": "zdać egzamin"
      },
      {
        "title": "fail an exam",
        "content": "Learn the complete expression: oblać egzamin = fail an exam. Say it aloud, then use it in a sentence.",
        "ex": "oblać egzamin"
      },
      {
        "title": "do homework",
        "content": "Learn the complete expression: odrobić zadanie domowe = do homework. Say it aloud, then use it in a sentence.",
        "ex": "odrobić zadanie domowe"
      },
      {
        "title": "make progress",
        "content": "Learn the complete expression: robić postępy = make progress. Say it aloud, then use it in a sentence.",
        "ex": "robić postępy"
      },
      {
        "title": "make a mistake",
        "content": "Learn the complete expression: popełnić błąd = make a mistake. Say it aloud, then use it in a sentence.",
        "ex": "popełnić błąd"
      },
      {
        "title": "revise the material",
        "content": "Learn the complete expression: powtórzyć materiał = revise the material. Say it aloud, then use it in a sentence.",
        "ex": "powtórzyć materiał"
      },
      {
        "title": "enrol in a course",
        "content": "Learn the complete expression: zapisać się na kurs = enrol in a course. Say it aloud, then use it in a sentence.",
        "ex": "zapisać się na kurs"
      },
      {
        "title": "get an education",
        "content": "Learn the complete expression: zdobyć wykształcenie = get an education. Say it aloud, then use it in a sentence.",
        "ex": "zdobyć wykształcenie"
      }
    ],
    "challenge": {
      "q": "Which phrase means “pass an exam”?",
      "options": [
        "zdać egzamin",
        "oblać egzamin",
        "robić postępy"
      ],
      "correct": "zdać egzamin"
    },
    "tip": "Write three connected Polish sentences using expressions from this topic."
  },
  {
    "id": "vault-deep-services",
    "label": "Services",
    "icon": "[icon:book]",
    "concept": "Services in everyday Polish",
    "lesson": "Learn these expressions as complete phrases. Say them aloud and connect them to your own life.",
    "sections": [
      {
        "title": "make a complaint",
        "content": "Learn the complete expression: złożyć reklamację = make a complaint. Say it aloud, then use it in a sentence.",
        "ex": "złożyć reklamację"
      },
      {
        "title": "return goods",
        "content": "Learn the complete expression: zwrócić towar = return goods. Say it aloud, then use it in a sentence.",
        "ex": "zwrócić towar"
      },
      {
        "title": "keep the receipt",
        "content": "Learn the complete expression: zachować paragon = keep the receipt. Say it aloud, then use it in a sentence.",
        "ex": "zachować paragon"
      },
      {
        "title": "pay by card",
        "content": "Learn the complete expression: zapłacić kartą = pay by card. Say it aloud, then use it in a sentence.",
        "ex": "zapłacić kartą"
      },
      {
        "title": "collect a parcel",
        "content": "Learn the complete expression: odebrać przesyłkę = collect a parcel. Say it aloud, then use it in a sentence.",
        "ex": "odebrać przesyłkę"
      },
      {
        "title": "exchange a product",
        "content": "Learn the complete expression: wymienić produkt = exchange a product. Say it aloud, then use it in a sentence.",
        "ex": "wymienić produkt"
      },
      {
        "title": "take advantage of a special offer",
        "content": "Learn the complete expression: skorzystać z promocji = take advantage of a special offer. Say it aloud, then use it in a sentence.",
        "ex": "skorzystać z promocji"
      },
      {
        "title": "order delivery",
        "content": "Learn the complete expression: zamówić dostawę = order delivery. Say it aloud, then use it in a sentence.",
        "ex": "zamówić dostawę"
      }
    ],
    "challenge": {
      "q": "Which phrase means “make a complaint”?",
      "options": [
        "złożyć reklamację",
        "zwrócić towar",
        "zapłacić kartą"
      ],
      "correct": "złożyć reklamację"
    },
    "tip": "Write three connected Polish sentences using expressions from this topic."
  },
  {
    "id": "vault-deep-administration",
    "label": "Administration",
    "icon": "[icon:book]",
    "concept": "Administration in everyday Polish",
    "lesson": "Learn these expressions as complete phrases. Say them aloud and connect them to your own life.",
    "sections": [
      {
        "title": "submit an application",
        "content": "Learn the complete expression: złożyć wniosek = submit an application. Say it aloud, then use it in a sentence.",
        "ex": "złożyć wniosek"
      },
      {
        "title": "show proof of identity",
        "content": "Learn the complete expression: okazać dowód tożsamości = show proof of identity. Say it aloud, then use it in a sentence.",
        "ex": "okazać dowód tożsamości"
      },
      {
        "title": "obtain a permit",
        "content": "Learn the complete expression: uzyskać zezwolenie = obtain a permit. Say it aloud, then use it in a sentence.",
        "ex": "uzyskać zezwolenie"
      },
      {
        "title": "complete missing documents",
        "content": "Learn the complete expression: uzupełnić dokumenty = complete missing documents. Say it aloud, then use it in a sentence.",
        "ex": "uzupełnić dokumenty"
      },
      {
        "title": "download a form",
        "content": "Learn the complete expression: pobrać formularz = download a form. Say it aloud, then use it in a sentence.",
        "ex": "pobrać formularz"
      },
      {
        "title": "change an address",
        "content": "Learn the complete expression: zmienić adres = change an address. Say it aloud, then use it in a sentence.",
        "ex": "zmienić adres"
      },
      {
        "title": "collect a decision",
        "content": "Learn the complete expression: odebrać decyzję = collect a decision. Say it aloud, then use it in a sentence.",
        "ex": "odebrać decyzję"
      },
      {
        "title": "meet a deadline",
        "content": "Learn the complete expression: dotrzymać terminu = meet a deadline. Say it aloud, then use it in a sentence.",
        "ex": "dotrzymać terminu"
      }
    ],
    "challenge": {
      "q": "Which phrase means “submit an application”?",
      "options": [
        "złożyć wniosek",
        "okazać dowód tożsamości",
        "uzupełnić dokumenty"
      ],
      "correct": "złożyć wniosek"
    },
    "tip": "Write three connected Polish sentences using expressions from this topic."
  },
  {
    "id": "vault-deep-relationships",
    "label": "Relationships",
    "icon": "[icon:book]",
    "concept": "Relationships in everyday Polish",
    "lesson": "Learn these expressions as complete phrases. Say them aloud and connect them to your own life.",
    "sections": [
      {
        "title": "keep in touch",
        "content": "Learn the complete expression: utrzymywać kontakt = keep in touch. Say it aloud, then use it in a sentence.",
        "ex": "utrzymywać kontakt"
      },
      {
        "title": "trust a friend",
        "content": "Learn the complete expression: ufać przyjacielowi = trust a friend. Say it aloud, then use it in a sentence.",
        "ex": "ufać przyjacielowi"
      },
      {
        "title": "make up after a quarrel",
        "content": "Learn the complete expression: pogodzić się = make up after a quarrel. Say it aloud, then use it in a sentence.",
        "ex": "pogodzić się"
      },
      {
        "title": "make an acquaintance",
        "content": "Learn the complete expression: zawrzeć znajomość = make an acquaintance. Say it aloud, then use it in a sentence.",
        "ex": "zawrzeć znajomość"
      },
      {
        "title": "spend time together",
        "content": "Learn the complete expression: spędzać czas razem = spend time together. Say it aloud, then use it in a sentence.",
        "ex": "spędzać czas razem"
      },
      {
        "title": "miss one's family",
        "content": "Learn the complete expression: tęsknić za rodziną = miss one's family. Say it aloud, then use it in a sentence.",
        "ex": "tęsknić za rodziną"
      },
      {
        "title": "give support",
        "content": "Learn the complete expression: udzielić wsparcia = give support. Say it aloud, then use it in a sentence.",
        "ex": "udzielić wsparcia"
      },
      {
        "title": "resolve a conflict",
        "content": "Learn the complete expression: rozwiązać konflikt = resolve a conflict. Say it aloud, then use it in a sentence.",
        "ex": "rozwiązać konflikt"
      }
    ],
    "challenge": {
      "q": "Which phrase means “keep in touch”?",
      "options": [
        "utrzymywać kontakt",
        "ufać przyjacielowi",
        "zawrzeć znajomość"
      ],
      "correct": "utrzymywać kontakt"
    },
    "tip": "Write three connected Polish sentences using expressions from this topic."
  },
  {
    "id": "vault-deep-environment",
    "label": "Environment",
    "icon": "[icon:book]",
    "concept": "Environment in everyday Polish",
    "lesson": "Learn these expressions as complete phrases. Say them aloud and connect them to your own life.",
    "sections": [
      {
        "title": "sort waste",
        "content": "Learn the complete expression: segregować odpady = sort waste. Say it aloud, then use it in a sentence.",
        "ex": "segregować odpady"
      },
      {
        "title": "save water",
        "content": "Learn the complete expression: oszczędzać wodę = save water. Say it aloud, then use it in a sentence.",
        "ex": "oszczędzać wodę"
      },
      {
        "title": "protect the environment",
        "content": "Learn the complete expression: chronić środowisko = protect the environment. Say it aloud, then use it in a sentence.",
        "ex": "chronić środowisko"
      },
      {
        "title": "reduce energy consumption",
        "content": "Learn the complete expression: ograniczyć zużycie energii = reduce energy consumption. Say it aloud, then use it in a sentence.",
        "ex": "ograniczyć zużycie energii"
      },
      {
        "title": "use public transport",
        "content": "Learn the complete expression: korzystać z komunikacji miejskiej = use public transport. Say it aloud, then use it in a sentence.",
        "ex": "korzystać z komunikacji miejskiej"
      },
      {
        "title": "plant trees",
        "content": "Learn the complete expression: sadzić drzewa = plant trees. Say it aloud, then use it in a sentence.",
        "ex": "sadzić drzewa"
      },
      {
        "title": "care for nature",
        "content": "Learn the complete expression: dbać o przyrodę = care for nature. Say it aloud, then use it in a sentence.",
        "ex": "dbać o przyrodę"
      },
      {
        "title": "pollute the air",
        "content": "Learn the complete expression: zanieczyszczać powietrze = pollute the air. Say it aloud, then use it in a sentence.",
        "ex": "zanieczyszczać powietrze"
      }
    ],
    "challenge": {
      "q": "Which phrase means “sort waste”?",
      "options": [
        "segregować odpady",
        "oszczędzać wodę",
        "ograniczyć zużycie energii"
      ],
      "correct": "segregować odpady"
    },
    "tip": "Write three connected Polish sentences using expressions from this topic."
  },
  {
    "id": "vault-deep-opinions",
    "label": "Opinions",
    "icon": "[icon:book]",
    "concept": "Opinions in everyday Polish",
    "lesson": "Learn these expressions as complete phrases. Say them aloud and connect them to your own life.",
    "sections": [
      {
        "title": "express an opinion",
        "content": "Learn the complete expression: wyrazić opinię = express an opinion. Say it aloud, then use it in a sentence.",
        "ex": "wyrazić opinię"
      },
      {
        "title": "justify a choice",
        "content": "Learn the complete expression: uzasadnić wybór = justify a choice. Say it aloud, then use it in a sentence.",
        "ex": "uzasadnić wybór"
      },
      {
        "title": "give an example",
        "content": "Learn the complete expression: podać przykład = give an example. Say it aloud, then use it in a sentence.",
        "ex": "podać przykład"
      },
      {
        "title": "agree with someone",
        "content": "Learn the complete expression: zgodzić się z kimś = agree with someone. Say it aloud, then use it in a sentence.",
        "ex": "zgodzić się z kimś"
      },
      {
        "title": "have doubts",
        "content": "Learn the complete expression: mieć wątpliwości = have doubts. Say it aloud, then use it in a sentence.",
        "ex": "mieć wątpliwości"
      },
      {
        "title": "take into account",
        "content": "Learn the complete expression: wziąć pod uwagę = take into account. Say it aloud, then use it in a sentence.",
        "ex": "wziąć pod uwagę"
      },
      {
        "title": "reach a conclusion",
        "content": "Learn the complete expression: dojść do wniosku = reach a conclusion. Say it aloud, then use it in a sentence.",
        "ex": "dojść do wniosku"
      },
      {
        "title": "change one's mind",
        "content": "Learn the complete expression: zmienić zdanie = change one's mind. Say it aloud, then use it in a sentence.",
        "ex": "zmienić zdanie"
      }
    ],
    "challenge": {
      "q": "Which phrase means “express an opinion”?",
      "options": [
        "wyrazić opinię",
        "uzasadnić wybór",
        "zgodzić się z kimś"
      ],
      "correct": "wyrazić opinię"
    },
    "tip": "Write three connected Polish sentences using expressions from this topic."
  },
  {
    "id": "vault-deep-technology",
    "label": "Technology",
    "icon": "[icon:book]",
    "concept": "Technology in everyday Polish",
    "lesson": "Learn these expressions as complete phrases. Say them aloud and connect them to your own life.",
    "sections": [
      {
        "title": "download an app",
        "content": "Learn the complete expression: pobrać aplikację = download an app. Say it aloud, then use it in a sentence.",
        "ex": "pobrać aplikację"
      },
      {
        "title": "create an account",
        "content": "Learn the complete expression: założyć konto = create an account. Say it aloud, then use it in a sentence.",
        "ex": "założyć konto"
      },
      {
        "title": "change a password",
        "content": "Learn the complete expression: zmienić hasło = change a password. Say it aloud, then use it in a sentence.",
        "ex": "zmienić hasło"
      },
      {
        "title": "send an attachment",
        "content": "Learn the complete expression: wysłać załącznik = send an attachment. Say it aloud, then use it in a sentence.",
        "ex": "wysłać załącznik"
      },
      {
        "title": "connect to the internet",
        "content": "Learn the complete expression: połączyć się z internetem = connect to the internet. Say it aloud, then use it in a sentence.",
        "ex": "połączyć się z internetem"
      },
      {
        "title": "delete a file",
        "content": "Learn the complete expression: usunąć plik = delete a file. Say it aloud, then use it in a sentence.",
        "ex": "usunąć plik"
      },
      {
        "title": "save a document",
        "content": "Learn the complete expression: zapisać dokument = save a document. Say it aloud, then use it in a sentence.",
        "ex": "zapisać dokument"
      },
      {
        "title": "report a technical problem",
        "content": "Learn the complete expression: zgłosić problem techniczny = report a technical problem. Say it aloud, then use it in a sentence.",
        "ex": "zgłosić problem techniczny"
      }
    ],
    "challenge": {
      "q": "Which phrase means “download an app”?",
      "options": [
        "pobrać aplikację",
        "założyć konto",
        "wysłać załącznik"
      ],
      "correct": "pobrać aplikację"
    },
    "tip": "Write three connected Polish sentences using expressions from this topic."
  },
  {
    "id": "vault-deep-culture",
    "label": "Culture",
    "icon": "[icon:book]",
    "concept": "Culture in everyday Polish",
    "lesson": "Learn these expressions as complete phrases. Say them aloud and connect them to your own life.",
    "sections": [
      {
        "title": "see an exhibition",
        "content": "Learn the complete expression: obejrzeć wystawę = see an exhibition. Say it aloud, then use it in a sentence.",
        "ex": "obejrzeć wystawę"
      },
      {
        "title": "buy an admission ticket",
        "content": "Learn the complete expression: kupić wejściówkę = buy an admission ticket. Say it aloud, then use it in a sentence.",
        "ex": "kupić wejściówkę"
      },
      {
        "title": "participate in an event",
        "content": "Learn the complete expression: wziąć udział w wydarzeniu = participate in an event. Say it aloud, then use it in a sentence.",
        "ex": "wziąć udział w wydarzeniu"
      },
      {
        "title": "recommend a book",
        "content": "Learn the complete expression: polecić książkę = recommend a book. Say it aloud, then use it in a sentence.",
        "ex": "polecić książkę"
      },
      {
        "title": "act in a performance",
        "content": "Learn the complete expression: zagrać w przedstawieniu = act in a performance. Say it aloud, then use it in a sentence.",
        "ex": "zagrać w przedstawieniu"
      },
      {
        "title": "listen to a concert",
        "content": "Learn the complete expression: posłuchać koncertu = listen to a concert. Say it aloud, then use it in a sentence.",
        "ex": "posłuchać koncertu"
      },
      {
        "title": "visit a museum",
        "content": "Learn the complete expression: zwiedzić muzeum = visit a museum. Say it aloud, then use it in a sentence.",
        "ex": "zwiedzić muzeum"
      },
      {
        "title": "spend free time",
        "content": "Learn the complete expression: spędzić wolny czas = spend free time. Say it aloud, then use it in a sentence.",
        "ex": "spędzić wolny czas"
      }
    ],
    "challenge": {
      "q": "Which phrase means “see an exhibition”?",
      "options": [
        "obejrzeć wystawę",
        "kupić wejściówkę",
        "polecić książkę"
      ],
      "correct": "obejrzeć wystawę"
    },
    "tip": "Write three connected Polish sentences using expressions from this topic."
  }
]);

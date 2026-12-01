// Original instructional content; practice aligned to CEFR B1 communicative functions.
export const B1_BLOCKS = [
 {id:'work',title:'Praca i obowiązki',goal:'Explain a work problem and request a schedule change.',writing:'Write a polite email asking your supervisor to swap a shift. Give a reason and suggest an alternative.',cards:[
  {id:'work-shift',phrase:'zmienić grafik',meaning:'change the work schedule',cue:'How do you say “change the schedule”?',answer:'zmienić grafik',why:'Zmienić is perfective: one completed change; zmieniać describes repeated or ongoing changes.',kind:'aspect',pair:'zmieniać → zmienić',options:['zmienić grafik','zgubić grafik','zmienić mieszkanie']},
  {id:'work-apply',phrase:'ubiegać się o pracę',meaning:'apply for a job',cue:'Complete: Chcę ___ o pracę.',answer:'ubiegać się',why:'Ubiegam się o + accusative: o pracę, o stanowisko.',kind:'collocation',pair:'ubiegać się o + biernik',options:['ubiegać się','zajmować się','spotykać się']},
  {id:'work-explain',phrase:'wyjaśnić sytuację',meaning:'explain the situation',cue:'Which phrase means “explain the situation”?',answer:'wyjaśnić sytuację',why:'Wyjaśniać (process) → wyjaśnić (completed explanation); sytuację is accusative.',kind:'aspect',pair:'wyjaśniać → wyjaśnić',options:['wyjaśnić sytuację','wyjąć dokument','wypełnić formularz']}]},
 {id:'housing',title:'Mieszkanie i naprawy',goal:'Report a defect, describe consequences and request repairs.',writing:'Email your landlord about a broken heater. Describe the problem, its impact and the action you request.',cards:[
  {id:'house-fault',phrase:'zgłosić usterkę',meaning:'report a fault',cue:'Which phrase means “report a fault”?',answer:'zgłosić usterkę',why:'Zgłaszać → zgłosić distinguishes reporting in progress/repeatedly from one completed report.',kind:'aspect',pair:'zgłaszać → zgłosić',options:['zgłosić usterkę','zgubić klucze','zgasić światło']},
  {id:'house-instrumental',phrase:'jestem lokatorem',meaning:'I am a tenant',cue:'Complete: Jestem ___ (lokator).',answer:'lokatorem',why:'After być (jestem) naming a role or identity, use instrumental (narzędnik): lokatorem.',kind:'case',pair:'kim? czym? → narzędnik',options:['lokatorem','lokatorze','lokatora']},
  {id:'house-locative',phrase:'mieszkam w mieszkaniu',meaning:'I live in an apartment',cue:'Complete: Mieszkam w ___ (mieszkanie).',answer:'mieszkaniu',why:'Static location after w takes locative (miejscownik): w mieszkaniu, w biurze.',kind:'case',pair:'gdzie? w + miejscownik',options:['mieszkaniu','mieszkaniem','mieszkanie']}]},
 {id:'travel',title:'Podróże i opowiadanie',goal:'Narrate a past experience and recommend a destination.',writing:'Write an informal message about a trip, what happened and why you recommend the place.',cards:[
  {id:'travel-miss',phrase:'spóźnić się na pociąg',meaning:'miss / be late for a train',cue:'Complete: Spóźniłem się ___ pociąg.',answer:'na',why:'Spóźnić się na + accusative names the event or transport you were late for.',kind:'collocation',pair:'spóźnić się na + biernik',options:['na','w','o']},
  {id:'travel-visit',phrase:'zwiedzać → zwiedzić',meaning:'sightsee → visit (completed)',cue:'For one completed visit: Wczoraj ___ muzeum.',answer:'zwiedziłem',why:'Zwiedzałem emphasizes the activity; zwiedziłem emphasizes completion (masculine speaker).',kind:'aspect',pair:'zwiedzać → zwiedzić',options:['zwiedziłem','zwiedzam','zwiedzać']},
  {id:'travel-prefix',phrase:'przyjechać',meaning:'arrive by transport',cue:'Which word means “arrive by transport”?',answer:'przyjechać',why:'The prefix przy- often signals movement toward a destination; wyjechać means depart.',kind:'morphology',pair:'przy- (toward) / wy- (away)',options:['przyjechać','wyjechać','przejechać']}]},
 {id:'requests',title:'Prośby i urzędy',goal:'Use suitable formal and informal registers in everyday administration.',writing:'Write a formal email to an office asking what documents are needed for an appointment.',cards:[
  {id:'req-formal',phrase:'Zwracam się z prośbą o informację.',meaning:'I am writing to request information.',cue:'Which opening is appropriate in a formal email?',answer:'Zwracam się z prośbą o informację.',why:'Zwracam się z prośbą is a conventional polite formal opening; o takes accusative.',kind:'register',pair:'formal: Zwracam się z prośbą…',options:['Zwracam się z prośbą o informację.','Hej, daj mi info!','No to co z tym?']},
  {id:'req-informal',phrase:'Czy możesz mi pomóc?',meaning:'Can you help me?',cue:'Which request fits a message to a friend?',answer:'Czy możesz mi pomóc?',why:'Możesz is informal singular; Czy mógłby Pan / mogłaby Pani… is more formal.',kind:'register',pair:'ty: możesz / Pan: mógłby Pan',options:['Czy możesz mi pomóc?','Szanowni Państwo,','Uprzejmie proszę o rozpatrzenie.']},
  {id:'req-form',phrase:'wypełnić formularz',meaning:'fill out a form',cue:'Which phrase means “fill out a form”?',answer:'wypełnić formularz',why:'Wypełniać → wypełnić is an aspect pair. The object formularz is accusative.',kind:'aspect',pair:'wypełniać → wypełnić',options:['wypełnić formularz','wymienić formularz','wyjaśnić formularz']}]},
 {id:'opinions',title:'Emocje i opinie',goal:'Express feelings, compare options and justify an opinion.',writing:'Write a short opinion about remote work. Give two reasons and acknowledge a drawback.',cards:[
  {id:'opinion-view',phrase:'Moim zdaniem…',meaning:'In my opinion…',cue:'Which phrase introduces a personal opinion?',answer:'Moim zdaniem…',why:'Moim zdaniem is a fixed instrumental expression useful for structured B1 arguments.',kind:'collocation',pair:'moim zdaniem + statement',options:['Moim zdaniem…','Moim mieszkaniem…','Moim zadaniem…']},
  {id:'opinion-concession',phrase:'Z jednej strony…, z drugiej strony…',meaning:'On the one hand…, on the other hand…',cue:'Choose a phrase that contrasts two perspectives.',answer:'Z jednej strony…, z drugiej strony…',why:'This connector helps organize a balanced opinion; add ponieważ or dlatego że to justify.',kind:'discourse',pair:'contrast + reason',options:['Z jednej strony…, z drugiej strony…','Od czasu do czasu…','Jak najszybciej…']},
  {id:'opinion-concern',phrase:'martwię się o przyszłość',meaning:'I worry about the future',cue:'Complete: Martwię się ___ przyszłość.',answer:'o',why:'Martwić się o + accusative; not every verb uses the same preposition as English.',kind:'collocation',pair:'martwić się o + biernik',options:['o','na','z']}]}
];
B1_BLOCKS.push(...[
  {
    "id": "deep-work",
    "title": "Work",
    "goal": "Use these everyday expressions in a short conversation.",
    "writing": "Write three connected Polish sentences using expressions from this topic.",
    "cards": [
      {
        "id": "deep-work-0",
        "phrase": "ubiegać się o stanowisko",
        "meaning": "apply for a position",
        "cue": "Which phrase means “apply for a position”?",
        "answer": "ubiegać się o stanowisko",
        "why": "Learn the complete expression: ubiegać się o stanowisko = apply for a position. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "ubiegać się o stanowisko",
        "options": [
          "ubiegać się o stanowisko",
          "podpisać umowę",
          "wziąć urlop"
        ]
      },
      {
        "id": "deep-work-1",
        "phrase": "podpisać umowę",
        "meaning": "sign a contract",
        "cue": "Which phrase means “sign a contract”?",
        "answer": "podpisać umowę",
        "why": "Learn the complete expression: podpisać umowę = sign a contract. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "podpisać umowę",
        "options": [
          "otrzymać wynagrodzenie",
          "pracować na zmiany",
          "podpisać umowę"
        ]
      },
      {
        "id": "deep-work-2",
        "phrase": "otrzymać wynagrodzenie",
        "meaning": "receive pay",
        "cue": "Which phrase means “receive pay”?",
        "answer": "otrzymać wynagrodzenie",
        "why": "Learn the complete expression: otrzymać wynagrodzenie = receive pay. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "otrzymać wynagrodzenie",
        "options": [
          "zdobyć doświadczenie",
          "otrzymać wynagrodzenie",
          "wziąć urlop"
        ]
      },
      {
        "id": "deep-work-3",
        "phrase": "wziąć urlop",
        "meaning": "take leave",
        "cue": "Which phrase means “take leave”?",
        "answer": "wziąć urlop",
        "why": "Learn the complete expression: wziąć urlop = take leave. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "wziąć urlop",
        "options": [
          "wziąć urlop",
          "pracować na zmiany",
          "odbyć rozmowę kwalifikacyjną"
        ]
      },
      {
        "id": "deep-work-4",
        "phrase": "pracować na zmiany",
        "meaning": "work shifts",
        "cue": "Which phrase means “work shifts”?",
        "answer": "pracować na zmiany",
        "why": "Learn the complete expression: pracować na zmiany = work shifts. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "pracować na zmiany",
        "options": [
          "zdobyć doświadczenie",
          "złożyć wypowiedzenie",
          "pracować na zmiany"
        ]
      },
      {
        "id": "deep-work-5",
        "phrase": "zdobyć doświadczenie",
        "meaning": "gain experience",
        "cue": "Which phrase means “gain experience”?",
        "answer": "zdobyć doświadczenie",
        "why": "Learn the complete expression: zdobyć doświadczenie = gain experience. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zdobyć doświadczenie",
        "options": [
          "ubiegać się o stanowisko",
          "zdobyć doświadczenie",
          "odbyć rozmowę kwalifikacyjną"
        ]
      },
      {
        "id": "deep-work-6",
        "phrase": "odbyć rozmowę kwalifikacyjną",
        "meaning": "have a job interview",
        "cue": "Which phrase means “have a job interview”?",
        "answer": "odbyć rozmowę kwalifikacyjną",
        "why": "Learn the complete expression: odbyć rozmowę kwalifikacyjną = have a job interview. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "odbyć rozmowę kwalifikacyjną",
        "options": [
          "odbyć rozmowę kwalifikacyjną",
          "złożyć wypowiedzenie",
          "podpisać umowę"
        ]
      },
      {
        "id": "deep-work-7",
        "phrase": "złożyć wypowiedzenie",
        "meaning": "give notice",
        "cue": "Which phrase means “give notice”?",
        "answer": "złożyć wypowiedzenie",
        "why": "Learn the complete expression: złożyć wypowiedzenie = give notice. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "złożyć wypowiedzenie",
        "options": [
          "ubiegać się o stanowisko",
          "otrzymać wynagrodzenie",
          "złożyć wypowiedzenie"
        ]
      }
    ]
  },
  {
    "id": "deep-housing",
    "title": "Housing",
    "goal": "Use these everyday expressions in a short conversation.",
    "writing": "Write three connected Polish sentences using expressions from this topic.",
    "cards": [
      {
        "id": "deep-housing-0",
        "phrase": "wynająć mieszkanie",
        "meaning": "rent a flat",
        "cue": "Which phrase means “rent a flat”?",
        "answer": "wynająć mieszkanie",
        "why": "Learn the complete expression: wynająć mieszkanie = rent a flat. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "wynająć mieszkanie",
        "options": [
          "wynająć mieszkanie",
          "wpłacić kaucję",
          "zgłosić awarię"
        ]
      },
      {
        "id": "deep-housing-1",
        "phrase": "wpłacić kaucję",
        "meaning": "pay a deposit",
        "cue": "Which phrase means “pay a deposit”?",
        "answer": "wpłacić kaucję",
        "why": "Learn the complete expression: wpłacić kaucję = pay a deposit. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "wpłacić kaucję",
        "options": [
          "pokryć koszty",
          "przedłużyć umowę",
          "wpłacić kaucję"
        ]
      },
      {
        "id": "deep-housing-2",
        "phrase": "pokryć koszty",
        "meaning": "cover costs",
        "cue": "Which phrase means “cover costs”?",
        "answer": "pokryć koszty",
        "why": "Learn the complete expression: pokryć koszty = cover costs. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "pokryć koszty",
        "options": [
          "opłacić rachunek",
          "pokryć koszty",
          "zgłosić awarię"
        ]
      },
      {
        "id": "deep-housing-3",
        "phrase": "zgłosić awarię",
        "meaning": "report a breakdown",
        "cue": "Which phrase means “report a breakdown”?",
        "answer": "zgłosić awarię",
        "why": "Learn the complete expression: zgłosić awarię = report a breakdown. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zgłosić awarię",
        "options": [
          "zgłosić awarię",
          "przedłużyć umowę",
          "dzielić pokój"
        ]
      },
      {
        "id": "deep-housing-4",
        "phrase": "przedłużyć umowę",
        "meaning": "extend a contract",
        "cue": "Which phrase means “extend a contract”?",
        "answer": "przedłużyć umowę",
        "why": "Learn the complete expression: przedłużyć umowę = extend a contract. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "przedłużyć umowę",
        "options": [
          "opłacić rachunek",
          "przeprowadzić się",
          "przedłużyć umowę"
        ]
      },
      {
        "id": "deep-housing-5",
        "phrase": "opłacić rachunek",
        "meaning": "pay a bill",
        "cue": "Which phrase means “pay a bill”?",
        "answer": "opłacić rachunek",
        "why": "Learn the complete expression: opłacić rachunek = pay a bill. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "opłacić rachunek",
        "options": [
          "wynająć mieszkanie",
          "opłacić rachunek",
          "dzielić pokój"
        ]
      },
      {
        "id": "deep-housing-6",
        "phrase": "dzielić pokój",
        "meaning": "share a room",
        "cue": "Which phrase means “share a room”?",
        "answer": "dzielić pokój",
        "why": "Learn the complete expression: dzielić pokój = share a room. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "dzielić pokój",
        "options": [
          "dzielić pokój",
          "przeprowadzić się",
          "wpłacić kaucję"
        ]
      },
      {
        "id": "deep-housing-7",
        "phrase": "przeprowadzić się",
        "meaning": "move house",
        "cue": "Which phrase means “move house”?",
        "answer": "przeprowadzić się",
        "why": "Learn the complete expression: przeprowadzić się = move house. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "przeprowadzić się",
        "options": [
          "wynająć mieszkanie",
          "pokryć koszty",
          "przeprowadzić się"
        ]
      }
    ]
  },
  {
    "id": "deep-health",
    "title": "Health",
    "goal": "Use these everyday expressions in a short conversation.",
    "writing": "Write three connected Polish sentences using expressions from this topic.",
    "cards": [
      {
        "id": "deep-health-0",
        "phrase": "umówić się na wizytę",
        "meaning": "make an appointment",
        "cue": "Which phrase means “make an appointment”?",
        "answer": "umówić się na wizytę",
        "why": "Learn the complete expression: umówić się na wizytę = make an appointment. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "umówić się na wizytę",
        "options": [
          "umówić się na wizytę",
          "mieć gorączkę",
          "wykupić receptę"
        ]
      },
      {
        "id": "deep-health-1",
        "phrase": "mieć gorączkę",
        "meaning": "have a fever",
        "cue": "Which phrase means “have a fever”?",
        "answer": "mieć gorączkę",
        "why": "Learn the complete expression: mieć gorączkę = have a fever. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "mieć gorączkę",
        "options": [
          "odczuwać ból",
          "mierzyć ciśnienie",
          "mieć gorączkę"
        ]
      },
      {
        "id": "deep-health-2",
        "phrase": "odczuwać ból",
        "meaning": "feel pain",
        "cue": "Which phrase means “feel pain”?",
        "answer": "odczuwać ból",
        "why": "Learn the complete expression: odczuwać ból = feel pain. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "odczuwać ból",
        "options": [
          "odpocząć",
          "odczuwać ból",
          "wykupić receptę"
        ]
      },
      {
        "id": "deep-health-3",
        "phrase": "wykupić receptę",
        "meaning": "fill a prescription",
        "cue": "Which phrase means “fill a prescription”?",
        "answer": "wykupić receptę",
        "why": "Learn the complete expression: wykupić receptę = fill a prescription. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "wykupić receptę",
        "options": [
          "wykupić receptę",
          "mierzyć ciśnienie",
          "wrócić do zdrowia"
        ]
      },
      {
        "id": "deep-health-4",
        "phrase": "mierzyć ciśnienie",
        "meaning": "measure blood pressure",
        "cue": "Which phrase means “measure blood pressure”?",
        "answer": "mierzyć ciśnienie",
        "why": "Learn the complete expression: mierzyć ciśnienie = measure blood pressure. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "mierzyć ciśnienie",
        "options": [
          "odpocząć",
          "mieć uczulenie na pyłki",
          "mierzyć ciśnienie"
        ]
      },
      {
        "id": "deep-health-5",
        "phrase": "odpocząć",
        "meaning": "get some rest",
        "cue": "Which phrase means “get some rest”?",
        "answer": "odpocząć",
        "why": "Learn the complete expression: odpocząć = get some rest. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "odpocząć",
        "options": [
          "umówić się na wizytę",
          "odpocząć",
          "wrócić do zdrowia"
        ]
      },
      {
        "id": "deep-health-6",
        "phrase": "wrócić do zdrowia",
        "meaning": "recover",
        "cue": "Which phrase means “recover”?",
        "answer": "wrócić do zdrowia",
        "why": "Learn the complete expression: wrócić do zdrowia = recover. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "wrócić do zdrowia",
        "options": [
          "wrócić do zdrowia",
          "mieć uczulenie na pyłki",
          "mieć gorączkę"
        ]
      },
      {
        "id": "deep-health-7",
        "phrase": "mieć uczulenie na pyłki",
        "meaning": "be allergic to pollen",
        "cue": "Which phrase means “be allergic to pollen”?",
        "answer": "mieć uczulenie na pyłki",
        "why": "Learn the complete expression: mieć uczulenie na pyłki = be allergic to pollen. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "mieć uczulenie na pyłki",
        "options": [
          "umówić się na wizytę",
          "odczuwać ból",
          "mieć uczulenie na pyłki"
        ]
      }
    ]
  },
  {
    "id": "deep-travel",
    "title": "Travel",
    "goal": "Use these everyday expressions in a short conversation.",
    "writing": "Write three connected Polish sentences using expressions from this topic.",
    "cards": [
      {
        "id": "deep-travel-0",
        "phrase": "kupić bilet powrotny",
        "meaning": "buy a return ticket",
        "cue": "Which phrase means “buy a return ticket”?",
        "answer": "kupić bilet powrotny",
        "why": "Learn the complete expression: kupić bilet powrotny = buy a return ticket. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "kupić bilet powrotny",
        "options": [
          "kupić bilet powrotny",
          "przesiąść się",
          "zgubić bagaż"
        ]
      },
      {
        "id": "deep-travel-1",
        "phrase": "przesiąść się",
        "meaning": "change vehicles",
        "cue": "Which phrase means “change vehicles”?",
        "answer": "przesiąść się",
        "why": "Learn the complete expression: przesiąść się = change vehicles. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "przesiąść się",
        "options": [
          "odwołać rezerwację",
          "dotrzeć na miejsce",
          "przesiąść się"
        ]
      },
      {
        "id": "deep-travel-2",
        "phrase": "odwołać rezerwację",
        "meaning": "cancel a reservation",
        "cue": "Which phrase means “cancel a reservation”?",
        "answer": "odwołać rezerwację",
        "why": "Learn the complete expression: odwołać rezerwację = cancel a reservation. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "odwołać rezerwację",
        "options": [
          "sprawdzić rozkład jazdy",
          "odwołać rezerwację",
          "zgubić bagaż"
        ]
      },
      {
        "id": "deep-travel-3",
        "phrase": "zgubić bagaż",
        "meaning": "lose luggage",
        "cue": "Which phrase means “lose luggage”?",
        "answer": "zgubić bagaż",
        "why": "Learn the complete expression: zgubić bagaż = lose luggage. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zgubić bagaż",
        "options": [
          "zgubić bagaż",
          "dotrzeć na miejsce",
          "zarezerwować nocleg"
        ]
      },
      {
        "id": "deep-travel-4",
        "phrase": "dotrzeć na miejsce",
        "meaning": "reach the destination",
        "cue": "Which phrase means “reach the destination”?",
        "answer": "dotrzeć na miejsce",
        "why": "Learn the complete expression: dotrzeć na miejsce = reach the destination. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "dotrzeć na miejsce",
        "options": [
          "sprawdzić rozkład jazdy",
          "wysiąść na przystanku",
          "dotrzeć na miejsce"
        ]
      },
      {
        "id": "deep-travel-5",
        "phrase": "sprawdzić rozkład jazdy",
        "meaning": "check the timetable",
        "cue": "Which phrase means “check the timetable”?",
        "answer": "sprawdzić rozkład jazdy",
        "why": "Learn the complete expression: sprawdzić rozkład jazdy = check the timetable. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "sprawdzić rozkład jazdy",
        "options": [
          "kupić bilet powrotny",
          "sprawdzić rozkład jazdy",
          "zarezerwować nocleg"
        ]
      },
      {
        "id": "deep-travel-6",
        "phrase": "zarezerwować nocleg",
        "meaning": "book accommodation",
        "cue": "Which phrase means “book accommodation”?",
        "answer": "zarezerwować nocleg",
        "why": "Learn the complete expression: zarezerwować nocleg = book accommodation. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zarezerwować nocleg",
        "options": [
          "zarezerwować nocleg",
          "wysiąść na przystanku",
          "przesiąść się"
        ]
      },
      {
        "id": "deep-travel-7",
        "phrase": "wysiąść na przystanku",
        "meaning": "get off at the stop",
        "cue": "Which phrase means “get off at the stop”?",
        "answer": "wysiąść na przystanku",
        "why": "Learn the complete expression: wysiąść na przystanku = get off at the stop. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "wysiąść na przystanku",
        "options": [
          "kupić bilet powrotny",
          "odwołać rezerwację",
          "wysiąść na przystanku"
        ]
      }
    ]
  },
  {
    "id": "deep-education",
    "title": "Education",
    "goal": "Use these everyday expressions in a short conversation.",
    "writing": "Write three connected Polish sentences using expressions from this topic.",
    "cards": [
      {
        "id": "deep-education-0",
        "phrase": "zdać egzamin",
        "meaning": "pass an exam",
        "cue": "Which phrase means “pass an exam”?",
        "answer": "zdać egzamin",
        "why": "Learn the complete expression: zdać egzamin = pass an exam. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zdać egzamin",
        "options": [
          "zdać egzamin",
          "oblać egzamin",
          "robić postępy"
        ]
      },
      {
        "id": "deep-education-1",
        "phrase": "oblać egzamin",
        "meaning": "fail an exam",
        "cue": "Which phrase means “fail an exam”?",
        "answer": "oblać egzamin",
        "why": "Learn the complete expression: oblać egzamin = fail an exam. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "oblać egzamin",
        "options": [
          "odrobić zadanie domowe",
          "popełnić błąd",
          "oblać egzamin"
        ]
      },
      {
        "id": "deep-education-2",
        "phrase": "odrobić zadanie domowe",
        "meaning": "do homework",
        "cue": "Which phrase means “do homework”?",
        "answer": "odrobić zadanie domowe",
        "why": "Learn the complete expression: odrobić zadanie domowe = do homework. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "odrobić zadanie domowe",
        "options": [
          "powtórzyć materiał",
          "odrobić zadanie domowe",
          "robić postępy"
        ]
      },
      {
        "id": "deep-education-3",
        "phrase": "robić postępy",
        "meaning": "make progress",
        "cue": "Which phrase means “make progress”?",
        "answer": "robić postępy",
        "why": "Learn the complete expression: robić postępy = make progress. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "robić postępy",
        "options": [
          "robić postępy",
          "popełnić błąd",
          "zapisać się na kurs"
        ]
      },
      {
        "id": "deep-education-4",
        "phrase": "popełnić błąd",
        "meaning": "make a mistake",
        "cue": "Which phrase means “make a mistake”?",
        "answer": "popełnić błąd",
        "why": "Learn the complete expression: popełnić błąd = make a mistake. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "popełnić błąd",
        "options": [
          "powtórzyć materiał",
          "zdobyć wykształcenie",
          "popełnić błąd"
        ]
      },
      {
        "id": "deep-education-5",
        "phrase": "powtórzyć materiał",
        "meaning": "revise the material",
        "cue": "Which phrase means “revise the material”?",
        "answer": "powtórzyć materiał",
        "why": "Learn the complete expression: powtórzyć materiał = revise the material. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "powtórzyć materiał",
        "options": [
          "zdać egzamin",
          "powtórzyć materiał",
          "zapisać się na kurs"
        ]
      },
      {
        "id": "deep-education-6",
        "phrase": "zapisać się na kurs",
        "meaning": "enrol in a course",
        "cue": "Which phrase means “enrol in a course”?",
        "answer": "zapisać się na kurs",
        "why": "Learn the complete expression: zapisać się na kurs = enrol in a course. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zapisać się na kurs",
        "options": [
          "zapisać się na kurs",
          "zdobyć wykształcenie",
          "oblać egzamin"
        ]
      },
      {
        "id": "deep-education-7",
        "phrase": "zdobyć wykształcenie",
        "meaning": "get an education",
        "cue": "Which phrase means “get an education”?",
        "answer": "zdobyć wykształcenie",
        "why": "Learn the complete expression: zdobyć wykształcenie = get an education. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zdobyć wykształcenie",
        "options": [
          "zdać egzamin",
          "odrobić zadanie domowe",
          "zdobyć wykształcenie"
        ]
      }
    ]
  },
  {
    "id": "deep-services",
    "title": "Services",
    "goal": "Use these everyday expressions in a short conversation.",
    "writing": "Write three connected Polish sentences using expressions from this topic.",
    "cards": [
      {
        "id": "deep-services-0",
        "phrase": "złożyć reklamację",
        "meaning": "make a complaint",
        "cue": "Which phrase means “make a complaint”?",
        "answer": "złożyć reklamację",
        "why": "Learn the complete expression: złożyć reklamację = make a complaint. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "złożyć reklamację",
        "options": [
          "złożyć reklamację",
          "zwrócić towar",
          "zapłacić kartą"
        ]
      },
      {
        "id": "deep-services-1",
        "phrase": "zwrócić towar",
        "meaning": "return goods",
        "cue": "Which phrase means “return goods”?",
        "answer": "zwrócić towar",
        "why": "Learn the complete expression: zwrócić towar = return goods. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zwrócić towar",
        "options": [
          "zachować paragon",
          "odebrać przesyłkę",
          "zwrócić towar"
        ]
      },
      {
        "id": "deep-services-2",
        "phrase": "zachować paragon",
        "meaning": "keep the receipt",
        "cue": "Which phrase means “keep the receipt”?",
        "answer": "zachować paragon",
        "why": "Learn the complete expression: zachować paragon = keep the receipt. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zachować paragon",
        "options": [
          "wymienić produkt",
          "zachować paragon",
          "zapłacić kartą"
        ]
      },
      {
        "id": "deep-services-3",
        "phrase": "zapłacić kartą",
        "meaning": "pay by card",
        "cue": "Which phrase means “pay by card”?",
        "answer": "zapłacić kartą",
        "why": "Learn the complete expression: zapłacić kartą = pay by card. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zapłacić kartą",
        "options": [
          "zapłacić kartą",
          "odebrać przesyłkę",
          "skorzystać z promocji"
        ]
      },
      {
        "id": "deep-services-4",
        "phrase": "odebrać przesyłkę",
        "meaning": "collect a parcel",
        "cue": "Which phrase means “collect a parcel”?",
        "answer": "odebrać przesyłkę",
        "why": "Learn the complete expression: odebrać przesyłkę = collect a parcel. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "odebrać przesyłkę",
        "options": [
          "wymienić produkt",
          "zamówić dostawę",
          "odebrać przesyłkę"
        ]
      },
      {
        "id": "deep-services-5",
        "phrase": "wymienić produkt",
        "meaning": "exchange a product",
        "cue": "Which phrase means “exchange a product”?",
        "answer": "wymienić produkt",
        "why": "Learn the complete expression: wymienić produkt = exchange a product. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "wymienić produkt",
        "options": [
          "złożyć reklamację",
          "wymienić produkt",
          "skorzystać z promocji"
        ]
      },
      {
        "id": "deep-services-6",
        "phrase": "skorzystać z promocji",
        "meaning": "take advantage of a special offer",
        "cue": "Which phrase means “take advantage of a special offer”?",
        "answer": "skorzystać z promocji",
        "why": "Learn the complete expression: skorzystać z promocji = take advantage of a special offer. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "skorzystać z promocji",
        "options": [
          "skorzystać z promocji",
          "zamówić dostawę",
          "zwrócić towar"
        ]
      },
      {
        "id": "deep-services-7",
        "phrase": "zamówić dostawę",
        "meaning": "order delivery",
        "cue": "Which phrase means “order delivery”?",
        "answer": "zamówić dostawę",
        "why": "Learn the complete expression: zamówić dostawę = order delivery. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zamówić dostawę",
        "options": [
          "złożyć reklamację",
          "zachować paragon",
          "zamówić dostawę"
        ]
      }
    ]
  },
  {
    "id": "deep-administration",
    "title": "Administration",
    "goal": "Use these everyday expressions in a short conversation.",
    "writing": "Write three connected Polish sentences using expressions from this topic.",
    "cards": [
      {
        "id": "deep-administration-0",
        "phrase": "złożyć wniosek",
        "meaning": "submit an application",
        "cue": "Which phrase means “submit an application”?",
        "answer": "złożyć wniosek",
        "why": "Learn the complete expression: złożyć wniosek = submit an application. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "złożyć wniosek",
        "options": [
          "złożyć wniosek",
          "okazać dowód tożsamości",
          "uzupełnić dokumenty"
        ]
      },
      {
        "id": "deep-administration-1",
        "phrase": "okazać dowód tożsamości",
        "meaning": "show proof of identity",
        "cue": "Which phrase means “show proof of identity”?",
        "answer": "okazać dowód tożsamości",
        "why": "Learn the complete expression: okazać dowód tożsamości = show proof of identity. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "okazać dowód tożsamości",
        "options": [
          "uzyskać zezwolenie",
          "pobrać formularz",
          "okazać dowód tożsamości"
        ]
      },
      {
        "id": "deep-administration-2",
        "phrase": "uzyskać zezwolenie",
        "meaning": "obtain a permit",
        "cue": "Which phrase means “obtain a permit”?",
        "answer": "uzyskać zezwolenie",
        "why": "Learn the complete expression: uzyskać zezwolenie = obtain a permit. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "uzyskać zezwolenie",
        "options": [
          "zmienić adres",
          "uzyskać zezwolenie",
          "uzupełnić dokumenty"
        ]
      },
      {
        "id": "deep-administration-3",
        "phrase": "uzupełnić dokumenty",
        "meaning": "complete missing documents",
        "cue": "Which phrase means “complete missing documents”?",
        "answer": "uzupełnić dokumenty",
        "why": "Learn the complete expression: uzupełnić dokumenty = complete missing documents. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "uzupełnić dokumenty",
        "options": [
          "uzupełnić dokumenty",
          "pobrać formularz",
          "odebrać decyzję"
        ]
      },
      {
        "id": "deep-administration-4",
        "phrase": "pobrać formularz",
        "meaning": "download a form",
        "cue": "Which phrase means “download a form”?",
        "answer": "pobrać formularz",
        "why": "Learn the complete expression: pobrać formularz = download a form. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "pobrać formularz",
        "options": [
          "zmienić adres",
          "dotrzymać terminu",
          "pobrać formularz"
        ]
      },
      {
        "id": "deep-administration-5",
        "phrase": "zmienić adres",
        "meaning": "change an address",
        "cue": "Which phrase means “change an address”?",
        "answer": "zmienić adres",
        "why": "Learn the complete expression: zmienić adres = change an address. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zmienić adres",
        "options": [
          "złożyć wniosek",
          "zmienić adres",
          "odebrać decyzję"
        ]
      },
      {
        "id": "deep-administration-6",
        "phrase": "odebrać decyzję",
        "meaning": "collect a decision",
        "cue": "Which phrase means “collect a decision”?",
        "answer": "odebrać decyzję",
        "why": "Learn the complete expression: odebrać decyzję = collect a decision. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "odebrać decyzję",
        "options": [
          "odebrać decyzję",
          "dotrzymać terminu",
          "okazać dowód tożsamości"
        ]
      },
      {
        "id": "deep-administration-7",
        "phrase": "dotrzymać terminu",
        "meaning": "meet a deadline",
        "cue": "Which phrase means “meet a deadline”?",
        "answer": "dotrzymać terminu",
        "why": "Learn the complete expression: dotrzymać terminu = meet a deadline. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "dotrzymać terminu",
        "options": [
          "złożyć wniosek",
          "uzyskać zezwolenie",
          "dotrzymać terminu"
        ]
      }
    ]
  },
  {
    "id": "deep-relationships",
    "title": "Relationships",
    "goal": "Use these everyday expressions in a short conversation.",
    "writing": "Write three connected Polish sentences using expressions from this topic.",
    "cards": [
      {
        "id": "deep-relationships-0",
        "phrase": "utrzymywać kontakt",
        "meaning": "keep in touch",
        "cue": "Which phrase means “keep in touch”?",
        "answer": "utrzymywać kontakt",
        "why": "Learn the complete expression: utrzymywać kontakt = keep in touch. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "utrzymywać kontakt",
        "options": [
          "utrzymywać kontakt",
          "ufać przyjacielowi",
          "zawrzeć znajomość"
        ]
      },
      {
        "id": "deep-relationships-1",
        "phrase": "ufać przyjacielowi",
        "meaning": "trust a friend",
        "cue": "Which phrase means “trust a friend”?",
        "answer": "ufać przyjacielowi",
        "why": "Learn the complete expression: ufać przyjacielowi = trust a friend. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "ufać przyjacielowi",
        "options": [
          "pogodzić się",
          "spędzać czas razem",
          "ufać przyjacielowi"
        ]
      },
      {
        "id": "deep-relationships-2",
        "phrase": "pogodzić się",
        "meaning": "make up after a quarrel",
        "cue": "Which phrase means “make up after a quarrel”?",
        "answer": "pogodzić się",
        "why": "Learn the complete expression: pogodzić się = make up after a quarrel. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "pogodzić się",
        "options": [
          "tęsknić za rodziną",
          "pogodzić się",
          "zawrzeć znajomość"
        ]
      },
      {
        "id": "deep-relationships-3",
        "phrase": "zawrzeć znajomość",
        "meaning": "make an acquaintance",
        "cue": "Which phrase means “make an acquaintance”?",
        "answer": "zawrzeć znajomość",
        "why": "Learn the complete expression: zawrzeć znajomość = make an acquaintance. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zawrzeć znajomość",
        "options": [
          "zawrzeć znajomość",
          "spędzać czas razem",
          "udzielić wsparcia"
        ]
      },
      {
        "id": "deep-relationships-4",
        "phrase": "spędzać czas razem",
        "meaning": "spend time together",
        "cue": "Which phrase means “spend time together”?",
        "answer": "spędzać czas razem",
        "why": "Learn the complete expression: spędzać czas razem = spend time together. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "spędzać czas razem",
        "options": [
          "tęsknić za rodziną",
          "rozwiązać konflikt",
          "spędzać czas razem"
        ]
      },
      {
        "id": "deep-relationships-5",
        "phrase": "tęsknić za rodziną",
        "meaning": "miss one's family",
        "cue": "Which phrase means “miss one's family”?",
        "answer": "tęsknić za rodziną",
        "why": "Learn the complete expression: tęsknić za rodziną = miss one's family. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "tęsknić za rodziną",
        "options": [
          "utrzymywać kontakt",
          "tęsknić za rodziną",
          "udzielić wsparcia"
        ]
      },
      {
        "id": "deep-relationships-6",
        "phrase": "udzielić wsparcia",
        "meaning": "give support",
        "cue": "Which phrase means “give support”?",
        "answer": "udzielić wsparcia",
        "why": "Learn the complete expression: udzielić wsparcia = give support. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "udzielić wsparcia",
        "options": [
          "udzielić wsparcia",
          "rozwiązać konflikt",
          "ufać przyjacielowi"
        ]
      },
      {
        "id": "deep-relationships-7",
        "phrase": "rozwiązać konflikt",
        "meaning": "resolve a conflict",
        "cue": "Which phrase means “resolve a conflict”?",
        "answer": "rozwiązać konflikt",
        "why": "Learn the complete expression: rozwiązać konflikt = resolve a conflict. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "rozwiązać konflikt",
        "options": [
          "utrzymywać kontakt",
          "pogodzić się",
          "rozwiązać konflikt"
        ]
      }
    ]
  },
  {
    "id": "deep-environment",
    "title": "Environment",
    "goal": "Use these everyday expressions in a short conversation.",
    "writing": "Write three connected Polish sentences using expressions from this topic.",
    "cards": [
      {
        "id": "deep-environment-0",
        "phrase": "segregować odpady",
        "meaning": "sort waste",
        "cue": "Which phrase means “sort waste”?",
        "answer": "segregować odpady",
        "why": "Learn the complete expression: segregować odpady = sort waste. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "segregować odpady",
        "options": [
          "segregować odpady",
          "oszczędzać wodę",
          "ograniczyć zużycie energii"
        ]
      },
      {
        "id": "deep-environment-1",
        "phrase": "oszczędzać wodę",
        "meaning": "save water",
        "cue": "Which phrase means “save water”?",
        "answer": "oszczędzać wodę",
        "why": "Learn the complete expression: oszczędzać wodę = save water. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "oszczędzać wodę",
        "options": [
          "chronić środowisko",
          "korzystać z komunikacji miejskiej",
          "oszczędzać wodę"
        ]
      },
      {
        "id": "deep-environment-2",
        "phrase": "chronić środowisko",
        "meaning": "protect the environment",
        "cue": "Which phrase means “protect the environment”?",
        "answer": "chronić środowisko",
        "why": "Learn the complete expression: chronić środowisko = protect the environment. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "chronić środowisko",
        "options": [
          "sadzić drzewa",
          "chronić środowisko",
          "ograniczyć zużycie energii"
        ]
      },
      {
        "id": "deep-environment-3",
        "phrase": "ograniczyć zużycie energii",
        "meaning": "reduce energy consumption",
        "cue": "Which phrase means “reduce energy consumption”?",
        "answer": "ograniczyć zużycie energii",
        "why": "Learn the complete expression: ograniczyć zużycie energii = reduce energy consumption. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "ograniczyć zużycie energii",
        "options": [
          "ograniczyć zużycie energii",
          "korzystać z komunikacji miejskiej",
          "dbać o przyrodę"
        ]
      },
      {
        "id": "deep-environment-4",
        "phrase": "korzystać z komunikacji miejskiej",
        "meaning": "use public transport",
        "cue": "Which phrase means “use public transport”?",
        "answer": "korzystać z komunikacji miejskiej",
        "why": "Learn the complete expression: korzystać z komunikacji miejskiej = use public transport. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "korzystać z komunikacji miejskiej",
        "options": [
          "sadzić drzewa",
          "zanieczyszczać powietrze",
          "korzystać z komunikacji miejskiej"
        ]
      },
      {
        "id": "deep-environment-5",
        "phrase": "sadzić drzewa",
        "meaning": "plant trees",
        "cue": "Which phrase means “plant trees”?",
        "answer": "sadzić drzewa",
        "why": "Learn the complete expression: sadzić drzewa = plant trees. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "sadzić drzewa",
        "options": [
          "segregować odpady",
          "sadzić drzewa",
          "dbać o przyrodę"
        ]
      },
      {
        "id": "deep-environment-6",
        "phrase": "dbać o przyrodę",
        "meaning": "care for nature",
        "cue": "Which phrase means “care for nature”?",
        "answer": "dbać o przyrodę",
        "why": "Learn the complete expression: dbać o przyrodę = care for nature. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "dbać o przyrodę",
        "options": [
          "dbać o przyrodę",
          "zanieczyszczać powietrze",
          "oszczędzać wodę"
        ]
      },
      {
        "id": "deep-environment-7",
        "phrase": "zanieczyszczać powietrze",
        "meaning": "pollute the air",
        "cue": "Which phrase means “pollute the air”?",
        "answer": "zanieczyszczać powietrze",
        "why": "Learn the complete expression: zanieczyszczać powietrze = pollute the air. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zanieczyszczać powietrze",
        "options": [
          "segregować odpady",
          "chronić środowisko",
          "zanieczyszczać powietrze"
        ]
      }
    ]
  },
  {
    "id": "deep-opinions",
    "title": "Opinions",
    "goal": "Use these everyday expressions in a short conversation.",
    "writing": "Write three connected Polish sentences using expressions from this topic.",
    "cards": [
      {
        "id": "deep-opinions-0",
        "phrase": "wyrazić opinię",
        "meaning": "express an opinion",
        "cue": "Which phrase means “express an opinion”?",
        "answer": "wyrazić opinię",
        "why": "Learn the complete expression: wyrazić opinię = express an opinion. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "wyrazić opinię",
        "options": [
          "wyrazić opinię",
          "uzasadnić wybór",
          "zgodzić się z kimś"
        ]
      },
      {
        "id": "deep-opinions-1",
        "phrase": "uzasadnić wybór",
        "meaning": "justify a choice",
        "cue": "Which phrase means “justify a choice”?",
        "answer": "uzasadnić wybór",
        "why": "Learn the complete expression: uzasadnić wybór = justify a choice. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "uzasadnić wybór",
        "options": [
          "podać przykład",
          "mieć wątpliwości",
          "uzasadnić wybór"
        ]
      },
      {
        "id": "deep-opinions-2",
        "phrase": "podać przykład",
        "meaning": "give an example",
        "cue": "Which phrase means “give an example”?",
        "answer": "podać przykład",
        "why": "Learn the complete expression: podać przykład = give an example. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "podać przykład",
        "options": [
          "wziąć pod uwagę",
          "podać przykład",
          "zgodzić się z kimś"
        ]
      },
      {
        "id": "deep-opinions-3",
        "phrase": "zgodzić się z kimś",
        "meaning": "agree with someone",
        "cue": "Which phrase means “agree with someone”?",
        "answer": "zgodzić się z kimś",
        "why": "Learn the complete expression: zgodzić się z kimś = agree with someone. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zgodzić się z kimś",
        "options": [
          "zgodzić się z kimś",
          "mieć wątpliwości",
          "dojść do wniosku"
        ]
      },
      {
        "id": "deep-opinions-4",
        "phrase": "mieć wątpliwości",
        "meaning": "have doubts",
        "cue": "Which phrase means “have doubts”?",
        "answer": "mieć wątpliwości",
        "why": "Learn the complete expression: mieć wątpliwości = have doubts. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "mieć wątpliwości",
        "options": [
          "wziąć pod uwagę",
          "zmienić zdanie",
          "mieć wątpliwości"
        ]
      },
      {
        "id": "deep-opinions-5",
        "phrase": "wziąć pod uwagę",
        "meaning": "take into account",
        "cue": "Which phrase means “take into account”?",
        "answer": "wziąć pod uwagę",
        "why": "Learn the complete expression: wziąć pod uwagę = take into account. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "wziąć pod uwagę",
        "options": [
          "wyrazić opinię",
          "wziąć pod uwagę",
          "dojść do wniosku"
        ]
      },
      {
        "id": "deep-opinions-6",
        "phrase": "dojść do wniosku",
        "meaning": "reach a conclusion",
        "cue": "Which phrase means “reach a conclusion”?",
        "answer": "dojść do wniosku",
        "why": "Learn the complete expression: dojść do wniosku = reach a conclusion. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "dojść do wniosku",
        "options": [
          "dojść do wniosku",
          "zmienić zdanie",
          "uzasadnić wybór"
        ]
      },
      {
        "id": "deep-opinions-7",
        "phrase": "zmienić zdanie",
        "meaning": "change one's mind",
        "cue": "Which phrase means “change one's mind”?",
        "answer": "zmienić zdanie",
        "why": "Learn the complete expression: zmienić zdanie = change one's mind. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zmienić zdanie",
        "options": [
          "wyrazić opinię",
          "podać przykład",
          "zmienić zdanie"
        ]
      }
    ]
  },
  {
    "id": "deep-technology",
    "title": "Technology",
    "goal": "Use these everyday expressions in a short conversation.",
    "writing": "Write three connected Polish sentences using expressions from this topic.",
    "cards": [
      {
        "id": "deep-technology-0",
        "phrase": "pobrać aplikację",
        "meaning": "download an app",
        "cue": "Which phrase means “download an app”?",
        "answer": "pobrać aplikację",
        "why": "Learn the complete expression: pobrać aplikację = download an app. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "pobrać aplikację",
        "options": [
          "pobrać aplikację",
          "założyć konto",
          "wysłać załącznik"
        ]
      },
      {
        "id": "deep-technology-1",
        "phrase": "założyć konto",
        "meaning": "create an account",
        "cue": "Which phrase means “create an account”?",
        "answer": "założyć konto",
        "why": "Learn the complete expression: założyć konto = create an account. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "założyć konto",
        "options": [
          "zmienić hasło",
          "połączyć się z internetem",
          "założyć konto"
        ]
      },
      {
        "id": "deep-technology-2",
        "phrase": "zmienić hasło",
        "meaning": "change a password",
        "cue": "Which phrase means “change a password”?",
        "answer": "zmienić hasło",
        "why": "Learn the complete expression: zmienić hasło = change a password. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zmienić hasło",
        "options": [
          "usunąć plik",
          "zmienić hasło",
          "wysłać załącznik"
        ]
      },
      {
        "id": "deep-technology-3",
        "phrase": "wysłać załącznik",
        "meaning": "send an attachment",
        "cue": "Which phrase means “send an attachment”?",
        "answer": "wysłać załącznik",
        "why": "Learn the complete expression: wysłać załącznik = send an attachment. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "wysłać załącznik",
        "options": [
          "wysłać załącznik",
          "połączyć się z internetem",
          "zapisać dokument"
        ]
      },
      {
        "id": "deep-technology-4",
        "phrase": "połączyć się z internetem",
        "meaning": "connect to the internet",
        "cue": "Which phrase means “connect to the internet”?",
        "answer": "połączyć się z internetem",
        "why": "Learn the complete expression: połączyć się z internetem = connect to the internet. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "połączyć się z internetem",
        "options": [
          "usunąć plik",
          "zgłosić problem techniczny",
          "połączyć się z internetem"
        ]
      },
      {
        "id": "deep-technology-5",
        "phrase": "usunąć plik",
        "meaning": "delete a file",
        "cue": "Which phrase means “delete a file”?",
        "answer": "usunąć plik",
        "why": "Learn the complete expression: usunąć plik = delete a file. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "usunąć plik",
        "options": [
          "pobrać aplikację",
          "usunąć plik",
          "zapisać dokument"
        ]
      },
      {
        "id": "deep-technology-6",
        "phrase": "zapisać dokument",
        "meaning": "save a document",
        "cue": "Which phrase means “save a document”?",
        "answer": "zapisać dokument",
        "why": "Learn the complete expression: zapisać dokument = save a document. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zapisać dokument",
        "options": [
          "zapisać dokument",
          "zgłosić problem techniczny",
          "założyć konto"
        ]
      },
      {
        "id": "deep-technology-7",
        "phrase": "zgłosić problem techniczny",
        "meaning": "report a technical problem",
        "cue": "Which phrase means “report a technical problem”?",
        "answer": "zgłosić problem techniczny",
        "why": "Learn the complete expression: zgłosić problem techniczny = report a technical problem. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zgłosić problem techniczny",
        "options": [
          "pobrać aplikację",
          "zmienić hasło",
          "zgłosić problem techniczny"
        ]
      }
    ]
  },
  {
    "id": "deep-culture",
    "title": "Culture",
    "goal": "Use these everyday expressions in a short conversation.",
    "writing": "Write three connected Polish sentences using expressions from this topic.",
    "cards": [
      {
        "id": "deep-culture-0",
        "phrase": "obejrzeć wystawę",
        "meaning": "see an exhibition",
        "cue": "Which phrase means “see an exhibition”?",
        "answer": "obejrzeć wystawę",
        "why": "Learn the complete expression: obejrzeć wystawę = see an exhibition. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "obejrzeć wystawę",
        "options": [
          "obejrzeć wystawę",
          "kupić wejściówkę",
          "polecić książkę"
        ]
      },
      {
        "id": "deep-culture-1",
        "phrase": "kupić wejściówkę",
        "meaning": "buy an admission ticket",
        "cue": "Which phrase means “buy an admission ticket”?",
        "answer": "kupić wejściówkę",
        "why": "Learn the complete expression: kupić wejściówkę = buy an admission ticket. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "kupić wejściówkę",
        "options": [
          "wziąć udział w wydarzeniu",
          "zagrać w przedstawieniu",
          "kupić wejściówkę"
        ]
      },
      {
        "id": "deep-culture-2",
        "phrase": "wziąć udział w wydarzeniu",
        "meaning": "participate in an event",
        "cue": "Which phrase means “participate in an event”?",
        "answer": "wziąć udział w wydarzeniu",
        "why": "Learn the complete expression: wziąć udział w wydarzeniu = participate in an event. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "wziąć udział w wydarzeniu",
        "options": [
          "posłuchać koncertu",
          "wziąć udział w wydarzeniu",
          "polecić książkę"
        ]
      },
      {
        "id": "deep-culture-3",
        "phrase": "polecić książkę",
        "meaning": "recommend a book",
        "cue": "Which phrase means “recommend a book”?",
        "answer": "polecić książkę",
        "why": "Learn the complete expression: polecić książkę = recommend a book. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "polecić książkę",
        "options": [
          "polecić książkę",
          "zagrać w przedstawieniu",
          "zwiedzić muzeum"
        ]
      },
      {
        "id": "deep-culture-4",
        "phrase": "zagrać w przedstawieniu",
        "meaning": "act in a performance",
        "cue": "Which phrase means “act in a performance”?",
        "answer": "zagrać w przedstawieniu",
        "why": "Learn the complete expression: zagrać w przedstawieniu = act in a performance. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zagrać w przedstawieniu",
        "options": [
          "posłuchać koncertu",
          "spędzić wolny czas",
          "zagrać w przedstawieniu"
        ]
      },
      {
        "id": "deep-culture-5",
        "phrase": "posłuchać koncertu",
        "meaning": "listen to a concert",
        "cue": "Which phrase means “listen to a concert”?",
        "answer": "posłuchać koncertu",
        "why": "Learn the complete expression: posłuchać koncertu = listen to a concert. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "posłuchać koncertu",
        "options": [
          "obejrzeć wystawę",
          "posłuchać koncertu",
          "zwiedzić muzeum"
        ]
      },
      {
        "id": "deep-culture-6",
        "phrase": "zwiedzić muzeum",
        "meaning": "visit a museum",
        "cue": "Which phrase means “visit a museum”?",
        "answer": "zwiedzić muzeum",
        "why": "Learn the complete expression: zwiedzić muzeum = visit a museum. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "zwiedzić muzeum",
        "options": [
          "zwiedzić muzeum",
          "spędzić wolny czas",
          "kupić wejściówkę"
        ]
      },
      {
        "id": "deep-culture-7",
        "phrase": "spędzić wolny czas",
        "meaning": "spend free time",
        "cue": "Which phrase means “spend free time”?",
        "answer": "spędzić wolny czas",
        "why": "Learn the complete expression: spędzić wolny czas = spend free time. Say it aloud, then use it in a sentence.",
        "kind": "collocation",
        "pair": "spędzić wolny czas",
        "options": [
          "obejrzeć wystawę",
          "wziąć udział w wydarzeniu",
          "spędzić wolny czas"
        ]
      }
    ]
  }
]);
B1_BLOCKS.push(...[
  {
    "id": "phase2-block-0-0",
    "title": "Housing · 1",
    "goal": "Recall useful words and expressions for housing.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-0-0-card",
        "phrase": "czynsz",
        "meaning": "rent payment",
        "cue": "Which Polish expression means “rent payment”?",
        "answer": "czynsz",
        "why": "czynsz = rent payment. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "czynsz",
        "options": [
          "czynsz",
          "kaucja",
          "umowa najmu"
        ]
      },
      {
        "id": "phase2-word-0-1-card",
        "phrase": "kaucja",
        "meaning": "security deposit",
        "cue": "Which Polish expression means “security deposit”?",
        "answer": "kaucja",
        "why": "kaucja = security deposit. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kaucja",
        "options": [
          "czynsz",
          "umowa najmu",
          "kaucja"
        ]
      },
      {
        "id": "phase2-word-0-2-card",
        "phrase": "umowa najmu",
        "meaning": "lease agreement",
        "cue": "Which Polish expression means “lease agreement”?",
        "answer": "umowa najmu",
        "why": "umowa najmu = lease agreement. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "umowa najmu",
        "options": [
          "kaucja",
          "umowa najmu",
          "czynsz"
        ]
      },
      {
        "id": "phase2-word-0-3-card",
        "phrase": "rachunek za prąd",
        "meaning": "electricity bill",
        "cue": "Which Polish expression means “electricity bill”?",
        "answer": "rachunek za prąd",
        "why": "rachunek za prąd = electricity bill. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "rachunek za prąd",
        "options": [
          "rachunek za prąd",
          "czynsz",
          "kaucja"
        ]
      },
      {
        "id": "phase2-word-0-4-card",
        "phrase": "licznik wody",
        "meaning": "water meter",
        "cue": "Which Polish expression means “water meter”?",
        "answer": "licznik wody",
        "why": "licznik wody = water meter. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "licznik wody",
        "options": [
          "czynsz",
          "kaucja",
          "licznik wody"
        ]
      },
      {
        "id": "phase2-word-0-5-card",
        "phrase": "klatka schodowa",
        "meaning": "stairwell",
        "cue": "Which Polish expression means “stairwell”?",
        "answer": "klatka schodowa",
        "why": "klatka schodowa = stairwell. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "klatka schodowa",
        "options": [
          "kaucja",
          "klatka schodowa",
          "czynsz"
        ]
      },
      {
        "id": "phase2-word-0-6-card",
        "phrase": "piętro",
        "meaning": "floor of a building",
        "cue": "Which Polish expression means “floor of a building”?",
        "answer": "piętro",
        "why": "piętro = floor of a building. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "piętro",
        "options": [
          "piętro",
          "czynsz",
          "kaucja"
        ]
      },
      {
        "id": "phase2-word-0-7-card",
        "phrase": "winda",
        "meaning": "lift",
        "cue": "Which Polish expression means “lift”?",
        "answer": "winda",
        "why": "winda = lift. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "winda",
        "options": [
          "czynsz",
          "kaucja",
          "winda"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-0-8",
    "title": "Housing · 2",
    "goal": "Recall useful words and expressions for housing.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-0-8-card",
        "phrase": "piwnica",
        "meaning": "basement",
        "cue": "Which Polish expression means “basement”?",
        "answer": "piwnica",
        "why": "piwnica = basement. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "piwnica",
        "options": [
          "piwnica",
          "czynsz",
          "kaucja"
        ]
      },
      {
        "id": "phase2-word-0-9-card",
        "phrase": "balkon",
        "meaning": "balcony",
        "cue": "Which Polish expression means “balcony”?",
        "answer": "balkon",
        "why": "balkon = balcony. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "balkon",
        "options": [
          "czynsz",
          "kaucja",
          "balkon"
        ]
      },
      {
        "id": "phase2-word-0-10-card",
        "phrase": "właściciel mieszkania",
        "meaning": "flat owner",
        "cue": "Which Polish expression means “flat owner”?",
        "answer": "właściciel mieszkania",
        "why": "właściciel mieszkania = flat owner. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "właściciel mieszkania",
        "options": [
          "kaucja",
          "właściciel mieszkania",
          "czynsz"
        ]
      },
      {
        "id": "phase2-word-0-11-card",
        "phrase": "najemca",
        "meaning": "tenant",
        "cue": "Which Polish expression means “tenant”?",
        "answer": "najemca",
        "why": "najemca = tenant. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "najemca",
        "options": [
          "najemca",
          "czynsz",
          "kaucja"
        ]
      },
      {
        "id": "phase2-word-0-12-card",
        "phrase": "przeprowadzka",
        "meaning": "move to a new home",
        "cue": "Which Polish expression means “move to a new home”?",
        "answer": "przeprowadzka",
        "why": "przeprowadzka = move to a new home. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przeprowadzka",
        "options": [
          "czynsz",
          "kaucja",
          "przeprowadzka"
        ]
      },
      {
        "id": "phase2-word-0-13-card",
        "phrase": "wyposażenie",
        "meaning": "furnishings",
        "cue": "Which Polish expression means “furnishings”?",
        "answer": "wyposażenie",
        "why": "wyposażenie = furnishings. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wyposażenie",
        "options": [
          "kaucja",
          "wyposażenie",
          "czynsz"
        ]
      },
      {
        "id": "phase2-word-0-14-card",
        "phrase": "usterka",
        "meaning": "fault",
        "cue": "Which Polish expression means “fault”?",
        "answer": "usterka",
        "why": "usterka = fault. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "usterka",
        "options": [
          "usterka",
          "czynsz",
          "kaucja"
        ]
      },
      {
        "id": "phase2-word-0-15-card",
        "phrase": "przeciek",
        "meaning": "leak",
        "cue": "Which Polish expression means “leak”?",
        "answer": "przeciek",
        "why": "przeciek = leak. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przeciek",
        "options": [
          "czynsz",
          "kaucja",
          "przeciek"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-0-16",
    "title": "Housing · 3",
    "goal": "Recall useful words and expressions for housing.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-0-16-card",
        "phrase": "zawór",
        "meaning": "valve",
        "cue": "Which Polish expression means “valve”?",
        "answer": "zawór",
        "why": "zawór = valve. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zawór",
        "options": [
          "zawór",
          "czynsz",
          "kaucja"
        ]
      },
      {
        "id": "phase2-word-0-17-card",
        "phrase": "odkurzacz",
        "meaning": "vacuum cleaner",
        "cue": "Which Polish expression means “vacuum cleaner”?",
        "answer": "odkurzacz",
        "why": "odkurzacz = vacuum cleaner. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "odkurzacz",
        "options": [
          "czynsz",
          "kaucja",
          "odkurzacz"
        ]
      },
      {
        "id": "phase2-word-0-18-card",
        "phrase": "pralka",
        "meaning": "washing machine",
        "cue": "Which Polish expression means “washing machine”?",
        "answer": "pralka",
        "why": "pralka = washing machine. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "pralka",
        "options": [
          "kaucja",
          "pralka",
          "czynsz"
        ]
      },
      {
        "id": "phase2-word-0-19-card",
        "phrase": "zmywarka",
        "meaning": "dishwasher",
        "cue": "Which Polish expression means “dishwasher”?",
        "answer": "zmywarka",
        "why": "zmywarka = dishwasher. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zmywarka",
        "options": [
          "zmywarka",
          "czynsz",
          "kaucja"
        ]
      },
      {
        "id": "phase2-word-0-20-card",
        "phrase": "ogrzewanie centralne",
        "meaning": "central heating",
        "cue": "Which Polish expression means “central heating”?",
        "answer": "ogrzewanie centralne",
        "why": "ogrzewanie centralne = central heating. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ogrzewanie centralne",
        "options": [
          "czynsz",
          "kaucja",
          "ogrzewanie centralne"
        ]
      },
      {
        "id": "phase2-word-0-21-card",
        "phrase": "wynająć pokój",
        "meaning": "rent a room",
        "cue": "Which Polish expression means “rent a room”?",
        "answer": "wynająć pokój",
        "why": "wynająć pokój = rent a room. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wynająć pokój",
        "options": [
          "kaucja",
          "wynająć pokój",
          "czynsz"
        ]
      },
      {
        "id": "phase2-word-0-23-card",
        "phrase": "oddać klucze",
        "meaning": "return the keys",
        "cue": "Which Polish expression means “return the keys”?",
        "answer": "oddać klucze",
        "why": "oddać klucze = return the keys. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "oddać klucze",
        "options": [
          "oddać klucze",
          "czynsz",
          "kaucja"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-1-0",
    "title": "Work · 1",
    "goal": "Recall useful words and expressions for work.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-1-0-card",
        "phrase": "wynagrodzenie",
        "meaning": "remuneration",
        "cue": "Which Polish expression means “remuneration”?",
        "answer": "wynagrodzenie",
        "why": "wynagrodzenie = remuneration. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wynagrodzenie",
        "options": [
          "wynagrodzenie",
          "umowa o pracę",
          "okres próbny"
        ]
      },
      {
        "id": "phase2-word-1-1-card",
        "phrase": "umowa o pracę",
        "meaning": "employment contract",
        "cue": "Which Polish expression means “employment contract”?",
        "answer": "umowa o pracę",
        "why": "umowa o pracę = employment contract. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "umowa o pracę",
        "options": [
          "wynagrodzenie",
          "okres próbny",
          "umowa o pracę"
        ]
      },
      {
        "id": "phase2-word-1-2-card",
        "phrase": "okres próbny",
        "meaning": "probationary period",
        "cue": "Which Polish expression means “probationary period”?",
        "answer": "okres próbny",
        "why": "okres próbny = probationary period. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "okres próbny",
        "options": [
          "umowa o pracę",
          "okres próbny",
          "wynagrodzenie"
        ]
      },
      {
        "id": "phase2-word-1-3-card",
        "phrase": "nadgodziny",
        "meaning": "overtime",
        "cue": "Which Polish expression means “overtime”?",
        "answer": "nadgodziny",
        "why": "nadgodziny = overtime. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "nadgodziny",
        "options": [
          "nadgodziny",
          "wynagrodzenie",
          "umowa o pracę"
        ]
      },
      {
        "id": "phase2-word-1-4-card",
        "phrase": "urlop wypoczynkowy",
        "meaning": "annual leave",
        "cue": "Which Polish expression means “annual leave”?",
        "answer": "urlop wypoczynkowy",
        "why": "urlop wypoczynkowy = annual leave. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "urlop wypoczynkowy",
        "options": [
          "wynagrodzenie",
          "umowa o pracę",
          "urlop wypoczynkowy"
        ]
      },
      {
        "id": "phase2-word-1-5-card",
        "phrase": "zwolnienie lekarskie",
        "meaning": "sick leave certificate",
        "cue": "Which Polish expression means “sick leave certificate”?",
        "answer": "zwolnienie lekarskie",
        "why": "zwolnienie lekarskie = sick leave certificate. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zwolnienie lekarskie",
        "options": [
          "umowa o pracę",
          "zwolnienie lekarskie",
          "wynagrodzenie"
        ]
      },
      {
        "id": "phase2-word-1-6-card",
        "phrase": "obowiązki służbowe",
        "meaning": "work duties",
        "cue": "Which Polish expression means “work duties”?",
        "answer": "obowiązki służbowe",
        "why": "obowiązki służbowe = work duties. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "obowiązki służbowe",
        "options": [
          "obowiązki służbowe",
          "wynagrodzenie",
          "umowa o pracę"
        ]
      },
      {
        "id": "phase2-word-1-7-card",
        "phrase": "rozmowa kwalifikacyjna",
        "meaning": "job interview",
        "cue": "Which Polish expression means “job interview”?",
        "answer": "rozmowa kwalifikacyjna",
        "why": "rozmowa kwalifikacyjna = job interview. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "rozmowa kwalifikacyjna",
        "options": [
          "wynagrodzenie",
          "umowa o pracę",
          "rozmowa kwalifikacyjna"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-1-8",
    "title": "Work · 2",
    "goal": "Recall useful words and expressions for work.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-1-8-card",
        "phrase": "doświadczenie zawodowe",
        "meaning": "professional experience",
        "cue": "Which Polish expression means “professional experience”?",
        "answer": "doświadczenie zawodowe",
        "why": "doświadczenie zawodowe = professional experience. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "doświadczenie zawodowe",
        "options": [
          "doświadczenie zawodowe",
          "wynagrodzenie",
          "umowa o pracę"
        ]
      },
      {
        "id": "phase2-word-1-9-card",
        "phrase": "wykształcenie",
        "meaning": "educational background",
        "cue": "Which Polish expression means “educational background”?",
        "answer": "wykształcenie",
        "why": "wykształcenie = educational background. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wykształcenie",
        "options": [
          "wynagrodzenie",
          "umowa o pracę",
          "wykształcenie"
        ]
      },
      {
        "id": "phase2-word-1-10-card",
        "phrase": "umiejętności",
        "meaning": "skills",
        "cue": "Which Polish expression means “skills”?",
        "answer": "umiejętności",
        "why": "umiejętności = skills. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "umiejętności",
        "options": [
          "umowa o pracę",
          "umiejętności",
          "wynagrodzenie"
        ]
      },
      {
        "id": "phase2-word-1-11-card",
        "phrase": "stanowisko",
        "meaning": "job position",
        "cue": "Which Polish expression means “job position”?",
        "answer": "stanowisko",
        "why": "stanowisko = job position. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "stanowisko",
        "options": [
          "stanowisko",
          "wynagrodzenie",
          "umowa o pracę"
        ]
      },
      {
        "id": "phase2-word-1-12-card",
        "phrase": "pracodawca",
        "meaning": "employer",
        "cue": "Which Polish expression means “employer”?",
        "answer": "pracodawca",
        "why": "pracodawca = employer. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "pracodawca",
        "options": [
          "wynagrodzenie",
          "umowa o pracę",
          "pracodawca"
        ]
      },
      {
        "id": "phase2-word-1-13-card",
        "phrase": "pracownik",
        "meaning": "employee",
        "cue": "Which Polish expression means “employee”?",
        "answer": "pracownik",
        "why": "pracownik = employee. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "pracownik",
        "options": [
          "umowa o pracę",
          "pracownik",
          "wynagrodzenie"
        ]
      },
      {
        "id": "phase2-word-1-14-card",
        "phrase": "współpracownik",
        "meaning": "colleague at work",
        "cue": "Which Polish expression means “colleague at work”?",
        "answer": "współpracownik",
        "why": "współpracownik = colleague at work. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "współpracownik",
        "options": [
          "współpracownik",
          "wynagrodzenie",
          "umowa o pracę"
        ]
      },
      {
        "id": "phase2-word-1-15-card",
        "phrase": "przełożony",
        "meaning": "supervisor",
        "cue": "Which Polish expression means “supervisor”?",
        "answer": "przełożony",
        "why": "przełożony = supervisor. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przełożony",
        "options": [
          "wynagrodzenie",
          "umowa o pracę",
          "przełożony"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-1-16",
    "title": "Work · 3",
    "goal": "Recall useful words and expressions for work.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-1-16-card",
        "phrase": "wypowiedzenie",
        "meaning": "notice of termination",
        "cue": "Which Polish expression means “notice of termination”?",
        "answer": "wypowiedzenie",
        "why": "wypowiedzenie = notice of termination. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wypowiedzenie",
        "options": [
          "wypowiedzenie",
          "wynagrodzenie",
          "umowa o pracę"
        ]
      },
      {
        "id": "phase2-word-1-17-card",
        "phrase": "szkolenie",
        "meaning": "training",
        "cue": "Which Polish expression means “training”?",
        "answer": "szkolenie",
        "why": "szkolenie = training. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "szkolenie",
        "options": [
          "wynagrodzenie",
          "umowa o pracę",
          "szkolenie"
        ]
      },
      {
        "id": "phase2-word-1-18-card",
        "phrase": "awans",
        "meaning": "promotion",
        "cue": "Which Polish expression means “promotion”?",
        "answer": "awans",
        "why": "awans = promotion. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "awans",
        "options": [
          "umowa o pracę",
          "awans",
          "wynagrodzenie"
        ]
      },
      {
        "id": "phase2-word-1-19-card",
        "phrase": "premia",
        "meaning": "bonus",
        "cue": "Which Polish expression means “bonus”?",
        "answer": "premia",
        "why": "premia = bonus. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "premia",
        "options": [
          "premia",
          "wynagrodzenie",
          "umowa o pracę"
        ]
      },
      {
        "id": "phase2-word-1-20-card",
        "phrase": "zmiana nocna",
        "meaning": "night shift",
        "cue": "Which Polish expression means “night shift”?",
        "answer": "zmiana nocna",
        "why": "zmiana nocna = night shift. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zmiana nocna",
        "options": [
          "wynagrodzenie",
          "umowa o pracę",
          "zmiana nocna"
        ]
      },
      {
        "id": "phase2-word-1-21-card",
        "phrase": "pracować zdalnie",
        "meaning": "work remotely",
        "cue": "Which Polish expression means “work remotely”?",
        "answer": "pracować zdalnie",
        "why": "pracować zdalnie = work remotely. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "pracować zdalnie",
        "options": [
          "umowa o pracę",
          "pracować zdalnie",
          "wynagrodzenie"
        ]
      },
      {
        "id": "phase2-word-1-23-card",
        "phrase": "złożyć podanie",
        "meaning": "submit an application",
        "cue": "Which Polish expression means “submit an application”?",
        "answer": "złożyć podanie",
        "why": "złożyć podanie = submit an application. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "złożyć podanie",
        "options": [
          "złożyć podanie",
          "wynagrodzenie",
          "umowa o pracę"
        ]
      },
      {
        "id": "phase2-word-1-24-card",
        "phrase": "zastąpić kolegę",
        "meaning": "cover for a colleague",
        "cue": "Which Polish expression means “cover for a colleague”?",
        "answer": "zastąpić kolegę",
        "why": "zastąpić kolegę = cover for a colleague. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zastąpić kolegę",
        "options": [
          "wynagrodzenie",
          "umowa o pracę",
          "zastąpić kolegę"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-2-0",
    "title": "Health · 1",
    "goal": "Recall useful words and expressions for health.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-2-0-card",
        "phrase": "przychodnia",
        "meaning": "outpatient clinic",
        "cue": "Which Polish expression means “outpatient clinic”?",
        "answer": "przychodnia",
        "why": "przychodnia = outpatient clinic. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przychodnia",
        "options": [
          "przychodnia",
          "skierowanie",
          "recepta"
        ]
      },
      {
        "id": "phase2-word-2-1-card",
        "phrase": "skierowanie",
        "meaning": "referral",
        "cue": "Which Polish expression means “referral”?",
        "answer": "skierowanie",
        "why": "skierowanie = referral. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "skierowanie",
        "options": [
          "przychodnia",
          "recepta",
          "skierowanie"
        ]
      },
      {
        "id": "phase2-word-2-2-card",
        "phrase": "recepta",
        "meaning": "prescription",
        "cue": "Which Polish expression means “prescription”?",
        "answer": "recepta",
        "why": "recepta = prescription. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "recepta",
        "options": [
          "skierowanie",
          "recepta",
          "przychodnia"
        ]
      },
      {
        "id": "phase2-word-2-3-card",
        "phrase": "badanie krwi",
        "meaning": "blood test",
        "cue": "Which Polish expression means “blood test”?",
        "answer": "badanie krwi",
        "why": "badanie krwi = blood test. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "badanie krwi",
        "options": [
          "badanie krwi",
          "przychodnia",
          "skierowanie"
        ]
      },
      {
        "id": "phase2-word-2-4-card",
        "phrase": "ciśnienie krwi",
        "meaning": "blood pressure",
        "cue": "Which Polish expression means “blood pressure”?",
        "answer": "ciśnienie krwi",
        "why": "ciśnienie krwi = blood pressure. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ciśnienie krwi",
        "options": [
          "przychodnia",
          "skierowanie",
          "ciśnienie krwi"
        ]
      },
      {
        "id": "phase2-word-2-5-card",
        "phrase": "gorączka",
        "meaning": "fever",
        "cue": "Which Polish expression means “fever”?",
        "answer": "gorączka",
        "why": "gorączka = fever. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "gorączka",
        "options": [
          "skierowanie",
          "gorączka",
          "przychodnia"
        ]
      },
      {
        "id": "phase2-word-2-6-card",
        "phrase": "kaszel",
        "meaning": "cough",
        "cue": "Which Polish expression means “cough”?",
        "answer": "kaszel",
        "why": "kaszel = cough. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kaszel",
        "options": [
          "kaszel",
          "przychodnia",
          "skierowanie"
        ]
      },
      {
        "id": "phase2-word-2-7-card",
        "phrase": "katar",
        "meaning": "runny nose",
        "cue": "Which Polish expression means “runny nose”?",
        "answer": "katar",
        "why": "katar = runny nose. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "katar",
        "options": [
          "przychodnia",
          "skierowanie",
          "katar"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-2-8",
    "title": "Health · 2",
    "goal": "Recall useful words and expressions for health.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-2-8-card",
        "phrase": "ból gardła",
        "meaning": "sore throat",
        "cue": "Which Polish expression means “sore throat”?",
        "answer": "ból gardła",
        "why": "ból gardła = sore throat. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ból gardła",
        "options": [
          "ból gardła",
          "przychodnia",
          "skierowanie"
        ]
      },
      {
        "id": "phase2-word-2-9-card",
        "phrase": "zawroty głowy",
        "meaning": "dizziness",
        "cue": "Which Polish expression means “dizziness”?",
        "answer": "zawroty głowy",
        "why": "zawroty głowy = dizziness. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zawroty głowy",
        "options": [
          "przychodnia",
          "skierowanie",
          "zawroty głowy"
        ]
      },
      {
        "id": "phase2-word-2-10-card",
        "phrase": "wysypka",
        "meaning": "rash",
        "cue": "Which Polish expression means “rash”?",
        "answer": "wysypka",
        "why": "wysypka = rash. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wysypka",
        "options": [
          "skierowanie",
          "wysypka",
          "przychodnia"
        ]
      },
      {
        "id": "phase2-word-2-11-card",
        "phrase": "uczulenie",
        "meaning": "allergy",
        "cue": "Which Polish expression means “allergy”?",
        "answer": "uczulenie",
        "why": "uczulenie = allergy. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "uczulenie",
        "options": [
          "uczulenie",
          "przychodnia",
          "skierowanie"
        ]
      },
      {
        "id": "phase2-word-2-12-card",
        "phrase": "opatrunek",
        "meaning": "dressing",
        "cue": "Which Polish expression means “dressing”?",
        "answer": "opatrunek",
        "why": "opatrunek = dressing. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "opatrunek",
        "options": [
          "przychodnia",
          "skierowanie",
          "opatrunek"
        ]
      },
      {
        "id": "phase2-word-2-13-card",
        "phrase": "tabletka",
        "meaning": "tablet",
        "cue": "Which Polish expression means “tablet”?",
        "answer": "tabletka",
        "why": "tabletka = tablet. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "tabletka",
        "options": [
          "skierowanie",
          "tabletka",
          "przychodnia"
        ]
      },
      {
        "id": "phase2-word-2-14-card",
        "phrase": "krople",
        "meaning": "drops",
        "cue": "Which Polish expression means “drops”?",
        "answer": "krople",
        "why": "krople = drops. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "krople",
        "options": [
          "krople",
          "przychodnia",
          "skierowanie"
        ]
      },
      {
        "id": "phase2-word-2-15-card",
        "phrase": "dawka",
        "meaning": "dose",
        "cue": "Which Polish expression means “dose”?",
        "answer": "dawka",
        "why": "dawka = dose. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "dawka",
        "options": [
          "przychodnia",
          "skierowanie",
          "dawka"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-2-16",
    "title": "Health · 3",
    "goal": "Recall useful words and expressions for health.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-2-16-card",
        "phrase": "objawy",
        "meaning": "symptoms",
        "cue": "Which Polish expression means “symptoms”?",
        "answer": "objawy",
        "why": "objawy = symptoms. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "objawy",
        "options": [
          "objawy",
          "przychodnia",
          "skierowanie"
        ]
      },
      {
        "id": "phase2-word-2-17-card",
        "phrase": "leczenie",
        "meaning": "treatment",
        "cue": "Which Polish expression means “treatment”?",
        "answer": "leczenie",
        "why": "leczenie = treatment. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "leczenie",
        "options": [
          "przychodnia",
          "skierowanie",
          "leczenie"
        ]
      },
      {
        "id": "phase2-word-2-18-card",
        "phrase": "powrót do zdrowia",
        "meaning": "recovery",
        "cue": "Which Polish expression means “recovery”?",
        "answer": "powrót do zdrowia",
        "why": "powrót do zdrowia = recovery. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "powrót do zdrowia",
        "options": [
          "skierowanie",
          "powrót do zdrowia",
          "przychodnia"
        ]
      },
      {
        "id": "phase2-word-2-19-card",
        "phrase": "wizyta kontrolna",
        "meaning": "follow-up appointment",
        "cue": "Which Polish expression means “follow-up appointment”?",
        "answer": "wizyta kontrolna",
        "why": "wizyta kontrolna = follow-up appointment. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wizyta kontrolna",
        "options": [
          "wizyta kontrolna",
          "przychodnia",
          "skierowanie"
        ]
      },
      {
        "id": "phase2-word-2-20-card",
        "phrase": "umówić wizytę",
        "meaning": "book an appointment",
        "cue": "Which Polish expression means “book an appointment”?",
        "answer": "umówić wizytę",
        "why": "umówić wizytę = book an appointment. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "umówić wizytę",
        "options": [
          "przychodnia",
          "skierowanie",
          "umówić wizytę"
        ]
      },
      {
        "id": "phase2-word-2-21-card",
        "phrase": "zmierzyć temperaturę",
        "meaning": "take a temperature",
        "cue": "Which Polish expression means “take a temperature”?",
        "answer": "zmierzyć temperaturę",
        "why": "zmierzyć temperaturę = take a temperature. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zmierzyć temperaturę",
        "options": [
          "skierowanie",
          "zmierzyć temperaturę",
          "przychodnia"
        ]
      },
      {
        "id": "phase2-word-2-22-card",
        "phrase": "przestrzegać zaleceń",
        "meaning": "follow recommendations",
        "cue": "Which Polish expression means “follow recommendations”?",
        "answer": "przestrzegać zaleceń",
        "why": "przestrzegać zaleceń = follow recommendations. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przestrzegać zaleceń",
        "options": [
          "przestrzegać zaleceń",
          "przychodnia",
          "skierowanie"
        ]
      },
      {
        "id": "phase2-word-2-23-card",
        "phrase": "źle się czuć",
        "meaning": "feel unwell",
        "cue": "Which Polish expression means “feel unwell”?",
        "answer": "źle się czuć",
        "why": "źle się czuć = feel unwell. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "źle się czuć",
        "options": [
          "przychodnia",
          "skierowanie",
          "źle się czuć"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-2-24",
    "title": "Health · 4",
    "goal": "Recall useful words and expressions for health.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-2-24-card",
        "phrase": "wyzdrowieć",
        "meaning": "recover from illness",
        "cue": "Which Polish expression means “recover from illness”?",
        "answer": "wyzdrowieć",
        "why": "wyzdrowieć = recover from illness. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wyzdrowieć",
        "options": [
          "wyzdrowieć",
          "przychodnia",
          "skierowanie"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-3-0",
    "title": "Transport · 1",
    "goal": "Recall useful words and expressions for transport.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-3-0-card",
        "phrase": "przystanek",
        "meaning": "stop",
        "cue": "Which Polish expression means “stop”?",
        "answer": "przystanek",
        "why": "przystanek = stop. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przystanek",
        "options": [
          "przystanek",
          "rozkład jazdy",
          "peron"
        ]
      },
      {
        "id": "phase2-word-3-1-card",
        "phrase": "rozkład jazdy",
        "meaning": "timetable",
        "cue": "Which Polish expression means “timetable”?",
        "answer": "rozkład jazdy",
        "why": "rozkład jazdy = timetable. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "rozkład jazdy",
        "options": [
          "przystanek",
          "peron",
          "rozkład jazdy"
        ]
      },
      {
        "id": "phase2-word-3-2-card",
        "phrase": "peron",
        "meaning": "platform",
        "cue": "Which Polish expression means “platform”?",
        "answer": "peron",
        "why": "peron = platform. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "peron",
        "options": [
          "rozkład jazdy",
          "peron",
          "przystanek"
        ]
      },
      {
        "id": "phase2-word-3-3-card",
        "phrase": "tor",
        "meaning": "railway track",
        "cue": "Which Polish expression means “railway track”?",
        "answer": "tor",
        "why": "tor = railway track. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "tor",
        "options": [
          "tor",
          "przystanek",
          "rozkład jazdy"
        ]
      },
      {
        "id": "phase2-word-3-4-card",
        "phrase": "przesiadka",
        "meaning": "transfer",
        "cue": "Which Polish expression means “transfer”?",
        "answer": "przesiadka",
        "why": "przesiadka = transfer. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przesiadka",
        "options": [
          "przystanek",
          "rozkład jazdy",
          "przesiadka"
        ]
      },
      {
        "id": "phase2-word-3-5-card",
        "phrase": "bilet miesięczny",
        "meaning": "monthly pass",
        "cue": "Which Polish expression means “monthly pass”?",
        "answer": "bilet miesięczny",
        "why": "bilet miesięczny = monthly pass. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "bilet miesięczny",
        "options": [
          "rozkład jazdy",
          "bilet miesięczny",
          "przystanek"
        ]
      },
      {
        "id": "phase2-word-3-6-card",
        "phrase": "bilet ulgowy",
        "meaning": "discounted ticket",
        "cue": "Which Polish expression means “discounted ticket”?",
        "answer": "bilet ulgowy",
        "why": "bilet ulgowy = discounted ticket. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "bilet ulgowy",
        "options": [
          "bilet ulgowy",
          "przystanek",
          "rozkład jazdy"
        ]
      },
      {
        "id": "phase2-word-3-7-card",
        "phrase": "kasownik",
        "meaning": "ticket validator",
        "cue": "Which Polish expression means “ticket validator”?",
        "answer": "kasownik",
        "why": "kasownik = ticket validator. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kasownik",
        "options": [
          "przystanek",
          "rozkład jazdy",
          "kasownik"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-3-8",
    "title": "Transport · 2",
    "goal": "Recall useful words and expressions for transport.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-3-8-card",
        "phrase": "opóźnienie",
        "meaning": "delay",
        "cue": "Which Polish expression means “delay”?",
        "answer": "opóźnienie",
        "why": "opóźnienie = delay. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "opóźnienie",
        "options": [
          "opóźnienie",
          "przystanek",
          "rozkład jazdy"
        ]
      },
      {
        "id": "phase2-word-3-9-card",
        "phrase": "objazd",
        "meaning": "detour",
        "cue": "Which Polish expression means “detour”?",
        "answer": "objazd",
        "why": "objazd = detour. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "objazd",
        "options": [
          "przystanek",
          "rozkład jazdy",
          "objazd"
        ]
      },
      {
        "id": "phase2-word-3-10-card",
        "phrase": "korek",
        "meaning": "traffic jam",
        "cue": "Which Polish expression means “traffic jam”?",
        "answer": "korek",
        "why": "korek = traffic jam. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "korek",
        "options": [
          "rozkład jazdy",
          "korek",
          "przystanek"
        ]
      },
      {
        "id": "phase2-word-3-11-card",
        "phrase": "przejście dla pieszych",
        "meaning": "pedestrian crossing",
        "cue": "Which Polish expression means “pedestrian crossing”?",
        "answer": "przejście dla pieszych",
        "why": "przejście dla pieszych = pedestrian crossing. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przejście dla pieszych",
        "options": [
          "przejście dla pieszych",
          "przystanek",
          "rozkład jazdy"
        ]
      },
      {
        "id": "phase2-word-3-12-card",
        "phrase": "skrzyżowanie",
        "meaning": "intersection",
        "cue": "Which Polish expression means “intersection”?",
        "answer": "skrzyżowanie",
        "why": "skrzyżowanie = intersection. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "skrzyżowanie",
        "options": [
          "przystanek",
          "rozkład jazdy",
          "skrzyżowanie"
        ]
      },
      {
        "id": "phase2-word-3-13-card",
        "phrase": "rondo",
        "meaning": "roundabout",
        "cue": "Which Polish expression means “roundabout”?",
        "answer": "rondo",
        "why": "rondo = roundabout. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "rondo",
        "options": [
          "rozkład jazdy",
          "rondo",
          "przystanek"
        ]
      },
      {
        "id": "phase2-word-3-14-card",
        "phrase": "chodnik",
        "meaning": "pavement",
        "cue": "Which Polish expression means “pavement”?",
        "answer": "chodnik",
        "why": "chodnik = pavement. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "chodnik",
        "options": [
          "chodnik",
          "przystanek",
          "rozkład jazdy"
        ]
      },
      {
        "id": "phase2-word-3-15-card",
        "phrase": "ścieżka rowerowa",
        "meaning": "cycle path",
        "cue": "Which Polish expression means “cycle path”?",
        "answer": "ścieżka rowerowa",
        "why": "ścieżka rowerowa = cycle path. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ścieżka rowerowa",
        "options": [
          "przystanek",
          "rozkład jazdy",
          "ścieżka rowerowa"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-3-16",
    "title": "Transport · 3",
    "goal": "Recall useful words and expressions for transport.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-3-16-card",
        "phrase": "kierowca",
        "meaning": "driver",
        "cue": "Which Polish expression means “driver”?",
        "answer": "kierowca",
        "why": "kierowca = driver. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kierowca",
        "options": [
          "kierowca",
          "przystanek",
          "rozkład jazdy"
        ]
      },
      {
        "id": "phase2-word-3-17-card",
        "phrase": "pasażer",
        "meaning": "passenger",
        "cue": "Which Polish expression means “passenger”?",
        "answer": "pasażer",
        "why": "pasażer = passenger. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "pasażer",
        "options": [
          "przystanek",
          "rozkład jazdy",
          "pasażer"
        ]
      },
      {
        "id": "phase2-word-3-18-card",
        "phrase": "kontrola biletów",
        "meaning": "ticket inspection",
        "cue": "Which Polish expression means “ticket inspection”?",
        "answer": "kontrola biletów",
        "why": "kontrola biletów = ticket inspection. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kontrola biletów",
        "options": [
          "rozkład jazdy",
          "kontrola biletów",
          "przystanek"
        ]
      },
      {
        "id": "phase2-word-3-19-card",
        "phrase": "miejsce siedzące",
        "meaning": "seat",
        "cue": "Which Polish expression means “seat”?",
        "answer": "miejsce siedzące",
        "why": "miejsce siedzące = seat. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "miejsce siedzące",
        "options": [
          "miejsce siedzące",
          "przystanek",
          "rozkład jazdy"
        ]
      },
      {
        "id": "phase2-word-3-21-card",
        "phrase": "przesiąść się do tramwaju",
        "meaning": "change to a tram",
        "cue": "Which Polish expression means “change to a tram”?",
        "answer": "przesiąść się do tramwaju",
        "why": "przesiąść się do tramwaju = change to a tram. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przesiąść się do tramwaju",
        "options": [
          "przystanek",
          "rozkład jazdy",
          "przesiąść się do tramwaju"
        ]
      },
      {
        "id": "phase2-word-3-22-card",
        "phrase": "zdążyć na pociąg",
        "meaning": "catch the train in time",
        "cue": "Which Polish expression means “catch the train in time”?",
        "answer": "zdążyć na pociąg",
        "why": "zdążyć na pociąg = catch the train in time. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zdążyć na pociąg",
        "options": [
          "rozkład jazdy",
          "zdążyć na pociąg",
          "przystanek"
        ]
      },
      {
        "id": "phase2-word-3-23-card",
        "phrase": "spóźnić się na autobus",
        "meaning": "miss the bus by being late",
        "cue": "Which Polish expression means “miss the bus by being late”?",
        "answer": "spóźnić się na autobus",
        "why": "spóźnić się na autobus = miss the bus by being late. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "spóźnić się na autobus",
        "options": [
          "spóźnić się na autobus",
          "przystanek",
          "rozkład jazdy"
        ]
      },
      {
        "id": "phase2-word-3-24-card",
        "phrase": "skasować bilet",
        "meaning": "validate a ticket",
        "cue": "Which Polish expression means “validate a ticket”?",
        "answer": "skasować bilet",
        "why": "skasować bilet = validate a ticket. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "skasować bilet",
        "options": [
          "przystanek",
          "rozkład jazdy",
          "skasować bilet"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-4-0",
    "title": "Shopping · 1",
    "goal": "Recall useful words and expressions for shopping.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-4-0-card",
        "phrase": "paragon",
        "meaning": "receipt",
        "cue": "Which Polish expression means “receipt”?",
        "answer": "paragon",
        "why": "paragon = receipt. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "paragon",
        "options": [
          "paragon",
          "faktura",
          "zwrot towaru"
        ]
      },
      {
        "id": "phase2-word-4-1-card",
        "phrase": "faktura",
        "meaning": "invoice",
        "cue": "Which Polish expression means “invoice”?",
        "answer": "faktura",
        "why": "faktura = invoice. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "faktura",
        "options": [
          "paragon",
          "zwrot towaru",
          "faktura"
        ]
      },
      {
        "id": "phase2-word-4-2-card",
        "phrase": "zwrot towaru",
        "meaning": "return of goods",
        "cue": "Which Polish expression means “return of goods”?",
        "answer": "zwrot towaru",
        "why": "zwrot towaru = return of goods. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zwrot towaru",
        "options": [
          "faktura",
          "zwrot towaru",
          "paragon"
        ]
      },
      {
        "id": "phase2-word-4-3-card",
        "phrase": "reklamacja",
        "meaning": "complaint about goods",
        "cue": "Which Polish expression means “complaint about goods”?",
        "answer": "reklamacja",
        "why": "reklamacja = complaint about goods. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "reklamacja",
        "options": [
          "reklamacja",
          "paragon",
          "faktura"
        ]
      },
      {
        "id": "phase2-word-4-4-card",
        "phrase": "gwarancja",
        "meaning": "warranty",
        "cue": "Which Polish expression means “warranty”?",
        "answer": "gwarancja",
        "why": "gwarancja = warranty. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "gwarancja",
        "options": [
          "paragon",
          "faktura",
          "gwarancja"
        ]
      },
      {
        "id": "phase2-word-4-5-card",
        "phrase": "obniżka",
        "meaning": "price reduction",
        "cue": "Which Polish expression means “price reduction”?",
        "answer": "obniżka",
        "why": "obniżka = price reduction. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "obniżka",
        "options": [
          "faktura",
          "obniżka",
          "paragon"
        ]
      },
      {
        "id": "phase2-word-4-6-card",
        "phrase": "promocja",
        "meaning": "special offer",
        "cue": "Which Polish expression means “special offer”?",
        "answer": "promocja",
        "why": "promocja = special offer. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "promocja",
        "options": [
          "promocja",
          "paragon",
          "faktura"
        ]
      },
      {
        "id": "phase2-word-4-7-card",
        "phrase": "przymierzalnia",
        "meaning": "fitting room",
        "cue": "Which Polish expression means “fitting room”?",
        "answer": "przymierzalnia",
        "why": "przymierzalnia = fitting room. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przymierzalnia",
        "options": [
          "paragon",
          "faktura",
          "przymierzalnia"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-4-8",
    "title": "Shopping · 2",
    "goal": "Recall useful words and expressions for shopping.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-4-8-card",
        "phrase": "rozmiar",
        "meaning": "size",
        "cue": "Which Polish expression means “size”?",
        "answer": "rozmiar",
        "why": "rozmiar = size. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "rozmiar",
        "options": [
          "rozmiar",
          "paragon",
          "faktura"
        ]
      },
      {
        "id": "phase2-word-4-9-card",
        "phrase": "kasa samoobsługowa",
        "meaning": "self-checkout",
        "cue": "Which Polish expression means “self-checkout”?",
        "answer": "kasa samoobsługowa",
        "why": "kasa samoobsługowa = self-checkout. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kasa samoobsługowa",
        "options": [
          "paragon",
          "faktura",
          "kasa samoobsługowa"
        ]
      },
      {
        "id": "phase2-word-4-10-card",
        "phrase": "koszyk",
        "meaning": "basket",
        "cue": "Which Polish expression means “basket”?",
        "answer": "koszyk",
        "why": "koszyk = basket. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "koszyk",
        "options": [
          "faktura",
          "koszyk",
          "paragon"
        ]
      },
      {
        "id": "phase2-word-4-11-card",
        "phrase": "wózek sklepowy",
        "meaning": "shopping trolley",
        "cue": "Which Polish expression means “shopping trolley”?",
        "answer": "wózek sklepowy",
        "why": "wózek sklepowy = shopping trolley. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wózek sklepowy",
        "options": [
          "wózek sklepowy",
          "paragon",
          "faktura"
        ]
      },
      {
        "id": "phase2-word-4-12-card",
        "phrase": "gotówka",
        "meaning": "cash",
        "cue": "Which Polish expression means “cash”?",
        "answer": "gotówka",
        "why": "gotówka = cash. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "gotówka",
        "options": [
          "paragon",
          "faktura",
          "gotówka"
        ]
      },
      {
        "id": "phase2-word-4-13-card",
        "phrase": "reszta",
        "meaning": "change from payment",
        "cue": "Which Polish expression means “change from payment”?",
        "answer": "reszta",
        "why": "reszta = change from payment. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "reszta",
        "options": [
          "faktura",
          "reszta",
          "paragon"
        ]
      },
      {
        "id": "phase2-word-4-14-card",
        "phrase": "dostawa",
        "meaning": "delivery",
        "cue": "Which Polish expression means “delivery”?",
        "answer": "dostawa",
        "why": "dostawa = delivery. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "dostawa",
        "options": [
          "dostawa",
          "paragon",
          "faktura"
        ]
      },
      {
        "id": "phase2-word-4-15-card",
        "phrase": "przesyłka",
        "meaning": "parcel",
        "cue": "Which Polish expression means “parcel”?",
        "answer": "przesyłka",
        "why": "przesyłka = parcel. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przesyłka",
        "options": [
          "paragon",
          "faktura",
          "przesyłka"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-4-16",
    "title": "Shopping · 3",
    "goal": "Recall useful words and expressions for shopping.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-4-16-card",
        "phrase": "zamówienie",
        "meaning": "order",
        "cue": "Which Polish expression means “order”?",
        "answer": "zamówienie",
        "why": "zamówienie = order. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zamówienie",
        "options": [
          "zamówienie",
          "paragon",
          "faktura"
        ]
      },
      {
        "id": "phase2-word-4-17-card",
        "phrase": "dostępność",
        "meaning": "availability",
        "cue": "Which Polish expression means “availability”?",
        "answer": "dostępność",
        "why": "dostępność = availability. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "dostępność",
        "options": [
          "paragon",
          "faktura",
          "dostępność"
        ]
      },
      {
        "id": "phase2-word-4-18-card",
        "phrase": "termin ważności",
        "meaning": "expiry date",
        "cue": "Which Polish expression means “expiry date”?",
        "answer": "termin ważności",
        "why": "termin ważności = expiry date. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "termin ważności",
        "options": [
          "faktura",
          "termin ważności",
          "paragon"
        ]
      },
      {
        "id": "phase2-word-4-19-card",
        "phrase": "cena za kilogram",
        "meaning": "price per kilogram",
        "cue": "Which Polish expression means “price per kilogram”?",
        "answer": "cena za kilogram",
        "why": "cena za kilogram = price per kilogram. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "cena za kilogram",
        "options": [
          "cena za kilogram",
          "paragon",
          "faktura"
        ]
      },
      {
        "id": "phase2-word-4-22-card",
        "phrase": "odebrać paczkę",
        "meaning": "collect a parcel",
        "cue": "Which Polish expression means “collect a parcel”?",
        "answer": "odebrać paczkę",
        "why": "odebrać paczkę = collect a parcel. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "odebrać paczkę",
        "options": [
          "paragon",
          "faktura",
          "odebrać paczkę"
        ]
      },
      {
        "id": "phase2-word-4-23-card",
        "phrase": "porównać ceny",
        "meaning": "compare prices",
        "cue": "Which Polish expression means “compare prices”?",
        "answer": "porównać ceny",
        "why": "porównać ceny = compare prices. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "porównać ceny",
        "options": [
          "faktura",
          "porównać ceny",
          "paragon"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-5-0",
    "title": "Education · 1",
    "goal": "Recall useful words and expressions for education.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-5-0-card",
        "phrase": "zajęcia",
        "meaning": "classes",
        "cue": "Which Polish expression means “classes”?",
        "answer": "zajęcia",
        "why": "zajęcia = classes. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zajęcia",
        "options": [
          "zajęcia",
          "wykład",
          "ćwiczenia"
        ]
      },
      {
        "id": "phase2-word-5-1-card",
        "phrase": "wykład",
        "meaning": "lecture",
        "cue": "Which Polish expression means “lecture”?",
        "answer": "wykład",
        "why": "wykład = lecture. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wykład",
        "options": [
          "zajęcia",
          "ćwiczenia",
          "wykład"
        ]
      },
      {
        "id": "phase2-word-5-2-card",
        "phrase": "ćwiczenia",
        "meaning": "exercises",
        "cue": "Which Polish expression means “exercises”?",
        "answer": "ćwiczenia",
        "why": "ćwiczenia = exercises. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ćwiczenia",
        "options": [
          "wykład",
          "ćwiczenia",
          "zajęcia"
        ]
      },
      {
        "id": "phase2-word-5-3-card",
        "phrase": "sprawdzian",
        "meaning": "test",
        "cue": "Which Polish expression means “test”?",
        "answer": "sprawdzian",
        "why": "sprawdzian = test. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "sprawdzian",
        "options": [
          "sprawdzian",
          "zajęcia",
          "wykład"
        ]
      },
      {
        "id": "phase2-word-5-4-card",
        "phrase": "ocena",
        "meaning": "grade",
        "cue": "Which Polish expression means “grade”?",
        "answer": "ocena",
        "why": "ocena = grade. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ocena",
        "options": [
          "zajęcia",
          "wykład",
          "ocena"
        ]
      },
      {
        "id": "phase2-word-5-5-card",
        "phrase": "świadectwo",
        "meaning": "school certificate",
        "cue": "Which Polish expression means “school certificate”?",
        "answer": "świadectwo",
        "why": "świadectwo = school certificate. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "świadectwo",
        "options": [
          "wykład",
          "świadectwo",
          "zajęcia"
        ]
      },
      {
        "id": "phase2-word-5-6-card",
        "phrase": "dyplom",
        "meaning": "diploma",
        "cue": "Which Polish expression means “diploma”?",
        "answer": "dyplom",
        "why": "dyplom = diploma. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "dyplom",
        "options": [
          "dyplom",
          "zajęcia",
          "wykład"
        ]
      },
      {
        "id": "phase2-word-5-7-card",
        "phrase": "stypendium",
        "meaning": "scholarship",
        "cue": "Which Polish expression means “scholarship”?",
        "answer": "stypendium",
        "why": "stypendium = scholarship. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "stypendium",
        "options": [
          "zajęcia",
          "wykład",
          "stypendium"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-5-8",
    "title": "Education · 2",
    "goal": "Recall useful words and expressions for education.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-5-8-card",
        "phrase": "semestr",
        "meaning": "semester",
        "cue": "Which Polish expression means “semester”?",
        "answer": "semestr",
        "why": "semestr = semester. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "semestr",
        "options": [
          "semestr",
          "zajęcia",
          "wykład"
        ]
      },
      {
        "id": "phase2-word-5-9-card",
        "phrase": "kierunek studiów",
        "meaning": "field of study",
        "cue": "Which Polish expression means “field of study”?",
        "answer": "kierunek studiów",
        "why": "kierunek studiów = field of study. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kierunek studiów",
        "options": [
          "zajęcia",
          "wykład",
          "kierunek studiów"
        ]
      },
      {
        "id": "phase2-word-5-10-card",
        "phrase": "uczelnia",
        "meaning": "university",
        "cue": "Which Polish expression means “university”?",
        "answer": "uczelnia",
        "why": "uczelnia = university. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "uczelnia",
        "options": [
          "wykład",
          "uczelnia",
          "zajęcia"
        ]
      },
      {
        "id": "phase2-word-5-11-card",
        "phrase": "biblioteka",
        "meaning": "library",
        "cue": "Which Polish expression means “library”?",
        "answer": "biblioteka",
        "why": "biblioteka = library. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "biblioteka",
        "options": [
          "biblioteka",
          "zajęcia",
          "wykład"
        ]
      },
      {
        "id": "phase2-word-5-12-card",
        "phrase": "czytelnia",
        "meaning": "reading room",
        "cue": "Which Polish expression means “reading room”?",
        "answer": "czytelnia",
        "why": "czytelnia = reading room. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "czytelnia",
        "options": [
          "zajęcia",
          "wykład",
          "czytelnia"
        ]
      },
      {
        "id": "phase2-word-5-13-card",
        "phrase": "podręcznik",
        "meaning": "textbook",
        "cue": "Which Polish expression means “textbook”?",
        "answer": "podręcznik",
        "why": "podręcznik = textbook. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "podręcznik",
        "options": [
          "wykład",
          "podręcznik",
          "zajęcia"
        ]
      },
      {
        "id": "phase2-word-5-14-card",
        "phrase": "zeszyt",
        "meaning": "notebook",
        "cue": "Which Polish expression means “notebook”?",
        "answer": "zeszyt",
        "why": "zeszyt = notebook. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zeszyt",
        "options": [
          "zeszyt",
          "zajęcia",
          "wykład"
        ]
      },
      {
        "id": "phase2-word-5-15-card",
        "phrase": "notatki",
        "meaning": "notes",
        "cue": "Which Polish expression means “notes”?",
        "answer": "notatki",
        "why": "notatki = notes. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "notatki",
        "options": [
          "zajęcia",
          "wykład",
          "notatki"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-5-16",
    "title": "Education · 3",
    "goal": "Recall useful words and expressions for education.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-5-16-card",
        "phrase": "obecność",
        "meaning": "attendance",
        "cue": "Which Polish expression means “attendance”?",
        "answer": "obecność",
        "why": "obecność = attendance. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "obecność",
        "options": [
          "obecność",
          "zajęcia",
          "wykład"
        ]
      },
      {
        "id": "phase2-word-5-17-card",
        "phrase": "nieobecność",
        "meaning": "absence",
        "cue": "Which Polish expression means “absence”?",
        "answer": "nieobecność",
        "why": "nieobecność = absence. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "nieobecność",
        "options": [
          "zajęcia",
          "wykład",
          "nieobecność"
        ]
      },
      {
        "id": "phase2-word-5-18-card",
        "phrase": "zadanie domowe",
        "meaning": "homework",
        "cue": "Which Polish expression means “homework”?",
        "answer": "zadanie domowe",
        "why": "zadanie domowe = homework. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zadanie domowe",
        "options": [
          "wykład",
          "zadanie domowe",
          "zajęcia"
        ]
      },
      {
        "id": "phase2-word-5-19-card",
        "phrase": "wymowa",
        "meaning": "pronunciation",
        "cue": "Which Polish expression means “pronunciation”?",
        "answer": "wymowa",
        "why": "wymowa = pronunciation. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wymowa",
        "options": [
          "wymowa",
          "zajęcia",
          "wykład"
        ]
      },
      {
        "id": "phase2-word-5-22-card",
        "phrase": "zrobić postępy",
        "meaning": "make progress",
        "cue": "Which Polish expression means “make progress”?",
        "answer": "zrobić postępy",
        "why": "zrobić postępy = make progress. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zrobić postępy",
        "options": [
          "zajęcia",
          "wykład",
          "zrobić postępy"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-6-0",
    "title": "Public services · 1",
    "goal": "Recall useful words and expressions for public services.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-6-0-card",
        "phrase": "wniosek",
        "meaning": "application form",
        "cue": "Which Polish expression means “application form”?",
        "answer": "wniosek",
        "why": "wniosek = application form. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wniosek",
        "options": [
          "wniosek",
          "formularz",
          "załącznik"
        ]
      },
      {
        "id": "phase2-word-6-1-card",
        "phrase": "formularz",
        "meaning": "form",
        "cue": "Which Polish expression means “form”?",
        "answer": "formularz",
        "why": "formularz = form. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "formularz",
        "options": [
          "wniosek",
          "załącznik",
          "formularz"
        ]
      },
      {
        "id": "phase2-word-6-2-card",
        "phrase": "załącznik",
        "meaning": "attachment",
        "cue": "Which Polish expression means “attachment”?",
        "answer": "załącznik",
        "why": "załącznik = attachment. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "załącznik",
        "options": [
          "formularz",
          "załącznik",
          "wniosek"
        ]
      },
      {
        "id": "phase2-word-6-3-card",
        "phrase": "podpis",
        "meaning": "signature",
        "cue": "Which Polish expression means “signature”?",
        "answer": "podpis",
        "why": "podpis = signature. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "podpis",
        "options": [
          "podpis",
          "wniosek",
          "formularz"
        ]
      },
      {
        "id": "phase2-word-6-4-card",
        "phrase": "pieczątka",
        "meaning": "stamp",
        "cue": "Which Polish expression means “stamp”?",
        "answer": "pieczątka",
        "why": "pieczątka = stamp. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "pieczątka",
        "options": [
          "wniosek",
          "formularz",
          "pieczątka"
        ]
      },
      {
        "id": "phase2-word-6-5-card",
        "phrase": "dowód osobisty",
        "meaning": "identity card",
        "cue": "Which Polish expression means “identity card”?",
        "answer": "dowód osobisty",
        "why": "dowód osobisty = identity card. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "dowód osobisty",
        "options": [
          "formularz",
          "dowód osobisty",
          "wniosek"
        ]
      },
      {
        "id": "phase2-word-6-6-card",
        "phrase": "paszport",
        "meaning": "passport",
        "cue": "Which Polish expression means “passport”?",
        "answer": "paszport",
        "why": "paszport = passport. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "paszport",
        "options": [
          "paszport",
          "wniosek",
          "formularz"
        ]
      },
      {
        "id": "phase2-word-6-7-card",
        "phrase": "adres zamieszkania",
        "meaning": "residential address",
        "cue": "Which Polish expression means “residential address”?",
        "answer": "adres zamieszkania",
        "why": "adres zamieszkania = residential address. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "adres zamieszkania",
        "options": [
          "wniosek",
          "formularz",
          "adres zamieszkania"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-6-8",
    "title": "Public services · 2",
    "goal": "Recall useful words and expressions for public services.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-6-8-card",
        "phrase": "urząd miasta",
        "meaning": "city office",
        "cue": "Which Polish expression means “city office”?",
        "answer": "urząd miasta",
        "why": "urząd miasta = city office. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "urząd miasta",
        "options": [
          "urząd miasta",
          "wniosek",
          "formularz"
        ]
      },
      {
        "id": "phase2-word-6-9-card",
        "phrase": "urzędnik",
        "meaning": "official",
        "cue": "Which Polish expression means “official”?",
        "answer": "urzędnik",
        "why": "urzędnik = official. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "urzędnik",
        "options": [
          "wniosek",
          "formularz",
          "urzędnik"
        ]
      },
      {
        "id": "phase2-word-6-10-card",
        "phrase": "kolejka",
        "meaning": "queue",
        "cue": "Which Polish expression means “queue”?",
        "answer": "kolejka",
        "why": "kolejka = queue. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kolejka",
        "options": [
          "formularz",
          "kolejka",
          "wniosek"
        ]
      },
      {
        "id": "phase2-word-6-11-card",
        "phrase": "okienko",
        "meaning": "service counter",
        "cue": "Which Polish expression means “service counter”?",
        "answer": "okienko",
        "why": "okienko = service counter. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "okienko",
        "options": [
          "okienko",
          "wniosek",
          "formularz"
        ]
      },
      {
        "id": "phase2-word-6-12-card",
        "phrase": "potwierdzenie",
        "meaning": "confirmation",
        "cue": "Which Polish expression means “confirmation”?",
        "answer": "potwierdzenie",
        "why": "potwierdzenie = confirmation. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "potwierdzenie",
        "options": [
          "wniosek",
          "formularz",
          "potwierdzenie"
        ]
      },
      {
        "id": "phase2-word-6-13-card",
        "phrase": "opłata",
        "meaning": "fee",
        "cue": "Which Polish expression means “fee”?",
        "answer": "opłata",
        "why": "opłata = fee. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "opłata",
        "options": [
          "formularz",
          "opłata",
          "wniosek"
        ]
      },
      {
        "id": "phase2-word-6-14-card",
        "phrase": "termin składania wniosków",
        "meaning": "application deadline",
        "cue": "Which Polish expression means “application deadline”?",
        "answer": "termin składania wniosków",
        "why": "termin składania wniosków = application deadline. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "termin składania wniosków",
        "options": [
          "termin składania wniosków",
          "wniosek",
          "formularz"
        ]
      },
      {
        "id": "phase2-word-6-15-card",
        "phrase": "kopia dokumentu",
        "meaning": "copy of a document",
        "cue": "Which Polish expression means “copy of a document”?",
        "answer": "kopia dokumentu",
        "why": "kopia dokumentu = copy of a document. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kopia dokumentu",
        "options": [
          "wniosek",
          "formularz",
          "kopia dokumentu"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-6-16",
    "title": "Public services · 3",
    "goal": "Recall useful words and expressions for public services.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-6-16-card",
        "phrase": "oryginał",
        "meaning": "original document",
        "cue": "Which Polish expression means “original document”?",
        "answer": "oryginał",
        "why": "oryginał = original document. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "oryginał",
        "options": [
          "oryginał",
          "wniosek",
          "formularz"
        ]
      },
      {
        "id": "phase2-word-6-17-card",
        "phrase": "pełnomocnictwo",
        "meaning": "power of attorney",
        "cue": "Which Polish expression means “power of attorney”?",
        "answer": "pełnomocnictwo",
        "why": "pełnomocnictwo = power of attorney. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "pełnomocnictwo",
        "options": [
          "wniosek",
          "formularz",
          "pełnomocnictwo"
        ]
      },
      {
        "id": "phase2-word-6-18-card",
        "phrase": "zaświadczenie",
        "meaning": "official certificate",
        "cue": "Which Polish expression means “official certificate”?",
        "answer": "zaświadczenie",
        "why": "zaświadczenie = official certificate. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zaświadczenie",
        "options": [
          "formularz",
          "zaświadczenie",
          "wniosek"
        ]
      },
      {
        "id": "phase2-word-6-19-card",
        "phrase": "decyzja",
        "meaning": "decision",
        "cue": "Which Polish expression means “decision”?",
        "answer": "decyzja",
        "why": "decyzja = decision. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "decyzja",
        "options": [
          "decyzja",
          "wniosek",
          "formularz"
        ]
      },
      {
        "id": "phase2-word-6-20-card",
        "phrase": "wypełnić formularz",
        "meaning": "fill in a form",
        "cue": "Which Polish expression means “fill in a form”?",
        "answer": "wypełnić formularz",
        "why": "wypełnić formularz = fill in a form. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wypełnić formularz",
        "options": [
          "wniosek",
          "formularz",
          "wypełnić formularz"
        ]
      },
      {
        "id": "phase2-word-6-21-card",
        "phrase": "okazać dokument",
        "meaning": "show a document",
        "cue": "Which Polish expression means “show a document”?",
        "answer": "okazać dokument",
        "why": "okazać dokument = show a document. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "okazać dokument",
        "options": [
          "formularz",
          "okazać dokument",
          "wniosek"
        ]
      },
      {
        "id": "phase2-word-6-22-card",
        "phrase": "uiścić opłatę",
        "meaning": "pay a fee",
        "cue": "Which Polish expression means “pay a fee”?",
        "answer": "uiścić opłatę",
        "why": "uiścić opłatę = pay a fee. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "uiścić opłatę",
        "options": [
          "uiścić opłatę",
          "wniosek",
          "formularz"
        ]
      },
      {
        "id": "phase2-word-6-23-card",
        "phrase": "odebrać zaświadczenie",
        "meaning": "collect a certificate",
        "cue": "Which Polish expression means “collect a certificate”?",
        "answer": "odebrać zaświadczenie",
        "why": "odebrać zaświadczenie = collect a certificate. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "odebrać zaświadczenie",
        "options": [
          "wniosek",
          "formularz",
          "odebrać zaświadczenie"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-6-24",
    "title": "Public services · 4",
    "goal": "Recall useful words and expressions for public services.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-6-24-card",
        "phrase": "zarezerwować termin",
        "meaning": "reserve an appointment",
        "cue": "Which Polish expression means “reserve an appointment”?",
        "answer": "zarezerwować termin",
        "why": "zarezerwować termin = reserve an appointment. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zarezerwować termin",
        "options": [
          "zarezerwować termin",
          "wniosek",
          "formularz"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-7-0",
    "title": "Food · 1",
    "goal": "Recall useful words and expressions for food.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-7-0-card",
        "phrase": "śniadanie",
        "meaning": "breakfast",
        "cue": "Which Polish expression means “breakfast”?",
        "answer": "śniadanie",
        "why": "śniadanie = breakfast. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "śniadanie",
        "options": [
          "śniadanie",
          "obiad",
          "kolacja"
        ]
      },
      {
        "id": "phase2-word-7-1-card",
        "phrase": "obiad",
        "meaning": "main midday meal",
        "cue": "Which Polish expression means “main midday meal”?",
        "answer": "obiad",
        "why": "obiad = main midday meal. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "obiad",
        "options": [
          "śniadanie",
          "kolacja",
          "obiad"
        ]
      },
      {
        "id": "phase2-word-7-2-card",
        "phrase": "kolacja",
        "meaning": "evening meal",
        "cue": "Which Polish expression means “evening meal”?",
        "answer": "kolacja",
        "why": "kolacja = evening meal. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kolacja",
        "options": [
          "obiad",
          "kolacja",
          "śniadanie"
        ]
      },
      {
        "id": "phase2-word-7-3-card",
        "phrase": "przekąska",
        "meaning": "snack",
        "cue": "Which Polish expression means “snack”?",
        "answer": "przekąska",
        "why": "przekąska = snack. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przekąska",
        "options": [
          "przekąska",
          "śniadanie",
          "obiad"
        ]
      },
      {
        "id": "phase2-word-7-4-card",
        "phrase": "składnik",
        "meaning": "ingredient",
        "cue": "Which Polish expression means “ingredient”?",
        "answer": "składnik",
        "why": "składnik = ingredient. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "składnik",
        "options": [
          "śniadanie",
          "obiad",
          "składnik"
        ]
      },
      {
        "id": "phase2-word-7-5-card",
        "phrase": "przepis kulinarny",
        "meaning": "recipe",
        "cue": "Which Polish expression means “recipe”?",
        "answer": "przepis kulinarny",
        "why": "przepis kulinarny = recipe. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przepis kulinarny",
        "options": [
          "obiad",
          "przepis kulinarny",
          "śniadanie"
        ]
      },
      {
        "id": "phase2-word-7-6-card",
        "phrase": "mąka",
        "meaning": "flour",
        "cue": "Which Polish expression means “flour”?",
        "answer": "mąka",
        "why": "mąka = flour. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "mąka",
        "options": [
          "mąka",
          "śniadanie",
          "obiad"
        ]
      },
      {
        "id": "phase2-word-7-7-card",
        "phrase": "drożdże",
        "meaning": "yeast",
        "cue": "Which Polish expression means “yeast”?",
        "answer": "drożdże",
        "why": "drożdże = yeast. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "drożdże",
        "options": [
          "śniadanie",
          "obiad",
          "drożdże"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-7-8",
    "title": "Food · 2",
    "goal": "Recall useful words and expressions for food.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-7-8-card",
        "phrase": "kasza",
        "meaning": "groats",
        "cue": "Which Polish expression means “groats”?",
        "answer": "kasza",
        "why": "kasza = groats. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kasza",
        "options": [
          "kasza",
          "śniadanie",
          "obiad"
        ]
      },
      {
        "id": "phase2-word-7-9-card",
        "phrase": "twaróg",
        "meaning": "curd cheese",
        "cue": "Which Polish expression means “curd cheese”?",
        "answer": "twaróg",
        "why": "twaróg = curd cheese. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "twaróg",
        "options": [
          "śniadanie",
          "obiad",
          "twaróg"
        ]
      },
      {
        "id": "phase2-word-7-10-card",
        "phrase": "śmietana",
        "meaning": "cream",
        "cue": "Which Polish expression means “cream”?",
        "answer": "śmietana",
        "why": "śmietana = cream. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "śmietana",
        "options": [
          "obiad",
          "śmietana",
          "śniadanie"
        ]
      },
      {
        "id": "phase2-word-7-11-card",
        "phrase": "ogórek",
        "meaning": "cucumber",
        "cue": "Which Polish expression means “cucumber”?",
        "answer": "ogórek",
        "why": "ogórek = cucumber. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ogórek",
        "options": [
          "ogórek",
          "śniadanie",
          "obiad"
        ]
      },
      {
        "id": "phase2-word-7-12-card",
        "phrase": "burak",
        "meaning": "beetroot",
        "cue": "Which Polish expression means “beetroot”?",
        "answer": "burak",
        "why": "burak = beetroot. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "burak",
        "options": [
          "śniadanie",
          "obiad",
          "burak"
        ]
      },
      {
        "id": "phase2-word-7-13-card",
        "phrase": "kapusta",
        "meaning": "cabbage",
        "cue": "Which Polish expression means “cabbage”?",
        "answer": "kapusta",
        "why": "kapusta = cabbage. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kapusta",
        "options": [
          "obiad",
          "kapusta",
          "śniadanie"
        ]
      },
      {
        "id": "phase2-word-7-14-card",
        "phrase": "soczewica",
        "meaning": "lentils",
        "cue": "Which Polish expression means “lentils”?",
        "answer": "soczewica",
        "why": "soczewica = lentils. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "soczewica",
        "options": [
          "soczewica",
          "śniadanie",
          "obiad"
        ]
      },
      {
        "id": "phase2-word-7-15-card",
        "phrase": "przyprawa",
        "meaning": "seasoning",
        "cue": "Which Polish expression means “seasoning”?",
        "answer": "przyprawa",
        "why": "przyprawa = seasoning. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przyprawa",
        "options": [
          "śniadanie",
          "obiad",
          "przyprawa"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-7-16",
    "title": "Food · 3",
    "goal": "Recall useful words and expressions for food.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-7-16-card",
        "phrase": "piekarnik",
        "meaning": "oven",
        "cue": "Which Polish expression means “oven”?",
        "answer": "piekarnik",
        "why": "piekarnik = oven. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "piekarnik",
        "options": [
          "piekarnik",
          "śniadanie",
          "obiad"
        ]
      },
      {
        "id": "phase2-word-7-17-card",
        "phrase": "patelnia",
        "meaning": "frying pan",
        "cue": "Which Polish expression means “frying pan”?",
        "answer": "patelnia",
        "why": "patelnia = frying pan. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "patelnia",
        "options": [
          "śniadanie",
          "obiad",
          "patelnia"
        ]
      },
      {
        "id": "phase2-word-7-18-card",
        "phrase": "garnek",
        "meaning": "cooking pot",
        "cue": "Which Polish expression means “cooking pot”?",
        "answer": "garnek",
        "why": "garnek = cooking pot. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "garnek",
        "options": [
          "obiad",
          "garnek",
          "śniadanie"
        ]
      },
      {
        "id": "phase2-word-7-19-card",
        "phrase": "porcja",
        "meaning": "portion",
        "cue": "Which Polish expression means “portion”?",
        "answer": "porcja",
        "why": "porcja = portion. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "porcja",
        "options": [
          "porcja",
          "śniadanie",
          "obiad"
        ]
      },
      {
        "id": "phase2-word-7-20-card",
        "phrase": "pokroić warzywa",
        "meaning": "cut vegetables",
        "cue": "Which Polish expression means “cut vegetables”?",
        "answer": "pokroić warzywa",
        "why": "pokroić warzywa = cut vegetables. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "pokroić warzywa",
        "options": [
          "śniadanie",
          "obiad",
          "pokroić warzywa"
        ]
      },
      {
        "id": "phase2-word-7-21-card",
        "phrase": "zagotować wodę",
        "meaning": "bring water to a boil",
        "cue": "Which Polish expression means “bring water to a boil”?",
        "answer": "zagotować wodę",
        "why": "zagotować wodę = bring water to a boil. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zagotować wodę",
        "options": [
          "obiad",
          "zagotować wodę",
          "śniadanie"
        ]
      },
      {
        "id": "phase2-word-7-22-card",
        "phrase": "upiec ciasto",
        "meaning": "bake a cake",
        "cue": "Which Polish expression means “bake a cake”?",
        "answer": "upiec ciasto",
        "why": "upiec ciasto = bake a cake. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "upiec ciasto",
        "options": [
          "upiec ciasto",
          "śniadanie",
          "obiad"
        ]
      },
      {
        "id": "phase2-word-7-23-card",
        "phrase": "doprawić zupę",
        "meaning": "season soup",
        "cue": "Which Polish expression means “season soup”?",
        "answer": "doprawić zupę",
        "why": "doprawić zupę = season soup. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "doprawić zupę",
        "options": [
          "śniadanie",
          "obiad",
          "doprawić zupę"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-7-24",
    "title": "Food · 4",
    "goal": "Recall useful words and expressions for food.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-7-24-card",
        "phrase": "zamówić danie",
        "meaning": "order a dish",
        "cue": "Which Polish expression means “order a dish”?",
        "answer": "zamówić danie",
        "why": "zamówić danie = order a dish. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zamówić danie",
        "options": [
          "zamówić danie",
          "śniadanie",
          "obiad"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-8-0",
    "title": "Relationships · 1",
    "goal": "Recall useful words and expressions for relationships.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-8-0-card",
        "phrase": "znajomy",
        "meaning": "acquaintance",
        "cue": "Which Polish expression means “acquaintance”?",
        "answer": "znajomy",
        "why": "znajomy = acquaintance. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "znajomy",
        "options": [
          "znajomy",
          "sąsiad",
          "narzeczony"
        ]
      },
      {
        "id": "phase2-word-8-1-card",
        "phrase": "sąsiad",
        "meaning": "neighbour",
        "cue": "Which Polish expression means “neighbour”?",
        "answer": "sąsiad",
        "why": "sąsiad = neighbour. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "sąsiad",
        "options": [
          "znajomy",
          "narzeczony",
          "sąsiad"
        ]
      },
      {
        "id": "phase2-word-8-2-card",
        "phrase": "narzeczony",
        "meaning": "fiancé",
        "cue": "Which Polish expression means “fiancé”?",
        "answer": "narzeczony",
        "why": "narzeczony = fiancé. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "narzeczony",
        "options": [
          "sąsiad",
          "narzeczony",
          "znajomy"
        ]
      },
      {
        "id": "phase2-word-8-3-card",
        "phrase": "małżonek",
        "meaning": "spouse",
        "cue": "Which Polish expression means “spouse”?",
        "answer": "małżonek",
        "why": "małżonek = spouse. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "małżonek",
        "options": [
          "małżonek",
          "znajomy",
          "sąsiad"
        ]
      },
      {
        "id": "phase2-word-8-4-card",
        "phrase": "krewny",
        "meaning": "relative",
        "cue": "Which Polish expression means “relative”?",
        "answer": "krewny",
        "why": "krewny = relative. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "krewny",
        "options": [
          "znajomy",
          "sąsiad",
          "krewny"
        ]
      },
      {
        "id": "phase2-word-8-5-card",
        "phrase": "wnuk",
        "meaning": "grandson",
        "cue": "Which Polish expression means “grandson”?",
        "answer": "wnuk",
        "why": "wnuk = grandson. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wnuk",
        "options": [
          "sąsiad",
          "wnuk",
          "znajomy"
        ]
      },
      {
        "id": "phase2-word-8-6-card",
        "phrase": "wnuczka",
        "meaning": "granddaughter",
        "cue": "Which Polish expression means “granddaughter”?",
        "answer": "wnuczka",
        "why": "wnuczka = granddaughter. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wnuczka",
        "options": [
          "wnuczka",
          "znajomy",
          "sąsiad"
        ]
      },
      {
        "id": "phase2-word-8-7-card",
        "phrase": "rodzeństwo",
        "meaning": "siblings",
        "cue": "Which Polish expression means “siblings”?",
        "answer": "rodzeństwo",
        "why": "rodzeństwo = siblings. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "rodzeństwo",
        "options": [
          "znajomy",
          "sąsiad",
          "rodzeństwo"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-8-8",
    "title": "Relationships · 2",
    "goal": "Recall useful words and expressions for relationships.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-8-8-card",
        "phrase": "przyjaźń",
        "meaning": "friendship",
        "cue": "Which Polish expression means “friendship”?",
        "answer": "przyjaźń",
        "why": "przyjaźń = friendship. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przyjaźń",
        "options": [
          "przyjaźń",
          "znajomy",
          "sąsiad"
        ]
      },
      {
        "id": "phase2-word-8-9-card",
        "phrase": "zaufanie",
        "meaning": "trust",
        "cue": "Which Polish expression means “trust”?",
        "answer": "zaufanie",
        "why": "zaufanie = trust. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zaufanie",
        "options": [
          "znajomy",
          "sąsiad",
          "zaufanie"
        ]
      },
      {
        "id": "phase2-word-8-10-card",
        "phrase": "wsparcie",
        "meaning": "support",
        "cue": "Which Polish expression means “support”?",
        "answer": "wsparcie",
        "why": "wsparcie = support. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wsparcie",
        "options": [
          "sąsiad",
          "wsparcie",
          "znajomy"
        ]
      },
      {
        "id": "phase2-word-8-11-card",
        "phrase": "kłótnia",
        "meaning": "argument",
        "cue": "Which Polish expression means “argument”?",
        "answer": "kłótnia",
        "why": "kłótnia = argument. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kłótnia",
        "options": [
          "kłótnia",
          "znajomy",
          "sąsiad"
        ]
      },
      {
        "id": "phase2-word-8-12-card",
        "phrase": "zgoda",
        "meaning": "agreement",
        "cue": "Which Polish expression means “agreement”?",
        "answer": "zgoda",
        "why": "zgoda = agreement. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zgoda",
        "options": [
          "znajomy",
          "sąsiad",
          "zgoda"
        ]
      },
      {
        "id": "phase2-word-8-13-card",
        "phrase": "kompromis",
        "meaning": "compromise",
        "cue": "Which Polish expression means “compromise”?",
        "answer": "kompromis",
        "why": "kompromis = compromise. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kompromis",
        "options": [
          "sąsiad",
          "kompromis",
          "znajomy"
        ]
      },
      {
        "id": "phase2-word-8-14-card",
        "phrase": "spotkanie rodzinne",
        "meaning": "family gathering",
        "cue": "Which Polish expression means “family gathering”?",
        "answer": "spotkanie rodzinne",
        "why": "spotkanie rodzinne = family gathering. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "spotkanie rodzinne",
        "options": [
          "spotkanie rodzinne",
          "znajomy",
          "sąsiad"
        ]
      },
      {
        "id": "phase2-word-8-15-card",
        "phrase": "wspomnienie",
        "meaning": "memory",
        "cue": "Which Polish expression means “memory”?",
        "answer": "wspomnienie",
        "why": "wspomnienie = memory. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wspomnienie",
        "options": [
          "znajomy",
          "sąsiad",
          "wspomnienie"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-8-16",
    "title": "Relationships · 3",
    "goal": "Recall useful words and expressions for relationships.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-8-16-card",
        "phrase": "tęsknota",
        "meaning": "longing",
        "cue": "Which Polish expression means “longing”?",
        "answer": "tęsknota",
        "why": "tęsknota = longing. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "tęsknota",
        "options": [
          "tęsknota",
          "znajomy",
          "sąsiad"
        ]
      },
      {
        "id": "phase2-word-8-17-card",
        "phrase": "uprzejmość",
        "meaning": "politeness",
        "cue": "Which Polish expression means “politeness”?",
        "answer": "uprzejmość",
        "why": "uprzejmość = politeness. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "uprzejmość",
        "options": [
          "znajomy",
          "sąsiad",
          "uprzejmość"
        ]
      },
      {
        "id": "phase2-word-8-18-card",
        "phrase": "cierpliwość",
        "meaning": "patience",
        "cue": "Which Polish expression means “patience”?",
        "answer": "cierpliwość",
        "why": "cierpliwość = patience. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "cierpliwość",
        "options": [
          "sąsiad",
          "cierpliwość",
          "znajomy"
        ]
      },
      {
        "id": "phase2-word-8-19-card",
        "phrase": "wdzięczność",
        "meaning": "gratitude",
        "cue": "Which Polish expression means “gratitude”?",
        "answer": "wdzięczność",
        "why": "wdzięczność = gratitude. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wdzięczność",
        "options": [
          "wdzięczność",
          "znajomy",
          "sąsiad"
        ]
      },
      {
        "id": "phase2-word-8-21-card",
        "phrase": "pogodzić się z kimś",
        "meaning": "make up with someone",
        "cue": "Which Polish expression means “make up with someone”?",
        "answer": "pogodzić się z kimś",
        "why": "pogodzić się z kimś = make up with someone. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "pogodzić się z kimś",
        "options": [
          "znajomy",
          "sąsiad",
          "pogodzić się z kimś"
        ]
      },
      {
        "id": "phase2-word-8-22-card",
        "phrase": "okazać szacunek",
        "meaning": "show respect",
        "cue": "Which Polish expression means “show respect”?",
        "answer": "okazać szacunek",
        "why": "okazać szacunek = show respect. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "okazać szacunek",
        "options": [
          "sąsiad",
          "okazać szacunek",
          "znajomy"
        ]
      },
      {
        "id": "phase2-word-8-24-card",
        "phrase": "przeprosić za spóźnienie",
        "meaning": "apologise for being late",
        "cue": "Which Polish expression means “apologise for being late”?",
        "answer": "przeprosić za spóźnienie",
        "why": "przeprosić za spóźnienie = apologise for being late. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przeprosić za spóźnienie",
        "options": [
          "przeprosić za spóźnienie",
          "znajomy",
          "sąsiad"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-9-0",
    "title": "Environment · 1",
    "goal": "Recall useful words and expressions for environment.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-9-0-card",
        "phrase": "odpady",
        "meaning": "waste",
        "cue": "Which Polish expression means “waste”?",
        "answer": "odpady",
        "why": "odpady = waste. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "odpady",
        "options": [
          "odpady",
          "śmieci",
          "pojemnik"
        ]
      },
      {
        "id": "phase2-word-9-1-card",
        "phrase": "śmieci",
        "meaning": "rubbish",
        "cue": "Which Polish expression means “rubbish”?",
        "answer": "śmieci",
        "why": "śmieci = rubbish. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "śmieci",
        "options": [
          "odpady",
          "pojemnik",
          "śmieci"
        ]
      },
      {
        "id": "phase2-word-9-2-card",
        "phrase": "pojemnik",
        "meaning": "container",
        "cue": "Which Polish expression means “container”?",
        "answer": "pojemnik",
        "why": "pojemnik = container. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "pojemnik",
        "options": [
          "śmieci",
          "pojemnik",
          "odpady"
        ]
      },
      {
        "id": "phase2-word-9-3-card",
        "phrase": "surowce wtórne",
        "meaning": "recyclable materials",
        "cue": "Which Polish expression means “recyclable materials”?",
        "answer": "surowce wtórne",
        "why": "surowce wtórne = recyclable materials. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "surowce wtórne",
        "options": [
          "surowce wtórne",
          "odpady",
          "śmieci"
        ]
      },
      {
        "id": "phase2-word-9-4-card",
        "phrase": "zanieczyszczenie",
        "meaning": "pollution",
        "cue": "Which Polish expression means “pollution”?",
        "answer": "zanieczyszczenie",
        "why": "zanieczyszczenie = pollution. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zanieczyszczenie",
        "options": [
          "odpady",
          "śmieci",
          "zanieczyszczenie"
        ]
      },
      {
        "id": "phase2-word-9-5-card",
        "phrase": "powietrze",
        "meaning": "air",
        "cue": "Which Polish expression means “air”?",
        "answer": "powietrze",
        "why": "powietrze = air. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "powietrze",
        "options": [
          "śmieci",
          "powietrze",
          "odpady"
        ]
      },
      {
        "id": "phase2-word-9-6-card",
        "phrase": "susza",
        "meaning": "drought",
        "cue": "Which Polish expression means “drought”?",
        "answer": "susza",
        "why": "susza = drought. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "susza",
        "options": [
          "susza",
          "odpady",
          "śmieci"
        ]
      },
      {
        "id": "phase2-word-9-7-card",
        "phrase": "powódź",
        "meaning": "flood",
        "cue": "Which Polish expression means “flood”?",
        "answer": "powódź",
        "why": "powódź = flood. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "powódź",
        "options": [
          "odpady",
          "śmieci",
          "powódź"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-9-8",
    "title": "Environment · 2",
    "goal": "Recall useful words and expressions for environment.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-9-8-card",
        "phrase": "burza",
        "meaning": "storm",
        "cue": "Which Polish expression means “storm”?",
        "answer": "burza",
        "why": "burza = storm. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "burza",
        "options": [
          "burza",
          "odpady",
          "śmieci"
        ]
      },
      {
        "id": "phase2-word-9-9-card",
        "phrase": "upał",
        "meaning": "heatwave",
        "cue": "Which Polish expression means “heatwave”?",
        "answer": "upał",
        "why": "upał = heatwave. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "upał",
        "options": [
          "odpady",
          "śmieci",
          "upał"
        ]
      },
      {
        "id": "phase2-word-9-10-card",
        "phrase": "mróz",
        "meaning": "frost",
        "cue": "Which Polish expression means “frost”?",
        "answer": "mróz",
        "why": "mróz = frost. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "mróz",
        "options": [
          "śmieci",
          "mróz",
          "odpady"
        ]
      },
      {
        "id": "phase2-word-9-11-card",
        "phrase": "opady",
        "meaning": "precipitation",
        "cue": "Which Polish expression means “precipitation”?",
        "answer": "opady",
        "why": "opady = precipitation. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "opady",
        "options": [
          "opady",
          "odpady",
          "śmieci"
        ]
      },
      {
        "id": "phase2-word-9-12-card",
        "phrase": "prognoza pogody",
        "meaning": "weather forecast",
        "cue": "Which Polish expression means “weather forecast”?",
        "answer": "prognoza pogody",
        "why": "prognoza pogody = weather forecast. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "prognoza pogody",
        "options": [
          "odpady",
          "śmieci",
          "prognoza pogody"
        ]
      },
      {
        "id": "phase2-word-9-13-card",
        "phrase": "oszczędność energii",
        "meaning": "energy saving",
        "cue": "Which Polish expression means “energy saving”?",
        "answer": "oszczędność energii",
        "why": "oszczędność energii = energy saving. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "oszczędność energii",
        "options": [
          "śmieci",
          "oszczędność energii",
          "odpady"
        ]
      },
      {
        "id": "phase2-word-9-14-card",
        "phrase": "odnawialne źródła energii",
        "meaning": "renewable energy sources",
        "cue": "Which Polish expression means “renewable energy sources”?",
        "answer": "odnawialne źródła energii",
        "why": "odnawialne źródła energii = renewable energy sources. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "odnawialne źródła energii",
        "options": [
          "odnawialne źródła energii",
          "odpady",
          "śmieci"
        ]
      },
      {
        "id": "phase2-word-9-15-card",
        "phrase": "las",
        "meaning": "forest",
        "cue": "Which Polish expression means “forest”?",
        "answer": "las",
        "why": "las = forest. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "las",
        "options": [
          "odpady",
          "śmieci",
          "las"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-9-16",
    "title": "Environment · 3",
    "goal": "Recall useful words and expressions for environment.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-9-16-card",
        "phrase": "jezioro",
        "meaning": "lake",
        "cue": "Which Polish expression means “lake”?",
        "answer": "jezioro",
        "why": "jezioro = lake. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "jezioro",
        "options": [
          "jezioro",
          "odpady",
          "śmieci"
        ]
      },
      {
        "id": "phase2-word-9-17-card",
        "phrase": "rzeka",
        "meaning": "river",
        "cue": "Which Polish expression means “river”?",
        "answer": "rzeka",
        "why": "rzeka = river. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "rzeka",
        "options": [
          "odpady",
          "śmieci",
          "rzeka"
        ]
      },
      {
        "id": "phase2-word-9-18-card",
        "phrase": "gatunek",
        "meaning": "species",
        "cue": "Which Polish expression means “species”?",
        "answer": "gatunek",
        "why": "gatunek = species. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "gatunek",
        "options": [
          "śmieci",
          "gatunek",
          "odpady"
        ]
      },
      {
        "id": "phase2-word-9-19-card",
        "phrase": "ochrona przyrody",
        "meaning": "nature conservation",
        "cue": "Which Polish expression means “nature conservation”?",
        "answer": "ochrona przyrody",
        "why": "ochrona przyrody = nature conservation. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ochrona przyrody",
        "options": [
          "ochrona przyrody",
          "odpady",
          "śmieci"
        ]
      },
      {
        "id": "phase2-word-9-23-card",
        "phrase": "ograniczyć zużycie",
        "meaning": "reduce consumption",
        "cue": "Which Polish expression means “reduce consumption”?",
        "answer": "ograniczyć zużycie",
        "why": "ograniczyć zużycie = reduce consumption. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ograniczyć zużycie",
        "options": [
          "odpady",
          "śmieci",
          "ograniczyć zużycie"
        ]
      },
      {
        "id": "phase2-word-9-24-card",
        "phrase": "dbać o środowisko",
        "meaning": "care for the environment",
        "cue": "Which Polish expression means “care for the environment”?",
        "answer": "dbać o środowisko",
        "why": "dbać o środowisko = care for the environment. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "dbać o środowisko",
        "options": [
          "śmieci",
          "dbać o środowisko",
          "odpady"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-10-0",
    "title": "Technology · 1",
    "goal": "Recall useful words and expressions for technology.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-10-0-card",
        "phrase": "hasło",
        "meaning": "password",
        "cue": "Which Polish expression means “password”?",
        "answer": "hasło",
        "why": "hasło = password. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "hasło",
        "options": [
          "hasło",
          "login",
          "ekran"
        ]
      },
      {
        "id": "phase2-word-10-1-card",
        "phrase": "login",
        "meaning": "login name",
        "cue": "Which Polish expression means “login name”?",
        "answer": "login",
        "why": "login = login name. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "login",
        "options": [
          "hasło",
          "ekran",
          "login"
        ]
      },
      {
        "id": "phase2-word-10-2-card",
        "phrase": "ekran",
        "meaning": "screen",
        "cue": "Which Polish expression means “screen”?",
        "answer": "ekran",
        "why": "ekran = screen. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ekran",
        "options": [
          "login",
          "ekran",
          "hasło"
        ]
      },
      {
        "id": "phase2-word-10-3-card",
        "phrase": "klawiatura",
        "meaning": "keyboard",
        "cue": "Which Polish expression means “keyboard”?",
        "answer": "klawiatura",
        "why": "klawiatura = keyboard. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "klawiatura",
        "options": [
          "klawiatura",
          "hasło",
          "login"
        ]
      },
      {
        "id": "phase2-word-10-4-card",
        "phrase": "ładowarka",
        "meaning": "charger",
        "cue": "Which Polish expression means “charger”?",
        "answer": "ładowarka",
        "why": "ładowarka = charger. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ładowarka",
        "options": [
          "hasło",
          "login",
          "ładowarka"
        ]
      },
      {
        "id": "phase2-word-10-5-card",
        "phrase": "bateria",
        "meaning": "battery",
        "cue": "Which Polish expression means “battery”?",
        "answer": "bateria",
        "why": "bateria = battery. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "bateria",
        "options": [
          "login",
          "bateria",
          "hasło"
        ]
      },
      {
        "id": "phase2-word-10-6-card",
        "phrase": "plik",
        "meaning": "file",
        "cue": "Which Polish expression means “file”?",
        "answer": "plik",
        "why": "plik = file. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "plik",
        "options": [
          "plik",
          "hasło",
          "login"
        ]
      },
      {
        "id": "phase2-word-10-7-card",
        "phrase": "folder",
        "meaning": "folder",
        "cue": "Which Polish expression means “folder”?",
        "answer": "folder",
        "why": "folder = folder. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "folder",
        "options": [
          "hasło",
          "login",
          "folder"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-10-8",
    "title": "Technology · 2",
    "goal": "Recall useful words and expressions for technology.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-10-8-card",
        "phrase": "przeglądarka",
        "meaning": "browser",
        "cue": "Which Polish expression means “browser”?",
        "answer": "przeglądarka",
        "why": "przeglądarka = browser. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przeglądarka",
        "options": [
          "przeglądarka",
          "hasło",
          "login"
        ]
      },
      {
        "id": "phase2-word-10-9-card",
        "phrase": "wyszukiwarka",
        "meaning": "search engine",
        "cue": "Which Polish expression means “search engine”?",
        "answer": "wyszukiwarka",
        "why": "wyszukiwarka = search engine. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wyszukiwarka",
        "options": [
          "hasło",
          "login",
          "wyszukiwarka"
        ]
      },
      {
        "id": "phase2-word-10-10-card",
        "phrase": "połączenie internetowe",
        "meaning": "internet connection",
        "cue": "Which Polish expression means “internet connection”?",
        "answer": "połączenie internetowe",
        "why": "połączenie internetowe = internet connection. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "połączenie internetowe",
        "options": [
          "login",
          "połączenie internetowe",
          "hasło"
        ]
      },
      {
        "id": "phase2-word-10-11-card",
        "phrase": "sieć bezprzewodowa",
        "meaning": "wireless network",
        "cue": "Which Polish expression means “wireless network”?",
        "answer": "sieć bezprzewodowa",
        "why": "sieć bezprzewodowa = wireless network. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "sieć bezprzewodowa",
        "options": [
          "sieć bezprzewodowa",
          "hasło",
          "login"
        ]
      },
      {
        "id": "phase2-word-10-12-card",
        "phrase": "aktualizacja",
        "meaning": "update",
        "cue": "Which Polish expression means “update”?",
        "answer": "aktualizacja",
        "why": "aktualizacja = update. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "aktualizacja",
        "options": [
          "hasło",
          "login",
          "aktualizacja"
        ]
      },
      {
        "id": "phase2-word-10-13-card",
        "phrase": "ustawienia",
        "meaning": "settings",
        "cue": "Which Polish expression means “settings”?",
        "answer": "ustawienia",
        "why": "ustawienia = settings. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ustawienia",
        "options": [
          "login",
          "ustawienia",
          "hasło"
        ]
      },
      {
        "id": "phase2-word-10-14-card",
        "phrase": "powiadomienie",
        "meaning": "notification",
        "cue": "Which Polish expression means “notification”?",
        "answer": "powiadomienie",
        "why": "powiadomienie = notification. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "powiadomienie",
        "options": [
          "powiadomienie",
          "hasło",
          "login"
        ]
      },
      {
        "id": "phase2-word-10-15-card",
        "phrase": "wiadomość głosowa",
        "meaning": "voice message",
        "cue": "Which Polish expression means “voice message”?",
        "answer": "wiadomość głosowa",
        "why": "wiadomość głosowa = voice message. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wiadomość głosowa",
        "options": [
          "hasło",
          "login",
          "wiadomość głosowa"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-10-16",
    "title": "Technology · 3",
    "goal": "Recall useful words and expressions for technology.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-10-16-card",
        "phrase": "kopia zapasowa",
        "meaning": "backup",
        "cue": "Which Polish expression means “backup”?",
        "answer": "kopia zapasowa",
        "why": "kopia zapasowa = backup. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kopia zapasowa",
        "options": [
          "kopia zapasowa",
          "hasło",
          "login"
        ]
      },
      {
        "id": "phase2-word-10-17-card",
        "phrase": "prywatność",
        "meaning": "privacy",
        "cue": "Which Polish expression means “privacy”?",
        "answer": "prywatność",
        "why": "prywatność = privacy. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "prywatność",
        "options": [
          "hasło",
          "login",
          "prywatność"
        ]
      },
      {
        "id": "phase2-word-10-18-card",
        "phrase": "dane osobowe",
        "meaning": "personal data",
        "cue": "Which Polish expression means “personal data”?",
        "answer": "dane osobowe",
        "why": "dane osobowe = personal data. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "dane osobowe",
        "options": [
          "login",
          "dane osobowe",
          "hasło"
        ]
      },
      {
        "id": "phase2-word-10-19-card",
        "phrase": "awaria systemu",
        "meaning": "system failure",
        "cue": "Which Polish expression means “system failure”?",
        "answer": "awaria systemu",
        "why": "awaria systemu = system failure. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "awaria systemu",
        "options": [
          "awaria systemu",
          "hasło",
          "login"
        ]
      },
      {
        "id": "phase2-word-10-20-card",
        "phrase": "zapisać plik",
        "meaning": "save a file",
        "cue": "Which Polish expression means “save a file”?",
        "answer": "zapisać plik",
        "why": "zapisać plik = save a file. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zapisać plik",
        "options": [
          "hasło",
          "login",
          "zapisać plik"
        ]
      },
      {
        "id": "phase2-word-10-21-card",
        "phrase": "usunąć wiadomość",
        "meaning": "delete a message",
        "cue": "Which Polish expression means “delete a message”?",
        "answer": "usunąć wiadomość",
        "why": "usunąć wiadomość = delete a message. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "usunąć wiadomość",
        "options": [
          "login",
          "usunąć wiadomość",
          "hasło"
        ]
      },
      {
        "id": "phase2-word-10-22-card",
        "phrase": "odzyskać hasło",
        "meaning": "recover a password",
        "cue": "Which Polish expression means “recover a password”?",
        "answer": "odzyskać hasło",
        "why": "odzyskać hasło = recover a password. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "odzyskać hasło",
        "options": [
          "odzyskać hasło",
          "hasło",
          "login"
        ]
      },
      {
        "id": "phase2-word-10-23-card",
        "phrase": "zainstalować program",
        "meaning": "install a program",
        "cue": "Which Polish expression means “install a program”?",
        "answer": "zainstalować program",
        "why": "zainstalować program = install a program. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zainstalować program",
        "options": [
          "hasło",
          "login",
          "zainstalować program"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-10-24",
    "title": "Technology · 4",
    "goal": "Recall useful words and expressions for technology.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-10-24-card",
        "phrase": "wyłączyć powiadomienia",
        "meaning": "turn off notifications",
        "cue": "Which Polish expression means “turn off notifications”?",
        "answer": "wyłączyć powiadomienia",
        "why": "wyłączyć powiadomienia = turn off notifications. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wyłączyć powiadomienia",
        "options": [
          "wyłączyć powiadomienia",
          "hasło",
          "login"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-11-0",
    "title": "Culture · 1",
    "goal": "Recall useful words and expressions for culture.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-11-0-card",
        "phrase": "wystawa",
        "meaning": "exhibition",
        "cue": "Which Polish expression means “exhibition”?",
        "answer": "wystawa",
        "why": "wystawa = exhibition. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wystawa",
        "options": [
          "wystawa",
          "przedstawienie",
          "spektakl"
        ]
      },
      {
        "id": "phase2-word-11-1-card",
        "phrase": "przedstawienie",
        "meaning": "performance",
        "cue": "Which Polish expression means “performance”?",
        "answer": "przedstawienie",
        "why": "przedstawienie = performance. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przedstawienie",
        "options": [
          "wystawa",
          "spektakl",
          "przedstawienie"
        ]
      },
      {
        "id": "phase2-word-11-2-card",
        "phrase": "spektakl",
        "meaning": "theatre show",
        "cue": "Which Polish expression means “theatre show”?",
        "answer": "spektakl",
        "why": "spektakl = theatre show. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "spektakl",
        "options": [
          "przedstawienie",
          "spektakl",
          "wystawa"
        ]
      },
      {
        "id": "phase2-word-11-3-card",
        "phrase": "seans",
        "meaning": "film screening",
        "cue": "Which Polish expression means “film screening”?",
        "answer": "seans",
        "why": "seans = film screening. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "seans",
        "options": [
          "seans",
          "wystawa",
          "przedstawienie"
        ]
      },
      {
        "id": "phase2-word-11-4-card",
        "phrase": "widownia",
        "meaning": "audience",
        "cue": "Which Polish expression means “audience”?",
        "answer": "widownia",
        "why": "widownia = audience. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "widownia",
        "options": [
          "wystawa",
          "przedstawienie",
          "widownia"
        ]
      },
      {
        "id": "phase2-word-11-5-card",
        "phrase": "scena",
        "meaning": "stage",
        "cue": "Which Polish expression means “stage”?",
        "answer": "scena",
        "why": "scena = stage. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "scena",
        "options": [
          "przedstawienie",
          "scena",
          "wystawa"
        ]
      },
      {
        "id": "phase2-word-11-6-card",
        "phrase": "aktor",
        "meaning": "actor",
        "cue": "Which Polish expression means “actor”?",
        "answer": "aktor",
        "why": "aktor = actor. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "aktor",
        "options": [
          "aktor",
          "wystawa",
          "przedstawienie"
        ]
      },
      {
        "id": "phase2-word-11-7-card",
        "phrase": "reżyser",
        "meaning": "director",
        "cue": "Which Polish expression means “director”?",
        "answer": "reżyser",
        "why": "reżyser = director. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "reżyser",
        "options": [
          "wystawa",
          "przedstawienie",
          "reżyser"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-11-8",
    "title": "Culture · 2",
    "goal": "Recall useful words and expressions for culture.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-11-8-card",
        "phrase": "bohater",
        "meaning": "character",
        "cue": "Which Polish expression means “character”?",
        "answer": "bohater",
        "why": "bohater = character. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "bohater",
        "options": [
          "bohater",
          "wystawa",
          "przedstawienie"
        ]
      },
      {
        "id": "phase2-word-11-9-card",
        "phrase": "fabuła",
        "meaning": "plot",
        "cue": "Which Polish expression means “plot”?",
        "answer": "fabuła",
        "why": "fabuła = plot. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "fabuła",
        "options": [
          "wystawa",
          "przedstawienie",
          "fabuła"
        ]
      },
      {
        "id": "phase2-word-11-10-card",
        "phrase": "zakończenie",
        "meaning": "ending",
        "cue": "Which Polish expression means “ending”?",
        "answer": "zakończenie",
        "why": "zakończenie = ending. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zakończenie",
        "options": [
          "przedstawienie",
          "zakończenie",
          "wystawa"
        ]
      },
      {
        "id": "phase2-word-11-11-card",
        "phrase": "rozdział",
        "meaning": "chapter",
        "cue": "Which Polish expression means “chapter”?",
        "answer": "rozdział",
        "why": "rozdział = chapter. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "rozdział",
        "options": [
          "rozdział",
          "wystawa",
          "przedstawienie"
        ]
      },
      {
        "id": "phase2-word-11-12-card",
        "phrase": "powieść",
        "meaning": "novel",
        "cue": "Which Polish expression means “novel”?",
        "answer": "powieść",
        "why": "powieść = novel. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "powieść",
        "options": [
          "wystawa",
          "przedstawienie",
          "powieść"
        ]
      },
      {
        "id": "phase2-word-11-13-card",
        "phrase": "opowiadanie",
        "meaning": "short story",
        "cue": "Which Polish expression means “short story”?",
        "answer": "opowiadanie",
        "why": "opowiadanie = short story. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "opowiadanie",
        "options": [
          "przedstawienie",
          "opowiadanie",
          "wystawa"
        ]
      },
      {
        "id": "phase2-word-11-14-card",
        "phrase": "wiersz",
        "meaning": "poem",
        "cue": "Which Polish expression means “poem”?",
        "answer": "wiersz",
        "why": "wiersz = poem. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wiersz",
        "options": [
          "wiersz",
          "wystawa",
          "przedstawienie"
        ]
      },
      {
        "id": "phase2-word-11-15-card",
        "phrase": "obraz",
        "meaning": "painting",
        "cue": "Which Polish expression means “painting”?",
        "answer": "obraz",
        "why": "obraz = painting. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "obraz",
        "options": [
          "wystawa",
          "przedstawienie",
          "obraz"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-11-16",
    "title": "Culture · 3",
    "goal": "Recall useful words and expressions for culture.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-11-16-card",
        "phrase": "rzeźba",
        "meaning": "sculpture",
        "cue": "Which Polish expression means “sculpture”?",
        "answer": "rzeźba",
        "why": "rzeźba = sculpture. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "rzeźba",
        "options": [
          "rzeźba",
          "wystawa",
          "przedstawienie"
        ]
      },
      {
        "id": "phase2-word-11-17-card",
        "phrase": "zabytek",
        "meaning": "historic monument",
        "cue": "Which Polish expression means “historic monument”?",
        "answer": "zabytek",
        "why": "zabytek = historic monument. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zabytek",
        "options": [
          "wystawa",
          "przedstawienie",
          "zabytek"
        ]
      },
      {
        "id": "phase2-word-11-18-card",
        "phrase": "przewodnik",
        "meaning": "guide",
        "cue": "Which Polish expression means “guide”?",
        "answer": "przewodnik",
        "why": "przewodnik = guide. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przewodnik",
        "options": [
          "przedstawienie",
          "przewodnik",
          "wystawa"
        ]
      },
      {
        "id": "phase2-word-11-19-card",
        "phrase": "wejściówka",
        "meaning": "admission ticket",
        "cue": "Which Polish expression means “admission ticket”?",
        "answer": "wejściówka",
        "why": "wejściówka = admission ticket. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wejściówka",
        "options": [
          "wejściówka",
          "wystawa",
          "przedstawienie"
        ]
      },
      {
        "id": "phase2-word-11-20-card",
        "phrase": "zarezerwować miejsce",
        "meaning": "reserve a seat",
        "cue": "Which Polish expression means “reserve a seat”?",
        "answer": "zarezerwować miejsce",
        "why": "zarezerwować miejsce = reserve a seat. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zarezerwować miejsce",
        "options": [
          "wystawa",
          "przedstawienie",
          "zarezerwować miejsce"
        ]
      },
      {
        "id": "phase2-word-11-21-card",
        "phrase": "obejrzeć spektakl",
        "meaning": "watch a theatre performance",
        "cue": "Which Polish expression means “watch a theatre performance”?",
        "answer": "obejrzeć spektakl",
        "why": "obejrzeć spektakl = watch a theatre performance. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "obejrzeć spektakl",
        "options": [
          "przedstawienie",
          "obejrzeć spektakl",
          "wystawa"
        ]
      },
      {
        "id": "phase2-word-11-22-card",
        "phrase": "wypożyczyć książkę",
        "meaning": "borrow a book",
        "cue": "Which Polish expression means “borrow a book”?",
        "answer": "wypożyczyć książkę",
        "why": "wypożyczyć książkę = borrow a book. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wypożyczyć książkę",
        "options": [
          "wypożyczyć książkę",
          "wystawa",
          "przedstawienie"
        ]
      },
      {
        "id": "phase2-word-11-23-card",
        "phrase": "zwiedzać zabytki",
        "meaning": "visit historic monuments",
        "cue": "Which Polish expression means “visit historic monuments”?",
        "answer": "zwiedzać zabytki",
        "why": "zwiedzać zabytki = visit historic monuments. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zwiedzać zabytki",
        "options": [
          "wystawa",
          "przedstawienie",
          "zwiedzać zabytki"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-11-24",
    "title": "Culture · 4",
    "goal": "Recall useful words and expressions for culture.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-11-24-card",
        "phrase": "podzielić się wrażeniami",
        "meaning": "share impressions",
        "cue": "Which Polish expression means “share impressions”?",
        "answer": "podzielić się wrażeniami",
        "why": "podzielić się wrażeniami = share impressions. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "podzielić się wrażeniami",
        "options": [
          "podzielić się wrażeniami",
          "wystawa",
          "przedstawienie"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-12-0",
    "title": "Finance · 1",
    "goal": "Recall useful words and expressions for finance.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-12-0-card",
        "phrase": "konto bankowe",
        "meaning": "bank account",
        "cue": "Which Polish expression means “bank account”?",
        "answer": "konto bankowe",
        "why": "konto bankowe = bank account. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "konto bankowe",
        "options": [
          "konto bankowe",
          "przelew",
          "bankomat"
        ]
      },
      {
        "id": "phase2-word-12-1-card",
        "phrase": "przelew",
        "meaning": "bank transfer",
        "cue": "Which Polish expression means “bank transfer”?",
        "answer": "przelew",
        "why": "przelew = bank transfer. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przelew",
        "options": [
          "konto bankowe",
          "bankomat",
          "przelew"
        ]
      },
      {
        "id": "phase2-word-12-2-card",
        "phrase": "bankomat",
        "meaning": "ATM",
        "cue": "Which Polish expression means “ATM”?",
        "answer": "bankomat",
        "why": "bankomat = ATM. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "bankomat",
        "options": [
          "przelew",
          "bankomat",
          "konto bankowe"
        ]
      },
      {
        "id": "phase2-word-12-3-card",
        "phrase": "saldo",
        "meaning": "account balance",
        "cue": "Which Polish expression means “account balance”?",
        "answer": "saldo",
        "why": "saldo = account balance. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "saldo",
        "options": [
          "saldo",
          "konto bankowe",
          "przelew"
        ]
      },
      {
        "id": "phase2-word-12-4-card",
        "phrase": "oszczędności",
        "meaning": "savings",
        "cue": "Which Polish expression means “savings”?",
        "answer": "oszczędności",
        "why": "oszczędności = savings. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "oszczędności",
        "options": [
          "konto bankowe",
          "przelew",
          "oszczędności"
        ]
      },
      {
        "id": "phase2-word-12-5-card",
        "phrase": "wydatki",
        "meaning": "expenses",
        "cue": "Which Polish expression means “expenses”?",
        "answer": "wydatki",
        "why": "wydatki = expenses. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wydatki",
        "options": [
          "przelew",
          "wydatki",
          "konto bankowe"
        ]
      },
      {
        "id": "phase2-word-12-6-card",
        "phrase": "dochód",
        "meaning": "income",
        "cue": "Which Polish expression means “income”?",
        "answer": "dochód",
        "why": "dochód = income. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "dochód",
        "options": [
          "dochód",
          "konto bankowe",
          "przelew"
        ]
      },
      {
        "id": "phase2-word-12-7-card",
        "phrase": "budżet domowy",
        "meaning": "household budget",
        "cue": "Which Polish expression means “household budget”?",
        "answer": "budżet domowy",
        "why": "budżet domowy = household budget. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "budżet domowy",
        "options": [
          "konto bankowe",
          "przelew",
          "budżet domowy"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-12-8",
    "title": "Finance · 2",
    "goal": "Recall useful words and expressions for finance.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-12-8-card",
        "phrase": "rata",
        "meaning": "instalment",
        "cue": "Which Polish expression means “instalment”?",
        "answer": "rata",
        "why": "rata = instalment. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "rata",
        "options": [
          "rata",
          "konto bankowe",
          "przelew"
        ]
      },
      {
        "id": "phase2-word-12-9-card",
        "phrase": "kredyt",
        "meaning": "loan",
        "cue": "Which Polish expression means “loan”?",
        "answer": "kredyt",
        "why": "kredyt = loan. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kredyt",
        "options": [
          "konto bankowe",
          "przelew",
          "kredyt"
        ]
      },
      {
        "id": "phase2-word-12-10-card",
        "phrase": "pożyczka",
        "meaning": "loan of money",
        "cue": "Which Polish expression means “loan of money”?",
        "answer": "pożyczka",
        "why": "pożyczka = loan of money. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "pożyczka",
        "options": [
          "przelew",
          "pożyczka",
          "konto bankowe"
        ]
      },
      {
        "id": "phase2-word-12-11-card",
        "phrase": "odsetki",
        "meaning": "interest",
        "cue": "Which Polish expression means “interest”?",
        "answer": "odsetki",
        "why": "odsetki = interest. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "odsetki",
        "options": [
          "odsetki",
          "konto bankowe",
          "przelew"
        ]
      },
      {
        "id": "phase2-word-12-12-card",
        "phrase": "ubezpieczenie",
        "meaning": "insurance",
        "cue": "Which Polish expression means “insurance”?",
        "answer": "ubezpieczenie",
        "why": "ubezpieczenie = insurance. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ubezpieczenie",
        "options": [
          "konto bankowe",
          "przelew",
          "ubezpieczenie"
        ]
      },
      {
        "id": "phase2-word-12-13-card",
        "phrase": "składka",
        "meaning": "contribution",
        "cue": "Which Polish expression means “contribution”?",
        "answer": "składka",
        "why": "składka = contribution. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "składka",
        "options": [
          "przelew",
          "składka",
          "konto bankowe"
        ]
      },
      {
        "id": "phase2-word-12-14-card",
        "phrase": "podatek",
        "meaning": "tax",
        "cue": "Which Polish expression means “tax”?",
        "answer": "podatek",
        "why": "podatek = tax. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "podatek",
        "options": [
          "podatek",
          "konto bankowe",
          "przelew"
        ]
      },
      {
        "id": "phase2-word-12-15-card",
        "phrase": "waluta",
        "meaning": "currency",
        "cue": "Which Polish expression means “currency”?",
        "answer": "waluta",
        "why": "waluta = currency. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "waluta",
        "options": [
          "konto bankowe",
          "przelew",
          "waluta"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-12-16",
    "title": "Finance · 3",
    "goal": "Recall useful words and expressions for finance.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-12-16-card",
        "phrase": "kurs wymiany",
        "meaning": "exchange rate",
        "cue": "Which Polish expression means “exchange rate”?",
        "answer": "kurs wymiany",
        "why": "kurs wymiany = exchange rate. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "kurs wymiany",
        "options": [
          "kurs wymiany",
          "konto bankowe",
          "przelew"
        ]
      },
      {
        "id": "phase2-word-12-17-card",
        "phrase": "moneta",
        "meaning": "coin",
        "cue": "Which Polish expression means “coin”?",
        "answer": "moneta",
        "why": "moneta = coin. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "moneta",
        "options": [
          "konto bankowe",
          "przelew",
          "moneta"
        ]
      },
      {
        "id": "phase2-word-12-18-card",
        "phrase": "banknot",
        "meaning": "banknote",
        "cue": "Which Polish expression means “banknote”?",
        "answer": "banknot",
        "why": "banknot = banknote. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "banknot",
        "options": [
          "przelew",
          "banknot",
          "konto bankowe"
        ]
      },
      {
        "id": "phase2-word-12-19-card",
        "phrase": "potwierdzenie przelewu",
        "meaning": "transfer confirmation",
        "cue": "Which Polish expression means “transfer confirmation”?",
        "answer": "potwierdzenie przelewu",
        "why": "potwierdzenie przelewu = transfer confirmation. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "potwierdzenie przelewu",
        "options": [
          "potwierdzenie przelewu",
          "konto bankowe",
          "przelew"
        ]
      },
      {
        "id": "phase2-word-12-20-card",
        "phrase": "wypłacić pieniądze",
        "meaning": "withdraw money",
        "cue": "Which Polish expression means “withdraw money”?",
        "answer": "wypłacić pieniądze",
        "why": "wypłacić pieniądze = withdraw money. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wypłacić pieniądze",
        "options": [
          "konto bankowe",
          "przelew",
          "wypłacić pieniądze"
        ]
      },
      {
        "id": "phase2-word-12-21-card",
        "phrase": "wpłacić gotówkę",
        "meaning": "deposit cash",
        "cue": "Which Polish expression means “deposit cash”?",
        "answer": "wpłacić gotówkę",
        "why": "wpłacić gotówkę = deposit cash. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wpłacić gotówkę",
        "options": [
          "przelew",
          "wpłacić gotówkę",
          "konto bankowe"
        ]
      },
      {
        "id": "phase2-word-12-23-card",
        "phrase": "odłożyć pieniądze",
        "meaning": "set money aside",
        "cue": "Which Polish expression means “set money aside”?",
        "answer": "odłożyć pieniądze",
        "why": "odłożyć pieniądze = set money aside. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "odłożyć pieniądze",
        "options": [
          "odłożyć pieniądze",
          "konto bankowe",
          "przelew"
        ]
      },
      {
        "id": "phase2-word-12-24-card",
        "phrase": "zaplanować wydatki",
        "meaning": "plan expenses",
        "cue": "Which Polish expression means “plan expenses”?",
        "answer": "zaplanować wydatki",
        "why": "zaplanować wydatki = plan expenses. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zaplanować wydatki",
        "options": [
          "konto bankowe",
          "przelew",
          "zaplanować wydatki"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-13-0",
    "title": "Travel · 1",
    "goal": "Recall useful words and expressions for travel.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-13-0-card",
        "phrase": "nocleg",
        "meaning": "overnight accommodation",
        "cue": "Which Polish expression means “overnight accommodation”?",
        "answer": "nocleg",
        "why": "nocleg = overnight accommodation. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "nocleg",
        "options": [
          "nocleg",
          "rezerwacja",
          "recepcja"
        ]
      },
      {
        "id": "phase2-word-13-1-card",
        "phrase": "rezerwacja",
        "meaning": "reservation",
        "cue": "Which Polish expression means “reservation”?",
        "answer": "rezerwacja",
        "why": "rezerwacja = reservation. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "rezerwacja",
        "options": [
          "nocleg",
          "recepcja",
          "rezerwacja"
        ]
      },
      {
        "id": "phase2-word-13-2-card",
        "phrase": "recepcja",
        "meaning": "reception desk",
        "cue": "Which Polish expression means “reception desk”?",
        "answer": "recepcja",
        "why": "recepcja = reception desk. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "recepcja",
        "options": [
          "rezerwacja",
          "recepcja",
          "nocleg"
        ]
      },
      {
        "id": "phase2-word-13-3-card",
        "phrase": "pokój dwuosobowy",
        "meaning": "double room",
        "cue": "Which Polish expression means “double room”?",
        "answer": "pokój dwuosobowy",
        "why": "pokój dwuosobowy = double room. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "pokój dwuosobowy",
        "options": [
          "pokój dwuosobowy",
          "nocleg",
          "rezerwacja"
        ]
      },
      {
        "id": "phase2-word-13-4-card",
        "phrase": "bagaż",
        "meaning": "luggage",
        "cue": "Which Polish expression means “luggage”?",
        "answer": "bagaż",
        "why": "bagaż = luggage. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "bagaż",
        "options": [
          "nocleg",
          "rezerwacja",
          "bagaż"
        ]
      },
      {
        "id": "phase2-word-13-5-card",
        "phrase": "walizka",
        "meaning": "suitcase",
        "cue": "Which Polish expression means “suitcase”?",
        "answer": "walizka",
        "why": "walizka = suitcase. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "walizka",
        "options": [
          "rezerwacja",
          "walizka",
          "nocleg"
        ]
      },
      {
        "id": "phase2-word-13-6-card",
        "phrase": "plecak",
        "meaning": "backpack",
        "cue": "Which Polish expression means “backpack”?",
        "answer": "plecak",
        "why": "plecak = backpack. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "plecak",
        "options": [
          "plecak",
          "nocleg",
          "rezerwacja"
        ]
      },
      {
        "id": "phase2-word-13-7-card",
        "phrase": "lotnisko",
        "meaning": "airport",
        "cue": "Which Polish expression means “airport”?",
        "answer": "lotnisko",
        "why": "lotnisko = airport. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "lotnisko",
        "options": [
          "nocleg",
          "rezerwacja",
          "lotnisko"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-13-8",
    "title": "Travel · 2",
    "goal": "Recall useful words and expressions for travel.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-13-8-card",
        "phrase": "odprawa",
        "meaning": "check-in",
        "cue": "Which Polish expression means “check-in”?",
        "answer": "odprawa",
        "why": "odprawa = check-in. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "odprawa",
        "options": [
          "odprawa",
          "nocleg",
          "rezerwacja"
        ]
      },
      {
        "id": "phase2-word-13-9-card",
        "phrase": "odlot",
        "meaning": "departure of a flight",
        "cue": "Which Polish expression means “departure of a flight”?",
        "answer": "odlot",
        "why": "odlot = departure of a flight. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "odlot",
        "options": [
          "nocleg",
          "rezerwacja",
          "odlot"
        ]
      },
      {
        "id": "phase2-word-13-10-card",
        "phrase": "przylot",
        "meaning": "arrival of a flight",
        "cue": "Which Polish expression means “arrival of a flight”?",
        "answer": "przylot",
        "why": "przylot = arrival of a flight. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "przylot",
        "options": [
          "rezerwacja",
          "przylot",
          "nocleg"
        ]
      },
      {
        "id": "phase2-word-13-11-card",
        "phrase": "granica",
        "meaning": "border",
        "cue": "Which Polish expression means “border”?",
        "answer": "granica",
        "why": "granica = border. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "granica",
        "options": [
          "granica",
          "nocleg",
          "rezerwacja"
        ]
      },
      {
        "id": "phase2-word-13-12-card",
        "phrase": "mapa",
        "meaning": "map",
        "cue": "Which Polish expression means “map”?",
        "answer": "mapa",
        "why": "mapa = map. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "mapa",
        "options": [
          "nocleg",
          "rezerwacja",
          "mapa"
        ]
      },
      {
        "id": "phase2-word-13-13-card",
        "phrase": "szlak turystyczny",
        "meaning": "hiking trail",
        "cue": "Which Polish expression means “hiking trail”?",
        "answer": "szlak turystyczny",
        "why": "szlak turystyczny = hiking trail. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "szlak turystyczny",
        "options": [
          "rezerwacja",
          "szlak turystyczny",
          "nocleg"
        ]
      },
      {
        "id": "phase2-word-13-14-card",
        "phrase": "schronisko",
        "meaning": "mountain hostel",
        "cue": "Which Polish expression means “mountain hostel”?",
        "answer": "schronisko",
        "why": "schronisko = mountain hostel. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "schronisko",
        "options": [
          "schronisko",
          "nocleg",
          "rezerwacja"
        ]
      },
      {
        "id": "phase2-word-13-15-card",
        "phrase": "wycieczka",
        "meaning": "excursion",
        "cue": "Which Polish expression means “excursion”?",
        "answer": "wycieczka",
        "why": "wycieczka = excursion. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wycieczka",
        "options": [
          "nocleg",
          "rezerwacja",
          "wycieczka"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-13-16",
    "title": "Travel · 3",
    "goal": "Recall useful words and expressions for travel.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-13-16-card",
        "phrase": "urlop",
        "meaning": "holiday leave",
        "cue": "Which Polish expression means “holiday leave”?",
        "answer": "urlop",
        "why": "urlop = holiday leave. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "urlop",
        "options": [
          "urlop",
          "nocleg",
          "rezerwacja"
        ]
      },
      {
        "id": "phase2-word-13-17-card",
        "phrase": "cel podróży",
        "meaning": "travel destination",
        "cue": "Which Polish expression means “travel destination”?",
        "answer": "cel podróży",
        "why": "cel podróży = travel destination. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "cel podróży",
        "options": [
          "nocleg",
          "rezerwacja",
          "cel podróży"
        ]
      },
      {
        "id": "phase2-word-13-18-card",
        "phrase": "ubezpieczenie podróżne",
        "meaning": "travel insurance",
        "cue": "Which Polish expression means “travel insurance”?",
        "answer": "ubezpieczenie podróżne",
        "why": "ubezpieczenie podróżne = travel insurance. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ubezpieczenie podróżne",
        "options": [
          "rezerwacja",
          "ubezpieczenie podróżne",
          "nocleg"
        ]
      },
      {
        "id": "phase2-word-13-19-card",
        "phrase": "informacja turystyczna",
        "meaning": "tourist information",
        "cue": "Which Polish expression means “tourist information”?",
        "answer": "informacja turystyczna",
        "why": "informacja turystyczna = tourist information. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "informacja turystyczna",
        "options": [
          "informacja turystyczna",
          "nocleg",
          "rezerwacja"
        ]
      },
      {
        "id": "phase2-word-13-22-card",
        "phrase": "spakować walizkę",
        "meaning": "pack a suitcase",
        "cue": "Which Polish expression means “pack a suitcase”?",
        "answer": "spakować walizkę",
        "why": "spakować walizkę = pack a suitcase. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "spakować walizkę",
        "options": [
          "nocleg",
          "rezerwacja",
          "spakować walizkę"
        ]
      },
      {
        "id": "phase2-word-13-24-card",
        "phrase": "zapytać o drogę",
        "meaning": "ask for directions",
        "cue": "Which Polish expression means “ask for directions”?",
        "answer": "zapytać o drogę",
        "why": "zapytać o drogę = ask for directions. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zapytać o drogę",
        "options": [
          "rezerwacja",
          "zapytać o drogę",
          "nocleg"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-14-0",
    "title": "Emotions · 1",
    "goal": "Recall useful words and expressions for emotions.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-14-0-card",
        "phrase": "radość",
        "meaning": "joy",
        "cue": "Which Polish expression means “joy”?",
        "answer": "radość",
        "why": "radość = joy. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "radość",
        "options": [
          "radość",
          "smutek",
          "złość"
        ]
      },
      {
        "id": "phase2-word-14-1-card",
        "phrase": "smutek",
        "meaning": "sadness",
        "cue": "Which Polish expression means “sadness”?",
        "answer": "smutek",
        "why": "smutek = sadness. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "smutek",
        "options": [
          "radość",
          "złość",
          "smutek"
        ]
      },
      {
        "id": "phase2-word-14-2-card",
        "phrase": "złość",
        "meaning": "anger",
        "cue": "Which Polish expression means “anger”?",
        "answer": "złość",
        "why": "złość = anger. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "złość",
        "options": [
          "smutek",
          "złość",
          "radość"
        ]
      },
      {
        "id": "phase2-word-14-3-card",
        "phrase": "strach",
        "meaning": "fear",
        "cue": "Which Polish expression means “fear”?",
        "answer": "strach",
        "why": "strach = fear. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "strach",
        "options": [
          "strach",
          "radość",
          "smutek"
        ]
      },
      {
        "id": "phase2-word-14-4-card",
        "phrase": "wstyd",
        "meaning": "shame",
        "cue": "Which Polish expression means “shame”?",
        "answer": "wstyd",
        "why": "wstyd = shame. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "wstyd",
        "options": [
          "radość",
          "smutek",
          "wstyd"
        ]
      },
      {
        "id": "phase2-word-14-5-card",
        "phrase": "niepokój",
        "meaning": "anxiety",
        "cue": "Which Polish expression means “anxiety”?",
        "answer": "niepokój",
        "why": "niepokój = anxiety. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "niepokój",
        "options": [
          "smutek",
          "niepokój",
          "radość"
        ]
      },
      {
        "id": "phase2-word-14-6-card",
        "phrase": "ulga",
        "meaning": "relief",
        "cue": "Which Polish expression means “relief”?",
        "answer": "ulga",
        "why": "ulga = relief. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "ulga",
        "options": [
          "ulga",
          "radość",
          "smutek"
        ]
      },
      {
        "id": "phase2-word-14-7-card",
        "phrase": "nadzieja",
        "meaning": "hope",
        "cue": "Which Polish expression means “hope”?",
        "answer": "nadzieja",
        "why": "nadzieja = hope. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "nadzieja",
        "options": [
          "radość",
          "smutek",
          "nadzieja"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-14-8",
    "title": "Emotions · 2",
    "goal": "Recall useful words and expressions for emotions.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-14-8-card",
        "phrase": "rozczarowanie",
        "meaning": "disappointment",
        "cue": "Which Polish expression means “disappointment”?",
        "answer": "rozczarowanie",
        "why": "rozczarowanie = disappointment. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "rozczarowanie",
        "options": [
          "rozczarowanie",
          "radość",
          "smutek"
        ]
      },
      {
        "id": "phase2-word-14-9-card",
        "phrase": "zdziwienie",
        "meaning": "surprise",
        "cue": "Which Polish expression means “surprise”?",
        "answer": "zdziwienie",
        "why": "zdziwienie = surprise. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zdziwienie",
        "options": [
          "radość",
          "smutek",
          "zdziwienie"
        ]
      },
      {
        "id": "phase2-word-14-10-card",
        "phrase": "duma",
        "meaning": "pride",
        "cue": "Which Polish expression means “pride”?",
        "answer": "duma",
        "why": "duma = pride. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "duma",
        "options": [
          "smutek",
          "duma",
          "radość"
        ]
      },
      {
        "id": "phase2-word-14-11-card",
        "phrase": "zazdrość",
        "meaning": "jealousy",
        "cue": "Which Polish expression means “jealousy”?",
        "answer": "zazdrość",
        "why": "zazdrość = jealousy. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zazdrość",
        "options": [
          "zazdrość",
          "radość",
          "smutek"
        ]
      },
      {
        "id": "phase2-word-14-12-card",
        "phrase": "spokój",
        "meaning": "calm",
        "cue": "Which Polish expression means “calm”?",
        "answer": "spokój",
        "why": "spokój = calm. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "spokój",
        "options": [
          "radość",
          "smutek",
          "spokój"
        ]
      },
      {
        "id": "phase2-word-14-13-card",
        "phrase": "zmęczenie",
        "meaning": "tiredness",
        "cue": "Which Polish expression means “tiredness”?",
        "answer": "zmęczenie",
        "why": "zmęczenie = tiredness. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zmęczenie",
        "options": [
          "smutek",
          "zmęczenie",
          "radość"
        ]
      },
      {
        "id": "phase2-word-14-14-card",
        "phrase": "samotność",
        "meaning": "loneliness",
        "cue": "Which Polish expression means “loneliness”?",
        "answer": "samotność",
        "why": "samotność = loneliness. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "samotność",
        "options": [
          "samotność",
          "radość",
          "smutek"
        ]
      },
      {
        "id": "phase2-word-14-15-card",
        "phrase": "zadowolenie",
        "meaning": "satisfaction",
        "cue": "Which Polish expression means “satisfaction”?",
        "answer": "zadowolenie",
        "why": "zadowolenie = satisfaction. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "zadowolenie",
        "options": [
          "radość",
          "smutek",
          "zadowolenie"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-14-16",
    "title": "Emotions · 3",
    "goal": "Recall useful words and expressions for emotions.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-14-16-card",
        "phrase": "obawa",
        "meaning": "concern",
        "cue": "Which Polish expression means “concern”?",
        "answer": "obawa",
        "why": "obawa = concern. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "obawa",
        "options": [
          "obawa",
          "radość",
          "smutek"
        ]
      },
      {
        "id": "phase2-word-14-17-card",
        "phrase": "odwaga",
        "meaning": "courage",
        "cue": "Which Polish expression means “courage”?",
        "answer": "odwaga",
        "why": "odwaga = courage. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "odwaga",
        "options": [
          "radość",
          "smutek",
          "odwaga"
        ]
      },
      {
        "id": "phase2-word-14-18-card",
        "phrase": "pewność siebie",
        "meaning": "self-confidence",
        "cue": "Which Polish expression means “self-confidence”?",
        "answer": "pewność siebie",
        "why": "pewność siebie = self-confidence. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "pewność siebie",
        "options": [
          "smutek",
          "pewność siebie",
          "radość"
        ]
      },
      {
        "id": "phase2-word-14-19-card",
        "phrase": "poczucie humoru",
        "meaning": "sense of humour",
        "cue": "Which Polish expression means “sense of humour”?",
        "answer": "poczucie humoru",
        "why": "poczucie humoru = sense of humour. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "poczucie humoru",
        "options": [
          "poczucie humoru",
          "radość",
          "smutek"
        ]
      },
      {
        "id": "phase2-word-14-20-card",
        "phrase": "cieszyć się z sukcesu",
        "meaning": "be happy about success",
        "cue": "Which Polish expression means “be happy about success”?",
        "answer": "cieszyć się z sukcesu",
        "why": "cieszyć się z sukcesu = be happy about success. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "cieszyć się z sukcesu",
        "options": [
          "radość",
          "smutek",
          "cieszyć się z sukcesu"
        ]
      },
      {
        "id": "phase2-word-14-21-card",
        "phrase": "martwić się o rodzinę",
        "meaning": "worry about family",
        "cue": "Which Polish expression means “worry about family”?",
        "answer": "martwić się o rodzinę",
        "why": "martwić się o rodzinę = worry about family. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "martwić się o rodzinę",
        "options": [
          "smutek",
          "martwić się o rodzinę",
          "radość"
        ]
      },
      {
        "id": "phase2-word-14-22-card",
        "phrase": "bać się zmian",
        "meaning": "be afraid of changes",
        "cue": "Which Polish expression means “be afraid of changes”?",
        "answer": "bać się zmian",
        "why": "bać się zmian = be afraid of changes. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "bać się zmian",
        "options": [
          "bać się zmian",
          "radość",
          "smutek"
        ]
      },
      {
        "id": "phase2-word-14-23-card",
        "phrase": "odczuwać ulgę",
        "meaning": "feel relieved",
        "cue": "Which Polish expression means “feel relieved”?",
        "answer": "odczuwać ulgę",
        "why": "odczuwać ulgę = feel relieved. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "odczuwać ulgę",
        "options": [
          "radość",
          "smutek",
          "odczuwać ulgę"
        ]
      }
    ]
  },
  {
    "id": "phase2-block-14-24",
    "title": "Emotions · 4",
    "goal": "Recall useful words and expressions for emotions.",
    "writing": "Write three connected Polish sentences using expressions from this block.",
    "cards": [
      {
        "id": "phase2-word-14-24-card",
        "phrase": "być z siebie dumnym",
        "meaning": "be proud of oneself",
        "cue": "Which Polish expression means “be proud of oneself”?",
        "answer": "być z siebie dumnym",
        "why": "być z siebie dumnym = be proud of oneself. Say it aloud and use it in a sentence.",
        "kind": "collocation",
        "pair": "być z siebie dumnym",
        "options": [
          "być z siebie dumnym",
          "radość",
          "smutek"
        ]
      }
    ]
  }
]);
B1_BLOCKS.push(...[{"id": "final-block-0-0", "title": "Home · 1", "goal": "Recall useful everyday vocabulary.", "writing": "Write three connected sentences using these words.", "cards": [{"id": "final-word-0-0-card", "phrase": "parapet", "meaning": "windowsill", "cue": "Which Polish expression means “windowsill”?", "answer": "parapet", "why": "parapet = windowsill. Use it in a sentence.", "kind": "collocation", "pair": "parapet", "options": ["parapet", "klamka", "zamek"]}, {"id": "final-word-0-1-card", "phrase": "klamka", "meaning": "door handle", "cue": "Which Polish expression means “door handle”?", "answer": "klamka", "why": "klamka = door handle. Use it in a sentence.", "kind": "collocation", "pair": "klamka", "options": ["zamek", "próg", "klamka"]}, {"id": "final-word-0-2-card", "phrase": "zamek", "meaning": "lock", "cue": "Which Polish expression means “lock”?", "answer": "zamek", "why": "zamek = lock. Use it in a sentence.", "kind": "collocation", "pair": "zamek", "options": ["piwnica", "zamek", "próg"]}, {"id": "final-word-0-3-card", "phrase": "próg", "meaning": "threshold", "cue": "Which Polish expression means “threshold”?", "answer": "próg", "why": "próg = threshold. Use it in a sentence.", "kind": "collocation", "pair": "próg", "options": ["próg", "piwnica", "strych"]}, {"id": "final-word-0-5-card", "phrase": "strych", "meaning": "attic", "cue": "Which Polish expression means “attic”?", "answer": "strych", "why": "strych = attic. Use it in a sentence.", "kind": "collocation", "pair": "strych", "options": ["szuflada", "strych", "wieszak"]}, {"id": "final-word-0-6-card", "phrase": "wieszak", "meaning": "hanger", "cue": "Which Polish expression means “hanger”?", "answer": "wieszak", "why": "wieszak = hanger. Use it in a sentence.", "kind": "collocation", "pair": "wieszak", "options": ["wieszak", "szuflada", "zasłona"]}]}, {"id": "final-block-0-6", "title": "Home · 2", "goal": "Recall useful everyday vocabulary.", "writing": "Write three connected sentences using these words.", "cards": [{"id": "final-word-0-7-card", "phrase": "szuflada", "meaning": "drawer", "cue": "Which Polish expression means “drawer”?", "answer": "szuflada", "why": "szuflada = drawer. Use it in a sentence.", "kind": "collocation", "pair": "szuflada", "options": ["zasłona", "dywan", "szuflada"]}, {"id": "final-word-0-8-card", "phrase": "zasłona", "meaning": "curtain", "cue": "Which Polish expression means “curtain”?", "answer": "zasłona", "why": "zasłona = curtain. Use it in a sentence.", "kind": "collocation", "pair": "zasłona", "options": ["pościel", "zasłona", "dywan"]}, {"id": "final-word-0-9-card", "phrase": "dywan", "meaning": "rug", "cue": "Which Polish expression means “rug”?", "answer": "dywan", "why": "dywan = rug. Use it in a sentence.", "kind": "collocation", "pair": "dywan", "options": ["dywan", "pościel", "kołdra"]}, {"id": "final-word-0-10-card", "phrase": "pościel", "meaning": "bed linen", "cue": "Which Polish expression means “bed linen”?", "answer": "pościel", "why": "pościel = bed linen. Use it in a sentence.", "kind": "collocation", "pair": "pościel", "options": ["kołdra", "poduszka", "pościel"]}, {"id": "final-word-0-11-card", "phrase": "kołdra", "meaning": "duvet", "cue": "Which Polish expression means “duvet”?", "answer": "kołdra", "why": "kołdra = duvet. Use it in a sentence.", "kind": "collocation", "pair": "kołdra", "options": ["prześcieradło", "kołdra", "poduszka"]}, {"id": "final-word-0-12-card", "phrase": "poduszka", "meaning": "pillow", "cue": "Which Polish expression means “pillow”?", "answer": "poduszka", "why": "poduszka = pillow. Use it in a sentence.", "kind": "collocation", "pair": "poduszka", "options": ["poduszka", "prześcieradło", "odkurzacz"]}]}, {"id": "final-block-0-12", "title": "Home · 3", "goal": "Recall useful everyday vocabulary.", "writing": "Write three connected sentences using these words.", "cards": [{"id": "final-word-0-13-card", "phrase": "prześcieradło", "meaning": "sheet", "cue": "Which Polish expression means “sheet”?", "answer": "prześcieradło", "why": "prześcieradło = sheet. Use it in a sentence.", "kind": "collocation", "pair": "prześcieradło", "options": ["odkurzacz", "miotła", "prześcieradło"]}, {"id": "final-word-0-15-card", "phrase": "miotła", "meaning": "broom", "cue": "Which Polish expression means “broom”?", "answer": "miotła", "why": "miotła = broom. Use it in a sentence.", "kind": "collocation", "pair": "miotła", "options": ["miotła", "szufelka", "wiadro"]}, {"id": "final-word-0-16-card", "phrase": "szufelka", "meaning": "dustpan", "cue": "Which Polish expression means “dustpan”?", "answer": "szufelka", "why": "szufelka = dustpan. Use it in a sentence.", "kind": "collocation", "pair": "szufelka", "options": ["wiadro", "ścierka", "szufelka"]}, {"id": "final-word-0-17-card", "phrase": "wiadro", "meaning": "bucket", "cue": "Which Polish expression means “bucket”?", "answer": "wiadro", "why": "wiadro = bucket. Use it in a sentence.", "kind": "collocation", "pair": "wiadro", "options": ["gąbka", "wiadro", "ścierka"]}, {"id": "final-word-0-18-card", "phrase": "ścierka", "meaning": "cleaning cloth", "cue": "Which Polish expression means “cleaning cloth”?", "answer": "ścierka", "why": "ścierka = cleaning cloth. Use it in a sentence.", "kind": "collocation", "pair": "ścierka", "options": ["ścierka", "gąbka", "parapet"]}, {"id": "final-word-0-19-card", "phrase": "gąbka", "meaning": "sponge", "cue": "Which Polish expression means “sponge”?", "answer": "gąbka", "why": "gąbka = sponge. Use it in a sentence.", "kind": "collocation", "pair": "gąbka", "options": ["parapet", "klamka", "gąbka"]}]}, {"id": "final-block-1-0", "title": "Work · 1", "goal": "Recall useful everyday vocabulary.", "writing": "Write three connected sentences using these words.", "cards": [{"id": "final-word-1-0-card", "phrase": "staż", "meaning": "internship", "cue": "Which Polish expression means “internship”?", "answer": "staż", "why": "staż = internship. Use it in a sentence.", "kind": "collocation", "pair": "staż", "options": ["staż", "praktyka zawodowa", "zmiana nocna"]}, {"id": "final-word-1-1-card", "phrase": "praktyka zawodowa", "meaning": "work placement", "cue": "Which Polish expression means “work placement”?", "answer": "praktyka zawodowa", "why": "praktyka zawodowa = work placement. Use it in a sentence.", "kind": "collocation", "pair": "praktyka zawodowa", "options": ["zmiana nocna", "nadgodziny", "praktyka zawodowa"]}, {"id": "final-word-1-8-card", "phrase": "zakres obowiązków", "meaning": "scope of duties", "cue": "Which Polish expression means “scope of duties”?", "answer": "zakres obowiązków", "why": "zakres obowiązków = scope of duties. Use it in a sentence.", "kind": "collocation", "pair": "zakres obowiązków", "options": ["premia", "zakres obowiązków", "awans"]}, {"id": "final-word-1-11-card", "phrase": "podwyżka", "meaning": "pay rise", "cue": "Which Polish expression means “pay rise”?", "answer": "podwyżka", "why": "podwyżka = pay rise. Use it in a sentence.", "kind": "collocation", "pair": "podwyżka", "options": ["dyżur", "podwyżka", "zastępstwo"]}, {"id": "final-word-1-12-card", "phrase": "zastępstwo", "meaning": "cover for an absent worker", "cue": "Which Polish expression means “cover for an absent worker”?", "answer": "zastępstwo", "why": "zastępstwo = cover for an absent worker. Use it in a sentence.", "kind": "collocation", "pair": "zastępstwo", "options": ["zastępstwo", "dyżur", "zespół projektowy"]}, {"id": "final-word-1-13-card", "phrase": "dyżur", "meaning": "duty shift", "cue": "Which Polish expression means “duty shift”?", "answer": "dyżur", "why": "dyżur = duty shift. Use it in a sentence.", "kind": "collocation", "pair": "dyżur", "options": ["zespół projektowy", "przełożony", "dyżur"]}]}, {"id": "final-block-1-6", "title": "Work · 2", "goal": "Recall useful everyday vocabulary.", "writing": "Write three connected sentences using these words.", "cards": [{"id": "final-word-1-14-card", "phrase": "zespół projektowy", "meaning": "project team", "cue": "Which Polish expression means “project team”?", "answer": "zespół projektowy", "why": "zespół projektowy = project team. Use it in a sentence.", "kind": "collocation", "pair": "zespół projektowy", "options": ["podwładny", "zespół projektowy", "przełożony"]}, {"id": "final-word-1-16-card", "phrase": "podwładny", "meaning": "subordinate", "cue": "Which Polish expression means “subordinate”?", "answer": "podwładny", "why": "podwładny = subordinate. Use it in a sentence.", "kind": "collocation", "pair": "podwładny", "options": ["współpracownik", "stanowisko pracy", "podwładny"]}, {"id": "final-word-1-18-card", "phrase": "stanowisko pracy", "meaning": "workstation", "cue": "Which Polish expression means “workstation”?", "answer": "stanowisko pracy", "why": "stanowisko pracy = workstation. Use it in a sentence.", "kind": "collocation", "pair": "stanowisko pracy", "options": ["stanowisko pracy", "szkolenie wstępne", "staż"]}, {"id": "final-word-1-19-card", "phrase": "szkolenie wstępne", "meaning": "initial training", "cue": "Which Polish expression means “initial training”?", "answer": "szkolenie wstępne", "why": "szkolenie wstępne = initial training. Use it in a sentence.", "kind": "collocation", "pair": "szkolenie wstępne", "options": ["staż", "praktyka zawodowa", "szkolenie wstępne"]}]}, {"id": "final-block-2-0", "title": "Health · 1", "goal": "Recall useful everyday vocabulary.", "writing": "Write three connected sentences using these words.", "cards": [{"id": "final-word-2-1-card", "phrase": "plaster", "meaning": "adhesive bandage", "cue": "Which Polish expression means “adhesive bandage”?", "answer": "plaster", "why": "plaster = adhesive bandage. Use it in a sentence.", "kind": "collocation", "pair": "plaster", "options": ["termometr", "ciśnieniomierz", "plaster"]}, {"id": "final-word-2-2-card", "phrase": "termometr", "meaning": "thermometer", "cue": "Which Polish expression means “thermometer”?", "answer": "termometr", "why": "termometr = thermometer. Use it in a sentence.", "kind": "collocation", "pair": "termometr", "options": ["przeziębienie", "termometr", "ciśnieniomierz"]}, {"id": "final-word-2-3-card", "phrase": "ciśnieniomierz", "meaning": "blood pressure monitor", "cue": "Which Polish expression means “blood pressure monitor”?", "answer": "ciśnieniomierz", "why": "ciśnieniomierz = blood pressure monitor. Use it in a sentence.", "kind": "collocation", "pair": "ciśnieniomierz", "options": ["ciśnieniomierz", "przeziębienie", "kaszel"]}, {"id": "final-word-2-4-card", "phrase": "przeziębienie", "meaning": "common cold", "cue": "Which Polish expression means “common cold”?", "answer": "przeziębienie", "why": "przeziębienie = common cold. Use it in a sentence.", "kind": "collocation", "pair": "przeziębienie", "options": ["kaszel", "katar", "przeziębienie"]}, {"id": "final-word-2-8-card", "phrase": "obrzęk", "meaning": "swelling", "cue": "Which Polish expression means “swelling”?", "answer": "obrzęk", "why": "obrzęk = swelling. Use it in a sentence.", "kind": "collocation", "pair": "obrzęk", "options": ["siniak", "obrzęk", "skaleczenie"]}, {"id": "final-word-2-9-card", "phrase": "skaleczenie", "meaning": "cut", "cue": "Which Polish expression means “cut”?", "answer": "skaleczenie", "why": "skaleczenie = cut. Use it in a sentence.", "kind": "collocation", "pair": "skaleczenie", "options": ["skaleczenie", "siniak", "złamanie"]}]}, {"id": "final-block-2-6", "title": "Health · 2", "goal": "Recall useful everyday vocabulary.", "writing": "Write three connected sentences using these words.", "cards": [{"id": "final-word-2-10-card", "phrase": "siniak", "meaning": "bruise", "cue": "Which Polish expression means “bruise”?", "answer": "siniak", "why": "siniak = bruise. Use it in a sentence.", "kind": "collocation", "pair": "siniak", "options": ["złamanie", "skręcenie", "siniak"]}, {"id": "final-word-2-11-card", "phrase": "złamanie", "meaning": "fracture", "cue": "Which Polish expression means “fracture”?", "answer": "złamanie", "why": "złamanie = fracture. Use it in a sentence.", "kind": "collocation", "pair": "złamanie", "options": ["zawroty głowy", "złamanie", "skręcenie"]}, {"id": "final-word-2-12-card", "phrase": "skręcenie", "meaning": "sprain", "cue": "Which Polish expression means “sprain”?", "answer": "skręcenie", "why": "skręcenie = sprain. Use it in a sentence.", "kind": "collocation", "pair": "skręcenie", "options": ["skręcenie", "zawroty głowy", "duszność"]}, {"id": "final-word-2-14-card", "phrase": "duszność", "meaning": "shortness of breath", "cue": "Which Polish expression means “shortness of breath”?", "answer": "duszność", "why": "duszność = shortness of breath. Use it in a sentence.", "kind": "collocation", "pair": "duszność", "options": ["skierowanie", "duszność", "badanie krwi"]}, {"id": "final-word-2-18-card", "phrase": "ulotka", "meaning": "leaflet", "cue": "Which Polish expression means “leaflet”?", "answer": "ulotka", "why": "ulotka = leaflet. Use it in a sentence.", "kind": "collocation", "pair": "ulotka", "options": ["ulotka", "wizyta kontrolna", "opatrunek"]}]}, {"id": "final-block-3-0", "title": "Transport · 1", "goal": "Recall useful everyday vocabulary.", "writing": "Write three connected sentences using these words.", "cards": [{"id": "final-word-3-2-card", "phrase": "przystanek końcowy", "meaning": "terminus", "cue": "Which Polish expression means “terminus”?", "answer": "przystanek końcowy", "why": "przystanek końcowy = terminus. Use it in a sentence.", "kind": "collocation", "pair": "przystanek końcowy", "options": ["wagon", "przystanek końcowy", "tor"]}, {"id": "final-word-3-4-card", "phrase": "wagon", "meaning": "carriage", "cue": "Which Polish expression means “carriage”?", "answer": "wagon", "why": "wagon = carriage. Use it in a sentence.", "kind": "collocation", "pair": "wagon", "options": ["przedział", "kasownik", "wagon"]}, {"id": "final-word-3-5-card", "phrase": "przedział", "meaning": "compartment", "cue": "Which Polish expression means “compartment”?", "answer": "przedział", "why": "przedział = compartment. Use it in a sentence.", "kind": "collocation", "pair": "przedział", "options": ["bilet ulgowy", "przedział", "kasownik"]}, {"id": "final-word-3-10-card", "phrase": "korek uliczny", "meaning": "traffic jam", "cue": "Which Polish expression means “traffic jam”?", "answer": "korek uliczny", "why": "korek uliczny = traffic jam. Use it in a sentence.", "kind": "collocation", "pair": "korek uliczny", "options": ["skrzyżowanie", "rondo", "korek uliczny"]}, {"id": "final-word-3-13-card", "phrase": "pobocze", "meaning": "roadside", "cue": "Which Polish expression means “roadside”?", "answer": "pobocze", "why": "pobocze = roadside. Use it in a sentence.", "kind": "collocation", "pair": "pobocze", "options": ["chodnik", "przejście dla pieszych", "pobocze"]}, {"id": "final-word-3-17-card", "phrase": "światła drogowe", "meaning": "high beams", "cue": "Which Polish expression means “high beams”?", "answer": "światła drogowe", "why": "światła drogowe = high beams. Use it in a sentence.", "kind": "collocation", "pair": "światła drogowe", "options": ["tablica rejestracyjna", "światła drogowe", "prawo jazdy"]}]}, {"id": "final-block-3-6", "title": "Transport · 2", "goal": "Recall useful everyday vocabulary.", "writing": "Write three connected sentences using these words.", "cards": [{"id": "final-word-3-18-card", "phrase": "prawo jazdy", "meaning": "driving licence", "cue": "Which Polish expression means “driving licence”?", "answer": "prawo jazdy", "why": "prawo jazdy = driving licence. Use it in a sentence.", "kind": "collocation", "pair": "prawo jazdy", "options": ["prawo jazdy", "tablica rejestracyjna", "rozkład jazdy"]}, {"id": "final-word-3-19-card", "phrase": "tablica rejestracyjna", "meaning": "number plate", "cue": "Which Polish expression means “number plate”?", "answer": "tablica rejestracyjna", "why": "tablica rejestracyjna = number plate. Use it in a sentence.", "kind": "collocation", "pair": "tablica rejestracyjna", "options": ["rozkład jazdy", "przesiadka", "tablica rejestracyjna"]}]}, {"id": "final-block-4-0", "title": "Food · 1", "goal": "Recall useful everyday vocabulary.", "writing": "Write three connected sentences using these words.", "cards": [{"id": "final-word-4-2-card", "phrase": "proszek do pieczenia", "meaning": "baking powder", "cue": "Which Polish expression means “baking powder”?", "answer": "proszek do pieczenia", "why": "proszek do pieczenia = baking powder. Use it in a sentence.", "kind": "collocation", "pair": "proszek do pieczenia", "options": ["kasza", "proszek do pieczenia", "bułka tarta"]}, {"id": "final-word-4-3-card", "phrase": "bułka tarta", "meaning": "breadcrumbs", "cue": "Which Polish expression means “breadcrumbs”?", "answer": "bułka tarta", "why": "bułka tarta = breadcrumbs. Use it in a sentence.", "kind": "collocation", "pair": "bułka tarta", "options": ["bułka tarta", "kasza", "płatki owsiane"]}, {"id": "final-word-4-5-card", "phrase": "płatki owsiane", "meaning": "rolled oats", "cue": "Which Polish expression means “rolled oats”?", "answer": "płatki owsiane", "why": "płatki owsiane = rolled oats. Use it in a sentence.", "kind": "collocation", "pair": "płatki owsiane", "options": ["twaróg", "płatki owsiane", "śmietana"]}, {"id": "final-word-4-8-card", "phrase": "rzodkiewka", "meaning": "radish", "cue": "Which Polish expression means “radish”?", "answer": "rzodkiewka", "why": "rzodkiewka = radish. Use it in a sentence.", "kind": "collocation", "pair": "rzodkiewka", "options": ["seler", "rzodkiewka", "burak"]}, {"id": "final-word-4-10-card", "phrase": "seler", "meaning": "celery", "cue": "Which Polish expression means “celery”?", "answer": "seler", "why": "seler = celery. Use it in a sentence.", "kind": "collocation", "pair": "seler", "options": ["por", "szczypiorek", "seler"]}, {"id": "final-word-4-11-card", "phrase": "por", "meaning": "leek", "cue": "Which Polish expression means “leek”?", "answer": "por", "why": "por = leek. Use it in a sentence.", "kind": "collocation", "pair": "por", "options": ["natka pietruszki", "por", "szczypiorek"]}]}, {"id": "final-block-4-6", "title": "Food · 2", "goal": "Recall useful everyday vocabulary.", "writing": "Write three connected sentences using these words.", "cards": [{"id": "final-word-4-12-card", "phrase": "szczypiorek", "meaning": "chives", "cue": "Which Polish expression means “chives”?", "answer": "szczypiorek", "why": "szczypiorek = chives. Use it in a sentence.", "kind": "collocation", "pair": "szczypiorek", "options": ["szczypiorek", "natka pietruszki", "koperek"]}, {"id": "final-word-4-13-card", "phrase": "natka pietruszki", "meaning": "parsley leaves", "cue": "Which Polish expression means “parsley leaves”?", "answer": "natka pietruszki", "why": "natka pietruszki = parsley leaves. Use it in a sentence.", "kind": "collocation", "pair": "natka pietruszki", "options": ["koperek", "patelnia", "natka pietruszki"]}, {"id": "final-word-4-14-card", "phrase": "koperek", "meaning": "dill", "cue": "Which Polish expression means “dill”?", "answer": "koperek", "why": "koperek = dill. Use it in a sentence.", "kind": "collocation", "pair": "koperek", "options": ["rondel", "koperek", "patelnia"]}, {"id": "final-word-4-16-card", "phrase": "rondel", "meaning": "saucepan", "cue": "Which Polish expression means “saucepan”?", "answer": "rondel", "why": "rondel = saucepan. Use it in a sentence.", "kind": "collocation", "pair": "rondel", "options": ["durszlak", "tarka", "rondel"]}, {"id": "final-word-4-17-card", "phrase": "durszlak", "meaning": "colander", "cue": "Which Polish expression means “colander”?", "answer": "durszlak", "why": "durszlak = colander. Use it in a sentence.", "kind": "collocation", "pair": "durszlak", "options": ["deska do krojenia", "durszlak", "tarka"]}, {"id": "final-word-4-18-card", "phrase": "tarka", "meaning": "grater", "cue": "Which Polish expression means “grater”?", "answer": "tarka", "why": "tarka = grater. Use it in a sentence.", "kind": "collocation", "pair": "tarka", "options": ["tarka", "deska do krojenia", "mąka"]}]}, {"id": "final-block-4-12", "title": "Food · 3", "goal": "Recall useful everyday vocabulary.", "writing": "Write three connected sentences using these words.", "cards": [{"id": "final-word-4-19-card", "phrase": "deska do krojenia", "meaning": "chopping board", "cue": "Which Polish expression means “chopping board”?", "answer": "deska do krojenia", "why": "deska do krojenia = chopping board. Use it in a sentence.", "kind": "collocation", "pair": "deska do krojenia", "options": ["mąka", "drożdże", "deska do krojenia"]}]}, {"id": "final-block-5-0", "title": "Education · 1", "goal": "Recall useful everyday vocabulary.", "writing": "Write three connected sentences using these words.", "cards": [{"id": "final-word-5-0-card", "phrase": "zeszyt ćwiczeń", "meaning": "workbook", "cue": "Which Polish expression means “workbook”?", "answer": "zeszyt ćwiczeń", "why": "zeszyt ćwiczeń = workbook. Use it in a sentence.", "kind": "collocation", "pair": "zeszyt ćwiczeń", "options": ["zeszyt ćwiczeń", "podręcznik", "plan zajęć"]}, {"id": "final-word-5-2-card", "phrase": "plan zajęć", "meaning": "class timetable", "cue": "Which Polish expression means “class timetable”?", "answer": "plan zajęć", "why": "plan zajęć = class timetable. Use it in a sentence.", "kind": "collocation", "pair": "plan zajęć", "options": ["nieobecność", "plan zajęć", "obecność"]}, {"id": "final-word-5-6-card", "phrase": "zaliczenie", "meaning": "course credit", "cue": "Which Polish expression means “course credit”?", "answer": "zaliczenie", "why": "zaliczenie = course credit. Use it in a sentence.", "kind": "collocation", "pair": "zaliczenie", "options": ["zaliczenie", "ocena końcowa", "świadectwo"]}, {"id": "final-word-5-7-card", "phrase": "ocena końcowa", "meaning": "final grade", "cue": "Which Polish expression means “final grade”?", "answer": "ocena końcowa", "why": "ocena końcowa = final grade. Use it in a sentence.", "kind": "collocation", "pair": "ocena końcowa", "options": ["świadectwo", "dyplom", "ocena końcowa"]}, {"id": "final-word-5-12-card", "phrase": "ćwiczenia praktyczne", "meaning": "practical classes", "cue": "Which Polish expression means “practical classes”?", "answer": "ćwiczenia praktyczne", "why": "ćwiczenia praktyczne = practical classes. Use it in a sentence.", "kind": "collocation", "pair": "ćwiczenia praktyczne", "options": ["ćwiczenia praktyczne", "pracownia", "prowadzący"]}, {"id": "final-word-5-13-card", "phrase": "pracownia", "meaning": "workshop", "cue": "Which Polish expression means “workshop”?", "answer": "pracownia", "why": "pracownia = workshop. Use it in a sentence.", "kind": "collocation", "pair": "pracownia", "options": ["prowadzący", "uczestnik", "pracownia"]}]}, {"id": "final-block-5-6", "title": "Education · 2", "goal": "Recall useful everyday vocabulary.", "writing": "Write three connected sentences using these words.", "cards": [{"id": "final-word-5-14-card", "phrase": "prowadzący", "meaning": "instructor", "cue": "Which Polish expression means “instructor”?", "answer": "prowadzący", "why": "prowadzący = instructor. Use it in a sentence.", "kind": "collocation", "pair": "prowadzący", "options": ["absolwent", "prowadzący", "uczestnik"]}, {"id": "final-word-5-15-card", "phrase": "uczestnik", "meaning": "participant", "cue": "Which Polish expression means “participant”?", "answer": "uczestnik", "why": "uczestnik = participant. Use it in a sentence.", "kind": "collocation", "pair": "uczestnik", "options": ["uczestnik", "absolwent", "rekrutacja"]}, {"id": "final-word-5-16-card", "phrase": "absolwent", "meaning": "graduate", "cue": "Which Polish expression means “graduate”?", "answer": "absolwent", "why": "absolwent = graduate. Use it in a sentence.", "kind": "collocation", "pair": "absolwent", "options": ["rekrutacja", "czesne", "absolwent"]}, {"id": "final-word-5-17-card", "phrase": "rekrutacja", "meaning": "admissions", "cue": "Which Polish expression means “admissions”?", "answer": "rekrutacja", "why": "rekrutacja = admissions. Use it in a sentence.", "kind": "collocation", "pair": "rekrutacja", "options": ["termin oddania", "rekrutacja", "czesne"]}, {"id": "final-word-5-18-card", "phrase": "czesne", "meaning": "tuition fee", "cue": "Which Polish expression means “tuition fee”?", "answer": "czesne", "why": "czesne = tuition fee. Use it in a sentence.", "kind": "collocation", "pair": "czesne", "options": ["czesne", "termin oddania", "zeszyt ćwiczeń"]}, {"id": "final-word-5-19-card", "phrase": "termin oddania", "meaning": "submission deadline", "cue": "Which Polish expression means “submission deadline”?", "answer": "termin oddania", "why": "termin oddania = submission deadline. Use it in a sentence.", "kind": "collocation", "pair": "termin oddania", "options": ["zeszyt ćwiczeń", "podręcznik", "termin oddania"]}]}]);
export const B1_CARD_IDS = B1_BLOCKS.flatMap(block=>block.cards.map(card=>card.id));
export function evaluateRecall(card, answer){return typeof answer==='string' && answer.normalize('NFC').trim().toLocaleLowerCase('pl-PL')===card.answer.normalize('NFC').trim().toLocaleLowerCase('pl-PL');}
export function sanitizeVocabularyProgress(raw){const safe={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return safe;for(const id of B1_CARD_IDS){const value=raw[id];if(value&&typeof value==='object'&&!Array.isArray(value)){safe[id]={attempts:Math.min(9999,Math.max(0,Number.isSafeInteger(value.attempts)?value.attempts:0)),correct:Math.min(9999,Math.max(0,Number.isSafeInteger(value.correct)?value.correct:0))};safe[id].correct=Math.min(safe[id].correct,safe[id].attempts);}}return safe;}

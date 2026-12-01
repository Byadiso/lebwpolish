// Original, instructional questions. This is NOT an official examination or score.
export const DIAGNOSTIC = [
 {id:'case-i',skill:'Grammar',prompt:'Jestem ___ (nauczyciel).',options:['nauczycielem','nauczycielu','nauczyciela'],answer:0,why:'After jestem + profession, use instrumental (narzędnik): nauczycielem.'},
 {id:'case-l',skill:'Grammar',prompt:'Pracuję w ___ (biuro).',options:['biurem','biurze','biuro'],answer:1,why:'For a static location after w, use locative (miejscownik): w biurze.'},
 {id:'aspect',skill:'Grammar',prompt:'Wczoraj ___ formularz i oddałem go w urzędzie.',options:['wypełniałem','wypełnię','wypełniłem'],answer:2,why:'Wypełniłem emphasizes a completed action in the past (masculine speaker).'},
 {id:'formal',skill:'Writing',prompt:'Choose the most appropriate opening for a formal email to an office.',options:['Szanowni Państwo,','Cześć!','Hej, co tam?'],answer:0,why:'Szanowni Państwo is a conventional formal salutation.'},
 {id:'request',skill:'Speaking',prompt:'Which is the most polite request to an unfamiliar official?',options:['Daj mi dokument.','Czy mogłaby Pani wyjaśnić, jakie dokumenty są potrzebne?','Co jest?'],answer:1,why:'Czy mogłaby Pani… is a polite formal request; adjust Pan/Pani to the addressee.'},
 {id:'connect',skill:'Writing',prompt:'Nie mogę przyjść, ___ mam wizytę u lekarza.',options:['chociaż','dlatego','ponieważ'],answer:2,why:'Ponieważ introduces a reason; dlatego introduces a consequence.'},
 {id:'read-1',skill:'Reading',passage:'Uwaga! W piątek biuro będzie czynne tylko do godziny 13:00. W poniedziałek wracamy do zwykłych godzin.',prompt:'When does the office close on Friday?',options:['At 13:00','At 15:00','It is closed all day'],answer:0,why:'„Tylko do godziny 13:00” indicates the closing time.'},
 {id:'read-2',skill:'Reading',passage:'Pociąg do Krakowa jest opóźniony o dwadzieścia minut z powodu awarii. Podróżni mogą czekać na peronie drugim.',prompt:'Why is the train delayed?',options:['Bad weather','A breakdown','A strike'],answer:1,why:'„Z powodu awarii” means because of a breakdown.'},
 {id:'opinion',skill:'Speaking',prompt:'Which phrase introduces a balanced comparison?',options:['Jak najszybciej','Od razu','Z jednej strony…, z drugiej strony…'],answer:2,why:'Use this pair to contrast two points of view and support an opinion.'},
 {id:'admin',skill:'Vocabulary',prompt:'Chciałbym ___ wniosek o kartę pobytu.',options:['złożyć','zgubić','odwołać'],answer:0,why:'Złożyć wniosek is the standard collocation for submitting an application.'},
 {id:'housing',skill:'Vocabulary',prompt:'W mieszkaniu nie działa ogrzewanie. Muszę ___ usterkę.',options:['przeprowadzić','zgłosić','zapomnieć'],answer:1,why:'Zgłosić usterkę means report a fault; zgłaszać is the imperfective partner.'},
 {id:'travel',skill:'Vocabulary',prompt:'Spóźniłem się ___ pociąg.',options:['do','w','na'],answer:2,why:'Spóźnić się na + accusative is used for being late for a train or appointment.'}
];
export const SKILL_ROUTES = [
 {name:'Vocabulary',path:'/b1-vocabulary',action:'Recall thematic chunks and revise difficult phrases'},
 {name:'Grammar',path:'/practice-polish-case',action:'Practice cases and explain why each ending is used'},
 {name:'Reading',path:'/Reading-comprehension',action:'Read texts and identify information and intention'},
 {name:'Writing',path:'/B1-writing',action:'Draft formal and informal messages with a checklist'},
 {name:'Speaking',path:'/PolishRolePlay',action:'Rehearse real-life requests, explanations and opinions'},
 {name:'Listening',path:'/practice',action:'Listen and reconstruct Polish phrases'}
];
export const WRITING_CHECKLIST = [
 'I addressed the reader using the correct formal or informal register.',
 'I answered every part of the prompt and included relevant details.',
 'I gave a reason, consequence, or example using connectors.',
 'I checked case endings, verb aspect, agreement and word order.',
 'I used a suitable opening and closing and checked spelling.'
];
export function sanitizeReadiness(raw){
 const result={answers:{},checks:{}};
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return result;
 for(const q of DIAGNOSTIC){const v=raw.answers?.[q.id];if(Number.isInteger(v)&&v>=0&&v<q.options.length)result.answers[q.id]=v;}
 for(let i=0;i<WRITING_CHECKLIST.length;i++)if(raw.checks?.[i]===true)result.checks[i]=true;
 return result;
}
export function readinessSummary(answers){
 const groups={};for(const q of DIAGNOSTIC){const g=groups[q.skill]??={correct:0,total:0,answered:0};g.total++;if(Object.hasOwn(answers,q.id)){g.answered++;if(answers[q.id]===q.answer)g.correct++;}}
 return groups;
}

DIAGNOSTIC.push(...[
  {
    "id": "b1-deep-001",
    "skill": "Grammar",
    "prompt": "Nie mam wolnego ___. (I have no free time.)",
    "options": [
      "czasu",
      "czas",
      "czasem"
    ],
    "answer": 0,
    "why": "After nie mam, use the genitive."
  },
  {
    "id": "b1-deep-002",
    "skill": "Grammar",
    "prompt": "Szukam nowej ___. (I am looking for a new job.)",
    "options": [
      "pracą",
      "pracy",
      "pracę"
    ],
    "answer": 1,
    "why": "Szukać takes the genitive."
  },
  {
    "id": "b1-deep-003",
    "skill": "Grammar",
    "prompt": "Wracam z ___ o szóstej. (I return from work at six.)",
    "options": [
      "pracę",
      "pracą",
      "pracy"
    ],
    "answer": 2,
    "why": "Z meaning from takes the genitive."
  },
  {
    "id": "b1-deep-004",
    "skill": "Grammar",
    "prompt": "Potrzebuję ważnego ___. (I need an important document.)",
    "options": [
      "dokumentu",
      "dokument",
      "dokumentem"
    ],
    "answer": 0,
    "why": "Potrzebować takes the genitive."
  },
  {
    "id": "b1-deep-005",
    "skill": "Grammar",
    "prompt": "Nie piję ___ wieczorem. (I do not drink coffee in the evening.)",
    "options": [
      "kawą",
      "kawy",
      "kawę"
    ],
    "answer": 1,
    "why": "Negation changes this direct object to genitive."
  },
  {
    "id": "b1-deep-006",
    "skill": "Grammar",
    "prompt": "Pomagam młodszemu ___. (I help my younger brother.)",
    "options": [
      "brata",
      "bratem",
      "bratu"
    ],
    "answer": 2,
    "why": "Pomagać takes the dative."
  },
  {
    "id": "b1-deep-007",
    "skill": "Grammar",
    "prompt": "Dziękuję ___ za pomoc. (Thank you, madam, for your help.)",
    "options": [
      "pani",
      "panią",
      "paniom"
    ],
    "answer": 0,
    "why": "Dziękować takes the dative."
  },
  {
    "id": "b1-deep-008",
    "skill": "Grammar",
    "prompt": "Przyglądam się nowemu ___. (I am looking closely at the new building.)",
    "options": [
      "budynkiem",
      "budynkowi",
      "budynku"
    ],
    "answer": 1,
    "why": "Przyglądać się takes the dative."
  },
  {
    "id": "b1-deep-009",
    "skill": "Grammar",
    "prompt": "Dzięki ___ znalazłam pracę. (Thanks to my friend I found a job.)",
    "options": [
      "koleżankę",
      "koleżanką",
      "koleżance"
    ],
    "answer": 2,
    "why": "Dzięki takes the dative."
  },
  {
    "id": "b1-deep-010",
    "skill": "Grammar",
    "prompt": "Czytam ciekawą ___. (I am reading an interesting book.)",
    "options": [
      "książkę",
      "książka",
      "książką"
    ],
    "answer": 0,
    "why": "Czytać takes an accusative object."
  },
  {
    "id": "b1-deep-011",
    "skill": "Grammar",
    "prompt": "Czekam na ___. (I am waiting for the bus.)",
    "options": [
      "autobusem",
      "autobus",
      "autobusu"
    ],
    "answer": 1,
    "why": "Czekać na takes the accusative."
  },
  {
    "id": "b1-deep-012",
    "skill": "Grammar",
    "prompt": "Zaprosiłam dobrego ___. (I invited a good male friend.)",
    "options": [
      "kolega",
      "kolegą",
      "kolegę"
    ],
    "answer": 2,
    "why": "Zaprosić takes the accusative."
  },
  {
    "id": "b1-deep-013",
    "skill": "Grammar",
    "prompt": "Odwiedzamy naszych ___. (We are visiting our parents.)",
    "options": [
      "rodziców",
      "rodzice",
      "rodzicami"
    ],
    "answer": 0,
    "why": "Masculine-personal plural accusative matches genitive."
  },
  {
    "id": "b1-deep-014",
    "skill": "Grammar",
    "prompt": "Interesuję się ___. (I am interested in history.)",
    "options": [
      "historii",
      "historią",
      "historię"
    ],
    "answer": 1,
    "why": "Interesować się takes the instrumental."
  },
  {
    "id": "b1-deep-015",
    "skill": "Grammar",
    "prompt": "Rozmawiam z ___. (I am talking with my neighbour.)",
    "options": [
      "sąsiada",
      "sąsiadzie",
      "sąsiadem"
    ],
    "answer": 2,
    "why": "Z meaning with takes the instrumental."
  },
  {
    "id": "b1-deep-016",
    "skill": "Grammar",
    "prompt": "Jadę do miasta ___. (I am going to town by tram.)",
    "options": [
      "tramwajem",
      "tramwaju",
      "tramwaj"
    ],
    "answer": 0,
    "why": "Use instrumental for means of transport."
  },
  {
    "id": "b1-deep-017",
    "skill": "Grammar",
    "prompt": "Moja siostra jest ___. (My sister is a doctor.)",
    "options": [
      "lekarkę",
      "lekarką",
      "lekarka"
    ],
    "answer": 1,
    "why": "A profession after być uses instrumental."
  },
  {
    "id": "b1-deep-018",
    "skill": "Grammar",
    "prompt": "Mieszkamy w małym ___. (We live in a small town.)",
    "options": [
      "miasta",
      "miastem",
      "mieście"
    ],
    "answer": 2,
    "why": "W for location takes locative."
  },
  {
    "id": "b1-deep-019",
    "skill": "Grammar",
    "prompt": "Myślę o ___. (I am thinking about the future.)",
    "options": [
      "przyszłości",
      "przyszłość",
      "przyszłością"
    ],
    "answer": 0,
    "why": "Myśleć o takes locative."
  },
  {
    "id": "b1-deep-020",
    "skill": "Grammar",
    "prompt": "Spotkamy się przy ___. (We will meet by the station.)",
    "options": [
      "dworcem",
      "dworcu",
      "dworca"
    ],
    "answer": 1,
    "why": "Przy takes locative."
  },
  {
    "id": "b1-deep-021",
    "skill": "Grammar",
    "prompt": "Po ___ pójdziemy na spacer. (After lunch we will go for a walk.)",
    "options": [
      "obiadu",
      "obiadem",
      "obiedzie"
    ],
    "answer": 2,
    "why": "Po meaning after takes locative."
  },
  {
    "id": "b1-deep-022",
    "skill": "Grammar",
    "prompt": "Nowi ___ mieszkają obok. (The new neighbours live next door.)",
    "options": [
      "sąsiedzi",
      "sąsiadów",
      "sąsiadami"
    ],
    "answer": 0,
    "why": "The subject uses nominative."
  },
  {
    "id": "b1-deep-023",
    "skill": "Grammar",
    "prompt": "Te dzieci są ___. (These children are tired.)",
    "options": [
      "zmęczonych",
      "zmęczone",
      "zmęczeni"
    ],
    "answer": 1,
    "why": "Dzieci takes non-masculine-personal plural agreement."
  },
  {
    "id": "b1-deep-024",
    "skill": "Grammar",
    "prompt": "Panie ___, proszę zaczekać. (Mr Marek, please wait.)",
    "options": [
      "Marek",
      "Markiem",
      "Marku"
    ],
    "answer": 2,
    "why": "Use vocative when addressing someone directly."
  },
  {
    "id": "b1-deep-025",
    "skill": "Grammar",
    "prompt": "Droga ___, dziękuję za list. (Dear Ania, thank you for the letter.)",
    "options": [
      "Aniu",
      "Ania",
      "Anią"
    ],
    "answer": 0,
    "why": "Ania becomes Aniu in vocative."
  },
  {
    "id": "b1-deep-026",
    "skill": "Grammar",
    "prompt": "Wreszcie ___ cały raport. (I finally wrote the whole report.)",
    "options": [
      "napiszę",
      "napisałem",
      "piszę"
    ],
    "answer": 1,
    "why": "The completed past action uses perfective."
  },
  {
    "id": "b1-deep-027",
    "skill": "Grammar",
    "prompt": "Codziennie ___ przed snem. (I read every day before bed.)",
    "options": [
      "przeczytam",
      "czytać",
      "czytam"
    ],
    "answer": 2,
    "why": "A regular present habit uses imperfective."
  },
  {
    "id": "b1-deep-028",
    "skill": "Grammar",
    "prompt": "Gdybym miał czas, ___ na basen. (If I had time, I would go to the pool.)",
    "options": [
      "poszedłbym",
      "poszedłem",
      "pójdę"
    ],
    "answer": 0,
    "why": "Use the conditional for the hypothetical result."
  },
  {
    "id": "b1-deep-029",
    "skill": "Grammar",
    "prompt": "Ten pokój jest ___ niż tamten. (This room is bigger than that one.)",
    "options": [
      "duży",
      "większy",
      "największy"
    ],
    "answer": 1,
    "why": "Niż introduces a comparative."
  },
  {
    "id": "b1-deep-030",
    "skill": "Grammar",
    "prompt": "To jest osoba, ___ ufam. (This is a person I trust.)",
    "options": [
      "którą",
      "która",
      "której"
    ],
    "answer": 2,
    "why": "Ufać takes dative."
  },
  {
    "id": "b1-deep-031",
    "skill": "Grammar",
    "prompt": "Zostałem w domu, ___ byłem chory. (I stayed home because I was ill.)",
    "options": [
      "ponieważ",
      "dlatego",
      "więc"
    ],
    "answer": 0,
    "why": "Ponieważ introduces a reason."
  },
  {
    "id": "b1-deep-032",
    "skill": "Grammar",
    "prompt": "Było zimno, ___ założyłam kurtkę. (It was cold, so I put on a jacket.)",
    "options": [
      "żeby",
      "więc",
      "ponieważ"
    ],
    "answer": 1,
    "why": "Więc introduces a consequence."
  },
  {
    "id": "b1-deep-033",
    "skill": "Grammar",
    "prompt": "Proszę ___ na swoją kolej. (Please wait for your turn.)",
    "options": [
      "poczekam",
      "poczekałem",
      "poczekać"
    ],
    "answer": 2,
    "why": "Proszę plus infinitive is a polite instruction."
  },
  {
    "id": "b1-deep-034",
    "skill": "Grammar",
    "prompt": "Wczoraj studenci ___ egzamin. (Yesterday the students passed the exam.)",
    "options": [
      "zdali",
      "zdały",
      "zdał"
    ],
    "answer": 0,
    "why": "Masculine-personal plural takes -li."
  },
  {
    "id": "b1-deep-035",
    "skill": "Grammar",
    "prompt": "Jutro będę ___ w domu. (Tomorrow I will work from home.)",
    "options": [
      "pracowałem",
      "pracować",
      "pracuję"
    ],
    "answer": 1,
    "why": "Będę plus infinitive forms the imperfective future."
  },
  {
    "id": "b1-deep-036",
    "skill": "Grammar",
    "prompt": "W ___ tygodniu odwiedzę przyjaciół. (Next week I will visit friends.)",
    "options": [
      "pszyszłym",
      "przyszłum",
      "przyszłym"
    ],
    "answer": 2,
    "why": "Remember the spelling of przyszły."
  }
]);

DIAGNOSTIC.push(...[
  {
    "id": "diag-deep-text-6",
    "skill": "Reading",
    "passage": "Ogłoszenie: Do wynajęcia jasny pokój w mieszkaniu trzypokojowym. Kuchnia i łazienka są wspólne. W cenie najmu nie ma opłat za prąd.",
    "prompt": "Co wynika z ogłoszenia?",
    "options": [
      "Za prąd płaci się osobno",
      "Pokój ma własną kuchnię",
      "Mieszkanie ma tylko jeden pokój"
    ],
    "answer": 0,
    "why": "Nie ma w cenie means not included."
  },
  {
    "id": "diag-deep-text-7",
    "skill": "Reading",
    "passage": "Szanowni Klienci, z powodu inwentaryzacji sklep będzie zamknięty w poniedziałek. Zamówienia internetowe złożone tego dnia wyślemy we wtorek.",
    "prompt": "Kiedy zostaną wysłane poniedziałkowe zamówienia?",
    "options": [
      "W poniedziałek",
      "We wtorek",
      "W środę"
    ],
    "answer": 1,
    "why": "The shop explicitly gives Tuesday as dispatch day."
  },
  {
    "id": "diag-deep-text-8",
    "skill": "Reading",
    "passage": "Kupiłam bilet na koncert, choć nie znałam zespołu. Muzyka bardzo mi się spodobała, ale sala była za mała i trudno było znaleźć miejsce.",
    "prompt": "Jak autorka ocenia koncert?",
    "options": [
      "Nie podobała jej się muzyka",
      "Nie poszła na koncert",
      "Podobała jej się muzyka, ale nie warunki"
    ],
    "answer": 2,
    "why": "Ale contrasts the positive and negative details."
  },
  {
    "id": "diag-deep-text-9",
    "skill": "Reading",
    "passage": "Osoby zainteresowane kursem powinny przesłać formularz do 10 maja. Opłatę należy wnieść dopiero po otrzymaniu potwierdzenia przyjęcia.",
    "prompt": "Kiedy należy zapłacić?",
    "options": [
      "Po potwierdzeniu przyjęcia",
      "Przed wysłaniem formularza",
      "Zawsze 10 maja"
    ],
    "answer": 0,
    "why": "Dopiero po means only after."
  },
  {
    "id": "diag-deep-text-10",
    "skill": "Reading",
    "passage": "Firma szuka pracownika do obsługi klientów. Doświadczenie jest mile widziane, ale nie jest konieczne. Zapewniamy szkolenie w pierwszym tygodniu pracy.",
    "prompt": "Czy trzeba mieć doświadczenie?",
    "options": [
      "Tak, co najmniej rok",
      "Nie, firma oferuje szkolenie",
      "Tak, szkolenie jest płatne"
    ],
    "answer": 1,
    "why": "Mile widziane means welcome, not mandatory."
  },
  {
    "id": "diag-deep-text-11",
    "skill": "Reading",
    "passage": "Cześć, Olu! Nie zdążę na nasze spotkanie o piątej, bo muszę odebrać dziecko z przedszkola. Czy możemy spotkać się godzinę później w tej samej kawiarni?",
    "prompt": "Co proponuje nadawca?",
    "options": [
      "Zmienić kawiarnię",
      "Odwołać spotkanie",
      "Spotkać się o szóstej"
    ],
    "answer": 2,
    "why": "Godzinę później means one hour later."
  },
  {
    "id": "diag-deep-work-0",
    "skill": "Vocabulary",
    "prompt": "Which phrase means “apply for a position”?",
    "options": [
      "ubiegać się o stanowisko",
      "podpisać umowę",
      "wziąć urlop"
    ],
    "answer": 0,
    "why": "Learn the complete expression: ubiegać się o stanowisko = apply for a position. Say it aloud, then use it in a sentence."
  },
  {
    "id": "diag-deep-housing-0",
    "skill": "Vocabulary",
    "prompt": "Which phrase means “rent a flat”?",
    "options": [
      "wynająć mieszkanie",
      "wpłacić kaucję",
      "zgłosić awarię"
    ],
    "answer": 0,
    "why": "Learn the complete expression: wynająć mieszkanie = rent a flat. Say it aloud, then use it in a sentence."
  },
  {
    "id": "diag-deep-health-0",
    "skill": "Vocabulary",
    "prompt": "Which phrase means “make an appointment”?",
    "options": [
      "umówić się na wizytę",
      "mieć gorączkę",
      "wykupić receptę"
    ],
    "answer": 0,
    "why": "Learn the complete expression: umówić się na wizytę = make an appointment. Say it aloud, then use it in a sentence."
  },
  {
    "id": "diag-deep-travel-0",
    "skill": "Vocabulary",
    "prompt": "Which phrase means “buy a return ticket”?",
    "options": [
      "kupić bilet powrotny",
      "przesiąść się",
      "zgubić bagaż"
    ],
    "answer": 0,
    "why": "Learn the complete expression: kupić bilet powrotny = buy a return ticket. Say it aloud, then use it in a sentence."
  },
  {
    "id": "diag-deep-education-0",
    "skill": "Vocabulary",
    "prompt": "Which phrase means “pass an exam”?",
    "options": [
      "zdać egzamin",
      "oblać egzamin",
      "robić postępy"
    ],
    "answer": 0,
    "why": "Learn the complete expression: zdać egzamin = pass an exam. Say it aloud, then use it in a sentence."
  },
  {
    "id": "diag-deep-services-0",
    "skill": "Vocabulary",
    "prompt": "Which phrase means “make a complaint”?",
    "options": [
      "złożyć reklamację",
      "zwrócić towar",
      "zapłacić kartą"
    ],
    "answer": 0,
    "why": "Learn the complete expression: złożyć reklamację = make a complaint. Say it aloud, then use it in a sentence."
  },
  {
    "id": "diag-deep-administration-0",
    "skill": "Vocabulary",
    "prompt": "Which phrase means “submit an application”?",
    "options": [
      "złożyć wniosek",
      "okazać dowód tożsamości",
      "uzupełnić dokumenty"
    ],
    "answer": 0,
    "why": "Learn the complete expression: złożyć wniosek = submit an application. Say it aloud, then use it in a sentence."
  },
  {
    "id": "diag-deep-relationships-0",
    "skill": "Vocabulary",
    "prompt": "Which phrase means “keep in touch”?",
    "options": [
      "utrzymywać kontakt",
      "ufać przyjacielowi",
      "zawrzeć znajomość"
    ],
    "answer": 0,
    "why": "Learn the complete expression: utrzymywać kontakt = keep in touch. Say it aloud, then use it in a sentence."
  },
  {
    "id": "diag-deep-environment-0",
    "skill": "Vocabulary",
    "prompt": "Which phrase means “sort waste”?",
    "options": [
      "segregować odpady",
      "oszczędzać wodę",
      "ograniczyć zużycie energii"
    ],
    "answer": 0,
    "why": "Learn the complete expression: segregować odpady = sort waste. Say it aloud, then use it in a sentence."
  },
  {
    "id": "diag-deep-opinions-0",
    "skill": "Vocabulary",
    "prompt": "Which phrase means “express an opinion”?",
    "options": [
      "wyrazić opinię",
      "uzasadnić wybór",
      "zgodzić się z kimś"
    ],
    "answer": 0,
    "why": "Learn the complete expression: wyrazić opinię = express an opinion. Say it aloud, then use it in a sentence."
  },
  {
    "id": "diag-deep-technology-0",
    "skill": "Vocabulary",
    "prompt": "Which phrase means “download an app”?",
    "options": [
      "pobrać aplikację",
      "założyć konto",
      "wysłać załącznik"
    ],
    "answer": 0,
    "why": "Learn the complete expression: pobrać aplikację = download an app. Say it aloud, then use it in a sentence."
  },
  {
    "id": "diag-deep-culture-0",
    "skill": "Vocabulary",
    "prompt": "Which phrase means “see an exhibition”?",
    "options": [
      "obejrzeć wystawę",
      "kupić wejściówkę",
      "polecić książkę"
    ],
    "answer": 0,
    "why": "Learn the complete expression: obejrzeć wystawę = see an exhibition. Say it aloud, then use it in a sentence."
  }
]);

DIAGNOSTIC.push(...[
  {
    "id": "phase2-comprehension-0-0-diag",
    "skill": "Reading",
    "passage": "Biblioteka osiedlowa przez trzy tygodnie była zamknięta z powodu remontu. Od poniedziałku czytelnicy mogą znów wypożyczać książki, ale czytelnia będzie dostępna dopiero w następnym miesiącu. Wprowadzono też możliwość zwrotu książek przez specjalną skrzynkę przed wejściem. Dzięki temu osoby pracujące do późna nie muszą się spieszyć przed zamknięciem biblioteki. Dyrektorka zapowiada, że w soboty będą organizowane spotkania dla dzieci.",
    "prompt": "Co można już robić?",
    "options": [
      "Wypożyczać książki",
      "Korzystać z czytelni",
      "Uczestniczyć codziennie w spotkaniach"
    ],
    "answer": 0,
    "why": "Czytelnia otworzy się później."
  },
  {
    "id": "phase2-comprehension-0-1-diag",
    "skill": "Reading",
    "passage": "Biblioteka osiedlowa przez trzy tygodnie była zamknięta z powodu remontu. Od poniedziałku czytelnicy mogą znów wypożyczać książki, ale czytelnia będzie dostępna dopiero w następnym miesiącu. Wprowadzono też możliwość zwrotu książek przez specjalną skrzynkę przed wejściem. Dzięki temu osoby pracujące do późna nie muszą się spieszyć przed zamknięciem biblioteki. Dyrektorka zapowiada, że w soboty będą organizowane spotkania dla dzieci.",
    "prompt": "Komu szczególnie pomoże skrzynka?",
    "options": [
      "Tylko dzieciom",
      "Pracownikom remontu",
      "Osobom pracującym do późna"
    ],
    "answer": 2,
    "why": "Zwrot nie zależy od godzin otwarcia."
  },
  {
    "id": "phase2-comprehension-2-0-diag",
    "skill": "Reading",
    "passage": "Mieszkańcy jednego bloku zauważyli, że wiele osób wyrzuca sprawne przedmioty podczas przeprowadzek. Postanowili urządzić w piwnicy miejsce, gdzie można zostawić książki, naczynia i drobne sprzęty. Każdy może coś zabrać bez opłaty. Nie wolno jednak zostawiać zepsutych urządzeń ani żywności. Początkowo pomysł popierało niewiele osób, ale po miesiącu półki były pełne. Teraz mieszkańcy planują podobną akcję na sąsiednim osiedlu.",
    "prompt": "Jaki jest cel inicjatywy?",
    "options": [
      "Zbieranie żywności",
      "Ponowne wykorzystanie rzeczy",
      "Sprzedaż nowych urządzeń"
    ],
    "answer": 1,
    "why": "Przedmioty są dostępne bez opłaty."
  },
  {
    "id": "phase2-comprehension-2-1-diag",
    "skill": "Reading",
    "passage": "Mieszkańcy jednego bloku zauważyli, że wiele osób wyrzuca sprawne przedmioty podczas przeprowadzek. Postanowili urządzić w piwnicy miejsce, gdzie można zostawić książki, naczynia i drobne sprzęty. Każdy może coś zabrać bez opłaty. Nie wolno jednak zostawiać zepsutych urządzeń ani żywności. Początkowo pomysł popierało niewiele osób, ale po miesiącu półki były pełne. Teraz mieszkańcy planują podobną akcję na sąsiednim osiedlu.",
    "prompt": "Jak zmieniło się zainteresowanie?",
    "options": [
      "Wzrosło",
      "Zmalało",
      "Nie zmieniło się"
    ],
    "answer": 0,
    "why": "Po miesiącu półki były pełne."
  },
  {
    "id": "phase2-comprehension-4-0-diag",
    "skill": "Reading",
    "passage": "Dom kultury zaprasza na czterotygodniowy kurs gotowania dla dorosłych. Zajęcia odbywają się we wtorki wieczorem. Organizator zapewnia składniki i sprzęt, dlatego uczestnicy nie muszą niczego przynosić poza fartuchem. Kurs jest przeznaczony także dla osób, które nigdy wcześniej nie gotowały. Liczba miejsc jest ograniczona. Rezygnacja do tygodnia przed rozpoczęciem kursu pozwala odzyskać całą opłatę.",
    "prompt": "Dla kogo jest kurs?",
    "options": [
      "Tylko dla kucharzy",
      "Wyłącznie dla dzieci",
      "Także dla początkujących"
    ],
    "answer": 2,
    "why": "Nie trzeba mieć doświadczenia."
  },
  {
    "id": "phase2-comprehension-4-1-diag",
    "skill": "Reading",
    "passage": "Dom kultury zaprasza na czterotygodniowy kurs gotowania dla dorosłych. Zajęcia odbywają się we wtorki wieczorem. Organizator zapewnia składniki i sprzęt, dlatego uczestnicy nie muszą niczego przynosić poza fartuchem. Kurs jest przeznaczony także dla osób, które nigdy wcześniej nie gotowały. Liczba miejsc jest ograniczona. Rezygnacja do tygodnia przed rozpoczęciem kursu pozwala odzyskać całą opłatę.",
    "prompt": "Co należy przynieść?",
    "options": [
      "Własny garnek",
      "Fartuch",
      "Wszystkie składniki"
    ],
    "answer": 1,
    "why": "Sprzęt i składniki zapewnia organizator."
  },
  {
    "id": "phase2-comprehension-6-0-diag",
    "skill": "Reading",
    "passage": "Kiedy firma wprowadziła możliwość pracy z domu, Marta była zachwycona. Nie musiała codziennie dojeżdżać do biura i miała więcej czasu na śniadanie z rodziną. Po kilku tygodniach zauważyła jednak, że trudno jej oddzielić pracę od odpoczynku. Często odpowiadała na wiadomości wieczorem. Ustaliła więc stałe godziny pracy i zaczęła dwa razy w tygodniu przychodzić do biura. Teraz uważa, że takie rozwiązanie najlepiej jej odpowiada.",
    "prompt": "Jaki problem zauważyła Marta?",
    "options": [
      "Trudno było oddzielić pracę od odpoczynku",
      "Nie miała internetu",
      "Nie mogła dojechać do biura"
    ],
    "answer": 0,
    "why": "Odpowiadała na wiadomości wieczorem."
  },
  {
    "id": "phase2-comprehension-6-1-diag",
    "skill": "Reading",
    "passage": "Kiedy firma wprowadziła możliwość pracy z domu, Marta była zachwycona. Nie musiała codziennie dojeżdżać do biura i miała więcej czasu na śniadanie z rodziną. Po kilku tygodniach zauważyła jednak, że trudno jej oddzielić pracę od odpoczynku. Często odpowiadała na wiadomości wieczorem. Ustaliła więc stałe godziny pracy i zaczęła dwa razy w tygodniu przychodzić do biura. Teraz uważa, że takie rozwiązanie najlepiej jej odpowiada.",
    "prompt": "Jak rozwiązała problem?",
    "options": [
      "Zrezygnowała z pracy",
      "Pracuje tylko wieczorami",
      "Połączyła pracę w domu z pracą w biurze"
    ],
    "answer": 2,
    "why": "Ustaliła godziny i wraca do biura dwa razy w tygodniu."
  },
  {
    "id": "phase2-comprehension-8-0-diag",
    "skill": "Reading",
    "passage": "W sobotę w centrum dzielnicy odbyło się spotkanie, podczas którego wolontariusze pomagali naprawiać drobne przedmioty. Jedni przynieśli lampy, inni rowery i ubrania. Nie wszystkie rzeczy udało się naprawić, ale uczestnicy nauczyli się rozpoznawać proste usterki. Organizatorzy podkreślają, że nie prowadzą profesjonalnego serwisu. Chcą przede wszystkim zachęcić ludzi do zastanowienia się, zanim wyrzucą rzecz, która jeszcze może się przydać.",
    "prompt": "Co było głównym celem spotkania?",
    "options": [
      "Otwarcie profesjonalnego serwisu",
      "Zachęcenie do naprawiania rzeczy",
      "Sprzedaż rowerów"
    ],
    "answer": 1,
    "why": "Organizatorzy chcą zmienić nawyki."
  },
  {
    "id": "phase2-comprehension-8-1-diag",
    "skill": "Reading",
    "passage": "W sobotę w centrum dzielnicy odbyło się spotkanie, podczas którego wolontariusze pomagali naprawiać drobne przedmioty. Jedni przynieśli lampy, inni rowery i ubrania. Nie wszystkie rzeczy udało się naprawić, ale uczestnicy nauczyli się rozpoznawać proste usterki. Organizatorzy podkreślają, że nie prowadzą profesjonalnego serwisu. Chcą przede wszystkim zachęcić ludzi do zastanowienia się, zanim wyrzucą rzecz, która jeszcze może się przydać.",
    "prompt": "Czy wszystkie rzeczy naprawiono?",
    "options": [
      "Nie",
      "Tak",
      "Nie wiadomo"
    ],
    "answer": 0,
    "why": "Tekst mówi wprost, że nie wszystkie."
  },
  {
    "id": "phase2-grammar-0-diag",
    "skill": "Grammar",
    "prompt": "Nie otrzymałam jeszcze ___ na mój list. (I have not yet received a reply to my letter.)",
    "options": [
      "odpowiedzi",
      "odpowiedź",
      "odpowiedzią"
    ],
    "answer": 0,
    "why": "Negated direct object: genitive."
  },
  {
    "id": "phase2-grammar-1-diag",
    "skill": "Grammar",
    "prompt": "Brakuje nam wolnego ___. (We lack free time.)",
    "options": [
      "czas",
      "czasem",
      "czasu"
    ],
    "answer": 2,
    "why": "Brakować takes genitive for what is missing."
  },
  {
    "id": "phase2-grammar-2-diag",
    "skill": "Grammar",
    "prompt": "Wracam właśnie z ___. (I am just returning from work.)",
    "options": [
      "pracą",
      "pracy",
      "pracę"
    ],
    "answer": 1,
    "why": "Z meaning from takes genitive."
  },
  {
    "id": "phase2-grammar-3-diag",
    "skill": "Grammar",
    "prompt": "Przyglądam się nowemu ___. (I am looking closely at the new building.)",
    "options": [
      "budynkowi",
      "budynek",
      "budynkiem"
    ],
    "answer": 0,
    "why": "Przyglądać się takes dative."
  },
  {
    "id": "phase2-grammar-4-diag",
    "skill": "Grammar",
    "prompt": "Dziękujemy wszystkim ___. (We thank all participants.)",
    "options": [
      "uczestników",
      "uczestnikami",
      "uczestnikom"
    ],
    "answer": 2,
    "why": "Dziękować takes dative for the person."
  },
  {
    "id": "phase2-grammar-5-diag",
    "skill": "Grammar",
    "prompt": "Oddałam książkę ___. (I returned the book to my friend.)",
    "options": [
      "koleżanką",
      "koleżance",
      "koleżankę"
    ],
    "answer": 1,
    "why": "The recipient takes dative."
  },
  {
    "id": "phase2-grammar-6-diag",
    "skill": "Grammar",
    "prompt": "Zaprosiłem nowych ___ na kolację. (I invited the new neighbours to dinner.)",
    "options": [
      "sąsiadów",
      "sąsiedzi",
      "sąsiadami"
    ],
    "answer": 0,
    "why": "Masculine-personal plural accusative matches genitive."
  },
  {
    "id": "phase2-grammar-7-diag",
    "skill": "Grammar",
    "prompt": "Proszę podpisać tę ___. (Please sign this agreement.)",
    "options": [
      "umowa",
      "umową",
      "umowę"
    ],
    "answer": 2,
    "why": "The direct object takes accusative."
  },
  {
    "id": "phase2-grammar-8-diag",
    "skill": "Grammar",
    "prompt": "Czekamy na ___ wiadomość. (We are waiting for an important message.)",
    "options": [
      "ważna",
      "ważną",
      "ważnej"
    ],
    "answer": 1,
    "why": "Czekać na takes accusative."
  },
  {
    "id": "phase2-grammar-9-diag",
    "skill": "Grammar",
    "prompt": "Zajmuję się ___ klientów. (I deal with customer service.)",
    "options": [
      "obsługą",
      "obsługę",
      "obsługi"
    ],
    "answer": 0,
    "why": "Zajmować się takes instrumental."
  },
  {
    "id": "phase2-grammar-10-diag",
    "skill": "Grammar",
    "prompt": "Rozmawiałam z nowym ___. (I spoke with the new manager.)",
    "options": [
      "kierownika",
      "kierownikowi",
      "kierownikiem"
    ],
    "answer": 2,
    "why": "Z meaning with takes instrumental."
  },
  {
    "id": "phase2-grammar-11-diag",
    "skill": "Grammar",
    "prompt": "Jedziemy nad morze ___. (We are going to the seaside by car.)",
    "options": [
      "samochód",
      "samochodem",
      "samochodu"
    ],
    "answer": 1,
    "why": "Means of transport takes instrumental."
  },
  {
    "id": "phase2-grammar-12-diag",
    "skill": "Grammar",
    "prompt": "Myślimy o wspólnym ___. (We are thinking about a trip together.)",
    "options": [
      "wyjeździe",
      "wyjazd",
      "wyjazdem"
    ],
    "answer": 0,
    "why": "O meaning about takes locative."
  },
  {
    "id": "phase2-grammar-13-diag",
    "skill": "Grammar",
    "prompt": "Spotkamy się przy głównym ___. (We will meet by the main entrance.)",
    "options": [
      "wejście",
      "wejściem",
      "wejściu"
    ],
    "answer": 2,
    "why": "Przy takes locative."
  },
  {
    "id": "phase2-grammar-14-diag",
    "skill": "Grammar",
    "prompt": "Po długiej ___ wróciłam do nauki. (After a long break I returned to studying.)",
    "options": [
      "przerwą",
      "przerwie",
      "przerwę"
    ],
    "answer": 1,
    "why": "Po in this time expression takes locative."
  },
  {
    "id": "phase2-grammar-15-diag",
    "skill": "Grammar",
    "prompt": "Obie koleżanki są ___. (Both female friends are ready.)",
    "options": [
      "gotowe",
      "gotowi",
      "gotowych"
    ],
    "answer": 0,
    "why": "Non-masculine-personal plural agreement."
  },
  {
    "id": "phase2-grammar-16-diag",
    "skill": "Grammar",
    "prompt": "Ci pracownicy są bardzo ___. (These employees are very experienced.)",
    "options": [
      "doświadczone",
      "doświadczonych",
      "doświadczeni"
    ],
    "answer": 2,
    "why": "Masculine-personal plural agreement."
  },
  {
    "id": "phase2-grammar-17-diag",
    "skill": "Grammar",
    "prompt": "Drogi ___, dziękuję za pomoc. (Dear Piotr, thank you for your help.)",
    "options": [
      "Piotrem",
      "Piotrze",
      "Piotr"
    ],
    "answer": 1,
    "why": "Direct address uses vocative."
  },
  {
    "id": "phase2-grammar-18-diag",
    "skill": "Grammar",
    "prompt": "Pani ___, czy ma pani chwilę? (Ms Anna, do you have a moment?)",
    "options": [
      "Anno",
      "Anna",
      "Anną"
    ],
    "answer": 0,
    "why": "Anna becomes Anno in direct address."
  },
  {
    "id": "phase2-grammar-19-diag",
    "skill": "Grammar",
    "prompt": "Codziennie rano ___ wiadomości. (Every morning I read the news.)",
    "options": [
      "przeczytam",
      "czytałem",
      "czytam"
    ],
    "answer": 2,
    "why": "Repeated present actions use imperfective."
  },
  {
    "id": "phase2-grammar-20-diag",
    "skill": "Grammar",
    "prompt": "Wczoraj ___ całą książkę od początku do końca. (Yesterday I read the whole book from beginning to end.)",
    "options": [
      "czytam",
      "przeczytałam",
      "przeczytam"
    ],
    "answer": 1,
    "why": "A completed past action uses perfective here."
  },
  {
    "id": "phase2-grammar-21-diag",
    "skill": "Grammar",
    "prompt": "Na twoim miejscu ___ z szefem. (In your place I would talk to the boss.)",
    "options": [
      "porozmawiałbym",
      "porozmawiam",
      "porozmawiasz"
    ],
    "answer": 0,
    "why": "-bym expresses hypothetical advice."
  },
  {
    "id": "phase2-grammar-22-diag",
    "skill": "Grammar",
    "prompt": "Gdybyśmy mieli więcej czasu, ___ w góry. (If we had more time, we would go to the mountains.)",
    "options": [
      "pojedziemy",
      "jedziemy",
      "pojechalibyśmy"
    ],
    "answer": 2,
    "why": "Match gdybyśmy with the conditional plural."
  },
  {
    "id": "phase2-grammar-23-diag",
    "skill": "Grammar",
    "prompt": "To jest osoba, ___ ufam. (This is a person whom I trust.)",
    "options": [
      "która",
      "której",
      "którą"
    ],
    "answer": 1,
    "why": "Ufać takes dative; feminine relative pronoun is której."
  },
  {
    "id": "phase2-grammar-24-diag",
    "skill": "Grammar",
    "prompt": "Nie znam człowieka, ___ tu mieszka. (I do not know the man who lives here.)",
    "options": [
      "który",
      "którego",
      "którym"
    ],
    "answer": 0,
    "why": "The relative pronoun is the subject of mieszka."
  },
  {
    "id": "phase2-grammar-25-diag",
    "skill": "Grammar",
    "prompt": "___ było zimno, poszliśmy na spacer. (Although it was cold, we went for a walk.)",
    "options": [
      "Ponieważ",
      "Dlatego",
      "Chociaż"
    ],
    "answer": 2,
    "why": "Chociaż introduces contrast."
  },
  {
    "id": "phase2-grammar-26-diag",
    "skill": "Grammar",
    "prompt": "Zostałam w domu, ___ źle się czułam. (I stayed at home because I felt unwell.)",
    "options": [
      "żeby",
      "ponieważ",
      "dlatego"
    ],
    "answer": 1,
    "why": "Ponieważ introduces a reason."
  },
  {
    "id": "phase2-grammar-27-diag",
    "skill": "Grammar",
    "prompt": "Ten pokój jest ___ od tamtego. (This room is bigger than that one.)",
    "options": [
      "większy",
      "największy",
      "dużego"
    ],
    "answer": 0,
    "why": "Use comparative with od."
  },
  {
    "id": "phase2-grammar-28-diag",
    "skill": "Grammar",
    "prompt": "To był ___ wykład na całym kursie. (It was the most interesting lecture in the whole course.)",
    "options": [
      "ciekawszego",
      "ciekawym",
      "najciekawszy"
    ],
    "answer": 2,
    "why": "Naj- forms the superlative."
  },
  {
    "id": "phase2-grammar-29-diag",
    "skill": "Grammar",
    "prompt": "Proszę, ___ okno przed wyjściem. (Please close the window before leaving.)",
    "options": [
      "zamknął",
      "zamknij",
      "zamkniesz"
    ],
    "answer": 1,
    "why": "Informal singular imperative."
  },
  {
    "id": "phase2-grammar-30-diag",
    "skill": "Grammar",
    "prompt": "Jutro będziemy ___ wyniki badań. (Tomorrow we will be discussing the test results.)",
    "options": [
      "omawiać",
      "omówimy",
      "omawiamy"
    ],
    "answer": 0,
    "why": "Będziemy plus imperfective infinitive."
  },
  {
    "id": "phase2-grammar-31-diag",
    "skill": "Grammar",
    "prompt": "___ otrzymasz odpowiedź. (You will receive an answer soon.)",
    "options": [
      "Wkrutce",
      "W krótce",
      "Wkrótce"
    ],
    "answer": 2,
    "why": "Wkrótce is written together with ó."
  }
]);

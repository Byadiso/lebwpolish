import PolishListen from '../components/PolishListen';
import IconText from "../components/IconText";
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
export default function B1UltimateMastery() {
  const [userInput, setUserInput] = useState("");
  const [currentLevel, setCurrentLevel] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [streak, setStreak] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const inputRef = useRef(null);
  const challenges = [{
    context: "Possession",
    prompt: "To jest samochód (mój, starszy brat).",
    target: "mojego starszego brata",
    logic: "A noun naming the possessor takes the genitive in this construction.",
    tutorTip: "Masculine personal Genitive: Adjectives -ego, Nouns -a."
  }, {
    context: "Negation",
    prompt: "Szukam (dobra praca), ale nie widzę (żadna oferta).",
    target: "dobrej pracy żadnej oferty",
    logic: "A negated direct object normally changes from accusative to genitive; szukać itself also takes genitive.",
    tutorTip: "Feminine Genitive: Adjectives -ej, Nouns -y/-i."
  }, {
    context: "Profession",
    prompt: "Mój ojciec jest (emerytowany policjant).",
    target: "emerytowanym policjantem",
    logic: "A noun naming a profession after być normally takes the instrumental.",
    tutorTip: "Masculine Instrumental: Adjectives -ym, Nouns -em."
  }, {
    context: "Quantity",
    prompt: "W tym biurze pracuje siedem (młoda kobieta).",
    target: "młodych kobiet",
    logic: "In this counting construction, siedem requires the genitive plural.",
    tutorTip: "Here: młode kobiety → młodych kobiet. Genitive plural noun endings vary; learn each pattern."
  }, {
    context: "Interests",
    prompt: "Interesuję się (nowoczesna architektura).",
    target: "nowoczesną architekturą",
    logic: "Interesować się governs the instrumental case.",
    tutorTip: "Feminine Instrumental: Both end in -ą."
  }, {
    context: "Travel",
    prompt: "Mieszkam w (stara, piękna kamienica).",
    target: "starej pięknej kamienicy",
    logic: "Here w describes location and takes the locative. Movement to a destination can use another pattern.",
    tutorTip: "Feminine Prepositional: Adjectives -ej, Nouns -y/-i."
  }, {
    context: "Giving",
    prompt: "Daję (ten, mały pies) trochę (woda).",
    target: "temu małemu psu wody",
    logic: "Recipient = Dative; Part of a whole = Genitive.",
    tutorTip: "Most masculine nouns take -owi; pies → psu is a common exception."
  }, {
    context: "Wait/Object",
    prompt: "Czekam na (moja, nowa paczka).",
    target: "moją nową paczkę",
    logic: "Waiting 'na' (object) = Accusative.",
    tutorTip: "Accusative Feminine: Adjectives -ą, Nouns -ę."
  }, {
    context: "Time",
    prompt: "Uczę się polskiego od (trzy miesiące).",
    target: "trzech miesięcy",
    logic: "Duration 'od' triggers Genitive Plural.",
    tutorTip: "Numerical Genitive is a B1 Exam favorite."
  }, {
    context: "Plurality",
    prompt: "Nie mam (twoje stare klucze).",
    target: "twoich starych kluczy",
    logic: "Negative Plural = Genitive Plural.",
    tutorTip: "Plural Genitive Adjectives: -ych/-ich."
  }, {
    context: "Helping",
    prompt: "Pomagam (twoja, młodsza siostra) w nauce.",
    target: "twojej młodszej siostrze",
    logic: "'Pomagać' triggers Dative Case.",
    tutorTip: "Dative Feminine: Adjectives -ej, Nouns -e/-i."
  }, {
    context: "Location",
    prompt: "Spotykamy się przy (okrągły stół).",
    target: "okrągłym stole",
    logic: "Preposition 'przy' = Prepositional Case.",
    tutorTip: "Look for 'ł' to 'l' softening in the noun."
  }, {
    context: "Transportation",
    prompt: "Pojadę do Krakowa (nocny pociąg).",
    target: "nocnym pociągiem",
    logic: "Instrument of transport = Instrumental.",
    tutorTip: "Always use Narzędnik for 'by means of'."
  }, {
    context: "Comparison",
    prompt: "Mój dom jest większy niż (twoje stare mieszkanie).",
    target: "twoje stare mieszkanie",
    logic: "Comparison 'niż' keeps the Case of the first noun.",
    tutorTip: "Nominative stays Nominative here."
  }, {
    context: "Negation",
    prompt: "Nie lubię (ten, głośny sąsiad).",
    target: "tego głośnego sąsiada",
    logic: "Dislike 'nie lubić' = Genitive Case.",
    tutorTip: "Personal Genitive: -ego and -a."
  }, {
    context: "Preposition",
    prompt: "Zostawiłem telefon u (moja, dobra koleżanka).",
    target: "mojej dobrej koleżanki",
    logic: "Preposition 'u' = Genitive Case.",
    tutorTip: "Commonly used for people's houses."
  }, {
    context: "Aspects",
    prompt: "Zawsze (pić - Past) kawę, ale dziś (wypić - Past) herbatę.",
    target: "piłem wypiłem",
    alternatives: ["piłam wypiłam"],
    logic: "Habit vs. One-time completion.",
    tutorTip: "Distinguish Imperfective vs Perfective."
  }, {
    context: "Condition",
    prompt: "Gdybym miał czas, (pisać - Conditional) książkę.",
    target: "pisałbym",
    logic: "Conditional mood: Verb + bym/byś/by.",
    tutorTip: "The particle 'by' attaches to the verb."
  }, {
    context: "Reflexive",
    prompt: "Zawsze (spóźniać się - Present) na lekcje.",
    target: "spóźniam się",
    logic: "Reflexive verbs keep 'się'.",
    tutorTip: "'Się' can float but usually stays after verb."
  }, {
    context: "Final Boss",
    prompt: "To zależy od (nasza, wspólna decyzja).",
    target: "naszej wspólnej decyzji",
    logic: "Depend on 'zależeć od' = Genitive.",
    tutorTip: "Exam tip: 'od' is one of the most used prepositions."
  }];
  challenges.push(...[
  {
    "context": "dopełniacz",
    "prompt": "Nie mam wolnego ___. (I have no free time.)",
    "target": "czasu",
    "logic": "After nie mam, use the genitive.",
    "tutorTip": "Say the whole sentence: Nie mam wolnego czasu."
  },
  {
    "context": "dopełniacz",
    "prompt": "Szukam nowej ___. (I am looking for a new job.)",
    "target": "pracy",
    "logic": "Szukać takes the genitive.",
    "tutorTip": "Say the whole sentence: Szukam nowej pracy."
  },
  {
    "context": "dopełniacz",
    "prompt": "Wracam z ___ o szóstej. (I return from work at six.)",
    "target": "pracy",
    "logic": "Z meaning from takes the genitive.",
    "tutorTip": "Say the whole sentence: Wracam z pracy o szóstej."
  },
  {
    "context": "dopełniacz",
    "prompt": "Potrzebuję ważnego ___. (I need an important document.)",
    "target": "dokumentu",
    "logic": "Potrzebować takes the genitive.",
    "tutorTip": "Say the whole sentence: Potrzebuję ważnego dokumentu."
  },
  {
    "context": "dopełniacz",
    "prompt": "Nie piję ___ wieczorem. (I do not drink coffee in the evening.)",
    "target": "kawy",
    "logic": "Negation changes this direct object to genitive.",
    "tutorTip": "Say the whole sentence: Nie piję kawy wieczorem."
  },
  {
    "context": "celownik",
    "prompt": "Pomagam młodszemu ___. (I help my younger brother.)",
    "target": "bratu",
    "logic": "Pomagać takes the dative.",
    "tutorTip": "Say the whole sentence: Pomagam młodszemu bratu."
  },
  {
    "context": "celownik",
    "prompt": "Dziękuję ___ za pomoc. (Thank you, madam, for your help.)",
    "target": "pani",
    "logic": "Dziękować takes the dative.",
    "tutorTip": "Say the whole sentence: Dziękuję pani za pomoc."
  },
  {
    "context": "celownik",
    "prompt": "Przyglądam się nowemu ___. (I am looking closely at the new building.)",
    "target": "budynkowi",
    "logic": "Przyglądać się takes the dative.",
    "tutorTip": "Say the whole sentence: Przyglądam się nowemu budynkowi."
  },
  {
    "context": "celownik",
    "prompt": "Dzięki ___ znalazłam pracę. (Thanks to my friend I found a job.)",
    "target": "koleżance",
    "logic": "Dzięki takes the dative.",
    "tutorTip": "Say the whole sentence: Dzięki koleżance znalazłam pracę."
  },
  {
    "context": "biernik",
    "prompt": "Czytam ciekawą ___. (I am reading an interesting book.)",
    "target": "książkę",
    "logic": "Czytać takes an accusative object.",
    "tutorTip": "Say the whole sentence: Czytam ciekawą książkę."
  },
  {
    "context": "biernik",
    "prompt": "Czekam na ___. (I am waiting for the bus.)",
    "target": "autobus",
    "logic": "Czekać na takes the accusative.",
    "tutorTip": "Say the whole sentence: Czekam na autobus."
  },
  {
    "context": "biernik",
    "prompt": "Zaprosiłam dobrego ___. (I invited a good male friend.)",
    "target": "kolegę",
    "logic": "Zaprosić takes the accusative.",
    "tutorTip": "Say the whole sentence: Zaprosiłam dobrego kolegę."
  },
  {
    "context": "biernik",
    "prompt": "Odwiedzamy naszych ___. (We are visiting our parents.)",
    "target": "rodziców",
    "logic": "Masculine-personal plural accusative matches genitive.",
    "tutorTip": "Say the whole sentence: Odwiedzamy naszych rodziców."
  },
  {
    "context": "narzędnik",
    "prompt": "Interesuję się ___. (I am interested in history.)",
    "target": "historią",
    "logic": "Interesować się takes the instrumental.",
    "tutorTip": "Say the whole sentence: Interesuję się historią."
  },
  {
    "context": "narzędnik",
    "prompt": "Rozmawiam z ___. (I am talking with my neighbour.)",
    "target": "sąsiadem",
    "logic": "Z meaning with takes the instrumental.",
    "tutorTip": "Say the whole sentence: Rozmawiam z sąsiadem."
  },
  {
    "context": "narzędnik",
    "prompt": "Jadę do miasta ___. (I am going to town by tram.)",
    "target": "tramwajem",
    "logic": "Use instrumental for means of transport.",
    "tutorTip": "Say the whole sentence: Jadę do miasta tramwajem."
  },
  {
    "context": "narzędnik",
    "prompt": "Moja siostra jest ___. (My sister is a doctor.)",
    "target": "lekarką",
    "logic": "A profession after być uses instrumental.",
    "tutorTip": "Say the whole sentence: Moja siostra jest lekarką."
  },
  {
    "context": "miejscownik",
    "prompt": "Mieszkamy w małym ___. (We live in a small town.)",
    "target": "mieście",
    "logic": "W for location takes locative.",
    "tutorTip": "Say the whole sentence: Mieszkamy w małym mieście."
  },
  {
    "context": "miejscownik",
    "prompt": "Myślę o ___. (I am thinking about the future.)",
    "target": "przyszłości",
    "logic": "Myśleć o takes locative.",
    "tutorTip": "Say the whole sentence: Myślę o przyszłości."
  },
  {
    "context": "miejscownik",
    "prompt": "Spotkamy się przy ___. (We will meet by the station.)",
    "target": "dworcu",
    "logic": "Przy takes locative.",
    "tutorTip": "Say the whole sentence: Spotkamy się przy dworcu."
  },
  {
    "context": "miejscownik",
    "prompt": "Po ___ pójdziemy na spacer. (After lunch we will go for a walk.)",
    "target": "obiedzie",
    "logic": "Po meaning after takes locative.",
    "tutorTip": "Say the whole sentence: Po obiedzie pójdziemy na spacer."
  },
  {
    "context": "mianownik",
    "prompt": "Nowi ___ mieszkają obok. (The new neighbours live next door.)",
    "target": "sąsiedzi",
    "logic": "The subject uses nominative.",
    "tutorTip": "Say the whole sentence: Nowi sąsiedzi mieszkają obok."
  },
  {
    "context": "mianownik",
    "prompt": "Te dzieci są ___. (These children are tired.)",
    "target": "zmęczone",
    "logic": "Dzieci takes non-masculine-personal plural agreement.",
    "tutorTip": "Say the whole sentence: Te dzieci są zmęczone."
  },
  {
    "context": "wołacz",
    "prompt": "Panie ___, proszę zaczekać. (Mr Marek, please wait.)",
    "target": "Marku",
    "logic": "Use vocative when addressing someone directly.",
    "tutorTip": "Say the whole sentence: Panie Marku, proszę zaczekać."
  },
  {
    "context": "wołacz",
    "prompt": "Droga ___, dziękuję za list. (Dear Ania, thank you for the letter.)",
    "target": "Aniu",
    "logic": "Ania becomes Aniu in vocative.",
    "tutorTip": "Say the whole sentence: Droga Aniu, dziękuję za list."
  },
  {
    "context": "Aspect",
    "prompt": "Wreszcie ___ cały raport. (I finally wrote the whole report.)",
    "target": "napisałem",
    "logic": "The completed past action uses perfective.",
    "tutorTip": "Say the whole sentence: Wreszcie napisałem cały raport."
  },
  {
    "context": "Aspect",
    "prompt": "Codziennie ___ przed snem. (I read every day before bed.)",
    "target": "czytam",
    "logic": "A regular present habit uses imperfective.",
    "tutorTip": "Say the whole sentence: Codziennie czytam przed snem."
  },
  {
    "context": "Conditional",
    "prompt": "Gdybym miał czas, ___ na basen. (If I had time, I would go to the pool.)",
    "target": "poszedłbym",
    "logic": "Use the conditional for the hypothetical result.",
    "tutorTip": "Say the whole sentence: Gdybym miał czas, poszedłbym na basen."
  },
  {
    "context": "Comparison",
    "prompt": "Ten pokój jest ___ niż tamten. (This room is bigger than that one.)",
    "target": "większy",
    "logic": "Niż introduces a comparative.",
    "tutorTip": "Say the whole sentence: Ten pokój jest większy niż tamten."
  },
  {
    "context": "Pronouns",
    "prompt": "To jest osoba, ___ ufam. (This is a person I trust.)",
    "target": "której",
    "logic": "Ufać takes dative.",
    "tutorTip": "Say the whole sentence: To jest osoba, której ufam."
  },
  {
    "context": "Connectors",
    "prompt": "Zostałem w domu, ___ byłem chory. (I stayed home because I was ill.)",
    "target": "ponieważ",
    "logic": "Ponieważ introduces a reason.",
    "tutorTip": "Say the whole sentence: Zostałem w domu, ponieważ byłem chory."
  },
  {
    "context": "Connectors",
    "prompt": "Było zimno, ___ założyłam kurtkę. (It was cold, so I put on a jacket.)",
    "target": "więc",
    "logic": "Więc introduces a consequence.",
    "tutorTip": "Say the whole sentence: Było zimno, więc założyłam kurtkę."
  },
  {
    "context": "Imperative",
    "prompt": "Proszę ___ na swoją kolej. (Please wait for your turn.)",
    "target": "poczekać",
    "logic": "Proszę plus infinitive is a polite instruction.",
    "tutorTip": "Say the whole sentence: Proszę poczekać na swoją kolej."
  },
  {
    "context": "Agreement",
    "prompt": "Wczoraj studenci ___ egzamin. (Yesterday the students passed the exam.)",
    "target": "zdali",
    "logic": "Masculine-personal plural takes -li.",
    "tutorTip": "Say the whole sentence: Wczoraj studenci zdali egzamin."
  },
  {
    "context": "Future",
    "prompt": "Jutro będę ___ w domu. (Tomorrow I will work from home.)",
    "target": "pracować",
    "logic": "Będę plus infinitive forms the imperfective future.",
    "tutorTip": "Say the whole sentence: Jutro będę pracować w domu."
  },
  {
    "context": "Orthography",
    "prompt": "W ___ tygodniu odwiedzę przyjaciół. (Next week I will visit friends.)",
    "target": "przyszłym",
    "logic": "Remember the spelling of przyszły.",
    "tutorTip": "Say the whole sentence: W przyszłym tygodniu odwiedzę przyjaciół."
  }
]);
  challenges.push(...[{"context": "B1 practice", "prompt": "Dzięki ___ (pomoc) zdążyliśmy na pociąg.", "target": "pomocy", "logic": "Dzięki takes dative.", "tutorTip": "Say the complete sentence: Dzięki pomocy zdążyliśmy na pociąg."}, {"context": "B1 practice", "prompt": "Wbrew ___ (rada) lekarza poszedł do pracy.", "target": "radzie", "logic": "Wbrew takes dative.", "tutorTip": "Say the complete sentence: Wbrew radzie lekarza poszedł do pracy."}, {"context": "B1 practice", "prompt": "Nie mogę znaleźć ___ (klucz, plural).", "target": "kluczy", "logic": "Negated direct object takes genitive.", "tutorTip": "Say the complete sentence: Nie mogę znaleźć kluczy."}, {"context": "B1 practice", "prompt": "Przyglądam się ___ (obraz).", "target": "obrazowi", "logic": "Przyglądać się takes dative.", "tutorTip": "Say the complete sentence: Przyglądam się obrazowi."}, {"context": "B1 practice", "prompt": "Zależy mi na ___ (spokój).", "target": "spokoju", "logic": "Zależeć na takes locative.", "tutorTip": "Say the complete sentence: Zależy mi na spokoju."}, {"context": "B1 practice", "prompt": "Rozmawiamy o ___ (podróż, plural).", "target": "podróżach", "logic": "O takes locative here.", "tutorTip": "Say the complete sentence: Rozmawiamy o podróżach."}, {"context": "B1 practice", "prompt": "Wracam z ___ (biblioteka).", "target": "biblioteki", "logic": "Z meaning from takes genitive.", "tutorTip": "Say the complete sentence: Wracam z biblioteki."}, {"context": "B1 practice", "prompt": "Idę z ___ (siostra).", "target": "siostrą", "logic": "Z meaning with takes instrumental.", "tutorTip": "Say the complete sentence: Idę z siostrą."}, {"context": "B1 practice", "prompt": "Położyłem telefon na ___ (stół).", "target": "stół", "logic": "Na with destination takes accusative.", "tutorTip": "Say the complete sentence: Położyłem telefon na stół."}, {"context": "B1 practice", "prompt": "Telefon leży na ___ (stół).", "target": "stole", "logic": "Na with location takes locative.", "tutorTip": "Say the complete sentence: Telefon leży na stole."}, {"context": "B1 practice", "prompt": "Nie znam ___ (ten człowiek).", "target": "tego człowieka", "logic": "Negation takes genitive here.", "tutorTip": "Say the complete sentence: Nie znam tego człowieka."}, {"context": "B1 practice", "prompt": "Widzę ___ (nowy student).", "target": "nowego studenta", "logic": "Masculine animate accusative matches genitive.", "tutorTip": "Say the complete sentence: Widzę nowego studenta."}, {"context": "B1 practice", "prompt": "Wszyscy ___ (student) przyszli punktualnie.", "target": "studenci", "logic": "Masculine personal nominative plural.", "tutorTip": "Say the complete sentence: Wszyscy studenci przyszli punktualnie."}, {"context": "B1 practice", "prompt": "Dwie ___ (kobieta) czekają na autobus.", "target": "kobiety", "logic": "Dwie takes nominative plural here.", "tutorTip": "Say the complete sentence: Dwie kobiety czekają na autobus."}, {"context": "B1 practice", "prompt": "Pięć ___ (osoba) zapisało się na kurs.", "target": "osób", "logic": "Pięć takes genitive plural here.", "tutorTip": "Say the complete sentence: Pięć osób zapisało się na kurs."}, {"context": "B1 practice", "prompt": "Rozmawiałam z pięcioma ___ (osoba).", "target": "osobami", "logic": "Z meaning with takes instrumental.", "tutorTip": "Say the complete sentence: Rozmawiałam z pięcioma osobami."}, {"context": "B1 practice", "prompt": "To jest ___ (dobry, comparative) rozwiązanie niż poprzednie.", "target": "lepsze", "logic": "Lepsze agrees with neuter rozwiązanie.", "tutorTip": "Say the complete sentence: To jest lepsze rozwiązanie niż poprzednie."}, {"context": "B1 practice", "prompt": "Ania biega ___ (szybko, comparative) niż ja.", "target": "szybciej", "logic": "Compare actions with an adverb.", "tutorTip": "Say the complete sentence: Ania biega szybciej niż ja."}, {"context": "B1 practice", "prompt": "Gdybym miała czas, ___ (pójść, conditional) do kina.", "target": "poszłabym", "logic": "Gdybym pairs with conditional.", "tutorTip": "Say the complete sentence: Gdybym miała czas, poszłabym do kina."}, {"context": "B1 practice", "prompt": "Proszę ___ (otworzyć) okno.", "target": "otworzyć", "logic": "Proszę plus infinitive is a polite instruction.", "tutorTip": "Say the complete sentence: Proszę otworzyć okno."}, {"context": "B1 practice", "prompt": "Nie ___ (zapomnieć, imperative, ty) o spotkaniu!", "target": "zapomnij", "logic": "Zapomnij is the imperative.", "tutorTip": "Say the complete sentence: Nie zapomnij o spotkaniu!"}, {"context": "B1 practice", "prompt": "To jest książka, ___ (który) dostałam od mamy.", "target": "którą", "logic": "The relative pronoun is accusative here.", "tutorTip": "Say the complete sentence: To jest książka, którą dostałam od mamy."}, {"context": "B1 practice", "prompt": "To są ludzie, ___ (który) mi pomogli.", "target": "którzy", "logic": "Masculine personal nominative plural.", "tutorTip": "Say the complete sentence: To są ludzie, którzy mi pomogli."}, {"context": "B1 practice", "prompt": "Wczoraj ___ (napisać, ja, feminine) cały list.", "target": "napisałam", "logic": "Perfective past emphasizes completion.", "tutorTip": "Say the complete sentence: Wczoraj napisałam cały list."}]);
  const current = challenges[currentLevel] || challenges[0];
  const polishChars = ["ą", "ć", "ę", "ł", "ń", "ó", "ś", "ź", "ż"];
  const verifyAnswer = useCallback(() => {
    if (isSuccess || isComplete) return;
    const cleanInput = userInput.trim().toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "");
    const cleanTarget = current.target.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "");
    if (cleanInput === cleanTarget || current.alternatives?.some(answer => answer === cleanInput)) {
      setIsSuccess(true);
      setStreak(s => s + 1);
      setTimeout(() => {
        setIsSuccess(false);
        if (currentLevel < challenges.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setUserInput("");
          setShowHint(false);
        } else {
          setIsComplete(true);
        }
      }, 1200);
    } else {
      setIsError(true);
      setStreak(0);
      setTimeout(() => setIsError(false), 800);
    }
  }, [userInput, current, currentLevel, isSuccess, isComplete]);
  if (isComplete) return <div className="h-screen w-full bg-[#020617] flex items-center justify-center">
        <motion.div initial={{
      scale: 0.8
    }} animate={{
      scale: 1
    }} className="text-center p-6 md:p-20 bg-indigo-600 rounded-[3rem] shadow-2xl">
            <h1 className="text-3xl md:text-6xl font-black italic text-white mb-4">GRAMMAR ROUND COMPLETE</h1>
            <p className="text-indigo-200 font-bold tracking-widest uppercase">20 grammar scenarios completed · keep practising all five B1 skills</p>
            <button onClick={() => window.location.reload()} className="mt-8 px-10 py-4 bg-white text-indigo-600 rounded-2xl font-black uppercase italic tracking-tighter hover:scale-105 transition-transform">Restart Training</button>
        </motion.div>
    </div>;
  return <div className="min-h-screen w-full bg-[#020617] text-white font-sans flex flex-col">
      
      {/* 🚀 NAV: FIXING THE PERCENTAGE & COUNTER */}
      <nav className="p-4 md:p-8 flex-wrap gap-4 border-b border-white/5 flex items-center justify-between sticky top-0 bg-[#020617]/90 backdrop-blur-md z-50">
        <div className="flex items-center gap-6">
          
          <div className="px-4 py-1.5 bg-orange-500/10 border border-orange-500/20 rounded-full flex items-center gap-2">
            <span className="text-[10px] font-black uppercase text-orange-400">Streak</span>
            <span className="text-sm font-bold text-orange-500"><IconText>[icon:flame] </IconText><IconText>{streak}</IconText></span>
          </div>
        </div>

        <div className="flex-1 min-w-[120px] max-w-xl mx-2 md:mx-12 flex flex-col items-center">
            <div className="w-full flex justify-between text-[10px] font-black uppercase text-slate-500 mb-2">
                <span>Course Completion</span>
                <span className={currentLevel === 19 ? "text-emerald-400" : ""}><IconText>{Math.round((currentLevel + (isSuccess ? 1 : 0)) / 20 * 100)}</IconText>%</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div animate={{
            width: `${(currentLevel + (isSuccess ? 1 : 0)) / 20 * 100}%`
          }} className="h-full bg-indigo-500 shadow-[0_0_15px_#6366f1]" />
            </div>
        </div>

        <div className="px-6 py-2 bg-indigo-600 rounded-xl text-xs font-black italic tracking-widest shadow-lg shadow-indigo-600/20">
          UNIT <IconText>{currentLevel + 1}</IconText> / 20
        </div>
      </nav>

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden">
        
        {/* 🥊 LEFT: INTERACTIVE */}
        <div className="lg:col-span-7 p-5 sm:p-10 lg:p-16 flex flex-col justify-center border-r border-white/5 bg-gradient-to-br from-[#020617] to-[#080c1d]">
          <motion.div key={currentLevel} initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }}>
            <span className="inline-block px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-6 rounded">Scenario: <IconText>{current.context}</IconText></span>
            <h2 className="text-2xl sm:text-4xl lg:text-6xl font-black italic tracking-tighter leading-[1.05] mb-12 text-slate-100">
              <IconText>{current.prompt}</IconText><PolishListen text={current.prompt} compact />
            </h2>

            <div className="max-w-3xl relative">
              <input ref={inputRef} value={userInput} onChange={e => setUserInput(e.target.value)} onKeyDown={e => e.key === "Enter" && verifyAnswer()} placeholder="Enter the transformed words..." className={`w-full bg-transparent border-b-4 py-5 text-xl sm:text-3xl lg:text-4xl font-black italic focus:outline-none transition-all
                  ${isSuccess ? 'border-emerald-500 text-emerald-400' : isError ? 'border-red-600 animate-shake' : 'border-white/10 focus:border-indigo-500'}
                `} autoFocus />

              <div className="flex flex-wrap gap-2 mt-8 mb-12">
                {polishChars.map(c => <button key={c} onClick={() => {
                const start = inputRef.current.selectionStart;
                setUserInput(userInput.slice(0, start) + c + userInput.slice(start));
                inputRef.current.focus();
              }} className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-bold text-xl hover:bg-indigo-600 transition-all">
                    <IconText>{c}</IconText>
                  </button>)}
              </div>

              <div className="flex items-center gap-8">
                <button onClick={verifyAnswer} className="bg-indigo-600 hover:bg-indigo-500 px-14 py-6 rounded-[1.5rem] font-black uppercase italic tracking-tighter text-2xl shadow-2xl active:scale-95 transition-all">Verify Answer</button>
                <button onClick={() => setShowHint(!showHint)} className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors underline underline-offset-8">Get Hint (Ctrl+H)</button>
              </div>

              <AnimatePresence>
                {showHint && <motion.div initial={{
                height: 0,
                opacity: 0
              }} animate={{
                height: "auto",
                opacity: 1
              }} className="mt-10 overflow-hidden">
                    <div className="p-8 bg-indigo-500/10 border border-indigo-500/20 rounded-[2rem]">
                        <span className="text-[10px] font-black text-indigo-400 uppercase block mb-2">Target Solution</span>
                        <p className="text-2xl font-bold italic tracking-tight text-indigo-200"><IconText>{current.target}</IconText><PolishListen text={current.target} compact /></p>
                    </div>
                  </motion.div>}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* 🧠 RIGHT: FIXED LOGIC PANEL */}
        <div className="lg:col-span-5 p-12 lg:p-20 bg-[#03081c]/50">
            <div className="sticky top-40 space-y-12">
                <section>
                    <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-8">Grammar Intelligence</h3>
                    <div className="bg-white/5 p-12 rounded-[3.5rem] border border-white/5 shadow-inner">
                        <p className="text-3xl font-bold italic text-slate-200 leading-tight">
                            "<IconText>{current.logic}</IconText>"
                        </p>
                    </div>
                </section>

                <section className="bg-indigo-500/5 p-12 rounded-[3.5rem] border border-indigo-500/10 group hover:bg-indigo-500/10 transition-all">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                        <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">B1 Mastery Tip</span>
                    </div>
                    <p className="text-lg text-slate-400 italic leading-relaxed font-medium">
                        <IconText>{current.tutorTip}</IconText>
                    </p>
                </section>
            </div>
        </div>
      </main>

      {/* 🟠 ORANGE MASTERY MODAL (FOR ERRORS) */}
      <AnimatePresence>
        {isError && <motion.div initial={{
        opacity: 0,
        scale: 0.9
      }} animate={{
        opacity: 1,
        scale: 1
      }} exit={{
        opacity: 0,
        scale: 0.9
      }} className="fixed inset-0 z-[100] flex items-center justify-center p-10 bg-black/80 backdrop-blur-sm">
            <div className="w-full max-w-xl bg-orange-500 p-12 rounded-[4rem] text-center shadow-[0_0_100px_rgba(249,115,22,0.4)]">
                <h4 className="text-7xl font-black italic text-white mb-8">Ouch!</h4>
                <div className="bg-black/20 p-8 rounded-3xl mb-8">
                    <p className="text-white font-bold text-xl leading-relaxed italic">"<IconText>{current.logic}</IconText>"</p>
                </div>
                <p className="text-white/80 font-black uppercase tracking-widest text-xs">Try again • Remember the case rules!</p>
            </div>
          </motion.div>}
      </AnimatePresence>
    </div>;
}

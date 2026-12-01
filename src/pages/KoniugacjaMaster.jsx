import './LearningFlow.css';
import {useAuth} from "../context/AuthContext";
import PolishListen from '../components/PolishListen';
import IconText from "../components/IconText";
import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ═══════════════════════════════════════════════════════════════
   FULL CONJUGATION DATA
═══════════════════════════════════════════════════════════════ */
const CONJUGATION_DATA = {
  "group-m": {
    title: "-m / -sz",
    color: "#6366f1",
    glyph: "α",
    desc: "A-stem verbs — the most stable group",
    verbs: [{
      infinitive: "Czytać",
      perfective: "Przeczytać",
      translation: "to read",
      emoji: "[icon:book]",
      present: [{
        person: "Ja",
        form: "Czytam",
        ending: "m",
        stem: "Czyta",
        rule: "1st sg: stem + -m",
        example: "Czytam książkę codziennie."
      }, {
        person: "Ty",
        form: "Czytasz",
        ending: "sz",
        stem: "Czyta",
        rule: "2nd sg: stem + -sz",
        example: "Co czytasz teraz?"
      }, {
        person: "On/Ona",
        form: "Czyta",
        ending: "",
        stem: "Czyta",
        rule: "3rd sg: pure stem",
        example: "Ona czyta bardzo szybko."
      }, {
        person: "My",
        form: "Czytamy",
        ending: "my",
        stem: "Czyta",
        rule: "1st pl: stem + -my",
        example: "Czytamy razem."
      }, {
        person: "Wy",
        form: "Czytacie",
        ending: "cie",
        stem: "Czyta",
        rule: "2nd pl: stem + -cie",
        example: "Czy czytacie gazetę?"
      }, {
        person: "Oni/One",
        form: "Czytają",
        ending: "ją",
        stem: "Czyta",
        rule: "3rd pl: -ać stems → -ją",
        example: "Oni czytają w ciszy."
      }],
      past: [{
        person: "Ja (M)",
        form: "Czytałem",
        ending: "łem",
        stem: "Czyta",
        rule: "Masc. 1st sg: stem + -łem",
        example: "Czytałem do późna."
      }, {
        person: "Ja (F)",
        form: "Czytałam",
        ending: "łam",
        stem: "Czyta",
        rule: "Fem. 1st sg: stem + -łam",
        example: "Czytałam całą noc."
      }, {
        person: "Ty (M)",
        form: "Czytałeś",
        ending: "łeś",
        stem: "Czyta",
        rule: "Masc. 2nd sg: stem + -łeś",
        example: "Czytałeś tę książkę?"
      }, {
        person: "On",
        form: "Czytał",
        ending: "ł",
        stem: "Czyta",
        rule: "Masc. 3rd sg: stem + -ł",
        example: "On czytał przez godzinę."
      }, {
        person: "Ona",
        form: "Czytała",
        ending: "ła",
        stem: "Czyta",
        rule: "Fem. 3rd sg: stem + -ła",
        example: "Ona czytała powieść."
      }, {
        person: "Oni",
        form: "Czytali",
        ending: "li",
        stem: "Czyta",
        rule: "Masc.pers. pl: ł→l softening",
        example: "Czytali razem na głos."
      }, {
        person: "One",
        form: "Czytały",
        ending: "ły",
        stem: "Czyta",
        rule: "Non-masc. pl: stem + -ły",
        example: "One czytały wieczorem."
      }],
      future: [{
        person: "Ja",
        form: "Będę czytać",
        ending: "czytać",
        stem: "Będę ",
        rule: "Imperfective: będę + inf.",
        example: "Będę czytać jutro."
      }, {
        person: "Ty",
        form: "Będziesz czytać",
        ending: "czytać",
        stem: "Będziesz ",
        rule: "2nd sg future: będziesz + inf.",
        example: "Czy będziesz czytać?"
      }, {
        person: "Ja (pf)",
        form: "Przeczytam",
        ending: "m",
        stem: "Przeczyta",
        rule: "Perfective future: new stem",
        example: "Przeczytam to do jutra."
      }],
      tips: "A-stems are the most predictable group. The key trap is the 3rd person plural: 'czytają' not 'czytajają'. Many verbs in this pattern have -ają, but other -ać verbs conjugate differently (e.g. pisać → piszą)."
    }, {
      infinitive: "Pisać",
      perfective: "Napisać",
      translation: "to write",
      emoji: "[icon:pen]",
      present: [{
        person: "Ja",
        form: "Piszę",
        ending: "ę",
        stem: "Pisz",
        rule: "Consonant shift: s→sz, then + -ę",
        example: "Piszę list do przyjaciela."
      }, {
        person: "Ty",
        form: "Piszesz",
        ending: "esz",
        stem: "Pisz",
        rule: "2nd sg: pisz + -esz",
        example: "Piszesz bardzo ładnie."
      }, {
        person: "On/Ona",
        form: "Pisze",
        ending: "e",
        stem: "Pisz",
        rule: "3rd sg: pisz + -e",
        example: "Ona pisze powieść."
      }, {
        person: "My",
        form: "Piszemy",
        ending: "emy",
        stem: "Pisz",
        rule: "1st pl: pisz + -emy",
        example: "Piszemy projekt razem."
      }, {
        person: "Wy",
        form: "Piszecie",
        ending: "ecie",
        stem: "Pisz",
        rule: "2nd pl: pisz + -ecie",
        example: "Piszecie raport?"
      }, {
        person: "Oni/One",
        form: "Piszą",
        ending: "ą",
        stem: "Pisz",
        rule: "3rd pl: pisz + -ą",
        example: "Oni piszą egzamin."
      }],
      past: [{
        person: "Ja (M)",
        form: "Pisałem",
        ending: "łem",
        stem: "Pisa",
        rule: "Past returns to a-stem: pisa-",
        example: "Pisałem całą dobę."
      }, {
        person: "Ja (F)",
        form: "Pisałam",
        ending: "łam",
        stem: "Pisa",
        rule: "Fem. 1st sg: pisałam",
        example: "Pisałam przez rok."
      }, {
        person: "On",
        form: "Pisał",
        ending: "ł",
        stem: "Pisa",
        rule: "3rd sg masc: pisa + -ł",
        example: "On pisał wolno."
      }, {
        person: "Ona",
        form: "Pisała",
        ending: "ła",
        stem: "Pisa",
        rule: "3rd sg fem: pisa + -ła",
        example: "Ona pisała pięknie."
      }, {
        person: "Oni",
        form: "Pisali",
        ending: "li",
        stem: "Pisa",
        rule: "Masc.pers. pl: ł→l",
        example: "Pisali razem."
      }],
      future: [{
        person: "Ja",
        form: "Będę pisać",
        ending: "pisać",
        stem: "Będę ",
        rule: "Imperfective future",
        example: "Będę pisać więcej."
      }, {
        person: "Ja (pf)",
        form: "Napiszę",
        ending: "ę",
        stem: "Napi sz",
        rule: "Perfective: napiszę",
        example: "Napiszę ci jutro."
      }],
      tips: "The 's→sz' shift happens ONLY in the present tense. In the past tense, the stem returns to 'pisa-'. Don't carry the shift into the past!"
    }, {
      infinitive: "Słuchać",
      perfective: "Posłuchać",
      translation: "to listen",
      emoji: "[icon:headphones]",
      present: [{
        person: "Ja",
        form: "Słucham",
        ending: "m",
        stem: "Słucha",
        rule: "Regular a-stem: słucha + -m",
        example: "Słucham muzyki klasycznej."
      }, {
        person: "Ty",
        form: "Słuchasz",
        ending: "sz",
        stem: "Słucha",
        rule: "2nd sg: słucha + -sz",
        example: "Czy słuchasz radia?"
      }, {
        person: "On/Ona",
        form: "Słucha",
        ending: "",
        stem: "Słucha",
        rule: "3rd sg: pure stem",
        example: "On słucha uważnie."
      }, {
        person: "My",
        form: "Słuchamy",
        ending: "my",
        stem: "Słucha",
        rule: "1st pl: słucha + -my",
        example: "Słuchamy razem podcastu."
      }, {
        person: "Wy",
        form: "Słuchacie",
        ending: "cie",
        stem: "Słucha",
        rule: "2nd pl: słucha + -cie",
        example: "Słuchacie wykładu?"
      }, {
        person: "Oni/One",
        form: "Słuchają",
        ending: "ją",
        stem: "Słucha",
        rule: "3rd pl: -ją (a-stem pattern)",
        example: "Słuchają z uwagą."
      }],
      past: [{
        person: "Ja (M)",
        form: "Słuchałem",
        ending: "łem",
        stem: "Słucha",
        rule: "Masc. 1st sg",
        example: "Słuchałem całą noc."
      }, {
        person: "Ona",
        form: "Słuchała",
        ending: "ła",
        stem: "Słucha",
        rule: "Fem. 3rd sg",
        example: "Ona słuchała muzyki."
      }, {
        person: "Oni",
        form: "Słuchali",
        ending: "li",
        stem: "Słucha",
        rule: "Masc.pers. pl",
        example: "Słuchali w ciszy."
      }],
      future: [{
        person: "Ja",
        form: "Będę słuchać",
        ending: "słuchać",
        stem: "Będę ",
        rule: "Imperfective future",
        example: "Będę słuchać podcastów."
      }, {
        person: "Ja (pf)",
        form: "Posłucham",
        ending: "m",
        stem: "Posłucha",
        rule: "Perfective: posłucham",
        example: "Posłucham twojej rady."
      }],
      tips: "'Słuchać' is governed by the Genitive: 'słucham MUZYKI' not 'muzykę'. Very common B1 error to avoid!"
    }]
  },
  "group-e": {
    title: "-ę / -esz",
    color: "#f43f5e",
    glyph: "β",
    desc: "E-stem verbs — watch the consonant shifts",
    verbs: [{
      infinitive: "Mówić",
      perfective: "Powiedzieć",
      translation: "to speak",
      emoji: "[icon:chat]",
      present: [{
        person: "Ja",
        form: "Mówię",
        ending: "ię",
        stem: "Mów",
        rule: "1st sg: mów + -ię (softening)",
        example: "Mówię po polsku."
      }, {
        person: "Ty",
        form: "Mówisz",
        ending: "isz",
        stem: "Mów",
        rule: "2nd sg: mów + -isz",
        example: "Mówisz pięknie."
      }, {
        person: "On/Ona",
        form: "Mówi",
        ending: "i",
        stem: "Mów",
        rule: "3rd sg: mów + -i",
        example: "Ona mówi wolno."
      }, {
        person: "My",
        form: "Mówimy",
        ending: "imy",
        stem: "Mów",
        rule: "1st pl: mów + -imy",
        example: "Mówimy po angielsku."
      }, {
        person: "Wy",
        form: "Mówicie",
        ending: "icie",
        stem: "Mów",
        rule: "2nd pl: mów + -icie",
        example: "Mówicie za szybko."
      }, {
        person: "Oni/One",
        form: "Mówią",
        ending: "ią",
        stem: "Mów",
        rule: "3rd pl: mów + -ią",
        example: "Mówią o nas."
      }],
      past: [{
        person: "Ja (M)",
        form: "Mówiłem",
        ending: "łem",
        stem: "Mówi",
        rule: "Masc. 1st sg: mówiłem",
        example: "Mówiłem prawdę."
      }, {
        person: "Ja (F)",
        form: "Mówiłam",
        ending: "łam",
        stem: "Mówi",
        rule: "Fem. 1st sg: mówiłam",
        example: "Mówiłam ci wcześniej."
      }, {
        person: "On",
        form: "Mówił",
        ending: "ł",
        stem: "Mówi",
        rule: "3rd sg masc: mówił",
        example: "On mówił za głośno."
      }, {
        person: "Ona",
        form: "Mówiła",
        ending: "ła",
        stem: "Mówi",
        rule: "3rd sg fem: mówiła",
        example: "Ona mówiła po cichu."
      }, {
        person: "Oni",
        form: "Mówili",
        ending: "li",
        stem: "Mówi",
        rule: "Masc.pers. pl: ł→l",
        example: "Mówili przez godzinę."
      }, {
        person: "One",
        form: "Mówiły",
        ending: "ły",
        stem: "Mówi",
        rule: "Non-masc. pl: mówiły",
        example: "One mówiły po cichu."
      }],
      future: [{
        person: "Ja",
        form: "Będę mówić",
        ending: "mówić",
        stem: "Będę ",
        rule: "Imperfective future",
        example: "Będę mówić po polsku."
      }, {
        person: "Ja (pf)",
        form: "Powiem",
        ending: "iem",
        stem: "Pow",
        rule: "Perfective: suppletive form!",
        example: "Powiem ci tajemnicę."
      }],
      tips: "CRITICAL: The perfective of 'mówić' is 'powiedzieć' — a completely different stem! 'Powiem, powiesz, powie...' This is a B1 trap many learners fall into."
    }, {
      infinitive: "Rozumieć",
      perfective: "Zrozumieć",
      translation: "to understand",
      emoji: "[icon:lightbulb]",
      present: [{
        person: "Ja",
        form: "Rozumiem",
        ending: "iem",
        stem: "Rozum",
        rule: "1st sg: rozum + -iem",
        example: "Rozumiem po polsku."
      }, {
        person: "Ty",
        form: "Rozumiesz",
        ending: "iesz",
        stem: "Rozum",
        rule: "2nd sg: rozum + -iesz",
        example: "Rozumiesz to pytanie?"
      }, {
        person: "On/Ona",
        form: "Rozumie",
        ending: "ie",
        stem: "Rozum",
        rule: "3rd sg: rozum + -ie",
        example: "Ona rozumie wszystko."
      }, {
        person: "My",
        form: "Rozumiemy",
        ending: "iemy",
        stem: "Rozum",
        rule: "1st pl: rozum + -iemy",
        example: "Rozumiemy się dobrze."
      }, {
        person: "Wy",
        form: "Rozumiecie",
        ending: "iecie",
        stem: "Rozum",
        rule: "2nd pl: rozum + -iecie",
        example: "Rozumiecie lekcję?"
      }, {
        person: "Oni/One",
        form: "Rozumieją",
        ending: "ieją",
        stem: "Rozum",
        rule: "3rd pl: rozum + -ieją",
        example: "Rozumieją go wszyscy."
      }],
      past: [{
        person: "Ja (M)",
        form: "Rozumiałem",
        ending: "łem",
        stem: "Rozumia",
        rule: "Vowel shift: rozumia- in past",
        example: "Rozumiałem każde słowo."
      }, {
        person: "Ona",
        form: "Rozumiała",
        ending: "ła",
        stem: "Rozumia",
        rule: "Fem. 3rd sg: rozumiała",
        example: "Rozumiała wszystko."
      }, {
        person: "Oni",
        form: "Rozumieli",
        ending: "li",
        stem: "Rozumie",
        rule: "Masc.pers. pl: rozumieli",
        example: "Rozumieli go perfekcyjnie."
      }],
      future: [{
        person: "Ja",
        form: "Będę rozumieć",
        ending: "rozumieć",
        stem: "Będę ",
        rule: "Imperfective future",
        example: "Będę rozumieć lepiej."
      }, {
        person: "Ja (pf)",
        form: "Zrozumiem",
        ending: "iem",
        stem: "Zrozum",
        rule: "Perfective: zrozumiem",
        example: "Zrozumiem to jutro."
      }],
      tips: "The past tense introduces a vowel change: rozumie- → rozumia- (rozumiałem/rozumiałam). This 'ia' vowel group is common in high-frequency B1 verbs."
    }]
  },
  "group-i": {
    title: "-ę / -isz",
    color: "#10b981",
    glyph: "γ",
    desc: "I-stem verbs — identity-consistent endings",
    verbs: [{
      infinitive: "Robić",
      perfective: "Zrobić",
      translation: "to do / make",
      emoji: "[icon:tool]",
      present: [{
        person: "Ja",
        form: "Robię",
        ending: "ię",
        stem: "Rob",
        rule: "1st sg: rob + -ię",
        example: "Robię zakupy."
      }, {
        person: "Ty",
        form: "Robisz",
        ending: "isz",
        stem: "Rob",
        rule: "2nd sg: rob + -isz",
        example: "Co robisz dzisiaj?"
      }, {
        person: "On/Ona",
        form: "Robi",
        ending: "i",
        stem: "Rob",
        rule: "3rd sg: rob + -i",
        example: "Ona robi kawę."
      }, {
        person: "My",
        form: "Robimy",
        ending: "imy",
        stem: "Rob",
        rule: "1st pl: rob + -imy",
        example: "Robimy obiad."
      }, {
        person: "Wy",
        form: "Robicie",
        ending: "icie",
        stem: "Rob",
        rule: "2nd pl: rob + -icie",
        example: "Co robicie wieczorem?"
      }, {
        person: "Oni/One",
        form: "Robią",
        ending: "ią",
        stem: "Rob",
        rule: "3rd pl: rob + -ią",
        example: "Oni robią przerwy."
      }],
      past: [{
        person: "Ja (M)",
        form: "Robiłem",
        ending: "łem",
        stem: "Robi",
        rule: "Masc. 1st sg: robiłem",
        example: "Robiłem to przez rok."
      }, {
        person: "Ja (F)",
        form: "Robiłam",
        ending: "łam",
        stem: "Robi",
        rule: "Fem. 1st sg: robiłam",
        example: "Robiłam to samo."
      }, {
        person: "On",
        form: "Robił",
        ending: "ł",
        stem: "Robi",
        rule: "3rd sg masc: robił",
        example: "On robił dużo błędów."
      }, {
        person: "Ona",
        form: "Robiła",
        ending: "ła",
        stem: "Robi",
        rule: "3rd sg fem: robiła",
        example: "Robiła wszystko sama."
      }, {
        person: "Oni",
        form: "Robili",
        ending: "li",
        stem: "Robi",
        rule: "Masc.pers.: robili (ł→l)",
        example: "Robili to razem."
      }, {
        person: "One",
        form: "Robiły",
        ending: "ły",
        stem: "Robi",
        rule: "Non-masc. pl: robiły",
        example: "One robiły zakupy."
      }],
      future: [{
        person: "Ja",
        form: "Będę robić",
        ending: "robić",
        stem: "Będę ",
        rule: "Imperfective future",
        example: "Będę robić to co tydzień."
      }, {
        person: "Ja (pf)",
        form: "Zrobię",
        ending: "ię",
        stem: "Zrob",
        rule: "Perfective: zrobię",
        example: "Zrobię to na pewno."
      }],
      tips: "'Co robisz?' is probably the most-asked question in Polish. Master this verb and you'll unlock dozens of natural conversations."
    }, {
      infinitive: "Chodzić",
      perfective: "Pójść",
      translation: "to walk / go (regularly)",
      emoji: "[icon:sparkles]",
      present: [{
        person: "Ja",
        form: "Chodzę",
        ending: "ę",
        stem: "Chodz",
        rule: "1st sg: dz softening + -ę",
        example: "Chodzę do szkoły pieszo."
      }, {
        person: "Ty",
        form: "Chodzisz",
        ending: "isz",
        stem: "Chodz",
        rule: "2nd sg: chodz + -isz",
        example: "Chodzisz na siłownię?"
      }, {
        person: "On/Ona",
        form: "Chodzi",
        ending: "i",
        stem: "Chodz",
        rule: "3rd sg: chodz + -i",
        example: "Ona chodzi szybko."
      }, {
        person: "My",
        form: "Chodzimy",
        ending: "imy",
        stem: "Chodz",
        rule: "1st pl: chodz + -imy",
        example: "Chodzimy razem na spacery."
      }, {
        person: "Wy",
        form: "Chodzicie",
        ending: "icie",
        stem: "Chodz",
        rule: "2nd pl: chodz + -icie",
        example: "Chodzicie do tej samej szkoły?"
      }, {
        person: "Oni/One",
        form: "Chodzą",
        ending: "ą",
        stem: "Chodz",
        rule: "3rd pl: chodz + -ą",
        example: "Chodzą do parku codziennie."
      }],
      past: [{
        person: "Ja (M)",
        form: "Chodziłem",
        ending: "łem",
        stem: "Chodzi",
        rule: "Masc. 1st sg: chodziłem",
        example: "Chodziłem tam często."
      }, {
        person: "Ja (F)",
        form: "Chodziłam",
        ending: "łam",
        stem: "Chodzi",
        rule: "Fem. 1st sg: chodziłam",
        example: "Chodziłam do tej szkoły."
      }, {
        person: "Oni",
        form: "Chodzili",
        ending: "li",
        stem: "Chodzi",
        rule: "Masc.pers. pl: chodzili",
        example: "Chodzili na spacery razem."
      }],
      future: [{
        person: "Ja",
        form: "Będę chodzić",
        ending: "chodzić",
        stem: "Będę ",
        rule: "Imperfective: habitual future",
        example: "Będę chodzić na jogę."
      }, {
        person: "Ja (pf)",
        form: "Pójdę",
        ending: "ę",
        stem: "Pójd",
        rule: "Perfective: suppletive! pójdę",
        example: "Pójdę tam jutro."
      }],
      tips: "CRUCIAL ASPECT PAIR: 'chodzić' (habitual walking) vs 'iść' (going right now) vs 'pójść' (to go once, perfective). Three verbs, three uses. Master them and you'll sound native."
    }]
  },
  "irregular": {
    title: "Must-Know",
    color: "#f59e0b",
    glyph: "Ω",
    desc: "High-frequency irregulars you cannot avoid",
    verbs: [{
      infinitive: "Być",
      perfective: "—",
      translation: "to be",
      emoji: "[icon:sparkles]",
      present: [{
        person: "Ja",
        form: "Jestem",
        ending: "stem",
        stem: "Je",
        rule: "Suppletive form — irregular!",
        example: "Jestem studentem."
      }, {
        person: "Ty",
        form: "Jesteś",
        ending: "steś",
        stem: "Je",
        rule: "Suppletive 2nd sg",
        example: "Jesteś tutaj!"
      }, {
        person: "On/Ona",
        form: "Jest",
        ending: "st",
        stem: "Je",
        rule: "3rd sg: jest (=English 'is')",
        example: "Ona jest lekarką."
      }, {
        person: "My",
        form: "Jesteśmy",
        ending: "śmy",
        stem: "Jeste",
        rule: "1st pl: jesteśmy",
        example: "Jesteśmy razem."
      }, {
        person: "Wy",
        form: "Jesteście",
        ending: "ście",
        stem: "Jeste",
        rule: "2nd pl: jesteście",
        example: "Jesteście gotowi?"
      }, {
        person: "Oni/One",
        form: "Są",
        ending: "",
        stem: "Są",
        rule: "3rd pl: completely irregular!",
        example: "Są w domu."
      }],
      past: [{
        person: "Ja (M)",
        form: "Byłem",
        ending: "łem",
        stem: "By",
        rule: "Past from 'by-' stem: byłem",
        example: "Byłem w Polsce."
      }, {
        person: "Ja (F)",
        form: "Byłam",
        ending: "łam",
        stem: "By",
        rule: "Fem. 1st sg: byłam",
        example: "Byłam w Krakowie."
      }, {
        person: "On",
        form: "Był",
        ending: "ł",
        stem: "By",
        rule: "3rd sg masc: był",
        example: "Był szczęśliwy."
      }, {
        person: "Ona",
        form: "Była",
        ending: "ła",
        stem: "By",
        rule: "3rd sg fem: była",
        example: "Była tutaj wcześniej."
      }, {
        person: "Oni",
        form: "Byli",
        ending: "li",
        stem: "By",
        rule: "Masc.pers. pl: byli (ł→l)",
        example: "Byli razem od lat."
      }, {
        person: "One",
        form: "Były",
        ending: "ły",
        stem: "By",
        rule: "Non-masc. pl: były",
        example: "Były na tej samej imprezie."
      }],
      future: [{
        person: "Ja",
        form: "Będę",
        ending: "dę",
        stem: "Bę",
        rule: "Future być: będę (+ inf./l-form)",
        example: "Będę w Warszawie."
      }, {
        person: "Oni",
        form: "Będą",
        ending: "dą",
        stem: "Bę",
        rule: "3rd pl future: będą",
        example: "Będą tutaj o 8."
      }],
      tips: "'Być' is the king of Polish verbs. The present forms (jestem/jest/są) are completely irregular. The past 'był/była/byli' and future 'będę' build the grammar scaffolding for everything else."
    }, {
      infinitive: "Mieć",
      perfective: "—",
      translation: "to have",
      emoji: "[icon:shield]",
      present: [{
        person: "Ja",
        form: "Mam",
        ending: "m",
        stem: "Ma",
        rule: "1st sg: ma + -m",
        example: "Mam psa."
      }, {
        person: "Ty",
        form: "Masz",
        ending: "sz",
        stem: "Ma",
        rule: "2nd sg: ma + -sz",
        example: "Masz chwilę?"
      }, {
        person: "On/Ona",
        form: "Ma",
        ending: "",
        stem: "Ma",
        rule: "3rd sg: pure stem (short!)",
        example: "Ona ma rację."
      }, {
        person: "My",
        form: "Mamy",
        ending: "my",
        stem: "Ma",
        rule: "1st pl: ma + -my",
        example: "Mamy spotkanie."
      }, {
        person: "Wy",
        form: "Macie",
        ending: "cie",
        stem: "Ma",
        rule: "2nd pl: ma + -cie",
        example: "Macie bilet?"
      }, {
        person: "Oni/One",
        form: "Mają",
        ending: "ją",
        stem: "Ma",
        rule: "3rd pl: ma + -ją",
        example: "Mają dużo pracy."
      }],
      past: [{
        person: "Ja (M)",
        form: "Miałem",
        ending: "łem",
        stem: "Mia",
        rule: "Vowel shift: ma → mia in past!",
        example: "Miałem dobry dzień."
      }, {
        person: "Ja (F)",
        form: "Miałam",
        ending: "łam",
        stem: "Mia",
        rule: "Fem. 1st sg: miałam",
        example: "Miałam rację."
      }, {
        person: "On",
        form: "Miał",
        ending: "ł",
        stem: "Mia",
        rule: "3rd sg masc: miał",
        example: "Miał dużo szczęścia."
      }, {
        person: "Ona",
        form: "Miała",
        ending: "ła",
        stem: "Mia",
        rule: "3rd sg fem: miała",
        example: "Miała piękny głos."
      }, {
        person: "Oni",
        form: "Mieli",
        ending: "li",
        stem: "Mie",
        rule: "Masc.pers.: mieli (ł→l + shift)",
        example: "Mieli wszystko."
      }],
      future: [{
        person: "Ja",
        form: "Będę mieć",
        ending: "mieć",
        stem: "Będę ",
        rule: "Imperfective future: będę mieć",
        example: "Będę mieć więcej czasu."
      }, {
        person: "My",
        form: "Będziemy mieć",
        ending: "mieć",
        stem: "Będziemy ",
        rule: "1st pl future",
        example: "Będziemy mieć dom."
      }],
      tips: "WATCH OUT: 'ma' (he has, 3rd sg) vs 'nie ma' (there is no). The negation 'nie ma' triggers the Genitive case: 'mam samochód' → 'nie mam samochodu'."
    }, {
      infinitive: "Wiedzieć",
      perfective: "Dowiedzieć się",
      translation: "to know (a fact)",
      emoji: "[icon:brain]",
      present: [{
        person: "Ja",
        form: "Wiem",
        ending: "iem",
        stem: "W",
        rule: "Totally irregular: wiem",
        example: "Wiem, gdzie mieszkasz."
      }, {
        person: "Ty",
        form: "Wiesz",
        ending: "iesz",
        stem: "W",
        rule: "2nd sg: wiesz",
        example: "Wiesz o tym?"
      }, {
        person: "On/Ona",
        form: "Wie",
        ending: "ie",
        stem: "W",
        rule: "3rd sg: wie",
        example: "Ona wie wszystko."
      }, {
        person: "My",
        form: "Wiemy",
        ending: "iemy",
        stem: "W",
        rule: "1st pl: wiemy",
        example: "Wiemy, co robimy."
      }, {
        person: "Wy",
        form: "Wiecie",
        ending: "iecie",
        stem: "W",
        rule: "2nd pl: wiecie",
        example: "Wiecie, co się stało?"
      }, {
        person: "Oni/One",
        form: "Wiedzą",
        ending: "dzą",
        stem: "Wie",
        rule: "3rd pl: wiedzą (unique!)",
        example: "Wiedzą o wszystkim."
      }],
      past: [{
        person: "Ja (M)",
        form: "Wiedziałem",
        ending: "łem",
        stem: "Wiedzia",
        rule: "Past: wiedzia- stem",
        example: "Wiedziałem to od początku."
      }, {
        person: "Ona",
        form: "Wiedziała",
        ending: "ła",
        stem: "Wiedzia",
        rule: "Fem. 3rd sg: wiedziała",
        example: "Wiedziała prawdę."
      }, {
        person: "Oni",
        form: "Wiedzieli",
        ending: "li",
        stem: "Wiedzie",
        rule: "Masc.pers.: wiedzieli",
        example: "Wiedzieli od dawna."
      }],
      future: [{
        person: "Ja",
        form: "Będę wiedzieć",
        ending: "wiedzieć",
        stem: "Będę ",
        rule: "Imperfective future",
        example: "Jutro będę wiedzieć więcej."
      }, {
        person: "Ja",
        form: "Dowiem się",
        ending: "się",
        stem: "Dowie",
        rule: "Perfective reflexive",
        example: "Dowiem się jutro."
      }],
      tips: "VITAL DISTINCTION: 'Wiedzieć' (to know a fact) vs 'Znać' (to know a person/place). 'Wiem, że on jest miły' but 'Znam go dobrze'. This is a classic B1 error for English speakers."
    }]
  }
};

/* ═══════════════════════════════════════════════════════════════
   QUIZ ENGINE
═══════════════════════════════════════════════════════════════ */

CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Mieszkać", "perfective": "—", "translation": "to live", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Mieszkam", "ending": "", "stem": "Mieszkam", "rule": "Learn this present form as a complete word.", "example": "Ja mieszkam."}, {"person": "Ty", "form": "Mieszkasz", "ending": "", "stem": "Mieszkasz", "rule": "Learn this present form as a complete word.", "example": "Ty mieszkasz."}, {"person": "On/Ona", "form": "Mieszka", "ending": "", "stem": "Mieszka", "rule": "Learn this present form as a complete word.", "example": "Ona mieszka."}, {"person": "My", "form": "Mieszkamy", "ending": "", "stem": "Mieszkamy", "rule": "Learn this present form as a complete word.", "example": "My mieszkamy."}, {"person": "Wy", "form": "Mieszkacie", "ending": "", "stem": "Mieszkacie", "rule": "Learn this present form as a complete word.", "example": "Wy mieszkacie."}, {"person": "Oni/One", "form": "Mieszkają", "ending": "", "stem": "Mieszkają", "rule": "Learn this present form as a complete word.", "example": "Oni mieszkają."}], "past": [{"person": "Ja (M)", "form": "Mieszkałem", "ending": "", "stem": "Mieszkałem", "rule": "Past tense: match the person and gender.", "example": "Ja mieszkałem."}, {"person": "Ja (F)", "form": "Mieszkałam", "ending": "", "stem": "Mieszkałam", "rule": "Past tense: match the person and gender.", "example": "Ja mieszkałam."}, {"person": "Ty (M)", "form": "Mieszkałeś", "ending": "", "stem": "Mieszkałeś", "rule": "Past tense: match the person and gender.", "example": "Ty mieszkałeś."}, {"person": "On", "form": "Mieszkał", "ending": "", "stem": "Mieszkał", "rule": "Past tense: match the person and gender.", "example": "On mieszkał."}, {"person": "Ona", "form": "Mieszkała", "ending": "", "stem": "Mieszkała", "rule": "Past tense: match the person and gender.", "example": "Ona mieszkała."}, {"person": "Oni", "form": "Mieszkali", "ending": "", "stem": "Mieszkali", "rule": "Past tense: match the person and gender.", "example": "Oni mieszkali."}, {"person": "One", "form": "Mieszkały", "ending": "", "stem": "Mieszkały", "rule": "Past tense: match the person and gender.", "example": "One mieszkały."}], "future": [{"person": "Ja", "form": "Będę mieszkać", "ending": "mieszkać", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę mieszkać."}, {"person": "Ty", "form": "Będziesz mieszkać", "ending": "mieszkać", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz mieszkać?"}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Pytać", "perfective": "Zapytać", "translation": "to ask", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Pytam", "ending": "", "stem": "Pytam", "rule": "Learn this present form as a complete word.", "example": "Ja pytam."}, {"person": "Ty", "form": "Pytasz", "ending": "", "stem": "Pytasz", "rule": "Learn this present form as a complete word.", "example": "Ty pytasz."}, {"person": "On/Ona", "form": "Pyta", "ending": "", "stem": "Pyta", "rule": "Learn this present form as a complete word.", "example": "Ona pyta."}, {"person": "My", "form": "Pytamy", "ending": "", "stem": "Pytamy", "rule": "Learn this present form as a complete word.", "example": "My pytamy."}, {"person": "Wy", "form": "Pytacie", "ending": "", "stem": "Pytacie", "rule": "Learn this present form as a complete word.", "example": "Wy pytacie."}, {"person": "Oni/One", "form": "Pytają", "ending": "", "stem": "Pytają", "rule": "Learn this present form as a complete word.", "example": "Oni pytają."}], "past": [{"person": "Ja (M)", "form": "Pytałem", "ending": "", "stem": "Pytałem", "rule": "Past tense: match the person and gender.", "example": "Ja pytałem."}, {"person": "Ja (F)", "form": "Pytałam", "ending": "", "stem": "Pytałam", "rule": "Past tense: match the person and gender.", "example": "Ja pytałam."}, {"person": "Ty (M)", "form": "Pytałeś", "ending": "", "stem": "Pytałeś", "rule": "Past tense: match the person and gender.", "example": "Ty pytałeś."}, {"person": "On", "form": "Pytał", "ending": "", "stem": "Pytał", "rule": "Past tense: match the person and gender.", "example": "On pytał."}, {"person": "Ona", "form": "Pytała", "ending": "", "stem": "Pytała", "rule": "Past tense: match the person and gender.", "example": "Ona pytała."}, {"person": "Oni", "form": "Pytali", "ending": "", "stem": "Pytali", "rule": "Past tense: match the person and gender.", "example": "Oni pytali."}, {"person": "One", "form": "Pytały", "ending": "", "stem": "Pytały", "rule": "Past tense: match the person and gender.", "example": "One pytały."}], "future": [{"person": "Ja", "form": "Będę pytać", "ending": "pytać", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę pytać."}, {"person": "Ty", "form": "Będziesz pytać", "ending": "pytać", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz pytać?"}, {"person": "Ja (pf)", "form": "Zapytam", "ending": "", "stem": "Zapytam", "rule": "Perfective future: one completed action.", "example": "Jutro zapytam."}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Czekać", "perfective": "Poczekać", "translation": "to wait", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Czekam", "ending": "", "stem": "Czekam", "rule": "Learn this present form as a complete word.", "example": "Ja czekam."}, {"person": "Ty", "form": "Czekasz", "ending": "", "stem": "Czekasz", "rule": "Learn this present form as a complete word.", "example": "Ty czekasz."}, {"person": "On/Ona", "form": "Czeka", "ending": "", "stem": "Czeka", "rule": "Learn this present form as a complete word.", "example": "Ona czeka."}, {"person": "My", "form": "Czekamy", "ending": "", "stem": "Czekamy", "rule": "Learn this present form as a complete word.", "example": "My czekamy."}, {"person": "Wy", "form": "Czekacie", "ending": "", "stem": "Czekacie", "rule": "Learn this present form as a complete word.", "example": "Wy czekacie."}, {"person": "Oni/One", "form": "Czekają", "ending": "", "stem": "Czekają", "rule": "Learn this present form as a complete word.", "example": "Oni czekają."}], "past": [{"person": "Ja (M)", "form": "Czekałem", "ending": "", "stem": "Czekałem", "rule": "Past tense: match the person and gender.", "example": "Ja czekałem."}, {"person": "Ja (F)", "form": "Czekałam", "ending": "", "stem": "Czekałam", "rule": "Past tense: match the person and gender.", "example": "Ja czekałam."}, {"person": "Ty (M)", "form": "Czekałeś", "ending": "", "stem": "Czekałeś", "rule": "Past tense: match the person and gender.", "example": "Ty czekałeś."}, {"person": "On", "form": "Czekał", "ending": "", "stem": "Czekał", "rule": "Past tense: match the person and gender.", "example": "On czekał."}, {"person": "Ona", "form": "Czekała", "ending": "", "stem": "Czekała", "rule": "Past tense: match the person and gender.", "example": "Ona czekała."}, {"person": "Oni", "form": "Czekali", "ending": "", "stem": "Czekali", "rule": "Past tense: match the person and gender.", "example": "Oni czekali."}, {"person": "One", "form": "Czekały", "ending": "", "stem": "Czekały", "rule": "Past tense: match the person and gender.", "example": "One czekały."}], "future": [{"person": "Ja", "form": "Będę czekać", "ending": "czekać", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę czekać."}, {"person": "Ty", "form": "Będziesz czekać", "ending": "czekać", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz czekać?"}, {"person": "Ja (pf)", "form": "Poczekam", "ending": "", "stem": "Poczekam", "rule": "Perfective future: one completed action.", "example": "Jutro poczekam."}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Spotykać", "perfective": "Spotkać", "translation": "to meet", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Spotykam", "ending": "", "stem": "Spotykam", "rule": "Learn this present form as a complete word.", "example": "Ja spotykam."}, {"person": "Ty", "form": "Spotykasz", "ending": "", "stem": "Spotykasz", "rule": "Learn this present form as a complete word.", "example": "Ty spotykasz."}, {"person": "On/Ona", "form": "Spotyka", "ending": "", "stem": "Spotyka", "rule": "Learn this present form as a complete word.", "example": "Ona spotyka."}, {"person": "My", "form": "Spotykamy", "ending": "", "stem": "Spotykamy", "rule": "Learn this present form as a complete word.", "example": "My spotykamy."}, {"person": "Wy", "form": "Spotykacie", "ending": "", "stem": "Spotykacie", "rule": "Learn this present form as a complete word.", "example": "Wy spotykacie."}, {"person": "Oni/One", "form": "Spotykają", "ending": "", "stem": "Spotykają", "rule": "Learn this present form as a complete word.", "example": "Oni spotykają."}], "past": [{"person": "Ja (M)", "form": "Spotykałem", "ending": "", "stem": "Spotykałem", "rule": "Past tense: match the person and gender.", "example": "Ja spotykałem."}, {"person": "Ja (F)", "form": "Spotykałam", "ending": "", "stem": "Spotykałam", "rule": "Past tense: match the person and gender.", "example": "Ja spotykałam."}, {"person": "Ty (M)", "form": "Spotykałeś", "ending": "", "stem": "Spotykałeś", "rule": "Past tense: match the person and gender.", "example": "Ty spotykałeś."}, {"person": "On", "form": "Spotykał", "ending": "", "stem": "Spotykał", "rule": "Past tense: match the person and gender.", "example": "On spotykał."}, {"person": "Ona", "form": "Spotykała", "ending": "", "stem": "Spotykała", "rule": "Past tense: match the person and gender.", "example": "Ona spotykała."}, {"person": "Oni", "form": "Spotykali", "ending": "", "stem": "Spotykali", "rule": "Past tense: match the person and gender.", "example": "Oni spotykali."}, {"person": "One", "form": "Spotykały", "ending": "", "stem": "Spotykały", "rule": "Past tense: match the person and gender.", "example": "One spotykały."}], "future": [{"person": "Ja", "form": "Będę spotykać", "ending": "spotykać", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę spotykać."}, {"person": "Ty", "form": "Będziesz spotykać", "ending": "spotykać", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz spotykać?"}, {"person": "Ja (pf)", "form": "Spotkam", "ending": "", "stem": "Spotkam", "rule": "Perfective future: one completed action.", "example": "Jutro spotkam."}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Kupować", "perfective": "Kupić", "translation": "to buy", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Kupuję", "ending": "", "stem": "Kupuję", "rule": "Learn this present form as a complete word.", "example": "Ja kupuję."}, {"person": "Ty", "form": "Kupujesz", "ending": "", "stem": "Kupujesz", "rule": "Learn this present form as a complete word.", "example": "Ty kupujesz."}, {"person": "On/Ona", "form": "Kupuje", "ending": "", "stem": "Kupuje", "rule": "Learn this present form as a complete word.", "example": "Ona kupuje."}, {"person": "My", "form": "Kupujemy", "ending": "", "stem": "Kupujemy", "rule": "Learn this present form as a complete word.", "example": "My kupujemy."}, {"person": "Wy", "form": "Kupujecie", "ending": "", "stem": "Kupujecie", "rule": "Learn this present form as a complete word.", "example": "Wy kupujecie."}, {"person": "Oni/One", "form": "Kupują", "ending": "", "stem": "Kupują", "rule": "Learn this present form as a complete word.", "example": "Oni kupują."}], "past": [{"person": "Ja (M)", "form": "Kupowałem", "ending": "", "stem": "Kupowałem", "rule": "Past tense: match the person and gender.", "example": "Ja kupowałem."}, {"person": "Ja (F)", "form": "Kupowałam", "ending": "", "stem": "Kupowałam", "rule": "Past tense: match the person and gender.", "example": "Ja kupowałam."}, {"person": "Ty (M)", "form": "Kupowałeś", "ending": "", "stem": "Kupowałeś", "rule": "Past tense: match the person and gender.", "example": "Ty kupowałeś."}, {"person": "On", "form": "Kupował", "ending": "", "stem": "Kupował", "rule": "Past tense: match the person and gender.", "example": "On kupował."}, {"person": "Ona", "form": "Kupowała", "ending": "", "stem": "Kupowała", "rule": "Past tense: match the person and gender.", "example": "Ona kupowała."}, {"person": "Oni", "form": "Kupowali", "ending": "", "stem": "Kupowali", "rule": "Past tense: match the person and gender.", "example": "Oni kupowali."}, {"person": "One", "form": "Kupowały", "ending": "", "stem": "Kupowały", "rule": "Past tense: match the person and gender.", "example": "One kupowały."}], "future": [{"person": "Ja", "form": "Będę kupować", "ending": "kupować", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę kupować."}, {"person": "Ty", "form": "Będziesz kupować", "ending": "kupować", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz kupować?"}, {"person": "Ja (pf)", "form": "Kupię", "ending": "", "stem": "Kupię", "rule": "Perfective future: one completed action.", "example": "Jutro kupię."}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Pracować", "perfective": "—", "translation": "to work", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Pracuję", "ending": "", "stem": "Pracuję", "rule": "Learn this present form as a complete word.", "example": "Ja pracuję."}, {"person": "Ty", "form": "Pracujesz", "ending": "", "stem": "Pracujesz", "rule": "Learn this present form as a complete word.", "example": "Ty pracujesz."}, {"person": "On/Ona", "form": "Pracuje", "ending": "", "stem": "Pracuje", "rule": "Learn this present form as a complete word.", "example": "Ona pracuje."}, {"person": "My", "form": "Pracujemy", "ending": "", "stem": "Pracujemy", "rule": "Learn this present form as a complete word.", "example": "My pracujemy."}, {"person": "Wy", "form": "Pracujecie", "ending": "", "stem": "Pracujecie", "rule": "Learn this present form as a complete word.", "example": "Wy pracujecie."}, {"person": "Oni/One", "form": "Pracują", "ending": "", "stem": "Pracują", "rule": "Learn this present form as a complete word.", "example": "Oni pracują."}], "past": [{"person": "Ja (M)", "form": "Pracowałem", "ending": "", "stem": "Pracowałem", "rule": "Past tense: match the person and gender.", "example": "Ja pracowałem."}, {"person": "Ja (F)", "form": "Pracowałam", "ending": "", "stem": "Pracowałam", "rule": "Past tense: match the person and gender.", "example": "Ja pracowałam."}, {"person": "Ty (M)", "form": "Pracowałeś", "ending": "", "stem": "Pracowałeś", "rule": "Past tense: match the person and gender.", "example": "Ty pracowałeś."}, {"person": "On", "form": "Pracował", "ending": "", "stem": "Pracował", "rule": "Past tense: match the person and gender.", "example": "On pracował."}, {"person": "Ona", "form": "Pracowała", "ending": "", "stem": "Pracowała", "rule": "Past tense: match the person and gender.", "example": "Ona pracowała."}, {"person": "Oni", "form": "Pracowali", "ending": "", "stem": "Pracowali", "rule": "Past tense: match the person and gender.", "example": "Oni pracowali."}, {"person": "One", "form": "Pracowały", "ending": "", "stem": "Pracowały", "rule": "Past tense: match the person and gender.", "example": "One pracowały."}], "future": [{"person": "Ja", "form": "Będę pracować", "ending": "pracować", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę pracować."}, {"person": "Ty", "form": "Będziesz pracować", "ending": "pracować", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz pracować?"}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Gotować", "perfective": "Ugotować", "translation": "to cook", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Gotuję", "ending": "", "stem": "Gotuję", "rule": "Learn this present form as a complete word.", "example": "Ja gotuję."}, {"person": "Ty", "form": "Gotujesz", "ending": "", "stem": "Gotujesz", "rule": "Learn this present form as a complete word.", "example": "Ty gotujesz."}, {"person": "On/Ona", "form": "Gotuje", "ending": "", "stem": "Gotuje", "rule": "Learn this present form as a complete word.", "example": "Ona gotuje."}, {"person": "My", "form": "Gotujemy", "ending": "", "stem": "Gotujemy", "rule": "Learn this present form as a complete word.", "example": "My gotujemy."}, {"person": "Wy", "form": "Gotujecie", "ending": "", "stem": "Gotujecie", "rule": "Learn this present form as a complete word.", "example": "Wy gotujecie."}, {"person": "Oni/One", "form": "Gotują", "ending": "", "stem": "Gotują", "rule": "Learn this present form as a complete word.", "example": "Oni gotują."}], "past": [{"person": "Ja (M)", "form": "Gotowałem", "ending": "", "stem": "Gotowałem", "rule": "Past tense: match the person and gender.", "example": "Ja gotowałem."}, {"person": "Ja (F)", "form": "Gotowałam", "ending": "", "stem": "Gotowałam", "rule": "Past tense: match the person and gender.", "example": "Ja gotowałam."}, {"person": "Ty (M)", "form": "Gotowałeś", "ending": "", "stem": "Gotowałeś", "rule": "Past tense: match the person and gender.", "example": "Ty gotowałeś."}, {"person": "On", "form": "Gotował", "ending": "", "stem": "Gotował", "rule": "Past tense: match the person and gender.", "example": "On gotował."}, {"person": "Ona", "form": "Gotowała", "ending": "", "stem": "Gotowała", "rule": "Past tense: match the person and gender.", "example": "Ona gotowała."}, {"person": "Oni", "form": "Gotowali", "ending": "", "stem": "Gotowali", "rule": "Past tense: match the person and gender.", "example": "Oni gotowali."}, {"person": "One", "form": "Gotowały", "ending": "", "stem": "Gotowały", "rule": "Past tense: match the person and gender.", "example": "One gotowały."}], "future": [{"person": "Ja", "form": "Będę gotować", "ending": "gotować", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę gotować."}, {"person": "Ty", "form": "Będziesz gotować", "ending": "gotować", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz gotować?"}, {"person": "Ja (pf)", "form": "Ugotuję", "ending": "", "stem": "Ugotuję", "rule": "Perfective future: one completed action.", "example": "Jutro ugotuję."}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Planować", "perfective": "Zaplanować", "translation": "to plan", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Planuję", "ending": "", "stem": "Planuję", "rule": "Learn this present form as a complete word.", "example": "Ja planuję."}, {"person": "Ty", "form": "Planujesz", "ending": "", "stem": "Planujesz", "rule": "Learn this present form as a complete word.", "example": "Ty planujesz."}, {"person": "On/Ona", "form": "Planuje", "ending": "", "stem": "Planuje", "rule": "Learn this present form as a complete word.", "example": "Ona planuje."}, {"person": "My", "form": "Planujemy", "ending": "", "stem": "Planujemy", "rule": "Learn this present form as a complete word.", "example": "My planujemy."}, {"person": "Wy", "form": "Planujecie", "ending": "", "stem": "Planujecie", "rule": "Learn this present form as a complete word.", "example": "Wy planujecie."}, {"person": "Oni/One", "form": "Planują", "ending": "", "stem": "Planują", "rule": "Learn this present form as a complete word.", "example": "Oni planują."}], "past": [{"person": "Ja (M)", "form": "Planowałem", "ending": "", "stem": "Planowałem", "rule": "Past tense: match the person and gender.", "example": "Ja planowałem."}, {"person": "Ja (F)", "form": "Planowałam", "ending": "", "stem": "Planowałam", "rule": "Past tense: match the person and gender.", "example": "Ja planowałam."}, {"person": "Ty (M)", "form": "Planowałeś", "ending": "", "stem": "Planowałeś", "rule": "Past tense: match the person and gender.", "example": "Ty planowałeś."}, {"person": "On", "form": "Planował", "ending": "", "stem": "Planował", "rule": "Past tense: match the person and gender.", "example": "On planował."}, {"person": "Ona", "form": "Planowała", "ending": "", "stem": "Planowała", "rule": "Past tense: match the person and gender.", "example": "Ona planowała."}, {"person": "Oni", "form": "Planowali", "ending": "", "stem": "Planowali", "rule": "Past tense: match the person and gender.", "example": "Oni planowali."}, {"person": "One", "form": "Planowały", "ending": "", "stem": "Planowały", "rule": "Past tense: match the person and gender.", "example": "One planowały."}], "future": [{"person": "Ja", "form": "Będę planować", "ending": "planować", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę planować."}, {"person": "Ty", "form": "Będziesz planować", "ending": "planować", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz planować?"}, {"person": "Ja (pf)", "form": "Zaplanuję", "ending": "", "stem": "Zaplanuję", "rule": "Perfective future: one completed action.", "example": "Jutro zaplanuję."}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["group-i"].verbs.push({"infinitive": "Płacić", "perfective": "Zapłacić", "translation": "to pay", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Płacę", "ending": "", "stem": "Płacę", "rule": "Learn this present form as a complete word.", "example": "Ja płacę."}, {"person": "Ty", "form": "Płacisz", "ending": "", "stem": "Płacisz", "rule": "Learn this present form as a complete word.", "example": "Ty płacisz."}, {"person": "On/Ona", "form": "Płaci", "ending": "", "stem": "Płaci", "rule": "Learn this present form as a complete word.", "example": "Ona płaci."}, {"person": "My", "form": "Płacimy", "ending": "", "stem": "Płacimy", "rule": "Learn this present form as a complete word.", "example": "My płacimy."}, {"person": "Wy", "form": "Płacicie", "ending": "", "stem": "Płacicie", "rule": "Learn this present form as a complete word.", "example": "Wy płacicie."}, {"person": "Oni/One", "form": "Płacą", "ending": "", "stem": "Płacą", "rule": "Learn this present form as a complete word.", "example": "Oni płacą."}], "past": [{"person": "Ja (M)", "form": "Płaciłem", "ending": "", "stem": "Płaciłem", "rule": "Past tense: match the person and gender.", "example": "Ja płaciłem."}, {"person": "Ja (F)", "form": "Płaciłam", "ending": "", "stem": "Płaciłam", "rule": "Past tense: match the person and gender.", "example": "Ja płaciłam."}, {"person": "Ty (M)", "form": "Płaciłeś", "ending": "", "stem": "Płaciłeś", "rule": "Past tense: match the person and gender.", "example": "Ty płaciłeś."}, {"person": "On", "form": "Płacił", "ending": "", "stem": "Płacił", "rule": "Past tense: match the person and gender.", "example": "On płacił."}, {"person": "Ona", "form": "Płaciła", "ending": "", "stem": "Płaciła", "rule": "Past tense: match the person and gender.", "example": "Ona płaciła."}, {"person": "Oni", "form": "Płacili", "ending": "", "stem": "Płacili", "rule": "Past tense: match the person and gender.", "example": "Oni płacili."}, {"person": "One", "form": "Płaciły", "ending": "", "stem": "Płaciły", "rule": "Past tense: match the person and gender.", "example": "One płaciły."}], "future": [{"person": "Ja", "form": "Będę płacić", "ending": "płacić", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę płacić."}, {"person": "Ty", "form": "Będziesz płacić", "ending": "płacić", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz płacić?"}, {"person": "Ja (pf)", "form": "Zapłacę", "ending": "", "stem": "Zapłacę", "rule": "Perfective future: one completed action.", "example": "Jutro zapłacę."}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["group-i"].verbs.push({"infinitive": "Kończyć", "perfective": "Skończyć", "translation": "to finish", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Kończę", "ending": "", "stem": "Kończę", "rule": "Learn this present form as a complete word.", "example": "Ja kończę."}, {"person": "Ty", "form": "Kończysz", "ending": "", "stem": "Kończysz", "rule": "Learn this present form as a complete word.", "example": "Ty kończysz."}, {"person": "On/Ona", "form": "Kończy", "ending": "", "stem": "Kończy", "rule": "Learn this present form as a complete word.", "example": "Ona kończy."}, {"person": "My", "form": "Kończymy", "ending": "", "stem": "Kończymy", "rule": "Learn this present form as a complete word.", "example": "My kończymy."}, {"person": "Wy", "form": "Kończycie", "ending": "", "stem": "Kończycie", "rule": "Learn this present form as a complete word.", "example": "Wy kończycie."}, {"person": "Oni/One", "form": "Kończą", "ending": "", "stem": "Kończą", "rule": "Learn this present form as a complete word.", "example": "Oni kończą."}], "past": [{"person": "Ja (M)", "form": "Kończyłem", "ending": "", "stem": "Kończyłem", "rule": "Past tense: match the person and gender.", "example": "Ja kończyłem."}, {"person": "Ja (F)", "form": "Kończyłam", "ending": "", "stem": "Kończyłam", "rule": "Past tense: match the person and gender.", "example": "Ja kończyłam."}, {"person": "Ty (M)", "form": "Kończyłeś", "ending": "", "stem": "Kończyłeś", "rule": "Past tense: match the person and gender.", "example": "Ty kończyłeś."}, {"person": "On", "form": "Kończył", "ending": "", "stem": "Kończył", "rule": "Past tense: match the person and gender.", "example": "On kończył."}, {"person": "Ona", "form": "Kończyła", "ending": "", "stem": "Kończyła", "rule": "Past tense: match the person and gender.", "example": "Ona kończyła."}, {"person": "Oni", "form": "Kończyli", "ending": "", "stem": "Kończyli", "rule": "Past tense: match the person and gender.", "example": "Oni kończyli."}, {"person": "One", "form": "Kończyły", "ending": "", "stem": "Kończyły", "rule": "Past tense: match the person and gender.", "example": "One kończyły."}], "future": [{"person": "Ja", "form": "Będę kończyć", "ending": "kończyć", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę kończyć."}, {"person": "Ty", "form": "Będziesz kończyć", "ending": "kończyć", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz kończyć?"}, {"person": "Ja (pf)", "form": "Skończę", "ending": "", "stem": "Skończę", "rule": "Perfective future: one completed action.", "example": "Jutro skończę."}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["group-i"].verbs.push({"infinitive": "Prosić", "perfective": "Poprosić", "translation": "to ask for", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Proszę", "ending": "", "stem": "Proszę", "rule": "Learn this present form as a complete word.", "example": "Ja proszę."}, {"person": "Ty", "form": "Prosisz", "ending": "", "stem": "Prosisz", "rule": "Learn this present form as a complete word.", "example": "Ty prosisz."}, {"person": "On/Ona", "form": "Prosi", "ending": "", "stem": "Prosi", "rule": "Learn this present form as a complete word.", "example": "Ona prosi."}, {"person": "My", "form": "Prosimy", "ending": "", "stem": "Prosimy", "rule": "Learn this present form as a complete word.", "example": "My prosimy."}, {"person": "Wy", "form": "Prosicie", "ending": "", "stem": "Prosicie", "rule": "Learn this present form as a complete word.", "example": "Wy prosicie."}, {"person": "Oni/One", "form": "Proszą", "ending": "", "stem": "Proszą", "rule": "Learn this present form as a complete word.", "example": "Oni proszą."}], "past": [{"person": "Ja (M)", "form": "Prosiłem", "ending": "", "stem": "Prosiłem", "rule": "Past tense: match the person and gender.", "example": "Ja prosiłem."}, {"person": "Ja (F)", "form": "Prosiłam", "ending": "", "stem": "Prosiłam", "rule": "Past tense: match the person and gender.", "example": "Ja prosiłam."}, {"person": "Ty (M)", "form": "Prosiłeś", "ending": "", "stem": "Prosiłeś", "rule": "Past tense: match the person and gender.", "example": "Ty prosiłeś."}, {"person": "On", "form": "Prosił", "ending": "", "stem": "Prosił", "rule": "Past tense: match the person and gender.", "example": "On prosił."}, {"person": "Ona", "form": "Prosiła", "ending": "", "stem": "Prosiła", "rule": "Past tense: match the person and gender.", "example": "Ona prosiła."}, {"person": "Oni", "form": "Prosili", "ending": "", "stem": "Prosili", "rule": "Past tense: match the person and gender.", "example": "Oni prosili."}, {"person": "One", "form": "Prosiły", "ending": "", "stem": "Prosiły", "rule": "Past tense: match the person and gender.", "example": "One prosiły."}], "future": [{"person": "Ja", "form": "Będę prosić", "ending": "prosić", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę prosić."}, {"person": "Ty", "form": "Będziesz prosić", "ending": "prosić", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz prosić?"}, {"person": "Ja (pf)", "form": "Poproszę", "ending": "", "stem": "Poproszę", "rule": "Perfective future: one completed action.", "example": "Jutro poproszę."}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["irregular"].verbs.push({"infinitive": "Jeść", "perfective": "Zjeść", "translation": "to eat", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Jem", "ending": "", "stem": "Jem", "rule": "Learn this present form as a complete word.", "example": "Ja jem."}, {"person": "Ty", "form": "Jesz", "ending": "", "stem": "Jesz", "rule": "Learn this present form as a complete word.", "example": "Ty jesz."}, {"person": "On/Ona", "form": "Je", "ending": "", "stem": "Je", "rule": "Learn this present form as a complete word.", "example": "Ona je."}, {"person": "My", "form": "Jemy", "ending": "", "stem": "Jemy", "rule": "Learn this present form as a complete word.", "example": "My jemy."}, {"person": "Wy", "form": "Jecie", "ending": "", "stem": "Jecie", "rule": "Learn this present form as a complete word.", "example": "Wy jecie."}, {"person": "Oni/One", "form": "Jedzą", "ending": "", "stem": "Jedzą", "rule": "Learn this present form as a complete word.", "example": "Oni jedzą."}], "past": [{"person": "Ja (M)", "form": "Jadłem", "ending": "", "stem": "Jadłem", "rule": "Past tense: match the person and gender.", "example": "Ja jadłem."}, {"person": "Ja (F)", "form": "Jadłam", "ending": "", "stem": "Jadłam", "rule": "Past tense: match the person and gender.", "example": "Ja jadłam."}, {"person": "Ty (M)", "form": "Jadłeś", "ending": "", "stem": "Jadłeś", "rule": "Past tense: match the person and gender.", "example": "Ty jadłeś."}, {"person": "On", "form": "Jadł", "ending": "", "stem": "Jadł", "rule": "Past tense: match the person and gender.", "example": "On jadł."}, {"person": "Ona", "form": "Jadła", "ending": "", "stem": "Jadła", "rule": "Past tense: match the person and gender.", "example": "Ona jadła."}, {"person": "Oni", "form": "Jedli", "ending": "", "stem": "Jedli", "rule": "Past tense: match the person and gender.", "example": "Oni jedli."}, {"person": "One", "form": "Jadły", "ending": "", "stem": "Jadły", "rule": "Past tense: match the person and gender.", "example": "One jadły."}], "future": [{"person": "Ja", "form": "Będę jeść", "ending": "jeść", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę jeść."}, {"person": "Ty", "form": "Będziesz jeść", "ending": "jeść", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz jeść?"}, {"person": "Ja (pf)", "form": "Zjem", "ending": "", "stem": "Zjem", "rule": "Perfective future: one completed action.", "example": "Jutro zjem."}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["irregular"].verbs.push({"infinitive": "Pić", "perfective": "Wypić", "translation": "to drink", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Piję", "ending": "", "stem": "Piję", "rule": "Learn this present form as a complete word.", "example": "Ja piję."}, {"person": "Ty", "form": "Pijesz", "ending": "", "stem": "Pijesz", "rule": "Learn this present form as a complete word.", "example": "Ty pijesz."}, {"person": "On/Ona", "form": "Pije", "ending": "", "stem": "Pije", "rule": "Learn this present form as a complete word.", "example": "Ona pije."}, {"person": "My", "form": "Pijemy", "ending": "", "stem": "Pijemy", "rule": "Learn this present form as a complete word.", "example": "My pijemy."}, {"person": "Wy", "form": "Pijecie", "ending": "", "stem": "Pijecie", "rule": "Learn this present form as a complete word.", "example": "Wy pijecie."}, {"person": "Oni/One", "form": "Piją", "ending": "", "stem": "Piją", "rule": "Learn this present form as a complete word.", "example": "Oni piją."}], "past": [{"person": "Ja (M)", "form": "Piłem", "ending": "", "stem": "Piłem", "rule": "Past tense: match the person and gender.", "example": "Ja piłem."}, {"person": "Ja (F)", "form": "Piłam", "ending": "", "stem": "Piłam", "rule": "Past tense: match the person and gender.", "example": "Ja piłam."}, {"person": "Ty (M)", "form": "Piłeś", "ending": "", "stem": "Piłeś", "rule": "Past tense: match the person and gender.", "example": "Ty piłeś."}, {"person": "On", "form": "Pił", "ending": "", "stem": "Pił", "rule": "Past tense: match the person and gender.", "example": "On pił."}, {"person": "Ona", "form": "Piła", "ending": "", "stem": "Piła", "rule": "Past tense: match the person and gender.", "example": "Ona piła."}, {"person": "Oni", "form": "Pili", "ending": "", "stem": "Pili", "rule": "Past tense: match the person and gender.", "example": "Oni pili."}, {"person": "One", "form": "Piły", "ending": "", "stem": "Piły", "rule": "Past tense: match the person and gender.", "example": "One piły."}], "future": [{"person": "Ja", "form": "Będę pić", "ending": "pić", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę pić."}, {"person": "Ty", "form": "Będziesz pić", "ending": "pić", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz pić?"}, {"person": "Ja (pf)", "form": "Wypiję", "ending": "", "stem": "Wypiję", "rule": "Perfective future: one completed action.", "example": "Jutro wypiję."}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["irregular"].verbs.push({"infinitive": "Chcieć", "perfective": "—", "translation": "to want", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Chcę", "ending": "", "stem": "Chcę", "rule": "Learn this present form as a complete word.", "example": "Ja chcę."}, {"person": "Ty", "form": "Chcesz", "ending": "", "stem": "Chcesz", "rule": "Learn this present form as a complete word.", "example": "Ty chcesz."}, {"person": "On/Ona", "form": "Chce", "ending": "", "stem": "Chce", "rule": "Learn this present form as a complete word.", "example": "Ona chce."}, {"person": "My", "form": "Chcemy", "ending": "", "stem": "Chcemy", "rule": "Learn this present form as a complete word.", "example": "My chcemy."}, {"person": "Wy", "form": "Chcecie", "ending": "", "stem": "Chcecie", "rule": "Learn this present form as a complete word.", "example": "Wy chcecie."}, {"person": "Oni/One", "form": "Chcą", "ending": "", "stem": "Chcą", "rule": "Learn this present form as a complete word.", "example": "Oni chcą."}], "past": [{"person": "Ja (M)", "form": "Chciałem", "ending": "", "stem": "Chciałem", "rule": "Past tense: match the person and gender.", "example": "Ja chciałem."}, {"person": "Ja (F)", "form": "Chciałam", "ending": "", "stem": "Chciałam", "rule": "Past tense: match the person and gender.", "example": "Ja chciałam."}, {"person": "Ty (M)", "form": "Chciałeś", "ending": "", "stem": "Chciałeś", "rule": "Past tense: match the person and gender.", "example": "Ty chciałeś."}, {"person": "On", "form": "Chciał", "ending": "", "stem": "Chciał", "rule": "Past tense: match the person and gender.", "example": "On chciał."}, {"person": "Ona", "form": "Chciała", "ending": "", "stem": "Chciała", "rule": "Past tense: match the person and gender.", "example": "Ona chciała."}, {"person": "Oni", "form": "Chcieli", "ending": "", "stem": "Chcieli", "rule": "Past tense: match the person and gender.", "example": "Oni chcieli."}, {"person": "One", "form": "Chciały", "ending": "", "stem": "Chciały", "rule": "Past tense: match the person and gender.", "example": "One chciały."}], "future": [{"person": "Ja", "form": "Będę chcieć", "ending": "chcieć", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę chcieć."}, {"person": "Ty", "form": "Będziesz chcieć", "ending": "chcieć", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz chcieć?"}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["irregular"].verbs.push({"infinitive": "Móc", "perfective": "—", "translation": "to be able to", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Mogę", "ending": "", "stem": "Mogę", "rule": "Learn this present form as a complete word.", "example": "Ja mogę."}, {"person": "Ty", "form": "Możesz", "ending": "", "stem": "Możesz", "rule": "Learn this present form as a complete word.", "example": "Ty możesz."}, {"person": "On/Ona", "form": "Może", "ending": "", "stem": "Może", "rule": "Learn this present form as a complete word.", "example": "Ona może."}, {"person": "My", "form": "Możemy", "ending": "", "stem": "Możemy", "rule": "Learn this present form as a complete word.", "example": "My możemy."}, {"person": "Wy", "form": "Możecie", "ending": "", "stem": "Możecie", "rule": "Learn this present form as a complete word.", "example": "Wy możecie."}, {"person": "Oni/One", "form": "Mogą", "ending": "", "stem": "Mogą", "rule": "Learn this present form as a complete word.", "example": "Oni mogą."}], "past": [{"person": "Ja (M)", "form": "Mogłem", "ending": "", "stem": "Mogłem", "rule": "Past tense: match the person and gender.", "example": "Ja mogłem."}, {"person": "Ja (F)", "form": "Mogłam", "ending": "", "stem": "Mogłam", "rule": "Past tense: match the person and gender.", "example": "Ja mogłam."}, {"person": "Ty (M)", "form": "Mogłeś", "ending": "", "stem": "Mogłeś", "rule": "Past tense: match the person and gender.", "example": "Ty mogłeś."}, {"person": "On", "form": "Mógł", "ending": "", "stem": "Mógł", "rule": "Past tense: match the person and gender.", "example": "On mógł."}, {"person": "Ona", "form": "Mogła", "ending": "", "stem": "Mogła", "rule": "Past tense: match the person and gender.", "example": "Ona mogła."}, {"person": "Oni", "form": "Mogli", "ending": "", "stem": "Mogli", "rule": "Past tense: match the person and gender.", "example": "Oni mogli."}, {"person": "One", "form": "Mogły", "ending": "", "stem": "Mogły", "rule": "Past tense: match the person and gender.", "example": "One mogły."}], "future": [{"person": "Ja", "form": "Będę móc", "ending": "móc", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę móc."}, {"person": "Ty", "form": "Będziesz móc", "ending": "móc", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz móc?"}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["irregular"].verbs.push({"infinitive": "Musieć", "perfective": "—", "translation": "to have to", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Muszę", "ending": "", "stem": "Muszę", "rule": "Learn this present form as a complete word.", "example": "Ja muszę."}, {"person": "Ty", "form": "Musisz", "ending": "", "stem": "Musisz", "rule": "Learn this present form as a complete word.", "example": "Ty musisz."}, {"person": "On/Ona", "form": "Musi", "ending": "", "stem": "Musi", "rule": "Learn this present form as a complete word.", "example": "Ona musi."}, {"person": "My", "form": "Musimy", "ending": "", "stem": "Musimy", "rule": "Learn this present form as a complete word.", "example": "My musimy."}, {"person": "Wy", "form": "Musicie", "ending": "", "stem": "Musicie", "rule": "Learn this present form as a complete word.", "example": "Wy musicie."}, {"person": "Oni/One", "form": "Muszą", "ending": "", "stem": "Muszą", "rule": "Learn this present form as a complete word.", "example": "Oni muszą."}], "past": [{"person": "Ja (M)", "form": "Musiałem", "ending": "", "stem": "Musiałem", "rule": "Past tense: match the person and gender.", "example": "Ja musiałem."}, {"person": "Ja (F)", "form": "Musiałam", "ending": "", "stem": "Musiałam", "rule": "Past tense: match the person and gender.", "example": "Ja musiałam."}, {"person": "Ty (M)", "form": "Musiałeś", "ending": "", "stem": "Musiałeś", "rule": "Past tense: match the person and gender.", "example": "Ty musiałeś."}, {"person": "On", "form": "Musiał", "ending": "", "stem": "Musiał", "rule": "Past tense: match the person and gender.", "example": "On musiał."}, {"person": "Ona", "form": "Musiała", "ending": "", "stem": "Musiała", "rule": "Past tense: match the person and gender.", "example": "Ona musiała."}, {"person": "Oni", "form": "Musieli", "ending": "", "stem": "Musieli", "rule": "Past tense: match the person and gender.", "example": "Oni musieli."}, {"person": "One", "form": "Musiały", "ending": "", "stem": "Musiały", "rule": "Past tense: match the person and gender.", "example": "One musiały."}], "future": [{"person": "Ja", "form": "Będę musieć", "ending": "musieć", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę musieć."}, {"person": "Ty", "form": "Będziesz musieć", "ending": "musieć", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz musieć?"}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["irregular"].verbs.push({"infinitive": "Brać", "perfective": "Wziąć", "translation": "to take", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Biorę", "ending": "", "stem": "Biorę", "rule": "Learn this present form as a complete word.", "example": "Ja biorę."}, {"person": "Ty", "form": "Bierzesz", "ending": "", "stem": "Bierzesz", "rule": "Learn this present form as a complete word.", "example": "Ty bierzesz."}, {"person": "On/Ona", "form": "Bierze", "ending": "", "stem": "Bierze", "rule": "Learn this present form as a complete word.", "example": "Ona bierze."}, {"person": "My", "form": "Bierzemy", "ending": "", "stem": "Bierzemy", "rule": "Learn this present form as a complete word.", "example": "My bierzemy."}, {"person": "Wy", "form": "Bierzecie", "ending": "", "stem": "Bierzecie", "rule": "Learn this present form as a complete word.", "example": "Wy bierzecie."}, {"person": "Oni/One", "form": "Biorą", "ending": "", "stem": "Biorą", "rule": "Learn this present form as a complete word.", "example": "Oni biorą."}], "past": [{"person": "Ja (M)", "form": "Brałem", "ending": "", "stem": "Brałem", "rule": "Past tense: match the person and gender.", "example": "Ja brałem."}, {"person": "Ja (F)", "form": "Brałam", "ending": "", "stem": "Brałam", "rule": "Past tense: match the person and gender.", "example": "Ja brałam."}, {"person": "Ty (M)", "form": "Brałeś", "ending": "", "stem": "Brałeś", "rule": "Past tense: match the person and gender.", "example": "Ty brałeś."}, {"person": "On", "form": "Brał", "ending": "", "stem": "Brał", "rule": "Past tense: match the person and gender.", "example": "On brał."}, {"person": "Ona", "form": "Brała", "ending": "", "stem": "Brała", "rule": "Past tense: match the person and gender.", "example": "Ona brała."}, {"person": "Oni", "form": "Brali", "ending": "", "stem": "Brali", "rule": "Past tense: match the person and gender.", "example": "Oni brali."}, {"person": "One", "form": "Brały", "ending": "", "stem": "Brały", "rule": "Past tense: match the person and gender.", "example": "One brały."}], "future": [{"person": "Ja", "form": "Będę brać", "ending": "brać", "stem": "Będę ", "rule": "Imperfective future: będę + infinitive.", "example": "Jutro będę brać."}, {"person": "Ty", "form": "Będziesz brać", "ending": "brać", "stem": "Będziesz ", "rule": "Imperfective future: będziesz + infinitive.", "example": "Czy będziesz brać?"}, {"person": "Ja (pf)", "form": "Wezmę", "ending": "", "stem": "Wezmę", "rule": "Perfective future: one completed action.", "example": "Jutro wezmę."}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["irregular"].verbs.push({"infinitive": "Iść", "perfective": "Pójść", "translation": "to go on foot", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Idę", "ending": "", "stem": "Idę", "rule": "Learn this present form as a complete word.", "example": "Ja idę."}, {"person": "Ty", "form": "Idziesz", "ending": "", "stem": "Idziesz", "rule": "Learn this present form as a complete word.", "example": "Ty idziesz."}, {"person": "On/Ona", "form": "Idzie", "ending": "", "stem": "Idzie", "rule": "Learn this present form as a complete word.", "example": "Ona idzie."}, {"person": "My", "form": "Idziemy", "ending": "", "stem": "Idziemy", "rule": "Learn this present form as a complete word.", "example": "My idziemy."}, {"person": "Wy", "form": "Idziecie", "ending": "", "stem": "Idziecie", "rule": "Learn this present form as a complete word.", "example": "Wy idziecie."}, {"person": "Oni/One", "form": "Idą", "ending": "", "stem": "Idą", "rule": "Learn this present form as a complete word.", "example": "Oni idą."}], "past": [{"person": "Ja (M)", "form": "Szedłem", "ending": "", "stem": "Szedłem", "rule": "Past tense: match the person and gender.", "example": "Ja szedłem."}, {"person": "Ja (F)", "form": "Szłam", "ending": "", "stem": "Szłam", "rule": "Past tense: match the person and gender.", "example": "Ja szłam."}, {"person": "Ty (M)", "form": "Szedłeś", "ending": "", "stem": "Szedłeś", "rule": "Past tense: match the person and gender.", "example": "Ty szedłeś."}, {"person": "On", "form": "Szedł", "ending": "", "stem": "Szedł", "rule": "Past tense: match the person and gender.", "example": "On szedł."}, {"person": "Ona", "form": "Szła", "ending": "", "stem": "Szła", "rule": "Past tense: match the person and gender.", "example": "Ona szła."}, {"person": "Oni", "form": "Szli", "ending": "", "stem": "Szli", "rule": "Past tense: match the person and gender.", "example": "Oni szli."}, {"person": "One", "form": "Szły", "ending": "", "stem": "Szły", "rule": "Past tense: match the person and gender.", "example": "One szły."}], "future": [{"person": "Ja", "form": "Będę szedł", "ending": "szedł", "stem": "Będę ", "rule": "Imperfective future, masculine speaker. Feminine: będę szła.", "example": "Jutro będę szedł pieszo."}, {"person": "Ty", "form": "Będziesz szedł", "ending": "szedł", "stem": "Będziesz ", "rule": "Masculine addressee; feminine: będziesz szła.", "example": "Czy będziesz szedł pieszo?"}, {"person": "Ja (pf)", "form": "Pójdę", "ending": "", "stem": "Pójdę", "rule": "Perfective future: one completed action.", "example": "Jutro pójdę."}], "tips": "Practise one tense at a time. Say each form aloud, then make a short sentence of your own."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Rozmawiać", "perfective": "Porozmawiać", "translation": "to talk", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Rozmawiam", "ending": "", "stem": "Rozmawiam", "rule": "Learn the complete present form.", "example": "Rozmawiam."}, {"person": "Ty", "form": "Rozmawiasz", "ending": "", "stem": "Rozmawiasz", "rule": "Learn the complete present form.", "example": "Rozmawiasz."}, {"person": "On/Ona", "form": "Rozmawia", "ending": "", "stem": "Rozmawia", "rule": "Learn the complete present form.", "example": "Rozmawia."}, {"person": "My", "form": "Rozmawiamy", "ending": "", "stem": "Rozmawiamy", "rule": "Learn the complete present form.", "example": "Rozmawiamy."}, {"person": "Wy", "form": "Rozmawiacie", "ending": "", "stem": "Rozmawiacie", "rule": "Learn the complete present form.", "example": "Rozmawiacie."}, {"person": "Oni/One", "form": "Rozmawiają", "ending": "", "stem": "Rozmawiają", "rule": "Learn the complete present form.", "example": "Rozmawiają."}], "past": [{"person": "Ja (M)", "form": "Rozmawiałem", "ending": "", "stem": "Rozmawiałem", "rule": "Match the person and gender.", "example": "Rozmawiałem."}, {"person": "Ja (F)", "form": "Rozmawiałam", "ending": "", "stem": "Rozmawiałam", "rule": "Match the person and gender.", "example": "Rozmawiałam."}, {"person": "Ty (M)", "form": "Rozmawiałeś", "ending": "", "stem": "Rozmawiałeś", "rule": "Match the person and gender.", "example": "Rozmawiałeś."}, {"person": "Ty (F)", "form": "Rozmawiałaś", "ending": "", "stem": "Rozmawiałaś", "rule": "Match the person and gender.", "example": "Rozmawiałaś."}, {"person": "On", "form": "Rozmawiał", "ending": "", "stem": "Rozmawiał", "rule": "Match the person and gender.", "example": "Rozmawiał."}, {"person": "Ona", "form": "Rozmawiała", "ending": "", "stem": "Rozmawiała", "rule": "Match the person and gender.", "example": "Rozmawiała."}, {"person": "Oni", "form": "Rozmawiali", "ending": "", "stem": "Rozmawiali", "rule": "Match the person and gender.", "example": "Rozmawiali."}, {"person": "One", "form": "Rozmawiały", "ending": "", "stem": "Rozmawiały", "rule": "Match the person and gender.", "example": "Rozmawiały."}], "future": [{"person": "Ja", "form": "Będę rozmawiać", "ending": "", "stem": "Będę rozmawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będę rozmawiać."}, {"person": "Ty", "form": "Będziesz rozmawiać", "ending": "", "stem": "Będziesz rozmawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz rozmawiać."}, {"person": "On/Ona", "form": "Będzie rozmawiać", "ending": "", "stem": "Będzie rozmawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie rozmawiać."}, {"person": "My", "form": "Będziemy rozmawiać", "ending": "", "stem": "Będziemy rozmawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy rozmawiać."}, {"person": "Wy", "form": "Będziecie rozmawiać", "ending": "", "stem": "Będziecie rozmawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie rozmawiać."}, {"person": "Oni/One", "form": "Będą rozmawiać", "ending": "", "stem": "Będą rozmawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będą rozmawiać."}, {"person": "Ja (pf)", "form": "Porozmawiam", "ending": "", "stem": "Porozmawiam", "rule": "Perfective future: completed action.", "example": "Porozmawiam."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Oglądać", "perfective": "Obejrzeć", "translation": "to watch", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Oglądam", "ending": "", "stem": "Oglądam", "rule": "Learn the complete present form.", "example": "Oglądam."}, {"person": "Ty", "form": "Oglądasz", "ending": "", "stem": "Oglądasz", "rule": "Learn the complete present form.", "example": "Oglądasz."}, {"person": "On/Ona", "form": "Ogląda", "ending": "", "stem": "Ogląda", "rule": "Learn the complete present form.", "example": "Ogląda."}, {"person": "My", "form": "Oglądamy", "ending": "", "stem": "Oglądamy", "rule": "Learn the complete present form.", "example": "Oglądamy."}, {"person": "Wy", "form": "Oglądacie", "ending": "", "stem": "Oglądacie", "rule": "Learn the complete present form.", "example": "Oglądacie."}, {"person": "Oni/One", "form": "Oglądają", "ending": "", "stem": "Oglądają", "rule": "Learn the complete present form.", "example": "Oglądają."}], "past": [{"person": "Ja (M)", "form": "Oglądałem", "ending": "", "stem": "Oglądałem", "rule": "Match the person and gender.", "example": "Oglądałem."}, {"person": "Ja (F)", "form": "Oglądałam", "ending": "", "stem": "Oglądałam", "rule": "Match the person and gender.", "example": "Oglądałam."}, {"person": "Ty (M)", "form": "Oglądałeś", "ending": "", "stem": "Oglądałeś", "rule": "Match the person and gender.", "example": "Oglądałeś."}, {"person": "Ty (F)", "form": "Oglądałaś", "ending": "", "stem": "Oglądałaś", "rule": "Match the person and gender.", "example": "Oglądałaś."}, {"person": "On", "form": "Oglądał", "ending": "", "stem": "Oglądał", "rule": "Match the person and gender.", "example": "Oglądał."}, {"person": "Ona", "form": "Oglądała", "ending": "", "stem": "Oglądała", "rule": "Match the person and gender.", "example": "Oglądała."}, {"person": "Oni", "form": "Oglądali", "ending": "", "stem": "Oglądali", "rule": "Match the person and gender.", "example": "Oglądali."}, {"person": "One", "form": "Oglądały", "ending": "", "stem": "Oglądały", "rule": "Match the person and gender.", "example": "Oglądały."}], "future": [{"person": "Ja", "form": "Będę oglądać", "ending": "", "stem": "Będę oglądać", "rule": "Imperfective future: być + infinitive.", "example": "Będę oglądać."}, {"person": "Ty", "form": "Będziesz oglądać", "ending": "", "stem": "Będziesz oglądać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz oglądać."}, {"person": "On/Ona", "form": "Będzie oglądać", "ending": "", "stem": "Będzie oglądać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie oglądać."}, {"person": "My", "form": "Będziemy oglądać", "ending": "", "stem": "Będziemy oglądać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy oglądać."}, {"person": "Wy", "form": "Będziecie oglądać", "ending": "", "stem": "Będziecie oglądać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie oglądać."}, {"person": "Oni/One", "form": "Będą oglądać", "ending": "", "stem": "Będą oglądać", "rule": "Imperfective future: być + infinitive.", "example": "Będą oglądać."}, {"person": "Ja (pf)", "form": "Obejrzę", "ending": "", "stem": "Obejrzę", "rule": "Perfective future: completed action.", "example": "Obejrzę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Sprzątać", "perfective": "Posprzątać", "translation": "to clean", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Sprzątam", "ending": "", "stem": "Sprzątam", "rule": "Learn the complete present form.", "example": "Sprzątam."}, {"person": "Ty", "form": "Sprzątasz", "ending": "", "stem": "Sprzątasz", "rule": "Learn the complete present form.", "example": "Sprzątasz."}, {"person": "On/Ona", "form": "Sprząta", "ending": "", "stem": "Sprząta", "rule": "Learn the complete present form.", "example": "Sprząta."}, {"person": "My", "form": "Sprzątamy", "ending": "", "stem": "Sprzątamy", "rule": "Learn the complete present form.", "example": "Sprzątamy."}, {"person": "Wy", "form": "Sprzątacie", "ending": "", "stem": "Sprzątacie", "rule": "Learn the complete present form.", "example": "Sprzątacie."}, {"person": "Oni/One", "form": "Sprzątają", "ending": "", "stem": "Sprzątają", "rule": "Learn the complete present form.", "example": "Sprzątają."}], "past": [{"person": "Ja (M)", "form": "Sprzątałem", "ending": "", "stem": "Sprzątałem", "rule": "Match the person and gender.", "example": "Sprzątałem."}, {"person": "Ja (F)", "form": "Sprzątałam", "ending": "", "stem": "Sprzątałam", "rule": "Match the person and gender.", "example": "Sprzątałam."}, {"person": "Ty (M)", "form": "Sprzątałeś", "ending": "", "stem": "Sprzątałeś", "rule": "Match the person and gender.", "example": "Sprzątałeś."}, {"person": "Ty (F)", "form": "Sprzątałaś", "ending": "", "stem": "Sprzątałaś", "rule": "Match the person and gender.", "example": "Sprzątałaś."}, {"person": "On", "form": "Sprzątał", "ending": "", "stem": "Sprzątał", "rule": "Match the person and gender.", "example": "Sprzątał."}, {"person": "Ona", "form": "Sprzątała", "ending": "", "stem": "Sprzątała", "rule": "Match the person and gender.", "example": "Sprzątała."}, {"person": "Oni", "form": "Sprzątali", "ending": "", "stem": "Sprzątali", "rule": "Match the person and gender.", "example": "Sprzątali."}, {"person": "One", "form": "Sprzątały", "ending": "", "stem": "Sprzątały", "rule": "Match the person and gender.", "example": "Sprzątały."}], "future": [{"person": "Ja", "form": "Będę sprzątać", "ending": "", "stem": "Będę sprzątać", "rule": "Imperfective future: być + infinitive.", "example": "Będę sprzątać."}, {"person": "Ty", "form": "Będziesz sprzątać", "ending": "", "stem": "Będziesz sprzątać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz sprzątać."}, {"person": "On/Ona", "form": "Będzie sprzątać", "ending": "", "stem": "Będzie sprzątać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie sprzątać."}, {"person": "My", "form": "Będziemy sprzątać", "ending": "", "stem": "Będziemy sprzątać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy sprzątać."}, {"person": "Wy", "form": "Będziecie sprzątać", "ending": "", "stem": "Będziecie sprzątać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie sprzątać."}, {"person": "Oni/One", "form": "Będą sprzątać", "ending": "", "stem": "Będą sprzątać", "rule": "Imperfective future: być + infinitive.", "example": "Będą sprzątać."}, {"person": "Ja (pf)", "form": "Posprzątam", "ending": "", "stem": "Posprzątam", "rule": "Perfective future: completed action.", "example": "Posprzątam."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Odwiedzać", "perfective": "Odwiedzić", "translation": "to visit", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Odwiedzam", "ending": "", "stem": "Odwiedzam", "rule": "Learn the complete present form.", "example": "Odwiedzam."}, {"person": "Ty", "form": "Odwiedzasz", "ending": "", "stem": "Odwiedzasz", "rule": "Learn the complete present form.", "example": "Odwiedzasz."}, {"person": "On/Ona", "form": "Odwiedza", "ending": "", "stem": "Odwiedza", "rule": "Learn the complete present form.", "example": "Odwiedza."}, {"person": "My", "form": "Odwiedzamy", "ending": "", "stem": "Odwiedzamy", "rule": "Learn the complete present form.", "example": "Odwiedzamy."}, {"person": "Wy", "form": "Odwiedzacie", "ending": "", "stem": "Odwiedzacie", "rule": "Learn the complete present form.", "example": "Odwiedzacie."}, {"person": "Oni/One", "form": "Odwiedzają", "ending": "", "stem": "Odwiedzają", "rule": "Learn the complete present form.", "example": "Odwiedzają."}], "past": [{"person": "Ja (M)", "form": "Odwiedzałem", "ending": "", "stem": "Odwiedzałem", "rule": "Match the person and gender.", "example": "Odwiedzałem."}, {"person": "Ja (F)", "form": "Odwiedzałam", "ending": "", "stem": "Odwiedzałam", "rule": "Match the person and gender.", "example": "Odwiedzałam."}, {"person": "Ty (M)", "form": "Odwiedzałeś", "ending": "", "stem": "Odwiedzałeś", "rule": "Match the person and gender.", "example": "Odwiedzałeś."}, {"person": "Ty (F)", "form": "Odwiedzałaś", "ending": "", "stem": "Odwiedzałaś", "rule": "Match the person and gender.", "example": "Odwiedzałaś."}, {"person": "On", "form": "Odwiedzał", "ending": "", "stem": "Odwiedzał", "rule": "Match the person and gender.", "example": "Odwiedzał."}, {"person": "Ona", "form": "Odwiedzała", "ending": "", "stem": "Odwiedzała", "rule": "Match the person and gender.", "example": "Odwiedzała."}, {"person": "Oni", "form": "Odwiedzali", "ending": "", "stem": "Odwiedzali", "rule": "Match the person and gender.", "example": "Odwiedzali."}, {"person": "One", "form": "Odwiedzały", "ending": "", "stem": "Odwiedzały", "rule": "Match the person and gender.", "example": "Odwiedzały."}], "future": [{"person": "Ja", "form": "Będę odwiedzać", "ending": "", "stem": "Będę odwiedzać", "rule": "Imperfective future: być + infinitive.", "example": "Będę odwiedzać."}, {"person": "Ty", "form": "Będziesz odwiedzać", "ending": "", "stem": "Będziesz odwiedzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz odwiedzać."}, {"person": "On/Ona", "form": "Będzie odwiedzać", "ending": "", "stem": "Będzie odwiedzać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie odwiedzać."}, {"person": "My", "form": "Będziemy odwiedzać", "ending": "", "stem": "Będziemy odwiedzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy odwiedzać."}, {"person": "Wy", "form": "Będziecie odwiedzać", "ending": "", "stem": "Będziecie odwiedzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie odwiedzać."}, {"person": "Oni/One", "form": "Będą odwiedzać", "ending": "", "stem": "Będą odwiedzać", "rule": "Imperfective future: być + infinitive.", "example": "Będą odwiedzać."}, {"person": "Ja (pf)", "form": "Odwiedzę", "ending": "", "stem": "Odwiedzę", "rule": "Perfective future: completed action.", "example": "Odwiedzę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Pomagać", "perfective": "Pomóc", "translation": "to help", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Pomagam", "ending": "", "stem": "Pomagam", "rule": "Learn the complete present form.", "example": "Pomagam."}, {"person": "Ty", "form": "Pomagasz", "ending": "", "stem": "Pomagasz", "rule": "Learn the complete present form.", "example": "Pomagasz."}, {"person": "On/Ona", "form": "Pomaga", "ending": "", "stem": "Pomaga", "rule": "Learn the complete present form.", "example": "Pomaga."}, {"person": "My", "form": "Pomagamy", "ending": "", "stem": "Pomagamy", "rule": "Learn the complete present form.", "example": "Pomagamy."}, {"person": "Wy", "form": "Pomagacie", "ending": "", "stem": "Pomagacie", "rule": "Learn the complete present form.", "example": "Pomagacie."}, {"person": "Oni/One", "form": "Pomagają", "ending": "", "stem": "Pomagają", "rule": "Learn the complete present form.", "example": "Pomagają."}], "past": [{"person": "Ja (M)", "form": "Pomagałem", "ending": "", "stem": "Pomagałem", "rule": "Match the person and gender.", "example": "Pomagałem."}, {"person": "Ja (F)", "form": "Pomagałam", "ending": "", "stem": "Pomagałam", "rule": "Match the person and gender.", "example": "Pomagałam."}, {"person": "Ty (M)", "form": "Pomagałeś", "ending": "", "stem": "Pomagałeś", "rule": "Match the person and gender.", "example": "Pomagałeś."}, {"person": "Ty (F)", "form": "Pomagałaś", "ending": "", "stem": "Pomagałaś", "rule": "Match the person and gender.", "example": "Pomagałaś."}, {"person": "On", "form": "Pomagał", "ending": "", "stem": "Pomagał", "rule": "Match the person and gender.", "example": "Pomagał."}, {"person": "Ona", "form": "Pomagała", "ending": "", "stem": "Pomagała", "rule": "Match the person and gender.", "example": "Pomagała."}, {"person": "Oni", "form": "Pomagali", "ending": "", "stem": "Pomagali", "rule": "Match the person and gender.", "example": "Pomagali."}, {"person": "One", "form": "Pomagały", "ending": "", "stem": "Pomagały", "rule": "Match the person and gender.", "example": "Pomagały."}], "future": [{"person": "Ja", "form": "Będę pomagać", "ending": "", "stem": "Będę pomagać", "rule": "Imperfective future: być + infinitive.", "example": "Będę pomagać."}, {"person": "Ty", "form": "Będziesz pomagać", "ending": "", "stem": "Będziesz pomagać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz pomagać."}, {"person": "On/Ona", "form": "Będzie pomagać", "ending": "", "stem": "Będzie pomagać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie pomagać."}, {"person": "My", "form": "Będziemy pomagać", "ending": "", "stem": "Będziemy pomagać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy pomagać."}, {"person": "Wy", "form": "Będziecie pomagać", "ending": "", "stem": "Będziecie pomagać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie pomagać."}, {"person": "Oni/One", "form": "Będą pomagać", "ending": "", "stem": "Będą pomagać", "rule": "Imperfective future: być + infinitive.", "example": "Będą pomagać."}, {"person": "Ja (pf)", "form": "Pomogę", "ending": "", "stem": "Pomogę", "rule": "Perfective future: completed action.", "example": "Pomogę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Wybierać", "perfective": "Wybrać", "translation": "to choose", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Wybieram", "ending": "", "stem": "Wybieram", "rule": "Learn the complete present form.", "example": "Wybieram."}, {"person": "Ty", "form": "Wybierasz", "ending": "", "stem": "Wybierasz", "rule": "Learn the complete present form.", "example": "Wybierasz."}, {"person": "On/Ona", "form": "Wybiera", "ending": "", "stem": "Wybiera", "rule": "Learn the complete present form.", "example": "Wybiera."}, {"person": "My", "form": "Wybieramy", "ending": "", "stem": "Wybieramy", "rule": "Learn the complete present form.", "example": "Wybieramy."}, {"person": "Wy", "form": "Wybieracie", "ending": "", "stem": "Wybieracie", "rule": "Learn the complete present form.", "example": "Wybieracie."}, {"person": "Oni/One", "form": "Wybierają", "ending": "", "stem": "Wybierają", "rule": "Learn the complete present form.", "example": "Wybierają."}], "past": [{"person": "Ja (M)", "form": "Wybierałem", "ending": "", "stem": "Wybierałem", "rule": "Match the person and gender.", "example": "Wybierałem."}, {"person": "Ja (F)", "form": "Wybierałam", "ending": "", "stem": "Wybierałam", "rule": "Match the person and gender.", "example": "Wybierałam."}, {"person": "Ty (M)", "form": "Wybierałeś", "ending": "", "stem": "Wybierałeś", "rule": "Match the person and gender.", "example": "Wybierałeś."}, {"person": "Ty (F)", "form": "Wybierałaś", "ending": "", "stem": "Wybierałaś", "rule": "Match the person and gender.", "example": "Wybierałaś."}, {"person": "On", "form": "Wybierał", "ending": "", "stem": "Wybierał", "rule": "Match the person and gender.", "example": "Wybierał."}, {"person": "Ona", "form": "Wybierała", "ending": "", "stem": "Wybierała", "rule": "Match the person and gender.", "example": "Wybierała."}, {"person": "Oni", "form": "Wybierali", "ending": "", "stem": "Wybierali", "rule": "Match the person and gender.", "example": "Wybierali."}, {"person": "One", "form": "Wybierały", "ending": "", "stem": "Wybierały", "rule": "Match the person and gender.", "example": "Wybierały."}], "future": [{"person": "Ja", "form": "Będę wybierać", "ending": "", "stem": "Będę wybierać", "rule": "Imperfective future: być + infinitive.", "example": "Będę wybierać."}, {"person": "Ty", "form": "Będziesz wybierać", "ending": "", "stem": "Będziesz wybierać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz wybierać."}, {"person": "On/Ona", "form": "Będzie wybierać", "ending": "", "stem": "Będzie wybierać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie wybierać."}, {"person": "My", "form": "Będziemy wybierać", "ending": "", "stem": "Będziemy wybierać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy wybierać."}, {"person": "Wy", "form": "Będziecie wybierać", "ending": "", "stem": "Będziecie wybierać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie wybierać."}, {"person": "Oni/One", "form": "Będą wybierać", "ending": "", "stem": "Będą wybierać", "rule": "Imperfective future: być + infinitive.", "example": "Będą wybierać."}, {"person": "Ja (pf)", "form": "Wybiorę", "ending": "", "stem": "Wybiorę", "rule": "Perfective future: completed action.", "example": "Wybiorę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Otwierać", "perfective": "Otworzyć", "translation": "to open", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Otwieram", "ending": "", "stem": "Otwieram", "rule": "Learn the complete present form.", "example": "Otwieram."}, {"person": "Ty", "form": "Otwierasz", "ending": "", "stem": "Otwierasz", "rule": "Learn the complete present form.", "example": "Otwierasz."}, {"person": "On/Ona", "form": "Otwiera", "ending": "", "stem": "Otwiera", "rule": "Learn the complete present form.", "example": "Otwiera."}, {"person": "My", "form": "Otwieramy", "ending": "", "stem": "Otwieramy", "rule": "Learn the complete present form.", "example": "Otwieramy."}, {"person": "Wy", "form": "Otwieracie", "ending": "", "stem": "Otwieracie", "rule": "Learn the complete present form.", "example": "Otwieracie."}, {"person": "Oni/One", "form": "Otwierają", "ending": "", "stem": "Otwierają", "rule": "Learn the complete present form.", "example": "Otwierają."}], "past": [{"person": "Ja (M)", "form": "Otwierałem", "ending": "", "stem": "Otwierałem", "rule": "Match the person and gender.", "example": "Otwierałem."}, {"person": "Ja (F)", "form": "Otwierałam", "ending": "", "stem": "Otwierałam", "rule": "Match the person and gender.", "example": "Otwierałam."}, {"person": "Ty (M)", "form": "Otwierałeś", "ending": "", "stem": "Otwierałeś", "rule": "Match the person and gender.", "example": "Otwierałeś."}, {"person": "Ty (F)", "form": "Otwierałaś", "ending": "", "stem": "Otwierałaś", "rule": "Match the person and gender.", "example": "Otwierałaś."}, {"person": "On", "form": "Otwierał", "ending": "", "stem": "Otwierał", "rule": "Match the person and gender.", "example": "Otwierał."}, {"person": "Ona", "form": "Otwierała", "ending": "", "stem": "Otwierała", "rule": "Match the person and gender.", "example": "Otwierała."}, {"person": "Oni", "form": "Otwierali", "ending": "", "stem": "Otwierali", "rule": "Match the person and gender.", "example": "Otwierali."}, {"person": "One", "form": "Otwierały", "ending": "", "stem": "Otwierały", "rule": "Match the person and gender.", "example": "Otwierały."}], "future": [{"person": "Ja", "form": "Będę otwierać", "ending": "", "stem": "Będę otwierać", "rule": "Imperfective future: być + infinitive.", "example": "Będę otwierać."}, {"person": "Ty", "form": "Będziesz otwierać", "ending": "", "stem": "Będziesz otwierać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz otwierać."}, {"person": "On/Ona", "form": "Będzie otwierać", "ending": "", "stem": "Będzie otwierać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie otwierać."}, {"person": "My", "form": "Będziemy otwierać", "ending": "", "stem": "Będziemy otwierać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy otwierać."}, {"person": "Wy", "form": "Będziecie otwierać", "ending": "", "stem": "Będziecie otwierać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie otwierać."}, {"person": "Oni/One", "form": "Będą otwierać", "ending": "", "stem": "Będą otwierać", "rule": "Imperfective future: być + infinitive.", "example": "Będą otwierać."}, {"person": "Ja (pf)", "form": "Otworzę", "ending": "", "stem": "Otworzę", "rule": "Perfective future: completed action.", "example": "Otworzę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Zamykać", "perfective": "Zamknąć", "translation": "to close", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Zamykam", "ending": "", "stem": "Zamykam", "rule": "Learn the complete present form.", "example": "Zamykam."}, {"person": "Ty", "form": "Zamykasz", "ending": "", "stem": "Zamykasz", "rule": "Learn the complete present form.", "example": "Zamykasz."}, {"person": "On/Ona", "form": "Zamyka", "ending": "", "stem": "Zamyka", "rule": "Learn the complete present form.", "example": "Zamyka."}, {"person": "My", "form": "Zamykamy", "ending": "", "stem": "Zamykamy", "rule": "Learn the complete present form.", "example": "Zamykamy."}, {"person": "Wy", "form": "Zamykacie", "ending": "", "stem": "Zamykacie", "rule": "Learn the complete present form.", "example": "Zamykacie."}, {"person": "Oni/One", "form": "Zamykają", "ending": "", "stem": "Zamykają", "rule": "Learn the complete present form.", "example": "Zamykają."}], "past": [{"person": "Ja (M)", "form": "Zamykałem", "ending": "", "stem": "Zamykałem", "rule": "Match the person and gender.", "example": "Zamykałem."}, {"person": "Ja (F)", "form": "Zamykałam", "ending": "", "stem": "Zamykałam", "rule": "Match the person and gender.", "example": "Zamykałam."}, {"person": "Ty (M)", "form": "Zamykałeś", "ending": "", "stem": "Zamykałeś", "rule": "Match the person and gender.", "example": "Zamykałeś."}, {"person": "Ty (F)", "form": "Zamykałaś", "ending": "", "stem": "Zamykałaś", "rule": "Match the person and gender.", "example": "Zamykałaś."}, {"person": "On", "form": "Zamykał", "ending": "", "stem": "Zamykał", "rule": "Match the person and gender.", "example": "Zamykał."}, {"person": "Ona", "form": "Zamykała", "ending": "", "stem": "Zamykała", "rule": "Match the person and gender.", "example": "Zamykała."}, {"person": "Oni", "form": "Zamykali", "ending": "", "stem": "Zamykali", "rule": "Match the person and gender.", "example": "Zamykali."}, {"person": "One", "form": "Zamykały", "ending": "", "stem": "Zamykały", "rule": "Match the person and gender.", "example": "Zamykały."}], "future": [{"person": "Ja", "form": "Będę zamykać", "ending": "", "stem": "Będę zamykać", "rule": "Imperfective future: być + infinitive.", "example": "Będę zamykać."}, {"person": "Ty", "form": "Będziesz zamykać", "ending": "", "stem": "Będziesz zamykać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz zamykać."}, {"person": "On/Ona", "form": "Będzie zamykać", "ending": "", "stem": "Będzie zamykać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie zamykać."}, {"person": "My", "form": "Będziemy zamykać", "ending": "", "stem": "Będziemy zamykać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy zamykać."}, {"person": "Wy", "form": "Będziecie zamykać", "ending": "", "stem": "Będziecie zamykać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie zamykać."}, {"person": "Oni/One", "form": "Będą zamykać", "ending": "", "stem": "Będą zamykać", "rule": "Imperfective future: być + infinitive.", "example": "Będą zamykać."}, {"person": "Ja (pf)", "form": "Zamknę", "ending": "", "stem": "Zamknę", "rule": "Perfective future: completed action.", "example": "Zamknę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Zaczynać", "perfective": "Zacząć", "translation": "to begin", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Zaczynam", "ending": "", "stem": "Zaczynam", "rule": "Learn the complete present form.", "example": "Zaczynam."}, {"person": "Ty", "form": "Zaczynasz", "ending": "", "stem": "Zaczynasz", "rule": "Learn the complete present form.", "example": "Zaczynasz."}, {"person": "On/Ona", "form": "Zaczyna", "ending": "", "stem": "Zaczyna", "rule": "Learn the complete present form.", "example": "Zaczyna."}, {"person": "My", "form": "Zaczynamy", "ending": "", "stem": "Zaczynamy", "rule": "Learn the complete present form.", "example": "Zaczynamy."}, {"person": "Wy", "form": "Zaczynacie", "ending": "", "stem": "Zaczynacie", "rule": "Learn the complete present form.", "example": "Zaczynacie."}, {"person": "Oni/One", "form": "Zaczynają", "ending": "", "stem": "Zaczynają", "rule": "Learn the complete present form.", "example": "Zaczynają."}], "past": [{"person": "Ja (M)", "form": "Zaczynałem", "ending": "", "stem": "Zaczynałem", "rule": "Match the person and gender.", "example": "Zaczynałem."}, {"person": "Ja (F)", "form": "Zaczynałam", "ending": "", "stem": "Zaczynałam", "rule": "Match the person and gender.", "example": "Zaczynałam."}, {"person": "Ty (M)", "form": "Zaczynałeś", "ending": "", "stem": "Zaczynałeś", "rule": "Match the person and gender.", "example": "Zaczynałeś."}, {"person": "Ty (F)", "form": "Zaczynałaś", "ending": "", "stem": "Zaczynałaś", "rule": "Match the person and gender.", "example": "Zaczynałaś."}, {"person": "On", "form": "Zaczynał", "ending": "", "stem": "Zaczynał", "rule": "Match the person and gender.", "example": "Zaczynał."}, {"person": "Ona", "form": "Zaczynała", "ending": "", "stem": "Zaczynała", "rule": "Match the person and gender.", "example": "Zaczynała."}, {"person": "Oni", "form": "Zaczynali", "ending": "", "stem": "Zaczynali", "rule": "Match the person and gender.", "example": "Zaczynali."}, {"person": "One", "form": "Zaczynały", "ending": "", "stem": "Zaczynały", "rule": "Match the person and gender.", "example": "Zaczynały."}], "future": [{"person": "Ja", "form": "Będę zaczynać", "ending": "", "stem": "Będę zaczynać", "rule": "Imperfective future: być + infinitive.", "example": "Będę zaczynać."}, {"person": "Ty", "form": "Będziesz zaczynać", "ending": "", "stem": "Będziesz zaczynać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz zaczynać."}, {"person": "On/Ona", "form": "Będzie zaczynać", "ending": "", "stem": "Będzie zaczynać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie zaczynać."}, {"person": "My", "form": "Będziemy zaczynać", "ending": "", "stem": "Będziemy zaczynać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy zaczynać."}, {"person": "Wy", "form": "Będziecie zaczynać", "ending": "", "stem": "Będziecie zaczynać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie zaczynać."}, {"person": "Oni/One", "form": "Będą zaczynać", "ending": "", "stem": "Będą zaczynać", "rule": "Imperfective future: być + infinitive.", "example": "Będą zaczynać."}, {"person": "Ja (pf)", "form": "Zacznę", "ending": "", "stem": "Zacznę", "rule": "Perfective future: completed action.", "example": "Zacznę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Szukać", "perfective": "Poszukać", "translation": "to look for", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Szukam", "ending": "", "stem": "Szukam", "rule": "Learn the complete present form.", "example": "Szukam."}, {"person": "Ty", "form": "Szukasz", "ending": "", "stem": "Szukasz", "rule": "Learn the complete present form.", "example": "Szukasz."}, {"person": "On/Ona", "form": "Szuka", "ending": "", "stem": "Szuka", "rule": "Learn the complete present form.", "example": "Szuka."}, {"person": "My", "form": "Szukamy", "ending": "", "stem": "Szukamy", "rule": "Learn the complete present form.", "example": "Szukamy."}, {"person": "Wy", "form": "Szukacie", "ending": "", "stem": "Szukacie", "rule": "Learn the complete present form.", "example": "Szukacie."}, {"person": "Oni/One", "form": "Szukają", "ending": "", "stem": "Szukają", "rule": "Learn the complete present form.", "example": "Szukają."}], "past": [{"person": "Ja (M)", "form": "Szukałem", "ending": "", "stem": "Szukałem", "rule": "Match the person and gender.", "example": "Szukałem."}, {"person": "Ja (F)", "form": "Szukałam", "ending": "", "stem": "Szukałam", "rule": "Match the person and gender.", "example": "Szukałam."}, {"person": "Ty (M)", "form": "Szukałeś", "ending": "", "stem": "Szukałeś", "rule": "Match the person and gender.", "example": "Szukałeś."}, {"person": "Ty (F)", "form": "Szukałaś", "ending": "", "stem": "Szukałaś", "rule": "Match the person and gender.", "example": "Szukałaś."}, {"person": "On", "form": "Szukał", "ending": "", "stem": "Szukał", "rule": "Match the person and gender.", "example": "Szukał."}, {"person": "Ona", "form": "Szukała", "ending": "", "stem": "Szukała", "rule": "Match the person and gender.", "example": "Szukała."}, {"person": "Oni", "form": "Szukali", "ending": "", "stem": "Szukali", "rule": "Match the person and gender.", "example": "Szukali."}, {"person": "One", "form": "Szukały", "ending": "", "stem": "Szukały", "rule": "Match the person and gender.", "example": "Szukały."}], "future": [{"person": "Ja", "form": "Będę szukać", "ending": "", "stem": "Będę szukać", "rule": "Imperfective future: być + infinitive.", "example": "Będę szukać."}, {"person": "Ty", "form": "Będziesz szukać", "ending": "", "stem": "Będziesz szukać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz szukać."}, {"person": "On/Ona", "form": "Będzie szukać", "ending": "", "stem": "Będzie szukać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie szukać."}, {"person": "My", "form": "Będziemy szukać", "ending": "", "stem": "Będziemy szukać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy szukać."}, {"person": "Wy", "form": "Będziecie szukać", "ending": "", "stem": "Będziecie szukać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie szukać."}, {"person": "Oni/One", "form": "Będą szukać", "ending": "", "stem": "Będą szukać", "rule": "Imperfective future: być + infinitive.", "example": "Będą szukać."}, {"person": "Ja (pf)", "form": "Poszukam", "ending": "", "stem": "Poszukam", "rule": "Perfective future: completed action.", "example": "Poszukam."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Wyjaśniać", "perfective": "Wyjaśnić", "translation": "to explain", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Wyjaśniam", "ending": "", "stem": "Wyjaśniam", "rule": "Learn the complete present form.", "example": "Wyjaśniam."}, {"person": "Ty", "form": "Wyjaśniasz", "ending": "", "stem": "Wyjaśniasz", "rule": "Learn the complete present form.", "example": "Wyjaśniasz."}, {"person": "On/Ona", "form": "Wyjaśnia", "ending": "", "stem": "Wyjaśnia", "rule": "Learn the complete present form.", "example": "Wyjaśnia."}, {"person": "My", "form": "Wyjaśniamy", "ending": "", "stem": "Wyjaśniamy", "rule": "Learn the complete present form.", "example": "Wyjaśniamy."}, {"person": "Wy", "form": "Wyjaśniacie", "ending": "", "stem": "Wyjaśniacie", "rule": "Learn the complete present form.", "example": "Wyjaśniacie."}, {"person": "Oni/One", "form": "Wyjaśniają", "ending": "", "stem": "Wyjaśniają", "rule": "Learn the complete present form.", "example": "Wyjaśniają."}], "past": [{"person": "Ja (M)", "form": "Wyjaśniałem", "ending": "", "stem": "Wyjaśniałem", "rule": "Match the person and gender.", "example": "Wyjaśniałem."}, {"person": "Ja (F)", "form": "Wyjaśniałam", "ending": "", "stem": "Wyjaśniałam", "rule": "Match the person and gender.", "example": "Wyjaśniałam."}, {"person": "Ty (M)", "form": "Wyjaśniałeś", "ending": "", "stem": "Wyjaśniałeś", "rule": "Match the person and gender.", "example": "Wyjaśniałeś."}, {"person": "Ty (F)", "form": "Wyjaśniałaś", "ending": "", "stem": "Wyjaśniałaś", "rule": "Match the person and gender.", "example": "Wyjaśniałaś."}, {"person": "On", "form": "Wyjaśniał", "ending": "", "stem": "Wyjaśniał", "rule": "Match the person and gender.", "example": "Wyjaśniał."}, {"person": "Ona", "form": "Wyjaśniała", "ending": "", "stem": "Wyjaśniała", "rule": "Match the person and gender.", "example": "Wyjaśniała."}, {"person": "Oni", "form": "Wyjaśniali", "ending": "", "stem": "Wyjaśniali", "rule": "Match the person and gender.", "example": "Wyjaśniali."}, {"person": "One", "form": "Wyjaśniały", "ending": "", "stem": "Wyjaśniały", "rule": "Match the person and gender.", "example": "Wyjaśniały."}], "future": [{"person": "Ja", "form": "Będę wyjaśniać", "ending": "", "stem": "Będę wyjaśniać", "rule": "Imperfective future: być + infinitive.", "example": "Będę wyjaśniać."}, {"person": "Ty", "form": "Będziesz wyjaśniać", "ending": "", "stem": "Będziesz wyjaśniać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz wyjaśniać."}, {"person": "On/Ona", "form": "Będzie wyjaśniać", "ending": "", "stem": "Będzie wyjaśniać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie wyjaśniać."}, {"person": "My", "form": "Będziemy wyjaśniać", "ending": "", "stem": "Będziemy wyjaśniać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy wyjaśniać."}, {"person": "Wy", "form": "Będziecie wyjaśniać", "ending": "", "stem": "Będziecie wyjaśniać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie wyjaśniać."}, {"person": "Oni/One", "form": "Będą wyjaśniać", "ending": "", "stem": "Będą wyjaśniać", "rule": "Imperfective future: być + infinitive.", "example": "Będą wyjaśniać."}, {"person": "Ja (pf)", "form": "Wyjaśnię", "ending": "", "stem": "Wyjaśnię", "rule": "Perfective future: completed action.", "example": "Wyjaśnię."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Sprawdzać", "perfective": "Sprawdzić", "translation": "to check", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Sprawdzam", "ending": "", "stem": "Sprawdzam", "rule": "Learn the complete present form.", "example": "Sprawdzam."}, {"person": "Ty", "form": "Sprawdzasz", "ending": "", "stem": "Sprawdzasz", "rule": "Learn the complete present form.", "example": "Sprawdzasz."}, {"person": "On/Ona", "form": "Sprawdza", "ending": "", "stem": "Sprawdza", "rule": "Learn the complete present form.", "example": "Sprawdza."}, {"person": "My", "form": "Sprawdzamy", "ending": "", "stem": "Sprawdzamy", "rule": "Learn the complete present form.", "example": "Sprawdzamy."}, {"person": "Wy", "form": "Sprawdzacie", "ending": "", "stem": "Sprawdzacie", "rule": "Learn the complete present form.", "example": "Sprawdzacie."}, {"person": "Oni/One", "form": "Sprawdzają", "ending": "", "stem": "Sprawdzają", "rule": "Learn the complete present form.", "example": "Sprawdzają."}], "past": [{"person": "Ja (M)", "form": "Sprawdzałem", "ending": "", "stem": "Sprawdzałem", "rule": "Match the person and gender.", "example": "Sprawdzałem."}, {"person": "Ja (F)", "form": "Sprawdzałam", "ending": "", "stem": "Sprawdzałam", "rule": "Match the person and gender.", "example": "Sprawdzałam."}, {"person": "Ty (M)", "form": "Sprawdzałeś", "ending": "", "stem": "Sprawdzałeś", "rule": "Match the person and gender.", "example": "Sprawdzałeś."}, {"person": "Ty (F)", "form": "Sprawdzałaś", "ending": "", "stem": "Sprawdzałaś", "rule": "Match the person and gender.", "example": "Sprawdzałaś."}, {"person": "On", "form": "Sprawdzał", "ending": "", "stem": "Sprawdzał", "rule": "Match the person and gender.", "example": "Sprawdzał."}, {"person": "Ona", "form": "Sprawdzała", "ending": "", "stem": "Sprawdzała", "rule": "Match the person and gender.", "example": "Sprawdzała."}, {"person": "Oni", "form": "Sprawdzali", "ending": "", "stem": "Sprawdzali", "rule": "Match the person and gender.", "example": "Sprawdzali."}, {"person": "One", "form": "Sprawdzały", "ending": "", "stem": "Sprawdzały", "rule": "Match the person and gender.", "example": "Sprawdzały."}], "future": [{"person": "Ja", "form": "Będę sprawdzać", "ending": "", "stem": "Będę sprawdzać", "rule": "Imperfective future: być + infinitive.", "example": "Będę sprawdzać."}, {"person": "Ty", "form": "Będziesz sprawdzać", "ending": "", "stem": "Będziesz sprawdzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz sprawdzać."}, {"person": "On/Ona", "form": "Będzie sprawdzać", "ending": "", "stem": "Będzie sprawdzać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie sprawdzać."}, {"person": "My", "form": "Będziemy sprawdzać", "ending": "", "stem": "Będziemy sprawdzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy sprawdzać."}, {"person": "Wy", "form": "Będziecie sprawdzać", "ending": "", "stem": "Będziecie sprawdzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie sprawdzać."}, {"person": "Oni/One", "form": "Będą sprawdzać", "ending": "", "stem": "Będą sprawdzać", "rule": "Imperfective future: być + infinitive.", "example": "Będą sprawdzać."}, {"person": "Ja (pf)", "form": "Sprawdzę", "ending": "", "stem": "Sprawdzę", "rule": "Perfective future: completed action.", "example": "Sprawdzę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Powtarzać", "perfective": "Powtórzyć", "translation": "to repeat", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Powtarzam", "ending": "", "stem": "Powtarzam", "rule": "Learn the complete present form.", "example": "Powtarzam."}, {"person": "Ty", "form": "Powtarzasz", "ending": "", "stem": "Powtarzasz", "rule": "Learn the complete present form.", "example": "Powtarzasz."}, {"person": "On/Ona", "form": "Powtarza", "ending": "", "stem": "Powtarza", "rule": "Learn the complete present form.", "example": "Powtarza."}, {"person": "My", "form": "Powtarzamy", "ending": "", "stem": "Powtarzamy", "rule": "Learn the complete present form.", "example": "Powtarzamy."}, {"person": "Wy", "form": "Powtarzacie", "ending": "", "stem": "Powtarzacie", "rule": "Learn the complete present form.", "example": "Powtarzacie."}, {"person": "Oni/One", "form": "Powtarzają", "ending": "", "stem": "Powtarzają", "rule": "Learn the complete present form.", "example": "Powtarzają."}], "past": [{"person": "Ja (M)", "form": "Powtarzałem", "ending": "", "stem": "Powtarzałem", "rule": "Match the person and gender.", "example": "Powtarzałem."}, {"person": "Ja (F)", "form": "Powtarzałam", "ending": "", "stem": "Powtarzałam", "rule": "Match the person and gender.", "example": "Powtarzałam."}, {"person": "Ty (M)", "form": "Powtarzałeś", "ending": "", "stem": "Powtarzałeś", "rule": "Match the person and gender.", "example": "Powtarzałeś."}, {"person": "Ty (F)", "form": "Powtarzałaś", "ending": "", "stem": "Powtarzałaś", "rule": "Match the person and gender.", "example": "Powtarzałaś."}, {"person": "On", "form": "Powtarzał", "ending": "", "stem": "Powtarzał", "rule": "Match the person and gender.", "example": "Powtarzał."}, {"person": "Ona", "form": "Powtarzała", "ending": "", "stem": "Powtarzała", "rule": "Match the person and gender.", "example": "Powtarzała."}, {"person": "Oni", "form": "Powtarzali", "ending": "", "stem": "Powtarzali", "rule": "Match the person and gender.", "example": "Powtarzali."}, {"person": "One", "form": "Powtarzały", "ending": "", "stem": "Powtarzały", "rule": "Match the person and gender.", "example": "Powtarzały."}], "future": [{"person": "Ja", "form": "Będę powtarzać", "ending": "", "stem": "Będę powtarzać", "rule": "Imperfective future: być + infinitive.", "example": "Będę powtarzać."}, {"person": "Ty", "form": "Będziesz powtarzać", "ending": "", "stem": "Będziesz powtarzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz powtarzać."}, {"person": "On/Ona", "form": "Będzie powtarzać", "ending": "", "stem": "Będzie powtarzać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie powtarzać."}, {"person": "My", "form": "Będziemy powtarzać", "ending": "", "stem": "Będziemy powtarzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy powtarzać."}, {"person": "Wy", "form": "Będziecie powtarzać", "ending": "", "stem": "Będziecie powtarzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie powtarzać."}, {"person": "Oni/One", "form": "Będą powtarzać", "ending": "", "stem": "Będą powtarzać", "rule": "Imperfective future: być + infinitive.", "example": "Będą powtarzać."}, {"person": "Ja (pf)", "form": "Powtórzę", "ending": "", "stem": "Powtórzę", "rule": "Perfective future: completed action.", "example": "Powtórzę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Opowiadać", "perfective": "Opowiedzieć", "translation": "to tell a story", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Opowiadam", "ending": "", "stem": "Opowiadam", "rule": "Learn the complete present form.", "example": "Opowiadam."}, {"person": "Ty", "form": "Opowiadasz", "ending": "", "stem": "Opowiadasz", "rule": "Learn the complete present form.", "example": "Opowiadasz."}, {"person": "On/Ona", "form": "Opowiada", "ending": "", "stem": "Opowiada", "rule": "Learn the complete present form.", "example": "Opowiada."}, {"person": "My", "form": "Opowiadamy", "ending": "", "stem": "Opowiadamy", "rule": "Learn the complete present form.", "example": "Opowiadamy."}, {"person": "Wy", "form": "Opowiadacie", "ending": "", "stem": "Opowiadacie", "rule": "Learn the complete present form.", "example": "Opowiadacie."}, {"person": "Oni/One", "form": "Opowiadają", "ending": "", "stem": "Opowiadają", "rule": "Learn the complete present form.", "example": "Opowiadają."}], "past": [{"person": "Ja (M)", "form": "Opowiadałem", "ending": "", "stem": "Opowiadałem", "rule": "Match the person and gender.", "example": "Opowiadałem."}, {"person": "Ja (F)", "form": "Opowiadałam", "ending": "", "stem": "Opowiadałam", "rule": "Match the person and gender.", "example": "Opowiadałam."}, {"person": "Ty (M)", "form": "Opowiadałeś", "ending": "", "stem": "Opowiadałeś", "rule": "Match the person and gender.", "example": "Opowiadałeś."}, {"person": "Ty (F)", "form": "Opowiadałaś", "ending": "", "stem": "Opowiadałaś", "rule": "Match the person and gender.", "example": "Opowiadałaś."}, {"person": "On", "form": "Opowiadał", "ending": "", "stem": "Opowiadał", "rule": "Match the person and gender.", "example": "Opowiadał."}, {"person": "Ona", "form": "Opowiadała", "ending": "", "stem": "Opowiadała", "rule": "Match the person and gender.", "example": "Opowiadała."}, {"person": "Oni", "form": "Opowiadali", "ending": "", "stem": "Opowiadali", "rule": "Match the person and gender.", "example": "Opowiadali."}, {"person": "One", "form": "Opowiadały", "ending": "", "stem": "Opowiadały", "rule": "Match the person and gender.", "example": "Opowiadały."}], "future": [{"person": "Ja", "form": "Będę opowiadać", "ending": "", "stem": "Będę opowiadać", "rule": "Imperfective future: być + infinitive.", "example": "Będę opowiadać."}, {"person": "Ty", "form": "Będziesz opowiadać", "ending": "", "stem": "Będziesz opowiadać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz opowiadać."}, {"person": "On/Ona", "form": "Będzie opowiadać", "ending": "", "stem": "Będzie opowiadać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie opowiadać."}, {"person": "My", "form": "Będziemy opowiadać", "ending": "", "stem": "Będziemy opowiadać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy opowiadać."}, {"person": "Wy", "form": "Będziecie opowiadać", "ending": "", "stem": "Będziecie opowiadać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie opowiadać."}, {"person": "Oni/One", "form": "Będą opowiadać", "ending": "", "stem": "Będą opowiadać", "rule": "Imperfective future: być + infinitive.", "example": "Będą opowiadać."}, {"person": "Ja (pf)", "form": "Opowiem", "ending": "", "stem": "Opowiem", "rule": "Perfective future: completed action.", "example": "Opowiem."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Odpowiadać", "perfective": "Odpowiedzieć", "translation": "to answer", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Odpowiadam", "ending": "", "stem": "Odpowiadam", "rule": "Learn the complete present form.", "example": "Odpowiadam."}, {"person": "Ty", "form": "Odpowiadasz", "ending": "", "stem": "Odpowiadasz", "rule": "Learn the complete present form.", "example": "Odpowiadasz."}, {"person": "On/Ona", "form": "Odpowiada", "ending": "", "stem": "Odpowiada", "rule": "Learn the complete present form.", "example": "Odpowiada."}, {"person": "My", "form": "Odpowiadamy", "ending": "", "stem": "Odpowiadamy", "rule": "Learn the complete present form.", "example": "Odpowiadamy."}, {"person": "Wy", "form": "Odpowiadacie", "ending": "", "stem": "Odpowiadacie", "rule": "Learn the complete present form.", "example": "Odpowiadacie."}, {"person": "Oni/One", "form": "Odpowiadają", "ending": "", "stem": "Odpowiadają", "rule": "Learn the complete present form.", "example": "Odpowiadają."}], "past": [{"person": "Ja (M)", "form": "Odpowiadałem", "ending": "", "stem": "Odpowiadałem", "rule": "Match the person and gender.", "example": "Odpowiadałem."}, {"person": "Ja (F)", "form": "Odpowiadałam", "ending": "", "stem": "Odpowiadałam", "rule": "Match the person and gender.", "example": "Odpowiadałam."}, {"person": "Ty (M)", "form": "Odpowiadałeś", "ending": "", "stem": "Odpowiadałeś", "rule": "Match the person and gender.", "example": "Odpowiadałeś."}, {"person": "Ty (F)", "form": "Odpowiadałaś", "ending": "", "stem": "Odpowiadałaś", "rule": "Match the person and gender.", "example": "Odpowiadałaś."}, {"person": "On", "form": "Odpowiadał", "ending": "", "stem": "Odpowiadał", "rule": "Match the person and gender.", "example": "Odpowiadał."}, {"person": "Ona", "form": "Odpowiadała", "ending": "", "stem": "Odpowiadała", "rule": "Match the person and gender.", "example": "Odpowiadała."}, {"person": "Oni", "form": "Odpowiadali", "ending": "", "stem": "Odpowiadali", "rule": "Match the person and gender.", "example": "Odpowiadali."}, {"person": "One", "form": "Odpowiadały", "ending": "", "stem": "Odpowiadały", "rule": "Match the person and gender.", "example": "Odpowiadały."}], "future": [{"person": "Ja", "form": "Będę odpowiadać", "ending": "", "stem": "Będę odpowiadać", "rule": "Imperfective future: być + infinitive.", "example": "Będę odpowiadać."}, {"person": "Ty", "form": "Będziesz odpowiadać", "ending": "", "stem": "Będziesz odpowiadać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz odpowiadać."}, {"person": "On/Ona", "form": "Będzie odpowiadać", "ending": "", "stem": "Będzie odpowiadać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie odpowiadać."}, {"person": "My", "form": "Będziemy odpowiadać", "ending": "", "stem": "Będziemy odpowiadać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy odpowiadać."}, {"person": "Wy", "form": "Będziecie odpowiadać", "ending": "", "stem": "Będziecie odpowiadać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie odpowiadać."}, {"person": "Oni/One", "form": "Będą odpowiadać", "ending": "", "stem": "Będą odpowiadać", "rule": "Imperfective future: być + infinitive.", "example": "Będą odpowiadać."}, {"person": "Ja (pf)", "form": "Odpowiem", "ending": "", "stem": "Odpowiem", "rule": "Perfective future: completed action.", "example": "Odpowiem."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Zgłaszać", "perfective": "Zgłosić", "translation": "to report", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Zgłaszam", "ending": "", "stem": "Zgłaszam", "rule": "Learn the complete present form.", "example": "Zgłaszam."}, {"person": "Ty", "form": "Zgłaszasz", "ending": "", "stem": "Zgłaszasz", "rule": "Learn the complete present form.", "example": "Zgłaszasz."}, {"person": "On/Ona", "form": "Zgłasza", "ending": "", "stem": "Zgłasza", "rule": "Learn the complete present form.", "example": "Zgłasza."}, {"person": "My", "form": "Zgłaszamy", "ending": "", "stem": "Zgłaszamy", "rule": "Learn the complete present form.", "example": "Zgłaszamy."}, {"person": "Wy", "form": "Zgłaszacie", "ending": "", "stem": "Zgłaszacie", "rule": "Learn the complete present form.", "example": "Zgłaszacie."}, {"person": "Oni/One", "form": "Zgłaszają", "ending": "", "stem": "Zgłaszają", "rule": "Learn the complete present form.", "example": "Zgłaszają."}], "past": [{"person": "Ja (M)", "form": "Zgłaszałem", "ending": "", "stem": "Zgłaszałem", "rule": "Match the person and gender.", "example": "Zgłaszałem."}, {"person": "Ja (F)", "form": "Zgłaszałam", "ending": "", "stem": "Zgłaszałam", "rule": "Match the person and gender.", "example": "Zgłaszałam."}, {"person": "Ty (M)", "form": "Zgłaszałeś", "ending": "", "stem": "Zgłaszałeś", "rule": "Match the person and gender.", "example": "Zgłaszałeś."}, {"person": "Ty (F)", "form": "Zgłaszałaś", "ending": "", "stem": "Zgłaszałaś", "rule": "Match the person and gender.", "example": "Zgłaszałaś."}, {"person": "On", "form": "Zgłaszał", "ending": "", "stem": "Zgłaszał", "rule": "Match the person and gender.", "example": "Zgłaszał."}, {"person": "Ona", "form": "Zgłaszała", "ending": "", "stem": "Zgłaszała", "rule": "Match the person and gender.", "example": "Zgłaszała."}, {"person": "Oni", "form": "Zgłaszali", "ending": "", "stem": "Zgłaszali", "rule": "Match the person and gender.", "example": "Zgłaszali."}, {"person": "One", "form": "Zgłaszały", "ending": "", "stem": "Zgłaszały", "rule": "Match the person and gender.", "example": "Zgłaszały."}], "future": [{"person": "Ja", "form": "Będę zgłaszać", "ending": "", "stem": "Będę zgłaszać", "rule": "Imperfective future: być + infinitive.", "example": "Będę zgłaszać."}, {"person": "Ty", "form": "Będziesz zgłaszać", "ending": "", "stem": "Będziesz zgłaszać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz zgłaszać."}, {"person": "On/Ona", "form": "Będzie zgłaszać", "ending": "", "stem": "Będzie zgłaszać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie zgłaszać."}, {"person": "My", "form": "Będziemy zgłaszać", "ending": "", "stem": "Będziemy zgłaszać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy zgłaszać."}, {"person": "Wy", "form": "Będziecie zgłaszać", "ending": "", "stem": "Będziecie zgłaszać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie zgłaszać."}, {"person": "Oni/One", "form": "Będą zgłaszać", "ending": "", "stem": "Będą zgłaszać", "rule": "Imperfective future: być + infinitive.", "example": "Będą zgłaszać."}, {"person": "Ja (pf)", "form": "Zgłoszę", "ending": "", "stem": "Zgłoszę", "rule": "Perfective future: completed action.", "example": "Zgłoszę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Wypełniać", "perfective": "Wypełnić", "translation": "to fill in", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Wypełniam", "ending": "", "stem": "Wypełniam", "rule": "Learn the complete present form.", "example": "Wypełniam."}, {"person": "Ty", "form": "Wypełniasz", "ending": "", "stem": "Wypełniasz", "rule": "Learn the complete present form.", "example": "Wypełniasz."}, {"person": "On/Ona", "form": "Wypełnia", "ending": "", "stem": "Wypełnia", "rule": "Learn the complete present form.", "example": "Wypełnia."}, {"person": "My", "form": "Wypełniamy", "ending": "", "stem": "Wypełniamy", "rule": "Learn the complete present form.", "example": "Wypełniamy."}, {"person": "Wy", "form": "Wypełniacie", "ending": "", "stem": "Wypełniacie", "rule": "Learn the complete present form.", "example": "Wypełniacie."}, {"person": "Oni/One", "form": "Wypełniają", "ending": "", "stem": "Wypełniają", "rule": "Learn the complete present form.", "example": "Wypełniają."}], "past": [{"person": "Ja (M)", "form": "Wypełniałem", "ending": "", "stem": "Wypełniałem", "rule": "Match the person and gender.", "example": "Wypełniałem."}, {"person": "Ja (F)", "form": "Wypełniałam", "ending": "", "stem": "Wypełniałam", "rule": "Match the person and gender.", "example": "Wypełniałam."}, {"person": "Ty (M)", "form": "Wypełniałeś", "ending": "", "stem": "Wypełniałeś", "rule": "Match the person and gender.", "example": "Wypełniałeś."}, {"person": "Ty (F)", "form": "Wypełniałaś", "ending": "", "stem": "Wypełniałaś", "rule": "Match the person and gender.", "example": "Wypełniałaś."}, {"person": "On", "form": "Wypełniał", "ending": "", "stem": "Wypełniał", "rule": "Match the person and gender.", "example": "Wypełniał."}, {"person": "Ona", "form": "Wypełniała", "ending": "", "stem": "Wypełniała", "rule": "Match the person and gender.", "example": "Wypełniała."}, {"person": "Oni", "form": "Wypełniali", "ending": "", "stem": "Wypełniali", "rule": "Match the person and gender.", "example": "Wypełniali."}, {"person": "One", "form": "Wypełniały", "ending": "", "stem": "Wypełniały", "rule": "Match the person and gender.", "example": "Wypełniały."}], "future": [{"person": "Ja", "form": "Będę wypełniać", "ending": "", "stem": "Będę wypełniać", "rule": "Imperfective future: być + infinitive.", "example": "Będę wypełniać."}, {"person": "Ty", "form": "Będziesz wypełniać", "ending": "", "stem": "Będziesz wypełniać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz wypełniać."}, {"person": "On/Ona", "form": "Będzie wypełniać", "ending": "", "stem": "Będzie wypełniać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie wypełniać."}, {"person": "My", "form": "Będziemy wypełniać", "ending": "", "stem": "Będziemy wypełniać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy wypełniać."}, {"person": "Wy", "form": "Będziecie wypełniać", "ending": "", "stem": "Będziecie wypełniać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie wypełniać."}, {"person": "Oni/One", "form": "Będą wypełniać", "ending": "", "stem": "Będą wypełniać", "rule": "Imperfective future: być + infinitive.", "example": "Będą wypełniać."}, {"person": "Ja (pf)", "form": "Wypełnię", "ending": "", "stem": "Wypełnię", "rule": "Perfective future: completed action.", "example": "Wypełnię."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Załatwiać", "perfective": "Załatwić", "translation": "to deal with", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Załatwiam", "ending": "", "stem": "Załatwiam", "rule": "Learn the complete present form.", "example": "Załatwiam."}, {"person": "Ty", "form": "Załatwiasz", "ending": "", "stem": "Załatwiasz", "rule": "Learn the complete present form.", "example": "Załatwiasz."}, {"person": "On/Ona", "form": "Załatwia", "ending": "", "stem": "Załatwia", "rule": "Learn the complete present form.", "example": "Załatwia."}, {"person": "My", "form": "Załatwiamy", "ending": "", "stem": "Załatwiamy", "rule": "Learn the complete present form.", "example": "Załatwiamy."}, {"person": "Wy", "form": "Załatwiacie", "ending": "", "stem": "Załatwiacie", "rule": "Learn the complete present form.", "example": "Załatwiacie."}, {"person": "Oni/One", "form": "Załatwiają", "ending": "", "stem": "Załatwiają", "rule": "Learn the complete present form.", "example": "Załatwiają."}], "past": [{"person": "Ja (M)", "form": "Załatwiałem", "ending": "", "stem": "Załatwiałem", "rule": "Match the person and gender.", "example": "Załatwiałem."}, {"person": "Ja (F)", "form": "Załatwiałam", "ending": "", "stem": "Załatwiałam", "rule": "Match the person and gender.", "example": "Załatwiałam."}, {"person": "Ty (M)", "form": "Załatwiałeś", "ending": "", "stem": "Załatwiałeś", "rule": "Match the person and gender.", "example": "Załatwiałeś."}, {"person": "Ty (F)", "form": "Załatwiałaś", "ending": "", "stem": "Załatwiałaś", "rule": "Match the person and gender.", "example": "Załatwiałaś."}, {"person": "On", "form": "Załatwiał", "ending": "", "stem": "Załatwiał", "rule": "Match the person and gender.", "example": "Załatwiał."}, {"person": "Ona", "form": "Załatwiała", "ending": "", "stem": "Załatwiała", "rule": "Match the person and gender.", "example": "Załatwiała."}, {"person": "Oni", "form": "Załatwiali", "ending": "", "stem": "Załatwiali", "rule": "Match the person and gender.", "example": "Załatwiali."}, {"person": "One", "form": "Załatwiały", "ending": "", "stem": "Załatwiały", "rule": "Match the person and gender.", "example": "Załatwiały."}], "future": [{"person": "Ja", "form": "Będę załatwiać", "ending": "", "stem": "Będę załatwiać", "rule": "Imperfective future: być + infinitive.", "example": "Będę załatwiać."}, {"person": "Ty", "form": "Będziesz załatwiać", "ending": "", "stem": "Będziesz załatwiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz załatwiać."}, {"person": "On/Ona", "form": "Będzie załatwiać", "ending": "", "stem": "Będzie załatwiać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie załatwiać."}, {"person": "My", "form": "Będziemy załatwiać", "ending": "", "stem": "Będziemy załatwiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy załatwiać."}, {"person": "Wy", "form": "Będziecie załatwiać", "ending": "", "stem": "Będziecie załatwiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie załatwiać."}, {"person": "Oni/One", "form": "Będą załatwiać", "ending": "", "stem": "Będą załatwiać", "rule": "Imperfective future: być + infinitive.", "example": "Będą załatwiać."}, {"person": "Ja (pf)", "form": "Załatwię", "ending": "", "stem": "Załatwię", "rule": "Perfective future: completed action.", "example": "Załatwię."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Odbierać", "perfective": "Odebrać", "translation": "to collect", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Odbieram", "ending": "", "stem": "Odbieram", "rule": "Learn the complete present form.", "example": "Odbieram."}, {"person": "Ty", "form": "Odbierasz", "ending": "", "stem": "Odbierasz", "rule": "Learn the complete present form.", "example": "Odbierasz."}, {"person": "On/Ona", "form": "Odbiera", "ending": "", "stem": "Odbiera", "rule": "Learn the complete present form.", "example": "Odbiera."}, {"person": "My", "form": "Odbieramy", "ending": "", "stem": "Odbieramy", "rule": "Learn the complete present form.", "example": "Odbieramy."}, {"person": "Wy", "form": "Odbieracie", "ending": "", "stem": "Odbieracie", "rule": "Learn the complete present form.", "example": "Odbieracie."}, {"person": "Oni/One", "form": "Odbierają", "ending": "", "stem": "Odbierają", "rule": "Learn the complete present form.", "example": "Odbierają."}], "past": [{"person": "Ja (M)", "form": "Odbierałem", "ending": "", "stem": "Odbierałem", "rule": "Match the person and gender.", "example": "Odbierałem."}, {"person": "Ja (F)", "form": "Odbierałam", "ending": "", "stem": "Odbierałam", "rule": "Match the person and gender.", "example": "Odbierałam."}, {"person": "Ty (M)", "form": "Odbierałeś", "ending": "", "stem": "Odbierałeś", "rule": "Match the person and gender.", "example": "Odbierałeś."}, {"person": "Ty (F)", "form": "Odbierałaś", "ending": "", "stem": "Odbierałaś", "rule": "Match the person and gender.", "example": "Odbierałaś."}, {"person": "On", "form": "Odbierał", "ending": "", "stem": "Odbierał", "rule": "Match the person and gender.", "example": "Odbierał."}, {"person": "Ona", "form": "Odbierała", "ending": "", "stem": "Odbierała", "rule": "Match the person and gender.", "example": "Odbierała."}, {"person": "Oni", "form": "Odbierali", "ending": "", "stem": "Odbierali", "rule": "Match the person and gender.", "example": "Odbierali."}, {"person": "One", "form": "Odbierały", "ending": "", "stem": "Odbierały", "rule": "Match the person and gender.", "example": "Odbierały."}], "future": [{"person": "Ja", "form": "Będę odbierać", "ending": "", "stem": "Będę odbierać", "rule": "Imperfective future: być + infinitive.", "example": "Będę odbierać."}, {"person": "Ty", "form": "Będziesz odbierać", "ending": "", "stem": "Będziesz odbierać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz odbierać."}, {"person": "On/Ona", "form": "Będzie odbierać", "ending": "", "stem": "Będzie odbierać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie odbierać."}, {"person": "My", "form": "Będziemy odbierać", "ending": "", "stem": "Będziemy odbierać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy odbierać."}, {"person": "Wy", "form": "Będziecie odbierać", "ending": "", "stem": "Będziecie odbierać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie odbierać."}, {"person": "Oni/One", "form": "Będą odbierać", "ending": "", "stem": "Będą odbierać", "rule": "Imperfective future: być + infinitive.", "example": "Będą odbierać."}, {"person": "Ja (pf)", "form": "Odbiorę", "ending": "", "stem": "Odbiorę", "rule": "Perfective future: completed action.", "example": "Odbiorę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Wysyłać", "perfective": "Wysłać", "translation": "to send", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Wysyłam", "ending": "", "stem": "Wysyłam", "rule": "Learn the complete present form.", "example": "Wysyłam."}, {"person": "Ty", "form": "Wysyłasz", "ending": "", "stem": "Wysyłasz", "rule": "Learn the complete present form.", "example": "Wysyłasz."}, {"person": "On/Ona", "form": "Wysyła", "ending": "", "stem": "Wysyła", "rule": "Learn the complete present form.", "example": "Wysyła."}, {"person": "My", "form": "Wysyłamy", "ending": "", "stem": "Wysyłamy", "rule": "Learn the complete present form.", "example": "Wysyłamy."}, {"person": "Wy", "form": "Wysyłacie", "ending": "", "stem": "Wysyłacie", "rule": "Learn the complete present form.", "example": "Wysyłacie."}, {"person": "Oni/One", "form": "Wysyłają", "ending": "", "stem": "Wysyłają", "rule": "Learn the complete present form.", "example": "Wysyłają."}], "past": [{"person": "Ja (M)", "form": "Wysyłałem", "ending": "", "stem": "Wysyłałem", "rule": "Match the person and gender.", "example": "Wysyłałem."}, {"person": "Ja (F)", "form": "Wysyłałam", "ending": "", "stem": "Wysyłałam", "rule": "Match the person and gender.", "example": "Wysyłałam."}, {"person": "Ty (M)", "form": "Wysyłałeś", "ending": "", "stem": "Wysyłałeś", "rule": "Match the person and gender.", "example": "Wysyłałeś."}, {"person": "Ty (F)", "form": "Wysyłałaś", "ending": "", "stem": "Wysyłałaś", "rule": "Match the person and gender.", "example": "Wysyłałaś."}, {"person": "On", "form": "Wysyłał", "ending": "", "stem": "Wysyłał", "rule": "Match the person and gender.", "example": "Wysyłał."}, {"person": "Ona", "form": "Wysyłała", "ending": "", "stem": "Wysyłała", "rule": "Match the person and gender.", "example": "Wysyłała."}, {"person": "Oni", "form": "Wysyłali", "ending": "", "stem": "Wysyłali", "rule": "Match the person and gender.", "example": "Wysyłali."}, {"person": "One", "form": "Wysyłały", "ending": "", "stem": "Wysyłały", "rule": "Match the person and gender.", "example": "Wysyłały."}], "future": [{"person": "Ja", "form": "Będę wysyłać", "ending": "", "stem": "Będę wysyłać", "rule": "Imperfective future: być + infinitive.", "example": "Będę wysyłać."}, {"person": "Ty", "form": "Będziesz wysyłać", "ending": "", "stem": "Będziesz wysyłać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz wysyłać."}, {"person": "On/Ona", "form": "Będzie wysyłać", "ending": "", "stem": "Będzie wysyłać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie wysyłać."}, {"person": "My", "form": "Będziemy wysyłać", "ending": "", "stem": "Będziemy wysyłać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy wysyłać."}, {"person": "Wy", "form": "Będziecie wysyłać", "ending": "", "stem": "Będziecie wysyłać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie wysyłać."}, {"person": "Oni/One", "form": "Będą wysyłać", "ending": "", "stem": "Będą wysyłać", "rule": "Imperfective future: być + infinitive.", "example": "Będą wysyłać."}, {"person": "Ja (pf)", "form": "Wyślę", "ending": "", "stem": "Wyślę", "rule": "Perfective future: completed action.", "example": "Wyślę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Przesyłać", "perfective": "Przesłać", "translation": "to forward", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Przesyłam", "ending": "", "stem": "Przesyłam", "rule": "Learn the complete present form.", "example": "Przesyłam."}, {"person": "Ty", "form": "Przesyłasz", "ending": "", "stem": "Przesyłasz", "rule": "Learn the complete present form.", "example": "Przesyłasz."}, {"person": "On/Ona", "form": "Przesyła", "ending": "", "stem": "Przesyła", "rule": "Learn the complete present form.", "example": "Przesyła."}, {"person": "My", "form": "Przesyłamy", "ending": "", "stem": "Przesyłamy", "rule": "Learn the complete present form.", "example": "Przesyłamy."}, {"person": "Wy", "form": "Przesyłacie", "ending": "", "stem": "Przesyłacie", "rule": "Learn the complete present form.", "example": "Przesyłacie."}, {"person": "Oni/One", "form": "Przesyłają", "ending": "", "stem": "Przesyłają", "rule": "Learn the complete present form.", "example": "Przesyłają."}], "past": [{"person": "Ja (M)", "form": "Przesyłałem", "ending": "", "stem": "Przesyłałem", "rule": "Match the person and gender.", "example": "Przesyłałem."}, {"person": "Ja (F)", "form": "Przesyłałam", "ending": "", "stem": "Przesyłałam", "rule": "Match the person and gender.", "example": "Przesyłałam."}, {"person": "Ty (M)", "form": "Przesyłałeś", "ending": "", "stem": "Przesyłałeś", "rule": "Match the person and gender.", "example": "Przesyłałeś."}, {"person": "Ty (F)", "form": "Przesyłałaś", "ending": "", "stem": "Przesyłałaś", "rule": "Match the person and gender.", "example": "Przesyłałaś."}, {"person": "On", "form": "Przesyłał", "ending": "", "stem": "Przesyłał", "rule": "Match the person and gender.", "example": "Przesyłał."}, {"person": "Ona", "form": "Przesyłała", "ending": "", "stem": "Przesyłała", "rule": "Match the person and gender.", "example": "Przesyłała."}, {"person": "Oni", "form": "Przesyłali", "ending": "", "stem": "Przesyłali", "rule": "Match the person and gender.", "example": "Przesyłali."}, {"person": "One", "form": "Przesyłały", "ending": "", "stem": "Przesyłały", "rule": "Match the person and gender.", "example": "Przesyłały."}], "future": [{"person": "Ja", "form": "Będę przesyłać", "ending": "", "stem": "Będę przesyłać", "rule": "Imperfective future: być + infinitive.", "example": "Będę przesyłać."}, {"person": "Ty", "form": "Będziesz przesyłać", "ending": "", "stem": "Będziesz przesyłać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz przesyłać."}, {"person": "On/Ona", "form": "Będzie przesyłać", "ending": "", "stem": "Będzie przesyłać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie przesyłać."}, {"person": "My", "form": "Będziemy przesyłać", "ending": "", "stem": "Będziemy przesyłać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy przesyłać."}, {"person": "Wy", "form": "Będziecie przesyłać", "ending": "", "stem": "Będziecie przesyłać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie przesyłać."}, {"person": "Oni/One", "form": "Będą przesyłać", "ending": "", "stem": "Będą przesyłać", "rule": "Imperfective future: być + infinitive.", "example": "Będą przesyłać."}, {"person": "Ja (pf)", "form": "Prześlę", "ending": "", "stem": "Prześlę", "rule": "Perfective future: completed action.", "example": "Prześlę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Zapraszać", "perfective": "Zaprosić", "translation": "to invite", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Zapraszam", "ending": "", "stem": "Zapraszam", "rule": "Learn the complete present form.", "example": "Zapraszam."}, {"person": "Ty", "form": "Zapraszasz", "ending": "", "stem": "Zapraszasz", "rule": "Learn the complete present form.", "example": "Zapraszasz."}, {"person": "On/Ona", "form": "Zaprasza", "ending": "", "stem": "Zaprasza", "rule": "Learn the complete present form.", "example": "Zaprasza."}, {"person": "My", "form": "Zapraszamy", "ending": "", "stem": "Zapraszamy", "rule": "Learn the complete present form.", "example": "Zapraszamy."}, {"person": "Wy", "form": "Zapraszacie", "ending": "", "stem": "Zapraszacie", "rule": "Learn the complete present form.", "example": "Zapraszacie."}, {"person": "Oni/One", "form": "Zapraszają", "ending": "", "stem": "Zapraszają", "rule": "Learn the complete present form.", "example": "Zapraszają."}], "past": [{"person": "Ja (M)", "form": "Zapraszałem", "ending": "", "stem": "Zapraszałem", "rule": "Match the person and gender.", "example": "Zapraszałem."}, {"person": "Ja (F)", "form": "Zapraszałam", "ending": "", "stem": "Zapraszałam", "rule": "Match the person and gender.", "example": "Zapraszałam."}, {"person": "Ty (M)", "form": "Zapraszałeś", "ending": "", "stem": "Zapraszałeś", "rule": "Match the person and gender.", "example": "Zapraszałeś."}, {"person": "Ty (F)", "form": "Zapraszałaś", "ending": "", "stem": "Zapraszałaś", "rule": "Match the person and gender.", "example": "Zapraszałaś."}, {"person": "On", "form": "Zapraszał", "ending": "", "stem": "Zapraszał", "rule": "Match the person and gender.", "example": "Zapraszał."}, {"person": "Ona", "form": "Zapraszała", "ending": "", "stem": "Zapraszała", "rule": "Match the person and gender.", "example": "Zapraszała."}, {"person": "Oni", "form": "Zapraszali", "ending": "", "stem": "Zapraszali", "rule": "Match the person and gender.", "example": "Zapraszali."}, {"person": "One", "form": "Zapraszały", "ending": "", "stem": "Zapraszały", "rule": "Match the person and gender.", "example": "Zapraszały."}], "future": [{"person": "Ja", "form": "Będę zapraszać", "ending": "", "stem": "Będę zapraszać", "rule": "Imperfective future: być + infinitive.", "example": "Będę zapraszać."}, {"person": "Ty", "form": "Będziesz zapraszać", "ending": "", "stem": "Będziesz zapraszać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz zapraszać."}, {"person": "On/Ona", "form": "Będzie zapraszać", "ending": "", "stem": "Będzie zapraszać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie zapraszać."}, {"person": "My", "form": "Będziemy zapraszać", "ending": "", "stem": "Będziemy zapraszać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy zapraszać."}, {"person": "Wy", "form": "Będziecie zapraszać", "ending": "", "stem": "Będziecie zapraszać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie zapraszać."}, {"person": "Oni/One", "form": "Będą zapraszać", "ending": "", "stem": "Będą zapraszać", "rule": "Imperfective future: być + infinitive.", "example": "Będą zapraszać."}, {"person": "Ja (pf)", "form": "Zaproszę", "ending": "", "stem": "Zaproszę", "rule": "Perfective future: completed action.", "example": "Zaproszę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Przepraszać", "perfective": "Przeprosić", "translation": "to apologize", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Przepraszam", "ending": "", "stem": "Przepraszam", "rule": "Learn the complete present form.", "example": "Przepraszam."}, {"person": "Ty", "form": "Przepraszasz", "ending": "", "stem": "Przepraszasz", "rule": "Learn the complete present form.", "example": "Przepraszasz."}, {"person": "On/Ona", "form": "Przeprasza", "ending": "", "stem": "Przeprasza", "rule": "Learn the complete present form.", "example": "Przeprasza."}, {"person": "My", "form": "Przepraszamy", "ending": "", "stem": "Przepraszamy", "rule": "Learn the complete present form.", "example": "Przepraszamy."}, {"person": "Wy", "form": "Przepraszacie", "ending": "", "stem": "Przepraszacie", "rule": "Learn the complete present form.", "example": "Przepraszacie."}, {"person": "Oni/One", "form": "Przepraszają", "ending": "", "stem": "Przepraszają", "rule": "Learn the complete present form.", "example": "Przepraszają."}], "past": [{"person": "Ja (M)", "form": "Przepraszałem", "ending": "", "stem": "Przepraszałem", "rule": "Match the person and gender.", "example": "Przepraszałem."}, {"person": "Ja (F)", "form": "Przepraszałam", "ending": "", "stem": "Przepraszałam", "rule": "Match the person and gender.", "example": "Przepraszałam."}, {"person": "Ty (M)", "form": "Przepraszałeś", "ending": "", "stem": "Przepraszałeś", "rule": "Match the person and gender.", "example": "Przepraszałeś."}, {"person": "Ty (F)", "form": "Przepraszałaś", "ending": "", "stem": "Przepraszałaś", "rule": "Match the person and gender.", "example": "Przepraszałaś."}, {"person": "On", "form": "Przepraszał", "ending": "", "stem": "Przepraszał", "rule": "Match the person and gender.", "example": "Przepraszał."}, {"person": "Ona", "form": "Przepraszała", "ending": "", "stem": "Przepraszała", "rule": "Match the person and gender.", "example": "Przepraszała."}, {"person": "Oni", "form": "Przepraszali", "ending": "", "stem": "Przepraszali", "rule": "Match the person and gender.", "example": "Przepraszali."}, {"person": "One", "form": "Przepraszały", "ending": "", "stem": "Przepraszały", "rule": "Match the person and gender.", "example": "Przepraszały."}], "future": [{"person": "Ja", "form": "Będę przepraszać", "ending": "", "stem": "Będę przepraszać", "rule": "Imperfective future: być + infinitive.", "example": "Będę przepraszać."}, {"person": "Ty", "form": "Będziesz przepraszać", "ending": "", "stem": "Będziesz przepraszać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz przepraszać."}, {"person": "On/Ona", "form": "Będzie przepraszać", "ending": "", "stem": "Będzie przepraszać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie przepraszać."}, {"person": "My", "form": "Będziemy przepraszać", "ending": "", "stem": "Będziemy przepraszać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy przepraszać."}, {"person": "Wy", "form": "Będziecie przepraszać", "ending": "", "stem": "Będziecie przepraszać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie przepraszać."}, {"person": "Oni/One", "form": "Będą przepraszać", "ending": "", "stem": "Będą przepraszać", "rule": "Imperfective future: być + infinitive.", "example": "Będą przepraszać."}, {"person": "Ja (pf)", "form": "Przeproszę", "ending": "", "stem": "Przeproszę", "rule": "Perfective future: completed action.", "example": "Przeproszę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Wybaczać", "perfective": "Wybaczyć", "translation": "to forgive", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Wybaczam", "ending": "", "stem": "Wybaczam", "rule": "Learn the complete present form.", "example": "Wybaczam."}, {"person": "Ty", "form": "Wybaczasz", "ending": "", "stem": "Wybaczasz", "rule": "Learn the complete present form.", "example": "Wybaczasz."}, {"person": "On/Ona", "form": "Wybacza", "ending": "", "stem": "Wybacza", "rule": "Learn the complete present form.", "example": "Wybacza."}, {"person": "My", "form": "Wybaczamy", "ending": "", "stem": "Wybaczamy", "rule": "Learn the complete present form.", "example": "Wybaczamy."}, {"person": "Wy", "form": "Wybaczacie", "ending": "", "stem": "Wybaczacie", "rule": "Learn the complete present form.", "example": "Wybaczacie."}, {"person": "Oni/One", "form": "Wybaczają", "ending": "", "stem": "Wybaczają", "rule": "Learn the complete present form.", "example": "Wybaczają."}], "past": [{"person": "Ja (M)", "form": "Wybaczałem", "ending": "", "stem": "Wybaczałem", "rule": "Match the person and gender.", "example": "Wybaczałem."}, {"person": "Ja (F)", "form": "Wybaczałam", "ending": "", "stem": "Wybaczałam", "rule": "Match the person and gender.", "example": "Wybaczałam."}, {"person": "Ty (M)", "form": "Wybaczałeś", "ending": "", "stem": "Wybaczałeś", "rule": "Match the person and gender.", "example": "Wybaczałeś."}, {"person": "Ty (F)", "form": "Wybaczałaś", "ending": "", "stem": "Wybaczałaś", "rule": "Match the person and gender.", "example": "Wybaczałaś."}, {"person": "On", "form": "Wybaczał", "ending": "", "stem": "Wybaczał", "rule": "Match the person and gender.", "example": "Wybaczał."}, {"person": "Ona", "form": "Wybaczała", "ending": "", "stem": "Wybaczała", "rule": "Match the person and gender.", "example": "Wybaczała."}, {"person": "Oni", "form": "Wybaczali", "ending": "", "stem": "Wybaczali", "rule": "Match the person and gender.", "example": "Wybaczali."}, {"person": "One", "form": "Wybaczały", "ending": "", "stem": "Wybaczały", "rule": "Match the person and gender.", "example": "Wybaczały."}], "future": [{"person": "Ja", "form": "Będę wybaczać", "ending": "", "stem": "Będę wybaczać", "rule": "Imperfective future: być + infinitive.", "example": "Będę wybaczać."}, {"person": "Ty", "form": "Będziesz wybaczać", "ending": "", "stem": "Będziesz wybaczać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz wybaczać."}, {"person": "On/Ona", "form": "Będzie wybaczać", "ending": "", "stem": "Będzie wybaczać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie wybaczać."}, {"person": "My", "form": "Będziemy wybaczać", "ending": "", "stem": "Będziemy wybaczać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy wybaczać."}, {"person": "Wy", "form": "Będziecie wybaczać", "ending": "", "stem": "Będziecie wybaczać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie wybaczać."}, {"person": "Oni/One", "form": "Będą wybaczać", "ending": "", "stem": "Będą wybaczać", "rule": "Imperfective future: być + infinitive.", "example": "Będą wybaczać."}, {"person": "Ja (pf)", "form": "Wybaczę", "ending": "", "stem": "Wybaczę", "rule": "Perfective future: completed action.", "example": "Wybaczę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Zostawiać", "perfective": "Zostawić", "translation": "to leave behind", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Zostawiam", "ending": "", "stem": "Zostawiam", "rule": "Learn the complete present form.", "example": "Zostawiam."}, {"person": "Ty", "form": "Zostawiasz", "ending": "", "stem": "Zostawiasz", "rule": "Learn the complete present form.", "example": "Zostawiasz."}, {"person": "On/Ona", "form": "Zostawia", "ending": "", "stem": "Zostawia", "rule": "Learn the complete present form.", "example": "Zostawia."}, {"person": "My", "form": "Zostawiamy", "ending": "", "stem": "Zostawiamy", "rule": "Learn the complete present form.", "example": "Zostawiamy."}, {"person": "Wy", "form": "Zostawiacie", "ending": "", "stem": "Zostawiacie", "rule": "Learn the complete present form.", "example": "Zostawiacie."}, {"person": "Oni/One", "form": "Zostawiają", "ending": "", "stem": "Zostawiają", "rule": "Learn the complete present form.", "example": "Zostawiają."}], "past": [{"person": "Ja (M)", "form": "Zostawiałem", "ending": "", "stem": "Zostawiałem", "rule": "Match the person and gender.", "example": "Zostawiałem."}, {"person": "Ja (F)", "form": "Zostawiałam", "ending": "", "stem": "Zostawiałam", "rule": "Match the person and gender.", "example": "Zostawiałam."}, {"person": "Ty (M)", "form": "Zostawiałeś", "ending": "", "stem": "Zostawiałeś", "rule": "Match the person and gender.", "example": "Zostawiałeś."}, {"person": "Ty (F)", "form": "Zostawiałaś", "ending": "", "stem": "Zostawiałaś", "rule": "Match the person and gender.", "example": "Zostawiałaś."}, {"person": "On", "form": "Zostawiał", "ending": "", "stem": "Zostawiał", "rule": "Match the person and gender.", "example": "Zostawiał."}, {"person": "Ona", "form": "Zostawiała", "ending": "", "stem": "Zostawiała", "rule": "Match the person and gender.", "example": "Zostawiała."}, {"person": "Oni", "form": "Zostawiali", "ending": "", "stem": "Zostawiali", "rule": "Match the person and gender.", "example": "Zostawiali."}, {"person": "One", "form": "Zostawiały", "ending": "", "stem": "Zostawiały", "rule": "Match the person and gender.", "example": "Zostawiały."}], "future": [{"person": "Ja", "form": "Będę zostawiać", "ending": "", "stem": "Będę zostawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będę zostawiać."}, {"person": "Ty", "form": "Będziesz zostawiać", "ending": "", "stem": "Będziesz zostawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz zostawiać."}, {"person": "On/Ona", "form": "Będzie zostawiać", "ending": "", "stem": "Będzie zostawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie zostawiać."}, {"person": "My", "form": "Będziemy zostawiać", "ending": "", "stem": "Będziemy zostawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy zostawiać."}, {"person": "Wy", "form": "Będziecie zostawiać", "ending": "", "stem": "Będziecie zostawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie zostawiać."}, {"person": "Oni/One", "form": "Będą zostawiać", "ending": "", "stem": "Będą zostawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będą zostawiać."}, {"person": "Ja (pf)", "form": "Zostawię", "ending": "", "stem": "Zostawię", "rule": "Perfective future: completed action.", "example": "Zostawię."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Organizować", "perfective": "Zorganizować", "translation": "to organize", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Organizuję", "ending": "", "stem": "Organizuję", "rule": "Learn the complete present form.", "example": "Organizuję."}, {"person": "Ty", "form": "Organizujesz", "ending": "", "stem": "Organizujesz", "rule": "Learn the complete present form.", "example": "Organizujesz."}, {"person": "On/Ona", "form": "Organizuje", "ending": "", "stem": "Organizuje", "rule": "Learn the complete present form.", "example": "Organizuje."}, {"person": "My", "form": "Organizujemy", "ending": "", "stem": "Organizujemy", "rule": "Learn the complete present form.", "example": "Organizujemy."}, {"person": "Wy", "form": "Organizujecie", "ending": "", "stem": "Organizujecie", "rule": "Learn the complete present form.", "example": "Organizujecie."}, {"person": "Oni/One", "form": "Organizują", "ending": "", "stem": "Organizują", "rule": "Learn the complete present form.", "example": "Organizują."}], "past": [{"person": "Ja (M)", "form": "Organizowałem", "ending": "", "stem": "Organizowałem", "rule": "Match the person and gender.", "example": "Organizowałem."}, {"person": "Ja (F)", "form": "Organizowałam", "ending": "", "stem": "Organizowałam", "rule": "Match the person and gender.", "example": "Organizowałam."}, {"person": "Ty (M)", "form": "Organizowałeś", "ending": "", "stem": "Organizowałeś", "rule": "Match the person and gender.", "example": "Organizowałeś."}, {"person": "Ty (F)", "form": "Organizowałaś", "ending": "", "stem": "Organizowałaś", "rule": "Match the person and gender.", "example": "Organizowałaś."}, {"person": "On", "form": "Organizował", "ending": "", "stem": "Organizował", "rule": "Match the person and gender.", "example": "Organizował."}, {"person": "Ona", "form": "Organizowała", "ending": "", "stem": "Organizowała", "rule": "Match the person and gender.", "example": "Organizowała."}, {"person": "Oni", "form": "Organizowali", "ending": "", "stem": "Organizowali", "rule": "Match the person and gender.", "example": "Organizowali."}, {"person": "One", "form": "Organizowały", "ending": "", "stem": "Organizowały", "rule": "Match the person and gender.", "example": "Organizowały."}], "future": [{"person": "Ja", "form": "Będę organizować", "ending": "", "stem": "Będę organizować", "rule": "Imperfective future: być + infinitive.", "example": "Będę organizować."}, {"person": "Ty", "form": "Będziesz organizować", "ending": "", "stem": "Będziesz organizować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz organizować."}, {"person": "On/Ona", "form": "Będzie organizować", "ending": "", "stem": "Będzie organizować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie organizować."}, {"person": "My", "form": "Będziemy organizować", "ending": "", "stem": "Będziemy organizować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy organizować."}, {"person": "Wy", "form": "Będziecie organizować", "ending": "", "stem": "Będziecie organizować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie organizować."}, {"person": "Oni/One", "form": "Będą organizować", "ending": "", "stem": "Będą organizować", "rule": "Imperfective future: być + infinitive.", "example": "Będą organizować."}, {"person": "Ja (pf)", "form": "Zorganizuję", "ending": "", "stem": "Zorganizuję", "rule": "Perfective future: completed action.", "example": "Zorganizuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Rezerwować", "perfective": "Zarezerwować", "translation": "to reserve", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Rezerwuję", "ending": "", "stem": "Rezerwuję", "rule": "Learn the complete present form.", "example": "Rezerwuję."}, {"person": "Ty", "form": "Rezerwujesz", "ending": "", "stem": "Rezerwujesz", "rule": "Learn the complete present form.", "example": "Rezerwujesz."}, {"person": "On/Ona", "form": "Rezerwuje", "ending": "", "stem": "Rezerwuje", "rule": "Learn the complete present form.", "example": "Rezerwuje."}, {"person": "My", "form": "Rezerwujemy", "ending": "", "stem": "Rezerwujemy", "rule": "Learn the complete present form.", "example": "Rezerwujemy."}, {"person": "Wy", "form": "Rezerwujecie", "ending": "", "stem": "Rezerwujecie", "rule": "Learn the complete present form.", "example": "Rezerwujecie."}, {"person": "Oni/One", "form": "Rezerwują", "ending": "", "stem": "Rezerwują", "rule": "Learn the complete present form.", "example": "Rezerwują."}], "past": [{"person": "Ja (M)", "form": "Rezerwowałem", "ending": "", "stem": "Rezerwowałem", "rule": "Match the person and gender.", "example": "Rezerwowałem."}, {"person": "Ja (F)", "form": "Rezerwowałam", "ending": "", "stem": "Rezerwowałam", "rule": "Match the person and gender.", "example": "Rezerwowałam."}, {"person": "Ty (M)", "form": "Rezerwowałeś", "ending": "", "stem": "Rezerwowałeś", "rule": "Match the person and gender.", "example": "Rezerwowałeś."}, {"person": "Ty (F)", "form": "Rezerwowałaś", "ending": "", "stem": "Rezerwowałaś", "rule": "Match the person and gender.", "example": "Rezerwowałaś."}, {"person": "On", "form": "Rezerwował", "ending": "", "stem": "Rezerwował", "rule": "Match the person and gender.", "example": "Rezerwował."}, {"person": "Ona", "form": "Rezerwowała", "ending": "", "stem": "Rezerwowała", "rule": "Match the person and gender.", "example": "Rezerwowała."}, {"person": "Oni", "form": "Rezerwowali", "ending": "", "stem": "Rezerwowali", "rule": "Match the person and gender.", "example": "Rezerwowali."}, {"person": "One", "form": "Rezerwowały", "ending": "", "stem": "Rezerwowały", "rule": "Match the person and gender.", "example": "Rezerwowały."}], "future": [{"person": "Ja", "form": "Będę rezerwować", "ending": "", "stem": "Będę rezerwować", "rule": "Imperfective future: być + infinitive.", "example": "Będę rezerwować."}, {"person": "Ty", "form": "Będziesz rezerwować", "ending": "", "stem": "Będziesz rezerwować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz rezerwować."}, {"person": "On/Ona", "form": "Będzie rezerwować", "ending": "", "stem": "Będzie rezerwować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie rezerwować."}, {"person": "My", "form": "Będziemy rezerwować", "ending": "", "stem": "Będziemy rezerwować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy rezerwować."}, {"person": "Wy", "form": "Będziecie rezerwować", "ending": "", "stem": "Będziecie rezerwować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie rezerwować."}, {"person": "Oni/One", "form": "Będą rezerwować", "ending": "", "stem": "Będą rezerwować", "rule": "Imperfective future: być + infinitive.", "example": "Będą rezerwować."}, {"person": "Ja (pf)", "form": "Zarezerwuję", "ending": "", "stem": "Zarezerwuję", "rule": "Perfective future: completed action.", "example": "Zarezerwuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Telefonować", "perfective": "Zatelefonować", "translation": "to telephone", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Telefonuję", "ending": "", "stem": "Telefonuję", "rule": "Learn the complete present form.", "example": "Telefonuję."}, {"person": "Ty", "form": "Telefonujesz", "ending": "", "stem": "Telefonujesz", "rule": "Learn the complete present form.", "example": "Telefonujesz."}, {"person": "On/Ona", "form": "Telefonuje", "ending": "", "stem": "Telefonuje", "rule": "Learn the complete present form.", "example": "Telefonuje."}, {"person": "My", "form": "Telefonujemy", "ending": "", "stem": "Telefonujemy", "rule": "Learn the complete present form.", "example": "Telefonujemy."}, {"person": "Wy", "form": "Telefonujecie", "ending": "", "stem": "Telefonujecie", "rule": "Learn the complete present form.", "example": "Telefonujecie."}, {"person": "Oni/One", "form": "Telefonują", "ending": "", "stem": "Telefonują", "rule": "Learn the complete present form.", "example": "Telefonują."}], "past": [{"person": "Ja (M)", "form": "Telefonowałem", "ending": "", "stem": "Telefonowałem", "rule": "Match the person and gender.", "example": "Telefonowałem."}, {"person": "Ja (F)", "form": "Telefonowałam", "ending": "", "stem": "Telefonowałam", "rule": "Match the person and gender.", "example": "Telefonowałam."}, {"person": "Ty (M)", "form": "Telefonowałeś", "ending": "", "stem": "Telefonowałeś", "rule": "Match the person and gender.", "example": "Telefonowałeś."}, {"person": "Ty (F)", "form": "Telefonowałaś", "ending": "", "stem": "Telefonowałaś", "rule": "Match the person and gender.", "example": "Telefonowałaś."}, {"person": "On", "form": "Telefonował", "ending": "", "stem": "Telefonował", "rule": "Match the person and gender.", "example": "Telefonował."}, {"person": "Ona", "form": "Telefonowała", "ending": "", "stem": "Telefonowała", "rule": "Match the person and gender.", "example": "Telefonowała."}, {"person": "Oni", "form": "Telefonowali", "ending": "", "stem": "Telefonowali", "rule": "Match the person and gender.", "example": "Telefonowali."}, {"person": "One", "form": "Telefonowały", "ending": "", "stem": "Telefonowały", "rule": "Match the person and gender.", "example": "Telefonowały."}], "future": [{"person": "Ja", "form": "Będę telefonować", "ending": "", "stem": "Będę telefonować", "rule": "Imperfective future: być + infinitive.", "example": "Będę telefonować."}, {"person": "Ty", "form": "Będziesz telefonować", "ending": "", "stem": "Będziesz telefonować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz telefonować."}, {"person": "On/Ona", "form": "Będzie telefonować", "ending": "", "stem": "Będzie telefonować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie telefonować."}, {"person": "My", "form": "Będziemy telefonować", "ending": "", "stem": "Będziemy telefonować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy telefonować."}, {"person": "Wy", "form": "Będziecie telefonować", "ending": "", "stem": "Będziecie telefonować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie telefonować."}, {"person": "Oni/One", "form": "Będą telefonować", "ending": "", "stem": "Będą telefonować", "rule": "Imperfective future: być + infinitive.", "example": "Będą telefonować."}, {"person": "Ja (pf)", "form": "Zatelefonuję", "ending": "", "stem": "Zatelefonuję", "rule": "Perfective future: completed action.", "example": "Zatelefonuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Informować", "perfective": "Poinformować", "translation": "to inform", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Informuję", "ending": "", "stem": "Informuję", "rule": "Learn the complete present form.", "example": "Informuję."}, {"person": "Ty", "form": "Informujesz", "ending": "", "stem": "Informujesz", "rule": "Learn the complete present form.", "example": "Informujesz."}, {"person": "On/Ona", "form": "Informuje", "ending": "", "stem": "Informuje", "rule": "Learn the complete present form.", "example": "Informuje."}, {"person": "My", "form": "Informujemy", "ending": "", "stem": "Informujemy", "rule": "Learn the complete present form.", "example": "Informujemy."}, {"person": "Wy", "form": "Informujecie", "ending": "", "stem": "Informujecie", "rule": "Learn the complete present form.", "example": "Informujecie."}, {"person": "Oni/One", "form": "Informują", "ending": "", "stem": "Informują", "rule": "Learn the complete present form.", "example": "Informują."}], "past": [{"person": "Ja (M)", "form": "Informowałem", "ending": "", "stem": "Informowałem", "rule": "Match the person and gender.", "example": "Informowałem."}, {"person": "Ja (F)", "form": "Informowałam", "ending": "", "stem": "Informowałam", "rule": "Match the person and gender.", "example": "Informowałam."}, {"person": "Ty (M)", "form": "Informowałeś", "ending": "", "stem": "Informowałeś", "rule": "Match the person and gender.", "example": "Informowałeś."}, {"person": "Ty (F)", "form": "Informowałaś", "ending": "", "stem": "Informowałaś", "rule": "Match the person and gender.", "example": "Informowałaś."}, {"person": "On", "form": "Informował", "ending": "", "stem": "Informował", "rule": "Match the person and gender.", "example": "Informował."}, {"person": "Ona", "form": "Informowała", "ending": "", "stem": "Informowała", "rule": "Match the person and gender.", "example": "Informowała."}, {"person": "Oni", "form": "Informowali", "ending": "", "stem": "Informowali", "rule": "Match the person and gender.", "example": "Informowali."}, {"person": "One", "form": "Informowały", "ending": "", "stem": "Informowały", "rule": "Match the person and gender.", "example": "Informowały."}], "future": [{"person": "Ja", "form": "Będę informować", "ending": "", "stem": "Będę informować", "rule": "Imperfective future: być + infinitive.", "example": "Będę informować."}, {"person": "Ty", "form": "Będziesz informować", "ending": "", "stem": "Będziesz informować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz informować."}, {"person": "On/Ona", "form": "Będzie informować", "ending": "", "stem": "Będzie informować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie informować."}, {"person": "My", "form": "Będziemy informować", "ending": "", "stem": "Będziemy informować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy informować."}, {"person": "Wy", "form": "Będziecie informować", "ending": "", "stem": "Będziecie informować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie informować."}, {"person": "Oni/One", "form": "Będą informować", "ending": "", "stem": "Będą informować", "rule": "Imperfective future: być + infinitive.", "example": "Będą informować."}, {"person": "Ja (pf)", "form": "Poinformuję", "ending": "", "stem": "Poinformuję", "rule": "Perfective future: completed action.", "example": "Poinformuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Decydować", "perfective": "Zdecydować", "translation": "to decide", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Decyduję", "ending": "", "stem": "Decyduję", "rule": "Learn the complete present form.", "example": "Decyduję."}, {"person": "Ty", "form": "Decydujesz", "ending": "", "stem": "Decydujesz", "rule": "Learn the complete present form.", "example": "Decydujesz."}, {"person": "On/Ona", "form": "Decyduje", "ending": "", "stem": "Decyduje", "rule": "Learn the complete present form.", "example": "Decyduje."}, {"person": "My", "form": "Decydujemy", "ending": "", "stem": "Decydujemy", "rule": "Learn the complete present form.", "example": "Decydujemy."}, {"person": "Wy", "form": "Decydujecie", "ending": "", "stem": "Decydujecie", "rule": "Learn the complete present form.", "example": "Decydujecie."}, {"person": "Oni/One", "form": "Decydują", "ending": "", "stem": "Decydują", "rule": "Learn the complete present form.", "example": "Decydują."}], "past": [{"person": "Ja (M)", "form": "Decydowałem", "ending": "", "stem": "Decydowałem", "rule": "Match the person and gender.", "example": "Decydowałem."}, {"person": "Ja (F)", "form": "Decydowałam", "ending": "", "stem": "Decydowałam", "rule": "Match the person and gender.", "example": "Decydowałam."}, {"person": "Ty (M)", "form": "Decydowałeś", "ending": "", "stem": "Decydowałeś", "rule": "Match the person and gender.", "example": "Decydowałeś."}, {"person": "Ty (F)", "form": "Decydowałaś", "ending": "", "stem": "Decydowałaś", "rule": "Match the person and gender.", "example": "Decydowałaś."}, {"person": "On", "form": "Decydował", "ending": "", "stem": "Decydował", "rule": "Match the person and gender.", "example": "Decydował."}, {"person": "Ona", "form": "Decydowała", "ending": "", "stem": "Decydowała", "rule": "Match the person and gender.", "example": "Decydowała."}, {"person": "Oni", "form": "Decydowali", "ending": "", "stem": "Decydowali", "rule": "Match the person and gender.", "example": "Decydowali."}, {"person": "One", "form": "Decydowały", "ending": "", "stem": "Decydowały", "rule": "Match the person and gender.", "example": "Decydowały."}], "future": [{"person": "Ja", "form": "Będę decydować", "ending": "", "stem": "Będę decydować", "rule": "Imperfective future: być + infinitive.", "example": "Będę decydować."}, {"person": "Ty", "form": "Będziesz decydować", "ending": "", "stem": "Będziesz decydować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz decydować."}, {"person": "On/Ona", "form": "Będzie decydować", "ending": "", "stem": "Będzie decydować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie decydować."}, {"person": "My", "form": "Będziemy decydować", "ending": "", "stem": "Będziemy decydować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy decydować."}, {"person": "Wy", "form": "Będziecie decydować", "ending": "", "stem": "Będziecie decydować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie decydować."}, {"person": "Oni/One", "form": "Będą decydować", "ending": "", "stem": "Będą decydować", "rule": "Imperfective future: być + infinitive.", "example": "Będą decydować."}, {"person": "Ja (pf)", "form": "Zdecyduję", "ending": "", "stem": "Zdecyduję", "rule": "Perfective future: completed action.", "example": "Zdecyduję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Podróżować", "perfective": "—", "translation": "to travel", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Podróżuję", "ending": "", "stem": "Podróżuję", "rule": "Learn the complete present form.", "example": "Podróżuję."}, {"person": "Ty", "form": "Podróżujesz", "ending": "", "stem": "Podróżujesz", "rule": "Learn the complete present form.", "example": "Podróżujesz."}, {"person": "On/Ona", "form": "Podróżuje", "ending": "", "stem": "Podróżuje", "rule": "Learn the complete present form.", "example": "Podróżuje."}, {"person": "My", "form": "Podróżujemy", "ending": "", "stem": "Podróżujemy", "rule": "Learn the complete present form.", "example": "Podróżujemy."}, {"person": "Wy", "form": "Podróżujecie", "ending": "", "stem": "Podróżujecie", "rule": "Learn the complete present form.", "example": "Podróżujecie."}, {"person": "Oni/One", "form": "Podróżują", "ending": "", "stem": "Podróżują", "rule": "Learn the complete present form.", "example": "Podróżują."}], "past": [{"person": "Ja (M)", "form": "Podróżowałem", "ending": "", "stem": "Podróżowałem", "rule": "Match the person and gender.", "example": "Podróżowałem."}, {"person": "Ja (F)", "form": "Podróżowałam", "ending": "", "stem": "Podróżowałam", "rule": "Match the person and gender.", "example": "Podróżowałam."}, {"person": "Ty (M)", "form": "Podróżowałeś", "ending": "", "stem": "Podróżowałeś", "rule": "Match the person and gender.", "example": "Podróżowałeś."}, {"person": "Ty (F)", "form": "Podróżowałaś", "ending": "", "stem": "Podróżowałaś", "rule": "Match the person and gender.", "example": "Podróżowałaś."}, {"person": "On", "form": "Podróżował", "ending": "", "stem": "Podróżował", "rule": "Match the person and gender.", "example": "Podróżował."}, {"person": "Ona", "form": "Podróżowała", "ending": "", "stem": "Podróżowała", "rule": "Match the person and gender.", "example": "Podróżowała."}, {"person": "Oni", "form": "Podróżowali", "ending": "", "stem": "Podróżowali", "rule": "Match the person and gender.", "example": "Podróżowali."}, {"person": "One", "form": "Podróżowały", "ending": "", "stem": "Podróżowały", "rule": "Match the person and gender.", "example": "Podróżowały."}], "future": [{"person": "Ja", "form": "Będę podróżować", "ending": "", "stem": "Będę podróżować", "rule": "Imperfective future: być + infinitive.", "example": "Będę podróżować."}, {"person": "Ty", "form": "Będziesz podróżować", "ending": "", "stem": "Będziesz podróżować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz podróżować."}, {"person": "On/Ona", "form": "Będzie podróżować", "ending": "", "stem": "Będzie podróżować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie podróżować."}, {"person": "My", "form": "Będziemy podróżować", "ending": "", "stem": "Będziemy podróżować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy podróżować."}, {"person": "Wy", "form": "Będziecie podróżować", "ending": "", "stem": "Będziecie podróżować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie podróżować."}, {"person": "Oni/One", "form": "Będą podróżować", "ending": "", "stem": "Będą podróżować", "rule": "Imperfective future: być + infinitive.", "example": "Będą podróżować."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Parkować", "perfective": "Zaparkować", "translation": "to park", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Parkuję", "ending": "", "stem": "Parkuję", "rule": "Learn the complete present form.", "example": "Parkuję."}, {"person": "Ty", "form": "Parkujesz", "ending": "", "stem": "Parkujesz", "rule": "Learn the complete present form.", "example": "Parkujesz."}, {"person": "On/Ona", "form": "Parkuje", "ending": "", "stem": "Parkuje", "rule": "Learn the complete present form.", "example": "Parkuje."}, {"person": "My", "form": "Parkujemy", "ending": "", "stem": "Parkujemy", "rule": "Learn the complete present form.", "example": "Parkujemy."}, {"person": "Wy", "form": "Parkujecie", "ending": "", "stem": "Parkujecie", "rule": "Learn the complete present form.", "example": "Parkujecie."}, {"person": "Oni/One", "form": "Parkują", "ending": "", "stem": "Parkują", "rule": "Learn the complete present form.", "example": "Parkują."}], "past": [{"person": "Ja (M)", "form": "Parkowałem", "ending": "", "stem": "Parkowałem", "rule": "Match the person and gender.", "example": "Parkowałem."}, {"person": "Ja (F)", "form": "Parkowałam", "ending": "", "stem": "Parkowałam", "rule": "Match the person and gender.", "example": "Parkowałam."}, {"person": "Ty (M)", "form": "Parkowałeś", "ending": "", "stem": "Parkowałeś", "rule": "Match the person and gender.", "example": "Parkowałeś."}, {"person": "Ty (F)", "form": "Parkowałaś", "ending": "", "stem": "Parkowałaś", "rule": "Match the person and gender.", "example": "Parkowałaś."}, {"person": "On", "form": "Parkował", "ending": "", "stem": "Parkował", "rule": "Match the person and gender.", "example": "Parkował."}, {"person": "Ona", "form": "Parkowała", "ending": "", "stem": "Parkowała", "rule": "Match the person and gender.", "example": "Parkowała."}, {"person": "Oni", "form": "Parkowali", "ending": "", "stem": "Parkowali", "rule": "Match the person and gender.", "example": "Parkowali."}, {"person": "One", "form": "Parkowały", "ending": "", "stem": "Parkowały", "rule": "Match the person and gender.", "example": "Parkowały."}], "future": [{"person": "Ja", "form": "Będę parkować", "ending": "", "stem": "Będę parkować", "rule": "Imperfective future: być + infinitive.", "example": "Będę parkować."}, {"person": "Ty", "form": "Będziesz parkować", "ending": "", "stem": "Będziesz parkować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz parkować."}, {"person": "On/Ona", "form": "Będzie parkować", "ending": "", "stem": "Będzie parkować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie parkować."}, {"person": "My", "form": "Będziemy parkować", "ending": "", "stem": "Będziemy parkować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy parkować."}, {"person": "Wy", "form": "Będziecie parkować", "ending": "", "stem": "Będziecie parkować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie parkować."}, {"person": "Oni/One", "form": "Będą parkować", "ending": "", "stem": "Będą parkować", "rule": "Imperfective future: być + infinitive.", "example": "Będą parkować."}, {"person": "Ja (pf)", "form": "Zaparkuję", "ending": "", "stem": "Zaparkuję", "rule": "Perfective future: completed action.", "example": "Zaparkuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Pakować", "perfective": "Spakować", "translation": "to pack", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Pakuję", "ending": "", "stem": "Pakuję", "rule": "Learn the complete present form.", "example": "Pakuję."}, {"person": "Ty", "form": "Pakujesz", "ending": "", "stem": "Pakujesz", "rule": "Learn the complete present form.", "example": "Pakujesz."}, {"person": "On/Ona", "form": "Pakuje", "ending": "", "stem": "Pakuje", "rule": "Learn the complete present form.", "example": "Pakuje."}, {"person": "My", "form": "Pakujemy", "ending": "", "stem": "Pakujemy", "rule": "Learn the complete present form.", "example": "Pakujemy."}, {"person": "Wy", "form": "Pakujecie", "ending": "", "stem": "Pakujecie", "rule": "Learn the complete present form.", "example": "Pakujecie."}, {"person": "Oni/One", "form": "Pakują", "ending": "", "stem": "Pakują", "rule": "Learn the complete present form.", "example": "Pakują."}], "past": [{"person": "Ja (M)", "form": "Pakowałem", "ending": "", "stem": "Pakowałem", "rule": "Match the person and gender.", "example": "Pakowałem."}, {"person": "Ja (F)", "form": "Pakowałam", "ending": "", "stem": "Pakowałam", "rule": "Match the person and gender.", "example": "Pakowałam."}, {"person": "Ty (M)", "form": "Pakowałeś", "ending": "", "stem": "Pakowałeś", "rule": "Match the person and gender.", "example": "Pakowałeś."}, {"person": "Ty (F)", "form": "Pakowałaś", "ending": "", "stem": "Pakowałaś", "rule": "Match the person and gender.", "example": "Pakowałaś."}, {"person": "On", "form": "Pakował", "ending": "", "stem": "Pakował", "rule": "Match the person and gender.", "example": "Pakował."}, {"person": "Ona", "form": "Pakowała", "ending": "", "stem": "Pakowała", "rule": "Match the person and gender.", "example": "Pakowała."}, {"person": "Oni", "form": "Pakowali", "ending": "", "stem": "Pakowali", "rule": "Match the person and gender.", "example": "Pakowali."}, {"person": "One", "form": "Pakowały", "ending": "", "stem": "Pakowały", "rule": "Match the person and gender.", "example": "Pakowały."}], "future": [{"person": "Ja", "form": "Będę pakować", "ending": "", "stem": "Będę pakować", "rule": "Imperfective future: być + infinitive.", "example": "Będę pakować."}, {"person": "Ty", "form": "Będziesz pakować", "ending": "", "stem": "Będziesz pakować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz pakować."}, {"person": "On/Ona", "form": "Będzie pakować", "ending": "", "stem": "Będzie pakować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie pakować."}, {"person": "My", "form": "Będziemy pakować", "ending": "", "stem": "Będziemy pakować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy pakować."}, {"person": "Wy", "form": "Będziecie pakować", "ending": "", "stem": "Będziecie pakować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie pakować."}, {"person": "Oni/One", "form": "Będą pakować", "ending": "", "stem": "Będą pakować", "rule": "Imperfective future: być + infinitive.", "example": "Będą pakować."}, {"person": "Ja (pf)", "form": "Spakuję", "ending": "", "stem": "Spakuję", "rule": "Perfective future: completed action.", "example": "Spakuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Drukować", "perfective": "Wydrukować", "translation": "to print", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Drukuję", "ending": "", "stem": "Drukuję", "rule": "Learn the complete present form.", "example": "Drukuję."}, {"person": "Ty", "form": "Drukujesz", "ending": "", "stem": "Drukujesz", "rule": "Learn the complete present form.", "example": "Drukujesz."}, {"person": "On/Ona", "form": "Drukuje", "ending": "", "stem": "Drukuje", "rule": "Learn the complete present form.", "example": "Drukuje."}, {"person": "My", "form": "Drukujemy", "ending": "", "stem": "Drukujemy", "rule": "Learn the complete present form.", "example": "Drukujemy."}, {"person": "Wy", "form": "Drukujecie", "ending": "", "stem": "Drukujecie", "rule": "Learn the complete present form.", "example": "Drukujecie."}, {"person": "Oni/One", "form": "Drukują", "ending": "", "stem": "Drukują", "rule": "Learn the complete present form.", "example": "Drukują."}], "past": [{"person": "Ja (M)", "form": "Drukowałem", "ending": "", "stem": "Drukowałem", "rule": "Match the person and gender.", "example": "Drukowałem."}, {"person": "Ja (F)", "form": "Drukowałam", "ending": "", "stem": "Drukowałam", "rule": "Match the person and gender.", "example": "Drukowałam."}, {"person": "Ty (M)", "form": "Drukowałeś", "ending": "", "stem": "Drukowałeś", "rule": "Match the person and gender.", "example": "Drukowałeś."}, {"person": "Ty (F)", "form": "Drukowałaś", "ending": "", "stem": "Drukowałaś", "rule": "Match the person and gender.", "example": "Drukowałaś."}, {"person": "On", "form": "Drukował", "ending": "", "stem": "Drukował", "rule": "Match the person and gender.", "example": "Drukował."}, {"person": "Ona", "form": "Drukowała", "ending": "", "stem": "Drukowała", "rule": "Match the person and gender.", "example": "Drukowała."}, {"person": "Oni", "form": "Drukowali", "ending": "", "stem": "Drukowali", "rule": "Match the person and gender.", "example": "Drukowali."}, {"person": "One", "form": "Drukowały", "ending": "", "stem": "Drukowały", "rule": "Match the person and gender.", "example": "Drukowały."}], "future": [{"person": "Ja", "form": "Będę drukować", "ending": "", "stem": "Będę drukować", "rule": "Imperfective future: być + infinitive.", "example": "Będę drukować."}, {"person": "Ty", "form": "Będziesz drukować", "ending": "", "stem": "Będziesz drukować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz drukować."}, {"person": "On/Ona", "form": "Będzie drukować", "ending": "", "stem": "Będzie drukować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie drukować."}, {"person": "My", "form": "Będziemy drukować", "ending": "", "stem": "Będziemy drukować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy drukować."}, {"person": "Wy", "form": "Będziecie drukować", "ending": "", "stem": "Będziecie drukować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie drukować."}, {"person": "Oni/One", "form": "Będą drukować", "ending": "", "stem": "Będą drukować", "rule": "Imperfective future: być + infinitive.", "example": "Będą drukować."}, {"person": "Ja (pf)", "form": "Wydrukuję", "ending": "", "stem": "Wydrukuję", "rule": "Perfective future: completed action.", "example": "Wydrukuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Kopiować", "perfective": "Skopiować", "translation": "to copy", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Kopiuję", "ending": "", "stem": "Kopiuję", "rule": "Learn the complete present form.", "example": "Kopiuję."}, {"person": "Ty", "form": "Kopiujesz", "ending": "", "stem": "Kopiujesz", "rule": "Learn the complete present form.", "example": "Kopiujesz."}, {"person": "On/Ona", "form": "Kopiuje", "ending": "", "stem": "Kopiuje", "rule": "Learn the complete present form.", "example": "Kopiuje."}, {"person": "My", "form": "Kopiujemy", "ending": "", "stem": "Kopiujemy", "rule": "Learn the complete present form.", "example": "Kopiujemy."}, {"person": "Wy", "form": "Kopiujecie", "ending": "", "stem": "Kopiujecie", "rule": "Learn the complete present form.", "example": "Kopiujecie."}, {"person": "Oni/One", "form": "Kopiują", "ending": "", "stem": "Kopiują", "rule": "Learn the complete present form.", "example": "Kopiują."}], "past": [{"person": "Ja (M)", "form": "Kopiowałem", "ending": "", "stem": "Kopiowałem", "rule": "Match the person and gender.", "example": "Kopiowałem."}, {"person": "Ja (F)", "form": "Kopiowałam", "ending": "", "stem": "Kopiowałam", "rule": "Match the person and gender.", "example": "Kopiowałam."}, {"person": "Ty (M)", "form": "Kopiowałeś", "ending": "", "stem": "Kopiowałeś", "rule": "Match the person and gender.", "example": "Kopiowałeś."}, {"person": "Ty (F)", "form": "Kopiowałaś", "ending": "", "stem": "Kopiowałaś", "rule": "Match the person and gender.", "example": "Kopiowałaś."}, {"person": "On", "form": "Kopiował", "ending": "", "stem": "Kopiował", "rule": "Match the person and gender.", "example": "Kopiował."}, {"person": "Ona", "form": "Kopiowała", "ending": "", "stem": "Kopiowała", "rule": "Match the person and gender.", "example": "Kopiowała."}, {"person": "Oni", "form": "Kopiowali", "ending": "", "stem": "Kopiowali", "rule": "Match the person and gender.", "example": "Kopiowali."}, {"person": "One", "form": "Kopiowały", "ending": "", "stem": "Kopiowały", "rule": "Match the person and gender.", "example": "Kopiowały."}], "future": [{"person": "Ja", "form": "Będę kopiować", "ending": "", "stem": "Będę kopiować", "rule": "Imperfective future: być + infinitive.", "example": "Będę kopiować."}, {"person": "Ty", "form": "Będziesz kopiować", "ending": "", "stem": "Będziesz kopiować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz kopiować."}, {"person": "On/Ona", "form": "Będzie kopiować", "ending": "", "stem": "Będzie kopiować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie kopiować."}, {"person": "My", "form": "Będziemy kopiować", "ending": "", "stem": "Będziemy kopiować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy kopiować."}, {"person": "Wy", "form": "Będziecie kopiować", "ending": "", "stem": "Będziecie kopiować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie kopiować."}, {"person": "Oni/One", "form": "Będą kopiować", "ending": "", "stem": "Będą kopiować", "rule": "Imperfective future: być + infinitive.", "example": "Będą kopiować."}, {"person": "Ja (pf)", "form": "Skopiuję", "ending": "", "stem": "Skopiuję", "rule": "Perfective future: completed action.", "example": "Skopiuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Remontować", "perfective": "Wyremontować", "translation": "to renovate", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Remontuję", "ending": "", "stem": "Remontuję", "rule": "Learn the complete present form.", "example": "Remontuję."}, {"person": "Ty", "form": "Remontujesz", "ending": "", "stem": "Remontujesz", "rule": "Learn the complete present form.", "example": "Remontujesz."}, {"person": "On/Ona", "form": "Remontuje", "ending": "", "stem": "Remontuje", "rule": "Learn the complete present form.", "example": "Remontuje."}, {"person": "My", "form": "Remontujemy", "ending": "", "stem": "Remontujemy", "rule": "Learn the complete present form.", "example": "Remontujemy."}, {"person": "Wy", "form": "Remontujecie", "ending": "", "stem": "Remontujecie", "rule": "Learn the complete present form.", "example": "Remontujecie."}, {"person": "Oni/One", "form": "Remontują", "ending": "", "stem": "Remontują", "rule": "Learn the complete present form.", "example": "Remontują."}], "past": [{"person": "Ja (M)", "form": "Remontowałem", "ending": "", "stem": "Remontowałem", "rule": "Match the person and gender.", "example": "Remontowałem."}, {"person": "Ja (F)", "form": "Remontowałam", "ending": "", "stem": "Remontowałam", "rule": "Match the person and gender.", "example": "Remontowałam."}, {"person": "Ty (M)", "form": "Remontowałeś", "ending": "", "stem": "Remontowałeś", "rule": "Match the person and gender.", "example": "Remontowałeś."}, {"person": "Ty (F)", "form": "Remontowałaś", "ending": "", "stem": "Remontowałaś", "rule": "Match the person and gender.", "example": "Remontowałaś."}, {"person": "On", "form": "Remontował", "ending": "", "stem": "Remontował", "rule": "Match the person and gender.", "example": "Remontował."}, {"person": "Ona", "form": "Remontowała", "ending": "", "stem": "Remontowała", "rule": "Match the person and gender.", "example": "Remontowała."}, {"person": "Oni", "form": "Remontowali", "ending": "", "stem": "Remontowali", "rule": "Match the person and gender.", "example": "Remontowali."}, {"person": "One", "form": "Remontowały", "ending": "", "stem": "Remontowały", "rule": "Match the person and gender.", "example": "Remontowały."}], "future": [{"person": "Ja", "form": "Będę remontować", "ending": "", "stem": "Będę remontować", "rule": "Imperfective future: być + infinitive.", "example": "Będę remontować."}, {"person": "Ty", "form": "Będziesz remontować", "ending": "", "stem": "Będziesz remontować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz remontować."}, {"person": "On/Ona", "form": "Będzie remontować", "ending": "", "stem": "Będzie remontować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie remontować."}, {"person": "My", "form": "Będziemy remontować", "ending": "", "stem": "Będziemy remontować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy remontować."}, {"person": "Wy", "form": "Będziecie remontować", "ending": "", "stem": "Będziecie remontować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie remontować."}, {"person": "Oni/One", "form": "Będą remontować", "ending": "", "stem": "Będą remontować", "rule": "Imperfective future: być + infinitive.", "example": "Będą remontować."}, {"person": "Ja (pf)", "form": "Wyremontuję", "ending": "", "stem": "Wyremontuję", "rule": "Perfective future: completed action.", "example": "Wyremontuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Naprawiać", "perfective": "Naprawić", "translation": "to repair", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Naprawiam", "ending": "", "stem": "Naprawiam", "rule": "Learn the complete present form.", "example": "Naprawiam."}, {"person": "Ty", "form": "Naprawiasz", "ending": "", "stem": "Naprawiasz", "rule": "Learn the complete present form.", "example": "Naprawiasz."}, {"person": "On/Ona", "form": "Naprawia", "ending": "", "stem": "Naprawia", "rule": "Learn the complete present form.", "example": "Naprawia."}, {"person": "My", "form": "Naprawiamy", "ending": "", "stem": "Naprawiamy", "rule": "Learn the complete present form.", "example": "Naprawiamy."}, {"person": "Wy", "form": "Naprawiacie", "ending": "", "stem": "Naprawiacie", "rule": "Learn the complete present form.", "example": "Naprawiacie."}, {"person": "Oni/One", "form": "Naprawiają", "ending": "", "stem": "Naprawiają", "rule": "Learn the complete present form.", "example": "Naprawiają."}], "past": [{"person": "Ja (M)", "form": "Naprawiałem", "ending": "", "stem": "Naprawiałem", "rule": "Match the person and gender.", "example": "Naprawiałem."}, {"person": "Ja (F)", "form": "Naprawiałam", "ending": "", "stem": "Naprawiałam", "rule": "Match the person and gender.", "example": "Naprawiałam."}, {"person": "Ty (M)", "form": "Naprawiałeś", "ending": "", "stem": "Naprawiałeś", "rule": "Match the person and gender.", "example": "Naprawiałeś."}, {"person": "Ty (F)", "form": "Naprawiałaś", "ending": "", "stem": "Naprawiałaś", "rule": "Match the person and gender.", "example": "Naprawiałaś."}, {"person": "On", "form": "Naprawiał", "ending": "", "stem": "Naprawiał", "rule": "Match the person and gender.", "example": "Naprawiał."}, {"person": "Ona", "form": "Naprawiała", "ending": "", "stem": "Naprawiała", "rule": "Match the person and gender.", "example": "Naprawiała."}, {"person": "Oni", "form": "Naprawiali", "ending": "", "stem": "Naprawiali", "rule": "Match the person and gender.", "example": "Naprawiali."}, {"person": "One", "form": "Naprawiały", "ending": "", "stem": "Naprawiały", "rule": "Match the person and gender.", "example": "Naprawiały."}], "future": [{"person": "Ja", "form": "Będę naprawiać", "ending": "", "stem": "Będę naprawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będę naprawiać."}, {"person": "Ty", "form": "Będziesz naprawiać", "ending": "", "stem": "Będziesz naprawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz naprawiać."}, {"person": "On/Ona", "form": "Będzie naprawiać", "ending": "", "stem": "Będzie naprawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie naprawiać."}, {"person": "My", "form": "Będziemy naprawiać", "ending": "", "stem": "Będziemy naprawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy naprawiać."}, {"person": "Wy", "form": "Będziecie naprawiać", "ending": "", "stem": "Będziecie naprawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie naprawiać."}, {"person": "Oni/One", "form": "Będą naprawiać", "ending": "", "stem": "Będą naprawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będą naprawiać."}, {"person": "Ja (pf)", "form": "Naprawię", "ending": "", "stem": "Naprawię", "rule": "Perfective future: completed action.", "example": "Naprawię."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Budować", "perfective": "Zbudować", "translation": "to build", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Buduję", "ending": "", "stem": "Buduję", "rule": "Learn the complete present form.", "example": "Buduję."}, {"person": "Ty", "form": "Budujesz", "ending": "", "stem": "Budujesz", "rule": "Learn the complete present form.", "example": "Budujesz."}, {"person": "On/Ona", "form": "Buduje", "ending": "", "stem": "Buduje", "rule": "Learn the complete present form.", "example": "Buduje."}, {"person": "My", "form": "Budujemy", "ending": "", "stem": "Budujemy", "rule": "Learn the complete present form.", "example": "Budujemy."}, {"person": "Wy", "form": "Budujecie", "ending": "", "stem": "Budujecie", "rule": "Learn the complete present form.", "example": "Budujecie."}, {"person": "Oni/One", "form": "Budują", "ending": "", "stem": "Budują", "rule": "Learn the complete present form.", "example": "Budują."}], "past": [{"person": "Ja (M)", "form": "Budowałem", "ending": "", "stem": "Budowałem", "rule": "Match the person and gender.", "example": "Budowałem."}, {"person": "Ja (F)", "form": "Budowałam", "ending": "", "stem": "Budowałam", "rule": "Match the person and gender.", "example": "Budowałam."}, {"person": "Ty (M)", "form": "Budowałeś", "ending": "", "stem": "Budowałeś", "rule": "Match the person and gender.", "example": "Budowałeś."}, {"person": "Ty (F)", "form": "Budowałaś", "ending": "", "stem": "Budowałaś", "rule": "Match the person and gender.", "example": "Budowałaś."}, {"person": "On", "form": "Budował", "ending": "", "stem": "Budował", "rule": "Match the person and gender.", "example": "Budował."}, {"person": "Ona", "form": "Budowała", "ending": "", "stem": "Budowała", "rule": "Match the person and gender.", "example": "Budowała."}, {"person": "Oni", "form": "Budowali", "ending": "", "stem": "Budowali", "rule": "Match the person and gender.", "example": "Budowali."}, {"person": "One", "form": "Budowały", "ending": "", "stem": "Budowały", "rule": "Match the person and gender.", "example": "Budowały."}], "future": [{"person": "Ja", "form": "Będę budować", "ending": "", "stem": "Będę budować", "rule": "Imperfective future: być + infinitive.", "example": "Będę budować."}, {"person": "Ty", "form": "Będziesz budować", "ending": "", "stem": "Będziesz budować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz budować."}, {"person": "On/Ona", "form": "Będzie budować", "ending": "", "stem": "Będzie budować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie budować."}, {"person": "My", "form": "Będziemy budować", "ending": "", "stem": "Będziemy budować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy budować."}, {"person": "Wy", "form": "Będziecie budować", "ending": "", "stem": "Będziecie budować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie budować."}, {"person": "Oni/One", "form": "Będą budować", "ending": "", "stem": "Będą budować", "rule": "Imperfective future: być + infinitive.", "example": "Będą budować."}, {"person": "Ja (pf)", "form": "Zbuduję", "ending": "", "stem": "Zbuduję", "rule": "Perfective future: completed action.", "example": "Zbuduję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Malować", "perfective": "Pomalować", "translation": "to paint", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Maluję", "ending": "", "stem": "Maluję", "rule": "Learn the complete present form.", "example": "Maluję."}, {"person": "Ty", "form": "Malujesz", "ending": "", "stem": "Malujesz", "rule": "Learn the complete present form.", "example": "Malujesz."}, {"person": "On/Ona", "form": "Maluje", "ending": "", "stem": "Maluje", "rule": "Learn the complete present form.", "example": "Maluje."}, {"person": "My", "form": "Malujemy", "ending": "", "stem": "Malujemy", "rule": "Learn the complete present form.", "example": "Malujemy."}, {"person": "Wy", "form": "Malujecie", "ending": "", "stem": "Malujecie", "rule": "Learn the complete present form.", "example": "Malujecie."}, {"person": "Oni/One", "form": "Malują", "ending": "", "stem": "Malują", "rule": "Learn the complete present form.", "example": "Malują."}], "past": [{"person": "Ja (M)", "form": "Malowałem", "ending": "", "stem": "Malowałem", "rule": "Match the person and gender.", "example": "Malowałem."}, {"person": "Ja (F)", "form": "Malowałam", "ending": "", "stem": "Malowałam", "rule": "Match the person and gender.", "example": "Malowałam."}, {"person": "Ty (M)", "form": "Malowałeś", "ending": "", "stem": "Malowałeś", "rule": "Match the person and gender.", "example": "Malowałeś."}, {"person": "Ty (F)", "form": "Malowałaś", "ending": "", "stem": "Malowałaś", "rule": "Match the person and gender.", "example": "Malowałaś."}, {"person": "On", "form": "Malował", "ending": "", "stem": "Malował", "rule": "Match the person and gender.", "example": "Malował."}, {"person": "Ona", "form": "Malowała", "ending": "", "stem": "Malowała", "rule": "Match the person and gender.", "example": "Malowała."}, {"person": "Oni", "form": "Malowali", "ending": "", "stem": "Malowali", "rule": "Match the person and gender.", "example": "Malowali."}, {"person": "One", "form": "Malowały", "ending": "", "stem": "Malowały", "rule": "Match the person and gender.", "example": "Malowały."}], "future": [{"person": "Ja", "form": "Będę malować", "ending": "", "stem": "Będę malować", "rule": "Imperfective future: być + infinitive.", "example": "Będę malować."}, {"person": "Ty", "form": "Będziesz malować", "ending": "", "stem": "Będziesz malować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz malować."}, {"person": "On/Ona", "form": "Będzie malować", "ending": "", "stem": "Będzie malować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie malować."}, {"person": "My", "form": "Będziemy malować", "ending": "", "stem": "Będziemy malować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy malować."}, {"person": "Wy", "form": "Będziecie malować", "ending": "", "stem": "Będziecie malować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie malować."}, {"person": "Oni/One", "form": "Będą malować", "ending": "", "stem": "Będą malować", "rule": "Imperfective future: być + infinitive.", "example": "Będą malować."}, {"person": "Ja (pf)", "form": "Pomaluję", "ending": "", "stem": "Pomaluję", "rule": "Perfective future: completed action.", "example": "Pomaluję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Rysować", "perfective": "Narysować", "translation": "to draw", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Rysuję", "ending": "", "stem": "Rysuję", "rule": "Learn the complete present form.", "example": "Rysuję."}, {"person": "Ty", "form": "Rysujesz", "ending": "", "stem": "Rysujesz", "rule": "Learn the complete present form.", "example": "Rysujesz."}, {"person": "On/Ona", "form": "Rysuje", "ending": "", "stem": "Rysuje", "rule": "Learn the complete present form.", "example": "Rysuje."}, {"person": "My", "form": "Rysujemy", "ending": "", "stem": "Rysujemy", "rule": "Learn the complete present form.", "example": "Rysujemy."}, {"person": "Wy", "form": "Rysujecie", "ending": "", "stem": "Rysujecie", "rule": "Learn the complete present form.", "example": "Rysujecie."}, {"person": "Oni/One", "form": "Rysują", "ending": "", "stem": "Rysują", "rule": "Learn the complete present form.", "example": "Rysują."}], "past": [{"person": "Ja (M)", "form": "Rysowałem", "ending": "", "stem": "Rysowałem", "rule": "Match the person and gender.", "example": "Rysowałem."}, {"person": "Ja (F)", "form": "Rysowałam", "ending": "", "stem": "Rysowałam", "rule": "Match the person and gender.", "example": "Rysowałam."}, {"person": "Ty (M)", "form": "Rysowałeś", "ending": "", "stem": "Rysowałeś", "rule": "Match the person and gender.", "example": "Rysowałeś."}, {"person": "Ty (F)", "form": "Rysowałaś", "ending": "", "stem": "Rysowałaś", "rule": "Match the person and gender.", "example": "Rysowałaś."}, {"person": "On", "form": "Rysował", "ending": "", "stem": "Rysował", "rule": "Match the person and gender.", "example": "Rysował."}, {"person": "Ona", "form": "Rysowała", "ending": "", "stem": "Rysowała", "rule": "Match the person and gender.", "example": "Rysowała."}, {"person": "Oni", "form": "Rysowali", "ending": "", "stem": "Rysowali", "rule": "Match the person and gender.", "example": "Rysowali."}, {"person": "One", "form": "Rysowały", "ending": "", "stem": "Rysowały", "rule": "Match the person and gender.", "example": "Rysowały."}], "future": [{"person": "Ja", "form": "Będę rysować", "ending": "", "stem": "Będę rysować", "rule": "Imperfective future: być + infinitive.", "example": "Będę rysować."}, {"person": "Ty", "form": "Będziesz rysować", "ending": "", "stem": "Będziesz rysować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz rysować."}, {"person": "On/Ona", "form": "Będzie rysować", "ending": "", "stem": "Będzie rysować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie rysować."}, {"person": "My", "form": "Będziemy rysować", "ending": "", "stem": "Będziemy rysować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy rysować."}, {"person": "Wy", "form": "Będziecie rysować", "ending": "", "stem": "Będziecie rysować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie rysować."}, {"person": "Oni/One", "form": "Będą rysować", "ending": "", "stem": "Będą rysować", "rule": "Imperfective future: być + infinitive.", "example": "Będą rysować."}, {"person": "Ja (pf)", "form": "Narysuję", "ending": "", "stem": "Narysuję", "rule": "Perfective future: completed action.", "example": "Narysuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Trenować", "perfective": "—", "translation": "to train", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Trenuję", "ending": "", "stem": "Trenuję", "rule": "Learn the complete present form.", "example": "Trenuję."}, {"person": "Ty", "form": "Trenujesz", "ending": "", "stem": "Trenujesz", "rule": "Learn the complete present form.", "example": "Trenujesz."}, {"person": "On/Ona", "form": "Trenuje", "ending": "", "stem": "Trenuje", "rule": "Learn the complete present form.", "example": "Trenuje."}, {"person": "My", "form": "Trenujemy", "ending": "", "stem": "Trenujemy", "rule": "Learn the complete present form.", "example": "Trenujemy."}, {"person": "Wy", "form": "Trenujecie", "ending": "", "stem": "Trenujecie", "rule": "Learn the complete present form.", "example": "Trenujecie."}, {"person": "Oni/One", "form": "Trenują", "ending": "", "stem": "Trenują", "rule": "Learn the complete present form.", "example": "Trenują."}], "past": [{"person": "Ja (M)", "form": "Trenowałem", "ending": "", "stem": "Trenowałem", "rule": "Match the person and gender.", "example": "Trenowałem."}, {"person": "Ja (F)", "form": "Trenowałam", "ending": "", "stem": "Trenowałam", "rule": "Match the person and gender.", "example": "Trenowałam."}, {"person": "Ty (M)", "form": "Trenowałeś", "ending": "", "stem": "Trenowałeś", "rule": "Match the person and gender.", "example": "Trenowałeś."}, {"person": "Ty (F)", "form": "Trenowałaś", "ending": "", "stem": "Trenowałaś", "rule": "Match the person and gender.", "example": "Trenowałaś."}, {"person": "On", "form": "Trenował", "ending": "", "stem": "Trenował", "rule": "Match the person and gender.", "example": "Trenował."}, {"person": "Ona", "form": "Trenowała", "ending": "", "stem": "Trenowała", "rule": "Match the person and gender.", "example": "Trenowała."}, {"person": "Oni", "form": "Trenowali", "ending": "", "stem": "Trenowali", "rule": "Match the person and gender.", "example": "Trenowali."}, {"person": "One", "form": "Trenowały", "ending": "", "stem": "Trenowały", "rule": "Match the person and gender.", "example": "Trenowały."}], "future": [{"person": "Ja", "form": "Będę trenować", "ending": "", "stem": "Będę trenować", "rule": "Imperfective future: być + infinitive.", "example": "Będę trenować."}, {"person": "Ty", "form": "Będziesz trenować", "ending": "", "stem": "Będziesz trenować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz trenować."}, {"person": "On/Ona", "form": "Będzie trenować", "ending": "", "stem": "Będzie trenować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie trenować."}, {"person": "My", "form": "Będziemy trenować", "ending": "", "stem": "Będziemy trenować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy trenować."}, {"person": "Wy", "form": "Będziecie trenować", "ending": "", "stem": "Będziecie trenować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie trenować."}, {"person": "Oni/One", "form": "Będą trenować", "ending": "", "stem": "Będą trenować", "rule": "Imperfective future: być + infinitive.", "example": "Będą trenować."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Korzystać", "perfective": "Skorzystać", "translation": "to make use of", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Korzystam", "ending": "", "stem": "Korzystam", "rule": "Learn the complete present form.", "example": "Korzystam."}, {"person": "Ty", "form": "Korzystasz", "ending": "", "stem": "Korzystasz", "rule": "Learn the complete present form.", "example": "Korzystasz."}, {"person": "On/Ona", "form": "Korzysta", "ending": "", "stem": "Korzysta", "rule": "Learn the complete present form.", "example": "Korzysta."}, {"person": "My", "form": "Korzystamy", "ending": "", "stem": "Korzystamy", "rule": "Learn the complete present form.", "example": "Korzystamy."}, {"person": "Wy", "form": "Korzystacie", "ending": "", "stem": "Korzystacie", "rule": "Learn the complete present form.", "example": "Korzystacie."}, {"person": "Oni/One", "form": "Korzystają", "ending": "", "stem": "Korzystają", "rule": "Learn the complete present form.", "example": "Korzystają."}], "past": [{"person": "Ja (M)", "form": "Korzystałem", "ending": "", "stem": "Korzystałem", "rule": "Match the person and gender.", "example": "Korzystałem."}, {"person": "Ja (F)", "form": "Korzystałam", "ending": "", "stem": "Korzystałam", "rule": "Match the person and gender.", "example": "Korzystałam."}, {"person": "Ty (M)", "form": "Korzystałeś", "ending": "", "stem": "Korzystałeś", "rule": "Match the person and gender.", "example": "Korzystałeś."}, {"person": "Ty (F)", "form": "Korzystałaś", "ending": "", "stem": "Korzystałaś", "rule": "Match the person and gender.", "example": "Korzystałaś."}, {"person": "On", "form": "Korzystał", "ending": "", "stem": "Korzystał", "rule": "Match the person and gender.", "example": "Korzystał."}, {"person": "Ona", "form": "Korzystała", "ending": "", "stem": "Korzystała", "rule": "Match the person and gender.", "example": "Korzystała."}, {"person": "Oni", "form": "Korzystali", "ending": "", "stem": "Korzystali", "rule": "Match the person and gender.", "example": "Korzystali."}, {"person": "One", "form": "Korzystały", "ending": "", "stem": "Korzystały", "rule": "Match the person and gender.", "example": "Korzystały."}], "future": [{"person": "Ja", "form": "Będę korzystać", "ending": "", "stem": "Będę korzystać", "rule": "Imperfective future: być + infinitive.", "example": "Będę korzystać."}, {"person": "Ty", "form": "Będziesz korzystać", "ending": "", "stem": "Będziesz korzystać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz korzystać."}, {"person": "On/Ona", "form": "Będzie korzystać", "ending": "", "stem": "Będzie korzystać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie korzystać."}, {"person": "My", "form": "Będziemy korzystać", "ending": "", "stem": "Będziemy korzystać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy korzystać."}, {"person": "Wy", "form": "Będziecie korzystać", "ending": "", "stem": "Będziecie korzystać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie korzystać."}, {"person": "Oni/One", "form": "Będą korzystać", "ending": "", "stem": "Będą korzystać", "rule": "Imperfective future: być + infinitive.", "example": "Będą korzystać."}, {"person": "Ja (pf)", "form": "Skorzystam", "ending": "", "stem": "Skorzystam", "rule": "Perfective future: completed action.", "example": "Skorzystam."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Rezygnować", "perfective": "Zrezygnować", "translation": "to give up", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Rezygnuję", "ending": "", "stem": "Rezygnuję", "rule": "Learn the complete present form.", "example": "Rezygnuję."}, {"person": "Ty", "form": "Rezygnujesz", "ending": "", "stem": "Rezygnujesz", "rule": "Learn the complete present form.", "example": "Rezygnujesz."}, {"person": "On/Ona", "form": "Rezygnuje", "ending": "", "stem": "Rezygnuje", "rule": "Learn the complete present form.", "example": "Rezygnuje."}, {"person": "My", "form": "Rezygnujemy", "ending": "", "stem": "Rezygnujemy", "rule": "Learn the complete present form.", "example": "Rezygnujemy."}, {"person": "Wy", "form": "Rezygnujecie", "ending": "", "stem": "Rezygnujecie", "rule": "Learn the complete present form.", "example": "Rezygnujecie."}, {"person": "Oni/One", "form": "Rezygnują", "ending": "", "stem": "Rezygnują", "rule": "Learn the complete present form.", "example": "Rezygnują."}], "past": [{"person": "Ja (M)", "form": "Rezygnowałem", "ending": "", "stem": "Rezygnowałem", "rule": "Match the person and gender.", "example": "Rezygnowałem."}, {"person": "Ja (F)", "form": "Rezygnowałam", "ending": "", "stem": "Rezygnowałam", "rule": "Match the person and gender.", "example": "Rezygnowałam."}, {"person": "Ty (M)", "form": "Rezygnowałeś", "ending": "", "stem": "Rezygnowałeś", "rule": "Match the person and gender.", "example": "Rezygnowałeś."}, {"person": "Ty (F)", "form": "Rezygnowałaś", "ending": "", "stem": "Rezygnowałaś", "rule": "Match the person and gender.", "example": "Rezygnowałaś."}, {"person": "On", "form": "Rezygnował", "ending": "", "stem": "Rezygnował", "rule": "Match the person and gender.", "example": "Rezygnował."}, {"person": "Ona", "form": "Rezygnowała", "ending": "", "stem": "Rezygnowała", "rule": "Match the person and gender.", "example": "Rezygnowała."}, {"person": "Oni", "form": "Rezygnowali", "ending": "", "stem": "Rezygnowali", "rule": "Match the person and gender.", "example": "Rezygnowali."}, {"person": "One", "form": "Rezygnowały", "ending": "", "stem": "Rezygnowały", "rule": "Match the person and gender.", "example": "Rezygnowały."}], "future": [{"person": "Ja", "form": "Będę rezygnować", "ending": "", "stem": "Będę rezygnować", "rule": "Imperfective future: być + infinitive.", "example": "Będę rezygnować."}, {"person": "Ty", "form": "Będziesz rezygnować", "ending": "", "stem": "Będziesz rezygnować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz rezygnować."}, {"person": "On/Ona", "form": "Będzie rezygnować", "ending": "", "stem": "Będzie rezygnować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie rezygnować."}, {"person": "My", "form": "Będziemy rezygnować", "ending": "", "stem": "Będziemy rezygnować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy rezygnować."}, {"person": "Wy", "form": "Będziecie rezygnować", "ending": "", "stem": "Będziecie rezygnować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie rezygnować."}, {"person": "Oni/One", "form": "Będą rezygnować", "ending": "", "stem": "Będą rezygnować", "rule": "Imperfective future: być + infinitive.", "example": "Będą rezygnować."}, {"person": "Ja (pf)", "form": "Zrezygnuję", "ending": "", "stem": "Zrezygnuję", "rule": "Perfective future: completed action.", "example": "Zrezygnuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Oszczędzać", "perfective": "Zaoszczędzić", "translation": "to save", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Oszczędzam", "ending": "", "stem": "Oszczędzam", "rule": "Learn the complete present form.", "example": "Oszczędzam."}, {"person": "Ty", "form": "Oszczędzasz", "ending": "", "stem": "Oszczędzasz", "rule": "Learn the complete present form.", "example": "Oszczędzasz."}, {"person": "On/Ona", "form": "Oszczędza", "ending": "", "stem": "Oszczędza", "rule": "Learn the complete present form.", "example": "Oszczędza."}, {"person": "My", "form": "Oszczędzamy", "ending": "", "stem": "Oszczędzamy", "rule": "Learn the complete present form.", "example": "Oszczędzamy."}, {"person": "Wy", "form": "Oszczędzacie", "ending": "", "stem": "Oszczędzacie", "rule": "Learn the complete present form.", "example": "Oszczędzacie."}, {"person": "Oni/One", "form": "Oszczędzają", "ending": "", "stem": "Oszczędzają", "rule": "Learn the complete present form.", "example": "Oszczędzają."}], "past": [{"person": "Ja (M)", "form": "Oszczędzałem", "ending": "", "stem": "Oszczędzałem", "rule": "Match the person and gender.", "example": "Oszczędzałem."}, {"person": "Ja (F)", "form": "Oszczędzałam", "ending": "", "stem": "Oszczędzałam", "rule": "Match the person and gender.", "example": "Oszczędzałam."}, {"person": "Ty (M)", "form": "Oszczędzałeś", "ending": "", "stem": "Oszczędzałeś", "rule": "Match the person and gender.", "example": "Oszczędzałeś."}, {"person": "Ty (F)", "form": "Oszczędzałaś", "ending": "", "stem": "Oszczędzałaś", "rule": "Match the person and gender.", "example": "Oszczędzałaś."}, {"person": "On", "form": "Oszczędzał", "ending": "", "stem": "Oszczędzał", "rule": "Match the person and gender.", "example": "Oszczędzał."}, {"person": "Ona", "form": "Oszczędzała", "ending": "", "stem": "Oszczędzała", "rule": "Match the person and gender.", "example": "Oszczędzała."}, {"person": "Oni", "form": "Oszczędzali", "ending": "", "stem": "Oszczędzali", "rule": "Match the person and gender.", "example": "Oszczędzali."}, {"person": "One", "form": "Oszczędzały", "ending": "", "stem": "Oszczędzały", "rule": "Match the person and gender.", "example": "Oszczędzały."}], "future": [{"person": "Ja", "form": "Będę oszczędzać", "ending": "", "stem": "Będę oszczędzać", "rule": "Imperfective future: być + infinitive.", "example": "Będę oszczędzać."}, {"person": "Ty", "form": "Będziesz oszczędzać", "ending": "", "stem": "Będziesz oszczędzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz oszczędzać."}, {"person": "On/Ona", "form": "Będzie oszczędzać", "ending": "", "stem": "Będzie oszczędzać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie oszczędzać."}, {"person": "My", "form": "Będziemy oszczędzać", "ending": "", "stem": "Będziemy oszczędzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy oszczędzać."}, {"person": "Wy", "form": "Będziecie oszczędzać", "ending": "", "stem": "Będziecie oszczędzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie oszczędzać."}, {"person": "Oni/One", "form": "Będą oszczędzać", "ending": "", "stem": "Będą oszczędzać", "rule": "Imperfective future: być + infinitive.", "example": "Będą oszczędzać."}, {"person": "Ja (pf)", "form": "Zaoszczędzę", "ending": "", "stem": "Zaoszczędzę", "rule": "Perfective future: completed action.", "example": "Zaoszczędzę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Zamawiać", "perfective": "Zamówić", "translation": "to order", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Zamawiam", "ending": "", "stem": "Zamawiam", "rule": "Learn the complete present form.", "example": "Zamawiam."}, {"person": "Ty", "form": "Zamawiasz", "ending": "", "stem": "Zamawiasz", "rule": "Learn the complete present form.", "example": "Zamawiasz."}, {"person": "On/Ona", "form": "Zamawia", "ending": "", "stem": "Zamawia", "rule": "Learn the complete present form.", "example": "Zamawia."}, {"person": "My", "form": "Zamawiamy", "ending": "", "stem": "Zamawiamy", "rule": "Learn the complete present form.", "example": "Zamawiamy."}, {"person": "Wy", "form": "Zamawiacie", "ending": "", "stem": "Zamawiacie", "rule": "Learn the complete present form.", "example": "Zamawiacie."}, {"person": "Oni/One", "form": "Zamawiają", "ending": "", "stem": "Zamawiają", "rule": "Learn the complete present form.", "example": "Zamawiają."}], "past": [{"person": "Ja (M)", "form": "Zamawiałem", "ending": "", "stem": "Zamawiałem", "rule": "Match the person and gender.", "example": "Zamawiałem."}, {"person": "Ja (F)", "form": "Zamawiałam", "ending": "", "stem": "Zamawiałam", "rule": "Match the person and gender.", "example": "Zamawiałam."}, {"person": "Ty (M)", "form": "Zamawiałeś", "ending": "", "stem": "Zamawiałeś", "rule": "Match the person and gender.", "example": "Zamawiałeś."}, {"person": "Ty (F)", "form": "Zamawiałaś", "ending": "", "stem": "Zamawiałaś", "rule": "Match the person and gender.", "example": "Zamawiałaś."}, {"person": "On", "form": "Zamawiał", "ending": "", "stem": "Zamawiał", "rule": "Match the person and gender.", "example": "Zamawiał."}, {"person": "Ona", "form": "Zamawiała", "ending": "", "stem": "Zamawiała", "rule": "Match the person and gender.", "example": "Zamawiała."}, {"person": "Oni", "form": "Zamawiali", "ending": "", "stem": "Zamawiali", "rule": "Match the person and gender.", "example": "Zamawiali."}, {"person": "One", "form": "Zamawiały", "ending": "", "stem": "Zamawiały", "rule": "Match the person and gender.", "example": "Zamawiały."}], "future": [{"person": "Ja", "form": "Będę zamawiać", "ending": "", "stem": "Będę zamawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będę zamawiać."}, {"person": "Ty", "form": "Będziesz zamawiać", "ending": "", "stem": "Będziesz zamawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz zamawiać."}, {"person": "On/Ona", "form": "Będzie zamawiać", "ending": "", "stem": "Będzie zamawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie zamawiać."}, {"person": "My", "form": "Będziemy zamawiać", "ending": "", "stem": "Będziemy zamawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy zamawiać."}, {"person": "Wy", "form": "Będziecie zamawiać", "ending": "", "stem": "Będziecie zamawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie zamawiać."}, {"person": "Oni/One", "form": "Będą zamawiać", "ending": "", "stem": "Będą zamawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będą zamawiać."}, {"person": "Ja (pf)", "form": "Zamówię", "ending": "", "stem": "Zamówię", "rule": "Perfective future: completed action.", "example": "Zamówię."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Próbować", "perfective": "Spróbować", "translation": "to try", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Próbuję", "ending": "", "stem": "Próbuję", "rule": "Learn the complete present form.", "example": "Próbuję."}, {"person": "Ty", "form": "Próbujesz", "ending": "", "stem": "Próbujesz", "rule": "Learn the complete present form.", "example": "Próbujesz."}, {"person": "On/Ona", "form": "Próbuje", "ending": "", "stem": "Próbuje", "rule": "Learn the complete present form.", "example": "Próbuje."}, {"person": "My", "form": "Próbujemy", "ending": "", "stem": "Próbujemy", "rule": "Learn the complete present form.", "example": "Próbujemy."}, {"person": "Wy", "form": "Próbujecie", "ending": "", "stem": "Próbujecie", "rule": "Learn the complete present form.", "example": "Próbujecie."}, {"person": "Oni/One", "form": "Próbują", "ending": "", "stem": "Próbują", "rule": "Learn the complete present form.", "example": "Próbują."}], "past": [{"person": "Ja (M)", "form": "Próbowałem", "ending": "", "stem": "Próbowałem", "rule": "Match the person and gender.", "example": "Próbowałem."}, {"person": "Ja (F)", "form": "Próbowałam", "ending": "", "stem": "Próbowałam", "rule": "Match the person and gender.", "example": "Próbowałam."}, {"person": "Ty (M)", "form": "Próbowałeś", "ending": "", "stem": "Próbowałeś", "rule": "Match the person and gender.", "example": "Próbowałeś."}, {"person": "Ty (F)", "form": "Próbowałaś", "ending": "", "stem": "Próbowałaś", "rule": "Match the person and gender.", "example": "Próbowałaś."}, {"person": "On", "form": "Próbował", "ending": "", "stem": "Próbował", "rule": "Match the person and gender.", "example": "Próbował."}, {"person": "Ona", "form": "Próbowała", "ending": "", "stem": "Próbowała", "rule": "Match the person and gender.", "example": "Próbowała."}, {"person": "Oni", "form": "Próbowali", "ending": "", "stem": "Próbowali", "rule": "Match the person and gender.", "example": "Próbowali."}, {"person": "One", "form": "Próbowały", "ending": "", "stem": "Próbowały", "rule": "Match the person and gender.", "example": "Próbowały."}], "future": [{"person": "Ja", "form": "Będę próbować", "ending": "", "stem": "Będę próbować", "rule": "Imperfective future: być + infinitive.", "example": "Będę próbować."}, {"person": "Ty", "form": "Będziesz próbować", "ending": "", "stem": "Będziesz próbować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz próbować."}, {"person": "On/Ona", "form": "Będzie próbować", "ending": "", "stem": "Będzie próbować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie próbować."}, {"person": "My", "form": "Będziemy próbować", "ending": "", "stem": "Będziemy próbować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy próbować."}, {"person": "Wy", "form": "Będziecie próbować", "ending": "", "stem": "Będziecie próbować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie próbować."}, {"person": "Oni/One", "form": "Będą próbować", "ending": "", "stem": "Będą próbować", "rule": "Imperfective future: być + infinitive.", "example": "Będą próbować."}, {"person": "Ja (pf)", "form": "Spróbuję", "ending": "", "stem": "Spróbuję", "rule": "Perfective future: completed action.", "example": "Spróbuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Potrzebować", "perfective": "—", "translation": "to need", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Potrzebuję", "ending": "", "stem": "Potrzebuję", "rule": "Learn the complete present form.", "example": "Potrzebuję."}, {"person": "Ty", "form": "Potrzebujesz", "ending": "", "stem": "Potrzebujesz", "rule": "Learn the complete present form.", "example": "Potrzebujesz."}, {"person": "On/Ona", "form": "Potrzebuje", "ending": "", "stem": "Potrzebuje", "rule": "Learn the complete present form.", "example": "Potrzebuje."}, {"person": "My", "form": "Potrzebujemy", "ending": "", "stem": "Potrzebujemy", "rule": "Learn the complete present form.", "example": "Potrzebujemy."}, {"person": "Wy", "form": "Potrzebujecie", "ending": "", "stem": "Potrzebujecie", "rule": "Learn the complete present form.", "example": "Potrzebujecie."}, {"person": "Oni/One", "form": "Potrzebują", "ending": "", "stem": "Potrzebują", "rule": "Learn the complete present form.", "example": "Potrzebują."}], "past": [{"person": "Ja (M)", "form": "Potrzebowałem", "ending": "", "stem": "Potrzebowałem", "rule": "Match the person and gender.", "example": "Potrzebowałem."}, {"person": "Ja (F)", "form": "Potrzebowałam", "ending": "", "stem": "Potrzebowałam", "rule": "Match the person and gender.", "example": "Potrzebowałam."}, {"person": "Ty (M)", "form": "Potrzebowałeś", "ending": "", "stem": "Potrzebowałeś", "rule": "Match the person and gender.", "example": "Potrzebowałeś."}, {"person": "Ty (F)", "form": "Potrzebowałaś", "ending": "", "stem": "Potrzebowałaś", "rule": "Match the person and gender.", "example": "Potrzebowałaś."}, {"person": "On", "form": "Potrzebował", "ending": "", "stem": "Potrzebował", "rule": "Match the person and gender.", "example": "Potrzebował."}, {"person": "Ona", "form": "Potrzebowała", "ending": "", "stem": "Potrzebowała", "rule": "Match the person and gender.", "example": "Potrzebowała."}, {"person": "Oni", "form": "Potrzebowali", "ending": "", "stem": "Potrzebowali", "rule": "Match the person and gender.", "example": "Potrzebowali."}, {"person": "One", "form": "Potrzebowały", "ending": "", "stem": "Potrzebowały", "rule": "Match the person and gender.", "example": "Potrzebowały."}], "future": [{"person": "Ja", "form": "Będę potrzebować", "ending": "", "stem": "Będę potrzebować", "rule": "Imperfective future: być + infinitive.", "example": "Będę potrzebować."}, {"person": "Ty", "form": "Będziesz potrzebować", "ending": "", "stem": "Będziesz potrzebować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz potrzebować."}, {"person": "On/Ona", "form": "Będzie potrzebować", "ending": "", "stem": "Będzie potrzebować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie potrzebować."}, {"person": "My", "form": "Będziemy potrzebować", "ending": "", "stem": "Będziemy potrzebować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy potrzebować."}, {"person": "Wy", "form": "Będziecie potrzebować", "ending": "", "stem": "Będziecie potrzebować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie potrzebować."}, {"person": "Oni/One", "form": "Będą potrzebować", "ending": "", "stem": "Będą potrzebować", "rule": "Imperfective future: być + infinitive.", "example": "Będą potrzebować."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Obserwować", "perfective": "Zaobserwować", "translation": "to observe", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Obserwuję", "ending": "", "stem": "Obserwuję", "rule": "Learn the complete present form.", "example": "Obserwuję."}, {"person": "Ty", "form": "Obserwujesz", "ending": "", "stem": "Obserwujesz", "rule": "Learn the complete present form.", "example": "Obserwujesz."}, {"person": "On/Ona", "form": "Obserwuje", "ending": "", "stem": "Obserwuje", "rule": "Learn the complete present form.", "example": "Obserwuje."}, {"person": "My", "form": "Obserwujemy", "ending": "", "stem": "Obserwujemy", "rule": "Learn the complete present form.", "example": "Obserwujemy."}, {"person": "Wy", "form": "Obserwujecie", "ending": "", "stem": "Obserwujecie", "rule": "Learn the complete present form.", "example": "Obserwujecie."}, {"person": "Oni/One", "form": "Obserwują", "ending": "", "stem": "Obserwują", "rule": "Learn the complete present form.", "example": "Obserwują."}], "past": [{"person": "Ja (M)", "form": "Obserwowałem", "ending": "", "stem": "Obserwowałem", "rule": "Match the person and gender.", "example": "Obserwowałem."}, {"person": "Ja (F)", "form": "Obserwowałam", "ending": "", "stem": "Obserwowałam", "rule": "Match the person and gender.", "example": "Obserwowałam."}, {"person": "Ty (M)", "form": "Obserwowałeś", "ending": "", "stem": "Obserwowałeś", "rule": "Match the person and gender.", "example": "Obserwowałeś."}, {"person": "Ty (F)", "form": "Obserwowałaś", "ending": "", "stem": "Obserwowałaś", "rule": "Match the person and gender.", "example": "Obserwowałaś."}, {"person": "On", "form": "Obserwował", "ending": "", "stem": "Obserwował", "rule": "Match the person and gender.", "example": "Obserwował."}, {"person": "Ona", "form": "Obserwowała", "ending": "", "stem": "Obserwowała", "rule": "Match the person and gender.", "example": "Obserwowała."}, {"person": "Oni", "form": "Obserwowali", "ending": "", "stem": "Obserwowali", "rule": "Match the person and gender.", "example": "Obserwowali."}, {"person": "One", "form": "Obserwowały", "ending": "", "stem": "Obserwowały", "rule": "Match the person and gender.", "example": "Obserwowały."}], "future": [{"person": "Ja", "form": "Będę obserwować", "ending": "", "stem": "Będę obserwować", "rule": "Imperfective future: być + infinitive.", "example": "Będę obserwować."}, {"person": "Ty", "form": "Będziesz obserwować", "ending": "", "stem": "Będziesz obserwować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz obserwować."}, {"person": "On/Ona", "form": "Będzie obserwować", "ending": "", "stem": "Będzie obserwować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie obserwować."}, {"person": "My", "form": "Będziemy obserwować", "ending": "", "stem": "Będziemy obserwować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy obserwować."}, {"person": "Wy", "form": "Będziecie obserwować", "ending": "", "stem": "Będziecie obserwować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie obserwować."}, {"person": "Oni/One", "form": "Będą obserwować", "ending": "", "stem": "Będą obserwować", "rule": "Imperfective future: być + infinitive.", "example": "Będą obserwować."}, {"person": "Ja (pf)", "form": "Zaobserwuję", "ending": "", "stem": "Zaobserwuję", "rule": "Perfective future: completed action.", "example": "Zaobserwuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Oceniać", "perfective": "Ocenić", "translation": "to assess", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Oceniam", "ending": "", "stem": "Oceniam", "rule": "Learn the complete present form.", "example": "Oceniam."}, {"person": "Ty", "form": "Oceniasz", "ending": "", "stem": "Oceniasz", "rule": "Learn the complete present form.", "example": "Oceniasz."}, {"person": "On/Ona", "form": "Ocenia", "ending": "", "stem": "Ocenia", "rule": "Learn the complete present form.", "example": "Ocenia."}, {"person": "My", "form": "Oceniamy", "ending": "", "stem": "Oceniamy", "rule": "Learn the complete present form.", "example": "Oceniamy."}, {"person": "Wy", "form": "Oceniacie", "ending": "", "stem": "Oceniacie", "rule": "Learn the complete present form.", "example": "Oceniacie."}, {"person": "Oni/One", "form": "Oceniają", "ending": "", "stem": "Oceniają", "rule": "Learn the complete present form.", "example": "Oceniają."}], "past": [{"person": "Ja (M)", "form": "Oceniałem", "ending": "", "stem": "Oceniałem", "rule": "Match the person and gender.", "example": "Oceniałem."}, {"person": "Ja (F)", "form": "Oceniałam", "ending": "", "stem": "Oceniałam", "rule": "Match the person and gender.", "example": "Oceniałam."}, {"person": "Ty (M)", "form": "Oceniałeś", "ending": "", "stem": "Oceniałeś", "rule": "Match the person and gender.", "example": "Oceniałeś."}, {"person": "Ty (F)", "form": "Oceniałaś", "ending": "", "stem": "Oceniałaś", "rule": "Match the person and gender.", "example": "Oceniałaś."}, {"person": "On", "form": "Oceniał", "ending": "", "stem": "Oceniał", "rule": "Match the person and gender.", "example": "Oceniał."}, {"person": "Ona", "form": "Oceniała", "ending": "", "stem": "Oceniała", "rule": "Match the person and gender.", "example": "Oceniała."}, {"person": "Oni", "form": "Oceniali", "ending": "", "stem": "Oceniali", "rule": "Match the person and gender.", "example": "Oceniali."}, {"person": "One", "form": "Oceniały", "ending": "", "stem": "Oceniały", "rule": "Match the person and gender.", "example": "Oceniały."}], "future": [{"person": "Ja", "form": "Będę oceniać", "ending": "", "stem": "Będę oceniać", "rule": "Imperfective future: być + infinitive.", "example": "Będę oceniać."}, {"person": "Ty", "form": "Będziesz oceniać", "ending": "", "stem": "Będziesz oceniać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz oceniać."}, {"person": "On/Ona", "form": "Będzie oceniać", "ending": "", "stem": "Będzie oceniać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie oceniać."}, {"person": "My", "form": "Będziemy oceniać", "ending": "", "stem": "Będziemy oceniać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy oceniać."}, {"person": "Wy", "form": "Będziecie oceniać", "ending": "", "stem": "Będziecie oceniać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie oceniać."}, {"person": "Oni/One", "form": "Będą oceniać", "ending": "", "stem": "Będą oceniać", "rule": "Imperfective future: być + infinitive.", "example": "Będą oceniać."}, {"person": "Ja (pf)", "form": "Ocenię", "ending": "", "stem": "Ocenię", "rule": "Perfective future: completed action.", "example": "Ocenię."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Polecać", "perfective": "Polecić", "translation": "to recommend", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Polecam", "ending": "", "stem": "Polecam", "rule": "Learn the complete present form.", "example": "Polecam."}, {"person": "Ty", "form": "Polecasz", "ending": "", "stem": "Polecasz", "rule": "Learn the complete present form.", "example": "Polecasz."}, {"person": "On/Ona", "form": "Poleca", "ending": "", "stem": "Poleca", "rule": "Learn the complete present form.", "example": "Poleca."}, {"person": "My", "form": "Polecamy", "ending": "", "stem": "Polecamy", "rule": "Learn the complete present form.", "example": "Polecamy."}, {"person": "Wy", "form": "Polecacie", "ending": "", "stem": "Polecacie", "rule": "Learn the complete present form.", "example": "Polecacie."}, {"person": "Oni/One", "form": "Polecają", "ending": "", "stem": "Polecają", "rule": "Learn the complete present form.", "example": "Polecają."}], "past": [{"person": "Ja (M)", "form": "Polecałem", "ending": "", "stem": "Polecałem", "rule": "Match the person and gender.", "example": "Polecałem."}, {"person": "Ja (F)", "form": "Polecałam", "ending": "", "stem": "Polecałam", "rule": "Match the person and gender.", "example": "Polecałam."}, {"person": "Ty (M)", "form": "Polecałeś", "ending": "", "stem": "Polecałeś", "rule": "Match the person and gender.", "example": "Polecałeś."}, {"person": "Ty (F)", "form": "Polecałaś", "ending": "", "stem": "Polecałaś", "rule": "Match the person and gender.", "example": "Polecałaś."}, {"person": "On", "form": "Polecał", "ending": "", "stem": "Polecał", "rule": "Match the person and gender.", "example": "Polecał."}, {"person": "Ona", "form": "Polecała", "ending": "", "stem": "Polecała", "rule": "Match the person and gender.", "example": "Polecała."}, {"person": "Oni", "form": "Polecali", "ending": "", "stem": "Polecali", "rule": "Match the person and gender.", "example": "Polecali."}, {"person": "One", "form": "Polecały", "ending": "", "stem": "Polecały", "rule": "Match the person and gender.", "example": "Polecały."}], "future": [{"person": "Ja", "form": "Będę polecać", "ending": "", "stem": "Będę polecać", "rule": "Imperfective future: być + infinitive.", "example": "Będę polecać."}, {"person": "Ty", "form": "Będziesz polecać", "ending": "", "stem": "Będziesz polecać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz polecać."}, {"person": "On/Ona", "form": "Będzie polecać", "ending": "", "stem": "Będzie polecać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie polecać."}, {"person": "My", "form": "Będziemy polecać", "ending": "", "stem": "Będziemy polecać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy polecać."}, {"person": "Wy", "form": "Będziecie polecać", "ending": "", "stem": "Będziecie polecać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie polecać."}, {"person": "Oni/One", "form": "Będą polecać", "ending": "", "stem": "Będą polecać", "rule": "Imperfective future: być + infinitive.", "example": "Będą polecać."}, {"person": "Ja (pf)", "form": "Polecę", "ending": "", "stem": "Polecę", "rule": "Perfective future: completed action.", "example": "Polecę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Unikać", "perfective": "Uniknąć", "translation": "to avoid", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Unikam", "ending": "", "stem": "Unikam", "rule": "Learn the complete present form.", "example": "Unikam."}, {"person": "Ty", "form": "Unikasz", "ending": "", "stem": "Unikasz", "rule": "Learn the complete present form.", "example": "Unikasz."}, {"person": "On/Ona", "form": "Unika", "ending": "", "stem": "Unika", "rule": "Learn the complete present form.", "example": "Unika."}, {"person": "My", "form": "Unikamy", "ending": "", "stem": "Unikamy", "rule": "Learn the complete present form.", "example": "Unikamy."}, {"person": "Wy", "form": "Unikacie", "ending": "", "stem": "Unikacie", "rule": "Learn the complete present form.", "example": "Unikacie."}, {"person": "Oni/One", "form": "Unikają", "ending": "", "stem": "Unikają", "rule": "Learn the complete present form.", "example": "Unikają."}], "past": [{"person": "Ja (M)", "form": "Unikałem", "ending": "", "stem": "Unikałem", "rule": "Match the person and gender.", "example": "Unikałem."}, {"person": "Ja (F)", "form": "Unikałam", "ending": "", "stem": "Unikałam", "rule": "Match the person and gender.", "example": "Unikałam."}, {"person": "Ty (M)", "form": "Unikałeś", "ending": "", "stem": "Unikałeś", "rule": "Match the person and gender.", "example": "Unikałeś."}, {"person": "Ty (F)", "form": "Unikałaś", "ending": "", "stem": "Unikałaś", "rule": "Match the person and gender.", "example": "Unikałaś."}, {"person": "On", "form": "Unikał", "ending": "", "stem": "Unikał", "rule": "Match the person and gender.", "example": "Unikał."}, {"person": "Ona", "form": "Unikała", "ending": "", "stem": "Unikała", "rule": "Match the person and gender.", "example": "Unikała."}, {"person": "Oni", "form": "Unikali", "ending": "", "stem": "Unikali", "rule": "Match the person and gender.", "example": "Unikali."}, {"person": "One", "form": "Unikały", "ending": "", "stem": "Unikały", "rule": "Match the person and gender.", "example": "Unikały."}], "future": [{"person": "Ja", "form": "Będę unikać", "ending": "", "stem": "Będę unikać", "rule": "Imperfective future: być + infinitive.", "example": "Będę unikać."}, {"person": "Ty", "form": "Będziesz unikać", "ending": "", "stem": "Będziesz unikać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz unikać."}, {"person": "On/Ona", "form": "Będzie unikać", "ending": "", "stem": "Będzie unikać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie unikać."}, {"person": "My", "form": "Będziemy unikać", "ending": "", "stem": "Będziemy unikać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy unikać."}, {"person": "Wy", "form": "Będziecie unikać", "ending": "", "stem": "Będziecie unikać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie unikać."}, {"person": "Oni/One", "form": "Będą unikać", "ending": "", "stem": "Będą unikać", "rule": "Imperfective future: być + infinitive.", "example": "Będą unikać."}, {"person": "Ja (pf)", "form": "Uniknę", "ending": "", "stem": "Uniknę", "rule": "Perfective future: completed action.", "example": "Uniknę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Odmawiać", "perfective": "Odmówić", "translation": "to refuse", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Odmawiam", "ending": "", "stem": "Odmawiam", "rule": "Learn the complete present form.", "example": "Odmawiam."}, {"person": "Ty", "form": "Odmawiasz", "ending": "", "stem": "Odmawiasz", "rule": "Learn the complete present form.", "example": "Odmawiasz."}, {"person": "On/Ona", "form": "Odmawia", "ending": "", "stem": "Odmawia", "rule": "Learn the complete present form.", "example": "Odmawia."}, {"person": "My", "form": "Odmawiamy", "ending": "", "stem": "Odmawiamy", "rule": "Learn the complete present form.", "example": "Odmawiamy."}, {"person": "Wy", "form": "Odmawiacie", "ending": "", "stem": "Odmawiacie", "rule": "Learn the complete present form.", "example": "Odmawiacie."}, {"person": "Oni/One", "form": "Odmawiają", "ending": "", "stem": "Odmawiają", "rule": "Learn the complete present form.", "example": "Odmawiają."}], "past": [{"person": "Ja (M)", "form": "Odmawiałem", "ending": "", "stem": "Odmawiałem", "rule": "Match the person and gender.", "example": "Odmawiałem."}, {"person": "Ja (F)", "form": "Odmawiałam", "ending": "", "stem": "Odmawiałam", "rule": "Match the person and gender.", "example": "Odmawiałam."}, {"person": "Ty (M)", "form": "Odmawiałeś", "ending": "", "stem": "Odmawiałeś", "rule": "Match the person and gender.", "example": "Odmawiałeś."}, {"person": "Ty (F)", "form": "Odmawiałaś", "ending": "", "stem": "Odmawiałaś", "rule": "Match the person and gender.", "example": "Odmawiałaś."}, {"person": "On", "form": "Odmawiał", "ending": "", "stem": "Odmawiał", "rule": "Match the person and gender.", "example": "Odmawiał."}, {"person": "Ona", "form": "Odmawiała", "ending": "", "stem": "Odmawiała", "rule": "Match the person and gender.", "example": "Odmawiała."}, {"person": "Oni", "form": "Odmawiali", "ending": "", "stem": "Odmawiali", "rule": "Match the person and gender.", "example": "Odmawiali."}, {"person": "One", "form": "Odmawiały", "ending": "", "stem": "Odmawiały", "rule": "Match the person and gender.", "example": "Odmawiały."}], "future": [{"person": "Ja", "form": "Będę odmawiać", "ending": "", "stem": "Będę odmawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będę odmawiać."}, {"person": "Ty", "form": "Będziesz odmawiać", "ending": "", "stem": "Będziesz odmawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz odmawiać."}, {"person": "On/Ona", "form": "Będzie odmawiać", "ending": "", "stem": "Będzie odmawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie odmawiać."}, {"person": "My", "form": "Będziemy odmawiać", "ending": "", "stem": "Będziemy odmawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy odmawiać."}, {"person": "Wy", "form": "Będziecie odmawiać", "ending": "", "stem": "Będziecie odmawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie odmawiać."}, {"person": "Oni/One", "form": "Będą odmawiać", "ending": "", "stem": "Będą odmawiać", "rule": "Imperfective future: być + infinitive.", "example": "Będą odmawiać."}, {"person": "Ja (pf)", "form": "Odmówię", "ending": "", "stem": "Odmówię", "rule": "Perfective future: completed action.", "example": "Odmówię."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Zgadzać się", "perfective": "Zgodzić się", "translation": "to agree", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Zgadzam się", "ending": "", "stem": "Zgadzam się", "rule": "Learn the complete present form.", "example": "Zgadzam się."}, {"person": "Ty", "form": "Zgadzasz się", "ending": "", "stem": "Zgadzasz się", "rule": "Learn the complete present form.", "example": "Zgadzasz się."}, {"person": "On/Ona", "form": "Zgadza się", "ending": "", "stem": "Zgadza się", "rule": "Learn the complete present form.", "example": "Zgadza się."}, {"person": "My", "form": "Zgadzamy się", "ending": "", "stem": "Zgadzamy się", "rule": "Learn the complete present form.", "example": "Zgadzamy się."}, {"person": "Wy", "form": "Zgadzacie się", "ending": "", "stem": "Zgadzacie się", "rule": "Learn the complete present form.", "example": "Zgadzacie się."}, {"person": "Oni/One", "form": "Zgadzają się", "ending": "", "stem": "Zgadzają się", "rule": "Learn the complete present form.", "example": "Zgadzają się."}], "past": [{"person": "Ja (M)", "form": "Zgadzałem się", "ending": "", "stem": "Zgadzałem się", "rule": "Match the person and gender.", "example": "Zgadzałem się."}, {"person": "Ja (F)", "form": "Zgadzałam się", "ending": "", "stem": "Zgadzałam się", "rule": "Match the person and gender.", "example": "Zgadzałam się."}, {"person": "Ty (M)", "form": "Zgadzałeś się", "ending": "", "stem": "Zgadzałeś się", "rule": "Match the person and gender.", "example": "Zgadzałeś się."}, {"person": "Ty (F)", "form": "Zgadzałaś się", "ending": "", "stem": "Zgadzałaś się", "rule": "Match the person and gender.", "example": "Zgadzałaś się."}, {"person": "On", "form": "Zgadzał się", "ending": "", "stem": "Zgadzał się", "rule": "Match the person and gender.", "example": "Zgadzał się."}, {"person": "Ona", "form": "Zgadzała się", "ending": "", "stem": "Zgadzała się", "rule": "Match the person and gender.", "example": "Zgadzała się."}, {"person": "Oni", "form": "Zgadzali się", "ending": "", "stem": "Zgadzali się", "rule": "Match the person and gender.", "example": "Zgadzali się."}, {"person": "One", "form": "Zgadzały się", "ending": "", "stem": "Zgadzały się", "rule": "Match the person and gender.", "example": "Zgadzały się."}], "future": [{"person": "Ja", "form": "Będę zgadzać się", "ending": "", "stem": "Będę zgadzać się", "rule": "Imperfective future: być + infinitive.", "example": "Będę zgadzać się."}, {"person": "Ty", "form": "Będziesz zgadzać się", "ending": "", "stem": "Będziesz zgadzać się", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz zgadzać się."}, {"person": "On/Ona", "form": "Będzie zgadzać się", "ending": "", "stem": "Będzie zgadzać się", "rule": "Imperfective future: być + infinitive.", "example": "Będzie zgadzać się."}, {"person": "My", "form": "Będziemy zgadzać się", "ending": "", "stem": "Będziemy zgadzać się", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy zgadzać się."}, {"person": "Wy", "form": "Będziecie zgadzać się", "ending": "", "stem": "Będziecie zgadzać się", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie zgadzać się."}, {"person": "Oni/One", "form": "Będą zgadzać się", "ending": "", "stem": "Będą zgadzać się", "rule": "Imperfective future: być + infinitive.", "example": "Będą zgadzać się."}, {"person": "Ja (pf)", "form": "Zgodzę się", "ending": "", "stem": "Zgodzę się", "rule": "Perfective future: completed action.", "example": "Zgodzę się."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Spacerować", "perfective": "—", "translation": "to walk", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Spaceruję", "ending": "", "stem": "Spaceruję", "rule": "Learn the complete present form.", "example": "Spaceruję."}, {"person": "Ty", "form": "Spacerujesz", "ending": "", "stem": "Spacerujesz", "rule": "Learn the complete present form.", "example": "Spacerujesz."}, {"person": "On/Ona", "form": "Spaceruje", "ending": "", "stem": "Spaceruje", "rule": "Learn the complete present form.", "example": "Spaceruje."}, {"person": "My", "form": "Spacerujemy", "ending": "", "stem": "Spacerujemy", "rule": "Learn the complete present form.", "example": "Spacerujemy."}, {"person": "Wy", "form": "Spacerujecie", "ending": "", "stem": "Spacerujecie", "rule": "Learn the complete present form.", "example": "Spacerujecie."}, {"person": "Oni/One", "form": "Spacerują", "ending": "", "stem": "Spacerują", "rule": "Learn the complete present form.", "example": "Spacerują."}], "past": [{"person": "Ja (M)", "form": "Spacerowałem", "ending": "", "stem": "Spacerowałem", "rule": "Match the person and gender.", "example": "Spacerowałem."}, {"person": "Ja (F)", "form": "Spacerowałam", "ending": "", "stem": "Spacerowałam", "rule": "Match the person and gender.", "example": "Spacerowałam."}, {"person": "Ty (M)", "form": "Spacerowałeś", "ending": "", "stem": "Spacerowałeś", "rule": "Match the person and gender.", "example": "Spacerowałeś."}, {"person": "Ty (F)", "form": "Spacerowałaś", "ending": "", "stem": "Spacerowałaś", "rule": "Match the person and gender.", "example": "Spacerowałaś."}, {"person": "On", "form": "Spacerował", "ending": "", "stem": "Spacerował", "rule": "Match the person and gender.", "example": "Spacerował."}, {"person": "Ona", "form": "Spacerowała", "ending": "", "stem": "Spacerowała", "rule": "Match the person and gender.", "example": "Spacerowała."}, {"person": "Oni", "form": "Spacerowali", "ending": "", "stem": "Spacerowali", "rule": "Match the person and gender.", "example": "Spacerowali."}, {"person": "One", "form": "Spacerowały", "ending": "", "stem": "Spacerowały", "rule": "Match the person and gender.", "example": "Spacerowały."}], "future": [{"person": "Ja", "form": "Będę spacerować", "ending": "", "stem": "Będę spacerować", "rule": "Imperfective future: być + infinitive.", "example": "Będę spacerować."}, {"person": "Ty", "form": "Będziesz spacerować", "ending": "", "stem": "Będziesz spacerować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz spacerować."}, {"person": "On/Ona", "form": "Będzie spacerować", "ending": "", "stem": "Będzie spacerować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie spacerować."}, {"person": "My", "form": "Będziemy spacerować", "ending": "", "stem": "Będziemy spacerować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy spacerować."}, {"person": "Wy", "form": "Będziecie spacerować", "ending": "", "stem": "Będziecie spacerować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie spacerować."}, {"person": "Oni/One", "form": "Będą spacerować", "ending": "", "stem": "Będą spacerować", "rule": "Imperfective future: być + infinitive.", "example": "Będą spacerować."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-m"].verbs.push({"infinitive": "Zwiedzać", "perfective": "Zwiedzić", "translation": "to sightsee", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Zwiedzam", "ending": "", "stem": "Zwiedzam", "rule": "Learn the complete present form.", "example": "Zwiedzam."}, {"person": "Ty", "form": "Zwiedzasz", "ending": "", "stem": "Zwiedzasz", "rule": "Learn the complete present form.", "example": "Zwiedzasz."}, {"person": "On/Ona", "form": "Zwiedza", "ending": "", "stem": "Zwiedza", "rule": "Learn the complete present form.", "example": "Zwiedza."}, {"person": "My", "form": "Zwiedzamy", "ending": "", "stem": "Zwiedzamy", "rule": "Learn the complete present form.", "example": "Zwiedzamy."}, {"person": "Wy", "form": "Zwiedzacie", "ending": "", "stem": "Zwiedzacie", "rule": "Learn the complete present form.", "example": "Zwiedzacie."}, {"person": "Oni/One", "form": "Zwiedzają", "ending": "", "stem": "Zwiedzają", "rule": "Learn the complete present form.", "example": "Zwiedzają."}], "past": [{"person": "Ja (M)", "form": "Zwiedzałem", "ending": "", "stem": "Zwiedzałem", "rule": "Match the person and gender.", "example": "Zwiedzałem."}, {"person": "Ja (F)", "form": "Zwiedzałam", "ending": "", "stem": "Zwiedzałam", "rule": "Match the person and gender.", "example": "Zwiedzałam."}, {"person": "Ty (M)", "form": "Zwiedzałeś", "ending": "", "stem": "Zwiedzałeś", "rule": "Match the person and gender.", "example": "Zwiedzałeś."}, {"person": "Ty (F)", "form": "Zwiedzałaś", "ending": "", "stem": "Zwiedzałaś", "rule": "Match the person and gender.", "example": "Zwiedzałaś."}, {"person": "On", "form": "Zwiedzał", "ending": "", "stem": "Zwiedzał", "rule": "Match the person and gender.", "example": "Zwiedzał."}, {"person": "Ona", "form": "Zwiedzała", "ending": "", "stem": "Zwiedzała", "rule": "Match the person and gender.", "example": "Zwiedzała."}, {"person": "Oni", "form": "Zwiedzali", "ending": "", "stem": "Zwiedzali", "rule": "Match the person and gender.", "example": "Zwiedzali."}, {"person": "One", "form": "Zwiedzały", "ending": "", "stem": "Zwiedzały", "rule": "Match the person and gender.", "example": "Zwiedzały."}], "future": [{"person": "Ja", "form": "Będę zwiedzać", "ending": "", "stem": "Będę zwiedzać", "rule": "Imperfective future: być + infinitive.", "example": "Będę zwiedzać."}, {"person": "Ty", "form": "Będziesz zwiedzać", "ending": "", "stem": "Będziesz zwiedzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz zwiedzać."}, {"person": "On/Ona", "form": "Będzie zwiedzać", "ending": "", "stem": "Będzie zwiedzać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie zwiedzać."}, {"person": "My", "form": "Będziemy zwiedzać", "ending": "", "stem": "Będziemy zwiedzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy zwiedzać."}, {"person": "Wy", "form": "Będziecie zwiedzać", "ending": "", "stem": "Będziecie zwiedzać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie zwiedzać."}, {"person": "Oni/One", "form": "Będą zwiedzać", "ending": "", "stem": "Będą zwiedzać", "rule": "Imperfective future: być + infinitive.", "example": "Będą zwiedzać."}, {"person": "Ja (pf)", "form": "Zwiedzę", "ending": "", "stem": "Zwiedzę", "rule": "Perfective future: completed action.", "example": "Zwiedzę."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Nocować", "perfective": "Przenocować", "translation": "to stay overnight", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Nocuję", "ending": "", "stem": "Nocuję", "rule": "Learn the complete present form.", "example": "Nocuję."}, {"person": "Ty", "form": "Nocujesz", "ending": "", "stem": "Nocujesz", "rule": "Learn the complete present form.", "example": "Nocujesz."}, {"person": "On/Ona", "form": "Nocuje", "ending": "", "stem": "Nocuje", "rule": "Learn the complete present form.", "example": "Nocuje."}, {"person": "My", "form": "Nocujemy", "ending": "", "stem": "Nocujemy", "rule": "Learn the complete present form.", "example": "Nocujemy."}, {"person": "Wy", "form": "Nocujecie", "ending": "", "stem": "Nocujecie", "rule": "Learn the complete present form.", "example": "Nocujecie."}, {"person": "Oni/One", "form": "Nocują", "ending": "", "stem": "Nocują", "rule": "Learn the complete present form.", "example": "Nocują."}], "past": [{"person": "Ja (M)", "form": "Nocowałem", "ending": "", "stem": "Nocowałem", "rule": "Match the person and gender.", "example": "Nocowałem."}, {"person": "Ja (F)", "form": "Nocowałam", "ending": "", "stem": "Nocowałam", "rule": "Match the person and gender.", "example": "Nocowałam."}, {"person": "Ty (M)", "form": "Nocowałeś", "ending": "", "stem": "Nocowałeś", "rule": "Match the person and gender.", "example": "Nocowałeś."}, {"person": "Ty (F)", "form": "Nocowałaś", "ending": "", "stem": "Nocowałaś", "rule": "Match the person and gender.", "example": "Nocowałaś."}, {"person": "On", "form": "Nocował", "ending": "", "stem": "Nocował", "rule": "Match the person and gender.", "example": "Nocował."}, {"person": "Ona", "form": "Nocowała", "ending": "", "stem": "Nocowała", "rule": "Match the person and gender.", "example": "Nocowała."}, {"person": "Oni", "form": "Nocowali", "ending": "", "stem": "Nocowali", "rule": "Match the person and gender.", "example": "Nocowali."}, {"person": "One", "form": "Nocowały", "ending": "", "stem": "Nocowały", "rule": "Match the person and gender.", "example": "Nocowały."}], "future": [{"person": "Ja", "form": "Będę nocować", "ending": "", "stem": "Będę nocować", "rule": "Imperfective future: być + infinitive.", "example": "Będę nocować."}, {"person": "Ty", "form": "Będziesz nocować", "ending": "", "stem": "Będziesz nocować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz nocować."}, {"person": "On/Ona", "form": "Będzie nocować", "ending": "", "stem": "Będzie nocować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie nocować."}, {"person": "My", "form": "Będziemy nocować", "ending": "", "stem": "Będziemy nocować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy nocować."}, {"person": "Wy", "form": "Będziecie nocować", "ending": "", "stem": "Będziecie nocować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie nocować."}, {"person": "Oni/One", "form": "Będą nocować", "ending": "", "stem": "Będą nocować", "rule": "Imperfective future: być + infinitive.", "example": "Będą nocować."}, {"person": "Ja (pf)", "form": "Przenocuję", "ending": "", "stem": "Przenocuję", "rule": "Perfective future: completed action.", "example": "Przenocuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Lądować", "perfective": "Wylądować", "translation": "to land", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Ląduję", "ending": "", "stem": "Ląduję", "rule": "Learn the complete present form.", "example": "Ląduję."}, {"person": "Ty", "form": "Lądujesz", "ending": "", "stem": "Lądujesz", "rule": "Learn the complete present form.", "example": "Lądujesz."}, {"person": "On/Ona", "form": "Ląduje", "ending": "", "stem": "Ląduje", "rule": "Learn the complete present form.", "example": "Ląduje."}, {"person": "My", "form": "Lądujemy", "ending": "", "stem": "Lądujemy", "rule": "Learn the complete present form.", "example": "Lądujemy."}, {"person": "Wy", "form": "Lądujecie", "ending": "", "stem": "Lądujecie", "rule": "Learn the complete present form.", "example": "Lądujecie."}, {"person": "Oni/One", "form": "Lądują", "ending": "", "stem": "Lądują", "rule": "Learn the complete present form.", "example": "Lądują."}], "past": [{"person": "Ja (M)", "form": "Lądowałem", "ending": "", "stem": "Lądowałem", "rule": "Match the person and gender.", "example": "Lądowałem."}, {"person": "Ja (F)", "form": "Lądowałam", "ending": "", "stem": "Lądowałam", "rule": "Match the person and gender.", "example": "Lądowałam."}, {"person": "Ty (M)", "form": "Lądowałeś", "ending": "", "stem": "Lądowałeś", "rule": "Match the person and gender.", "example": "Lądowałeś."}, {"person": "Ty (F)", "form": "Lądowałaś", "ending": "", "stem": "Lądowałaś", "rule": "Match the person and gender.", "example": "Lądowałaś."}, {"person": "On", "form": "Lądował", "ending": "", "stem": "Lądował", "rule": "Match the person and gender.", "example": "Lądował."}, {"person": "Ona", "form": "Lądowała", "ending": "", "stem": "Lądowała", "rule": "Match the person and gender.", "example": "Lądowała."}, {"person": "Oni", "form": "Lądowali", "ending": "", "stem": "Lądowali", "rule": "Match the person and gender.", "example": "Lądowali."}, {"person": "One", "form": "Lądowały", "ending": "", "stem": "Lądowały", "rule": "Match the person and gender.", "example": "Lądowały."}], "future": [{"person": "Ja", "form": "Będę lądować", "ending": "", "stem": "Będę lądować", "rule": "Imperfective future: być + infinitive.", "example": "Będę lądować."}, {"person": "Ty", "form": "Będziesz lądować", "ending": "", "stem": "Będziesz lądować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz lądować."}, {"person": "On/Ona", "form": "Będzie lądować", "ending": "", "stem": "Będzie lądować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie lądować."}, {"person": "My", "form": "Będziemy lądować", "ending": "", "stem": "Będziemy lądować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy lądować."}, {"person": "Wy", "form": "Będziecie lądować", "ending": "", "stem": "Będziecie lądować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie lądować."}, {"person": "Oni/One", "form": "Będą lądować", "ending": "", "stem": "Będą lądować", "rule": "Imperfective future: być + infinitive.", "example": "Będą lądować."}, {"person": "Ja (pf)", "form": "Wyląduję", "ending": "", "stem": "Wyląduję", "rule": "Perfective future: completed action.", "example": "Wyląduję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Startować", "perfective": "Wystartować", "translation": "to start", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Startuję", "ending": "", "stem": "Startuję", "rule": "Learn the complete present form.", "example": "Startuję."}, {"person": "Ty", "form": "Startujesz", "ending": "", "stem": "Startujesz", "rule": "Learn the complete present form.", "example": "Startujesz."}, {"person": "On/Ona", "form": "Startuje", "ending": "", "stem": "Startuje", "rule": "Learn the complete present form.", "example": "Startuje."}, {"person": "My", "form": "Startujemy", "ending": "", "stem": "Startujemy", "rule": "Learn the complete present form.", "example": "Startujemy."}, {"person": "Wy", "form": "Startujecie", "ending": "", "stem": "Startujecie", "rule": "Learn the complete present form.", "example": "Startujecie."}, {"person": "Oni/One", "form": "Startują", "ending": "", "stem": "Startują", "rule": "Learn the complete present form.", "example": "Startują."}], "past": [{"person": "Ja (M)", "form": "Startowałem", "ending": "", "stem": "Startowałem", "rule": "Match the person and gender.", "example": "Startowałem."}, {"person": "Ja (F)", "form": "Startowałam", "ending": "", "stem": "Startowałam", "rule": "Match the person and gender.", "example": "Startowałam."}, {"person": "Ty (M)", "form": "Startowałeś", "ending": "", "stem": "Startowałeś", "rule": "Match the person and gender.", "example": "Startowałeś."}, {"person": "Ty (F)", "form": "Startowałaś", "ending": "", "stem": "Startowałaś", "rule": "Match the person and gender.", "example": "Startowałaś."}, {"person": "On", "form": "Startował", "ending": "", "stem": "Startował", "rule": "Match the person and gender.", "example": "Startował."}, {"person": "Ona", "form": "Startowała", "ending": "", "stem": "Startowała", "rule": "Match the person and gender.", "example": "Startowała."}, {"person": "Oni", "form": "Startowali", "ending": "", "stem": "Startowali", "rule": "Match the person and gender.", "example": "Startowali."}, {"person": "One", "form": "Startowały", "ending": "", "stem": "Startowały", "rule": "Match the person and gender.", "example": "Startowały."}], "future": [{"person": "Ja", "form": "Będę startować", "ending": "", "stem": "Będę startować", "rule": "Imperfective future: być + infinitive.", "example": "Będę startować."}, {"person": "Ty", "form": "Będziesz startować", "ending": "", "stem": "Będziesz startować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz startować."}, {"person": "On/Ona", "form": "Będzie startować", "ending": "", "stem": "Będzie startować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie startować."}, {"person": "My", "form": "Będziemy startować", "ending": "", "stem": "Będziemy startować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy startować."}, {"person": "Wy", "form": "Będziecie startować", "ending": "", "stem": "Będziecie startować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie startować."}, {"person": "Oni/One", "form": "Będą startować", "ending": "", "stem": "Będą startować", "rule": "Imperfective future: być + infinitive.", "example": "Będą startować."}, {"person": "Ja (pf)", "form": "Wystartuję", "ending": "", "stem": "Wystartuję", "rule": "Perfective future: completed action.", "example": "Wystartuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Akceptować", "perfective": "Zaakceptować", "translation": "to accept", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Akceptuję", "ending": "", "stem": "Akceptuję", "rule": "Learn the complete present form.", "example": "Akceptuję."}, {"person": "Ty", "form": "Akceptujesz", "ending": "", "stem": "Akceptujesz", "rule": "Learn the complete present form.", "example": "Akceptujesz."}, {"person": "On/Ona", "form": "Akceptuje", "ending": "", "stem": "Akceptuje", "rule": "Learn the complete present form.", "example": "Akceptuje."}, {"person": "My", "form": "Akceptujemy", "ending": "", "stem": "Akceptujemy", "rule": "Learn the complete present form.", "example": "Akceptujemy."}, {"person": "Wy", "form": "Akceptujecie", "ending": "", "stem": "Akceptujecie", "rule": "Learn the complete present form.", "example": "Akceptujecie."}, {"person": "Oni/One", "form": "Akceptują", "ending": "", "stem": "Akceptują", "rule": "Learn the complete present form.", "example": "Akceptują."}], "past": [{"person": "Ja (M)", "form": "Akceptowałem", "ending": "", "stem": "Akceptowałem", "rule": "Match the person and gender.", "example": "Akceptowałem."}, {"person": "Ja (F)", "form": "Akceptowałam", "ending": "", "stem": "Akceptowałam", "rule": "Match the person and gender.", "example": "Akceptowałam."}, {"person": "Ty (M)", "form": "Akceptowałeś", "ending": "", "stem": "Akceptowałeś", "rule": "Match the person and gender.", "example": "Akceptowałeś."}, {"person": "Ty (F)", "form": "Akceptowałaś", "ending": "", "stem": "Akceptowałaś", "rule": "Match the person and gender.", "example": "Akceptowałaś."}, {"person": "On", "form": "Akceptował", "ending": "", "stem": "Akceptował", "rule": "Match the person and gender.", "example": "Akceptował."}, {"person": "Ona", "form": "Akceptowała", "ending": "", "stem": "Akceptowała", "rule": "Match the person and gender.", "example": "Akceptowała."}, {"person": "Oni", "form": "Akceptowali", "ending": "", "stem": "Akceptowali", "rule": "Match the person and gender.", "example": "Akceptowali."}, {"person": "One", "form": "Akceptowały", "ending": "", "stem": "Akceptowały", "rule": "Match the person and gender.", "example": "Akceptowały."}], "future": [{"person": "Ja", "form": "Będę akceptować", "ending": "", "stem": "Będę akceptować", "rule": "Imperfective future: być + infinitive.", "example": "Będę akceptować."}, {"person": "Ty", "form": "Będziesz akceptować", "ending": "", "stem": "Będziesz akceptować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz akceptować."}, {"person": "On/Ona", "form": "Będzie akceptować", "ending": "", "stem": "Będzie akceptować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie akceptować."}, {"person": "My", "form": "Będziemy akceptować", "ending": "", "stem": "Będziemy akceptować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy akceptować."}, {"person": "Wy", "form": "Będziecie akceptować", "ending": "", "stem": "Będziecie akceptować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie akceptować."}, {"person": "Oni/One", "form": "Będą akceptować", "ending": "", "stem": "Będą akceptować", "rule": "Imperfective future: być + infinitive.", "example": "Będą akceptować."}, {"person": "Ja (pf)", "form": "Zaakceptuję", "ending": "", "stem": "Zaakceptuję", "rule": "Perfective future: completed action.", "example": "Zaakceptuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Kontaktować się", "perfective": "Skontaktować się", "translation": "to contact", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Kontaktuję się", "ending": "", "stem": "Kontaktuję się", "rule": "Learn the complete present form.", "example": "Kontaktuję się."}, {"person": "Ty", "form": "Kontaktujesz się", "ending": "", "stem": "Kontaktujesz się", "rule": "Learn the complete present form.", "example": "Kontaktujesz się."}, {"person": "On/Ona", "form": "Kontaktuje się", "ending": "", "stem": "Kontaktuje się", "rule": "Learn the complete present form.", "example": "Kontaktuje się."}, {"person": "My", "form": "Kontaktujemy się", "ending": "", "stem": "Kontaktujemy się", "rule": "Learn the complete present form.", "example": "Kontaktujemy się."}, {"person": "Wy", "form": "Kontaktujecie się", "ending": "", "stem": "Kontaktujecie się", "rule": "Learn the complete present form.", "example": "Kontaktujecie się."}, {"person": "Oni/One", "form": "Kontaktują się", "ending": "", "stem": "Kontaktują się", "rule": "Learn the complete present form.", "example": "Kontaktują się."}], "past": [{"person": "Ja (M)", "form": "Kontaktowałem się", "ending": "", "stem": "Kontaktowałem się", "rule": "Match the person and gender.", "example": "Kontaktowałem się."}, {"person": "Ja (F)", "form": "Kontaktowałam się", "ending": "", "stem": "Kontaktowałam się", "rule": "Match the person and gender.", "example": "Kontaktowałam się."}, {"person": "Ty (M)", "form": "Kontaktowałeś się", "ending": "", "stem": "Kontaktowałeś się", "rule": "Match the person and gender.", "example": "Kontaktowałeś się."}, {"person": "Ty (F)", "form": "Kontaktowałaś się", "ending": "", "stem": "Kontaktowałaś się", "rule": "Match the person and gender.", "example": "Kontaktowałaś się."}, {"person": "On", "form": "Kontaktował się", "ending": "", "stem": "Kontaktował się", "rule": "Match the person and gender.", "example": "Kontaktował się."}, {"person": "Ona", "form": "Kontaktowała się", "ending": "", "stem": "Kontaktowała się", "rule": "Match the person and gender.", "example": "Kontaktowała się."}, {"person": "Oni", "form": "Kontaktowali się", "ending": "", "stem": "Kontaktowali się", "rule": "Match the person and gender.", "example": "Kontaktowali się."}, {"person": "One", "form": "Kontaktowały się", "ending": "", "stem": "Kontaktowały się", "rule": "Match the person and gender.", "example": "Kontaktowały się."}], "future": [{"person": "Ja", "form": "Będę kontaktować się", "ending": "", "stem": "Będę kontaktować się", "rule": "Imperfective future: być + infinitive.", "example": "Będę kontaktować się."}, {"person": "Ty", "form": "Będziesz kontaktować się", "ending": "", "stem": "Będziesz kontaktować się", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz kontaktować się."}, {"person": "On/Ona", "form": "Będzie kontaktować się", "ending": "", "stem": "Będzie kontaktować się", "rule": "Imperfective future: być + infinitive.", "example": "Będzie kontaktować się."}, {"person": "My", "form": "Będziemy kontaktować się", "ending": "", "stem": "Będziemy kontaktować się", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy kontaktować się."}, {"person": "Wy", "form": "Będziecie kontaktować się", "ending": "", "stem": "Będziecie kontaktować się", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie kontaktować się."}, {"person": "Oni/One", "form": "Będą kontaktować się", "ending": "", "stem": "Będą kontaktować się", "rule": "Imperfective future: być + infinitive.", "example": "Będą kontaktować się."}, {"person": "Ja (pf)", "form": "Skontaktuję się", "ending": "", "stem": "Skontaktuję się", "rule": "Perfective future: completed action.", "example": "Skontaktuję się."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Negocjować", "perfective": "Wynegocjować", "translation": "to negotiate", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Negocjuję", "ending": "", "stem": "Negocjuję", "rule": "Learn the complete present form.", "example": "Negocjuję."}, {"person": "Ty", "form": "Negocjujesz", "ending": "", "stem": "Negocjujesz", "rule": "Learn the complete present form.", "example": "Negocjujesz."}, {"person": "On/Ona", "form": "Negocjuje", "ending": "", "stem": "Negocjuje", "rule": "Learn the complete present form.", "example": "Negocjuje."}, {"person": "My", "form": "Negocjujemy", "ending": "", "stem": "Negocjujemy", "rule": "Learn the complete present form.", "example": "Negocjujemy."}, {"person": "Wy", "form": "Negocjujecie", "ending": "", "stem": "Negocjujecie", "rule": "Learn the complete present form.", "example": "Negocjujecie."}, {"person": "Oni/One", "form": "Negocjują", "ending": "", "stem": "Negocjują", "rule": "Learn the complete present form.", "example": "Negocjują."}], "past": [{"person": "Ja (M)", "form": "Negocjowałem", "ending": "", "stem": "Negocjowałem", "rule": "Match the person and gender.", "example": "Negocjowałem."}, {"person": "Ja (F)", "form": "Negocjowałam", "ending": "", "stem": "Negocjowałam", "rule": "Match the person and gender.", "example": "Negocjowałam."}, {"person": "Ty (M)", "form": "Negocjowałeś", "ending": "", "stem": "Negocjowałeś", "rule": "Match the person and gender.", "example": "Negocjowałeś."}, {"person": "Ty (F)", "form": "Negocjowałaś", "ending": "", "stem": "Negocjowałaś", "rule": "Match the person and gender.", "example": "Negocjowałaś."}, {"person": "On", "form": "Negocjował", "ending": "", "stem": "Negocjował", "rule": "Match the person and gender.", "example": "Negocjował."}, {"person": "Ona", "form": "Negocjowała", "ending": "", "stem": "Negocjowała", "rule": "Match the person and gender.", "example": "Negocjowała."}, {"person": "Oni", "form": "Negocjowali", "ending": "", "stem": "Negocjowali", "rule": "Match the person and gender.", "example": "Negocjowali."}, {"person": "One", "form": "Negocjowały", "ending": "", "stem": "Negocjowały", "rule": "Match the person and gender.", "example": "Negocjowały."}], "future": [{"person": "Ja", "form": "Będę negocjować", "ending": "", "stem": "Będę negocjować", "rule": "Imperfective future: być + infinitive.", "example": "Będę negocjować."}, {"person": "Ty", "form": "Będziesz negocjować", "ending": "", "stem": "Będziesz negocjować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz negocjować."}, {"person": "On/Ona", "form": "Będzie negocjować", "ending": "", "stem": "Będzie negocjować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie negocjować."}, {"person": "My", "form": "Będziemy negocjować", "ending": "", "stem": "Będziemy negocjować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy negocjować."}, {"person": "Wy", "form": "Będziecie negocjować", "ending": "", "stem": "Będziecie negocjować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie negocjować."}, {"person": "Oni/One", "form": "Będą negocjować", "ending": "", "stem": "Będą negocjować", "rule": "Imperfective future: być + infinitive.", "example": "Będą negocjować."}, {"person": "Ja (pf)", "form": "Wynegocjuję", "ending": "", "stem": "Wynegocjuję", "rule": "Perfective future: completed action.", "example": "Wynegocjuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Realizować", "perfective": "Zrealizować", "translation": "to carry out", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Realizuję", "ending": "", "stem": "Realizuję", "rule": "Learn the complete present form.", "example": "Realizuję."}, {"person": "Ty", "form": "Realizujesz", "ending": "", "stem": "Realizujesz", "rule": "Learn the complete present form.", "example": "Realizujesz."}, {"person": "On/Ona", "form": "Realizuje", "ending": "", "stem": "Realizuje", "rule": "Learn the complete present form.", "example": "Realizuje."}, {"person": "My", "form": "Realizujemy", "ending": "", "stem": "Realizujemy", "rule": "Learn the complete present form.", "example": "Realizujemy."}, {"person": "Wy", "form": "Realizujecie", "ending": "", "stem": "Realizujecie", "rule": "Learn the complete present form.", "example": "Realizujecie."}, {"person": "Oni/One", "form": "Realizują", "ending": "", "stem": "Realizują", "rule": "Learn the complete present form.", "example": "Realizują."}], "past": [{"person": "Ja (M)", "form": "Realizowałem", "ending": "", "stem": "Realizowałem", "rule": "Match the person and gender.", "example": "Realizowałem."}, {"person": "Ja (F)", "form": "Realizowałam", "ending": "", "stem": "Realizowałam", "rule": "Match the person and gender.", "example": "Realizowałam."}, {"person": "Ty (M)", "form": "Realizowałeś", "ending": "", "stem": "Realizowałeś", "rule": "Match the person and gender.", "example": "Realizowałeś."}, {"person": "Ty (F)", "form": "Realizowałaś", "ending": "", "stem": "Realizowałaś", "rule": "Match the person and gender.", "example": "Realizowałaś."}, {"person": "On", "form": "Realizował", "ending": "", "stem": "Realizował", "rule": "Match the person and gender.", "example": "Realizował."}, {"person": "Ona", "form": "Realizowała", "ending": "", "stem": "Realizowała", "rule": "Match the person and gender.", "example": "Realizowała."}, {"person": "Oni", "form": "Realizowali", "ending": "", "stem": "Realizowali", "rule": "Match the person and gender.", "example": "Realizowali."}, {"person": "One", "form": "Realizowały", "ending": "", "stem": "Realizowały", "rule": "Match the person and gender.", "example": "Realizowały."}], "future": [{"person": "Ja", "form": "Będę realizować", "ending": "", "stem": "Będę realizować", "rule": "Imperfective future: być + infinitive.", "example": "Będę realizować."}, {"person": "Ty", "form": "Będziesz realizować", "ending": "", "stem": "Będziesz realizować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz realizować."}, {"person": "On/Ona", "form": "Będzie realizować", "ending": "", "stem": "Będzie realizować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie realizować."}, {"person": "My", "form": "Będziemy realizować", "ending": "", "stem": "Będziemy realizować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy realizować."}, {"person": "Wy", "form": "Będziecie realizować", "ending": "", "stem": "Będziecie realizować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie realizować."}, {"person": "Oni/One", "form": "Będą realizować", "ending": "", "stem": "Będą realizować", "rule": "Imperfective future: być + infinitive.", "example": "Będą realizować."}, {"person": "Ja (pf)", "form": "Zrealizuję", "ending": "", "stem": "Zrealizuję", "rule": "Perfective future: completed action.", "example": "Zrealizuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Kontrolować", "perfective": "Skontrolować", "translation": "to inspect", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Kontroluję", "ending": "", "stem": "Kontroluję", "rule": "Learn the complete present form.", "example": "Kontroluję."}, {"person": "Ty", "form": "Kontrolujesz", "ending": "", "stem": "Kontrolujesz", "rule": "Learn the complete present form.", "example": "Kontrolujesz."}, {"person": "On/Ona", "form": "Kontroluje", "ending": "", "stem": "Kontroluje", "rule": "Learn the complete present form.", "example": "Kontroluje."}, {"person": "My", "form": "Kontrolujemy", "ending": "", "stem": "Kontrolujemy", "rule": "Learn the complete present form.", "example": "Kontrolujemy."}, {"person": "Wy", "form": "Kontrolujecie", "ending": "", "stem": "Kontrolujecie", "rule": "Learn the complete present form.", "example": "Kontrolujecie."}, {"person": "Oni/One", "form": "Kontrolują", "ending": "", "stem": "Kontrolują", "rule": "Learn the complete present form.", "example": "Kontrolują."}], "past": [{"person": "Ja (M)", "form": "Kontrolowałem", "ending": "", "stem": "Kontrolowałem", "rule": "Match the person and gender.", "example": "Kontrolowałem."}, {"person": "Ja (F)", "form": "Kontrolowałam", "ending": "", "stem": "Kontrolowałam", "rule": "Match the person and gender.", "example": "Kontrolowałam."}, {"person": "Ty (M)", "form": "Kontrolowałeś", "ending": "", "stem": "Kontrolowałeś", "rule": "Match the person and gender.", "example": "Kontrolowałeś."}, {"person": "Ty (F)", "form": "Kontrolowałaś", "ending": "", "stem": "Kontrolowałaś", "rule": "Match the person and gender.", "example": "Kontrolowałaś."}, {"person": "On", "form": "Kontrolował", "ending": "", "stem": "Kontrolował", "rule": "Match the person and gender.", "example": "Kontrolował."}, {"person": "Ona", "form": "Kontrolowała", "ending": "", "stem": "Kontrolowała", "rule": "Match the person and gender.", "example": "Kontrolowała."}, {"person": "Oni", "form": "Kontrolowali", "ending": "", "stem": "Kontrolowali", "rule": "Match the person and gender.", "example": "Kontrolowali."}, {"person": "One", "form": "Kontrolowały", "ending": "", "stem": "Kontrolowały", "rule": "Match the person and gender.", "example": "Kontrolowały."}], "future": [{"person": "Ja", "form": "Będę kontrolować", "ending": "", "stem": "Będę kontrolować", "rule": "Imperfective future: być + infinitive.", "example": "Będę kontrolować."}, {"person": "Ty", "form": "Będziesz kontrolować", "ending": "", "stem": "Będziesz kontrolować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz kontrolować."}, {"person": "On/Ona", "form": "Będzie kontrolować", "ending": "", "stem": "Będzie kontrolować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie kontrolować."}, {"person": "My", "form": "Będziemy kontrolować", "ending": "", "stem": "Będziemy kontrolować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy kontrolować."}, {"person": "Wy", "form": "Będziecie kontrolować", "ending": "", "stem": "Będziecie kontrolować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie kontrolować."}, {"person": "Oni/One", "form": "Będą kontrolować", "ending": "", "stem": "Będą kontrolować", "rule": "Imperfective future: być + infinitive.", "example": "Będą kontrolować."}, {"person": "Ja (pf)", "form": "Skontroluję", "ending": "", "stem": "Skontroluję", "rule": "Perfective future: completed action.", "example": "Skontroluję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Segregować", "perfective": "Posegregować", "translation": "to sort", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Segreguję", "ending": "", "stem": "Segreguję", "rule": "Learn the complete present form.", "example": "Segreguję."}, {"person": "Ty", "form": "Segregujesz", "ending": "", "stem": "Segregujesz", "rule": "Learn the complete present form.", "example": "Segregujesz."}, {"person": "On/Ona", "form": "Segreguje", "ending": "", "stem": "Segreguje", "rule": "Learn the complete present form.", "example": "Segreguje."}, {"person": "My", "form": "Segregujemy", "ending": "", "stem": "Segregujemy", "rule": "Learn the complete present form.", "example": "Segregujemy."}, {"person": "Wy", "form": "Segregujecie", "ending": "", "stem": "Segregujecie", "rule": "Learn the complete present form.", "example": "Segregujecie."}, {"person": "Oni/One", "form": "Segregują", "ending": "", "stem": "Segregują", "rule": "Learn the complete present form.", "example": "Segregują."}], "past": [{"person": "Ja (M)", "form": "Segregowałem", "ending": "", "stem": "Segregowałem", "rule": "Match the person and gender.", "example": "Segregowałem."}, {"person": "Ja (F)", "form": "Segregowałam", "ending": "", "stem": "Segregowałam", "rule": "Match the person and gender.", "example": "Segregowałam."}, {"person": "Ty (M)", "form": "Segregowałeś", "ending": "", "stem": "Segregowałeś", "rule": "Match the person and gender.", "example": "Segregowałeś."}, {"person": "Ty (F)", "form": "Segregowałaś", "ending": "", "stem": "Segregowałaś", "rule": "Match the person and gender.", "example": "Segregowałaś."}, {"person": "On", "form": "Segregował", "ending": "", "stem": "Segregował", "rule": "Match the person and gender.", "example": "Segregował."}, {"person": "Ona", "form": "Segregowała", "ending": "", "stem": "Segregowała", "rule": "Match the person and gender.", "example": "Segregowała."}, {"person": "Oni", "form": "Segregowali", "ending": "", "stem": "Segregowali", "rule": "Match the person and gender.", "example": "Segregowali."}, {"person": "One", "form": "Segregowały", "ending": "", "stem": "Segregowały", "rule": "Match the person and gender.", "example": "Segregowały."}], "future": [{"person": "Ja", "form": "Będę segregować", "ending": "", "stem": "Będę segregować", "rule": "Imperfective future: być + infinitive.", "example": "Będę segregować."}, {"person": "Ty", "form": "Będziesz segregować", "ending": "", "stem": "Będziesz segregować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz segregować."}, {"person": "On/Ona", "form": "Będzie segregować", "ending": "", "stem": "Będzie segregować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie segregować."}, {"person": "My", "form": "Będziemy segregować", "ending": "", "stem": "Będziemy segregować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy segregować."}, {"person": "Wy", "form": "Będziecie segregować", "ending": "", "stem": "Będziecie segregować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie segregować."}, {"person": "Oni/One", "form": "Będą segregować", "ending": "", "stem": "Będą segregować", "rule": "Imperfective future: być + infinitive.", "example": "Będą segregować."}, {"person": "Ja (pf)", "form": "Posegreguję", "ending": "", "stem": "Posegreguję", "rule": "Perfective future: completed action.", "example": "Posegreguję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Ratować", "perfective": "Uratować", "translation": "to rescue", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Ratuję", "ending": "", "stem": "Ratuję", "rule": "Learn the complete present form.", "example": "Ratuję."}, {"person": "Ty", "form": "Ratujesz", "ending": "", "stem": "Ratujesz", "rule": "Learn the complete present form.", "example": "Ratujesz."}, {"person": "On/Ona", "form": "Ratuje", "ending": "", "stem": "Ratuje", "rule": "Learn the complete present form.", "example": "Ratuje."}, {"person": "My", "form": "Ratujemy", "ending": "", "stem": "Ratujemy", "rule": "Learn the complete present form.", "example": "Ratujemy."}, {"person": "Wy", "form": "Ratujecie", "ending": "", "stem": "Ratujecie", "rule": "Learn the complete present form.", "example": "Ratujecie."}, {"person": "Oni/One", "form": "Ratują", "ending": "", "stem": "Ratują", "rule": "Learn the complete present form.", "example": "Ratują."}], "past": [{"person": "Ja (M)", "form": "Ratowałem", "ending": "", "stem": "Ratowałem", "rule": "Match the person and gender.", "example": "Ratowałem."}, {"person": "Ja (F)", "form": "Ratowałam", "ending": "", "stem": "Ratowałam", "rule": "Match the person and gender.", "example": "Ratowałam."}, {"person": "Ty (M)", "form": "Ratowałeś", "ending": "", "stem": "Ratowałeś", "rule": "Match the person and gender.", "example": "Ratowałeś."}, {"person": "Ty (F)", "form": "Ratowałaś", "ending": "", "stem": "Ratowałaś", "rule": "Match the person and gender.", "example": "Ratowałaś."}, {"person": "On", "form": "Ratował", "ending": "", "stem": "Ratował", "rule": "Match the person and gender.", "example": "Ratował."}, {"person": "Ona", "form": "Ratowała", "ending": "", "stem": "Ratowała", "rule": "Match the person and gender.", "example": "Ratowała."}, {"person": "Oni", "form": "Ratowali", "ending": "", "stem": "Ratowali", "rule": "Match the person and gender.", "example": "Ratowali."}, {"person": "One", "form": "Ratowały", "ending": "", "stem": "Ratowały", "rule": "Match the person and gender.", "example": "Ratowały."}], "future": [{"person": "Ja", "form": "Będę ratować", "ending": "", "stem": "Będę ratować", "rule": "Imperfective future: być + infinitive.", "example": "Będę ratować."}, {"person": "Ty", "form": "Będziesz ratować", "ending": "", "stem": "Będziesz ratować", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz ratować."}, {"person": "On/Ona", "form": "Będzie ratować", "ending": "", "stem": "Będzie ratować", "rule": "Imperfective future: być + infinitive.", "example": "Będzie ratować."}, {"person": "My", "form": "Będziemy ratować", "ending": "", "stem": "Będziemy ratować", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy ratować."}, {"person": "Wy", "form": "Będziecie ratować", "ending": "", "stem": "Będziecie ratować", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie ratować."}, {"person": "Oni/One", "form": "Będą ratować", "ending": "", "stem": "Będą ratować", "rule": "Imperfective future: być + infinitive.", "example": "Będą ratować."}, {"person": "Ja (pf)", "form": "Uratuję", "ending": "", "stem": "Uratuję", "rule": "Perfective future: completed action.", "example": "Uratuję."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["group-e"].verbs.push({"infinitive": "Opiekować się", "perfective": "Zaopiekować się", "translation": "to care for", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Opiekuję się", "ending": "", "stem": "Opiekuję się", "rule": "Learn the complete present form.", "example": "Opiekuję się."}, {"person": "Ty", "form": "Opiekujesz się", "ending": "", "stem": "Opiekujesz się", "rule": "Learn the complete present form.", "example": "Opiekujesz się."}, {"person": "On/Ona", "form": "Opiekuje się", "ending": "", "stem": "Opiekuje się", "rule": "Learn the complete present form.", "example": "Opiekuje się."}, {"person": "My", "form": "Opiekujemy się", "ending": "", "stem": "Opiekujemy się", "rule": "Learn the complete present form.", "example": "Opiekujemy się."}, {"person": "Wy", "form": "Opiekujecie się", "ending": "", "stem": "Opiekujecie się", "rule": "Learn the complete present form.", "example": "Opiekujecie się."}, {"person": "Oni/One", "form": "Opiekują się", "ending": "", "stem": "Opiekują się", "rule": "Learn the complete present form.", "example": "Opiekują się."}], "past": [{"person": "Ja (M)", "form": "Opiekowałem się", "ending": "", "stem": "Opiekowałem się", "rule": "Match the person and gender.", "example": "Opiekowałem się."}, {"person": "Ja (F)", "form": "Opiekowałam się", "ending": "", "stem": "Opiekowałam się", "rule": "Match the person and gender.", "example": "Opiekowałam się."}, {"person": "Ty (M)", "form": "Opiekowałeś się", "ending": "", "stem": "Opiekowałeś się", "rule": "Match the person and gender.", "example": "Opiekowałeś się."}, {"person": "Ty (F)", "form": "Opiekowałaś się", "ending": "", "stem": "Opiekowałaś się", "rule": "Match the person and gender.", "example": "Opiekowałaś się."}, {"person": "On", "form": "Opiekował się", "ending": "", "stem": "Opiekował się", "rule": "Match the person and gender.", "example": "Opiekował się."}, {"person": "Ona", "form": "Opiekowała się", "ending": "", "stem": "Opiekowała się", "rule": "Match the person and gender.", "example": "Opiekowała się."}, {"person": "Oni", "form": "Opiekowali się", "ending": "", "stem": "Opiekowali się", "rule": "Match the person and gender.", "example": "Opiekowali się."}, {"person": "One", "form": "Opiekowały się", "ending": "", "stem": "Opiekowały się", "rule": "Match the person and gender.", "example": "Opiekowały się."}], "future": [{"person": "Ja", "form": "Będę opiekować się", "ending": "", "stem": "Będę opiekować się", "rule": "Imperfective future: być + infinitive.", "example": "Będę opiekować się."}, {"person": "Ty", "form": "Będziesz opiekować się", "ending": "", "stem": "Będziesz opiekować się", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz opiekować się."}, {"person": "On/Ona", "form": "Będzie opiekować się", "ending": "", "stem": "Będzie opiekować się", "rule": "Imperfective future: być + infinitive.", "example": "Będzie opiekować się."}, {"person": "My", "form": "Będziemy opiekować się", "ending": "", "stem": "Będziemy opiekować się", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy opiekować się."}, {"person": "Wy", "form": "Będziecie opiekować się", "ending": "", "stem": "Będziecie opiekować się", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie opiekować się."}, {"person": "Oni/One", "form": "Będą opiekować się", "ending": "", "stem": "Będą opiekować się", "rule": "Imperfective future: być + infinitive.", "example": "Będą opiekować się."}, {"person": "Ja (pf)", "form": "Zaopiekuję się", "ending": "", "stem": "Zaopiekuję się", "rule": "Perfective future: completed action.", "example": "Zaopiekuję się."}], "tips": "Choose one form and use it in a real sentence."});
CONJUGATION_DATA["irregular"].verbs.push({"infinitive": "Jechać", "perfective": "Pojechać", "translation": "to travel by vehicle", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Jadę", "ending": "", "stem": "Jadę", "rule": "Learn the whole form.", "example": "Jadę."}, {"person": "Ty", "form": "Jedziesz", "ending": "", "stem": "Jedziesz", "rule": "Learn the whole form.", "example": "Jedziesz."}, {"person": "On/Ona", "form": "Jedzie", "ending": "", "stem": "Jedzie", "rule": "Learn the whole form.", "example": "Jedzie."}, {"person": "My", "form": "Jedziemy", "ending": "", "stem": "Jedziemy", "rule": "Learn the whole form.", "example": "Jedziemy."}, {"person": "Wy", "form": "Jedziecie", "ending": "", "stem": "Jedziecie", "rule": "Learn the whole form.", "example": "Jedziecie."}, {"person": "Oni/One", "form": "Jadą", "ending": "", "stem": "Jadą", "rule": "Learn the whole form.", "example": "Jadą."}], "past": [{"person": "Ja (M)", "form": "Jechałem", "ending": "", "stem": "Jechałem", "rule": "Match person and gender.", "example": "Jechałem."}, {"person": "Ja (F)", "form": "Jechałam", "ending": "", "stem": "Jechałam", "rule": "Match person and gender.", "example": "Jechałam."}, {"person": "Ty (M)", "form": "Jechałeś", "ending": "", "stem": "Jechałeś", "rule": "Match person and gender.", "example": "Jechałeś."}, {"person": "Ty (F)", "form": "Jechałaś", "ending": "", "stem": "Jechałaś", "rule": "Match person and gender.", "example": "Jechałaś."}, {"person": "On", "form": "Jechał", "ending": "", "stem": "Jechał", "rule": "Match person and gender.", "example": "Jechał."}, {"person": "Ona", "form": "Jechała", "ending": "", "stem": "Jechała", "rule": "Match person and gender.", "example": "Jechała."}, {"person": "Oni", "form": "Jechali", "ending": "", "stem": "Jechali", "rule": "Match person and gender.", "example": "Jechali."}, {"person": "One", "form": "Jechały", "ending": "", "stem": "Jechały", "rule": "Match person and gender.", "example": "Jechały."}], "future": [{"person": "Ja", "form": "Będę jechać", "ending": "", "stem": "Będę jechać", "rule": "Imperfective future: być + infinitive.", "example": "Będę jechać."}, {"person": "Ty", "form": "Będziesz jechać", "ending": "", "stem": "Będziesz jechać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz jechać."}, {"person": "On/Ona", "form": "Będzie jechać", "ending": "", "stem": "Będzie jechać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie jechać."}, {"person": "My", "form": "Będziemy jechać", "ending": "", "stem": "Będziemy jechać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy jechać."}, {"person": "Wy", "form": "Będziecie jechać", "ending": "", "stem": "Będziecie jechać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie jechać."}, {"person": "Oni/One", "form": "Będą jechać", "ending": "", "stem": "Będą jechać", "rule": "Imperfective future: być + infinitive.", "example": "Będą jechać."}, {"person": "Ja (pf)", "form": "Pojadę", "ending": "", "stem": "Pojadę", "rule": "Perfective future.", "example": "Pojadę."}], "tips": "Practise one tense at a time."});
CONJUGATION_DATA["irregular"].verbs.push({"infinitive": "Jeździć", "perfective": "—", "translation": "to travel regularly", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Jeżdżę", "ending": "", "stem": "Jeżdżę", "rule": "Learn the whole form.", "example": "Jeżdżę."}, {"person": "Ty", "form": "Jeździsz", "ending": "", "stem": "Jeździsz", "rule": "Learn the whole form.", "example": "Jeździsz."}, {"person": "On/Ona", "form": "Jeździ", "ending": "", "stem": "Jeździ", "rule": "Learn the whole form.", "example": "Jeździ."}, {"person": "My", "form": "Jeździmy", "ending": "", "stem": "Jeździmy", "rule": "Learn the whole form.", "example": "Jeździmy."}, {"person": "Wy", "form": "Jeździcie", "ending": "", "stem": "Jeździcie", "rule": "Learn the whole form.", "example": "Jeździcie."}, {"person": "Oni/One", "form": "Jeżdżą", "ending": "", "stem": "Jeżdżą", "rule": "Learn the whole form.", "example": "Jeżdżą."}], "past": [{"person": "Ja (M)", "form": "Jeździłem", "ending": "", "stem": "Jeździłem", "rule": "Match person and gender.", "example": "Jeździłem."}, {"person": "Ja (F)", "form": "Jeździłam", "ending": "", "stem": "Jeździłam", "rule": "Match person and gender.", "example": "Jeździłam."}, {"person": "Ty (M)", "form": "Jeździłeś", "ending": "", "stem": "Jeździłeś", "rule": "Match person and gender.", "example": "Jeździłeś."}, {"person": "Ty (F)", "form": "Jeździłaś", "ending": "", "stem": "Jeździłaś", "rule": "Match person and gender.", "example": "Jeździłaś."}, {"person": "On", "form": "Jeździł", "ending": "", "stem": "Jeździł", "rule": "Match person and gender.", "example": "Jeździł."}, {"person": "Ona", "form": "Jeździła", "ending": "", "stem": "Jeździła", "rule": "Match person and gender.", "example": "Jeździła."}, {"person": "Oni", "form": "Jeździli", "ending": "", "stem": "Jeździli", "rule": "Match person and gender.", "example": "Jeździli."}, {"person": "One", "form": "Jeździły", "ending": "", "stem": "Jeździły", "rule": "Match person and gender.", "example": "Jeździły."}], "future": [{"person": "Ja", "form": "Będę jeździć", "ending": "", "stem": "Będę jeździć", "rule": "Imperfective future: być + infinitive.", "example": "Będę jeździć."}, {"person": "Ty", "form": "Będziesz jeździć", "ending": "", "stem": "Będziesz jeździć", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz jeździć."}, {"person": "On/Ona", "form": "Będzie jeździć", "ending": "", "stem": "Będzie jeździć", "rule": "Imperfective future: być + infinitive.", "example": "Będzie jeździć."}, {"person": "My", "form": "Będziemy jeździć", "ending": "", "stem": "Będziemy jeździć", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy jeździć."}, {"person": "Wy", "form": "Będziecie jeździć", "ending": "", "stem": "Będziecie jeździć", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie jeździć."}, {"person": "Oni/One", "form": "Będą jeździć", "ending": "", "stem": "Będą jeździć", "rule": "Imperfective future: być + infinitive.", "example": "Będą jeździć."}], "tips": "Practise one tense at a time."});
CONJUGATION_DATA["irregular"].verbs.push({"infinitive": "Nosić", "perfective": "—", "translation": "to carry or wear", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Noszę", "ending": "", "stem": "Noszę", "rule": "Learn the whole form.", "example": "Noszę."}, {"person": "Ty", "form": "Nosisz", "ending": "", "stem": "Nosisz", "rule": "Learn the whole form.", "example": "Nosisz."}, {"person": "On/Ona", "form": "Nosi", "ending": "", "stem": "Nosi", "rule": "Learn the whole form.", "example": "Nosi."}, {"person": "My", "form": "Nosimy", "ending": "", "stem": "Nosimy", "rule": "Learn the whole form.", "example": "Nosimy."}, {"person": "Wy", "form": "Nosicie", "ending": "", "stem": "Nosicie", "rule": "Learn the whole form.", "example": "Nosicie."}, {"person": "Oni/One", "form": "Noszą", "ending": "", "stem": "Noszą", "rule": "Learn the whole form.", "example": "Noszą."}], "past": [{"person": "Ja (M)", "form": "Nosiłem", "ending": "", "stem": "Nosiłem", "rule": "Match person and gender.", "example": "Nosiłem."}, {"person": "Ja (F)", "form": "Nosiłam", "ending": "", "stem": "Nosiłam", "rule": "Match person and gender.", "example": "Nosiłam."}, {"person": "Ty (M)", "form": "Nosiłeś", "ending": "", "stem": "Nosiłeś", "rule": "Match person and gender.", "example": "Nosiłeś."}, {"person": "Ty (F)", "form": "Nosiłaś", "ending": "", "stem": "Nosiłaś", "rule": "Match person and gender.", "example": "Nosiłaś."}, {"person": "On", "form": "Nosił", "ending": "", "stem": "Nosił", "rule": "Match person and gender.", "example": "Nosił."}, {"person": "Ona", "form": "Nosiła", "ending": "", "stem": "Nosiła", "rule": "Match person and gender.", "example": "Nosiła."}, {"person": "Oni", "form": "Nosili", "ending": "", "stem": "Nosili", "rule": "Match person and gender.", "example": "Nosili."}, {"person": "One", "form": "Nosiły", "ending": "", "stem": "Nosiły", "rule": "Match person and gender.", "example": "Nosiły."}], "future": [{"person": "Ja", "form": "Będę nosić", "ending": "", "stem": "Będę nosić", "rule": "Imperfective future: być + infinitive.", "example": "Będę nosić."}, {"person": "Ty", "form": "Będziesz nosić", "ending": "", "stem": "Będziesz nosić", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz nosić."}, {"person": "On/Ona", "form": "Będzie nosić", "ending": "", "stem": "Będzie nosić", "rule": "Imperfective future: być + infinitive.", "example": "Będzie nosić."}, {"person": "My", "form": "Będziemy nosić", "ending": "", "stem": "Będziemy nosić", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy nosić."}, {"person": "Wy", "form": "Będziecie nosić", "ending": "", "stem": "Będziecie nosić", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie nosić."}, {"person": "Oni/One", "form": "Będą nosić", "ending": "", "stem": "Będą nosić", "rule": "Imperfective future: być + infinitive.", "example": "Będą nosić."}], "tips": "Practise one tense at a time."});
CONJUGATION_DATA["irregular"].verbs.push({"infinitive": "Tracić", "perfective": "Stracić", "translation": "to lose", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Tracę", "ending": "", "stem": "Tracę", "rule": "Learn the whole form.", "example": "Tracę."}, {"person": "Ty", "form": "Tracisz", "ending": "", "stem": "Tracisz", "rule": "Learn the whole form.", "example": "Tracisz."}, {"person": "On/Ona", "form": "Traci", "ending": "", "stem": "Traci", "rule": "Learn the whole form.", "example": "Traci."}, {"person": "My", "form": "Tracimy", "ending": "", "stem": "Tracimy", "rule": "Learn the whole form.", "example": "Tracimy."}, {"person": "Wy", "form": "Tracicie", "ending": "", "stem": "Tracicie", "rule": "Learn the whole form.", "example": "Tracicie."}, {"person": "Oni/One", "form": "Tracą", "ending": "", "stem": "Tracą", "rule": "Learn the whole form.", "example": "Tracą."}], "past": [{"person": "Ja (M)", "form": "Traciłem", "ending": "", "stem": "Traciłem", "rule": "Match person and gender.", "example": "Traciłem."}, {"person": "Ja (F)", "form": "Traciłam", "ending": "", "stem": "Traciłam", "rule": "Match person and gender.", "example": "Traciłam."}, {"person": "Ty (M)", "form": "Traciłeś", "ending": "", "stem": "Traciłeś", "rule": "Match person and gender.", "example": "Traciłeś."}, {"person": "Ty (F)", "form": "Traciłaś", "ending": "", "stem": "Traciłaś", "rule": "Match person and gender.", "example": "Traciłaś."}, {"person": "On", "form": "Tracił", "ending": "", "stem": "Tracił", "rule": "Match person and gender.", "example": "Tracił."}, {"person": "Ona", "form": "Traciła", "ending": "", "stem": "Traciła", "rule": "Match person and gender.", "example": "Traciła."}, {"person": "Oni", "form": "Tracili", "ending": "", "stem": "Tracili", "rule": "Match person and gender.", "example": "Tracili."}, {"person": "One", "form": "Traciły", "ending": "", "stem": "Traciły", "rule": "Match person and gender.", "example": "Traciły."}], "future": [{"person": "Ja", "form": "Będę tracić", "ending": "", "stem": "Będę tracić", "rule": "Imperfective future: być + infinitive.", "example": "Będę tracić."}, {"person": "Ty", "form": "Będziesz tracić", "ending": "", "stem": "Będziesz tracić", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz tracić."}, {"person": "On/Ona", "form": "Będzie tracić", "ending": "", "stem": "Będzie tracić", "rule": "Imperfective future: być + infinitive.", "example": "Będzie tracić."}, {"person": "My", "form": "Będziemy tracić", "ending": "", "stem": "Będziemy tracić", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy tracić."}, {"person": "Wy", "form": "Będziecie tracić", "ending": "", "stem": "Będziecie tracić", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie tracić."}, {"person": "Oni/One", "form": "Będą tracić", "ending": "", "stem": "Będą tracić", "rule": "Imperfective future: być + infinitive.", "example": "Będą tracić."}, {"person": "Ja (pf)", "form": "Stracę", "ending": "", "stem": "Stracę", "rule": "Perfective future.", "example": "Stracę."}], "tips": "Practise one tense at a time."});
CONJUGATION_DATA["irregular"].verbs.push({"infinitive": "Wracać", "perfective": "Wrócić", "translation": "to return", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Wracam", "ending": "", "stem": "Wracam", "rule": "Learn the whole form.", "example": "Wracam."}, {"person": "Ty", "form": "Wracasz", "ending": "", "stem": "Wracasz", "rule": "Learn the whole form.", "example": "Wracasz."}, {"person": "On/Ona", "form": "Wraca", "ending": "", "stem": "Wraca", "rule": "Learn the whole form.", "example": "Wraca."}, {"person": "My", "form": "Wracamy", "ending": "", "stem": "Wracamy", "rule": "Learn the whole form.", "example": "Wracamy."}, {"person": "Wy", "form": "Wracacie", "ending": "", "stem": "Wracacie", "rule": "Learn the whole form.", "example": "Wracacie."}, {"person": "Oni/One", "form": "Wracają", "ending": "", "stem": "Wracają", "rule": "Learn the whole form.", "example": "Wracają."}], "past": [{"person": "Ja (M)", "form": "Wracałem", "ending": "", "stem": "Wracałem", "rule": "Match person and gender.", "example": "Wracałem."}, {"person": "Ja (F)", "form": "Wracałam", "ending": "", "stem": "Wracałam", "rule": "Match person and gender.", "example": "Wracałam."}, {"person": "Ty (M)", "form": "Wracałeś", "ending": "", "stem": "Wracałeś", "rule": "Match person and gender.", "example": "Wracałeś."}, {"person": "Ty (F)", "form": "Wracałaś", "ending": "", "stem": "Wracałaś", "rule": "Match person and gender.", "example": "Wracałaś."}, {"person": "On", "form": "Wracał", "ending": "", "stem": "Wracał", "rule": "Match person and gender.", "example": "Wracał."}, {"person": "Ona", "form": "Wracała", "ending": "", "stem": "Wracała", "rule": "Match person and gender.", "example": "Wracała."}, {"person": "Oni", "form": "Wracali", "ending": "", "stem": "Wracali", "rule": "Match person and gender.", "example": "Wracali."}, {"person": "One", "form": "Wracały", "ending": "", "stem": "Wracały", "rule": "Match person and gender.", "example": "Wracały."}], "future": [{"person": "Ja", "form": "Będę wracać", "ending": "", "stem": "Będę wracać", "rule": "Imperfective future: być + infinitive.", "example": "Będę wracać."}, {"person": "Ty", "form": "Będziesz wracać", "ending": "", "stem": "Będziesz wracać", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz wracać."}, {"person": "On/Ona", "form": "Będzie wracać", "ending": "", "stem": "Będzie wracać", "rule": "Imperfective future: być + infinitive.", "example": "Będzie wracać."}, {"person": "My", "form": "Będziemy wracać", "ending": "", "stem": "Będziemy wracać", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy wracać."}, {"person": "Wy", "form": "Będziecie wracać", "ending": "", "stem": "Będziecie wracać", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie wracać."}, {"person": "Oni/One", "form": "Będą wracać", "ending": "", "stem": "Będą wracać", "rule": "Imperfective future: być + infinitive.", "example": "Będą wracać."}, {"person": "Ja (pf)", "form": "Wrócę", "ending": "", "stem": "Wrócę", "rule": "Perfective future.", "example": "Wrócę."}], "tips": "Practise one tense at a time."});
CONJUGATION_DATA["irregular"].verbs.push({"infinitive": "Płynąć", "perfective": "Popłynąć", "translation": "to travel by water", "emoji": "[icon:book]", "present": [{"person": "Ja", "form": "Płynę", "ending": "", "stem": "Płynę", "rule": "Learn the whole form.", "example": "Płynę."}, {"person": "Ty", "form": "Płyniesz", "ending": "", "stem": "Płyniesz", "rule": "Learn the whole form.", "example": "Płyniesz."}, {"person": "On/Ona", "form": "Płynie", "ending": "", "stem": "Płynie", "rule": "Learn the whole form.", "example": "Płynie."}, {"person": "My", "form": "Płyniemy", "ending": "", "stem": "Płyniemy", "rule": "Learn the whole form.", "example": "Płyniemy."}, {"person": "Wy", "form": "Płyniecie", "ending": "", "stem": "Płyniecie", "rule": "Learn the whole form.", "example": "Płyniecie."}, {"person": "Oni/One", "form": "Płyną", "ending": "", "stem": "Płyną", "rule": "Learn the whole form.", "example": "Płyną."}], "past": [{"person": "Ja (M)", "form": "Płynąłem", "ending": "", "stem": "Płynąłem", "rule": "Match person and gender.", "example": "Płynąłem."}, {"person": "Ja (F)", "form": "Płynęłam", "ending": "", "stem": "Płynęłam", "rule": "Match person and gender.", "example": "Płynęłam."}, {"person": "Ty (M)", "form": "Płynąłeś", "ending": "", "stem": "Płynąłeś", "rule": "Match person and gender.", "example": "Płynąłeś."}, {"person": "Ty (F)", "form": "Płynęłaś", "ending": "", "stem": "Płynęłaś", "rule": "Match person and gender.", "example": "Płynęłaś."}, {"person": "On", "form": "Płynął", "ending": "", "stem": "Płynął", "rule": "Match person and gender.", "example": "Płynął."}, {"person": "Ona", "form": "Płynęła", "ending": "", "stem": "Płynęła", "rule": "Match person and gender.", "example": "Płynęła."}, {"person": "Oni", "form": "Płynęli", "ending": "", "stem": "Płynęli", "rule": "Match person and gender.", "example": "Płynęli."}, {"person": "One", "form": "Płynęły", "ending": "", "stem": "Płynęły", "rule": "Match person and gender.", "example": "Płynęły."}], "future": [{"person": "Ja", "form": "Będę płynąć", "ending": "", "stem": "Będę płynąć", "rule": "Imperfective future: być + infinitive.", "example": "Będę płynąć."}, {"person": "Ty", "form": "Będziesz płynąć", "ending": "", "stem": "Będziesz płynąć", "rule": "Imperfective future: być + infinitive.", "example": "Będziesz płynąć."}, {"person": "On/Ona", "form": "Będzie płynąć", "ending": "", "stem": "Będzie płynąć", "rule": "Imperfective future: być + infinitive.", "example": "Będzie płynąć."}, {"person": "My", "form": "Będziemy płynąć", "ending": "", "stem": "Będziemy płynąć", "rule": "Imperfective future: być + infinitive.", "example": "Będziemy płynąć."}, {"person": "Wy", "form": "Będziecie płynąć", "ending": "", "stem": "Będziecie płynąć", "rule": "Imperfective future: być + infinitive.", "example": "Będziecie płynąć."}, {"person": "Oni/One", "form": "Będą płynąć", "ending": "", "stem": "Będą płynąć", "rule": "Imperfective future: być + infinitive.", "example": "Będą płynąć."}, {"person": "Ja (pf)", "form": "Popłynę", "ending": "", "stem": "Popłynę", "rule": "Perfective future.", "example": "Popłynę."}], "tips": "Practise one tense at a time."});
function buildQuizQuestions(verb, tense) {
  const forms = verb[tense];
  if (!forms?.length) return [];
  return forms.map(item => {
    const others = forms.filter(f => f.form !== item.form).map(f => f.form);
    const shuffled = [...others].sort(() => Math.random() - 0.5).slice(0, 3);
    const opts = [...shuffled, item.form].sort(() => Math.random() - 0.5);
    return {
      ...item,
      options: opts,
      correct: item.form
    };
  });
}

/* ═══════════════════════════════════════════════════════════════
   FLOATING XP CHIP
═══════════════════════════════════════════════════════════════ */
function XpBurst({
  x,
  y,
  amount,
  id
}) {
  return <motion.div key={id} initial={{
    x,
    y,
    opacity: 1,
    scale: 1
  }} animate={{
    y: y - 80,
    opacity: 0,
    scale: 1.3
  }} transition={{
    duration: 0.9,
    ease: "easeOut"
  }} style={{
    position: "fixed",
    pointerEvents: "none",
    zIndex: 9999,
    fontFamily: "'Playfair Display', serif",
    fontStyle: "italic",
    fontSize: 22,
    fontWeight: 700,
    color: "#34d399",
    textShadow: "0 0 16px rgba(52,211,153,0.7)",
    transformOrigin: "center"
  }}>
      +<IconText>{amount}</IconText>
    </motion.div>;
}

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════════ */
export default function KoniugacjaMaster(){const {user}=useAuth();return <VerbSession key={user?.uid||"guest"} account={user?.uid||"guest"}/>;}
function VerbSession({account}) {
  const key=`lebw.verbs.flow.${account}`;
  const [saved]=useState(()=>{try{return JSON.parse(localStorage.getItem(key)||"{}")||{}}catch{return {}}});
  const [activeGroupId, setActiveGroupId] = useState("group-m");
  const [activeVerbIdx, setActiveVerbIdx] = useState(0);
  const [activeTense, setActiveTense] = useState("present");
  const [selectedForm, setSelectedForm] = useState(null);
  const [mode, setMode] = useState("study"); // "study" | "quiz"

  // Quiz state
  const [questions, setQuestions] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [correctCount,setCorrectCount]=useState(0);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [xpBursts, setXpBursts] = useState([]);
  const [totalXp, setTotalXp] = useState(0);
  const [mastered, setMastered] = useState(()=>new Set(Array.isArray(saved.perfect)?saved.perfect:[])); // verb+tense keys
  const [bestStreaks, setBestStreaks] = useState(saved.best||{});
  useEffect(()=>{try{localStorage.setItem(key,JSON.stringify({perfect:[...mastered],best:bestStreaks}))}catch{}},[key,mastered,bestStreaks]);
  const btnRefs = useRef({});
  const group = CONJUGATION_DATA[activeGroupId];
  const verb = group.verbs[activeVerbIdx] || group.verbs[0];
  const tenses = ["present", "past", "future"];
  const groups = Object.entries(CONJUGATION_DATA).map(([id, g]) => ({
    id,
    ...g
  }));
  const masteryKey = `${activeGroupId}-${activeVerbIdx}-${activeTense}`;

  // Reset verb index when switching groups
  const switchGroup = id => {
    setActiveGroupId(id);
    setActiveVerbIdx(0);
    setSelectedForm(null);
    if (mode === "quiz") resetQuiz(CONJUGATION_DATA[id].verbs[0], activeTense);
  };
  const switchVerb = idx => {
    setActiveVerbIdx(idx);
    setSelectedForm(null);
    if (mode === "quiz") resetQuiz(group.verbs[idx], activeTense);
  };
  const switchTense = t => {
    setActiveTense(t);
    setSelectedForm(null);
    if (mode === "quiz") resetQuiz(verb, t);
  };
  const resetQuiz = useCallback((v, t) => {
    const qs = buildQuizQuestions(v, t);
    setQuestions(qs);
    setQIdx(0);
    setChosen(null);
    setQuizScore(0);
    setCorrectCount(0);
    setQuizStreak(0);
    setQuizDone(false);
  }, []);
  const startQuiz = () => {
    resetQuiz(verb, activeTense);
    setMode("quiz");
  };
  const fireXpBurst = (el, amount) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setXpBursts(b => [...b, {
      id,
      x: rect.left + rect.width / 2,
      y: rect.top,
      amount
    }]);
    setTimeout(() => setXpBursts(b => b.filter(x => x.id !== id)), 1000);
  };
  const handleAnswer = (opt, btnEl) => {
    if (chosen) return;
    setChosen(opt);
    const correct = opt === questions[qIdx].correct;
    if (correct) {
      setCorrectCount(n=>n+1);
      const pts = 10 + quizStreak * 5;
      setQuizScore(s => s + pts);
      setTotalXp(x => x + pts);
      setQuizStreak(s => s + 1);
      fireXpBurst(btnEl, pts);
      if (quizStreak + 1 > (bestStreaks[masteryKey] || 0)) {
        setBestStreaks(b => ({
          ...b,
          [masteryKey]: quizStreak + 1
        }));
      }
    } else {
      setQuizStreak(0);
    }
  };
  const continueQuiz=()=>{
    if(chosen===null)return;
    if(qIdx+1>=questions.length){setQuizDone(true);if(correctCount===questions.length)setMastered(m=>new Set([...m,masteryKey]));}
    else {setQIdx(i=>i+1);setChosen(null);}
  };
  const q = questions[qIdx];
  const isMastered = mastered.has(masteryKey);
  return <div className="km-root" style={{
    background: "#101827",
    color: "#f0f0ff",
    fontFamily: "'DM Sans', sans-serif",
    display: "flex",
    flexDirection: "column"
  }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400;1,700&family=DM+Sans:wght@400;500;700&display=swap');
        /* Scoped to .km-root — does NOT affect the main navbar */
        .km-root *, .km-root *::before, .km-root *::after { box-sizing: border-box; }
        .km-root ::-webkit-scrollbar { width: 3px; height: 3px; }
        .km-root ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 9999px; }
        .km-card { transition: all 0.18s cubic-bezier(0.4,0,0.2,1); }
        .km-card:hover { transform: translateY(-3px); }
        .km-card:active { transform: scale(0.97); }
        .km-opt { transition: all 0.18s; }
        .km-opt:hover:not([disabled]) { transform: translateX(4px); }
      `}</style>

      {/* XP Bursts portal */}
      <div style={{
      position: "fixed",
      inset: 0,
      pointerEvents: "none",
      zIndex: 9999
    }}>
        {xpBursts.map(b => <XpBurst key={b.id} {...b} />)}
      </div>

      {/* ── TOP BAR ── */}
      <header style={{
      background: "rgba(2,6,23,0.92)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      padding: "0 20px",
      height: 60,
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "relative",
      zIndex: 10
    }}>
        {/* Group switcher */}
        <div style={{
        display: "flex",
        gap: 4,
        background: "rgba(255,255,255,0.04)",
        padding: 4,
        borderRadius: 14
      }}>
          {groups.map(g => <button key={g.id} onClick={() => switchGroup(g.id)} style={{
          padding: "6px 14px",
          borderRadius: 10,
          border: "none",
          cursor: "pointer",
          background: activeGroupId === g.id ? "#fff" : "transparent",
          color: activeGroupId === g.id ? "#000" : "rgba(255,255,255,0.4)",
          fontSize: 10,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.14em",
          fontFamily: "'DM Sans', sans-serif",
          transition: "all 0.2s",
          display: "flex",
          alignItems: "center",
          gap: 6
        }}>
              <span style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: 14,
            color: activeGroupId === g.id ? g.color : "inherit"
          }}><IconText>{g.glyph}</IconText></span>
              <span className="hidden-mobile" style={{
            display: window.innerWidth > 640 ? "inline" : "none"
          }}><IconText>{g.title}</IconText></span>
            </button>)}
        </div>

        {/* Tense switcher */}
        <div style={{
        display: "flex",
        gap: 4,
        background: "rgba(255,255,255,0.04)",
        padding: 4,
        borderRadius: 14
      }}>
          {tenses.map(t => <button key={t} onClick={() => switchTense(t)} style={{
          padding: "6px 16px",
          borderRadius: 10,
          border: "none",
          cursor: "pointer",
          background: activeTense === t ? "#fff" : "transparent",
          color: activeTense === t ? "#000" : "rgba(255,255,255,0.4)",
          fontSize: 10,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.14em",
          fontFamily: "'DM Sans', sans-serif",
          transition: "all 0.2s"
        }}>
              <IconText>{t}</IconText>
            </button>)}
        </div>

        {/* XP + mode toggle */}
        <div style={{
        display: "flex",
        alignItems: "center",
        gap: 12
      }}>
          {totalXp > 0 && <div style={{
          padding: "5px 12px",
          borderRadius: 99,
          background: "rgba(52,211,153,0.1)",
          border: "1px solid rgba(52,211,153,0.2)",
          display: "flex",
          alignItems: "center",
          gap: 6
        }}>
              <span style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: 16,
            fontWeight: 700,
            color: "#34d399"
          }}><IconText>{totalXp}</IconText></span>
              <span style={{
            fontSize: 9,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.18em",
            color: "rgba(52,211,153,0.55)"
          }}>XP</span>
            </div>}
          <button onClick={() => mode === "study" ? startQuiz() : setMode("study")} style={{
          padding: "7px 16px",
          borderRadius: 12,
          cursor: "pointer",
          background: mode === "quiz" ? `${group.color}22` : "linear-gradient(135deg, #6366f1, #4f46e5)",
          color: mode === "quiz" ? group.color : "white",
          border: mode === "quiz" ? `1px solid ${group.color}44` : "none",
          fontSize: 10,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.16em",
          fontFamily: "'DM Sans', sans-serif",
          boxShadow: mode === "study" ? "0 4px 14px rgba(99,102,241,0.3)" : "none"
        }}>
            <IconText>{mode === "quiz" ? "← Study" : "Quiz Mode [icon:bolt]"}</IconText>
          </button>
        </div>
      </header>

      {/* ── VERB TITLE STRIP ── */}
      <div style={{
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      padding: "16px 24px",
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 16,
      flexWrap: "wrap"
    }}>
        <div style={{
        display: "flex",
        alignItems: "baseline",
        gap: 16
      }}>
          <div>
            <div style={{
            display: "flex",
            alignItems: "center",
            gap: 12
          }}>
              <span style={{
              fontSize: 28
            }}><IconText>{verb.emoji}</IconText></span>
              <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
              fontSize: "clamp(28px,5vw,52px)",
              fontWeight: 700,
              color: "#f0f0ff",
              lineHeight: 1,
              margin: 0
            }}><IconText>{verb.infinitive}</IconText></h1><PolishListen text={verb.infinitive} compact />
              {isMastered && <motion.span initial={{
              scale: 0
            }} animate={{
              scale: 1
            }} style={{
              fontSize: 9,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              padding: "3px 10px",
              borderRadius: 99,
              background: "rgba(52,211,153,0.15)",
              color: "#34d399",
              border: "1px solid rgba(52,211,153,0.3)"
            }}>✓ Perfect round</motion.span>}
            </div>
            <div style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginTop: 6
          }}>
              <span style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
              fontSize: 16,
              color: "rgba(255,255,255,0.4)"
            }}>"<IconText>{verb.translation}</IconText>"</span>
              {verb.perfective !== "—" && <span style={{
              fontSize: 9,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              padding: "3px 10px",
              borderRadius: 99,
              background: `${group.color}15`,
              border: `1px solid ${group.color}33`,
              color: group.color
            }}>Pf: <IconText>{verb.perfective}</IconText></span>}
            </div>
          </div>
        </div>

        {/* Verb picker */}
        <div style={{
        display: "flex",
        gap: 6,
        flexWrap: "wrap"
      }}>
          {group.verbs.map((v, i) => <button key={v.infinitive} onClick={() => switchVerb(i)} style={{
          padding: "8px 18px",
          borderRadius: 14,
          cursor: "pointer",
          background: activeVerbIdx === i ? `${group.color}22` : "rgba(255,255,255,0.04)",
          border: `1px solid ${activeVerbIdx === i ? group.color + "55" : "rgba(255,255,255,0.07)"}`,
          color: activeVerbIdx === i ? group.color : "rgba(255,255,255,0.45)",
          fontSize: 13,
          fontWeight: 700,
          fontStyle: "italic",
          fontFamily: "'Playfair Display', serif",
          transition: "all 0.2s",
          boxShadow: activeVerbIdx === i ? `0 0 16px ${group.color}22` : "none"
        }}>
              <IconText>{v.infinitive}</IconText>
              {mastered.has(`${activeGroupId}-${i}-${activeTense}`) && <span style={{
            marginLeft: 6,
            color: "#34d399",
            fontSize: 10
          }}>✓</span>}
            </button>)}
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <main style={{
      flex: 1,
      overflowY: "auto",
      display: "flex",
      flexDirection: "column",
      minHeight: 0
    }}>

        {/* ════ STUDY MODE ════ */}
        {mode === "study" && <div style={{
        flex: 1,
        overflowY: "auto",
        padding: "20px 24px 24px"
      }}>
            <div style={{
          maxWidth: 1400,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 12
        }}>
              <AnimatePresence mode="popLayout">
                {verb[activeTense]?.map((item, idx) => <motion.button key={`${activeTense}-${item.form}-${idx}`} className="km-card" initial={{
              opacity: 0,
              y: 12,
              scale: 0.97
            }} animate={{
              opacity: 1,
              y: 0,
              scale: 1
            }} exit={{
              opacity: 0,
              scale: 0.95
            }} transition={{
              delay: idx * 0.04,
              duration: 0.3
            }} onClick={() => setSelectedForm(selectedForm?.form === item.form ? null : item)} style={{
              background: selectedForm?.form === item.form ? `${group.color}10` : "rgba(255,255,255,0.03)",
              border: `1px solid ${selectedForm?.form === item.form ? group.color + "44" : "rgba(255,255,255,0.06)"}`,
              borderRadius: 24,
              padding: "24px 22px",
              textAlign: "left",
              cursor: "pointer",
              boxShadow: selectedForm?.form === item.form ? `0 0 24px ${group.color}18` : "none"
            }}>
                    <div style={{
                fontSize: 9,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.22em",
                color: "rgba(255,255,255,0.3)",
                marginBottom: 10
              }}><IconText>{item.person}</IconText></div>

                    {/* Form with highlighted ending */}
                    <div style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                fontSize: "clamp(26px,3.5vw,38px)",
                fontWeight: 700,
                color: "#f0f0ff",
                lineHeight: 1,
                marginBottom: 14
              }}>
                      {item.ending && item.form.endsWith(item.ending) ? <>
                          <span><IconText>{item.form.slice(0, item.form.length - item.ending.length)}</IconText></span>
                          <span style={{
                    color: group.color
                  }}><IconText>{item.ending}</IconText></span>
                        </> : <span><IconText>{item.form}</IconText></span>}
                    </div>

                    {/* Rule preview */}
                    <div style={{
                fontSize: 10,
                fontWeight: 600,
                color: "rgba(255,255,255,0.28)",
                fontStyle: "italic",
                lineHeight: 1.5,
                borderTop: "1px solid rgba(255,255,255,0.05)",
                paddingTop: 10
              }}>
                      <IconText>{item.rule}</IconText>
                    </div>

                    {/* Tap hint */}
                    <div style={{
                marginTop: 8,
                fontSize: 9,
                fontWeight: 700,
                color: selectedForm?.form === item.form ? group.color : "rgba(255,255,255,0.15)",
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                transition: "color 0.2s"
              }}>
                      <IconText>{selectedForm?.form === item.form ? "tap to close ↑" : "tap for example →"}</IconText>
                    </div>
                  </motion.button>)}
              </AnimatePresence>
            </div>

            {/* ── TIPS BANNER ── */}
            <motion.div initial={{
          opacity: 0,
          y: 8
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.3
        }} style={{
          maxWidth: 1400,
          margin: "16px auto 0",
          padding: "16px 20px",
          background: "rgba(245,158,11,0.05)",
          border: "1px solid rgba(245,158,11,0.16)",
          borderRadius: 18,
          display: "flex",
          gap: 14,
          alignItems: "flex-start"
        }}>
              <span style={{
            fontSize: 18,
            flexShrink: 0
          }}><IconText>[icon:lightbulb]</IconText></span>
              <div>
                <div style={{
              fontSize: 9,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "rgba(245,158,11,0.55)",
              marginBottom: 5
            }}>
                  Learning tip
                </div>
                <p style={{
              fontSize: 13,
              fontWeight: 500,
              color: "rgba(245,158,11,0.75)",
              fontStyle: "italic",
              lineHeight: 1.65,
              margin: 0
            }}>
                  <IconText>{verb.tips}</IconText>
                </p>
              </div>
              <button onClick={startQuiz} style={{
            flexShrink: 0,
            padding: "8px 16px",
            borderRadius: 12,
            border: "none",
            cursor: "pointer",
            background: "linear-gradient(135deg, #6366f1, #4f46e5)",
            color: "white",
            fontSize: 10,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.16em",
            fontFamily: "'DM Sans', sans-serif",
            boxShadow: "0 4px 14px rgba(99,102,241,0.3)"
          }}><IconText>
                Test it [icon:bolt]
              </IconText></button>
            </motion.div>
          </div>}

        {/* ════ QUIZ MODE ════ */}
        {mode === "quiz" && <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 20px",
        overflowY: "auto"
      }}>
            {quizDone ? (/* ── RESULTS ── */
        <motion.div initial={{
          scale: 0.9,
          opacity: 0
        }} animate={{
          scale: 1,
          opacity: 1
        }} style={{
          maxWidth: 480,
          width: "100%",
          background: "#0d1526",
          border: `1px solid ${group.color}33`,
          borderRadius: 28,
          padding: 40,
          textAlign: "center",
          boxShadow: `0 0 60px ${group.color}12`
        }}>
                <div style={{
            fontSize: 52,
            marginBottom: 16
          }}>
                  <IconText>{correctCount === questions.length ? "[icon:trophy]" : correctCount >= questions.length * .6 ? "[icon:star]" : "[icon:book]"}</IconText>
                </div>
                <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: 34,
            fontWeight: 700,
            color: "#f0f0ff",
            marginBottom: 8
          }}>
                  <IconText>{correctCount === questions.length ? "Perfect!" : correctCount >= questions.length * .6 ? "Well done!" : "Keep going!"}</IconText>
                </h2>
                <div style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: 48,
            color: group.color,
            fontWeight: 700,
            marginBottom: 6
          }}>
                  <IconText>{quizScore}</IconText> pts · {correctCount}/{questions.length} correct
                </div>
                <div style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.35)",
            marginBottom: 28
          }}>
                  Best streak: <IconText>{bestStreaks[masteryKey] || 0}</IconText> · <IconText>{questions.length}</IconText> questions
                </div>
                {isMastered && <div style={{
            padding: "8px 16px",
            borderRadius: 99,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(52,211,153,0.12)",
            border: "1px solid rgba(52,211,153,0.28)",
            color: "#34d399",
            fontSize: 11,
            fontWeight: 700,
            marginBottom: 24
          }}>
                    ✓ <IconText>{verb.infinitive}</IconText> — <IconText>{activeTense}</IconText> · perfect round
                  </div>}
                <div style={{
            display: "flex",
            gap: 10,
            justifyContent: "center"
          }}>
                  <button onClick={() => resetQuiz(verb, activeTense)} style={{
              padding: "13px 24px",
              borderRadius: 14,
              border: "none",
              cursor: "pointer",
              background: `linear-gradient(135deg, ${group.color}, ${group.color}bb)`,
              color: "white",
              fontSize: 11,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              fontFamily: "'DM Sans', sans-serif",
              boxShadow: `0 6px 20px ${group.color}33`
            }}>Retry ↺</button>
                  <button onClick={() => setMode("study")} style={{
              padding: "13px 24px",
              borderRadius: 14,
              cursor: "pointer",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.09)",
              color: "rgba(255,255,255,0.5)",
              fontSize: 11,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              fontFamily: "'DM Sans', sans-serif"
            }}>Study Mode</button>
                </div>
              </motion.div>) : q ? (/* ── ACTIVE QUESTION ── */
        <div style={{
          maxWidth: 560,
          width: "100%"
        }}>
                {/* Progress + streak */}
                <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20
          }}>
                  <div style={{
              flex: 1,
              height: 3,
              background: "rgba(255,255,255,0.06)",
              borderRadius: 9999,
              overflow: "hidden",
              marginRight: 16
            }}>
                    <motion.div animate={{
                width: `${qIdx / questions.length * 100}%`
              }} transition={{
                duration: 0.4
              }} style={{
                height: "100%",
                background: `linear-gradient(90deg, ${group.color}, ${group.color}88)`,
                borderRadius: 9999
              }} />
                  </div>
                  <div style={{
              fontSize: 9,
              fontWeight: 700,
              color: "rgba(255,255,255,0.28)",
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              flexShrink: 0
            }}>
                    <IconText>{qIdx + 1}</IconText> / <IconText>{questions.length}</IconText>
                  </div>
                  {quizStreak >= 2 && <motion.div key={quizStreak} initial={{
              scale: 1.4,
              opacity: 0
            }} animate={{
              scale: 1,
              opacity: 1
            }} style={{
              marginLeft: 12,
              padding: "3px 10px",
              borderRadius: 99,
              flexShrink: 0,
              background: "rgba(245,158,11,0.12)",
              border: "1px solid rgba(245,158,11,0.25)",
              color: "#f59e0b",
              fontSize: 10,
              fontWeight: 700
            }}>
                      <IconText>{quizStreak}</IconText><IconText>× [icon:flame]
                    </IconText></motion.div>}
                </div>

                {/* Question card */}
                <motion.div key={qIdx} initial={{
            opacity: 0,
            y: 16
          }} animate={{
            opacity: 1,
            y: 0
          }} style={{
            background: "rgba(255,255,255,0.03)",
            border: `1px solid ${group.color}22`,
            borderRadius: 24,
            padding: "28px 28px 24px",
            marginBottom: 14,
            textAlign: "center"
          }}>
                  <div style={{
              fontSize: 9,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.22em",
              color: "rgba(255,255,255,0.28)",
              marginBottom: 14
            }}>
                    <IconText>{q.person}</IconText> · <IconText>{verb.infinitive}</IconText> · <IconText>{activeTense}</IconText>
                  </div>
                  <div style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
              fontSize: "clamp(14px,2.5vw,18px)",
              color: "rgba(255,255,255,0.55)",
              marginBottom: 10,
              lineHeight: 1.6
            }}>
                    What is the correct form?
                  </div>
                  <div style={{
              padding: "10px 18px",
              borderRadius: 12,
              display: "inline-block",
              background: `${group.color}10`,
              border: `1px solid ${group.color}25`,
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
              fontSize: "clamp(14px,2vw,16px)",
              color: "rgba(255,255,255,0.6)"
            }}>
                    "<IconText>{q.example}</IconText>{chosen!==null&&<PolishListen text={q.example} compact />}"
                  </div>
                </motion.div>

                {/* Answer options */}
                <div style={{
            display: "flex",
            flexDirection: "column",
            gap: 8
          }}>
                  {q.options.map((opt, i) => {
              const isChosen = chosen === opt;
              const isCorrect = opt === q.correct;
              const showRight = chosen && isCorrect;
              const showWrong = isChosen && !isCorrect;
              return <motion.button key={opt} className="km-opt" initial={{
                opacity: 0,
                x: -8
              }} animate={{
                opacity: 1,
                x: 0
              }} transition={{
                delay: i * 0.06
              }} ref={el => {
                btnRefs.current[opt] = el;
              }} onClick={() => !chosen && handleAnswer(opt, btnRefs.current[opt])} disabled={!!chosen} style={{
                padding: "16px 20px",
                borderRadius: 16,
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                cursor: chosen ? "default" : "pointer",
                background: showRight ? "rgba(52,211,153,0.1)" : showWrong ? "rgba(244,63,94,0.09)" : "rgba(255,255,255,0.04)",
                border: `1.5px solid ${showRight ? "rgba(52,211,153,0.45)" : showWrong ? "rgba(244,63,94,0.38)" : chosen && isCorrect ? "rgba(52,211,153,0.45)" : "rgba(255,255,255,0.08)"}`,
                transition: "all 0.2s",
                boxShadow: showRight ? "0 0 20px rgba(52,211,153,0.12)" : "none"
              }}>
                        <span style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14
                }}>
                          <span style={{
                    width: 28,
                    height: 28,
                    borderRadius: 9,
                    background: showRight ? "rgba(52,211,153,0.2)" : showWrong ? "rgba(244,63,94,0.15)" : "rgba(255,255,255,0.06)",
                    border: `1px solid ${showRight ? "rgba(52,211,153,0.4)" : showWrong ? "rgba(244,63,94,0.3)" : "rgba(255,255,255,0.1)"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 700,
                    flexShrink: 0,
                    color: showRight ? "#34d399" : showWrong ? "#f43f5e" : "rgba(255,255,255,0.3)"
                  }}>
                            <IconText>{showRight ? "✓" : showWrong ? "✗" : String.fromCharCode(65 + i)}</IconText>
                          </span>
                          <span style={{
                    fontFamily: "'Playfair Display', serif",
                    fontStyle: "italic",
                    fontSize: "clamp(18px,3vw,24px)",
                    fontWeight: 700,
                    color: showRight ? "#6ee7b7" : showWrong ? "#fca5a5" : "#f0f0ff"
                  }}>
                            <IconText>{opt}</IconText>
                          </span>
                        </span>
                        {showRight && <motion.span initial={{
                  scale: 0
                }} animate={{
                  scale: 1
                }} style={{
                  fontSize: 10,
                  fontWeight: 700,
                  padding: "3px 10px",
                  borderRadius: 99,
                  background: "rgba(52,211,153,0.15)",
                  color: "#34d399",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em"
                }}>+<IconText>{10 + Math.max(0, quizStreak - 1) * 5}</IconText></motion.span>}
                      </motion.button>;
            })}
                </div>

                {/* Rule reveal after answering */}
                <AnimatePresence>
                  {chosen && <motion.div initial={{
              opacity: 0,
              height: 0
            }} animate={{
              opacity: 1,
              height: "auto"
            }} style={{
              marginTop: 12,
              overflow: "hidden"
            }}>
                      <div style={{
                padding: "12px 16px",
                borderRadius: 14,
                background: "rgba(99,102,241,0.07)",
                border: "1px solid rgba(99,102,241,0.18)",
                fontSize: 12,
                fontWeight: 600,
                color: "rgba(196,181,253,0.85)",
                fontStyle: "italic",
                lineHeight: 1.6
              }}><IconText>
                        [icon:target] </IconText><IconText>{q.rule}</IconText>
                      </div>
                    </motion.div>}
                </AnimatePresence>
                {chosen!==null&&<button className="lf-primary" onClick={continueQuiz}>{qIdx+1===questions.length?"See results":"Continue"}</button>}
              </div>) : null}
          </div>}
      </main>

      {/* ── DETAIL MODAL ── */}
      <AnimatePresence>
        {selectedForm && mode === "study" && <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} onClick={() => setSelectedForm(null)} style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "rgba(2,6,23,0.72)",
        backdropFilter: "blur(12px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20
      }}>
            <motion.div initial={{
          scale: 0.93,
          y: 16
        }} animate={{
          scale: 1,
          y: 0
        }} exit={{
          scale: 0.93,
          opacity: 0
        }} onClick={e => e.stopPropagation()} style={{
          maxWidth: 480,
          width: "100%",
          background: "#0d1526",
          border: `1px solid rgba(255,255,255,0.08)`,
          borderLeft: `4px solid ${group.color}`,
          borderRadius: 28,
          padding: "36px 36px 32px",
          position: "relative",
          boxShadow: `0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px ${group.color}22`
        }}>
              <button onClick={() => setSelectedForm(null)} style={{
            position: "absolute",
            top: 20,
            right: 20,
            width: 36,
            height: 36,
            borderRadius: 12,
            background: "rgba(255,255,255,0.06)",
            border: "none",
            color: "rgba(255,255,255,0.4)",
            cursor: "pointer",
            fontSize: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s"
          }} onMouseEnter={e => {
            e.target.style.background = "rgba(255,255,255,0.12)";
          }} onMouseLeave={e => {
            e.target.style.background = "rgba(255,255,255,0.06)";
          }}>✕</button>

              <div style={{
            fontSize: 9,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.28em",
            color: "rgba(255,255,255,0.28)",
            marginBottom: 16
          }}>
                <IconText>{selectedForm.person}</IconText>
              </div>

              {/* Big form display */}
              <div style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: "clamp(42px,8vw,64px)",
            fontWeight: 700,
            lineHeight: 1,
            marginBottom: 24
          }}>
                {selectedForm.ending && selectedForm.form.endsWith(selectedForm.ending) ? <>
                    <span style={{
                color: "#f0f0ff"
              }}><IconText>{selectedForm.form.slice(0, selectedForm.form.length - selectedForm.ending.length)}</IconText></span>
                    <span style={{
                color: group.color
              }}><IconText>{selectedForm.ending}</IconText></span>
                  </> : <span style={{
              color: group.color
            }}><IconText>{selectedForm.form}</IconText></span>}
              </div>

              {/* Rule box */}
              <div style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 16,
            padding: "16px 18px",
            marginBottom: 16
          }}>
                <div style={{
              fontSize: 9,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "rgba(255,255,255,0.28)",
              marginBottom: 8
            }}>
                  Grammar Rule
                </div>
                <p style={{
              fontSize: 15,
              fontWeight: 600,
              color: "#f0f0ff",
              margin: 0,
              lineHeight: 1.5
            }}>
                  <IconText>{selectedForm.rule}</IconText>
                </p>
              </div>

              {/* Example sentence */}
              {selectedForm.example && <div style={{
            background: `${group.color}0d`,
            border: `1px solid ${group.color}25`,
            borderRadius: 16,
            padding: "14px 18px",
            marginBottom: 16
          }}>
                  <div style={{
              fontSize: 9,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: `${group.color}77`,
              marginBottom: 8
            }}>
                    Example
                  </div>
                  <p style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
              fontSize: 16,
              color: "rgba(255,255,255,0.75)",
              margin: 0,
              lineHeight: 1.6
            }}>
                    "<IconText>{selectedForm.example}</IconText><PolishListen text={selectedForm.form} compact /><PolishListen text={selectedForm.example} compact />"
                  </p>
                </div>}

              {/* CTA to quiz */}
              <button onClick={() => {
            setSelectedForm(null);
            startQuiz();
          }} style={{
            width: "100%",
            padding: "13px",
            borderRadius: 14,
            border: "none",
            cursor: "pointer",
            background: `linear-gradient(135deg, ${group.color}, ${group.color}bb)`,
            color: "white",
            fontSize: 10,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            fontFamily: "'DM Sans', sans-serif",
            boxShadow: `0 6px 20px ${group.color}33`,
            transition: "all 0.2s"
          }} onMouseEnter={e => e.target.style.transform = "translateY(-2px)"} onMouseLeave={e => e.target.style.transform = "translateY(0)"}><IconText>
                Test this verb [icon:bolt]
              </IconText></button>
            </motion.div>
          </motion.div>}
      </AnimatePresence>

      {/* ── FOOTER ── */}
      <footer style={{
      background: "rgba(2,6,23,0.95)",
      borderTop: "1px solid rgba(255,255,255,0.05)",
      padding: "10px 24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexShrink: 0
    }}>
        <span style={{
        fontSize: 9,
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "0.24em",
        color: "rgba(255,255,255,0.2)"
      }}>
          B1 Polish · Koniugacja
        </span>
        <div style={{
        display: "flex",
        alignItems: "center",
        gap: 8
      }}>
          <div style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: group.color
        }} />
          <span style={{
          fontFamily: "'Playfair Display', serif",
          fontStyle: "italic",
          fontSize: 13,
          color: group.color
        }}>
            <IconText>{group.title}</IconText>
          </span>
          <span style={{
          fontSize: 9,
          color: "rgba(255,255,255,0.2)",
          marginLeft: 4
        }}>· <IconText>{group.desc}</IconText></span>
        </div>
      </footer>
    </div>;
}

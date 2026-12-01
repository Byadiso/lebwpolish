import PolishListen from '../components/PolishListen';
import { safeDrafts } from '../lib/inputSafety';
import IconText from "../components/IconText";
import { useState } from 'react';
import AppIcon from '../components/AppIcon';
import { useLearningValue } from '../hooks/useLearningStorage';
import { AccountSaveStatus } from '../context/LearningProgressContext';
import './LearningRefresh.css';
const prompts = [{
  id: 'invite',
  title: 'Invite a friend',
  situation: 'You are planning a picnic in Poznań. Write an informal email to a Polish-speaking friend.',
  points: ['Invite your friend and suggest a day and place.', 'Explain what you will bring and what they could bring.', 'Say what you will do if it rains.'],
  opening: 'Cześć, Aniu!',
  ending: 'Do zobaczenia!'
}, {
  id: 'change',
  title: 'Change an appointment',
  situation: 'You cannot attend a language lesson. Write a polite message to your teacher.',
  points: ['Explain why you cannot come.', 'Suggest another date and time.', 'Ask the teacher to confirm the new arrangement.'],
  opening: 'Szanowna Pani, / Szanowny Panie,',
  ending: 'Z poważaniem'
}, {
  id: 'opinion',
  title: 'Share your opinion',
  situation: 'Your language club asks: Is it better to learn online or in a classroom? Write a short opinion text.',
  points: ['State your opinion clearly.', 'Give two reasons and one example from your experience.', 'Mention an advantage of the other option and conclude.'],
  opening: 'Moim zdaniem warto uczyć się w klasie.',
  ending: 'Podsumowując, obie metody mają zalety.'
}, {
  id: 'housing',
  title: 'Report a housing problem',
  situation: 'You rent a flat in Poland. The heating has stopped working. Write a polite email to the landlord.',
  points: ['Describe the problem and when it started.', 'Explain how it affects your daily life.', 'Ask for a repair and suggest when someone can visit.'],
  opening: 'Szanowna Pani, / Szanowny Panie,',
  ending: 'Z poważaniem'
}, {
  id: 'work',
  title: 'Request a change at work',
  situation: 'You need to change your work schedule next week. Write an email to your supervisor.',
  points: ['Explain which shift you need to change and why.', 'Suggest a practical alternative.', 'Ask for confirmation and thank your supervisor.'],
  opening: 'Dzień dobry,',
  ending: 'Z poważaniem'
}, {
  id: 'experience',
  title: 'Describe an experience',
  situation: 'Write a short post about a trip to a Polish city for a language-exchange group.',
  points: ['Explain when and where you went.', 'Describe two activities and something unexpected.', 'Say whether you recommend the trip and why.'],
  opening: 'Moja wycieczka do Gdańska',
  ending: 'Chętnie tam wrócę.'
}];
prompts.push(...[
  {
    "id": "notice",
    "title": "Ogłoszenie",
    "situation": "Proszę napisać ogłoszenie o znalezieniu kluczy.",
    "points": [
      "Podaj miejsce i dzień.",
      "Opisz przedmiot.",
      "Podaj sposób kontaktu."
    ],
    "opening": "Znaleziono klucze",
    "ending": "Dziękuję!",
    "min": 20,
    "max": 40
  },
  {
    "id": "wishes",
    "title": "Życzenia",
    "situation": "Proszę napisać życzenia urodzinowe dla przyjaciela.",
    "points": [
      "Złóż życzenia.",
      "Wspomnij o wspólnym planie.",
      "Zakończ serdecznie."
    ],
    "opening": "Drogi Tomku!",
    "ending": "Ściskam!",
    "min": 20,
    "max": 40
  },
  {
    "id": "complaint",
    "title": "Reklamacja",
    "situation": "Proszę napisać reklamację dotyczącą zepsutego czajnika.",
    "points": [
      "Podaj datę zakupu.",
      "Opisz problem.",
      "Poproś o rozwiązanie."
    ],
    "opening": "Szanowni Państwo,",
    "ending": "Z poważaniem",
    "min": 30,
    "max": 70
  },
  {
    "id": "review",
    "title": "Recenzja",
    "situation": "Proszę napisać recenzję filmu.",
    "points": [
      "Opisz temat.",
      "Podaj zaletę i wadę.",
      "Uzasadnij rekomendację."
    ],
    "opening": "Ostatnio obejrzałam ciekawy film.",
    "ending": "Polecam go miłośnikom spokojnych historii.",
    "min": 55,
    "max": 100
  }
]);
const models = {
  "invite": "Zapraszam Cię na piknik w sobotę o dwunastej w parku Cytadela. Przyniosę kanapki i koc. Czy możesz przynieść coś do picia? Jeśli będzie padać, spotkamy się w kawiarni obok parku. Daj znać, czy Ci pasuje.",
  "change": "Niestety nie mogę przyjść na zajęcia w środę, ponieważ mam wizytę u lekarza. Czy moglibyśmy przełożyć lekcję na czwartek o siedemnastej? Proszę o potwierdzenie, czy ten termin jest możliwy. Dziękuję za wyrozumiałość.",
  "opinion": "Wolę uczyć się w klasie, ponieważ mogę rozmawiać z innymi osobami i od razu zadawać pytania. Na ostatnim kursie dzięki pracy w parach nauczyłem się wielu nowych zwrotów. Nauka online jest jednak wygodna dla osób, które pracują. Uważam, że najlepiej łączyć obie metody.",
  "housing": "Od poniedziałku nie działa ogrzewanie w moim mieszkaniu. Jest tak zimno, że trudno mi pracować i spać. Proszę o zorganizowanie naprawy. W środę będę w domu po godzinie szesnastej. Czy fachowiec może przyjść wtedy? Dziękuję za pomoc.",
  "work": "Chciałabym zmienić wtorkową zmianę, ponieważ muszę odebrać dziecko ze szkoły. Mogę zamiast tego pracować w środę po południu. Koleżanka zgodziła się mnie zastąpić we wtorek. Proszę o potwierdzenie, czy taka zmiana jest możliwa. Dziękuję za pomoc.",
  "experience": "W zeszły weekend pojechałam do Gdańska. Zwiedziłam Główne Miasto i spacerowałam nad morzem. Niespodziewanie zaczęło padać, więc odwiedziłam małą kawiarnię. Mimo deszczu wycieczka była bardzo udana. Polecam Gdańsk, ponieważ można tam odpocząć i poznać historię miasta.",
  "notice": "W poniedziałek znalazłam przy bibliotece klucze z niebieskim brelokiem. Osobę, która je zgubiła, proszę o kontakt z recepcją biblioteki.",
  "wishes": "Życzę Ci dużo zdrowia, radości i sukcesów w pracy. Mam nadzieję, że wkrótce wybierzemy się razem w góry. Wszystkiego najlepszego!",
  "complaint": "w piątek kupiłem w Państwa sklepie czajnik. Niestety urządzenie przestało działać po pierwszym użyciu. Mam paragon i oryginalne opakowanie. Proszę o wymianę produktu na sprawny lub informację o możliwości zwrotu pieniędzy.",
  "review": "Film opowiada o rodzinie, która przeprowadza się z miasta na wieś. Bohaterowie początkowo nie znają sąsiadów, ale z czasem znajdują nowych przyjaciół. Najbardziej podobały mi się naturalne dialogi i piękne zdjęcia. Niektóre sceny były jednak zbyt długie. Mimo to film warto zobaczyć, ponieważ pokazuje, jak ważne są relacje z innymi ludźmi."
};
prompts.push({"id": "long-opinion", "title": "Dłuższa opinia", "situation": "Czy warto korzystać z komunikacji miejskiej? Proszę napisać tekst, w którym przedstawi Pan/Pani swoje zdanie.", "points": ["Podaj dwa argumenty.", "Opisz własne doświadczenie.", "Wspomnij o jednej wadzie i podsumuj."], "opening": "Moim zdaniem warto korzystać z komunikacji miejskiej.", "ending": "Dlatego uważam, że warto częściej zostawiać samochód w domu.", "min": 100, "max": 150});
models["long-opinion"] = "Po pierwsze, autobus lub tramwaj pozwala uniknąć problemów z parkowaniem. W dużym mieście znalezienie wolnego miejsca często zajmuje dużo czasu. Po drugie, podróżowanie komunikacją miejską może być tańsze niż codzienne korzystanie z samochodu. Od kilku miesięcy dojeżdżam do pracy tramwajem. W drodze mogę czytać książkę albo słuchać muzyki. Zauważyłam też, że mniej się denerwuję, ponieważ nie muszę prowadzić samochodu w korkach. Oczywiście komunikacja miejska ma również wady. Czasami autobus się spóźnia, a wieczorem niektóre linie kursują rzadko. Mimo to w mojej sytuacji zalety są ważniejsze niż wady.";
prompts.push(...[{"id": "phase2-writing-0", "title": "Podziękowanie", "situation": "Proszę podziękować sąsiadce za opiekę nad kotem podczas wyjazdu.", "points": ["Podziękuj za pomoc.", "Napisz, dlaczego była ważna.", "Zaproponuj spotkanie."], "opening": "Droga Pani Ewo!", "ending": "Serdecznie pozdrawiam", "min": 20, "max": 45}, {"id": "phase2-writing-1", "title": "Przeprosiny", "situation": "Proszę przeprosić kolegę za nieobecność na spotkaniu.", "points": ["Wyjaśnij powód.", "Przeproś.", "Zaproponuj nowy termin."], "opening": "Cześć, Marku!", "ending": "Do zobaczenia!", "min": 25, "max": 50}, {"id": "phase2-writing-2", "title": "Ogłoszenie o sprzedaży", "situation": "Proszę napisać ogłoszenie o sprzedaży używanego roweru.", "points": ["Opisz rower.", "Podaj cenę.", "Podaj sposób kontaktu."], "opening": "Sprzedam rower", "ending": "Zapraszam do kontaktu!", "min": 25, "max": 50}, {"id": "phase2-writing-3", "title": "Prośba o informację", "situation": "Proszę napisać e-mail do szkoły językowej z pytaniem o kurs.", "points": ["Podaj swój poziom.", "Zapytaj o godziny i cenę.", "Zapytaj o zapis."], "opening": "Szanowni Państwo,", "ending": "Z poważaniem", "min": 45, "max": 80}, {"id": "phase2-writing-4", "title": "Opis osoby", "situation": "Proszę opisać osobę, która miała dobry wpływ na Pana/Pani życie.", "points": ["Przedstaw osobę.", "Opisz charakter i zachowanie.", "Wyjaśnij jej wpływ."], "opening": "Osoba, którą podziwiam", "ending": "Cieszę się, że ją poznałam.", "min": 90, "max": 130}, {"id": "phase2-writing-5", "title": "Opowiadanie", "situation": "Proszę opowiedzieć o dniu, w którym coś poszło niezgodnie z planem.", "points": ["Opisz plan.", "Wyjaśnij problem i rozwiązanie.", "Napisz, czego się nauczyłeś lub nauczyłaś."], "opening": "Niespodziewana przygoda", "ending": "Od tej pory zawsze sprawdzam rozkład jazdy.", "min": 100, "max": 150}, {"id": "phase2-writing-6", "title": "Opinia o zakupach", "situation": "Czy lepiej kupować przez internet, czy w tradycyjnych sklepach? Proszę uzasadnić swoją opinię.", "points": ["Podaj stanowisko.", "Przedstaw dwa argumenty i przykład.", "Uwzględnij inną opinię."], "opening": "Moim zdaniem obie formy zakupów są potrzebne.", "ending": "Najważniejsze jest rozsądne wybieranie produktów.", "min": 100, "max": 150}]);
Object.assign(models,{"phase2-writing-0": "Bardzo dziękuję za opiekę nad moim kotem podczas wyjazdu. Dzięki Pani mogłam spokojnie odpocząć. Chciałabym zaprosić Panią na kawę w najbliższą sobotę.", "phase2-writing-1": "Przepraszam, że nie przyszedłem wczoraj na spotkanie. Musiałem zostać dłużej w pracy i nie zdążyłem do Ciebie zadzwonić. Czy możemy spotkać się w piątek po południu?", "phase2-writing-2": "Sprzedam niebieski rower miejski w dobrym stanie. Ma koszyk i nowe opony. Cena wynosi 450 złotych. Rower można obejrzeć w sobotę. Zainteresowane osoby proszę o wiadomość prywatną.", "phase2-writing-3": "interesuje mnie kurs języka polskiego na poziomie B1. Uczę się polskiego od dwóch lat, ale chciałabym poprawić mówienie i pisanie. Czy prowadzą Państwo zajęcia wieczorami? Proszę również o informację o cenie kursu oraz o tym, w jaki sposób można się zapisać. Dziękuję za odpowiedź.", "phase2-writing-4": "Moją ulubioną nauczycielką jest pani Maria, która prowadziła mój pierwszy kurs polskiego. Jest średniego wzrostu, ma krótkie ciemne włosy i często się uśmiecha. Najbardziej cenię jej cierpliwość. Kiedy ktoś nie rozumiał zadania, tłumaczyła je jeszcze raz, używając prostych przykładów. Nigdy nie śmiała się z naszych błędów. Na początku bałam się mówić po polsku, ale dzięki niej zaczęłam rozmawiać z innymi uczestnikami kursu. Pamiętam, jak po pierwszej samodzielnej rozmowie w sklepie opowiedziałam jej o swoim sukcesie. Bardzo się ucieszyła. Teraz sama staram się pomagać osobom, które dopiero zaczynają naukę języka.", "phase2-writing-5": "W zeszłym miesiącu postanowiłem odwiedzić kolegę w innym mieście. Kupiłem bilet przez internet i rano pojechałem na dworzec. Kiedy dotarłem na peron, okazało się, że mój pociąg już odjechał. Pomyliłem godzinę odjazdu z godziną przyjazdu. Na szczęście pracownica informacji pomogła mi znaleźć następne połączenie. Musiałem czekać prawie dwie godziny, więc zadzwoniłem do kolegi i wyjaśniłem sytuację. Zamiast się denerwować, poszedłem do kawiarni i poczytałem książkę. W końcu dotarłem na miejsce i spędziliśmy razem bardzo miłe popołudnie. Ta przygoda nauczyła mnie, że warto przygotować się wcześniej, ale nie trzeba się martwić każdym problemem. Czasami wystarczy poprosić kogoś o pomoc.", "phase2-writing-6": "Zakupy przez internet są bardzo wygodne, szczególnie dla osób, które mają mało wolnego czasu. Można szybko porównać ceny i zamówić potrzebny produkt bez wychodzenia z domu. Poza tym w sklepach internetowych często znajduję rzeczy, których nie ma w mojej okolicy. Ostatnio w ten sposób kupiłam podręcznik do nauki polskiego. Jednak tradycyjne sklepy również mają ważne zalety. Przed zakupem ubrania mogę je przymierzyć, a w razie wątpliwości porozmawiać ze sprzedawcą. Nie muszę też czekać na dostawę. Dlatego zwykle kupuję książki przez internet, natomiast buty wolę kupować osobiście. Uważam, że wybór zależy od rodzaju produktu oraz od potrzeb klienta."});
prompts.push(...[{"id": "final-writing-0", "title": "Zaproszenie", "situation": "Proszę zaprosić znajomego na wspólne gotowanie w sobotę.", "points": ["Podaj termin i miejsce.", "Opisz plan.", "Poproś o odpowiedź."], "opening": "Cześć, Tomku!", "ending": "Do zobaczenia!", "min": 25, "max": 45}, {"id": "final-writing-1", "title": "Reklamacja", "situation": "Proszę zgłosić problem z zakupioną lampą.", "points": ["Opisz zakup i usterkę.", "Wyjaśnij skutek.", "Zaproponuj rozwiązanie."], "opening": "Szanowni Państwo,", "ending": "Z poważaniem", "min": 55, "max": 85}, {"id": "final-writing-2", "title": "Opis miejsca", "situation": "Proszę opisać ulubione miejsce odpoczynku.", "points": ["Opisz wygląd miejsca.", "Napisz, co tam robisz.", "Uzasadnij wybór."], "opening": "Moje ulubione miejsce", "ending": "To miejsce pomaga mi odpocząć.", "min": 55, "max": 85}, {"id": "final-writing-3", "title": "Recenzja", "situation": "Proszę napisać recenzję niedawno obejrzanego filmu.", "points": ["Opisz temat.", "Oceń zalety i wady.", "Poleć film odpowiedniej osobie."], "opening": "Film, który warto zobaczyć", "ending": "Moim zdaniem warto go obejrzeć.", "min": 55, "max": 85}]);
Object.assign(models,{"final-writing-0": "W sobotę o siedemnastej organizuję wspólne gotowanie u mnie w domu. Przygotujemy pierogi i sałatkę. Przynieś proszę coś do picia. Daj znać, czy możesz przyjść.", "final-writing-1": "W zeszłym tygodniu kupiłam w Państwa sklepie lampę biurkową. Niestety po dwóch dniach przestała działać, mimo że wymieniłam żarówkę. Lampy potrzebuję do pracy, dlatego zależy mi na szybkim rozwiązaniu sprawy. Proszę o wymianę produktu lub zwrot pieniędzy. Mam paragon i mogę przesłać zdjęcie lampy. Proszę również o informację, w jaki sposób należy dostarczyć uszkodzony produkt.", "final-writing-2": "Najchętniej odpoczywam w małym parku niedaleko mojego domu. Jest tam dużo drzew, a przy ścieżkach stoją ławki. Latem można usiąść w cieniu i czytać książkę. Zwykle chodzę tam po pracy, kiedy potrzebuję ciszy. Czasami spotykam sąsiadów i rozmawiamy o codziennych sprawach. Lubię ten park, ponieważ nie muszę daleko jechać, żeby spędzić czas na świeżym powietrzu.", "final-writing-3": "W zeszłą sobotę obejrzałam film o rodzinie, która przeprowadza się z dużego miasta na wieś. Początkowo bohaterowie mają wiele problemów, ale z czasem poznają sąsiadów i zaczynają czuć się jak w domu. Najbardziej podobały mi się naturalne dialogi i piękne zdjęcia. Niektóre sceny były jednak zbyt długie. Polecam ten film osobom, które lubią spokojne historie o codziennym życiu."});
const checks = ['I addressed every point in the task.', 'My greeting and ending fit the reader.', 'I used connectors to link my ideas.', 'I checked verb forms, cases, and Polish letters.', 'I read my draft aloud and revised an unclear sentence.'];
export default function WritingStudio() {
  const [id, setId] = useState('invite');
  const [drafts, setDrafts] = useLearningValue('lebw.writing.drafts', {});
  const [checked, setChecked] = useState({});
  const [message, setMessage] = useState('');
  const [showModel, setShowModel] = useState(false);
  const prompt = prompts.find(p => p.id === id);
  const min = prompt.min ?? 30, max = prompt.max ?? 65;
  const text = safeDrafts(drafts, prompts.map(p => p.id))[id] || '';
  const words = text.trim() ? text.trim().split(/\s+/u).length : 0;
  function updateDraft(value) {
    const next = {
      ...safeDrafts(drafts, prompts.map(p => p.id)),
      [id]: value.slice(0, 10000)
    };
    setDrafts(next);
    setMessage('Draft updated.');
  }
  return <main className="refresh-root"><header className="refresh-heading"><span className="refresh-kicker">B1 WRITING STUDIO</span><h1>Your ideas. In Polish.</h1><p>Plan it, write it, make it clearer. This is guided practice, with self-review rather than an automatic exam grade.</p></header><nav className="refresh-chips" aria-label="Writing prompts">{prompts.map(p => <button key={p.id} aria-pressed={id === p.id} onClick={() => {
        setId(p.id);
        setChecked({});
        setShowModel(false);
      }}><IconText>{p.title}</IconText></button>)}</nav><div className="refresh-writing-layout"><section className="refresh-panel"><h2><IconText>{prompt.title}</IconText></h2><p><IconText>{prompt.situation}</IconText></p><ul>{prompt.points.map(point => <li key={point}><IconText>{point}</IconText></li>)}</ul><p className="refresh-note">Practice target: {min}–{max} words. Official exam tasks have their own lengths and instructions.</p><h3>Build a quick plan</h3><p>Opening → task point 1 → task point 2 → task point 3 → ending.</p><label htmlFor="writing-draft">Your draft</label><textarea id="writing-draft" lang="pl" value={text} placeholder="Twoja wiadomość…" maxLength={10000} onChange={e => updateDraft(e.target.value)} /><div className="refresh-writing-stats"><span><IconText>{words}</IconText> words · target {min}–{max}</span><span><IconText>{words === 0 ? 'Start with one sentence.' : words < min ? 'Keep developing your ideas.' : words <= max ? 'Within the practice word target.' : 'Try making a few sentences more concise.'}</IconText></span></div><p className="refresh-saved-note" role="status"><IconText>{message}</IconText></p></section><aside><section className="refresh-panel"><h2>Make it your own</h2><p>Useful bridges between ideas:</p><div lang="pl">{['ponieważ', 'dlatego', 'najpierw', 'potem', 'chociaż', 'na przykład'].map(w => <span className="refresh-word-chip" key={w}><IconText>{w}</IconText></span>)}</div><button className="refresh-secondary" style={{
            marginTop: 20
          }} aria-expanded={showModel} onClick={() => setShowModel(!showModel)}><AppIcon name="lightbulb" /> <IconText>{showModel ? 'Hide' : 'Show'}</IconText> model answer</button>{showModel && <div className="refresh-note" lang="pl"><p><IconText>{prompt.opening}</IconText><PolishListen text={prompt.opening} compact /></p><p><IconText>{models[prompt.id]}</IconText></p><p><IconText>{prompt.ending}</IconText><PolishListen text={prompt.ending} compact /></p></div>}<h3>Review before you finish</h3><div className="refresh-checklist">{checks.map((c, i) => <label key={c}><input type="checkbox" checked={!!checked[i]} onChange={e => setChecked({
                ...checked,
                [i]: e.target.checked
              })} /><span><IconText>{c}</IconText></span></label>)}</div><p className="refresh-saved-note" aria-live="polite"><IconText>{Object.values(checked).filter(Boolean).length}</IconText> of <IconText>{checks.length}</IconText> self-review steps checked</p>{checks.every((_, i) => checked[i]) && <div className="refresh-note"><AppIcon name="check" /> You have reviewed your draft. Ask a teacher or language partner for feedback on accuracy and task fulfilment.</div>}</section><p className="refresh-saved-note"><AccountSaveStatus /> For exam practice, use <a className="text-red-600 underline" href="https://certyfikatpolski.pl/o-egzaminie/zbiory-zadan/" target="_blank" rel="noreferrer">official sample tasks</a>.</p></aside></div></main>;
}

const q=(q,options,correct,hint,full)=>({q,options,correct,hint,full});
export const casePractice={
 mianownik:{title:'Mianownik · Who or what?',purpose:'Name the person or thing doing something.',examples:[['To jest mój brat.','This is my brother.'],['Moje okna są otwarte.','My windows are open.']],questions:[q('___ czyta książkę. (woman)',['Kobieta','Kobietę','Kobietą'],'Kobieta','The woman is doing the reading.','Kobieta czyta książkę.'),q('To jest ___. (house)',['domu','dom','domem'],'dom','To jest introduces a name or identity in nominative.','To jest dom.')]},
 'dopełniacz':{title:'Dopełniacz · Without or whose?',purpose:'Express absence, possession and many quantities.',examples:[['Nie mam czasu.','I have no time.'],['To jest książka Anny.','This is Anna’s book.']],questions:[q('Nie mam ___. (time)',['czas','czasu','czasem'],'czasu','Negation changes the accusative object to genitive here.','Nie mam czasu.'),q('Herbata bez ___. (sugar)',['cukier','cukrem','cukru'],'cukru','Bez requires genitive.','Herbata bez cukru.')]},
 celownik:{title:'Celownik · To whom?',purpose:'Identify the recipient or person receiving help.',examples:[['Pomagam mamie.','I help my mum.'],['Daję prezent bratu.','I give my brother a present.']],questions:[q('Pomagam ___. (mum)',['mamę','mamie','mamą'],'mamie','Pomagać takes dative.','Pomagam mamie.'),q('Dziękuję ___. (you)',['tobą','ciebie','ci'],'ci','Dziękować takes dative.','Dziękuję ci.')]},
 biernik:{title:'Biernik · What do I see or buy?',purpose:'Name the direct object of many everyday actions.',examples:[['Piję kawę.','I drink coffee.'],['Widzę psa.','I see a dog.']],questions:[q('Poproszę ___. (coffee)',['kawa','kawę','kawy'],'kawę','Feminine kawa becomes kawę here.','Poproszę kawę.'),q('Widzę ___. (dog)',['pies','psu','psa'],'psa','Masculine animate pies takes psa in accusative.','Widzę psa.')]},
 narzednik:{title:'Narzędnik · With whom or what?',purpose:'Talk about company, tools and professions.',examples:[['Jadę autobusem.','I travel by bus.'],['Jestem nauczycielem.','I am a teacher.']],questions:[q('Jadę ___. (bus)',['autobus','autobusem','autobusu'],'autobusem','Transport without a preposition often uses instrumental.','Jadę autobusem.'),q('Idę z ___. (mum)',['mamą','mamę','mamie'],'mamą','Z meaning with takes instrumental.','Idę z mamą.')]},
 miejscownik:{title:'Miejscownik · Where or about what?',purpose:'Describe location or a topic after certain prepositions.',examples:[['Mieszkam w Polsce.','I live in Poland.'],['Myślę o pracy.','I think about work.']],questions:[q('Mieszkam w ___. (Poland)',['Polskę','Polsce','Polską'],'Polsce','W describing location takes locative.','Mieszkam w Polsce.'),q('Myślę o ___. (work)',['pracę','pracą','pracy'],'pracy','O meaning about takes locative here.','Myślę o pracy.')]},
 wolacz:{title:'Wołacz · Calling someone',purpose:'Address someone directly.',examples:[['Mamo, chodź tutaj!','Mum, come here!'],['Anno, dziękuję!','Anna, thank you!']],questions:[q('___, chodź tutaj! (mum)',['Mama','Mamę','Mamo'],'Mamo','Mamo is the traditional direct address form.','Mamo, chodź tutaj!'),q('___, dziękuję! (Anna)',['Anno','Annę','Anny'],'Anno','Anna becomes Anno in direct address.','Anno, dziękuję!')]}
};

casePractice["dopełniacz"].questions.push(...[
  {
    "q": "Nie mam wolnego ___. (I have no free time.)",
    "options": [
      "czasu",
      "czas",
      "czasem"
    ],
    "correct": "czasu",
    "hint": "After nie mam, use the genitive.",
    "full": "Nie mam wolnego czasu."
  },
  {
    "q": "Szukam nowej ___. (I am looking for a new job.)",
    "options": [
      "pracą",
      "pracy",
      "pracę"
    ],
    "correct": "pracy",
    "hint": "Szukać takes the genitive.",
    "full": "Szukam nowej pracy."
  },
  {
    "q": "Wracam z ___ o szóstej. (I return from work at six.)",
    "options": [
      "pracę",
      "pracą",
      "pracy"
    ],
    "correct": "pracy",
    "hint": "Z meaning from takes the genitive.",
    "full": "Wracam z pracy o szóstej."
  },
  {
    "q": "Potrzebuję ważnego ___. (I need an important document.)",
    "options": [
      "dokumentu",
      "dokument",
      "dokumentem"
    ],
    "correct": "dokumentu",
    "hint": "Potrzebować takes the genitive.",
    "full": "Potrzebuję ważnego dokumentu."
  },
  {
    "q": "Nie piję ___ wieczorem. (I do not drink coffee in the evening.)",
    "options": [
      "kawą",
      "kawy",
      "kawę"
    ],
    "correct": "kawy",
    "hint": "Negation changes this direct object to genitive.",
    "full": "Nie piję kawy wieczorem."
  }
]);
casePractice["celownik"].questions.push(...[
  {
    "q": "Pomagam młodszemu ___. (I help my younger brother.)",
    "options": [
      "brata",
      "bratem",
      "bratu"
    ],
    "correct": "bratu",
    "hint": "Pomagać takes the dative.",
    "full": "Pomagam młodszemu bratu."
  },
  {
    "q": "Dziękuję ___ za pomoc. (Thank you, madam, for your help.)",
    "options": [
      "pani",
      "panią",
      "paniom"
    ],
    "correct": "pani",
    "hint": "Dziękować takes the dative.",
    "full": "Dziękuję pani za pomoc."
  },
  {
    "q": "Przyglądam się nowemu ___. (I am looking closely at the new building.)",
    "options": [
      "budynkiem",
      "budynkowi",
      "budynku"
    ],
    "correct": "budynkowi",
    "hint": "Przyglądać się takes the dative.",
    "full": "Przyglądam się nowemu budynkowi."
  },
  {
    "q": "Dzięki ___ znalazłam pracę. (Thanks to my friend I found a job.)",
    "options": [
      "koleżankę",
      "koleżanką",
      "koleżance"
    ],
    "correct": "koleżance",
    "hint": "Dzięki takes the dative.",
    "full": "Dzięki koleżance znalazłam pracę."
  }
]);
casePractice["biernik"].questions.push(...[
  {
    "q": "Czytam ciekawą ___. (I am reading an interesting book.)",
    "options": [
      "książkę",
      "książka",
      "książką"
    ],
    "correct": "książkę",
    "hint": "Czytać takes an accusative object.",
    "full": "Czytam ciekawą książkę."
  },
  {
    "q": "Czekam na ___. (I am waiting for the bus.)",
    "options": [
      "autobusem",
      "autobus",
      "autobusu"
    ],
    "correct": "autobus",
    "hint": "Czekać na takes the accusative.",
    "full": "Czekam na autobus."
  },
  {
    "q": "Zaprosiłam dobrego ___. (I invited a good male friend.)",
    "options": [
      "kolega",
      "kolegą",
      "kolegę"
    ],
    "correct": "kolegę",
    "hint": "Zaprosić takes the accusative.",
    "full": "Zaprosiłam dobrego kolegę."
  },
  {
    "q": "Odwiedzamy naszych ___. (We are visiting our parents.)",
    "options": [
      "rodziców",
      "rodzice",
      "rodzicami"
    ],
    "correct": "rodziców",
    "hint": "Masculine-personal plural accusative matches genitive.",
    "full": "Odwiedzamy naszych rodziców."
  }
]);
casePractice["narzednik"].questions.push(...[
  {
    "q": "Interesuję się ___. (I am interested in history.)",
    "options": [
      "historii",
      "historią",
      "historię"
    ],
    "correct": "historią",
    "hint": "Interesować się takes the instrumental.",
    "full": "Interesuję się historią."
  },
  {
    "q": "Rozmawiam z ___. (I am talking with my neighbour.)",
    "options": [
      "sąsiada",
      "sąsiadzie",
      "sąsiadem"
    ],
    "correct": "sąsiadem",
    "hint": "Z meaning with takes the instrumental.",
    "full": "Rozmawiam z sąsiadem."
  },
  {
    "q": "Jadę do miasta ___. (I am going to town by tram.)",
    "options": [
      "tramwajem",
      "tramwaju",
      "tramwaj"
    ],
    "correct": "tramwajem",
    "hint": "Use instrumental for means of transport.",
    "full": "Jadę do miasta tramwajem."
  },
  {
    "q": "Moja siostra jest ___. (My sister is a doctor.)",
    "options": [
      "lekarkę",
      "lekarką",
      "lekarka"
    ],
    "correct": "lekarką",
    "hint": "A profession after być uses instrumental.",
    "full": "Moja siostra jest lekarką."
  }
]);
casePractice["miejscownik"].questions.push(...[
  {
    "q": "Mieszkamy w małym ___. (We live in a small town.)",
    "options": [
      "miasta",
      "miastem",
      "mieście"
    ],
    "correct": "mieście",
    "hint": "W for location takes locative.",
    "full": "Mieszkamy w małym mieście."
  },
  {
    "q": "Myślę o ___. (I am thinking about the future.)",
    "options": [
      "przyszłości",
      "przyszłość",
      "przyszłością"
    ],
    "correct": "przyszłości",
    "hint": "Myśleć o takes locative.",
    "full": "Myślę o przyszłości."
  },
  {
    "q": "Spotkamy się przy ___. (We will meet by the station.)",
    "options": [
      "dworcem",
      "dworcu",
      "dworca"
    ],
    "correct": "dworcu",
    "hint": "Przy takes locative.",
    "full": "Spotkamy się przy dworcu."
  },
  {
    "q": "Po ___ pójdziemy na spacer. (After lunch we will go for a walk.)",
    "options": [
      "obiadu",
      "obiadem",
      "obiedzie"
    ],
    "correct": "obiedzie",
    "hint": "Po meaning after takes locative.",
    "full": "Po obiedzie pójdziemy na spacer."
  }
]);
casePractice["mianownik"].questions.push(...[
  {
    "q": "Nowi ___ mieszkają obok. (The new neighbours live next door.)",
    "options": [
      "sąsiedzi",
      "sąsiadów",
      "sąsiadami"
    ],
    "correct": "sąsiedzi",
    "hint": "The subject uses nominative.",
    "full": "Nowi sąsiedzi mieszkają obok."
  },
  {
    "q": "Te dzieci są ___. (These children are tired.)",
    "options": [
      "zmęczonych",
      "zmęczone",
      "zmęczeni"
    ],
    "correct": "zmęczone",
    "hint": "Dzieci takes non-masculine-personal plural agreement.",
    "full": "Te dzieci są zmęczone."
  }
]);
casePractice["wolacz"].questions.push(...[
  {
    "q": "Panie ___, proszę zaczekać. (Mr Marek, please wait.)",
    "options": [
      "Marek",
      "Markiem",
      "Marku"
    ],
    "correct": "Marku",
    "hint": "Use vocative when addressing someone directly.",
    "full": "Panie Marku, proszę zaczekać."
  },
  {
    "q": "Droga ___, dziękuję za list. (Dear Ania, thank you for the letter.)",
    "options": [
      "Aniu",
      "Ania",
      "Anią"
    ],
    "correct": "Aniu",
    "hint": "Ania becomes Aniu in vocative.",
    "full": "Droga Aniu, dziękuję za list."
  }
]);
casePractice["dopełniacz"].questions.push(...[
  {
    "q": "Nie otrzymałam jeszcze ___ na mój list. (I have not yet received a reply to my letter.)",
    "options": [
      "odpowiedzi",
      "odpowiedź",
      "odpowiedzią"
    ],
    "correct": "odpowiedzi",
    "hint": "Negated direct object: genitive.",
    "full": "Nie otrzymałam jeszcze odpowiedzi na mój list."
  },
  {
    "q": "Brakuje nam wolnego ___. (We lack free time.)",
    "options": [
      "czas",
      "czasem",
      "czasu"
    ],
    "correct": "czasu",
    "hint": "Brakować takes genitive for what is missing.",
    "full": "Brakuje nam wolnego czasu."
  },
  {
    "q": "Wracam właśnie z ___. (I am just returning from work.)",
    "options": [
      "pracą",
      "pracy",
      "pracę"
    ],
    "correct": "pracy",
    "hint": "Z meaning from takes genitive.",
    "full": "Wracam właśnie z pracy."
  }
]);

casePractice["celownik"].questions.push(...[
  {
    "q": "Przyglądam się nowemu ___. (I am looking closely at the new building.)",
    "options": [
      "budynkowi",
      "budynek",
      "budynkiem"
    ],
    "correct": "budynkowi",
    "hint": "Przyglądać się takes dative.",
    "full": "Przyglądam się nowemu budynkowi."
  },
  {
    "q": "Dziękujemy wszystkim ___. (We thank all participants.)",
    "options": [
      "uczestników",
      "uczestnikami",
      "uczestnikom"
    ],
    "correct": "uczestnikom",
    "hint": "Dziękować takes dative for the person.",
    "full": "Dziękujemy wszystkim uczestnikom."
  },
  {
    "q": "Oddałam książkę ___. (I returned the book to my friend.)",
    "options": [
      "koleżanką",
      "koleżance",
      "koleżankę"
    ],
    "correct": "koleżance",
    "hint": "The recipient takes dative.",
    "full": "Oddałam książkę koleżance."
  }
]);

casePractice["biernik"].questions.push(...[
  {
    "q": "Zaprosiłem nowych ___ na kolację. (I invited the new neighbours to dinner.)",
    "options": [
      "sąsiadów",
      "sąsiedzi",
      "sąsiadami"
    ],
    "correct": "sąsiadów",
    "hint": "Masculine-personal plural accusative matches genitive.",
    "full": "Zaprosiłem nowych sąsiadów na kolację."
  },
  {
    "q": "Proszę podpisać tę ___. (Please sign this agreement.)",
    "options": [
      "umowa",
      "umową",
      "umowę"
    ],
    "correct": "umowę",
    "hint": "The direct object takes accusative.",
    "full": "Proszę podpisać tę umowę."
  },
  {
    "q": "Czekamy na ___ wiadomość. (We are waiting for an important message.)",
    "options": [
      "ważna",
      "ważną",
      "ważnej"
    ],
    "correct": "ważną",
    "hint": "Czekać na takes accusative.",
    "full": "Czekamy na ważną wiadomość."
  }
]);

casePractice["narzednik"].questions.push(...[
  {
    "q": "Zajmuję się ___ klientów. (I deal with customer service.)",
    "options": [
      "obsługą",
      "obsługę",
      "obsługi"
    ],
    "correct": "obsługą",
    "hint": "Zajmować się takes instrumental.",
    "full": "Zajmuję się obsługą klientów."
  },
  {
    "q": "Rozmawiałam z nowym ___. (I spoke with the new manager.)",
    "options": [
      "kierownika",
      "kierownikowi",
      "kierownikiem"
    ],
    "correct": "kierownikiem",
    "hint": "Z meaning with takes instrumental.",
    "full": "Rozmawiałam z nowym kierownikiem."
  },
  {
    "q": "Jedziemy nad morze ___. (We are going to the seaside by car.)",
    "options": [
      "samochód",
      "samochodem",
      "samochodu"
    ],
    "correct": "samochodem",
    "hint": "Means of transport takes instrumental.",
    "full": "Jedziemy nad morze samochodem."
  }
]);

casePractice["miejscownik"].questions.push(...[
  {
    "q": "Myślimy o wspólnym ___. (We are thinking about a trip together.)",
    "options": [
      "wyjeździe",
      "wyjazd",
      "wyjazdem"
    ],
    "correct": "wyjeździe",
    "hint": "O meaning about takes locative.",
    "full": "Myślimy o wspólnym wyjeździe."
  },
  {
    "q": "Spotkamy się przy głównym ___. (We will meet by the main entrance.)",
    "options": [
      "wejście",
      "wejściem",
      "wejściu"
    ],
    "correct": "wejściu",
    "hint": "Przy takes locative.",
    "full": "Spotkamy się przy głównym wejściu."
  },
  {
    "q": "Po długiej ___ wróciłam do nauki. (After a long break I returned to studying.)",
    "options": [
      "przerwą",
      "przerwie",
      "przerwę"
    ],
    "correct": "przerwie",
    "hint": "Po in this time expression takes locative.",
    "full": "Po długiej przerwie wróciłam do nauki."
  }
]);

casePractice["mianownik"].questions.push(...[
  {
    "q": "Obie koleżanki są ___. (Both female friends are ready.)",
    "options": [
      "gotowe",
      "gotowi",
      "gotowych"
    ],
    "correct": "gotowe",
    "hint": "Non-masculine-personal plural agreement.",
    "full": "Obie koleżanki są gotowe."
  },
  {
    "q": "Ci pracownicy są bardzo ___. (These employees are very experienced.)",
    "options": [
      "doświadczone",
      "doświadczonych",
      "doświadczeni"
    ],
    "correct": "doświadczeni",
    "hint": "Masculine-personal plural agreement.",
    "full": "Ci pracownicy są bardzo doświadczeni."
  }
]);

casePractice["wolacz"].questions.push(...[
  {
    "q": "Drogi ___, dziękuję za pomoc. (Dear Piotr, thank you for your help.)",
    "options": [
      "Piotrem",
      "Piotrze",
      "Piotr"
    ],
    "correct": "Piotrze",
    "hint": "Direct address uses vocative.",
    "full": "Drogi Piotrze, dziękuję za pomoc."
  },
  {
    "q": "Pani ___, czy ma pani chwilę? (Ms Anna, do you have a moment?)",
    "options": [
      "Anno",
      "Anna",
      "Anną"
    ],
    "correct": "Anno",
    "hint": "Anna becomes Anno in direct address.",
    "full": "Pani Anno, czy ma pani chwilę?"
  }
]);

casePractice["celownik"].questions.push({"q": "Dzięki ___ (pomoc) zdążyliśmy na pociąg.", "options": ["pomocy", "pomocą", "pomoc"], "correct": "pomocy", "hint": "Dzięki takes dative.", "full": "Dzięki pomocy zdążyliśmy na pociąg."});

casePractice["celownik"].questions.push({"q": "Wbrew ___ (rada) lekarza poszedł do pracy.", "options": ["radę", "radą", "radzie"], "correct": "radzie", "hint": "Wbrew takes dative.", "full": "Wbrew radzie lekarza poszedł do pracy."});

casePractice["dopełniacz"].questions.push({"q": "Nie mogę znaleźć ___ (klucz, plural).", "options": ["kluczami", "kluczy", "klucze"], "correct": "kluczy", "hint": "Negated direct object takes genitive.", "full": "Nie mogę znaleźć kluczy."});

casePractice["celownik"].questions.push({"q": "Przyglądam się ___ (obraz).", "options": ["obrazowi", "obrazem", "obrazu"], "correct": "obrazowi", "hint": "Przyglądać się takes dative.", "full": "Przyglądam się obrazowi."});

casePractice["miejscownik"].questions.push({"q": "Zależy mi na ___ (spokój).", "options": ["spokój", "spokojem", "spokoju"], "correct": "spokoju", "hint": "Zależeć na takes locative.", "full": "Zależy mi na spokoju."});

casePractice["miejscownik"].questions.push({"q": "Rozmawiamy o ___ (podróż, plural).", "options": ["podróżami", "podróżach", "podróże"], "correct": "podróżach", "hint": "O takes locative here.", "full": "Rozmawiamy o podróżach."});

casePractice["dopełniacz"].questions.push({"q": "Wracam z ___ (biblioteka).", "options": ["biblioteki", "bibliotece", "biblioteką"], "correct": "biblioteki", "hint": "Z meaning from takes genitive.", "full": "Wracam z biblioteki."});

casePractice["narzednik"].questions.push({"q": "Idę z ___ (siostra).", "options": ["siostry", "siostrę", "siostrą"], "correct": "siostrą", "hint": "Z meaning with takes instrumental.", "full": "Idę z siostrą."});

casePractice["biernik"].questions.push({"q": "Położyłem telefon na ___ (stół).", "options": ["stołem", "stół", "stole"], "correct": "stół", "hint": "Na with destination takes accusative.", "full": "Położyłem telefon na stół."});

casePractice["miejscownik"].questions.push({"q": "Telefon leży na ___ (stół).", "options": ["stole", "stół", "stołem"], "correct": "stole", "hint": "Na with location takes locative.", "full": "Telefon leży na stole."});

casePractice["dopełniacz"].questions.push({"q": "Nie znam ___ (ten człowiek).", "options": ["ten człowiek", "tym człowiekiem", "tego człowieka"], "correct": "tego człowieka", "hint": "Negation takes genitive here.", "full": "Nie znam tego człowieka."});

casePractice["biernik"].questions.push({"q": "Widzę ___ (nowy student).", "options": ["nowym studentem", "nowego studenta", "nowy student"], "correct": "nowego studenta", "hint": "Masculine animate accusative matches genitive.", "full": "Widzę nowego studenta."});

casePractice["mianownik"].questions.push({"q": "Wszyscy ___ (student) przyszli punktualnie.", "options": ["studenci", "studentów", "studentami"], "correct": "studenci", "hint": "Masculine personal nominative plural.", "full": "Wszyscy studenci przyszli punktualnie."});

casePractice["mianownik"].questions.push({"q": "Dwie ___ (kobieta) czekają na autobus.", "options": ["kobiet", "kobietami", "kobiety"], "correct": "kobiety", "hint": "Dwie takes nominative plural here.", "full": "Dwie kobiety czekają na autobus."});

casePractice["dopełniacz"].questions.push({"q": "Pięć ___ (osoba) zapisało się na kurs.", "options": ["osobami", "osób", "osoby"], "correct": "osób", "hint": "Pięć takes genitive plural here.", "full": "Pięć osób zapisało się na kurs."});

casePractice["narzednik"].questions.push({"q": "Rozmawiałam z pięcioma ___ (osoba).", "options": ["osobami", "osób", "osoby"], "correct": "osobami", "hint": "Z meaning with takes instrumental.", "full": "Rozmawiałam z pięcioma osobami."});

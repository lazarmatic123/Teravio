export const patients = [
  {
    id: 1,
    fullName: 'Marko Petrović',
    dateOfBirth: '1985-03-12',
    placeOfBirth: 'Beograd',
    jmbg: '1203985712345',
    doctor: 'Dr Ana Jovanović',
    medicalHistory: [
      {
        name: 'Hipertenzija',
        category: 'Hronično',
        description: 'Povišen krvni pritisak uz povremene glavobolje i umor.',
        examinations: [
          {
            date: '2023-01-15',
            notes:
              'Pritisak 150/95. Uveden ACE inhibitor, kontrola za 30 dana.',
          },
          {
            date: '2023-02-16',
            notes: 'Pritisak 135/85. Terapija nastaviti, redukovati so.',
          },
        ],
      },
      {
        name: 'Gripa',
        category: 'Infektivno',
        description: 'Sezonska virusna infekcija sa povišenom temperaturom.',
        examinations: [
          {
            date: '2024-02-10',
            notes: 'Temperatura 38.5. Simptomatska terapija, mirovanje.',
          },
          {
            date: '2024-02-14',
            notes: 'Stanje bolje, bez temperature. Nastaviti hidrataciju.',
          },
        ],
      },
    ],
  },
  {
    id: 2,
    fullName: 'Jelena Nikolić',
    dateOfBirth: '1992-07-22',
    placeOfBirth: 'Novi Sad',
    jmbg: '2207992712346',
    doctor: 'Dr Nikola Savić',
    medicalHistory: [
      {
        name: 'Alergijski rinitis',
        category: 'Alergija',
        description: 'Sezonska alergija (polen) sa kijanjem i zapušenim nosom.',
        examinations: [
          {
            date: '2023-04-18',
            notes: 'Preporučen antihistaminik + sprej po potrebi.',
          },
          {
            date: '2023-05-02',
            notes: 'Simptomi stabilni. Nastaviti terapiju do kraja sezone.',
          },
        ],
      },
      {
        name: 'Akutni bronhitis',
        category: 'Respiratorno',
        description: 'Kašalj i otežano disanje nakon virusne infekcije.',
        examinations: [
          {
            date: '2024-01-05',
            notes: 'Auskultacija: produžen ekspirijum. Preporučena inhalacija.',
          },
          {
            date: '2024-01-12',
            notes: 'Kašalj se smanjio. Kontrola po potrebi.',
          },
        ],
      },
    ],
  },
  {
    id: 3,
    fullName: 'Stefan Ilić',
    dateOfBirth: '1978-11-04',
    placeOfBirth: 'Niš',
    jmbg: '0411978712347',
    doctor: 'Dr Milica Pavlović',
    medicalHistory: [
      {
        name: 'Dijabetes tip 2',
        category: 'Hronično',
        description: 'Povišene vrednosti glukoze, povremena žeđ i umor.',
        examinations: [
          {
            date: '2022-10-20',
            notes: 'HbA1c povišen. Uveden metformin, dijetetski režim.',
          },
          {
            date: '2023-01-25',
            notes: 'Bolja kontrola glikemije. Nastaviti terapiju.',
          },
        ],
      },
      {
        name: 'Bol u leđima (lumbalgija)',
        category: 'Ortopedija',
        description: 'Bol u donjem delu leđa nakon fizičkog napora.',
        examinations: [
          {
            date: '2024-06-03',
            notes: 'Preporučene vežbe i fizioterapija, analgetik po potrebi.',
          },
          {
            date: '2024-06-24',
            notes: 'Poboljšanje. Nastaviti vežbe, korekcija posture.',
          },
        ],
      },
    ],
  },
  {
    id: 4,
    fullName: 'Milica Stojanović',
    dateOfBirth: '2001-01-19',
    placeOfBirth: 'Kragujevac',
    jmbg: '1901001712348',
    doctor: 'Dr Ana Jovanović',
    medicalHistory: [
      {
        name: 'Anksioznost',
        category: 'Psihijatrija',
        description: 'Povišena anksioznost u stresnim periodima.',
        examinations: [
          {
            date: '2023-03-11',
            notes: 'Preporučena psihoterapija, tehnike disanja.',
          },
          { date: '2023-04-08', notes: 'Napredak. Nastaviti sa savetovanjem.' },
        ],
      },
      {
        name: 'Gastritis',
        category: 'Gastroenterologija',
        description: 'Gorušica i nelagodnost u želucu.',
        examinations: [
          {
            date: '2024-09-02',
            notes: 'Preporučen PPI 14 dana, izbegavati začinjeno.',
          },
          {
            date: '2024-09-16',
            notes: 'Simptomi znatno bolji. Dijeta nastaviti.',
          },
        ],
      },
    ],
  },
  {
    id: 5,
    fullName: 'Nikola Jovanović',
    dateOfBirth: '1989-05-30',
    placeOfBirth: 'Subotica',
    jmbg: '3005989712349',
    doctor: 'Dr Ivan Marković',
    medicalHistory: [
      {
        name: 'Povišen holesterol',
        category: 'Kardiologija',
        description: 'Dislipidemija otkrivena na sistematskom pregledu.',
        examinations: [
          {
            date: '2023-07-07',
            notes: 'Preporučena ishrana + fizička aktivnost.',
          },
          { date: '2023-10-09', notes: 'Vrednosti bolje, nastaviti režim.' },
        ],
      },
      {
        name: 'Sinusitis',
        category: 'ORL',
        description: 'Upala sinusa sa glavoboljom i pritiskom u licu.',
        examinations: [
          {
            date: '2024-12-02',
            notes: 'Terapija: sprej + ispiranje, po potrebi antibiotik.',
          },
          {
            date: '2024-12-10',
            notes: 'Stanje stabilno. Kontrola samo ako se vrati bol.',
          },
        ],
      },
    ],
  },
  {
    id: 6,
    fullName: 'Ivana Ristić',
    dateOfBirth: '1975-09-08',
    placeOfBirth: 'Pančevo',
    jmbg: '0809975712350',
    doctor: 'Dr Milica Pavlović',
    medicalHistory: [
      {
        name: 'Astma',
        category: 'Respiratorno',
        description: 'Hronična astma sa povremenim egzacerbacijama.',
        examinations: [
          {
            date: '2023-02-02',
            notes: 'Usklađena inhalaciona terapija, edukacija o okidačima.',
          },
          {
            date: '2023-08-18',
            notes: 'Stabilno. Nastaviti terapiju i kontrolu na 6 meseci.',
          },
        ],
      },
      {
        name: 'Upala grla',
        category: 'Infektivno',
        description: 'Bolno grlo i otežano gutanje.',
        examinations: [
          { date: '2024-03-21', notes: 'Bris grla, simptomatska terapija.' },
          {
            date: '2024-03-25',
            notes: 'Nalaz negativan na bakterije. Poboljšanje.',
          },
        ],
      },
    ],
  },
  {
    id: 7,
    fullName: 'Petar Đorđević',
    dateOfBirth: '1998-02-14',
    placeOfBirth: 'Čačak',
    jmbg: '1402998712351',
    doctor: 'Dr Nikola Savić',
    medicalHistory: [
      {
        name: 'Povreda kolena',
        category: 'Ortopedija',
        description: 'Uganuće kolena tokom sportskih aktivnosti.',
        examinations: [
          {
            date: '2023-09-03',
            notes: 'RICE protokol, elastični zavoj, mirovanje.',
          },
          { date: '2023-09-17', notes: 'Smanjen otok. Uvedene vežbe jačanja.' },
        ],
      },
      {
        name: 'Dermatitis',
        category: 'Dermatologija',
        description: 'Svrab i crvenilo kože na šakama.',
        examinations: [
          { date: '2024-01-29', notes: 'Krema + izbegavanje iritansa.' },
          { date: '2024-02-12', notes: 'Poboljšanje. Nastaviti negu kože.' },
        ],
      },
    ],
  },
  {
    id: 8,
    fullName: 'Sara Lazić',
    dateOfBirth: '2003-06-06',
    placeOfBirth: 'Zemun',
    jmbg: '0606003712352',
    doctor: 'Dr Ana Jovanović',
    medicalHistory: [
      {
        name: 'Anemija',
        category: 'Hematologija',
        description: 'Sniženi hemoglobin i umor.',
        examinations: [
          {
            date: '2023-11-10',
            notes: 'Preporučen gvožđe + kontrola krvi za 6 nedelja.',
          },
          { date: '2023-12-22', notes: 'Hb porastao. Nastaviti još 1 mesec.' },
        ],
      },
      {
        name: 'Akne',
        category: 'Dermatologija',
        description: 'Umerene akne na licu i leđima.',
        examinations: [
          {
            date: '2024-04-04',
            notes: 'Topikalna terapija + higijenski režim.',
          },
          { date: '2024-05-09', notes: 'Vidno poboljšanje. Nastaviti.' },
        ],
      },
    ],
  },
  {
    id: 9,
    fullName: 'Vladimir Popov',
    dateOfBirth: '1969-12-27',
    placeOfBirth: 'Sombor',
    jmbg: '2712969712353',
    doctor: 'Dr Ivan Marković',
    medicalHistory: [
      {
        name: 'Koronarna bolest',
        category: 'Kardiologija',
        description: 'Stabilna angina, praćenje i terapija.',
        examinations: [
          {
            date: '2022-05-14',
            notes:
              'Terapija optimizovana, preporučena fizička aktivnost u granicama.',
          },
          { date: '2023-05-20', notes: 'Stabilno, bez novih tegoba.' },
        ],
      },
      {
        name: 'Refluks (GERB)',
        category: 'Gastroenterologija',
        description: 'Gorušica nakon obroka, naročito uveče.',
        examinations: [
          { date: '2024-10-01', notes: 'PPI 4 nedelje, režim ishrane.' },
          {
            date: '2024-10-29',
            notes: 'Simptomi pod kontrolom. Nastaviti dijetu.',
          },
        ],
      },
    ],
  },
  {
    id: 10,
    fullName: 'Tamara Kovačević',
    dateOfBirth: '1995-10-09',
    placeOfBirth: 'Valjevo',
    jmbg: '0910995712354',
    doctor: 'Dr Milica Pavlović',
    medicalHistory: [
      {
        name: 'Hipotireoza',
        category: 'Endokrinologija',
        description: 'Smanjena funkcija štitne žlezde.',
        examinations: [
          {
            date: '2023-02-27',
            notes: 'Uveden levotiroksin, kontrola TSH za 8 nedelja.',
          },
          { date: '2023-04-24', notes: 'TSH u cilju. Nastaviti istu dozu.' },
        ],
      },
      {
        name: 'Migrena',
        category: 'Neurologija',
        description: 'Epizode jake glavobolje sa mučninom.',
        examinations: [
          {
            date: '2024-07-13',
            notes: 'Okidači identifikovani, terapija po potrebi.',
          },
          {
            date: '2024-08-02',
            notes: 'Smanjena učestalost. Nastaviti praćenje.',
          },
        ],
      },
    ],
  },
  {
    id: 11,
    fullName: 'Dušan Matić',
    dateOfBirth: '1982-04-01',
    placeOfBirth: 'Kruševac',
    jmbg: '0104982712355',
    doctor: 'Dr Nikola Savić',
    medicalHistory: [
      {
        name: 'Kamen u bubregu',
        category: 'Urologija',
        description: 'Renalna kolika i bol u slabinama.',
        examinations: [
          {
            date: '2023-06-30',
            notes: 'Ultrazvuk: manji konkrement. Hidratacija, analgetik.',
          },
          {
            date: '2023-07-20',
            notes: 'Simptomi se smirili. Kontrola UZ za 3 meseca.',
          },
        ],
      },
      {
        name: 'Upala mokraćnih puteva',
        category: 'Urologija',
        description: 'Peckanje pri mokrenju i učestalo mokrenje.',
        examinations: [
          { date: '2024-02-06', notes: 'Urinokultura. Početna terapija.' },
          {
            date: '2024-02-10',
            notes: 'Rezultat: osetljivo na terapiju. Završiti ciklus.',
          },
        ],
      },
    ],
  },
  {
    id: 12,
    fullName: 'Katarina Živković',
    dateOfBirth: '2000-08-25',
    placeOfBirth: 'Šabac',
    jmbg: '2508000712356',
    doctor: 'Dr Ana Jovanović',
    medicalHistory: [
      {
        name: 'Skolioza',
        category: 'Ortopedija',
        description: 'Blaga skolioza, praćenje držanja i vežbe.',
        examinations: [
          {
            date: '2023-01-09',
            notes: 'Preporučene korektivne vežbe, kontrola za 6 meseci.',
          },
          { date: '2023-07-10', notes: 'Stabilno. Nastaviti vežbe.' },
        ],
      },
      {
        name: 'Nespecificične abdominalne tegobe',
        category: 'Gastroenterologija',
        description: 'Povremeni bolovi u stomaku, bez jasnog okidača.',
        examinations: [
          {
            date: '2024-05-03',
            notes: 'Preporučena lagana ishrana, praćenje.',
          },
          { date: '2024-05-24', notes: 'Tegobe ređe. Nastaviti režim.' },
        ],
      },
    ],
  },
  {
    id: 13,
    fullName: 'Aleksandar Simić',
    dateOfBirth: '1971-06-17',
    placeOfBirth: 'Užice',
    jmbg: '1706971712357',
    doctor: 'Dr Ivan Marković',
    medicalHistory: [
      {
        name: 'Hronična opstruktivna bolest pluća (HOBP)',
        category: 'Respiratorno',
        description: 'Dugogodišnji kašalj i otežano disanje.',
        examinations: [
          {
            date: '2022-11-22',
            notes: 'Uvedena inhalaciona terapija, savetovan prestanak pušenja.',
          },
          {
            date: '2023-11-28',
            notes: 'Stabilno. Nastaviti terapiju, kontrola spirometrije.',
          },
        ],
      },
      {
        name: 'Upala sinusa',
        category: 'ORL',
        description: 'Pritisak u predelu čela i zapušen nos.',
        examinations: [
          { date: '2024-01-16', notes: 'Terapija: ispiranje + sprej.' },
          { date: '2024-01-23', notes: 'Poboljšanje. Nastaviti još 5 dana.' },
        ],
      },
    ],
  },
  {
    id: 14,
    fullName: 'Maja Pavlović',
    dateOfBirth: '1987-09-29',
    placeOfBirth: 'Požarevac',
    jmbg: '2909987712358',
    doctor: 'Dr Milica Pavlović',
    medicalHistory: [
      {
        name: 'Insulinska rezistencija',
        category: 'Endokrinologija',
        description: 'Povišen insulin, oscilacije energije.',
        examinations: [
          {
            date: '2023-05-05',
            notes: 'Dijeta sa smanjenim ugljenim hidratima, fizička aktivnost.',
          },
          { date: '2023-08-11', notes: 'Vrednosti bolje. Nastaviti režim.' },
        ],
      },
      {
        name: 'Tenziona glavobolja',
        category: 'Neurologija',
        description: 'Glavobolje povezane sa stresom i napetošću mišića vrata.',
        examinations: [
          {
            date: '2024-03-14',
            notes: 'Vežbe istezanja, pauze od ekrana, analgetik po potrebi.',
          },
          { date: '2024-04-04', notes: 'Ređe tegobe. Nastaviti.' },
        ],
      },
    ],
  },
  {
    id: 15,
    fullName: 'Ognjen Radovanović',
    dateOfBirth: '1990-12-05',
    placeOfBirth: 'Novi Pazar',
    jmbg: '0512990712359',
    doctor: 'Dr Nikola Savić',
    medicalHistory: [
      {
        name: 'Upala uha (otitis)',
        category: 'ORL',
        description: 'Bol u uhu i blago povišena temperatura.',
        examinations: [
          {
            date: '2023-12-01',
            notes: 'Terapija prema kliničkoj slici, kapi.',
          },
          { date: '2023-12-07', notes: 'Stanje bolje. Završiti terapiju.' },
        ],
      },
      {
        name: 'Gastroenteritis',
        category: 'Infektivno',
        description: 'Mučnina, proliv, dehidratacija blagog stepena.',
        examinations: [
          { date: '2024-08-19', notes: 'Rehidratacija, dijeta, praćenje.' },
          {
            date: '2024-08-21',
            notes:
              'Simptomi se povukli. Povratak na normalnu ishranu postepeno.',
          },
        ],
      },
    ],
  },
  {
    id: 16,
    fullName: 'Teodora Vuković',
    dateOfBirth: '2002-02-28',
    placeOfBirth: 'Kraljevo',
    jmbg: '2802002712360',
    doctor: 'Dr Ana Jovanović',
    medicalHistory: [
      {
        name: 'Povreda zgloba (ručje)',
        category: 'Ortopedija',
        description: 'Uganuće ručnog zgloba nakon pada.',
        examinations: [
          { date: '2023-10-12', notes: 'Imobilizacija 7 dana, hladne obloge.' },
          { date: '2023-10-20', notes: 'Bol manji. Postepeno vežbe pokreta.' },
        ],
      },
      {
        name: 'Alergija na hranu (sumnja)',
        category: 'Alergija',
        description: 'Osip nakon određenih namirnica (neprecizno).',
        examinations: [
          {
            date: '2024-02-03',
            notes: 'Vođenje dnevnika ishrane, uput za alergotest.',
          },
          {
            date: '2024-02-24',
            notes: 'Preporučeno izbegavanje sumnjivih namirnica do testiranja.',
          },
        ],
      },
    ],
  },
  {
    id: 17,
    fullName: 'Bojan Milenković',
    dateOfBirth: '1979-07-11',
    placeOfBirth: 'Leskovac',
    jmbg: '1107979712361',
    doctor: 'Dr Ivan Marković',
    medicalHistory: [
      {
        name: 'Giht',
        category: 'Reumatologija',
        description: 'Bol i otok palca stopala, povišena mokraćna kiselina.',
        examinations: [
          {
            date: '2023-01-28',
            notes: 'Akutni napad. Uvedena terapija, dijetetske preporuke.',
          },
          {
            date: '2023-03-02',
            notes: 'Bez napada. Nastaviti kontrolu urata.',
          },
        ],
      },
      {
        name: 'Hipertenzija',
        category: 'Hronično',
        description: 'Povišen pritisak na kontrolama.',
        examinations: [
          {
            date: '2024-04-15',
            notes: 'Uvedena terapija, preporučeno merenje kod kuće.',
          },
          { date: '2024-05-20', notes: 'Bolje vrednosti, nastaviti terapiju.' },
        ],
      },
    ],
  },
  {
    id: 18,
    fullName: 'Nevena Krstić',
    dateOfBirth: '1996-03-03',
    placeOfBirth: 'Zrenjanin',
    jmbg: '0303996712362',
    doctor: 'Dr Milica Pavlović',
    medicalHistory: [
      {
        name: 'Policistični jajnici (PCOS)',
        category: 'Ginekologija',
        description: 'Neredovni ciklusi i hormonske oscilacije.',
        examinations: [
          {
            date: '2023-06-05',
            notes: 'Plan ishrane, preporučena dodatna dijagnostika.',
          },
          { date: '2023-09-11', notes: 'Stabilnije. Nastaviti praćenje.' },
        ],
      },
      {
        name: 'Nedostatak vitamina D',
        category: 'Opšte',
        description: 'Snižene vrednosti vitamina D, umor.',
        examinations: [
          { date: '2024-01-09', notes: 'Suplementacija 8 nedelja.' },
          {
            date: '2024-03-05',
            notes: 'Vrednosti bolje. Preći na održavanje.',
          },
        ],
      },
    ],
  },
  {
    id: 19,
    fullName: 'Filip Pantić',
    dateOfBirth: '1984-08-16',
    placeOfBirth: 'Sremska Mitrovica',
    jmbg: '1608984712363',
    doctor: 'Dr Nikola Savić',
    medicalHistory: [
      {
        name: 'Povišeni trigliceridi',
        category: 'Kardiologija',
        description: 'Poremećaj masnoća u krvi, otkriven laboratorijski.',
        examinations: [
          {
            date: '2023-02-14',
            notes: 'Promena ishrane, smanjenje alkohola i šećera.',
          },
          { date: '2023-06-01', notes: 'Pad triglicerida. Nastaviti režim.' },
        ],
      },
      {
        name: 'Upala kože (folikulitis)',
        category: 'Dermatologija',
        description: 'Sitne upalne promene nakon brijanja.',
        examinations: [
          {
            date: '2024-11-18',
            notes: 'Antiseptik i lokalna terapija, promena rutine brijanja.',
          },
          { date: '2024-11-28', notes: 'Stanje rešeno. Prevencija naglašena.' },
        ],
      },
    ],
  },
  {
    id: 20,
    fullName: 'Jovana Stanković',
    dateOfBirth: '2004-09-13',
    placeOfBirth: 'Beograd',
    jmbg: '1309004712364',
    doctor: 'Dr Ana Jovanović',
    medicalHistory: [
      {
        name: 'Povremene vrtoglavice',
        category: 'Neurologija',
        description: 'Epizode vrtoglavice pri naglom ustajanju.',
        examinations: [
          {
            date: '2023-10-06',
            notes: 'Savetovana hidratacija, proveriti krvnu sliku.',
          },
          {
            date: '2023-10-20',
            notes: 'Nalazi uredni. Edukacija o sporijem ustajanju.',
          },
        ],
      },
      {
        name: 'Prehlada',
        category: 'Infektivno',
        description: 'Zapušen nos i blagi kašalj.',
        examinations: [
          { date: '2024-12-27', notes: 'Simptomatska terapija, mirovanje.' },
          { date: '2025-01-02', notes: 'Simptomi povučeni. Bez komplikacija.' },
        ],
      },
    ],
  },
];

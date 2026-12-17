export const START_WITH_JOB_ID = "20000000-0000-4000-8000-000000000001";

type Seed = {
  key: string;
  name: string;
  headline: string;
  location: string;
  cv: string;
  answer: string;
  score: number;
  summary: string;
  day: string;
};

const seeds: Seed[] = [
  {
    key: "julia",
    name: "Julia Lewandowska",
    headline: "Product Manager · fintech operations",
    location: "Warszawa",
    cv: "Julia Lewandowska — Product Manager\n2023–2026: produkt dla centrum usług wspólnych. Automatyzacja uzgadniania faktur dla 40 księgowych.\n2020–2023: analityczka procesów finansowych.",
    answer:
      "W centrum usług wspólnych zautomatyzowałam uzgadnianie faktur. Mierzyłyśmy czas obsługi i liczbę korekt: czas spadł o 35%, a korekty o połowę. Zaczęłam od jednego procesu i rozszerzałam go dopiero po pilotażu.",
    score: 81,
    summary: "Automatyzacja procesu finansowego z mierzonym efektem i pilotażem.",
    day: "03",
  },
  {
    key: "piotr",
    name: "Piotr Kamiński",
    headline: "Senior Product Manager · SaaS B2B",
    location: "Wrocław",
    cv: "Piotr Kamiński — Senior Product Manager\n2021–2026: platforma SaaS B2B, wdrożenie funkcji opartych na modelach językowych dla 300 klientów.",
    answer:
      "Wprowadziłem do produktu SaaS trzy funkcje oparte na modelach językowych, z których korzysta 300 klientów. Odpowiadałem za roadmapę i współpracę z zespołem ML.",
    score: 83,
    summary: "Duże doświadczenie z funkcjami AI w SaaS B2B, mniej z procesami finansowymi.",
    day: "03",
  },
  {
    key: "natalia",
    name: "Natalia Mazur",
    headline: "Product Manager · e-commerce",
    location: "Poznań",
    cv: "Natalia Mazur — Product Manager\n2020–2026: e-commerce, eksperymenty A/B i optymalizacja lejka zakupowego.",
    answer:
      "Prowadziłam ponad 40 eksperymentów A/B w sklepie internetowym i podniosłam konwersję o 12%. Chcę przenieść podejście eksperymentalne do narzędzi wewnętrznych.",
    score: 80,
    summary: "Silna w eksperymentach i analityce wzrostu, bez doświadczenia w back-office.",
    day: "04",
  },
  {
    key: "michal",
    name: "Michał Dąbrowski",
    headline: "Product Manager · automatyzacja back-office",
    location: "Łódź",
    cv: "Michał Dąbrowski — Product Manager\n2022–2026: automatyzacja back-office w firmie logistycznej. Silnik reguł do obsługi reklamacji.",
    answer:
      "Przy obsłudze reklamacji zespół chciał chatbota, ale po analizie wybraliśmy prosty silnik reguł, bo 80% przypadków było powtarzalnych. Model językowy zostawiliśmy dla wyjątków.",
    score: 79,
    summary: "Automatyzacja back-office z świadomym wyborem rozwiązania bez modelu językowego.",
    day: "04",
  },
  {
    key: "kacper",
    name: "Kacper Wróbel",
    headline: "AI Product Lead · startup B2C",
    location: "Gdańsk",
    cv: "Kacper Wróbel — AI Product Lead\n2023–2026: startup B2C, chatboty i asystenci konwersacyjni, projektowanie promptów.",
    answer:
      "Zbudowałem od zera asystenta konwersacyjnego dla 50 tys. użytkowników. Sam projektuję prompty i testuję modele, szybko dostarczam prototypy.",
    score: 78,
    summary: "Szybkie prototypowanie AI w B2C, mniej pracy z procesami i zespołami operacyjnymi.",
    day: "05",
  },
  {
    key: "ewa",
    name: "Ewa Wójcik",
    headline: "Analityczka biznesowa → Product",
    location: "Warszawa",
    cv: "Ewa Wójcik — Business Analyst\n2019–2026: procesy zobowiązań (accounts payable), obsługa wyjątków, współpraca z zespołami finansowymi.",
    answer:
      "Od sześciu lat pracuję z działem zobowiązań. Opisałam 30 typów wyjątków w obsłudze faktur i wspólnie z zespołem ograniczyliśmy ręczne poprawki. Chcę przejść do roli produktowej.",
    score: 77,
    summary:
      "Głęboka znajomość wyjątków w procesach finansowych, mniej doświadczenia jako właścicielka produktu.",
    day: "05",
  },
];

export const scenarioPeople = seeds.map((s) => ({
  id: `candidate-scenario-${s.key}`,
  role: "candidate" as const,
  scenario: true,
  name: s.name,
  headline: s.headline,
  bio: "",
  location: s.location,
  cv: s.cv,
  exampleScore: s.score,
  exampleSummary: s.summary,
}));

export const scenarioApplications = seeds.map((s) => ({
  id: `application-scenario-${s.key}`,
  candidateId: `candidate-scenario-${s.key}`,
  jobId: START_WITH_JOB_ID,
  companyId: "10000000-0000-4000-8000-000000000001",
  jobTitle: "AI Product Manager",
  candidateName: s.name,
  cv: s.cv,
  answer: s.answer,
  sourceNotes: "",
  generatedAnswer: "",
  score: s.score,
  summary: s.summary,
  stage: "submitted" as const,
  events: [{ stage: "submitted" as const, at: `2026-11-${s.day}T09:00:00.000Z`, note: "" }],
}));

export const startWith = {
  jobId: START_WITH_JOB_ID,
  considered: ["application-example", ...scenarioApplications.map((a) => a.id)],
  picks: [
    {
      applicationId: "application-scenario-julia",
      reason: "Najbliżej pilotażu z ogłoszenia: jeden proces finansowy i mierzony efekt.",
      evidence: "Mierzyłyśmy czas obsługi i liczbę korekt",
      difference: "Jako jedyna mierzyła dokładnie te wskaźniki, które wymienia oferta.",
      questions: [
        "Jak wybrałaś pierwszy proces do pilotażu?",
        "Co zrobiłaś, gdy wyniki pilotażu były gorsze od oczekiwań?",
      ],
    },
    {
      applicationId: "application-scenario-michal",
      reason: "Oferta mówi, że nie każdy problem wymaga modelu językowego — Michał to pokazał.",
      evidence: "wybraliśmy prosty silnik reguł, bo 80% przypadków było powtarzalnych",
      difference: "Inni opisują wdrożenia AI; on opisuje decyzję, kiedy AI nie użyć.",
      questions: [
        "Jak zespół przyjął rezygnację z chatbota?",
        "Po czym poznajesz, że przypadek wymaga modelu, a nie reguły?",
      ],
    },
    {
      applicationId: "application-scenario-ewa",
      reason: "Zna wyjątki w procesach finansowych, które pilotaż musi obsłużyć.",
      evidence: "Opisałam 30 typów wyjątków w obsłudze faktur",
      difference: "Najniższy wynik dopasowania, ale najgłębsza wiedza o procesie klienta.",
      questions: [
        "Którą decyzję produktową podjęłaś samodzielnie?",
        "Jak priorytetyzowałabyś 30 typów wyjątków w pierwszym kwartale?",
      ],
    },
  ],
};

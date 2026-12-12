/* =========================================================
   Ferrari Models Archive — archive data
   ========================================================= */

const FA = (window.FA = {});

FA.models = [
  {
    id: "12cilindri",
    name: "12Cilindri",
    family: "Grand Tourer",
    year: "2024—",
    tag: "The V12 returns",
    blurb: "A front-engined berlinetta engineered around the purity of a naturally aspirated V12.",
    power: "830 cv",
    zeroToSixty: "2.9 s",
    topSpeed: "> 340 km/h",
    engine: "6.5L V12",
    drivetrain: "RWD",
    weight: "1,560 kg",
    price: "€395,000 est.",
    image: "assets/12cilindri.jpg"
  },
  {
    id: "sf90-xx",
    name: "SF90 XX Stradale",
    family: "Special Series",
    year: "2023—",
    tag: "Beyond the road",
    blurb: "The most extreme expression of the SF90 platform, with 1,030 cv and an unmissable rear wing.",
    power: "1,030 cv",
    zeroToSixty: "2.3 s",
    topSpeed: "320 km/h",
    engine: "4.0L V8 hybrid",
    drivetrain: "AWD",
    weight: "1,560 kg",
    price: "€770,000 est.",
    image: "assets/sf90-xx.jpg"
  },
  {
    id: "296-gtb",
    name: "296 GTB",
    family: "Sports Car",
    year: "2021—",
    tag: "A new V6 era",
    blurb: "Compact, mid-engined and electric-assisted: a six-cylinder Ferrari with supercar reflexes.",
    power: "830 cv",
    zeroToSixty: "2.9 s",
    topSpeed: "> 330 km/h",
    engine: "3.0L V6 hybrid",
    drivetrain: "RWD",
    weight: "1,470 kg",
    price: "€269,000 est.",
    image: "assets/296-gtb.jpg"
  },
  {
    id: "purosangue",
    name: "Purosangue",
    family: "Four-door V12",
    year: "2022—",
    tag: "Everyday, differently",
    blurb: "Four doors, four seats and a 725 cv V12 — Ferrari refuses to call it an SUV.",
    power: "725 cv",
    zeroToSixty: "3.3 s",
    topSpeed: "> 310 km/h",
    engine: "6.5L V12",
    drivetrain: "AWD",
    weight: "2,033 kg",
    price: "€390,000 est.",
    image: "assets/purosangue.jpg"
  },
  {
    id: "roma-spider",
    name: "Roma Spider",
    family: "Grand Tourer",
    year: "2023—",
    tag: "La dolce vita",
    blurb: "A fabric roof and front-engined proportions give the modern Roma a new open-air rhythm.",
    power: "620 cv",
    zeroToSixty: "3.4 s",
    topSpeed: "320 km/h",
    engine: "3.9L V8 turbo",
    drivetrain: "RWD",
    weight: "1,556 kg",
    price: "€250,000 est.",
    image: "assets/roma-spider.webp"
  },
  {
    id: "296-gts",
    name: "296 GTS",
    family: "Sports Car",
    year: "2022—",
    tag: "Open-air instinct",
    blurb: "The 296 GTB's V6 hybrid architecture, reframed as a sharp and exhilarating spider.",
    power: "830 cv",
    zeroToSixty: "2.9 s",
    topSpeed: "> 330 km/h",
    engine: "3.0L V6 hybrid",
    drivetrain: "RWD",
    weight: "1,540 kg",
    price: "€299,000 est.",
    image: "assets/296-gts.jpg"
  },
  {
    id: "812-competizione",
    name: "812 Competizione",
    family: "Special Series",
    year: "2021—",
    tag: "A V12 at full voice",
    blurb: "The final, focused evolution of the 812 Superfast turns front-engine drama into a discipline.",
    power: "830 cv",
    zeroToSixty: "2.85 s",
    topSpeed: "> 340 km/h",
    engine: "6.5L V12",
    drivetrain: "RWD",
    weight: "1,487 kg",
    price: "€560,000 est.",
    image: "assets/812-competizione.jpg"
  },
  {
    id: "daytona-sp3",
    name: "Daytona SP3",
    family: "Icona",
    year: "2022—",
    tag: "Born from racing",
    blurb: "A limited-series celebration of Ferrari's mid-60s endurance prototypes, with a 6.5L V12 at heart.",
    power: "840 cv",
    zeroToSixty: "2.85 s",
    topSpeed: "> 340 km/h",
    engine: "6.5L V12",
    drivetrain: "RWD",
    weight: "1,485 kg",
    price: "€2,000,000 est.",
    image: "assets/daytona-sp3.jpg"
  },
  {
    id: "f8-tributo",
    name: "F8 Tributo",
    family: "Sports Car",
    year: "2019—2023",
    tag: "A V8 encore",
    blurb: "The last chapter of Ferrari's mid-rear V8 berlinetta lineage, distilled into 720 cv.",
    power: "720 cv",
    zeroToSixty: "2.9 s",
    topSpeed: "340 km/h",
    engine: "3.9L V8 turbo",
    drivetrain: "RWD",
    weight: "1,435 kg",
    price: "€276,000 est.",
    image: "assets/f8-tributo.jpg"
  },
  {
    id: "monza-sp2",
    name: "Monza SP2",
    family: "Icona",
    year: "2018—",
    tag: "No roof. No windscreen.",
    blurb: "An uncompromising two-seat barchetta built for the sensation of speed, not the shelter from it.",
    power: "810 cv",
    zeroToSixty: "2.9 s",
    topSpeed: "300+ km/h",
    engine: "6.5L V12",
    drivetrain: "RWD",
    weight: "1,500 kg",
    price: "€1,600,000 est.",
    image: "assets/monza-sp2.jpg"
  },
  {
    id: "sf90-spider",
    name: "SF90 Spider",
    family: "Sports Car",
    year: "2020—",
    tag: "The roof comes off",
    blurb: "Plug-in hybrid performance with a retractable hard top and the same uncompromising pace.",
    power: "1,000 cv",
    zeroToSixty: "2.5 s",
    topSpeed: "340 km/h",
    engine: "4.0L V8 hybrid",
    drivetrain: "AWD",
    weight: "1,670 kg",
    price: "€550,000 est.",
    image: "assets/sf90-spider.jpg"
  },
  {
    id: "portofino-m",
    name: "Portofino M",
    family: "Grand Tourer",
    year: "2020—2023",
    tag: "The daily escape",
    blurb: "A four-seat retractable-hardtop GT that brings a little more edge to every journey.",
    power: "620 cv",
    zeroToSixty: "3.45 s",
    topSpeed: "320 km/h",
    engine: "3.9L V8 turbo",
    drivetrain: "RWD",
    weight: "1,545 kg",
    price: "€206,000 est.",
    image: "assets/portofino-m.jpg"
  }
];

FA.byId = Object.fromEntries(FA.models.map((model) => [model.id, model]));

FA.filters = [
  "All models",
  "Sports Car",
  "Grand Tourer",
  "Special Series",
  "Icona",
  "Four-door V12"
];

FA.facts = [
  {
    label: "Founded",
    value: "1947",
    copy: "Scuderia Ferrari became Ferrari S.p.A. in Maranello under Enzo Ferrari."
  },
  {
    label: "Headquarters",
    value: "Maranello, Italy",
    copy: "The road-car operation, design culture, and historic factory are rooted in Emilia-Romagna."
  },
  {
    label: "Racing DNA",
    value: "Formula 1",
    copy: "Ferrari is the only team to have competed in every Formula 1 World Championship since 1950."
  },
  {
    label: "Engine language",
    value: "V6 · V8 · V12",
    copy: "The current range blends naturally aspirated V12s with turbocharged engines and plug-in hybrid systems."
  },
  {
    label: "Signature",
    value: "Rosso Corsa",
    copy: "The famous racing red is part of Ferrari's visual vocabulary, alongside the prancing horse shield."
  },
  {
    label: "Client promise",
    value: "Tailor Made",
    copy: "Ferrari's personalization program lets clients specify materials, colours, finishes, and one-off details."
  }
];

FA.timeline = [
  {
    year: "1947",
    title: "The first Ferrari",
    copy: "Enzo Ferrari's first road car, the 125 S, leaves the small factory in Maranello with a V12 heart."
  },
  {
    year: "1962",
    title: "250 GTO",
    copy: "A racing homologation special becomes one of the most revered shapes in automotive history."
  },
  {
    year: "1984",
    title: "Testarossa",
    copy: "Side strakes, a flat-12 and a new kind of poster-car presence define a decade."
  },
  {
    year: "1987",
    title: "F40",
    copy: "The last Ferrari personally approved by Enzo: raw, lightweight, turbocharged and unapologetic."
  },
  {
    year: "1995",
    title: "F50",
    copy: "Formula 1 thinking reaches the road with a carbon-fibre monocoque and a naturally aspirated V12."
  },
  {
    year: "2002",
    title: "Enzo",
    copy: "A carbon-fibre, V12-powered manifesto that makes the link between road and race explicit."
  },
  {
    year: "2013",
    title: "LaFerrari",
    copy: "The marque's first hybrid halo car pairs electric torque with a screaming V12."
  },
  {
    year: "2024",
    title: "12Cilindri",
    copy: "A new front-engined chapter: naturally aspirated V12 performance with a modern grand-tourer soul."
  }
];

FA.paints = [
  { name: "Rosso Corsa", value: "#d00c1e", finish: "Signature gloss" },
  { name: "Giallo Modena", value: "#e6b82e", finish: "Heritage solid" },
  { name: "Nero Daytona", value: "#161719", finish: "Deep metallic" },
  { name: "Blu Tour de France", value: "#173b68", finish: "Racing metallic" },
  { name: "Bianco Cervino", value: "#e7e2d9", finish: "Soft pearl" }
];

FA.trims = [
  { name: "Nero leather", value: "#19191b", detail: "Tone-on-tone cabin" },
  { name: "Cuoio heritage", value: "#8b5535", detail: "Warm saddle leather" },
  { name: "Rosso racing", value: "#761923", detail: "Red performance seats" }
];

FA.galleryViews = [
  { label: "Full profile", position: "50% 50%", scale: 1 },
  { label: "Front detail", position: "20% 62%", scale: 1.6 },
  { label: "Rear detail", position: "82% 45%", scale: 1.55 }
];

FA.engineSpecsFor = function engineSpecsFor(model) {
  const isV12 = model.engine.includes("V12");
  const isV8 = model.engine.includes("V8");

  return [
    {
      label: "Architecture",
      value: isV12
        ? "Naturally aspirated V12"
        : isV8
          ? "Twin-turbo V8"
          : "Twin-turbo V6 + e-motor"
    },
    {
      label: "Displacement",
      value: isV12 ? "6,496 cc" : isV8 ? "3,990 cc" : "2,992 cc"
    },
    { label: "Max power", value: model.power },
    {
      label: "Max torque",
      value: isV12 ? "678 Nm @ 7,250 rpm" : "740 Nm @ 3,000 rpm"
    },
    { label: "Transmission", value: "8-speed F1 DCT" },
    { label: "Drivetrain", value: model.drivetrain }
  ];
};

FA.parseNumeric = function parseNumeric(value) {
  const digits = String(value).replace(/[^\d.]/g, "");
  return digits ? Number(digits) : 0;
};

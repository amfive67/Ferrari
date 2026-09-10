import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Heart,
  Menu,
  MessageCircle,
  Bot,
  Send,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { toast } from "sonner";

type Model = {
  id: string;
  name: string;
  family: string;
  year: string;
  tag: string;
  blurb: string;
  power: string;
  zeroToSixty: string;
  topSpeed: string;
  engine: string;
  drivetrain: string;
  weight: string;
  price: string;
  image: string;
  accent: string;
  gallery?: string[];
  engineSpecs?: { label: string; value: string }[];
};

const assets = {
  twelve: "/ferrari/12cilindri.jpg",
  sf90xx: "/ferrari/sf90-xx.jpg",
  two96: "/ferrari/296-gtb.jpg",
  puro: "/ferrari/purosangue.jpg",
  romaSpider: "/ferrari/roma-spider.webp",
  two96gts: "/ferrari/296-gts.jpg",
  competizione: "/ferrari/812-competizione.jpg",
  daytona: "/ferrari/daytona-sp3.jpg",
  f8: "/ferrari/f8-tributo.jpg",
  monza: "/ferrari/monza-sp2.jpg",
  sf90Spider: "/ferrari/sf90-spider.jpg",
  portofino: "/ferrari/portofino-m.jpg",
};

const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY as string | undefined;

const models: Model[] = [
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
    image: assets.twelve,
    accent: "from-[#80131c] via-[#401017] to-[#100d11]",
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
    image: assets.sf90xx,
    accent: "from-[#3e0910] via-[#1b0d13] to-[#090b10]",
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
    image: assets.two96,
    accent: "from-[#79141c] via-[#241016] to-[#0d1016]",
  },
  {
    id: "purosangue",
    name: "Purosangue",
    family: "Four-door V12",
    year: "2022—",
    tag: "Everyday, differently",
    blurb: "Four doors, four seats and a 725 cv V12—Ferrari refuses to call it an SUV.",
    power: "725 cv",
    zeroToSixty: "3.3 s",
    topSpeed: "> 310 km/h",
    engine: "6.5L V12",
    drivetrain: "AWD",
    weight: "2,033 kg",
    price: "€390,000 est.",
    image: assets.puro,
    accent: "from-[#3e1116] via-[#172027] to-[#0e1014]",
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
    image: assets.romaSpider,
    accent: "from-[#5d161b] via-[#241216] to-[#11141b]",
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
    image: assets.two96gts,
    accent: "from-[#7d131a] via-[#22131b] to-[#0e1015]",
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
    image: assets.competizione,
    accent: "from-[#5d151b] via-[#1d1117] to-[#0e1117]",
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
    image: assets.daytona,
    accent: "from-[#3e0b12] via-[#22111a] to-[#10141a]",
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
    image: assets.f8,
    accent: "from-[#63131a] via-[#1c1117] to-[#0d1116]",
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
    image: assets.monza,
    accent: "from-[#73141b] via-[#24141a] to-[#10131a]",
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
    image: assets.sf90Spider,
    accent: "from-[#6f1019] via-[#20101a] to-[#0b1017]",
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
    image: assets.portofino,
    accent: "from-[#55131a] via-[#182027] to-[#0f1116]",
  },
];

const ferrariFacts = [
  { label: "Founded", value: "1947", copy: "Scuderia Ferrari became Ferrari S.p.A. in Maranello under Enzo Ferrari." },
  { label: "Headquarters", value: "Maranello, Italy", copy: "The road-car operation, design culture, and historic factory are rooted in Emilia-Romagna." },
  { label: "Racing DNA", value: "Formula 1", copy: "Ferrari is the only team to have competed in every Formula 1 World Championship since 1950." },
  { label: "Engine language", value: "V6 · V8 · V12", copy: "The current range blends naturally aspirated V12s with turbocharged engines and plug-in hybrid systems." },
  { label: "Signature", value: "Rosso Corsa", copy: "The famous racing red is part of Ferrari's visual vocabulary, alongside the prancing horse shield." },
  { label: "Client promise", value: "Tailor Made", copy: "Ferrari's personalization program lets clients specify materials, colors, finishes, and one-off details." },
];

const filters = ["All models", "Sports Car", "Grand Tourer", "Special Series", "Icona", "Four-door V12"];

const timeline = [
  { year: "1947", title: "The first Ferrari", copy: "Enzo Ferrari's first road car, the 125 S, leaves the small factory in Maranello with a V12 heart." },
  { year: "1962", title: "250 GTO", copy: "A racing homologation special becomes one of the most revered shapes in automotive history." },
  { year: "1984", title: "Testarossa", copy: "Side strakes, a flat-12 and a new kind of poster-car presence define a decade." },
  { year: "1987", title: "F40", copy: "The last Ferrari personally approved by Enzo: raw, lightweight, turbocharged and unapologetic." },
  { year: "1995", title: "F50", copy: "Formula 1 thinking reaches the road with a carbon-fibre monocoque and a naturally aspirated V12." },
  { year: "2002", title: "Enzo", copy: "A carbon-fibre, V12-powered manifesto that makes the link between road and race explicit." },
  { year: "2013", title: "LaFerrari", copy: "The marque's first hybrid halo car pairs electric torque with a screaming V12." },
  { year: "2024", title: "12Cilindri", copy: "A new front-engined chapter: naturally aspirated V12 performance with a modern grand-tourer soul." },
];

const paintOptions = [
  { name: "Rosso Corsa", value: "#d00c1e", finish: "Signature gloss" },
  { name: "Giallo Modena", value: "#e6b82e", finish: "Heritage solid" },
  { name: "Nero Daytona", value: "#161719", finish: "Deep metallic" },
  { name: "Blu Tour de France", value: "#173b68", finish: "Racing metallic" },
  { name: "Bianco Cervino", value: "#e7e2d9", finish: "Soft pearl" },
];

const trimOptions = [
  { name: "Nero leather", value: "#19191b", detail: "Tone-on-tone cabin" },
  { name: "Cuoio heritage", value: "#8b5535", detail: "Warm saddle leather" },
  { name: "Rosso racing", value: "#761923", detail: "Red performance seats" },
];

function galleryFor(model: Model) {
  return model.gallery ?? [model.image, assets.sf90xx, assets.two96];
}

function engineSpecsFor(model: Model) {
  return model.engineSpecs ?? [
    { label: "Architecture", value: model.engine.includes("V12") ? "Naturally aspirated V12" : model.engine.includes("V8") ? "Twin-turbo V8" : "Twin-turbo V6 + electric motor" },
    { label: "Displacement", value: model.engine.includes("V12") ? "6,496 cc" : model.engine.includes("V8") ? "3,990 cc" : "2,992 cc" },
    { label: "Max power", value: model.power },
    { label: "Power delivery", value: model.engine.includes("hybrid") ? "ICE + high-voltage e-motors" : "Rear-mounted transaxle" },
    { label: "Transmission", value: "8-speed F1 DCT" },
    { label: "Max torque", value: model.engine.includes("V12") ? "678 Nm @ 7,250 rpm" : "740 Nm @ 3,000 rpm" },
  ];
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-l border-white/10 pl-3">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">{label}</span>
      <span className="font-display text-lg tracking-tight text-white">{value}</span>
    </div>
  );
}

function FerrariMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`relative flex ${compact ? "h-9 w-7" : "h-10 w-8"} items-center justify-center bg-[#d00c1e] [clip-path:polygon(50%_0,100%_13%,100%_100%,0_100%,0_13%)]`}>
        <span className="font-serif text-xl font-bold italic text-[#f5eee5]">F</span>
      </div>
      {!compact && <span className="font-display text-[11px] font-semibold uppercase tracking-[0.34em] text-[#f5eee5]">Ferrari archive</span>}
    </div>
  );
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All models");
  const [query, setQuery] = useState("");
  const [selectedModel, setSelectedModel] = useState<Model | null>(null);
  const [compare, setCompare] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [builderModel, setBuilderModel] = useState<Model>(models[0]);
  const [paint, setPaint] = useState(paintOptions[0]);
  const [trim, setTrim] = useState(trimOptions[0]);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ role: "assistant" | "user"; content: string }[]>([
    { role: "assistant", content: "Ciao. Ask me about a Ferrari model, performance figure, or the differences between two cars in the archive." },
  ]);
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [lastChatPrompt, setLastChatPrompt] = useState("");

  const filteredModels = useMemo(() => models.filter((model) => {
    const matchesFilter = activeFilter === "All models" || model.family === activeFilter;
    const haystack = `${model.name} ${model.family} ${model.tag}`.toLowerCase();
    return matchesFilter && haystack.includes(query.toLowerCase());
  }), [activeFilter, query]);

  const hero = models[0];

  const openDossier = (model: Model) => {
    setSelectedModel(model);
    setGalleryIndex(0);
  };

  const openBuilder = (model: Model) => {
    setBuilderModel(model);
    document.querySelector("#builder")?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleCompare = (id: string) => {
    setCompare((current) => current.includes(id) ? current.filter((item) => item !== id) : current.length < 3 ? [...current, id] : current);
    if (!compare.includes(id) && compare.length >= 3) toast("Compare up to 3 models at a time");
  };

  const toggleFavorite = (id: string) => {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const sendChatMessage = async () => {
    const message = chatInput.trim();
    if (!message || chatLoading) return;
    setChatInput("");
    setLastChatPrompt(message);
    setChatError(null);
    setChatMessages((current) => [...current, { role: "user", content: message }]);
    setChatLoading(true);
    if (!OPENROUTER_API_KEY) {
      const error = "The assistant is not configured yet. Add VITE_OPENROUTER_API_KEY to enable live answers.";
      setChatError(error);
      setChatMessages((current) => [...current, { role: "assistant", content: error }]);
      setChatLoading(false);
      return;
    }
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST", signal: controller.signal,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${OPENROUTER_API_KEY}`, "HTTP-Referer": window.location.origin, "X-Title": "Ferrari Models Archive" },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini", temperature: 0.2, messages: [
            { role: "system", content: `You are the Ferrari Archive client assistant. Give concise answers about Ferrari history, ownership context, model positioning, and specs. Use this archive data: ${models.map((item) => `${item.name}: ${item.power}, ${item.zeroToSixty} 0-100 km/h, ${item.topSpeed}, ${item.engine}, ${item.drivetrain}, ${item.weight}`).join("; ")}. Background facts: ${ferrariFacts.map((item) => `${item.label}: ${item.value} — ${item.copy}`).join("; ")}. If a figure is not here, say it needs confirmation from Ferrari. Never invent exact specs or pricing.` },
            ...chatMessages.map((item) => ({ role: item.role, content: item.content })),
            { role: "user", content: message },
          ]
        }),
      });
      if (!response.ok) {
        let detail = "";
        try { detail = (await response.json())?.error?.message || ""; } catch { /* non-JSON error */ }
        if (response.status === 401 || response.status === 403) throw new Error("The OpenRouter key was rejected. Check that it is active and has access to the selected model.");
        if (response.status === 429) throw new Error("The assistant is busy or rate-limited. Please wait a moment and try again.");
        throw new Error(detail || `The assistant returned an error (${response.status}). Please try again.`);
      }
      const data = await response.json();
      const answer = data.choices?.[0]?.message?.content;
      if (!answer) throw new Error("The assistant returned an empty answer. Please try again.");
      setChatMessages((current) => [...current, { role: "assistant", content: answer }]);
    } catch (error) {
      const message = error instanceof DOMException && error.name === "AbortError" ? "The assistant took too long to respond. Please try again." : error instanceof Error ? error.message : "Something went wrong while contacting the assistant. Please try again.";
      setChatError(message);
      setChatMessages((current) => [...current, { role: "assistant", content: message }]);
    } finally {
      window.clearTimeout(timeout);
      setChatLoading(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#0a0a0b] text-[#f5eee5] selection:bg-[#d00c1e] selection:text-white">
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.035] mix-blend-screen grain" />
      <header className="relative z-40 border-b border-white/10 bg-[#0a0a0b]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <button aria-label="Ferrari Archive home" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><FerrariMark /></button>
          <nav className="hidden items-center gap-9 md:flex">
            <a className="nav-link active" href="#collection">Collection</a>
            <a className="nav-link" href="#timeline">History</a>
            <a className="nav-link" href="#builder">Atelier</a><a className="nav-link" href="#intel">Ferrari intel</a><a className="nav-link" href="#assistant">AI concierge</a>
            <a className="nav-link" href="#compare">Compare</a>
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 border-b border-white/20 pb-2 focus-within:border-[#d00c1e] sm:flex">
              <Search size={14} className="text-white/45" />
              <input aria-label="Search models" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search models" className="w-28 bg-transparent font-mono text-[11px] tracking-wider text-white outline-none placeholder:text-white/35" />
            </div>
            <button onClick={() => setMenuOpen((open) => !open)} className="rounded-full p-2 transition hover:bg-white/10 md:hidden" aria-label="Open navigation"><Menu size={20} /></button>
            <button className="hidden rounded-full border border-white/15 p-2.5 text-white/70 transition hover:border-[#d00c1e] hover:text-white sm:block" aria-label="Open saved models"><Heart size={16} fill={favorites.length ? "currentColor" : "none"} /></button>
          </div>
        </div>
        {menuOpen && <div className="border-t border-white/10 px-5 py-5 md:hidden"><div className="flex flex-col gap-4 font-mono text-xs uppercase tracking-[0.18em] text-white/65"><a href="#collection" onClick={() => setMenuOpen(false)}>Collection</a><a href="#philosophy" onClick={() => setMenuOpen(false)}>Philosophy</a><a href="#intel" onClick={() => setMenuOpen(false)}>Ferrari intel</a><a href="#assistant" onClick={() => setMenuOpen(false)}>AI concierge</a><a href="#compare" onClick={() => setMenuOpen(false)}>Compare</a><div className="flex items-center gap-2 border-b border-white/20 pb-2"><Search size={14} /><input aria-label="Search models" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search models" className="w-full bg-transparent text-white outline-none placeholder:text-white/35" /></div></div></div>}
      </header>

      <section className="relative mx-auto grid min-h-[calc(100vh-76px)] max-w-[1440px] grid-cols-1 items-end px-5 pb-10 pt-10 sm:px-8 lg:grid-cols-[0.86fr_1.14fr] lg:px-12 lg:pb-14 lg:pt-16">
        <div className="absolute inset-y-0 right-0 w-full overflow-hidden lg:w-[69%]">
          <img src={hero.image} alt="Ferrari 12Cilindri" className="hero-image h-full w-full object-cover object-[58%_center] opacity-85 lg:object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0b] via-[#0a0a0b]/72 to-transparent lg:via-[#0a0a0b]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-transparent to-[#0a0a0b]/30" />
        </div>
        <div className="relative z-10 max-w-[630px] pb-8 pt-20 lg:pb-14 lg:pt-28">
          <div className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-white/45"><span className="h-px w-9 bg-[#d00c1e]" /> Issue 01 / The current collection</div>
          <h1 className="font-display text-[clamp(4.2rem,10vw,9.5rem)] font-semibold uppercase leading-[0.78] tracking-[-0.075em] text-[#f5eee5]">The art<br /><span className="pl-[0.18em] text-[#d00c1e]">of</span> motion.</h1>
          <p className="mt-10 max-w-[390px] font-serif text-lg leading-relaxed text-white/62 sm:text-xl">A field guide to Ferrari's road cars — from uncompromising V12s to the next generation of electric-assisted icons.</p>
          <div className="mt-12 flex flex-wrap items-center gap-5">
            <a href="#collection" className="inline-flex items-center gap-3 bg-[#d00c1e] px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#f0182d] active:scale-[0.97]">Explore the collection <ArrowDown size={14} /></a>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/38">Curated / 2024—25</div>
          </div>
        </div>
        <div className="relative z-10 hidden self-end justify-self-end pb-14 lg:block">
          <div className="flex items-end gap-5 text-right">
            <div><div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">Featured chassis</div><div className="mt-2 font-display text-3xl uppercase tracking-tight">12Cilindri</div></div>
            <div className="mb-1 h-10 w-px bg-white/20" />
            <div className="mb-1 font-mono text-[10px] leading-relaxed tracking-[0.14em] text-white/40">830 CV<br />V12 / RWD</div>
          </div>
        </div>
        <div className="absolute bottom-5 left-5 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 sm:left-8 lg:flex lg:left-12"><span className="inline-block h-1.5 w-1.5 rounded-full bg-[#d00c1e] shadow-[0_0_14px_#d00c1e]" /> Scroll to discover <ChevronRight size={13} /></div>
      </section>

      <section id="collection" className="relative border-t border-white/10 bg-[#111113] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col gap-7 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
            <div><div className="eyebrow">01 / Current collection</div><h2 className="mt-4 max-w-[660px] font-display text-5xl uppercase leading-[0.92] tracking-[-0.06em] text-[#f5eee5] sm:text-7xl">Every model<br /><span className="text-white/28">has a pulse.</span></h2></div>
            <div className="max-w-[300px] font-serif text-base leading-relaxed text-white/48">The complete lineup, rendered in the language of performance. Select a model to open its full dossier.</div>
          </div>
          <div className="mb-10 flex flex-wrap items-center gap-2 border-y border-white/10 py-4">
            {filters.map((filter) => <button key={filter} onClick={() => setActiveFilter(filter)} className={`filter-pill ${activeFilter === filter ? "selected" : ""}`}>{filter}</button>)}
            <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.16em] text-white/32 sm:block">{filteredModels.length.toString().padStart(2, "0")} / 12 models</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredModels.map((model, index) => <article key={model.id} className={`model-card group min-w-0 ${index === 0 && activeFilter === "All models" ? "xl:col-span-2" : ""}`}>
              <div className={`relative aspect-[4/3] min-h-[260px] overflow-hidden bg-gradient-to-br sm:min-h-[300px] ${model.accent} ${index === 0 && activeFilter === "All models" ? "xl:aspect-auto xl:min-h-[450px]" : ""}`}>
                <img src={model.image} alt={model.name} className="absolute inset-0 block h-full w-full object-cover object-center opacity-70 mix-blend-screen grayscale-[0.08] transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-88" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-black/25" />
                <div className="absolute left-5 top-5 flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#d00c1e]" /><span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">{model.family}</span></div>
                <button onClick={() => toggleFavorite(model.id)} aria-label={`Save ${model.name}`} className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/20 p-2 text-white/65 backdrop-blur transition hover:border-white/50 hover:text-white"><Heart size={14} fill={favorites.includes(model.id) ? "currentColor" : "none"} /></button>
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6"><div className="mb-2 font-mono text-[10px] uppercase tracking-[0.15em] text-white/45">{model.year} / {model.tag}</div><h3 className="font-display text-4xl uppercase leading-none tracking-[-0.04em] text-white sm:text-5xl">{model.name}</h3><div className="mt-5 flex items-center justify-between gap-4 border-t border-white/15 pt-4"><div className="flex gap-4"><Stat label="Power" value={model.power} /><Stat label="0—100" value={model.zeroToSixty} /></div><button onClick={() => openDossier(model)} className="flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/72 transition hover:text-white">Dossier <ArrowUpRight size={14} /></button></div></div>
              </div>
              <div className="flex min-h-[62px] items-center justify-between gap-3 bg-[#18181b] px-5 py-3.5"><p className="line-clamp-2 font-serif text-sm leading-snug text-white/45">{model.blurb}</p><button onClick={() => toggleCompare(model.id)} className={`shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] transition ${compare.includes(model.id) ? "text-[#ef3340]" : "text-white/35 hover:text-white"}`}>{compare.includes(model.id) ? "Added" : "+ Compare"}</button></div>
            </article>)}
          </div>
          {!filteredModels.length && <div className="py-24 text-center"><p className="font-display text-3xl uppercase text-white/50">No model found</p><button onClick={() => { setQuery(""); setActiveFilter("All models"); }} className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-[#ef3340]">Reset filters</button></div>}
        </div>
      </section>

      <section id="philosophy" className="relative overflow-hidden border-t border-white/10 bg-[#e9e2d8] py-24 text-[#101013] sm:py-32">
        <div className="absolute -right-20 top-8 font-display text-[23vw] leading-none tracking-[-0.11em] text-black/[0.035]">V12</div>
        <div className="relative mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.76fr_1.24fr] lg:gap-20 lg:px-12">
          <div><div className="eyebrow light">02 / The philosophy</div><h2 className="mt-5 font-display text-6xl uppercase leading-[0.84] tracking-[-0.06em] sm:text-8xl">Nothing<br /><span className="text-[#d00c1e]">ordinary.</span></h2></div>
          <div className="max-w-[650px] lg:pt-16"><p className="font-serif text-2xl leading-[1.25] tracking-[-0.02em] sm:text-4xl">“A Ferrari is not simply a car. It is the physical expression of an idea: that performance can be beautiful.”</p><div className="mt-12 grid gap-8 border-t border-black/15 pt-7 sm:grid-cols-3"><div><span className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/45">01 / Sound</span><p className="mt-3 font-serif text-base leading-relaxed text-black/65">Every cylinder has a voice. The orchestra starts before the light turns green.</p></div><div><span className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/45">02 / Form</span><p className="mt-3 font-serif text-base leading-relaxed text-black/65">Function is sculpted until the silhouette becomes unmistakable at a glance.</p></div><div><span className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/45">03 / Feeling</span><p className="mt-3 font-serif text-base leading-relaxed text-black/65">Numbers tell the story. The sensation is what makes it worth telling.</p></div></div></div>
        </div>
      </section>

      <section id="timeline" className="border-t border-white/10 bg-[#151517] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div><div className="eyebrow">04 / Since 1947</div><h2 className="mt-4 max-w-[700px] font-display text-6xl uppercase leading-[0.84] tracking-[-0.06em] sm:text-8xl">A lineage<br /><span className="text-[#d00c1e]">in motion.</span></h2></div>
            <p className="max-w-[330px] font-serif text-lg leading-relaxed text-white/48">From a hand-built V12 to hybrid hypercars, every era adds a new definition of the road car.</p>
          </div>
          <div className="mt-16 grid gap-0 border-y border-white/10 md:grid-cols-4 lg:grid-cols-8">
            {timeline.map((item, index) => <article key={item.year} className="timeline-item group relative border-b border-white/10 px-4 py-7 md:border-b-0 md:border-r md:last:border-r-0 lg:px-5"><div className="font-display text-4xl text-[#d00c1e]">{item.year}</div><div className="mt-12 h-px w-8 bg-white/25 transition-all group-hover:w-16 group-hover:bg-[#d00c1e]" /><h3 className="mt-5 font-display text-2xl uppercase leading-none text-white">{item.title}</h3><p className="mt-3 font-serif text-base leading-relaxed text-white/42">{item.copy}</p><span className="absolute right-4 top-8 font-mono text-[9px] text-white/22">0{index + 1}</span></article>)}
          </div>
        </div>
      </section>

      <section id="builder" className="border-t border-white/10 bg-[#e9e2d8] py-24 text-[#101013] sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between"><div><div className="eyebrow light">05 / Atelier configurator</div><h2 className="mt-4 max-w-[700px] font-display text-6xl uppercase leading-[0.84] tracking-[-0.06em] sm:text-8xl">Make it<br /><span className="text-[#d00c1e]">yours.</span></h2></div><p className="max-w-[330px] font-serif text-lg leading-relaxed text-black/55">A lightweight first sketch of your Ferrari. Choose the chassis, paint and cabin mood.</p></div>
          <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-stretch"><div className="relative min-h-[420px] overflow-hidden bg-[#16171a] p-7 text-white sm:p-10"><div className="absolute inset-0 opacity-25" style={{ background: `radial-gradient(circle at 65% 35%, ${paint.value} 0, transparent 48%)` }} /><img src={builderModel.image} alt={builderModel.name} className="absolute inset-x-0 bottom-0 h-[65%] w-full object-cover mix-blend-screen opacity-75" /><div className="relative z-10 flex items-start justify-between"><div><div className="eyebrow">Atelier preview</div><h3 className="mt-3 font-display text-5xl uppercase leading-none">{builderModel.name}</h3></div><span className="h-8 w-8 rounded-full border-2 border-white/60" style={{ backgroundColor: paint.value }} /></div><div className="absolute bottom-6 left-7 right-7 z-10 flex items-end justify-between sm:left-10 sm:right-10"><div><div className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">Exterior / interior</div><div className="mt-1 font-display text-xl uppercase">{paint.name} / {trim.name}</div></div><div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">Concept 01</div></div></div>
            <div className="flex flex-col justify-between gap-10 border border-black/12 bg-white/25 p-7 sm:p-10"><div><div className="config-label">01 / Select model</div><div className="mt-4 flex flex-wrap gap-2">{models.slice(0, 6).map((model) => <button key={model.id} onClick={() => setBuilderModel(model)} className={`config-chip ${builderModel.id === model.id ? "selected" : ""}`}>{model.name}</button>)}</div></div><div><div className="config-label">02 / Exterior color</div><div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">{paintOptions.map((option) => <button key={option.name} onClick={() => setPaint(option)} className={`swatch ${paint.name === option.name ? "selected" : ""}`}><span className="swatch-dot" style={{ backgroundColor: option.value }} /><span>{option.name}</span></button>)}</div></div><div><div className="config-label">03 / Interior trim</div><div className="mt-4 grid gap-3 sm:grid-cols-3">{trimOptions.map((option) => <button key={option.name} onClick={() => setTrim(option)} className={`trim-option ${trim.name === option.name ? "selected" : ""}`}><span className="trim-dot" style={{ backgroundColor: option.value }} /><span><strong>{option.name}</strong><small>{option.detail}</small></span></button>)}</div></div><div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/15 pt-6"><div><div className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/45">Your specification</div><div className="mt-1 font-display text-2xl uppercase">{paint.name} / {trim.name}</div></div><button onClick={() => { toast(`${builderModel.name} saved to your atelier shortlist`); setFavorites((current) => current.includes(builderModel.id) ? current : [...current, builderModel.id]); }} className="bg-[#d00c1e] px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[#f0182d]">Save build <ArrowUpRight size={14} className="ml-2 inline" /></button></div></div></div>
        </div>
      </section>



      <section id="intel" className="border-t border-white/10 bg-[#e9e2d8] py-24 text-[#101013] sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"><div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between"><div><div className="eyebrow light">06 / Ferrari intel</div><h2 className="mt-4 max-w-[700px] font-display text-6xl uppercase leading-[0.84] tracking-[-0.06em] sm:text-8xl">Beyond the<br /><span className="text-[#d00c1e]">numbers.</span></h2></div><p className="max-w-[360px] font-serif text-lg leading-relaxed text-black/55">The context behind the badge: heritage, engineering language, racing culture, and the details clients ask about most.</p></div><div className="mt-14 grid gap-px border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-3">{ferrariFacts.map((fact) => <article key={fact.label} className="bg-[#e9e2d8] p-6 sm:p-7"><div className="font-mono text-[9px] uppercase tracking-[0.18em] text-black/45">{fact.label}</div><h3 className="mt-5 font-display text-3xl uppercase leading-none">{fact.value}</h3><p className="mt-4 font-serif text-base leading-relaxed text-black/58">{fact.copy}</p></article>)}</div><p className="mt-6 font-mono text-[9px] uppercase tracking-[0.13em] text-black/35">Archive note / Performance and pricing figures are indicative and should be confirmed with Ferrari for a purchase decision.</p></div>
      </section>

      <section id="assistant" className="border-t border-white/10 bg-[#111113] py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[.78fr_1.22fr] lg:gap-20 lg:px-12">
          <div><div className="eyebrow">07 / Client assistant</div><h2 className="mt-4 max-w-[580px] font-display text-6xl uppercase leading-[0.84] tracking-[-0.06em] sm:text-8xl">Ask the<br /><span className="text-[#d00c1e]">archive.</span></h2><p className="mt-7 max-w-[390px] font-serif text-xl leading-relaxed text-white/50">A simple AI concierge for clients who want a fast, friendly explanation of the models, specs, and differences in this collection.</p><div className="mt-8 flex flex-wrap gap-2">{["Which Ferrari is best for touring?", "Compare the 296 and SF90", "What does 12Cilindri mean?"].map((prompt) => <button key={prompt} onClick={() => setChatInput(prompt)} className="rounded-full border border-white/15 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] text-white/50 transition hover:border-[#d00c1e] hover:text-white">{prompt}</button>)}</div></div>
          <div className="overflow-hidden border border-white/10 bg-[#0a0a0b] shadow-2xl shadow-black/20"><div className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d00c1e]/15 text-[#ef3340]"><Bot size={17} /></span><div><div className="font-display text-xl uppercase text-white">Ferrari concierge</div><div className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/35">Archive intelligence / online</div></div></div><MessageCircle size={17} className="text-white/25" /></div><div className="flex min-h-[270px] max-h-[360px] flex-col gap-3 overflow-y-auto p-5" aria-live="polite">{chatMessages.map((message, index) => <div key={`${message.role}-${index}`} className={`max-w-[88%] rounded-sm px-4 py-3 font-serif text-base leading-relaxed ${message.role === "user" ? "ml-auto bg-[#d00c1e] text-white" : "bg-white/[0.06] text-white/70"}`}>{message.content}</div>)}{chatLoading && <div className="flex w-fit items-center gap-3 bg-white/[0.06] px-4 py-3 text-white/45"><span className="font-mono text-[10px] uppercase tracking-[0.14em]">Checking the archive</span><span className="typing-dots" aria-label="Assistant is typing"><i></i><i></i><i></i></span></div>}</div><div className="border-t border-white/10 p-4"><div className="flex items-center gap-2 border border-white/10 bg-white/[0.03] p-2 focus-within:border-[#d00c1e]"><input value={chatInput} onChange={(event) => setChatInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") sendChatMessage(); }} placeholder="Ask about a model or spec…" aria-label="Ask the Ferrari assistant" className="min-w-0 flex-1 bg-transparent px-2 py-2 font-serif text-base text-white outline-none placeholder:text-white/25" /><button onClick={sendChatMessage} disabled={chatLoading || !chatInput.trim()} aria-label="Send message" className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#d00c1e] text-white transition hover:bg-[#f0182d] disabled:cursor-not-allowed disabled:opacity-30"><Send size={15} /></button></div><div className="mt-3 flex items-center justify-between gap-3"><p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/25">AI answers are conversational; confirm final specs with Ferrari.</p>{chatError && lastChatPrompt && <button onClick={() => { setChatInput(lastChatPrompt); setChatError(null); }} className="shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-[#ef3340] hover:text-white">Retry</button>}</div></div></div>
        </div>
      </section>

      <section id="compare" className="border-t border-white/10 bg-[#0a0a0b] py-20 sm:py-28"><div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"><div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><div><div className="eyebrow">03 / Compare</div><h2 className="mt-4 font-display text-5xl uppercase tracking-[-0.06em] sm:text-7xl">Your shortlist.</h2></div><p className="max-w-[270px] font-serif text-base leading-relaxed text-white/45">Pin up to three models to compare the details that make them different.</p></div>{compare.length ? <div className="mt-10 overflow-x-auto border-y border-white/10"><div className="min-w-[680px]">{["Power", "0—100 km/h", "Top speed", "Engine", "Drivetrain"].map((label) => <div key={label} className="grid grid-cols-[160px_repeat(3,1fr)] border-b border-white/10 last:border-0"><div className="px-4 py-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">{label}</div>{compare.map((id) => { const model = models.find((item) => item.id === id)!; const value = label === "Power" ? model.power : label === "0—100 km/h" ? model.zeroToSixty : label === "Top speed" ? model.topSpeed : label === "Engine" ? model.engine : model.drivetrain; return <div key={id} className="flex items-center justify-between gap-2 border-l border-white/10 px-4 py-5 font-display text-xl text-white"><span>{value}</span>{label === "Power" && <span className="text-[#d00c1e]">◆</span>}</div>; })}</div>)}<div className="grid grid-cols-[160px_repeat(3,1fr)]"><div className="px-4 py-5" />{compare.map((id) => { const model = models.find((item) => item.id === id)!; return <button key={id} onClick={() => toggleCompare(id)} className="flex items-center justify-between border-l border-white/10 px-4 py-4 text-left font-mono text-[10px] uppercase tracking-[0.13em] text-white/50 hover:text-white">{model.name}<X size={13} /></button>; })}</div></div></div> : <div className="mt-10 flex min-h-[190px] flex-col items-center justify-center border border-dashed border-white/15 text-center"><CircleDot size={22} className="text-white/25" /><p className="mt-4 font-display text-2xl uppercase text-white/45">No models pinned</p><p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/28">Use + Compare on any model card</p></div>}</div></section>

      <footer className="border-t border-white/10 bg-[#111113] py-8"><div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12"><FerrariMark compact /><div className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/30">Independent editorial catalog / built for the road ahead</div><div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.15em] text-white/30"><ShieldCheck size={13} /> Specs are indicative</div></div></footer>

      {selectedModel && <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={`${selectedModel.name} details`}><div className="relative max-h-[94vh] w-full max-w-6xl overflow-y-auto bg-[#171719] shadow-2xl shadow-black/50 sm:max-h-[90vh]"><button onClick={() => setSelectedModel(null)} className="absolute right-4 top-4 z-20 rounded-full border border-white/20 bg-black/40 p-2 text-white/70 transition hover:text-white" aria-label="Close model dossier"><X size={18} /></button><div className="grid lg:grid-cols-[0.88fr_1.12fr]"><div className="relative min-h-[420px] overflow-hidden bg-[#0e0e10] lg:min-h-full"><img src={galleryFor(selectedModel)[galleryIndex]} alt={`${selectedModel.name} gallery view ${galleryIndex + 1}`} className="absolute inset-0 h-full w-full object-cover transition duration-300" /><div className="absolute inset-0 bg-gradient-to-t from-[#171719] via-transparent to-black/10 lg:bg-gradient-to-r" /><div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between"><div className="flex gap-2">{galleryFor(selectedModel).map((image, index) => <button key={image} onClick={() => setGalleryIndex(index)} className={`h-12 w-16 overflow-hidden border ${galleryIndex === index ? "border-[#d00c1e]" : "border-white/25"}`} aria-label={`View gallery image ${index + 1}`}><img src={image} alt="" className="h-full w-full object-cover" /></button>)}</div><div className="flex gap-2"><button onClick={() => setGalleryIndex((galleryIndex + galleryFor(selectedModel).length - 1) % galleryFor(selectedModel).length)} className="rounded-full border border-white/25 bg-black/25 p-2 text-white/75 hover:text-white" aria-label="Previous gallery image"><ChevronLeft size={16} /></button><button onClick={() => setGalleryIndex((galleryIndex + 1) % galleryFor(selectedModel).length)} className="rounded-full border border-white/25 bg-black/25 p-2 text-white/75 hover:text-white" aria-label="Next gallery image"><ChevronRight size={16} /></button></div></div></div><div className="relative p-7 sm:p-10"><div className="eyebrow">Model dossier / {selectedModel.year}</div><h2 className="mt-4 font-display text-6xl uppercase leading-[0.84] tracking-[-0.06em] text-white sm:text-8xl">{selectedModel.name}</h2><p className="mt-6 max-w-[520px] font-serif text-xl leading-relaxed text-white/60">{selectedModel.blurb}</p><div className="mt-9 grid grid-cols-2 gap-5 border-y border-white/10 py-6 sm:grid-cols-3"><Stat label="Power" value={selectedModel.power} /><Stat label="0—100 km/h" value={selectedModel.zeroToSixty} /><Stat label="Top speed" value={selectedModel.topSpeed} /><Stat label="Engine" value={selectedModel.engine} /><Stat label="Drive" value={selectedModel.drivetrain} /><Stat label="Weight" value={selectedModel.weight} /></div><div className="mt-8"><div className="eyebrow">Engine specification</div><div className="mt-4 overflow-hidden border border-white/10">{engineSpecsFor(selectedModel).map((spec) => <div key={spec.label} className="grid grid-cols-[.85fr_1.15fr] border-b border-white/10 last:border-0"><span className="bg-white/[0.03] px-3 py-3 font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">{spec.label}</span><span className="px-3 py-3 font-display text-lg text-white">{spec.value}</span></div>)}</div></div><div className="mt-8 flex flex-wrap items-center justify-between gap-4"><div><div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">Indicative list price</div><div className="mt-1 font-display text-2xl text-white">{selectedModel.price}</div></div><div className="flex gap-2"><button onClick={() => openBuilder(selectedModel)} className="border border-white/20 px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-white transition hover:border-white/50">Build this model</button><button onClick={() => { toggleCompare(selectedModel.id); setSelectedModel(null); document.querySelector("#compare")?.scrollIntoView({ behavior: "smooth" }); }} className="bg-[#d00c1e] px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[#f0182d]">Compare <ArrowUpRight size={14} className="ml-1 inline" /></button></div></div></div></div></div></div>}
    </main>
  );
}

export interface MediaAsset {
  src: string;
  poster: string;
  credit: string;
  creditUrl: string;
}

export const V = {
  hero: {
    src: "/reels/hero.mp4",
    poster: "/reels/hero.jpg",
    credit: "Alef Morais",
    creditUrl: "https://www.pexels.com/@alef-morais-336305364",
  } satisfies MediaAsset,
  intro: {
    src: "/reels/4992985-4992985-uhd_3840_2160_30fps.mp4",
    poster: "/reels/poster-4992985.jpg",
    credit: "Tom Fisk",
    creditUrl: "https://www.pexels.com/@tomfisk",
  } satisfies MediaAsset,
  villaLumen: {
    src: "/reels/39105099-16638015_3840_2160_30fps.mp4",
    poster: "/reels/poster-39105099.jpg",
    credit: "Alef Morais",
    creditUrl: "https://www.pexels.com/@alef-morais-336305364",
  } satisfies MediaAsset,
  meridian: {
    src: "/reels/7169059-7169059-uhd_3840_2160_25fps.mp4",
    poster: "/reels/poster-7169059.jpg",
    credit: "Tima Miroshnichenko",
    creditUrl: "https://www.pexels.com/@tima-miroshnichenko",
  } satisfies MediaAsset,
  casaTerra: {
    src: "/reels/38675652-16428547_3840_2160_30fps.mp4",
    poster: "/reels/poster-38675652.jpg",
    credit: "Alef Morais",
    creditUrl: "https://www.pexels.com/@alef-morais-336305364",
  } satisfies MediaAsset,
  atlas: {
    src: "/reels/8477689-8477689-uhd_3840_2160_30fps.mp4",
    poster: "/reels/poster-8477689.jpg",
    credit: "Sergey Meshkov",
    creditUrl: "https://www.pexels.com/@19x14",
  } satisfies MediaAsset,
  design: {
    src: "/reels/6615304-6615304-uhd_3840_2160_25fps.mp4",
    poster: "/reels/poster-6615304.jpg",
    credit: "Tima Miroshnichenko",
    creditUrl: "https://www.pexels.com/@tima-miroshnichenko",
  } satisfies MediaAsset,
  concrete: {
    src: "/reels/33408103-14221233_3840_2160_30fps.mp4",
    poster: "/reels/poster-33408103.jpg",
    credit: "SMC Saigon",
    creditUrl: "https://www.pexels.com/@betongsmcsg",
  } satisfies MediaAsset,
  steel: {
    src: "/reels/11396197-11396197-uhd_3840_2160_60fps.mp4",
    poster: "/reels/poster-11396197.jpg",
    credit: "Earnest Stephens",
    creditUrl: "https://www.pexels.com/@earnest-stephens-13144382",
  } satisfies MediaAsset,
  timelapse: {
    src: "/reels/9425993-9425993-uhd_3840_2160_30fps.mp4",
    poster: "/reels/poster-9425993.jpg",
    credit: "Site Engine",
    creditUrl: "https://www.pexels.com/@site-engine-3568139",
  } satisfies MediaAsset,
  workers: {
    src: "/reels/20109885-20109885-uhd_3840_2160_25fps.mp4",
    poster: "/reels/poster-20109885.jpg",
    credit: "AV",
    creditUrl: "https://www.pexels.com/@av-49217877",
  } satisfies MediaAsset,
  interior: {
    src: "/reels/38675643-16428573_3840_2160_30fps.mp4",
    poster: "/reels/poster-38675643.jpg",
    credit: "Alef Morais",
    creditUrl: "https://www.pexels.com/@alef-morais-336305364",
  } satisfies MediaAsset,
  interior2: {
    src: "/reels/40807458-17436301_3840_2160_30fps.mp4",
    poster: "/reels/poster-40807458.jpg",
    credit: "Alef Morais",
    creditUrl: "https://www.pexels.com/@alef-morais-336305364",
  } satisfies MediaAsset,
  villaDrone: {
    src: "/reels/5732002-5732002-uhd_3840_2160_25fps.mp4",
    poster: "/reels/poster-5732002.jpg",
    credit: "Jozef Papp",
    creditUrl: "https://www.pexels.com/@jozef-papp-2504818",
  } satisfies MediaAsset,
  facade: {
    src: "/reels/7319003-7319003-uhd_4096_1974_30fps.mp4",
    poster: "/reels/poster-7319003.jpg",
    credit: "Roman Odintsov",
    creditUrl: "https://www.pexels.com/@roman-odintsov",
  } satisfies MediaAsset,
  final: {
    src: "/reels/34812171-14762354_2160_3840_60fps.mp4",
    poster: "/reels/poster-34812171.jpg",
    credit: "Just a Hobby",
    creditUrl: "https://www.pexels.com/@just-a-hobby-187834329",
  } satisfies MediaAsset,
  blueprint: {
    src: "/reels/6615523-6615523-uhd_3840_2160_25fps.mp4",
    poster: "/reels/poster-6615523.jpg",
    credit: "Tima Miroshnichenko",
    creditUrl: "https://www.pexels.com/@tima-miroshnichenko",
  } satisfies MediaAsset,
  pour: {
    src: "/reels/39924262-17034501_3840_2160_30fps.mp4",
    poster: "/reels/poster-39924262.jpg",
    credit: "Sergei Starostin",
    creditUrl: "https://www.pexels.com/@sejio402",
  } satisfies MediaAsset,
};

export const PROJECTS = [
  {
    id: "01",
    name: "VILLA LUMEN",
    category: "Private Residence",
    location: "Tropical Coast",
    year: "2025",
    description:
      "A study in light and mass. Cantilevered volumes, deep overhangs and a material palette of stone, timber and glass — engineered for climate, composed for calm.",
    media: V.villaLumen,
    scope: ["Architecture", "Structural Engineering", "Full Construction"],
  },
  {
    id: "02",
    name: "MERIDIAN TOWER",
    category: "Commercial",
    location: "City Centre",
    year: "2024",
    description:
      "A vertical landmark in glass and steel. High-rise engineering delivered with millimetric facade precision and a structure built to outlast the skyline.",
    media: V.meridian,
    scope: ["Commercial Construction", "Facade Engineering", "Fit-Out"],
  },
  {
    id: "03",
    name: "CASA TERRA",
    category: "Residential",
    location: "Hillside District",
    year: "2025",
    description:
      "Grounded in the landscape. Rammed-earth tones, framed views and a single-storey plan that dissolves the boundary between interior and terrain.",
    media: V.casaTerra,
    scope: ["Architecture", "Residential Construction", "Interior Design"],
  },
  {
    id: "04",
    name: "ATLAS PAVILION",
    category: "Commercial",
    location: "Business Quarter",
    year: "2023",
    description:
      "A civic-scale pavilion of rhythm and shadow. Long-span steel, expressed structure and a public ground plane that returns space to the city.",
    media: V.atlas,
    scope: ["Structural Engineering", "Commercial Construction", "Project Development"],
  },
];

export const SERVICES = [
  {
    id: "01",
    title: "Architecture & Design",
    tag: "Primary",
    description: "Concept to construction documents. Form, light and material resolved into buildable precision.",
    media: V.design,
  },
  {
    id: "02",
    title: "Residential Construction",
    tag: "Primary",
    description: "Private homes built as one-off works — structure, envelope and finish under a single accountable team.",
    media: V.villaDrone,
  },
  {
    id: "03",
    title: "Commercial Construction",
    tag: "Primary",
    description: "Offices, hospitality and mixed-use developments delivered on programme, on budget, on detail.",
    media: V.facade,
  },
  {
    id: "04",
    title: "Structural Engineering",
    tag: "Primary",
    description: "Concrete, steel and hybrid systems engineered for safety, efficiency and architectural intent.",
    media: V.steel,
  },
  {
    id: "05",
    title: "Project Development",
    tag: "Primary",
    description: "Feasibility, planning and delivery management — from first sketch to final handover.",
    media: V.timelapse,
  },
  {
    id: "06",
    title: "Interior Design",
    tag: "Secondary",
    description: "A quieter discipline. Interiors composed as an extension of the architecture — never decoration for its own sake.",
    media: V.interior2,
  },
];

export const PROCESS = [
  {
    id: "01",
    title: "CONCEPT",
    description: "We listen first. Site, light, programme and ambition are translated into a clear architectural idea — tested against reality before a single line is drawn.",
    media: V.blueprint,
  },
  {
    id: "02",
    title: "DESIGN",
    description: "Plans, sections and material studies evolve into a complete design language. Every junction is considered, every view composed.",
    media: V.design,
  },
  {
    id: "03",
    title: "ENGINEERING",
    description: "Structure, services and buildability are engineered in parallel with design — so what is drawn is exactly what can be built.",
    media: V.steel,
  },
  {
    id: "04",
    title: "CONSTRUCTION",
    description: "Our own teams on site. Concrete, steel and craft executed with daily supervision, documented progress and zero ambiguity.",
    media: V.concrete,
  },
  {
    id: "05",
    title: "DELIVERY",
    description: "Snag-free handover, full documentation and a building that performs as designed — guaranteed, not promised.",
    media: V.workers,
  },
];

export const PRINCIPLES = [
  {
    title: "Precision",
    text: "Millimetric setting-out. Tolerances measured, not assumed. The detail is the building.",
  },
  {
    title: "Accountability",
    text: "One team, one contract, one point of responsibility — from first sketch to final key.",
  },
  {
    title: "Transparency",
    text: "Open budgets, documented progress, honest timelines. No surprises, ever.",
  },
  {
    title: "Durability",
    text: "We build for fifty years, not five. Materials and methods chosen to age with dignity.",
  },
];

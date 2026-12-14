export interface SeedCategory {
  id: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  standards: string;
  sortOrder: number;
}

export interface SeedVariant {
  sku: string;
  sizeLabel: string;
  pressureClass: string;
  unitLabel: string;
  demoPrice: number;
  stockQty: number;
  bulkMinQty: number;
  bulkDiscountPct: number;
}

export interface SeedProduct {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  subBrand: string;
  shortDescription: string;
  description: string;
  image: string;
  standardRef: string;
  material: string;
  application: string;
  hsnCode: string;
  gstRate: number;
  featured: boolean;
  specs: Array<{ label: string; value: string }>;
  variants: SeedVariant[];
}

export interface SeedCustomer {
  customerCode: string;
  name: string;
  email: string;
  phone: string;
  role: "RETAIL" | "DEALER" | "DISTRIBUTOR" | "ADMIN";
  tier: "SILVER" | "GOLD" | "PLATINUM";
  tierDiscountPct: number;
  companyName?: string;
  gstin?: string;
  city: string;
  state: string;
  address: string;
  pinCode: string;
  storyNote?: string;
  isHeroDemo?: boolean;
}

export const SEED_CATEGORIES: SeedCategory[] = [
  {
    id: "upvc-pipes-fittings",
    name: "uPVC Pipes & Fittings",
    shortName: "uPVC Systems",
    description:
      "Lead-free cold water plumbing pipes (SCH 40 & SCH 80) and precision ASTM fittings under JeelFlow & Waterzone lines.",
    image: "/images/jeelflow/prod-4.png",
    standards: "ASTM D-1785 / SCH 40 & SCH 80",
    sortOrder: 1,
  },
  {
    id: "cpvc-pipes-fittings",
    name: "cPVC Pipes & Fittings",
    shortName: "cPVC Systems",
    description:
      "High-temperature and pressure-resistant SDR 11 & SDR 13.5 hot and cold water piping systems with solvent weld fittings.",
    image: "/images/jeelflow/prod-73.png",
    standards: "ASTM D-2846 / SDR 11 & SDR 13.5",
    sortOrder: 2,
  },
  {
    id: "swr-systems",
    name: "SWR & Waterzone Drainage",
    shortName: "SWR Drainage",
    description:
      "Soil, Waste & Rainwater Ring-Fit and Solvfit drainage pipes and access fittings engineered for leak-proof building sanitation.",
    image: "/images/jeelflow/prod-107.png",
    standards: "IS 13592 / IS 14735 SWR",
    sortOrder: 3,
  },
  {
    id: "hdpe-pipes",
    name: "HDPE & Suction Pipes",
    shortName: "HDPE & Suction",
    description:
      "Heavy-duty PE-80 high-density polyethylene pipes and reinforced suction hoses built for municipal, borewell, and industrial transfer.",
    image: "/images/jeelflow/prod-204.png",
    standards: "IS 4984 / PE 80 PN 6–PN 20",
    sortOrder: 4,
  },
  {
    id: "agricultural-pipes-fittings",
    name: "Agricultural & Column Pipes",
    shortName: "Agri & Column",
    description:
      "High-flow rigid PVC agricultural pipes, square-thread uPVC column pipes for submersible pumps, pressure couplers, and garden hoses.",
    image: "/images/jeelflow/prod-156.png",
    standards: "IS 4985 / Heavy Column Series",
    sortOrder: 5,
  },
  {
    id: "brass-ptmt-fittings",
    name: "Brass & PTMT Fittings",
    shortName: "Brass & PTMT",
    description:
      "Forged brass ball valves, MTA/FTA transition inserts, extension nipples, and corrosion-proof PTMT bathroom taps and ball cocks.",
    image: "/images/jeelflow/prod-187.png",
    standards: "Heavy Forged Brass / PTMT Heavy",
    sortOrder: 6,
  },
  {
    id: "pumps-civil",
    name: "Submersible Pumps & FRP",
    shortName: "Pumps & FRP",
    description:
      "Energy-efficient agricultural & domestic submersible pumpsets alongside heavy-duty FRP manhole and chamber covers.",
    image: "/images/jeelflow/submersible-pump.svg",
    standards: "IS 8034 Pumps / IS 1726 FRP",
    sortOrder: 7,
  },
];

export const SEED_PRODUCTS: SeedProduct[] = [
  // 1. uPVC Pipes & Fittings (6 products)
  {
    id: "prod-upvc-sch80",
    slug: "jeelflow-upvc-pipe-sch-80",
    name: "JeelFlow uPVC Pipe SCH 80",
    categoryId: "upvc-pipes-fittings",
    subBrand: "JeelFlow",
    shortDescription:
      "Heavy-duty Schedule 80 uPVC pressure pipe for high-pressure cold water plumbing and industrial risers.",
    description:
      "Manufactured from virgin unplasticized PVC compound at our Rajkot facility, Schedule 80 uPVC pipes provide thicker walls, high impact resistance, and zero scaling for residential high-rises and commercial plumbing lines. (Demo listing & pricing.)",
    image: "/images/jeelflow/prod-4.png",
    standardRef: "ASTM D-1785 SCH 80",
    material: "uPVC",
    application: "Plumbing & Industrial",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: true,
    specs: [
      { label: "Pressure Schedule", value: "SCH 80 (Heavy Duty)" },
      { label: "Length", value: "3 mtr / 6 mtr Standard" },
      { label: "Joint Type", value: "Solvent Weld" },
      { label: "Service Temp", value: "Up to 60°C (Cold Water)" },
    ],
    variants: [
      { sku: "JF-UPVC-001-050", sizeLabel: '1/2" (20 mm)', pressureClass: "SCH 80", unitLabel: "per 6 mtr length (Demo)", demoPrice: 306.9, stockQty: 420, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-UPVC-001-075", sizeLabel: '3/4" (25 mm)', pressureClass: "SCH 80", unitLabel: "per 6 mtr length (Demo)", demoPrice: 418.5, stockQty: 360, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-UPVC-001-100", sizeLabel: '1" (32 mm)', pressureClass: "SCH 80", unitLabel: "per 6 mtr length (Demo)", demoPrice: 612.0, stockQty: 290, bulkMinQty: 75, bulkDiscountPct: 7 },
      { sku: "JF-UPVC-001-200", sizeLabel: '2" (63 mm)', pressureClass: "SCH 80", unitLabel: "per 6 mtr length (Demo)", demoPrice: 1485.0, stockQty: 160, bulkMinQty: 50, bulkDiscountPct: 8 },
    ],
  },
  {
    id: "prod-upvc-sch40",
    slug: "jeelflow-upvc-pipe-sch-40",
    name: "Waterzone uPVC Pipe SCH 40",
    categoryId: "upvc-pipes-fittings",
    subBrand: "Waterzone",
    shortDescription:
      "Standard Schedule 40 rigid uPVC plumbing pipe engineered for smooth internal bore and corrosion-free flow.",
    description:
      "Waterzone Schedule 40 uPVC pipes are designed for domestic water supply networks, concealed plumbing, and potable water distribution with effortless solvent-weld jointing. (Demo listing & pricing.)",
    image: "/images/jeelflow/prod-5.png",
    standardRef: "ASTM D-1785 SCH 40",
    material: "uPVC",
    application: "Domestic Plumbing",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: true,
    specs: [
      { label: "Pressure Schedule", value: "SCH 40 (Standard)" },
      { label: "Sub-Brand", value: "Waterzone by JeelFlow" },
      { label: "Joint Type", value: "Solvent Weld" },
      { label: "Lead-Free", value: "100% Potable Water Safe" },
    ],
    variants: [
      { sku: "JF-UPVC-002-050", sizeLabel: '1/2" (20 mm)', pressureClass: "SCH 40", unitLabel: "per 6 mtr length (Demo)", demoPrice: 248.4, stockQty: 500, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-UPVC-002-075", sizeLabel: '3/4" (25 mm)', pressureClass: "SCH 40", unitLabel: "per 6 mtr length (Demo)", demoPrice: 334.0, stockQty: 410, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-UPVC-002-100", sizeLabel: '1" (32 mm)', pressureClass: "SCH 40", unitLabel: "per 6 mtr length (Demo)", demoPrice: 486.0, stockQty: 320, bulkMinQty: 80, bulkDiscountPct: 7 },
      { sku: "JF-UPVC-002-150", sizeLabel: '1.1/2" (50 mm)', pressureClass: "SCH 40", unitLabel: "per 6 mtr length (Demo)", demoPrice: 790.0, stockQty: 210, bulkMinQty: 50, bulkDiscountPct: 7 },
    ],
  },
  {
    id: "prod-upvc-bend90",
    slug: "upvc-bend-90-sch-80",
    name: "uPVC Bend 90° (SCH 80)",
    categoryId: "upvc-pipes-fittings",
    subBrand: "JeelFlow",
    shortDescription:
      "Injection-moulded heavy-wall 90° elbow bend for directional changes in ASTM uPVC lines.",
    description:
      "Precision moulded SCH 80 90° bends offering minimal friction loss and high burst pressure tolerance across commercial and residential riser networks. (Demo listing.)",
    image: "/images/jeelflow/prod-23.jpg",
    standardRef: "ASTM D-2467 SCH 80",
    material: "uPVC",
    application: "Plumbing & Industrial",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Angle", value: "90° Elbow" },
      { label: "Wall Class", value: "SCH 80 Heavy" },
      { label: "Packing", value: "Box / Bag Pack" },
    ],
    variants: [
      { sku: "JF-UPVC-003-050", sizeLabel: '1/2"', pressureClass: "SCH 80", unitLabel: "per pack (25 pcs Demo)", demoPrice: 375.0, stockQty: 340, bulkMinQty: 50, bulkDiscountPct: 5 },
      { sku: "JF-UPVC-003-075", sizeLabel: '3/4"', pressureClass: "SCH 80", unitLabel: "per pack (20 pcs Demo)", demoPrice: 460.0, stockQty: 280, bulkMinQty: 50, bulkDiscountPct: 5 },
      { sku: "JF-UPVC-003-100", sizeLabel: '1"', pressureClass: "SCH 80", unitLabel: "per pack (15 pcs Demo)", demoPrice: 585.0, stockQty: 220, bulkMinQty: 40, bulkDiscountPct: 6 },
    ],
  },
  {
    id: "prod-upvc-ball-valve",
    slug: "upvc-compact-ball-valve",
    name: "uPVC Compact Ball Valve",
    categoryId: "upvc-pipes-fittings",
    subBrand: "JeelFlow",
    shortDescription:
      "Quarter-turn leak-proof uPVC isolation ball valve with smooth ergonomic handle.",
    description:
      "Corrosion-free uPVC compact ball valve featuring PTFE seats and EPDM O-rings for dependable shut-off control in plumbing, agriculture, and filtration lines. (Demo listing.)",
    image: "/images/jeelflow/upvc-ball-valve.jpg",
    standardRef: "ASTM Socket End",
    material: "uPVC",
    application: "Flow Control",
    hsnCode: "8481",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Operation", value: "Quarter-Turn Manual" },
      { label: "Seat Material", value: "PTFE + EPDM Seal" },
      { label: "Working Pressure", value: "PN 16" },
    ],
    variants: [
      { sku: "JF-UPVC-004-050", sizeLabel: '1/2"', pressureClass: "PN 16", unitLabel: "per piece (Demo)", demoPrice: 128.0, stockQty: 450, bulkMinQty: 100, bulkDiscountPct: 8 },
      { sku: "JF-UPVC-004-075", sizeLabel: '3/4"', pressureClass: "PN 16", unitLabel: "per piece (Demo)", demoPrice: 175.0, stockQty: 380, bulkMinQty: 100, bulkDiscountPct: 8 },
      { sku: "JF-UPVC-004-100", sizeLabel: '1"', pressureClass: "PN 16", unitLabel: "per piece (Demo)", demoPrice: 245.0, stockQty: 310, bulkMinQty: 75, bulkDiscountPct: 8 },
      { sku: "JF-UPVC-004-200", sizeLabel: '2"', pressureClass: "PN 16", unitLabel: "per piece (Demo)", demoPrice: 690.0, stockQty: 140, bulkMinQty: 40, bulkDiscountPct: 10 },
    ],
  },
  {
    id: "prod-upvc-union",
    slug: "upvc-heavy-union",
    name: "uPVC Heavy Union",
    categoryId: "upvc-pipes-fittings",
    subBrand: "JeelFlow",
    shortDescription:
      "Three-piece detachable uPVC union with EPDM O-ring for pump & filter maintenance.",
    description:
      "Enables quick pipe disconnection without cutting pipelines around pumps, RO manifolds, and overhead tanks. (Demo listing.)",
    image: "/images/jeelflow/upvc-union.jpg",
    standardRef: "SCH 80 Socket",
    material: "uPVC",
    application: "Plumbing & Maintenance",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Design", value: "3-Piece Threaded Collar" },
      { label: "Seal", value: "EPDM Elastomer O-Ring" },
    ],
    variants: [
      { sku: "JF-UPVC-005-050", sizeLabel: '1/2"', pressureClass: "SCH 80", unitLabel: "per piece (Demo)", demoPrice: 92.0, stockQty: 400, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-UPVC-005-100", sizeLabel: '1"', pressureClass: "SCH 80", unitLabel: "per piece (Demo)", demoPrice: 168.0, stockQty: 320, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-UPVC-005-150", sizeLabel: '1.1/2"', pressureClass: "SCH 80", unitLabel: "per piece (Demo)", demoPrice: 295.0, stockQty: 190, bulkMinQty: 50, bulkDiscountPct: 7 },
    ],
  },
  {
    id: "prod-upvc-solvent",
    slug: "jeelflow-upvc-solvent-cement",
    name: "JeelFlow uPVC Solvent Cement",
    categoryId: "upvc-pipes-fittings",
    subBrand: "JeelFlow",
    shortDescription:
      "Fast-setting high-strength medium-bodied uPVC solvent cement for cold-weld pipe joints.",
    description:
      "Formulated for reliable chemical fusion on SCH 40 and SCH 80 uPVC pipes and fittings with brush-cap applicator tins. (Demo listing.)",
    image: "/images/jeelflow/prod-43.jpg",
    standardRef: "ASTM D-2564",
    material: "Solvent Cement",
    application: "Jointing Adhesive",
    hsnCode: "3506",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Viscosity", value: "Medium Bodied Fast Set" },
      { label: "Applicator", value: "Built-in Dauber Cap" },
    ],
    variants: [
      { sku: "JF-UPVC-006-100ML", sizeLabel: "100 mL Tin", pressureClass: "Fast Set", unitLabel: "per tin (Demo)", demoPrice: 118.0, stockQty: 600, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-UPVC-006-250ML", sizeLabel: "250 mL Tin", pressureClass: "Fast Set", unitLabel: "per tin (Demo)", demoPrice: 245.0, stockQty: 520, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-UPVC-006-500ML", sizeLabel: "500 mL Tin", pressureClass: "Heavy Duty", unitLabel: "per tin (Demo)", demoPrice: 460.0, stockQty: 310, bulkMinQty: 60, bulkDiscountPct: 8 },
    ],
  },

  // 2. cPVC Pipes & Fittings (4 products)
  {
    id: "prod-cpvc-sdr11",
    slug: "jeelflow-cpvc-pipe-sdr-11",
    name: "JeelFlow cPVC Pipe SDR 11",
    categoryId: "cpvc-pipes-fittings",
    subBrand: "Waterzone",
    shortDescription:
      "Hot and cold water cPVC pressure pipe (SDR 11) rated up to 93°C continuous service.",
    description:
      "Engineered from chlorinated PVC for solar water heaters, geysers, and commercial hot/cold plumbing risers with low thermal expansion and zero bacterial growth. (Demo listing.)",
    image: "/images/jeelflow/prod-73.png",
    standardRef: "ASTM D-2846 / SDR 11",
    material: "cPVC",
    application: "Hot & Cold Water",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: true,
    specs: [
      { label: "Dimension Ratio", value: "SDR 11 (High Pressure)" },
      { label: "Max Temp", value: "93°C Continuous" },
      { label: "Working Pressure", value: "28 kg/cm² at 27°C" },
    ],
    variants: [
      { sku: "JF-CPVC-001-050", sizeLabel: '1/2" (15 mm)', pressureClass: "SDR 11", unitLabel: "per 3 mtr length (Demo)", demoPrice: 215.0, stockQty: 480, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-CPVC-001-075", sizeLabel: '3/4" (20 mm)', pressureClass: "SDR 11", unitLabel: "per 3 mtr length (Demo)", demoPrice: 298.0, stockQty: 440, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-CPVC-001-100", sizeLabel: '1" (25 mm)', pressureClass: "SDR 11", unitLabel: "per 3 mtr length (Demo)", demoPrice: 448.0, stockQty: 350, bulkMinQty: 80, bulkDiscountPct: 7 },
      { sku: "JF-CPVC-001-150", sizeLabel: '1.1/2" (40 mm)', pressureClass: "SDR 11", unitLabel: "per 3 mtr length (Demo)", demoPrice: 920.0, stockQty: 200, bulkMinQty: 50, bulkDiscountPct: 8 },
    ],
  },
  {
    id: "prod-cpvc-sdr135",
    slug: "jeelflow-cpvc-pipe-sdr-13-5",
    name: "JeelFlow cPVC Pipe SDR 13.5",
    categoryId: "cpvc-pipes-fittings",
    subBrand: "Waterzone",
    shortDescription:
      "Economical hot & cold water cPVC pipe (SDR 13.5) for multi-storey residential networks.",
    description:
      "Balanced wall thickness for high flow capacity in residential apartments, hotels, and hospitals. (Demo listing.)",
    image: "/images/jeelflow/prod-72.png",
    standardRef: "ASTM D-2846 / SDR 13.5",
    material: "cPVC",
    application: "Hot & Cold Water",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Dimension Ratio", value: "SDR 13.5" },
      { label: "Working Pressure", value: "22.3 kg/cm² at 27°C" },
    ],
    variants: [
      { sku: "JF-CPVC-002-050", sizeLabel: '1/2" (15 mm)', pressureClass: "SDR 13.5", unitLabel: "per 3 mtr length (Demo)", demoPrice: 184.0, stockQty: 520, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-CPVC-002-075", sizeLabel: '3/4" (20 mm)', pressureClass: "SDR 13.5", unitLabel: "per 3 mtr length (Demo)", demoPrice: 256.0, stockQty: 460, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-CPVC-002-100", sizeLabel: '1" (25 mm)', pressureClass: "SDR 13.5", unitLabel: "per 3 mtr length (Demo)", demoPrice: 382.0, stockQty: 340, bulkMinQty: 80, bulkDiscountPct: 7 },
    ],
  },
  {
    id: "prod-cpvc-elbow",
    slug: "cpvc-elbow-90",
    name: "cPVC Elbow 90° (CTS)",
    categoryId: "cpvc-pipes-fittings",
    subBrand: "JeelFlow",
    shortDescription:
      "High-temp cPVC 90° elbow fitting matching SDR 11 & SDR 13.5 CTS pipes.",
    description:
      "Injection-moulded virgin cPVC elbow designed for hot water concealed piping without stress cracking. (Demo listing.)",
    image: "/images/jeelflow/prod-78.png",
    standardRef: "ASTM D-2846 CTS",
    material: "cPVC",
    application: "Hot & Cold Water",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Standard", value: "CTS (Copper Tube Size)" },
      { label: "Thermal Rating", value: "93°C" },
    ],
    variants: [
      { sku: "JF-CPVC-003-050", sizeLabel: '1/2"', pressureClass: "SDR 11", unitLabel: "per box (30 pcs Demo)", demoPrice: 410.0, stockQty: 400, bulkMinQty: 50, bulkDiscountPct: 5 },
      { sku: "JF-CPVC-003-075", sizeLabel: '3/4"', pressureClass: "SDR 11", unitLabel: "per box (20 pcs Demo)", demoPrice: 485.0, stockQty: 350, bulkMinQty: 50, bulkDiscountPct: 5 },
      { sku: "JF-CPVC-003-100", sizeLabel: '1"', pressureClass: "SDR 11", unitLabel: "per box (15 pcs Demo)", demoPrice: 640.0, stockQty: 260, bulkMinQty: 40, bulkDiscountPct: 6 },
    ],
  },
  {
    id: "prod-cpvc-solvent",
    slug: "jeelflow-cpvc-solvent-cement",
    name: "JeelFlow cPVC Heavy Duty Solvent Cement",
    categoryId: "cpvc-pipes-fittings",
    subBrand: "JeelFlow",
    shortDescription:
      "Yellow heavy-bodied cPVC solvent cement engineered for hot water pressure joints.",
    description:
      "ASTM F-493 compliant cPVC cement delivering rapid cure and superior shear strength on hot water lines. (Demo listing.)",
    image: "/images/jeelflow/prod-80.png",
    standardRef: "ASTM F-493",
    material: "Solvent Cement",
    application: "Hot Water Jointing",
    hsnCode: "3506",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Color", value: "Amber Yellow" },
      { label: "Compatibility", value: "SDR 11 & SDR 13.5 cPVC" },
    ],
    variants: [
      { sku: "JF-CPVC-004-118ML", sizeLabel: "118 mL Tin", pressureClass: "Heavy Duty", unitLabel: "per tin (Demo)", demoPrice: 175.0, stockQty: 540, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-CPVC-004-237ML", sizeLabel: "237 mL Tin", pressureClass: "Heavy Duty", unitLabel: "per tin (Demo)", demoPrice: 315.0, stockQty: 460, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-CPVC-004-473ML", sizeLabel: "473 mL Tin", pressureClass: "Heavy Duty", unitLabel: "per tin (Demo)", demoPrice: 590.0, stockQty: 280, bulkMinQty: 60, bulkDiscountPct: 8 },
    ],
  },

  // 3. SWR & Waterzone Drainage Systems (4 products)
  {
    id: "prod-swr-pipe",
    slug: "waterzone-swr-ringfit-pipe",
    name: "Waterzone SWR Ring-Fit Pipe (Type A & B)",
    categoryId: "swr-systems",
    subBrand: "Waterzone",
    shortDescription:
      "UV-stabilized Soil, Waste & Rainwater pipe with integral rubber ring socket for thermal expansion.",
    description:
      "Waterzone SWR Ring-Fit pipes absorb thermal expansion and contraction cleanly, eliminating leakage in multi-storey vertical drainage stacks. (Demo listing.)",
    image: "/images/jeelflow/prod-107.png",
    standardRef: "IS 13592 Type A & B",
    material: "uPVC SWR",
    application: "Drainage & Sanitation",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: true,
    specs: [
      { label: "Joint Type", value: "EPDM Ring-Fit Push Lock" },
      { label: "UV Stabilized", value: "Yes — Exterior Stack Ready" },
    ],
    variants: [
      { sku: "JF-SWR-PIPE-075A", sizeLabel: "75 mm (Type A)", pressureClass: "Vent / Rain", unitLabel: "per 3 mtr length (Demo)", demoPrice: 435.0, stockQty: 380, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-SWR-PIPE-110A", sizeLabel: "110 mm (Type A)", pressureClass: "Vent / Rain", unitLabel: "per 3 mtr length (Demo)", demoPrice: 745.0, stockQty: 340, bulkMinQty: 80, bulkDiscountPct: 7 },
      { sku: "JF-SWR-PIPE-110B", sizeLabel: "110 mm (Type B)", pressureClass: "Soil & Waste", unitLabel: "per 3 mtr length (Demo)", demoPrice: 980.0, stockQty: 290, bulkMinQty: 60, bulkDiscountPct: 8 },
    ],
  },
  {
    id: "prod-swr-bend",
    slug: "swr-ring-fit-bend-87-5",
    name: "SWR Ring-Fit Bend 87.5°",
    categoryId: "swr-systems",
    subBrand: "JeelFlow",
    shortDescription:
      "Sweep-angle 87.5° SWR Ring-Fit bend preventing backflow and solids accumulation.",
    description:
      "IS 14735 compliant 87.5° Ring-Fit bend with pre-fitted elastomeric rubber ring for push-fit vertical and horizontal drainage lines. (Demo listing.)",
    image: "/images/jeelflow/prod-108.png",
    standardRef: "IS 14735 SWR",
    material: "uPVC SWR",
    application: "Drainage & Sanitation",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Angle", value: "87.5° Self-Draining Slope" },
      { label: "Ring Seal", value: "Factory-fitted EPDM Ring" },
    ],
    variants: [
      { sku: "JF-SWR-001-075", sizeLabel: "75 mm", pressureClass: "Ring-Fit", unitLabel: "per piece (Demo)", demoPrice: 94.0, stockQty: 420, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-SWR-001-110", sizeLabel: "110 mm", pressureClass: "Ring-Fit", unitLabel: "per piece (Demo)", demoPrice: 158.0, stockQty: 390, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-SWR-001-160", sizeLabel: "160 mm", pressureClass: "Ring-Fit", unitLabel: "per piece (Demo)", demoPrice: 365.0, stockQty: 140, bulkMinQty: 40, bulkDiscountPct: 8 },
    ],
  },
  {
    id: "prod-swr-door-bend",
    slug: "swr-door-bend-inspection",
    name: "SWR Door Bend (Inspection Access)",
    categoryId: "swr-systems",
    subBrand: "JeelFlow",
    shortDescription:
      "87.5° SWR bend with threaded inspection cap for rapid blockage clearing.",
    description:
      "Heavy-duty SWR inspection elbow allowing plumbers effortless rod access at shaft turns without dismantling pipe joints. (Demo listing.)",
    image: "/images/jeelflow/prod-110.png",
    standardRef: "IS 14735 SWR",
    material: "uPVC SWR",
    application: "Drainage Inspection",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Access Port", value: "Threaded Leak-Proof Cap" },
      { label: "Joint Type", value: "Ring-Fit / Solvfit" },
    ],
    variants: [
      { sku: "JF-SWR-002-075", sizeLabel: "75 mm", pressureClass: "Inspection", unitLabel: "per piece (Demo)", demoPrice: 122.0, stockQty: 310, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-SWR-002-110", sizeLabel: "110 mm", pressureClass: "Inspection", unitLabel: "per piece (Demo)", demoPrice: 196.0, stockQty: 290, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-SWR-002-160", sizeLabel: "160 mm", pressureClass: "Inspection", unitLabel: "per piece (Demo)", demoPrice: 430.0, stockQty: 110, bulkMinQty: 30, bulkDiscountPct: 7 },
    ],
  },
  {
    id: "prod-swr-tee",
    slug: "swr-single-tee",
    name: "SWR Single Tee & Cleaning Pipe",
    categoryId: "swr-systems",
    subBrand: "Waterzone",
    shortDescription:
      "High-strength 87.5° SWR Single Tee for soil & waste branch stack connections.",
    description:
      "Smooth internal contour ensures unobstructed discharge across residential towers and commercial complexes. (Demo listing.)",
    image: "/images/jeelflow/prod-111.png",
    standardRef: "IS 14735 SWR",
    material: "uPVC SWR",
    application: "Drainage Stacks",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Branch Angle", value: "87.5° Sanitary Tee" },
      { label: "Finish", value: "Glossy UV-Resistant Grey" },
    ],
    variants: [
      { sku: "JF-SWR-004-075", sizeLabel: "75 × 75 mm", pressureClass: "Ring-Fit", unitLabel: "per piece (Demo)", demoPrice: 135.0, stockQty: 330, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-SWR-004-110", sizeLabel: "110 × 110 mm", pressureClass: "Ring-Fit", unitLabel: "per piece (Demo)", demoPrice: 224.0, stockQty: 310, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-SWR-004-110x75", sizeLabel: "110 × 75 mm Red.", pressureClass: "Ring-Fit", unitLabel: "per piece (Demo)", demoPrice: 205.0, stockQty: 260, bulkMinQty: 80, bulkDiscountPct: 6 },
    ],
  },

  // 4. HDPE & Suction Pipes (3 products)
  {
    id: "prod-hdpe-pe80",
    slug: "jeelflow-hdpe-pipe-pe-80",
    name: "JeelFlow HDPE Pipe (PE 80 Coils)",
    categoryId: "hdpe-pipes",
    subBrand: "JeelFlow",
    shortDescription:
      "Flexible high-density polyethylene PE-80 coils for borewells, drip mainlines, and municipal water.",
    description:
      "UV-stabilized carbon-black HDPE pipes offering superior stress-crack resistance, butt-fusion weldability, and long coil lengths for minimal underground joints. (Demo listing.)",
    image: "/images/jeelflow/prod-204.png",
    standardRef: "IS 4984 / PE 80",
    material: "HDPE",
    application: "Municipal & Borewell",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: true,
    specs: [
      { label: "Resin Grade", value: "Virgin PE 80" },
      { label: "Coil Length", value: "100 mtr Standard Coil" },
    ],
    variants: [
      { sku: "JF-HDPE-001-32-PN8", sizeLabel: "32 mm (PN 8)", pressureClass: "8 kg/cm²", unitLabel: "per 100 mtr coil (Demo)", demoPrice: 4450.0, stockQty: 95, bulkMinQty: 20, bulkDiscountPct: 7 },
      { sku: "JF-HDPE-001-50-PN8", sizeLabel: "50 mm (PN 8)", pressureClass: "8 kg/cm²", unitLabel: "per 100 mtr coil (Demo)", demoPrice: 9200.0, stockQty: 75, bulkMinQty: 15, bulkDiscountPct: 8 },
      { sku: "JF-HDPE-001-63-PN10", sizeLabel: "63 mm (PN 10)", pressureClass: "10 kg/cm²", unitLabel: "per 100 mtr coil (Demo)", demoPrice: 14600.0, stockQty: 55, bulkMinQty: 10, bulkDiscountPct: 9 },
      { sku: "JF-HDPE-001-90-PN10", sizeLabel: "90 mm (PN 10)", pressureClass: "10 kg/cm²", unitLabel: "per 50 mtr coil (Demo)", demoPrice: 14900.0, stockQty: 40, bulkMinQty: 10, bulkDiscountPct: 9 },
    ],
  },
  {
    id: "prod-hdpe-suction",
    slug: "jeelflow-spiral-suction-pipe",
    name: "JeelFlow Spiral Suction Pipe (Heavy)",
    categoryId: "hdpe-pipes",
    subBrand: "JeelFlow",
    shortDescription:
      "Rigid-helix reinforced PVC suction & delivery hose resistant to vacuum collapse.",
    description:
      "Flexible green/blue spiral-reinforced suction hose built for agricultural pump sets, dewatering, and slurry transfer. (Demo listing.)",
    image: "/images/jeelflow/prod-205.png",
    standardRef: "Heavy Vacuum Helix",
    material: "Flexible PVC + Rigid Helix",
    application: "Pump Suction & Delivery",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Reinforcement", value: "Anti-Collapse Rigid PVC Spiral" },
      { label: "Coil Length", value: "30 mtr Standard" },
    ],
    variants: [
      { sku: "JF-HDPE-002-50", sizeLabel: '2" (50 mm)', pressureClass: "Heavy Suction", unitLabel: "per 30 mtr coil (Demo)", demoPrice: 3850.0, stockQty: 120, bulkMinQty: 20, bulkDiscountPct: 6 },
      { sku: "JF-HDPE-002-63", sizeLabel: '2.5" (63 mm)', pressureClass: "Heavy Suction", unitLabel: "per 30 mtr coil (Demo)", demoPrice: 5150.0, stockQty: 95, bulkMinQty: 20, bulkDiscountPct: 6 },
      { sku: "JF-HDPE-002-75", sizeLabel: '3" (75 mm)', pressureClass: "Heavy Suction", unitLabel: "per 30 mtr coil (Demo)", demoPrice: 6850.0, stockQty: 80, bulkMinQty: 15, bulkDiscountPct: 7 },
    ],
  },
  {
    id: "prod-hdpe-sprinkler-hd",
    slug: "jeelflow-hdpe-sprinkler-pipe",
    name: "JeelFlow Quick-Lock HDPE Sprinkler Pipe",
    categoryId: "hdpe-pipes",
    subBrand: "JeelFlow",
    shortDescription:
      "Lightweight 6 mtr HDPE sprinkler pipe with quick-action latch couplers for field irrigation.",
    description:
      "Portable HDPE pipes with pre-welded latch couplers allowing farmers rapid shifting across seasonal crops. (Demo listing.)",
    image: "/images/jeelflow/prod-206.jpg",
    standardRef: "IS 14151 Part 2",
    material: "HDPE",
    application: "Sprinkler Irrigation",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Coupler", value: "Quick-Latch EPDM Sealed" },
      { label: "Length", value: "6 mtr Standard" },
    ],
    variants: [
      { sku: "JF-HDPE-003-63", sizeLabel: "63 mm (Class II)", pressureClass: "3.2 kg/cm²", unitLabel: "per 6 mtr pipe (Demo)", demoPrice: 640.0, stockQty: 320, bulkMinQty: 100, bulkDiscountPct: 7 },
      { sku: "JF-HDPE-003-75", sizeLabel: "75 mm (Class II)", pressureClass: "3.2 kg/cm²", unitLabel: "per 6 mtr pipe (Demo)", demoPrice: 890.0, stockQty: 280, bulkMinQty: 100, bulkDiscountPct: 7 },
      { sku: "JF-HDPE-003-90", sizeLabel: "90 mm (Class II)", pressureClass: "3.2 kg/cm²", unitLabel: "per 6 mtr pipe (Demo)", demoPrice: 1240.0, stockQty: 210, bulkMinQty: 80, bulkDiscountPct: 8 },
    ],
  },

  // 5. Agricultural & Column Pipes (4 products)
  {
    id: "prod-agri-column",
    slug: "jeelflow-upvc-column-pipe",
    name: "JeelFlow uPVC Column Pipe (Submersible)",
    categoryId: "agricultural-pipes-fittings",
    subBrand: "JeelFlow",
    shortDescription:
      "Square-thread uPVC riser column pipe with EPDM O-ring & SS circlip lock for deep borewells.",
    description:
      "Engineered to hold heavy submersible pumpset weight without thread slippage or corrosion. Features precision CNC square threads and anti-drop circlip locking. (Demo listing.)",
    image: "/images/jeelflow/column-pipe.svg",
    standardRef: "Heavy Borewell Column",
    material: "uPVC",
    application: "Borewell & Pumping",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: true,
    specs: [
      { label: "Thread Profile", value: "CNC Square Thread + Lock Ring" },
      { label: "Standard Length", value: "3 mtr (10 ft)" },
      { label: "Safe Pulling Load", value: "Up to 3,200 kgf (Size dependent)" },
    ],
    variants: [
      { sku: "JF-COL-001-100", sizeLabel: '1" (32 mm) Medium', pressureClass: "21 kg/cm²", unitLabel: "per 3 mtr length (Demo)", demoPrice: 540.0, stockQty: 360, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-COL-001-125", sizeLabel: '1.1/4" (40 mm) Heavy', pressureClass: "26 kg/cm²", unitLabel: "per 3 mtr length (Demo)", demoPrice: 795.0, stockQty: 310, bulkMinQty: 100, bulkDiscountPct: 7 },
      { sku: "JF-COL-001-150", sizeLabel: '1.1/2" (50 mm) Heavy', pressureClass: "26 kg/cm²", unitLabel: "per 3 mtr length (Demo)", demoPrice: 1060.0, stockQty: 240, bulkMinQty: 75, bulkDiscountPct: 7 },
      { sku: "JF-COL-001-200", sizeLabel: '2" (63 mm) Super Heavy', pressureClass: "32 kg/cm²", unitLabel: "per 3 mtr length (Demo)", demoPrice: 1590.0, stockQty: 180, bulkMinQty: 50, bulkDiscountPct: 8 },
    ],
  },
  {
    id: "prod-agri-pipe",
    slug: "jeelflow-agriculture-rigid-pvc-pipe",
    name: "JeelFlow Agriculture Rigid PVC Pipe",
    categoryId: "agricultural-pipes-fittings",
    subBrand: "JeelFlow",
    shortDescription:
      "IS 4985 agricultural rigid PVC pipe for underground farm mainlines and lift irrigation.",
    description:
      "Smooth mirror-finish internal bore maximizes water discharge per horsepower while resisting soil chemicals and rodent damage. (Demo listing.)",
    image: "/images/jeelflow/prod-156.png",
    standardRef: "IS 4985 / PN 4 & PN 6",
    material: "Rigid PVC",
    application: "Agriculture",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Standard", value: "IS 4985 Agricultural Grade" },
      { label: "Length", value: "6 mtr Socketed" },
    ],
    variants: [
      { sku: "JF-AGRI-001-63", sizeLabel: "63 mm (6 kg/cm²)", pressureClass: "PN 6", unitLabel: "per 6 mtr length (Demo)", demoPrice: 495.0, stockQty: 450, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-AGRI-001-75", sizeLabel: "75 mm (6 kg/cm²)", pressureClass: "PN 6", unitLabel: "per 6 mtr length (Demo)", demoPrice: 685.0, stockQty: 420, bulkMinQty: 100, bulkDiscountPct: 6 },
      { sku: "JF-AGRI-001-90", sizeLabel: "90 mm (6 kg/cm²)", pressureClass: "PN 6", unitLabel: "per 6 mtr length (Demo)", demoPrice: 970.0, stockQty: 360, bulkMinQty: 80, bulkDiscountPct: 7 },
      { sku: "JF-AGRI-001-110", sizeLabel: "110 mm (4 kg/cm²)", pressureClass: "PN 4", unitLabel: "per 6 mtr length (Demo)", demoPrice: 1090.0, stockQty: 310, bulkMinQty: 80, bulkDiscountPct: 7 },
    ],
  },
  {
    id: "prod-agri-coupler",
    slug: "agriculture-pvc-coupler-6kg",
    name: "Agriculture PVC Coupler (6 kg/cm²)",
    categoryId: "agricultural-pipes-fittings",
    subBrand: "JeelFlow",
    shortDescription:
      "Heavy-duty 6 kg/cm² injection-moulded agricultural PVC coupler for leak-free field joints.",
    description:
      "Deep-socket rigid PVC coupler built to withstand pump surge pressure in open-field irrigation pipelines. (Demo listing.)",
    image: "/images/jeelflow/prod-148.jpg",
    standardRef: "IS 7834 / 6 kg/cm²",
    material: "Rigid PVC",
    application: "Agriculture",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Pressure Rating", value: "6 kg/cm²" },
      { label: "Packing", value: "Master Bag" },
    ],
    variants: [
      { sku: "JF-AGRI-002-63", sizeLabel: "63 mm", pressureClass: "6 kg/cm²", unitLabel: "per pack (25 pcs Demo)", demoPrice: 480.0, stockQty: 400, bulkMinQty: 50, bulkDiscountPct: 5 },
      { sku: "JF-AGRI-002-75", sizeLabel: "75 mm", pressureClass: "6 kg/cm²", unitLabel: "per pack (20 pcs Demo)", demoPrice: 590.0, stockQty: 360, bulkMinQty: 50, bulkDiscountPct: 5 },
      { sku: "JF-AGRI-002-110", sizeLabel: "110 mm", pressureClass: "6 kg/cm²", unitLabel: "per pack (12 pcs Demo)", demoPrice: 740.0, stockQty: 260, bulkMinQty: 40, bulkDiscountPct: 6 },
    ],
  },
  {
    id: "prod-agri-garden",
    slug: "jeelflow-flexible-garden-pipe",
    name: "JeelFlow Flexible Braided Garden Pipe",
    categoryId: "agricultural-pipes-fittings",
    subBrand: "JeelFlow",
    shortDescription:
      "Kink-resistant multi-layer garden & nursery watering hose in 30 mtr coils.",
    description:
      "Soft virgin PVC hose with UV protection for gardens, nurseries, vehicle washing, and construction curing. (Demo listing.)",
    image: "/images/jeelflow/prod-207.png",
    standardRef: "Flexible Virgin PVC",
    material: "Soft PVC",
    application: "Gardening & Curing",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Coil Length", value: "30 mtr" },
      { label: "Flexibility", value: "All-Weather Kink Resistant" },
    ],
    variants: [
      { sku: "JF-AGRI-003-050", sizeLabel: '1/2" (12 mm)', pressureClass: "Medium", unitLabel: "per 30 mtr coil (Demo)", demoPrice: 780.0, stockQty: 250, bulkMinQty: 30, bulkDiscountPct: 6 },
      { sku: "JF-AGRI-003-075", sizeLabel: '3/4" (20 mm)', pressureClass: "Heavy", unitLabel: "per 30 mtr coil (Demo)", demoPrice: 1240.0, stockQty: 210, bulkMinQty: 30, bulkDiscountPct: 6 },
      { sku: "JF-AGRI-003-100", sizeLabel: '1" (25 mm)', pressureClass: "Super Heavy", unitLabel: "per 30 mtr coil (Demo)", demoPrice: 1790.0, stockQty: 160, bulkMinQty: 25, bulkDiscountPct: 7 },
    ],
  },

  // 6. Brass & PTMT Fittings (4 products)
  {
    id: "prod-brass-ball-valve",
    slug: "brass-ball-valve-with-brass-ball",
    name: "Forged Brass Ball Valve (Brass Ball)",
    categoryId: "brass-ptmt-fittings",
    subBrand: "JeelFlow",
    shortDescription:
      "Heavy forged brass full-bore ball valve with solid brass ball and PTFE seating.",
    description:
      "Precision BSP-threaded heavy forged brass isolation valve designed for residential headers, hot water manifolds, and pump delivery lines. (Demo listing.)",
    image: "/images/jeelflow/prod-187.png",
    standardRef: "BSP Forged Brass PN 25",
    material: "Forged Brass",
    application: "Flow Control",
    hsnCode: "8481",
    gstRate: 0.18,
    featured: true,
    specs: [
      { label: "Body & Ball", value: "Solid Forged Brass" },
      { label: "Pressure Rating", value: "PN 25" },
      { label: "Thread", value: "BSP Female Parallel" },
    ],
    variants: [
      { sku: "JF-BRASS-001-050", sizeLabel: '1/2" BSP', pressureClass: "PN 25", unitLabel: "per piece (Demo)", demoPrice: 285.0, stockQty: 380, bulkMinQty: 100, bulkDiscountPct: 8 },
      { sku: "JF-BRASS-001-075", sizeLabel: '3/4" BSP', pressureClass: "PN 25", unitLabel: "per piece (Demo)", demoPrice: 430.0, stockQty: 310, bulkMinQty: 100, bulkDiscountPct: 8 },
      { sku: "JF-BRASS-001-100", sizeLabel: '1" BSP', pressureClass: "PN 25", unitLabel: "per piece (Demo)", demoPrice: 660.0, stockQty: 240, bulkMinQty: 60, bulkDiscountPct: 9 },
      { sku: "JF-BRASS-001-150", sizeLabel: '1.1/2" BSP', pressureClass: "PN 25", unitLabel: "per piece (Demo)", demoPrice: 1290.0, stockQty: 120, bulkMinQty: 40, bulkDiscountPct: 10 },
    ],
  },
  {
    id: "prod-brass-mta",
    slug: "brass-male-threaded-adaptor-mta",
    name: "Waterzone Brass Male Threaded Adaptor (MTA)",
    categoryId: "brass-ptmt-fittings",
    subBrand: "Waterzone",
    shortDescription:
      "Knurled solid brass insert moulded into uPVC/cPVC body for metal-to-polymer transitions.",
    description:
      "Leak-proof thermal-lock transition fitting bridging uPVC/cPVC pipelines directly to brass taps, pressure gauges, and pump outlets. (Demo listing.)",
    image: "/images/jeelflow/brass-mta.png",
    standardRef: "ASTM Transition Fitting",
    material: "uPVC / Brass Insert",
    application: "Metal-Polymer Transition",
    hsnCode: "3917",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Insert", value: "Knurled Solid Brass BSP" },
      { label: "Seal", value: "Zero-Torque Slippage Lock" },
    ],
    variants: [
      { sku: "JF-BRASS-002-050", sizeLabel: '1/2" × 1/2"', pressureClass: "SCH 80 / Brass", unitLabel: "per pack (10 pcs Demo)", demoPrice: 680.0, stockQty: 350, bulkMinQty: 50, bulkDiscountPct: 6 },
      { sku: "JF-BRASS-002-075", sizeLabel: '3/4" × 3/4"', pressureClass: "SCH 80 / Brass", unitLabel: "per pack (10 pcs Demo)", demoPrice: 940.0, stockQty: 290, bulkMinQty: 50, bulkDiscountPct: 6 },
      { sku: "JF-BRASS-002-100", sizeLabel: '1" × 1"', pressureClass: "SCH 80 / Brass", unitLabel: "per pack (10 pcs Demo)", demoPrice: 1380.0, stockQty: 210, bulkMinQty: 40, bulkDiscountPct: 7 },
    ],
  },
  {
    id: "prod-brass-extension-nipple",
    slug: "brass-extension-nipple-cp",
    name: "Brass Extension Nipple (Heavy C.P.)",
    categoryId: "brass-ptmt-fittings",
    subBrand: "JeelFlow",
    shortDescription:
      "Precision-machined chrome-plated brass wall extension nipple for sanitary fixtures.",
    description:
      "Heavy-gauge BSP threaded brass extension bridging recessed wall concealed bodies cleanly to bathroom taps and angle valves. (Demo listing.)",
    image: "/images/jeelflow/prod-188.png",
    standardRef: "BSP Precision Thread",
    material: "Chrome-Plated Brass",
    application: "Sanitary & Bathroom",
    hsnCode: "7412",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Thread Size", value: '1/2" BSP' },
      { label: "Finish", value: "Mirror Chrome / Heavy Brass" },
    ],
    variants: [
      { sku: "JF-BRASS-003-10", sizeLabel: '1/2" × 1" Length', pressureClass: "Heavy C.P.", unitLabel: "per box (10 pcs Demo)", demoPrice: 740.0, stockQty: 300, bulkMinQty: 50, bulkDiscountPct: 6 },
      { sku: "JF-BRASS-003-20", sizeLabel: '1/2" × 2" Length', pressureClass: "Heavy C.P.", unitLabel: "per box (10 pcs Demo)", demoPrice: 1090.0, stockQty: 260, bulkMinQty: 50, bulkDiscountPct: 6 },
      { sku: "JF-BRASS-003-30", sizeLabel: '1/2" × 3" Length', pressureClass: "Heavy C.P.", unitLabel: "per box (10 pcs Demo)", demoPrice: 1460.0, stockQty: 180, bulkMinQty: 40, bulkDiscountPct: 7 },
    ],
  },
  {
    id: "prod-ptmt-tap",
    slug: "jeelflow-ptmt-water-tap",
    name: "JeelFlow PTMT Bib Cock & Pillar Tap",
    categoryId: "brass-ptmt-fittings",
    subBrand: "JeelFlow",
    shortDescription:
      "Zero-corrosion engineering polymer (PTMT) water taps with quarter-turn ceramic cartridge.",
    description:
      "Scale-proof, rust-free PTMT taps designed for hard-water rural and urban installations with high impact strength and zero theft scrap value. (Demo listing.)",
    image: "/images/jeelflow/ptmt-tap.svg",
    standardRef: "PTMT Engineering Polymer",
    material: "PTMT",
    application: "Bathroom & Utility",
    hsnCode: "8481",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Body Material", value: "Virgin PTMT Polymer" },
      { label: "Cartridge", value: "Quarter-Turn Ceramic Disc" },
    ],
    variants: [
      { sku: "JF-PTMT-001-SHORT", sizeLabel: "15 mm Short Body Bib Cock", pressureClass: "PTMT Heavy", unitLabel: "per box (10 pcs Demo)", demoPrice: 860.0, stockQty: 340, bulkMinQty: 50, bulkDiscountPct: 6 },
      { sku: "JF-PTMT-001-LONG", sizeLabel: "15 mm Long Body Bib Cock", pressureClass: "PTMT Heavy", unitLabel: "per box (10 pcs Demo)", demoPrice: 980.0, stockQty: 310, bulkMinQty: 50, bulkDiscountPct: 6 },
      { sku: "JF-PTMT-001-PILLAR", sizeLabel: "15 mm Pillar Cock", pressureClass: "PTMT Heavy", unitLabel: "per box (6 pcs Demo)", demoPrice: 1140.0, stockQty: 220, bulkMinQty: 40, bulkDiscountPct: 7 },
    ],
  },

  // 7. Submersible Pumps & FRP Covers (3 products)
  {
    id: "prod-pump-v4",
    slug: "jeelflow-v4-borewell-submersible-pump",
    name: "JeelFlow V4 Borewell Submersible Pumpset",
    categoryId: "pumps-civil",
    subBrand: "JeelFlow",
    shortDescription:
      "100 mm (4-inch) stainless-steel multi-stage borewell submersible pump with high-efficiency motor.",
    description:
      "Built by R. K. Irrigation Systems Ltd. for deep agricultural and domestic borewells. Features SS-304 pump shell, sand-resistant Noryl impellers, and low-voltage operation. (Demo listing.)",
    image: "/images/jeelflow/submersible-pump.svg",
    standardRef: "IS 8034 / V4 Borewell",
    material: "SS-304 & Noryl",
    application: "Borewell & Pumping",
    hsnCode: "8413",
    gstRate: 0.18,
    featured: true,
    specs: [
      { label: "Bore Size", value: "100 mm (4 inch) Min." },
      { label: "Winding", value: "Pure EC Copper Water-Filled" },
      { label: "Protection", value: "SS Strainer + NRV Built-in" },
    ],
    variants: [
      { sku: "JF-PUMP-V4-10", sizeLabel: "1.0 HP (10 Stage)", pressureClass: "220V 1-Phase", unitLabel: "per pumpset (Demo)", demoPrice: 11450.0, stockQty: 65, bulkMinQty: 10, bulkDiscountPct: 8 },
      { sku: "JF-PUMP-V4-15", sizeLabel: "1.5 HP (15 Stage)", pressureClass: "220V 1-Phase", unitLabel: "per pumpset (Demo)", demoPrice: 14200.0, stockQty: 52, bulkMinQty: 10, bulkDiscountPct: 8 },
      { sku: "JF-PUMP-V4-20", sizeLabel: "2.0 HP (20 Stage)", pressureClass: "415V 3-Phase", unitLabel: "per pumpset (Demo)", demoPrice: 17800.0, stockQty: 38, bulkMinQty: 8, bulkDiscountPct: 9 },
    ],
  },
  {
    id: "prod-pump-openwell",
    slug: "jeelflow-openwell-submersible-pump",
    name: "JeelFlow Openwell Submersible Pump",
    categoryId: "pumps-civil",
    subBrand: "JeelFlow",
    shortDescription:
      "High-discharge horizontal openwell submersible pump for farm tanks, sumps, and flood irrigation.",
    description:
      "Submerged silent-running pump requiring zero priming or foot-valve maintenance. Ideal for agricultural open wells and residential underground sumps. (Demo listing.)",
    image: "/images/jeelflow/openwell-pump.svg",
    standardRef: "IS 14220 Openwell",
    material: "Cast Iron & SS Shaft",
    application: "Agriculture & Domestic Sump",
    hsnCode: "8413",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Installation", value: "Horizontal Submerged" },
      { label: "Priming", value: "Self-Priming (No Foot Valve)" },
    ],
    variants: [
      { sku: "JF-PUMP-OW-05", sizeLabel: "0.5 HP (Domestic)", pressureClass: "220V 1-Phase", unitLabel: "per unit (Demo)", demoPrice: 5900.0, stockQty: 85, bulkMinQty: 15, bulkDiscountPct: 6 },
      { sku: "JF-PUMP-OW-10", sizeLabel: "1.0 HP (Sump/Garden)", pressureClass: "220V 1-Phase", unitLabel: "per unit (Demo)", demoPrice: 7650.0, stockQty: 72, bulkMinQty: 12, bulkDiscountPct: 7 },
      { sku: "JF-PUMP-OW-20", sizeLabel: "2.0 HP (Agri High-Flow)", pressureClass: "415V 3-Phase", unitLabel: "per unit (Demo)", demoPrice: 11200.0, stockQty: 45, bulkMinQty: 10, bulkDiscountPct: 8 },
    ],
  },
  {
    id: "prod-frp-cover",
    slug: "jeelflow-frp-manhole-cover",
    name: "JeelFlow Heavy-Duty FRP Manhole Cover & Frame",
    categoryId: "pumps-civil",
    subBrand: "JeelFlow",
    shortDescription:
      "Composite fiber-reinforced polymer inspection chamber cover with anti-theft lock & zero scrap value.",
    description:
      "Weatherproof, non-corrosive FRP chamber covers engineered for SWR inspection pits, residential driveways, and municipal drainage networks. (Demo listing.)",
    image: "/images/jeelflow/frp-cover.svg",
    standardRef: "IS 1726 / EN 124 Composite",
    material: "FRP Composite",
    application: "Civil & Drainage Pits",
    hsnCode: "3925",
    gstRate: 0.18,
    featured: false,
    specs: [
      { label: "Surface", value: "Anti-Skid Checkered Top" },
      { label: "Security", value: "Keyhole Lift + Zero Scrap Theft" },
    ],
    variants: [
      { sku: "JF-FRP-001-25T", sizeLabel: '18" × 18" (2.5 Ton)', pressureClass: "Light Duty", unitLabel: "per cover + frame (Demo)", demoPrice: 1650.0, stockQty: 190, bulkMinQty: 25, bulkDiscountPct: 6 },
      { sku: "JF-FRP-001-5T", sizeLabel: '24" × 24" (5.0 Ton)', pressureClass: "Medium Duty", unitLabel: "per cover + frame (Demo)", demoPrice: 2850.0, stockQty: 150, bulkMinQty: 25, bulkDiscountPct: 7 },
      { sku: "JF-FRP-001-125T", sizeLabel: '24" × 24" (12.5 Ton)', pressureClass: "Heavy Duty", unitLabel: "per cover + frame (Demo)", demoPrice: 4600.0, stockQty: 90, bulkMinQty: 20, bulkDiscountPct: 8 },
    ],
  },
];

export const SEED_SCHEMES = [
  {
    id: "scheme-qtr-rebate",
    code: "JF-SCH-QTR5L",
    title: "Quarterly Volume Rebate (4% Credit Note)",
    description:
      "Unlock a 4% end-of-quarter credit note when cumulative purchases cross ₹5,00,000 in the current quarter.",
    benefitLabel: "4% Quarterly Credit Note",
    ruleType: "QUARTERLY_SPEND",
    thresholdAmount: 500000,
    targetRoles: "DEALER,DISTRIBUTOR,RETAIL",
    isActive: true,
  },
  {
    id: "scheme-free-freight",
    code: "JF-SCH-FREIGHT25K",
    title: "Priority Freight Waiver (Orders ₹25,000+)",
    description:
      "Complimentary dispatch freight on qualifying single invoices above ₹25,000 (auto-applied on ₹1,50,000+ cumulative Gold accounts).",
    benefitLabel: "Zero Freight on ₹25k+ Orders",
    ruleType: "LIFETIME_SPEND",
    thresholdAmount: 150000,
    targetRoles: "RETAIL,DEALER,DISTRIBUTOR",
    isActive: true,
  },
  {
    id: "scheme-monsoon-cashback",
    code: "JF-SCH-MONSOON2",
    title: "Agri-Season Cashback Booster (2%)",
    description:
      "Additional 2% invoice cashback across Column Pipes, HDPE coils, and Submersible Pumps once lifetime spend reaches ₹1,00,000.",
    benefitLabel: "2% Season Cashback",
    ruleType: "LIFETIME_SPEND",
    thresholdAmount: 100000,
    targetRoles: "RETAIL,DEALER,DISTRIBUTOR",
    isActive: true,
  },
];

export const HERO_DEMO_CUSTOMERS: SeedCustomer[] = [
  {
    customerCode: "JF-C-00101",
    name: "Rameshbhai Patel",
    email: "ramesh.patel@demo.jeelflow.in",
    phone: "9825011223",
    role: "RETAIL",
    tier: "SILVER",
    tierDiscountPct: 0,
    companyName: "Patel Krishi Farm",
    city: "Gondal, Rajkot",
    state: "Gujarat",
    address: "Plot 14, Jamwadi Road, Near Marketing Yard",
    pinCode: "360311",
    storyNote: "Retail Farmer — ₹84.5k spent (₹65.5k away from Gold tier)",
    isHeroDemo: true,
  },
  {
    customerCode: "JF-D-00031",
    name: "Kishorbhai Sanghani",
    email: "ganesh.agro@demo.jeelflow.in",
    phone: "9879033445",
    role: "DEALER",
    tier: "GOLD",
    tierDiscountPct: 10,
    companyName: "Shree Ganesh Agro & Hardware",
    gstin: "24AABCS1429B1Z5",
    city: "Rajkot",
    state: "Gujarat",
    address: "Shop 8, Gondal Road Hardware Market",
    pinCode: "360004",
    storyNote: "Gold Dealer (10% off) — ₹40,000 away from Platinum tier!",
    isHeroDemo: true,
  },
  {
    customerCode: "JF-D-00008",
    name: "Vikramaditya Jadeja",
    email: "saurashtra.dist@demo.jeelflow.in",
    phone: "9824288990",
    role: "DISTRIBUTOR",
    tier: "PLATINUM",
    tierDiscountPct: 16,
    companyName: "Saurashtra Pipe Distributors Pvt. Ltd.",
    gstin: "24AADCS8821K1Z9",
    city: "Jamnagar",
    state: "Gujarat",
    address: "GIDC Phase II, Plot 112, Dared",
    pinCode: "361004",
    storyNote: "Platinum Distributor (16% off) — All 3 schemes unlocked",
    isHeroDemo: true,
  },
  {
    customerCode: "JF-A-00001",
    name: "Rajesh Kotadiya (Admin)",
    email: "admin@demo.jeelflow.in",
    phone: "9428446186",
    role: "ADMIN",
    tier: "PLATINUM",
    tierDiscountPct: 0,
    companyName: "R. K. Irrigation Systems Limited",
    gstin: "24AABCR9901F1Z2",
    city: "Rajkot",
    state: "Gujarat",
    address: "Survey No. 463/464, Village Amreli, Paddhari",
    pinCode: "360110",
    storyNote: "JeelFlow Management — Admin Analytics, Schemes & RFQs",
    isHeroDemo: true,
  },
];

export const EXTRA_DEMO_CUSTOMERS: Array<{
  customer: SeedCustomer;
  targetLifetimeSpend: number;
  orderCount: number;
}> = [
  {
    customer: {
      customerCode: "JF-D-00012",
      name: "Maheshbhai Solanki",
      email: "solanki.pipes@demo.jeelflow.in",
      phone: "9825144556",
      role: "DISTRIBUTOR",
      tier: "PLATINUM",
      tierDiscountPct: 16,
      companyName: "Solanki Watertech Distributors",
      gstin: "24ABDFS4412P1Z1",
      city: "Ahmedabad",
      state: "Gujarat",
      address: "Naroda GIDC Phase IV, Shed 22",
      pinCode: "382330",
    },
    targetLifetimeSpend: 940000,
    orderCount: 10,
  },
  {
    customer: {
      customerCode: "JF-D-00015",
      name: "Nitinbhai Desai",
      email: "desai.sanitary@demo.jeelflow.in",
      phone: "9898122334",
      role: "DEALER",
      tier: "PLATINUM",
      tierDiscountPct: 15,
      companyName: "Desai Sanitary & Plumbing Mart",
      gstin: "24AAECD7731G1Z8",
      city: "Surat",
      state: "Gujarat",
      address: "Udhna Magdalla Road, Ring Road",
      pinCode: "395002",
    },
    targetLifetimeSpend: 685000,
    orderCount: 8,
  },
  {
    customer: {
      customerCode: "JF-D-00019",
      name: "Prakash Choudhary",
      email: "marwar.irrigation@demo.jeelflow.in",
      phone: "9414166778",
      role: "DISTRIBUTOR",
      tier: "PLATINUM",
      tierDiscountPct: 16,
      companyName: "Marwar Irrigation & Borewells",
      gstin: "08AAECM9102D1Z4",
      city: "Jodhpur",
      state: "Rajasthan",
      address: "Basni Industrial Area Phase II",
      pinCode: "342005",
    },
    targetLifetimeSpend: 810000,
    orderCount: 9,
  },
  {
    customer: {
      customerCode: "JF-D-00022",
      name: "Suresh Kulkarni",
      email: "kulkarni.traders@demo.jeelflow.in",
      phone: "9822055441",
      role: "DEALER",
      tier: "GOLD",
      tierDiscountPct: 10,
      companyName: "Kulkarni Agro & Hardware",
      gstin: "27AAACK5521H1Z6",
      city: "Nashik",
      state: "Maharashtra",
      address: "Satpur MIDC Road, Shop 19",
      pinCode: "422007",
    },
    targetLifetimeSpend: 390000,
    orderCount: 7,
  },
  {
    customer: {
      customerCode: "JF-D-00025",
      name: "Bhaveshbhai Vaghasiya",
      email: "krishidhara@demo.jeelflow.in",
      phone: "9925077881",
      role: "DEALER",
      tier: "GOLD",
      tierDiscountPct: 10,
      companyName: "Krishidhara Agro Centre",
      gstin: "24AABCK1189J1Z3",
      city: "Junagadh",
      state: "Gujarat",
      address: "Kalwa Chowk Market Yard",
      pinCode: "362001",
    },
    targetLifetimeSpend: 325000,
    orderCount: 6,
  },
  {
    customer: {
      customerCode: "JF-D-00028",
      name: "Arvindbhai Bhalala",
      email: "amreli.hardware@demo.jeelflow.in",
      phone: "9879511992",
      role: "DEALER",
      tier: "GOLD",
      tierDiscountPct: 10,
      companyName: "Bhalala Pipe & Pump House",
      gstin: "24AABCB7190K1Z7",
      city: "Amreli",
      state: "Gujarat",
      address: "Station Road, Opp. Bus Stand",
      pinCode: "365601",
    },
    targetLifetimeSpend: 278000,
    orderCount: 6,
  },
  {
    customer: {
      customerCode: "JF-D-00033",
      name: "Harshadbhai Gohil",
      email: "gohil.pipes@demo.jeelflow.in",
      phone: "9825699001",
      role: "DEALER",
      tier: "GOLD",
      tierDiscountPct: 10,
      companyName: "Gohil Building Materials",
      gstin: "24AAACG4092M1Z2",
      city: "Bhavnagar",
      state: "Gujarat",
      address: "Kumbharwada Industrial Zone",
      pinCode: "364006",
    },
    targetLifetimeSpend: 215000,
    orderCount: 5,
  },
  {
    customer: {
      customerCode: "JF-D-00036",
      name: "Dinesh Sharma",
      email: "mewar.plumbing@demo.jeelflow.in",
      phone: "9414022883",
      role: "DEALER",
      tier: "SILVER",
      tierDiscountPct: 5,
      companyName: "Mewar Sanitary & Pipes",
      gstin: "08AAACM3319Q1Z9",
      city: "Udaipur",
      state: "Rajasthan",
      address: "Madri Industrial Area",
      pinCode: "313003",
    },
    targetLifetimeSpend: 128000,
    orderCount: 4,
  },
  {
    customer: {
      customerCode: "JF-D-00039",
      name: "Chetanbhai Mehta",
      email: "mehta.borewell@demo.jeelflow.in",
      phone: "9898766110",
      role: "DEALER",
      tier: "SILVER",
      tierDiscountPct: 5,
      companyName: "Mehta Borewell & Pumps",
      gstin: "24AABCM8810R1Z5",
      city: "Morbi",
      state: "Gujarat",
      address: "Sanala Road Ceramic Zone",
      pinCode: "363641",
    },
    targetLifetimeSpend: 112000,
    orderCount: 4,
  },
  {
    customer: {
      customerCode: "JF-D-00041",
      name: "Vikas Patidar",
      email: "malwa.pipes@demo.jeelflow.in",
      phone: "9826011449",
      role: "DEALER",
      tier: "SILVER",
      tierDiscountPct: 5,
      companyName: "Malwa Krishi Pipe Traders",
      gstin: "23AAACP6612T1Z1",
      city: "Indore",
      state: "Madhya Pradesh",
      address: "Loha Mandi Main Road",
      pinCode: "452001",
    },
    targetLifetimeSpend: 94000,
    orderCount: 3,
  },
  {
    customer: {
      customerCode: "JF-D-00044",
      name: "Rajendra Joshi",
      email: "joshi.hardware@demo.jeelflow.in",
      phone: "9823044771",
      role: "DEALER",
      tier: "GOLD",
      tierDiscountPct: 10,
      companyName: "Joshi Hardware & Fittings",
      gstin: "27AAACJ3211W1Z8",
      city: "Pune",
      state: "Maharashtra",
      address: "Bhosari MIDC Sector 7",
      pinCode: "411026",
    },
    targetLifetimeSpend: 412000,
    orderCount: 7,
  },
  {
    customer: {
      customerCode: "JF-C-00105",
      name: "Ashokbhai Chavda",
      email: "ashok.chavda@demo.jeelflow.in",
      phone: "9825300912",
      role: "RETAIL",
      tier: "GOLD",
      tierDiscountPct: 3,
      companyName: "Chavda Civil Contractors",
      city: "Vadodara",
      state: "Gujarat",
      address: "Makarpura Road, Near Maneja",
      pinCode: "390013",
    },
    targetLifetimeSpend: 192000,
    orderCount: 5,
  },
  {
    customer: {
      customerCode: "JF-C-00108",
      name: "Jigneshbhai Kotecha",
      email: "kotecha.infra@demo.jeelflow.in",
      phone: "9979234561",
      role: "RETAIL",
      tier: "GOLD",
      tierDiscountPct: 3,
      companyName: "Kotecha Builders",
      city: "Rajkot",
      state: "Gujarat",
      address: "150 Feet Ring Road, Nana Mava",
      pinCode: "360005",
    },
    targetLifetimeSpend: 168000,
    orderCount: 5,
  },
  {
    customer: {
      customerCode: "JF-C-00112",
      name: "Mansukhbhai Sorathiya",
      email: "mansukh.farm@demo.jeelflow.in",
      phone: "9825877123",
      role: "RETAIL",
      tier: "SILVER",
      tierDiscountPct: 0,
      city: "Jamkandorna",
      state: "Gujarat",
      address: "Survey 42, Dhoraji Road",
      pinCode: "360405",
    },
    targetLifetimeSpend: 68500,
    orderCount: 3,
  },
  {
    customer: {
      customerCode: "JF-C-00116",
      name: "Kiranbhai Chauhan",
      email: "kiran.chauhan@demo.jeelflow.in",
      phone: "9724199881",
      role: "RETAIL",
      tier: "SILVER",
      tierDiscountPct: 0,
      city: "Anand",
      state: "Gujarat",
      address: "Vidyanagar Road, Bakrol",
      pinCode: "388315",
    },
    targetLifetimeSpend: 54000,
    orderCount: 3,
  },
  {
    customer: {
      customerCode: "JF-C-00119",
      name: "Deepak Kulkarni",
      email: "deepak.plumbing@demo.jeelflow.in",
      phone: "9822911224",
      role: "RETAIL",
      tier: "SILVER",
      tierDiscountPct: 0,
      city: "Kolhapur",
      state: "Maharashtra",
      address: "Rajarampuri 6th Lane",
      pinCode: "416008",
    },
    targetLifetimeSpend: 42500,
    orderCount: 3,
  },
  {
    customer: {
      customerCode: "JF-C-00124",
      name: "Hiteshbhai Parmar",
      email: "hitesh.parmar@demo.jeelflow.in",
      phone: "9825944112",
      role: "RETAIL",
      tier: "SILVER",
      tierDiscountPct: 0,
      city: "Porbandar",
      state: "Gujarat",
      address: "Chhaya Plot, Street 4",
      pinCode: "360575",
    },
    targetLifetimeSpend: 31200,
    orderCount: 2,
  },
  {
    customer: {
      customerCode: "JF-C-00128",
      name: "Nileshbhai Savaliya",
      email: "nilesh.savaliya@demo.jeelflow.in",
      phone: "9909155223",
      role: "RETAIL",
      tier: "SILVER",
      tierDiscountPct: 0,
      city: "Jetpur",
      state: "Gujarat",
      address: "Navagadh Highway Road",
      pinCode: "360370",
    },
    targetLifetimeSpend: 48900,
    orderCount: 3,
  },
  {
    customer: {
      customerCode: "JF-C-00131",
      name: "Sandeep Rathore",
      email: "sandeep.rathore@demo.jeelflow.in",
      phone: "9413288991",
      role: "RETAIL",
      tier: "SILVER",
      tierDiscountPct: 0,
      city: "Kota",
      state: "Rajasthan",
      address: "Talwandi Sector B",
      pinCode: "324005",
    },
    targetLifetimeSpend: 38400,
    orderCount: 2,
  },
  {
    customer: {
      customerCode: "JF-C-00135",
      name: "Pareshbhai Baldaniya",
      email: "paresh.farm@demo.jeelflow.in",
      phone: "9824511002",
      role: "RETAIL",
      tier: "SILVER",
      tierDiscountPct: 0,
      city: "Mahuva",
      state: "Gujarat",
      address: "Talgajarda Road Farm",
      pinCode: "364290",
    },
    targetLifetimeSpend: 76000,
    orderCount: 4,
  },
  {
    customer: {
      customerCode: "JF-C-00139",
      name: "Rohan Deshmukh",
      email: "rohan.deshmukh@demo.jeelflow.in",
      phone: "9850033442",
      role: "RETAIL",
      tier: "SILVER",
      tierDiscountPct: 0,
      city: "Nagpur",
      state: "Maharashtra",
      address: "Dharampeth West High Court Rd",
      pinCode: "440010",
    },
    targetLifetimeSpend: 29500,
    orderCount: 2,
  },
  {
    customer: {
      customerCode: "JF-C-00142",
      name: "Gauravbhai Tank",
      email: "gaurav.tank@demo.jeelflow.in",
      phone: "9879188773",
      role: "RETAIL",
      tier: "SILVER",
      tierDiscountPct: 0,
      city: "Wankaner",
      state: "Gujarat",
      address: "Dhamalpar Main Road",
      pinCode: "363621",
    },
    targetLifetimeSpend: 19800,
    orderCount: 2,
  },
];

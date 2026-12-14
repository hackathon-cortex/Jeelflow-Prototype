import { CategoryId, Product, ProductCategory } from "@/types";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "upvc-pipes-fittings",
    name: "uPVC Pipes & Fittings",
    shortName: "uPVC Systems",
    description:
      "Lead-free cold water plumbing pipes (SCH 40 & SCH 80) and precision ASTM fittings for residential and commercial distribution.",
    image: "/images/jeelflow/prod-4.png",
    standards: "ASTM D-1785 / SCH 40 & SCH 80",
  },
  {
    id: "cpvc-pipes-fittings",
    name: "cPVC Pipes & Fittings",
    shortName: "cPVC Systems",
    description:
      "High-temperature and pressure-resistant SDR 11 & SDR 13.5 hot and cold water piping systems with matching fittings and solvent.",
    image: "/images/jeelflow/prod-73.png",
    standards: "ASTM D-2846 / SDR 11 & SDR 13.5",
  },
  {
    id: "swr-systems",
    name: "SWR Systems",
    shortName: "SWR Drainage",
    description:
      "Soil, Waste & Rainwater Ring-Fit and Solvfit drainage pipes and access fittings engineered for leak-proof building sanitation.",
    image: "/images/jeelflow/prod-107.png",
    standards: "IS 13592 / IS 14735 SWR",
  },
  {
    id: "hdpe-pipes",
    name: "HDPE Pipes",
    shortName: "HDPE Piping",
    description:
      "Heavy-duty PE-80 high-density polyethylene pipes and reinforced suction hoses built for municipal, borewell, and industrial fluid transport.",
    image: "/images/jeelflow/prod-204.png",
    standards: "PE 80 / PN 6 to PN 20",
  },
  {
    id: "agricultural-pipes-fittings",
    name: "Agricultural Pipes & Fittings",
    shortName: "Agriculture",
    description:
      "High-flow rigid PVC agricultural pipes, 6 kg/cm² pressure couplers, and flexible garden pipes built for Indian farming conditions.",
    image: "/images/jeelflow/prod-156.png",
    standards: "IS 4985 / PN 4 & PN 6",
  },
  {
    id: "brass-fittings",
    name: "Brass Fittings",
    shortName: "Brass & Valves",
    description:
      "Corrosion-resistant forged brass ball valves, male threaded adaptors (MTA), and extension nipples for secure metal-to-polymer joints.",
    image: "/images/jeelflow/prod-187.png",
    standards: "Heavy Forged Brass / BSP Threading",
  },
];

export const PRODUCTS: Product[] = [
  // 1. uPVC Pipes & Fittings
  {
    id: "prod-upvc-sch80",
    slug: "jeelflow-upvc-pipe-sch-80",
    sku: "JF-UPVC-001",
    name: "JeelFlow uPVC Pipe SCH 80",
    categoryId: "upvc-pipes-fittings",
    categoryName: "uPVC Pipes & Fittings",
    shortDescription:
      "Heavy-duty Schedule 80 uPVC pressure pipe for high-pressure cold water plumbing and industrial risers.",
    description:
      "Manufactured from virgin unplasticized PVC compound, JeelFlow Schedule 80 uPVC pipes offer thicker walls, high impact resistance, and zero scaling for residential high-rises and commercial plumbing lines. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-4.png",
    demoPrice: 306.9,
    unitLabel: 'per 6 mtr length (1/2" Demo Rate)',
    demoAvailability: "In Stock (Demo)",
    featured: true,
    standardRef: "ASTM D-1785 SCH 80",
    sizeOptions: ['1/2"', '3/4"', '1"', '1.1/4"', '1.1/2"', '2"', '2.1/2"', '3"', '4"'],
    specs: [
      { label: "Pressure Schedule", value: "SCH 80 (Heavy Duty)" },
      { label: "Verified Size Range", value: '1/2" to 4" (Std. 3 mtr / 6 mtr)' },
      { label: "Standard Pkg (1/2\")", value: "50 pcs (3 mtr) / 25 pcs (6 mtr)" },
      { label: "Application", value: "Cold water supply, industrial lines" },
      { label: "Catalogue Demo Ref", value: "Sample prototype price only" },
    ],
  },
  {
    id: "prod-upvc-sch40",
    slug: "jeelflow-upvc-pipe-sch-40",
    sku: "JF-UPVC-002",
    name: "JeelFlow uPVC Pipe SCH 40",
    categoryId: "upvc-pipes-fittings",
    categoryName: "uPVC Pipes & Fittings",
    shortDescription:
      "Standard Schedule 40 rigid uPVC plumbing pipe engineered for smooth internal bore and corrosion-free flow.",
    description:
      "JeelFlow Schedule 40 uPVC pipes are designed for domestic water supply networks, concealed piping, and potable water distribution with effortless solvent-weld jointing. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-5.png",
    demoPrice: 248.4,
    unitLabel: 'per 6 mtr length (1/2" Demo Rate)',
    demoAvailability: "In Stock (Demo)",
    featured: true,
    standardRef: "ASTM D-1785 SCH 40",
    sizeOptions: ['1/2"', '3/4"', '1"', '1.1/4"', '1.1/2"', '2"', '3"', '4"'],
    specs: [
      { label: "Pressure Schedule", value: "SCH 40 (Standard)" },
      { label: "Verified Size Range", value: '1/2" to 4" (3 mtr & 6 mtr)' },
      { label: "Standard Pkg (1\")", value: "30 pcs (3 mtr) / 15 pcs (6 mtr)" },
      { label: "Joint Type", value: "Solvent Weld" },
      { label: "Catalogue Demo Ref", value: "Sample prototype price only" },
    ],
  },
  {
    id: "prod-upvc-bend90",
    slug: "upvc-bend-90-sch-80",
    sku: "JF-UPVC-003",
    name: "uPVC Bend 90° (SCH 80)",
    categoryId: "upvc-pipes-fittings",
    categoryName: "uPVC Pipes & Fittings",
    shortDescription:
      "Precision moulded 90-degree uPVC bend for smooth directional flow changes without pressure drop.",
    description:
      "Injection-moulded uPVC 90-degree bend featuring long-radius curvature to minimize friction loss and turbulence in potable water lines. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-23.jpg",
    demoPrice: 35.6,
    unitLabel: 'per piece (1" Demo Rate)',
    demoAvailability: "In Stock (Demo)",
    standardRef: "ASTM D-2467",
    sizeOptions: ['1/2"', '3/4"', '1"', '1.1/4"', '1.1/2"', '2"'],
    specs: [
      { label: "Angle", value: "90° Smooth Sweep" },
      { label: "Available Sizes", value: '1/2" to 2"' },
      { label: 'Box Packing (1")', value: "8 x 15 (120 Nos.)" },
      { label: "Material", value: "Virgin uPVC" },
    ],
  },
  {
    id: "prod-upvc-ball-valve",
    slug: "upvc-compact-ball-valve",
    sku: "JF-UPVC-004",
    name: "uPVC Compact Ball Valve",
    categoryId: "upvc-pipes-fittings",
    categoryName: "uPVC Pipes & Fittings",
    shortDescription:
      "Quarter-turn uPVC shut-off ball valve with ergonomic lever handle and tight elastomeric seat seal.",
    description:
      "Durable corrosion-proof uPVC ball valve built for quick isolation of residential, agricultural, and industrial cold-water pipelines. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/upvc-ball-valve.jpg",
    demoPrice: 145.0,
    unitLabel: "per piece (Demo Rate)",
    demoAvailability: "In Stock (Demo)",
    featured: true,
    standardRef: "ASTM D-2467",
    sizeOptions: ['1/2"', '3/4"', '1"', '1.1/4"', '1.1/2"', '2"'],
    specs: [
      { label: "Operation", value: "90° Quarter-Turn Lever" },
      { label: "End Connection", value: "Plain Solvent Socket" },
      { label: "Available Sizes", value: '1/2" to 2"' },
      { label: "Chemical Resistance", value: "Non-corrosive, UV stabilized" },
    ],
  },
  {
    id: "prod-upvc-union",
    slug: "upvc-union-coupler-set",
    sku: "JF-UPVC-005",
    name: "uPVC Heavy Union",
    categoryId: "upvc-pipes-fittings",
    categoryName: "uPVC Pipes & Fittings",
    shortDescription:
      "Three-piece detachable uPVC union joint allowing rapid maintenance of pumps, tanks, and filtration assemblies.",
    description:
      "JeelFlow uPVC Union provides a leak-proof threaded collar connection that can be disconnected cleanly without cutting pipe sections. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/upvc-union.jpg",
    demoPrice: 92.0,
    unitLabel: "per piece (Demo Rate)",
    demoAvailability: "In Stock (Demo)",
    standardRef: "ASTM D-2467",
    sizeOptions: ['1/2"', '3/4"', '1"', '1.1/4"', '1.1/2"', '2"'],
    specs: [
      { label: "Design", value: "3-Piece Detachable O-Ring Seal" },
      { label: "Available Sizes", value: '1/2" to 2"' },
      { label: "Use Case", value: "Pump & overhead tank connections" },
    ],
  },
  {
    id: "prod-upvc-solvent",
    slug: "jeelflow-upvc-solvent-cement",
    sku: "JF-UPVC-006",
    name: "JeelFlow uPVC Solvent Cement (250 mL)",
    categoryId: "upvc-pipes-fittings",
    categoryName: "uPVC Pipes & Fittings",
    shortDescription:
      "Fast-setting industrial grade solvent adhesive formulated for permanent chemical fusion of uPVC pipes and fittings.",
    description:
      "Engineered for high shear strength and rapid curing, JeelFlow uPVC Solvent Cement creates monolithic leak-free joints across SCH 40 and SCH 80 systems. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-207.png",
    demoPrice: 131.5,
    unitLabel: "per 250 mL Tin (Demo Rate)",
    demoAvailability: "In Stock (Demo)",
    sizeOptions: ["50 mL Tin", "125 mL Tin", "250 mL Tin", "500 mL Tin"],
    specs: [
      { label: "Pack Sizes", value: "10 mL, 25 mL, 50 mL, 125 mL, 250 mL, 500 mL" },
      { label: "Box Packing (250 mL)", value: "12 x 12 (144 Nos.)" },
      { label: "Compatibility", value: "uPVC & Rigid PVC Pipes" },
    ],
  },

  // 2. cPVC Pipes & Fittings
  {
    id: "prod-cpvc-sdr11",
    slug: "jeelflow-cpvc-pipe-sdr-11",
    sku: "JF-CPVC-001",
    name: "JeelFlow cPVC Pipe SDR 11",
    categoryId: "cpvc-pipes-fittings",
    categoryName: "cPVC Pipes & Fittings",
    shortDescription:
      "High-pressure hot & cold water cPVC pipe rated up to 82°C continuous service temperature.",
    description:
      "Manufactured from chlorinated PVC compound, JeelFlow SDR 11 cPVC pipes deliver low thermal conductivity, bacterial resistance, and long service life for hot and cold domestic plumbing. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-73.png",
    demoPrice: 285.0,
    unitLabel: "per 3 mtr length (Demo Rate)",
    demoAvailability: "In Stock (Demo)",
    featured: true,
    standardRef: "ASTM D-2846 SDR 11",
    sizeOptions: ['1/2"', '3/4"', '1"', '1.1/4"', '1.1/2"', '2"'],
    specs: [
      { label: "Dimension Ratio", value: "SDR 11 (High Pressure)" },
      { label: "Verified Size Range", value: '1/2" to 2"' },
      { label: "Max Operating Temp", value: "Up to 82°C (Hot & Cold)" },
      { label: "Fire Rating", value: "Self-extinguishing" },
    ],
  },
  {
    id: "prod-cpvc-sdr135",
    slug: "jeelflow-cpvc-pipe-sdr-13-5",
    sku: "JF-CPVC-002",
    name: "JeelFlow cPVC Pipe SDR 13.5",
    categoryId: "cpvc-pipes-fittings",
    categoryName: "cPVC Pipes & Fittings",
    shortDescription:
      "Cost-efficient SDR 13.5 cPVC piping system for standard residential hot and cold plumbing lines.",
    description:
      "Balanced wall thickness for standard pressure hot-and-cold water circuits in apartments, villas, and commercial washrooms. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-72.png",
    demoPrice: 235.0,
    unitLabel: "per 3 mtr length (Demo Rate)",
    demoAvailability: "In Stock (Demo)",
    standardRef: "ASTM D-2846 SDR 13.5",
    sizeOptions: ['1/2"', '3/4"', '1"', '1.1/4"', '1.1/2"', '2"'],
    specs: [
      { label: "Dimension Ratio", value: "SDR 13.5" },
      { label: "Verified Size Range", value: '1/2" to 2"' },
      { label: "Service", value: "Hot & Cold Potable Water" },
    ],
  },
  {
    id: "prod-cpvc-elbow",
    slug: "cpvc-elbow-90-fitting",
    sku: "JF-CPVC-003",
    name: "cPVC Elbow 90°",
    categoryId: "cpvc-pipes-fittings",
    categoryName: "cPVC Pipes & Fittings",
    shortDescription:
      "Precision moulded 90° cPVC elbow fitting for tight, leak-free directional turns in hot water plumbing.",
    description:
      "Engineered to match SDR 11 & SDR 13.5 cPVC pipe tolerances with smooth chamfered socket entry for secure solvent bonding. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-78.png",
    demoPrice: 15.8,
    unitLabel: 'per piece (1" Demo Rate)',
    demoAvailability: "In Stock (Demo)",
    standardRef: "ASTM D-2846",
    sizeOptions: ['1/2"', '3/4"', '1"', '1.1/4"', '1.1/2"', '2"'],
    specs: [
      { label: "Angle", value: "90°" },
      { label: 'Box Packing (1")', value: "30 x 7 (210 Nos.)" },
      { label: "Available Sizes", value: '1/2" to 2"' },
    ],
  },
  {
    id: "prod-cpvc-solvent",
    slug: "jeelflow-cpvc-solvent-cement",
    sku: "JF-CPVC-004",
    name: "JeelFlow cPVC Solvent Cement (250 mL)",
    categoryId: "cpvc-pipes-fittings",
    categoryName: "cPVC Pipes & Fittings",
    shortDescription:
      "Heavy-bodied yellow cPVC solvent cement rated for hot and cold pressurized water lines.",
    description:
      "Formulated specifically for cPVC SDR 11 and SDR 13.5 pipework, ensuring high-temperature joint integrity and rapid pressure readiness. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-209.png",
    demoPrice: 153.6,
    unitLabel: "per 250 mL Tin (Demo Rate)",
    demoAvailability: "In Stock (Demo)",
    sizeOptions: ["50 mL Tin", "125 mL Tin", "250 mL Tin", "500 mL Tin"],
    specs: [
      { label: "Pack Sizes", value: "10 mL, 25 mL, 50 mL, 125 mL, 250 mL, 500 mL" },
      { label: "Box Packing (250 mL)", value: "12 x 12 (144 Nos.)" },
      { label: "Compatibility", value: "cPVC Hot & Cold Systems" },
    ],
  },

  // 3. SWR Systems
  {
    id: "prod-swr-bend",
    slug: "swr-ring-fit-bend-87-5",
    sku: "JF-SWR-001",
    name: "SWR Ring-Fit Bend 87.5°",
    categoryId: "swr-systems",
    categoryName: "SWR Systems",
    shortDescription:
      "Heavy-duty 75mm & 110mm SWR bend with rubber ring groove for expansion-tolerant drainage stacks.",
    description:
      "Designed for Soil, Waste & Rainwater drainage networks, JeelFlow SWR Ring-Fit Bends absorb thermal expansion and ensure zero-leakage vertical-to-horizontal transitions. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-107.png",
    demoPrice: 83.5,
    unitLabel: "per piece (110 mm / 4\" Demo Rate)",
    demoAvailability: "In Stock (Demo)",
    featured: true,
    standardRef: "IS 14735 SWR",
    sizeOptions: ['75 mm (2.5")', '110 mm (4")'],
    specs: [
      { label: "Verified Sizes", value: '75 mm (2½") & 110 mm (4")' },
      { label: "Box Pack (110 mm)", value: "40 Nos." },
      { label: "Joint System", value: "Ring-Fit Elastomeric Seal" },
    ],
  },
  {
    id: "prod-swr-door-bend",
    slug: "swr-door-bend-with-inspection-cap",
    sku: "JF-SWR-002",
    name: "SWR Door Bend (Inspection Access)",
    categoryId: "swr-systems",
    categoryName: "SWR Systems",
    shortDescription:
      "SWR bend equipped with bolted inspection door for easy cleaning and rodding of soil and waste lines.",
    description:
      "Features a precision-sealed access cap allowing plumbers to clear blockages quickly without dismantling pipe stacks. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-108.png",
    demoPrice: 118.8,
    unitLabel: 'per piece (110 mm / 4" Demo Rate)',
    demoAvailability: "In Stock (Demo)",
    standardRef: "IS 14735 SWR",
    sizeOptions: ['75 mm (2.5")', '110 mm (4")'],
    specs: [
      { label: "Verified Sizes", value: '75 mm (2½") & 110 mm (4")' },
      { label: "Box Pack (110 mm)", value: "32 Nos." },
      { label: "Feature", value: "Removable Access Door" },
    ],
  },
  {
    id: "prod-swr-cleaning-pipe",
    slug: "swr-cleaning-pipe-access",
    sku: "JF-SWR-003",
    name: "SWR Cleaning Pipe",
    categoryId: "swr-systems",
    categoryName: "SWR Systems",
    shortDescription:
      "Straight SWR inspection and cleaning pipe with threaded seal cap for vertical drainage shafts.",
    description:
      "Essential maintenance fitting installed along vertical SWR stacks to provide direct inspection and desilting access. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-110.png",
    demoPrice: 151.6,
    unitLabel: 'per piece (110 mm / 4" Demo Rate)',
    demoAvailability: "In Stock (Demo)",
    standardRef: "IS 14735 SWR",
    sizeOptions: ['75 mm (2.5")', '110 mm (4")'],
    specs: [
      { label: "Verified Sizes", value: '75 mm (2½") & 110 mm (4")' },
      { label: "Box Pack (110 mm)", value: "33 Nos." },
      { label: "Application", value: "Vertical drainage stack cleanout" },
    ],
  },
  {
    id: "prod-swr-tee",
    slug: "swr-single-tee-junction",
    sku: "JF-SWR-004",
    name: "SWR Single Tee",
    categoryId: "swr-systems",
    categoryName: "SWR Systems",
    shortDescription:
      "High-strength SWR single branch tee engineered for smooth waste discharge confluence.",
    description:
      "UV-stabilized grey uPVC SWR Tee providing watertight branch connections in multi-storey residential and commercial drainage systems. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-111.png",
    demoPrice: 131.9,
    unitLabel: 'per piece (110 mm / 4" Demo Rate)',
    demoAvailability: "In Stock (Demo)",
    standardRef: "IS 14735 SWR",
    sizeOptions: ['75 mm (2.5")', '110 mm (4")'],
    specs: [
      { label: "Verified Sizes", value: '75 mm (2½") & 110 mm (4")' },
      { label: "Box Pack (110 mm)", value: "24 Nos." },
      { label: "Color", value: "Industrial Grey (UV Stabilized)" },
    ],
  },

  // 4. HDPE Pipes
  {
    id: "prod-hdpe-pe80",
    slug: "jeelflow-hdpe-pipe-pe80",
    sku: "JF-HDPE-001",
    name: "JeelFlow HDPE Pipe (PE 80)",
    categoryId: "hdpe-pipes",
    categoryName: "HDPE Pipes",
    shortDescription:
      "Flexible, high-impact PE-80 HDPE pressure pipe available across PN 6 to PN 20 ratings for rugged terrain.",
    description:
      "Manufactured from virgin high-density polyethylene resin, JeelFlow HDPE PE-80 pipes withstand ground settlement, chemical exposure, and high surge pressures for municipal water supply and borewell delivery. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-204.png",
    demoPrice: 1120.0,
    unitLabel: "per 6 mtr / coil unit (Demo Rate)",
    demoAvailability: "Bulk Stock (Demo)",
    featured: true,
    standardRef: "IS 4984 / PE 80",
    sizeOptions: ['32 mm (1")', '50 mm (1.5")', '63 mm (2")', '75 mm (2.5")', '90 mm (3")', '110 mm (4")'],
    specs: [
      { label: "Grade", value: "PE 80 High-Density Polyethylene" },
      { label: "Pressure Classes", value: "PN 6, PN 8, PN 10, PN 12.5, PN 16, PN 20" },
      { label: "Verified Diameters", value: '25 mm (3/4") to 110 mm (4")' },
      { label: "Jointing", value: "Butt Fusion / Electrofusion / Compression" },
    ],
  },
  {
    id: "prod-hdpe-suction",
    slug: "jeelflow-heavy-duty-suction-pipe",
    sku: "JF-HDPE-002",
    name: "JeelFlow Spiral Suction Pipe (Heavy)",
    categoryId: "hdpe-pipes",
    categoryName: "HDPE Pipes",
    shortDescription:
      "Spiral-reinforced flexible suction hose engineered for pump sets, dewatering, and agricultural lift irrigation.",
    description:
      "Constructed with a rigid PVC helix embedded in flexible soft walling to resist vacuum collapse under high suction lift. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-206.jpg",
    demoPrice: 1850.0,
    unitLabel: 'per Roll (2" Heavy Demo Rate)',
    demoAvailability: "In Stock (Demo)",
    standardRef: "Light & Heavy Grade",
    sizeOptions: ['3/4"', '1"', '1.1/4"', '1.1/2"', '2"', '2.1/2"', '3"', '4"'],
    specs: [
      { label: "Verified Size Range", value: '3/4" to 4"' },
      { label: "Grades", value: "Light & Heavy Duty" },
      { label: "Application", value: "Submersible & centrifugal pump suction" },
    ],
  },

  // 5. Agricultural Pipes & Fittings
  {
    id: "prod-agri-pipe",
    slug: "jeelflow-agriculture-pvc-pipe",
    sku: "JF-AGRI-001",
    name: "JeelFlow Agriculture Rigid PVC Pipe",
    categoryId: "agricultural-pipes-fittings",
    categoryName: "Agricultural Pipes & Fittings",
    shortDescription:
      "High-flow rigid PVC agricultural pipe in 6 kg/cm² & 10 kg/cm² ratings for farm irrigation networks.",
    description:
      "Lightweight yet durable PVC agricultural pipes designed for rapid field laying, drip/sprinkler mainline distribution, and gravity irrigation across large acreage. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-156.png",
    demoPrice: 680.0,
    unitLabel: "per 6 mtr length (Demo Rate)",
    demoAvailability: "Bulk Stock (Demo)",
    featured: true,
    standardRef: "IS 4985 / 6 & 10 kg/cm²",
    sizeOptions: ['40 mm (1.25")', '50 mm (1.5")', '63 mm (2")', '75 mm (2.5")', '90 mm (3")', '110 mm (4")', '160 mm (6")'],
    specs: [
      { label: "Verified Size Range", value: '20 mm (1/2") to 200 mm (8")' },
      { label: "Pressure Classes", value: "6 kg/cm², 10 kg/cm² & Super" },
      { label: "Bore Finish", value: "Ultra-smooth friction-free wall" },
    ],
  },
  {
    id: "prod-agri-coupler",
    slug: "agriculture-coupler-6kg",
    sku: "JF-AGRI-002",
    name: "Agriculture PVC Coupler (6 kg/cm²)",
    categoryId: "agricultural-pipes-fittings",
    categoryName: "Agricultural Pipes & Fittings",
    shortDescription:
      "Heavy-wall 6 kg/cm² agricultural socket coupler for secure inline pipe extension in field mainlines.",
    description:
      "Precision moulded grey PVC coupler engineered to withstand soil pressure and pump surge in farm distribution lines. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-148.jpg",
    demoPrice: 57.2,
    unitLabel: 'per piece (110 mm / 4" Demo Rate)',
    demoAvailability: "In Stock (Demo)",
    standardRef: "PN 6 (6 kg/cm²)",
    sizeOptions: ["40 mm", "50 mm", "63 mm", "75 mm", "90 mm", "110 mm", "140 mm", "160 mm"],
    specs: [
      { label: "Pressure Rating", value: "6 kg/cm²" },
      { label: "Verified Size Range", value: "40 mm to 160 mm" },
      { label: "Box Pack (110 mm)", value: "60 Nos." },
    ],
  },
  {
    id: "prod-agri-garden",
    slug: "jeelflow-braided-garden-pipe",
    sku: "JF-AGRI-003",
    name: "JeelFlow Flexible Garden Pipe",
    categoryId: "agricultural-pipes-fittings",
    categoryName: "Agricultural Pipes & Fittings",
    shortDescription:
      "Kink-resistant flexible PVC garden and nursery watering hose in Light & Heavy roll gauges.",
    description:
      "Weather-resistant flexible hose suited for landscaping, nurseries, horticulture, and general utility washing. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-205.png",
    demoPrice: 740.0,
    unitLabel: 'per Roll (3/4" Demo Rate)',
    demoAvailability: "In Stock (Demo)",
    sizeOptions: ['1/2"', '3/4"', '1"', '1.1/4"'],
    specs: [
      { label: "Verified Sizes", value: '1/2", 3/4", 1", 1.1/4"' },
      { label: "Roll Packing (3/4\")", value: "10 Rolls (5.25 kg Light / 7.25 kg Heavy)" },
      { label: "Material", value: "UV-resistant flexible PVC" },
    ],
  },

  // 6. Brass Fittings
  {
    id: "prod-brass-ball-valve",
    slug: "brass-ball-valve-with-brass-ball",
    sku: "JF-BRASS-001",
    name: "Brass Ball Valve with Brass Ball",
    categoryId: "brass-fittings",
    categoryName: "Brass Fittings",
    shortDescription:
      "Heavy forged brass full-bore ball valve with solid brass ball core for high-pressure plumbing isolation.",
    description:
      "Built for demanding commercial and residential risers, featuring PTFE seating and solid forged brass construction for smooth torque and zero seepage. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-187.png",
    demoPrice: 457.5,
    unitLabel: 'per piece (3/4" Demo Rate)',
    demoAvailability: "In Stock (Demo)",
    featured: true,
    standardRef: "Forged Brass / PTFE Seat",
    sizeOptions: ['1/2"', '3/4"', '1"', '1.1/4"'],
    specs: [
      { label: "Verified Sizes", value: '1/2", 3/4", 1", 1.1/4"' },
      { label: 'Box Pack (3/4")', value: "6 x 16 (96 Nos.)" },
      { label: "Ball Material", value: "Solid Machined Brass" },
    ],
  },
  {
    id: "prod-brass-mta",
    slug: "brass-male-threaded-adaptor-mta",
    sku: "JF-BRASS-002",
    name: "Brass Male Threaded Adaptor (MTA)",
    categoryId: "brass-fittings",
    categoryName: "Brass Fittings",
    shortDescription:
      "uPVC/cPVC transition fitting with precision knurled brass male insert for leak-free metal valve connections.",
    description:
      "High-strength polymer body fused with an anti-spin knurled brass threaded insert, ensuring crack-free transitions between plastic piping and metal fixtures. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/brass-mta.png",
    demoPrice: 138.0,
    unitLabel: 'per piece (3/4" Demo Rate)',
    demoAvailability: "In Stock (Demo)",
    featured: true,
    standardRef: "ASTM Transition Fitting",
    sizeOptions: ['1/2"', '3/4"', '1"', '1.1/4"', '1.1/2"'],
    specs: [
      { label: "Insert", value: "Knurled Solid Brass BSP Thread" },
      { label: "Seal", value: "Leak-proof thermal lock" },
      { label: "Compatibility", value: "Standard uPVC & cPVC lines" },
    ],
  },
  {
    id: "prod-brass-extension-nipple",
    slug: "brass-extension-nipple-cp",
    sku: "JF-BRASS-003",
    name: "Brass Extension Nipple",
    categoryId: "brass-fittings",
    categoryName: "Brass Fittings",
    shortDescription:
      "Precision machined brass wall-extension nipple in 1\" to 6\" lengths for concealed shower and tap outlets.",
    description:
      "Heavy-gauge threaded brass extension piece designed to bridge recessed wall concealed bodies cleanly to sanitary taps and angle cocks. (Sample prototype listing with demo pricing.)",
    image: "/images/jeelflow/prod-188.png",
    demoPrice: 109.1,
    unitLabel: 'per piece (2" Demo Rate)',
    demoAvailability: "In Stock (Demo)",
    standardRef: "BSP Precision Thread",
    sizeOptions: ['1"', '1.5"', '2"', '2.5"', '3"', '4"', '5"', '6"'],
    specs: [
      { label: "Verified Lengths", value: '1", 1.5", 2", 2.5", 3", 4", 5", 6" & 40 mm' },
      { label: 'Packing (2")', value: "30 Nos." },
      { label: "Finish", value: "Corrosion-resistant heavy brass" },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getCategoryById(id: CategoryId): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((c) => c.id === id);
}

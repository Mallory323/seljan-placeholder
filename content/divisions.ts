export type DivisionProduct = {
  title: string;
  body: string;
};

export type DivisionImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Division = {
  slug: string;
  name: string;
  eyebrow: string;
  href: string;
  analytics: string;
  websiteLabel: string;
  image: DivisionImage;
  slides: ReadonlyArray<DivisionImage>;
  lede: string;
  story: string;
  productsHeading: string;
  products: ReadonlyArray<DivisionProduct>;
  facts: ReadonlyArray<string>;
};

export const divisions: ReadonlyArray<Division> = [
  {
    slug: "c3",
    name: "C3 Custom Coolers",
    eyebrow: "Recreation & Promotions",
    href: "https://www.c3customcoolers.com/",
    analytics: "C3 Custom Coolers",
    websiteLabel: "Visit C3 website",
    image: {
      src: "/images/products/c3-lineup.webp",
      alt: "C3 Custom Coolers product lineup",
      width: 942,
      height: 382
    },
    slides: [
      {
        src: "/images/products/slides/c3/parade-seljan.webp",
        alt: "C3 coolers and a branded UTV in front of the Seljan Company building",
        width: 1920,
        height: 1440
      },
      {
        src: "/images/products/slides/c3/front-room-four-styles.webp",
        alt: "Four C3 cooler styles lined up in the Seljan showroom",
        width: 1920,
        height: 1440
      },
      {
        src: "/images/products/slides/c3/fourth-of-july.webp",
        alt: "C3 patriotic coolers displayed around a fountain",
        width: 1920,
        height: 1440
      },
      {
        src: "/images/products/slides/c3/flag-cruiser-pool.webp",
        alt: "C3 Cruiser Craft with an American flag graphic beside a swimming pool",
        width: 1920,
        height: 1440
      },
      {
        src: "/images/products/slides/c3/blue-cruiser.webp",
        alt: "Blue C3 Cruiser Craft at the water’s edge",
        width: 1080,
        height: 1440
      },
      {
        src: "/images/products/slides/c3/24-can-cruiser.webp",
        alt: "Open green C3 Cruiser Craft packed with canned drinks on a beach",
        width: 1920,
        height: 1440
      },
      {
        src: "/images/products/slides/c3/flag-rover-beach.webp",
        alt: "Stars-and-stripes C3 Rover open on the beach",
        width: 1920,
        height: 1440
      },
      {
        src: "/images/products/slides/c3/pickup-open.webp",
        alt: "Open C3 Pick-Up cooler with ice and drinks on the grass",
        width: 1920,
        height: 1440
      },
      {
        src: "/images/products/slides/c3/rider-beach.webp",
        alt: "Red C3 Rider cooler scooter open on the beach",
        width: 1047,
        height: 1440
      },
      {
        src: "/images/products/slides/c3/rider-lake.webp",
        alt: "C3 Rider cooler scooter on the grass beside a lake",
        width: 1920,
        height: 1440
      }
    ],
    lede:
      "C3 started in 2014 with a simple idea: move a heavy case of drinks the easy way — and have fun doing it. Every cooler is molded and foamed in Lake\u00a0Mills.",
    story:
      "The first C3 Rover went through round after round of plant-floor testing before it became the remote-control cooler people still ask for: team colors, headlights, speakers, and a real insulated box. From there the line grew into rideable coolers, floating coolers, and a custom studio that builds promotional pieces for other companies. C3 does not treat these as novelty toys first. They are thick-wall rotomolded coolers that happen to roll, float, or drive — designed and run in the same Wisconsin factory as Seljan’s other plastic products.",
    productsHeading: "The lineup",
    products: [
      {
        title: "RC Rover",
        body: "The flagship remote-control cooler. Three speeds, LED headlights, Bluetooth speakers, and USB charging, with room for 24–30 cans plus ice. Body styles include Rover, pickup, delivery truck, and Zamboni — including officially licensed team graphics."
      },
      {
        title: "C3 Rider",
        body: "A cooler you sit on and drive. About 10 mph, a 300 lb capacity, roughly four hours of run time, foldable foot pegs, easy-access lid, and dry storage for gear."
      },
      {
        title: "Cruiser Craft",
        body: "A 30-can floating cooler with built-in wheels to the shoreline, a pull handle, and four cup holders so drinks stay put while you drift."
      },
      {
        title: "Transporter",
        body: "Remote-control hauler for coolers, firewood, beach gear, or yard work. About 125 lb capacity, three speeds, and onboard Bluetooth speakers."
      },
      {
        title: "Nordic 44 Quart",
        body: "A heavy-duty chest cooler with 2-inch foam walls, rope handles, flexible latches, a drain plug, and steel bottle openers. Rated to hold ice up to 10 days, and sized to ride on the Transporter."
      },
      {
        title: "Custom & promotional",
        body: "In-house designers build unique shapes, colors, and graphics for other companies — including 3D renderings. Many of those pieces are not sold to the public."
      }
    ],
    facts: [
      "Founded in 2014 as a Seljan division",
      "Designed, molded, and assembled in Lake Mills",
      "Rotationally molded walls with high-density foam",
      "In-house graphics, decals, and custom builds"
    ]
  },
  {
    slug: "kolorcans",
    name: "Kolorcans",
    eyebrow: "Commercial Receptacles",
    href: "https://www.kolorcans.com/",
    analytics: "Kolor Cans",
    websiteLabel: "Visit Kolorcans website",
    image: {
      src: "/images/products/kolorcans.webp",
      alt: "Kolorcans commercial trash receptacle",
      width: 1000,
      height: 1000
    },
    slides: [
      {
        src: "/images/products/slides/kolorcans/wittick.webp",
        alt: "Kolorcans receptacles in multiple colors at a park shelter",
        width: 1920,
        height: 1440
      },
      {
        src: "/images/products/slides/kolorcans/brown-granite-32.webp",
        alt: "32-gallon Kolorcans receptacle in brown granite with a dome top",
        width: 640,
        height: 480
      },
      {
        src: "/images/products/slides/kolorcans/img-0656.webp",
        alt: "Kolorcans pyramid-top receptacle in a granite finish",
        width: 1920,
        height: 1280
      },
      {
        src: "/images/products/slides/kolorcans/rc-001.webp",
        alt: "Pair of blue Kolorcans recycling bins for paper, aluminum, and bottles",
        width: 829,
        height: 584
      },
      {
        src: "/images/products/slides/kolorcans/recycling-lid.webp",
        alt: "Kolorcans granite receptacle with a bottle-recycling lid",
        width: 640,
        height: 480
      },
      {
        src: "/images/products/slides/kolorcans/sr-01.webp",
        alt: "Square Kolorcans receptacle with a decorative panel and ash-tray top",
        width: 616,
        height: 646
      },
      {
        src: "/images/products/slides/kolorcans/lcat-logo.webp",
        alt: "Kolorcans yellow dome lid with a custom wildcat logo",
        width: 640,
        height: 480
      },
      {
        src: "/images/products/slides/kolorcans/planter-tree.webp",
        alt: "Kolorcans planter tree with stacked pots outdoors",
        width: 768,
        height: 1024
      },
      {
        src: "/images/products/slides/kolorcans/city-street.webp",
        alt: "Lake Mills Parks Kolorcans receptacle beside a drinking fountain",
        width: 380,
        height: 285
      }
    ],
    lede:
      "Kolorcans began as a hometown fix: rusted 55-gallon drums at a Lake Mills football field. The first cans donated to the high school are still in service.",
    story:
      "Seljan started making trash receptacles for other customers after adding rotational plastics in 1999. The Kolorcans name came later, after the company built 20 blue-and-yellow cans for the local school — then heard from a barber how much better the field looked. The team redesigned the can instead of copying a steel drum: recessed handles, an all-plastic dome top with no springs or hinges, and a door that closes on its own. Liners with handles followed so bags were not the only way to empty a can. Custom sizes, weights, and lid styles stay practical because the line is designed and run here. Today Kolorcans show up at universities, ballparks, beaches, hotels, malls, airports, and plants — anywhere a receptacle has to take weather and traffic.",
    productsHeading: "What we make",
    products: [
      {
        title: "Classic & Signature series",
        body: "Round and square receptacles from about 32 to 55 gallons. Classic is the workhorse; Signature adds a slatted look for campuses and public spaces."
      },
      {
        title: "Lids that match the job",
        body: "Dome tops, funnel tops, flat tops, 2-way openings, and hole sizes for bottles or trash — including bug-barrier options. The original all-plastic dome was built without springs or hinges."
      },
      {
        title: "Liners & assemblies",
        body: "Removable liners with handles, plus complete assemblies that ship with receptacle, liner, and lid so parks and facilities can put them to work immediately."
      },
      {
        title: "Planters & stations",
        body: "Architectural planters and accessories such as hand-sanitizer stations — same fade-resistant resins as the cans, made for outdoor public spaces."
      }
    ],
    facts: [
      "Fade-resistant resins for sun, salt, and Wisconsin winters",
      "Eight solid colors plus five granite finishes",
      "Recessed handles and self-closing dome doors",
      "Custom weights and sizes for windy coastal sites"
    ]
  },
  {
    slug: "mach2",
    name: "Mach 2 Tires",
    eyebrow: "Agriculture",
    href: "https://www.mach2tires.com/",
    analytics: "Mach 2 Tires",
    websiteLabel: "Visit Mach 2 website",
    image: {
      src: "/images/products/mach2-tire.webp",
      alt: "Mach 2 no-flat center-pivot irrigation tires",
      width: 1009,
      height: 495
    },
    slides: [
      {
        src: "/images/products/slides/mach2/pivot.webp",
        alt: "Center-pivot irrigation system rolling on Mach 2 tires",
        width: 1920,
        height: 1082
      },
      {
        src: "/images/products/slides/mach2/field.webp",
        alt: "Mach 2 no-flat tire on a pivot tower in a muddy field",
        width: 1920,
        height: 1082
      },
      {
        src: "/images/products/slides/mach2/lineup.webp",
        alt: "Mach 2 two-piece polyethylene pivot tires",
        width: 1920,
        height: 1029
      },
      {
        src: "/images/products/slides/mach2/grass.webp",
        alt: "Mach 2 pivot tire standing on grass",
        width: 1128,
        height: 752
      },
      {
        src: "/images/products/slides/mach2/tower.webp",
        alt: "Mach 2 tires on both ends of a pivot tower",
        width: 1216,
        height: 912
      }
    ],
    lede:
      "Mach 2 is the original no-flat center-pivot irrigation tire, made here since 1996 from recyclable polyethylene with a UV-20+ package.",
    story:
      "Stuck pivots and flat rubber tires during irrigation season cost crops. Mach 2 was developed as a plastic pivot tire that does not go flat, bolts onto an existing rim in two halves, and keeps sprinklers moving. The design is patented (U.S. Patent No. 9,381,773 B2). A Dow resin blend with UV inhibitor is rotomolded for crack resistance, chemical and fertilizer resistance, and long service in the sun. Tread options cover clay, mud, rolling ground, and loose sand. The company still manufactures in Lake Mills and backs the tires with a prorated 10-year warranty.",
    productsHeading: "Tread designed for the field",
    products: [
      {
        title: "Trac 1",
        body: "The aggressive tread for sticky clay, mud, and hills — used where towers get stuck and extra bite matters."
      },
      {
        title: "Trac 2",
        body: "The everyday replacement for traditional rubber pivot tires. Floats similarly in most soils on flat or rolling ground."
      },
      {
        title: "Trac 3",
        body: "Extra flotation for loose, sandy soils and flatter ground. A common choice for sod farms and hay fields."
      }
    ],
    facts: [
      "Original no-flat pivot tire since 1996",
      "100% recyclable polyethylene, UV-20+",
      "Two-piece install on existing rims, any tower mix",
      "Prorated 10-year warranty from Lake Mills"
    ]
  },
  {
    slug: "fh-noble",
    name: "F.H. Noble",
    eyebrow: "Cremation Products",
    href: "https://www.fhnoble.com/",
    analytics: "FH Noble",
    websiteLabel: "Visit F.H. Noble website",
    image: {
      src: "/images/products/fh-noble.webp",
      alt: "F.H. Noble urn vault lineup",
      width: 1600,
      height: 582
    },
    slides: [
      {
        src: "/images/products/slides/fh-noble/five-vault-lineup.webp",
        alt: "F.H. Noble urn vaults in five sizes lined up on a showroom floor",
        width: 1920,
        height: 1280
      },
      {
        src: "/images/products/slides/fh-noble/galaxy-top.webp",
        alt: "F.H. Noble Galaxy urn vault lid with brass eagle and landscape plates",
        width: 1189,
        height: 1440
      },
      {
        src: "/images/products/slides/fh-noble/constellation-urn.webp",
        alt: "Open F.H. Noble Constellation vault with an urn inside",
        width: 1592,
        height: 1268
      },
      {
        src: "/images/products/slides/fh-noble/constellation-inside.webp",
        alt: "Interior of an F.H. Noble Constellation urn vault",
        width: 1612,
        height: 1372
      },
      {
        src: "/images/products/slides/fh-noble/cross-cut.webp",
        alt: "Cutaway of an F.H. Noble double-wall polymer urn vault",
        width: 1920,
        height: 1440
      },
      {
        src: "/images/products/slides/fh-noble/stars-and-stripes.webp",
        alt: "F.H. Noble Stars and Stripes brass memorial plates",
        width: 1920,
        height: 1280
      },
      {
        src: "/images/products/slides/fh-noble/vault-detail.webp",
        alt: "F.H. Noble urn vaults and memorial plates on a trade-show table",
        width: 1920,
        height: 1440
      },
      {
        src: "/images/products/slides/fh-noble/show-booth.webp",
        alt: "F.H. Noble trade-show booth with urn vaults on display",
        width: 640,
        height: 480
      }
    ],
    lede:
      "F.H. Noble makes patented double-wall polymer urn vaults — built to protect a resting place through seasons, soil, and groundwater.",
    story:
      "The company treats this as a product families choose once. Vaults use a patented double-wall polymer construction meant to handle ground pressure year-round and resist acid or alkaline groundwater. They are built to exceed CCIS 210.6 interment-container standards. Covers overlap, seal with silicone, and fasten at the corners with bolts. Each vault ships with a polished solid-brass engravable name plate, brass hex bolts, sealant, and appliqué plates. Colors and memorial plates are specified so funeral homes and distributors can match family wishes. Wholesale pricing is available for distributors.",
    productsHeading: "Urn vault collection",
    products: [
      {
        title: "Convertible",
        body: "Compact vault — about 158 cubic inches (7⅞ × 7⅞ × 5½ in), 5 lb."
      },
      {
        title: "Galaxy",
        body: "468 cubic inches (6½ × 6 × 12 in), 9 lb."
      },
      {
        title: "Constellation",
        body: "697 cubic inches (7¾ × 7½ × 12 in), 14 lb."
      },
      {
        title: "Cosmos",
        body: "704 cubic inches (8 to 9¼ × 8 × 11 in), 12 lb."
      },
      {
        title: "Aurora",
        body: "1,143 cubic inches (10 × 7½ × 15¼ in), 20 lb."
      },
      {
        title: "Global",
        body: "The largest in the line — about 1,332 cubic inches (10¼ × 10 × 13 in), 24 lb."
      }
    ],
    facts: [
      "Patented double-wall polymer construction",
      "Exceeds CCIS 210.6 interment specifications",
      "Finishes include granite, sandstone, emerald, and tuscan blue",
      "Brass appliqués: Cross & Rays, Stars & Stripes, Guardian Angel, and more"
    ]
  }
];

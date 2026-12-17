export type ClientWorkItem = {
  name: string;
  copy: string;
  image: string;
  alt: string;
  width: number;
  height: number;
};

export const clientWork = {
  eyebrow: "Contract manufacturing",
  title: "Parts we can build",
  lede:
    "We manufacture and fabricate a wide range of parts — hollow plastics, welded metal, and finished assemblies — for other companies to take to market. Here is a sample from the plant.",
  items: [
    {
      name: "Pivot tires",
      copy: "No-flat polymer irrigation tires built for mud, sun, and long seasons in the field.",
      image: "/images/products/slides/mach2/pivot.webp",
      alt: "Center-pivot irrigation system running on no-flat polymer tires in a field",
      width: 1920,
      height: 1082
    },
    {
      name: "Rotomolded bins",
      copy: "Hollow material-handling bins and housings, run in our plastics cells.",
      image: "/images/plastics-15.webp",
      alt: "Rotomolded material-handling bins produced at Seljan",
      width: 1600,
      height: 900
    },
    {
      name: "Stainless tanks",
      copy: "Seam-welded stainless vessels and tank shells for food, filtration, and industrial lines.",
      image: "/images/process-12.webp",
      alt: "TIG-welded stainless steel tank shells for process equipment",
      width: 1600,
      height: 900
    },
    {
      name: "Site furnishings",
      copy: "Commercial receptacles and outdoor products built to take weather, campuses, and public use.",
      image: "/images/products/slides/kolorcans/wittick.webp",
      alt: "Colorful commercial trash receptacles installed at an outdoor park shelter",
      width: 1920,
      height: 1440
    },
    {
      name: "Custom coolers",
      copy: "Rotomolded coolers and branded pieces for outdoor use, events, and promotional lines.",
      image: "/images/products/slides/c3/flag-cruiser-pool.webp",
      alt: "Custom rotomolded cooler with an American flag graphic beside a swimming pool",
      width: 1920,
      height: 1440
    },
    {
      name: "Polymer vaults",
      copy: "Finished polymer assemblies built to spec — including double-wall memorial vaults.",
      image: "/images/products/slides/fh-noble/five-vault-lineup.webp",
      alt: "Lineup of polymer urn vaults manufactured for F.H. Noble",
      width: 1920,
      height: 1280
    }
  ] satisfies ReadonlyArray<ClientWorkItem>
} as const;

export type CatalogFrame = {
  id: string;
  slug: string;
  brand: string;
  brandSlug: string;
  model: string;
  color: string;
  price: number | null;
  material: string;
  image: string;
};

export const brands = [
  { slug: "la-eyeworks", name: "l.a.Eyeworks", logo: "/brands/la-eyeworks-mark.png" },
  { slug: "coco-and-breezy", name: "Coco and Breezy", logo: "/brands/coco-and-breezy-mark.png" },
  { slug: "woow", name: "WOOW", logo: "/brands/woow-mark.png" },
] as const;

export const catalog: CatalogFrame[] = [
  {
    id: "la-eyeworks-cofax",
    slug: "cofax",
    brand: "l.a.Eyeworks",
    brandSlug: "la-eyeworks",
    model: "Cofax",
    color: "Fun Tone",
    price: 455,
    material: "acetate",
    image: "/frames/la-eyeworks-cofax.jpg",
  },
  {
    id: "la-eyeworks-porter",
    slug: "porter",
    brand: "l.a.Eyeworks",
    brandSlug: "la-eyeworks",
    model: "Porter",
    color: "Peacock",
    price: 470,
    material: "acetate",
    image: "/frames/la-eyeworks-porter.jpg",
  },
  {
    id: "la-eyeworks-odette",
    slug: "odette",
    brand: "l.a.Eyeworks",
    brandSlug: "la-eyeworks",
    model: "Odette",
    color: "Garnets",
    price: 455,
    material: "acetate",
    image: "/frames/la-eyeworks-odette.jpg",
  },
  {
    id: "la-eyeworks-blakey",
    slug: "blakey",
    brand: "l.a.Eyeworks",
    brandSlug: "la-eyeworks",
    model: "Blakey",
    color: "Hot Lava",
    price: 455,
    material: "acetate",
    image: "/frames/la-eyeworks-blakey.jpg",
  },
  {
    id: "la-eyeworks-bucatini",
    slug: "bucatini",
    brand: "l.a.Eyeworks",
    brandSlug: "la-eyeworks",
    model: "Bucatini",
    color: "Marooned",
    price: 425,
    material: "acetate",
    image: "/frames/la-eyeworks-bucatini.jpg",
  },
  {
    id: "la-eyeworks-twill-vip",
    slug: "twill-vip",
    brand: "l.a.Eyeworks",
    brandSlug: "la-eyeworks",
    model: "Twill VIP",
    color: "Crater Lake",
    price: null,
    material: "acetate",
    image: "/frames/la-eyeworks-twill-vip.jpg",
  },
  {
    id: "la-eyeworks-lonzo",
    slug: "lonzo",
    brand: "l.a.Eyeworks",
    brandSlug: "la-eyeworks",
    model: "Lonzo",
    color: "Hazey",
    price: null,
    material: "acetate",
    image: "/frames/la-eyeworks-lonzo.jpg",
  },
  {
    id: "la-eyeworks-marcel",
    slug: "marcel",
    brand: "l.a.Eyeworks",
    brandSlug: "la-eyeworks",
    model: "Marcel",
    color: "Dusk to Dawn",
    price: 440,
    material: "acetate",
    image: "/frames/la-eyeworks-marcel.jpg",
  },
  {
    id: "coco-and-breezy-ezra",
    slug: "ezra",
    brand: "Coco and Breezy",
    brandSlug: "coco-and-breezy",
    model: "Ezra",
    color: "Black/Gold",
    price: 269,
    material: "acetate",
    image: "/frames/coco-and-breezy-ezra.jpg",
  },
  {
    id: "coco-and-breezy-unique",
    slug: "unique",
    brand: "Coco and Breezy",
    brandSlug: "coco-and-breezy",
    model: "Unique",
    color: "Black",
    price: 265,
    material: "acetate",
    image: "/frames/coco-and-breezy-unique.jpg",
  },
  {
    id: "coco-and-breezy-cielo",
    slug: "cielo",
    brand: "Coco and Breezy",
    brandSlug: "coco-and-breezy",
    model: "Cielo",
    color: "Crystal Green",
    price: 249,
    material: "acetate",
    image: "/frames/coco-and-breezy-cielo.jpg",
  },
  {
    id: "coco-and-breezy-spark",
    slug: "spark",
    brand: "Coco and Breezy",
    brandSlug: "coco-and-breezy",
    model: "Spark",
    color: "Black/Tortoise/Gold",
    price: 249,
    material: "acetate",
    image: "/frames/coco-and-breezy-spark.jpg",
  },
  {
    id: "coco-and-breezy-wholeness",
    slug: "wholeness",
    brand: "Coco and Breezy",
    brandSlug: "coco-and-breezy",
    model: "Wholeness",
    color: "Blue/Tortoise",
    price: 265,
    material: "acetate",
    image: "/frames/coco-and-breezy-wholeness.jpg",
  },
  {
    id: "coco-and-breezy-vortex",
    slug: "vortex",
    brand: "Coco and Breezy",
    brandSlug: "coco-and-breezy",
    model: "Vortex",
    color: "Black",
    price: 265,
    material: "acetate",
    image: "/frames/coco-and-breezy-vortex.jpg",
  },
  {
    id: "coco-and-breezy-faith",
    slug: "faith",
    brand: "Coco and Breezy",
    brandSlug: "coco-and-breezy",
    model: "Faith",
    color: "Pearl/Gold",
    price: 249,
    material: "acetate",
    image: "/frames/coco-and-breezy-faith.jpg",
  },
  {
    id: "coco-and-breezy-moral",
    slug: "moral",
    brand: "Coco and Breezy",
    brandSlug: "coco-and-breezy",
    model: "Moral",
    color: "Clear",
    price: 249,
    material: "acetate",
    image: "/frames/coco-and-breezy-moral.jpg",
  },
  {
    id: "woow-heart-queen-4040774",
    slug: "heart-queen-4040774",
    brand: "WOOW",
    brandSlug: "woow",
    model: "Heart Queen",
    color: "Crystal",
    price: null,
    material: "acetate",
    image: "/frames/woow-heart-queen-4040774.jpg",
  },
  {
    id: "woow-keep-going-4040752",
    slug: "keep-going-4040752",
    brand: "WOOW",
    brandSlug: "woow",
    model: "Keep Going",
    color: "Light Dark Tortoise",
    price: null,
    material: "acetate",
    image: "/frames/woow-keep-going-4040752.jpg",
  },
  {
    id: "woow-jack-pot-4040813",
    slug: "jack-pot-4040813",
    brand: "WOOW",
    brandSlug: "woow",
    model: "Jack Pot",
    color: "Black",
    price: null,
    material: "acetate",
    image: "/frames/woow-jack-pot-4040813.jpg",
  },
  {
    id: "woow-vice-versa-4040850",
    slug: "vice-versa-4040850",
    brand: "WOOW",
    brandSlug: "woow",
    model: "Vice Versa",
    color: "Black",
    price: null,
    material: "acetate",
    image: "/frames/woow-vice-versa-4040850.jpg",
  },
  {
    id: "woow-step-up-4040758",
    slug: "step-up-4040758",
    brand: "WOOW",
    brandSlug: "woow",
    model: "Step Up",
    color: "Violet Tortoise",
    price: null,
    material: "acetate",
    image: "/frames/woow-step-up-4040758.jpg",
  },
  {
    id: "woow-lucky-charm-4040815",
    slug: "lucky-charm-4040815",
    brand: "WOOW",
    brandSlug: "woow",
    model: "Lucky Charm",
    color: "Gradient Dark Blue",
    price: null,
    material: "acetate",
    image: "/frames/woow-lucky-charm-4040815.jpg",
  },
  {
    id: "woow-recto-verso-4040844",
    slug: "recto-verso-4040844",
    brand: "WOOW",
    brandSlug: "woow",
    model: "Recto Verso",
    color: "Dark Aubergine Red",
    price: null,
    material: "acetate",
    image: "/frames/woow-recto-verso-4040844.jpg",
  },
  {
    id: "woow-double-six-4040805",
    slug: "double-six-4040805",
    brand: "WOOW",
    brandSlug: "woow",
    model: "Double Six",
    color: "Matt Copper",
    price: null,
    material: "stainless steel",
    image: "/frames/woow-double-six-4040805.jpg",
  },
];

export function getCatalogFrame(slug: string) {
  return catalog.find((frame) => frame.slug === slug);
}

export function getCatalogFrameById(id: string) {
  return catalog.find((frame) => frame.id === id);
}

export function framesForBrand(brandSlug: string) {
  return catalog.filter((frame) => frame.brandSlug === brandSlug);
}

export function getBrand(slug: string) {
  return brands.find((brand) => brand.slug === slug);
}

export function featuredFrames() {
  return brands.flatMap((brand) => framesForBrand(brand.slug).slice(0, 2));
}

export function searchFrames(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return catalog;
  return catalog.filter((frame) =>
    [frame.brand, frame.model, frame.color, frame.material].join(" ").toLowerCase().includes(q),
  );
}

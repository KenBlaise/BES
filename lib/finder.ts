import { catalog } from "@/lib/catalog";
import type { PriceRangeId, StylePreference, StyleProfile } from "@/lib/types";

const traits: Record<string, { shape: string; colorFamily: string; styleTags: StylePreference[] }> = {
  cofax: { shape: "geometric", colorFamily: "colorful", styleTags: ["bold"] },
  porter: { shape: "rectangle", colorFamily: "colorful", styleTags: ["classic"] },
  odette: { shape: "geometric", colorFamily: "colorful", styleTags: ["bold"] },
  blakey: { shape: "square", colorFamily: "colorful", styleTags: ["bold"] },
  bucatini: { shape: "geometric", colorFamily: "colorful", styleTags: ["bold"] },
  "twill-vip": { shape: "rectangle", colorFamily: "colorful", styleTags: ["classic", "minimal"] },
  lonzo: { shape: "square", colorFamily: "clear", styleTags: ["minimal"] },
  marcel: { shape: "square", colorFamily: "colorful", styleTags: ["bold"] },
  ezra: { shape: "geometric", colorFamily: "black", styleTags: ["bold", "luxury"] },
  unique: { shape: "aviator", colorFamily: "black", styleTags: ["bold", "luxury"] },
  cielo: { shape: "rectangle", colorFamily: "colorful", styleTags: ["classic"] },
  spark: { shape: "geometric", colorFamily: "tortoise", styleTags: ["bold"] },
  wholeness: { shape: "geometric", colorFamily: "colorful", styleTags: ["bold"] },
  vortex: { shape: "rectangle", colorFamily: "metal", styleTags: ["minimal", "luxury"] },
  faith: { shape: "geometric", colorFamily: "metal", styleTags: ["luxury"] },
  moral: { shape: "square", colorFamily: "clear", styleTags: ["classic", "minimal"] },
  "heart-queen-4040774": { shape: "geometric", colorFamily: "clear", styleTags: ["bold"] },
  "keep-going-4040752": { shape: "geometric", colorFamily: "tortoise", styleTags: ["bold"] },
  "jack-pot-4040813": { shape: "aviator", colorFamily: "black", styleTags: ["classic", "sport"] },
  "vice-versa-4040850": { shape: "round", colorFamily: "black", styleTags: ["classic"] },
  "step-up-4040758": { shape: "round", colorFamily: "tortoise", styleTags: ["bold"] },
  "lucky-charm-4040815": { shape: "square", colorFamily: "colorful", styleTags: ["bold", "sport"] },
  "recto-verso-4040844": { shape: "rectangle", colorFamily: "colorful", styleTags: ["classic"] },
  "double-six-4040805": { shape: "round", colorFamily: "metal", styleTags: ["luxury"] },
};

export const STYLE_OPTIONS: { id: StylePreference; label: string; hint: string }[] = [
  { id: "classic", label: "Classic", hint: "Timeless lines, easy to wear" },
  { id: "bold", label: "Bold", hint: "Statement shapes and presence" },
  { id: "minimal", label: "Minimal", hint: "Quiet, refined, architectural" },
  { id: "luxury", label: "Luxury", hint: "Craft, finish, and heritage" },
  { id: "sport", label: "Sport", hint: "Light, active, contemporary" },
];

export const SHAPE_OPTIONS = [
  { id: "round", label: "Round" },
  { id: "square", label: "Square" },
  { id: "rectangle", label: "Rectangle" },
  { id: "aviator", label: "Aviator" },
  { id: "geometric", label: "Geometric" },
  { id: "not-sure", label: "Not sure" },
];

export const COLOR_OPTIONS = [
  { id: "black", label: "Black" },
  { id: "tortoise", label: "Tortoise" },
  { id: "clear", label: "Clear" },
  { id: "metal", label: "Metal" },
  { id: "colorful", label: "Colorful" },
  { id: "no-preference", label: "No preference" },
];

export const BUDGET_OPTIONS: { id: PriceRangeId; label: string; min: number; max: number }[] = [
  { id: "under-250", label: "Under $250", min: 0, max: 249 },
  { id: "250-400", label: "$250–$400", min: 250, max: 400 },
  { id: "400-600", label: "$400–$600", min: 400, max: 600 },
  { id: "600-plus", label: "$600+", min: 600, max: 10000 },
];

function priceFits(price: number | null, range?: PriceRangeId) {
  if (!range || price == null) return true;
  const option = BUDGET_OPTIONS.find((item) => item.id === range);
  if (!option) return true;
  return price >= option.min && price <= option.max;
}

export function recommendFrames(input: {
  style?: StylePreference;
  shapes: string[];
  colors: string[];
  priceRange?: PriceRangeId;
}): StyleProfile {
  const openShapes = input.shapes.includes("not-sure") || input.shapes.length === 0;
  const openColors = input.colors.includes("no-preference") || input.colors.length === 0;

  const scored = catalog
    .map((frame) => {
      const match = traits[frame.slug];
      let score = 0;
      if (!match) return { frame, score };
      if (input.style && match.styleTags.includes(input.style)) score += 3;
      if (openShapes || input.shapes.includes(match.shape)) score += 2;
      if (openColors || input.colors.includes(match.colorFamily)) score += 2;
      if (priceFits(frame.price, input.priceRange)) score += 2;
      return { frame, score };
    })
    .sort((a, b) => b.score - a.score);

  const uniqueBrands = new Set<string>();
  const picks: (typeof catalog)[number][] = [];
  for (const item of scored) {
    if (picks.length >= 6) break;
    if (uniqueBrands.has(item.frame.brand) && picks.length >= 3) continue;
    uniqueBrands.add(item.frame.brand);
    picks.push(item.frame);
  }

  return {
    style: input.style,
    shapes: input.shapes.filter((shape) => shape !== "not-sure"),
    colors: input.colors.filter((color) => color !== "no-preference"),
    priceRange: input.priceRange,
    recommendedFrameIds: picks.map((frame) => frame.id),
  };
}

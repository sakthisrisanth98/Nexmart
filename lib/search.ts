import { Product } from "./types";

const synonyms: Record<string, string[]> = {
  bra: ["bra", "bralette", "lingerie", "innerwear"],
  bralette: ["bra", "bralette", "lingerie", "innerwear"],
  innerwear: ["bra", "bralette", "lingerie", "innerwear"],
  lingerie: ["bra", "bralette", "lingerie", "innerwear"],
  women: ["women", "woman", "womens", "ladies", "female"],
  woman: ["women", "woman", "womens", "ladies", "female"],
  womens: ["women", "woman", "womens", "ladies", "female"],
  men: ["men", "man", "mens", "male"],
  girls: ["girl", "girls"],
  boys: ["boy", "boys"],
  top: ["top", "tops", "shirt", "blouse", "tee", "tshirt", "tunic"],
  tops: ["top", "tops", "shirt", "blouse", "tee", "tshirt", "tunic"],
  dress: ["dress", "dresses", "gown", "frock", "anarkali"],
  dresses: ["dress", "dresses", "gown", "frock", "anarkali"],
  set: ["set", "sets", "coord", "outfit", "suit"],
  skirt: ["skirt", "skirts"],
  skirts: ["skirt", "skirts"],
  skrit: ["skirt", "skirts"],
  skrits: ["skirt", "skirts"],
  dres: ["dress", "dresses", "gown"],
  drss: ["dress", "dresses", "gown"],
  shrit: ["shirt", "shirts", "top", "tops"],
  womem: ["women", "woman", "womens", "ladies", "female"],
  wemen: ["women", "woman", "womens", "ladies", "female"],
  brra: ["bra", "bralette", "lingerie", "innerwear"],
  pant: ["pant", "pants", "trouser", "trousers", "bottoms"],
  pants: ["pant", "pants", "trouser", "trousers", "bottoms"],
  phone: ["phone", "smartphone", "mobile"],
  mobile: ["phone", "smartphone", "mobile"],
  shoes: ["shoe", "shoes", "footwear", "sandal", "sandals", "sneaker", "sneakers"],
  bag: ["bag", "bags", "handbag", "backpack", "satchel", "purse", "tote"],
  kids: ["kid", "kids", "child", "children", "boys", "girls"],
  toy: ["toy", "toys", "play", "plush"],
  pet: ["pet", "pets", "dog", "cat"],
  office: ["office", "stationery", "work"]
};

export const normalizeSearch = (value: string) =>
  value.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

function editDistance(left: string, right: string) {
  const row = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let i = 1; i <= left.length; i++) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= right.length; j++) {
      const current = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (left[i - 1] === right[j - 1] ? 0 : 1));
      previous = current;
    }
  }
  return row[right.length];
}

function productCorpus(product: Product) {
  return normalizeSearch([
    product.name,
    product.brand,
    product.subcategory,
    product.categoryId,
    product.description,
    Object.values(product.specifications ?? {}).join(" "),
    ...(product.tags ?? [])
  ].join(" "));
}

export function productSearchScore(product: Product, query: string) {
  const normalizedQuery = normalizeSearch(query);
  if (!normalizedQuery) return 1;

  const name = normalizeSearch(product.name);
  const subcategory = normalizeSearch(product.subcategory);
  const brand = normalizeSearch(product.brand);
  const corpusWords = new Set(productCorpus(product).split(" ").filter(Boolean));
  const queryTokens = normalizedQuery.split(" ").filter(Boolean);
  let score = name.includes(normalizedQuery) ? 120 : 0;

  for (const token of queryTokens) {
    const alternatives = synonyms[token] ?? [token];
    const allowTypoCorrection = !synonyms[token];
    let tokenScore = 0;
    for (const alternative of alternatives) {
      if (name.split(" ").includes(alternative)) tokenScore = Math.max(tokenScore, 45);
      else if (subcategory.split(" ").includes(alternative)) tokenScore = Math.max(tokenScore, 34);
      else if (brand.split(" ").includes(alternative)) tokenScore = Math.max(tokenScore, 24);
      else if (corpusWords.has(alternative)) tokenScore = Math.max(tokenScore, 16);
      else if (allowTypoCorrection && alternative.length >= 4 && [...corpusWords].some((word) => Math.abs(word.length - alternative.length) <= 2 && editDistance(alternative, word) <= (alternative.length >= 5 ? 2 : 1))) {
        tokenScore = Math.max(tokenScore, 9);
      }
    }
    if (!tokenScore) return 0;
    score += tokenScore;
  }

  return score;
}

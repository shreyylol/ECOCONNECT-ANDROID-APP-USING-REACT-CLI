export const WASTE_CATEGORIES = [
  'Plastic',
  'Paper',
  'Glass',
  'Metal',
  'Organic',
  'Textile',
  'E-Waste',
  'Biomedical',
  'Construction',
  'Battery',
  'Rubber',
] as const;

export type WasteCategory = (typeof WASTE_CATEGORIES)[number];

export const CATEGORY_IMPACT: Record<WasteCategory, number> = {
  Plastic: 2.8,
  Paper: 1.7,
  Glass: 1.2,
  Metal: 3.1,
  Organic: 1.1,
  Textile: 2.0,
  'E-Waste': 4.2,
  Biomedical: 3.6,
  Construction: 1.4,
  Battery: 4.8,
  Rubber: 2.3,
};

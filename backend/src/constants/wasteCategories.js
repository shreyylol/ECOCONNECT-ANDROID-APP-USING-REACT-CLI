const WASTE_CATEGORIES = [
  {name: 'Plastic', impactFactor: 2.8, description: 'Bottles, carry bags, packaging trays, and consumer plastics.'},
  {name: 'Paper', impactFactor: 1.7, description: 'Newspapers, cardboard, cartons, and office paper.'},
  {name: 'Glass', impactFactor: 1.2, description: 'Jars, bottles, and clear or colored glass scraps.'},
  {name: 'Metal', impactFactor: 3.1, description: 'Aluminum cans, steel parts, and reusable metal pieces.'},
  {name: 'Organic', impactFactor: 1.1, description: 'Food waste, garden waste, and compostable organics.'},
  {name: 'Textile', impactFactor: 2.0, description: 'Fabric cuttings, old clothes, and soft furnishings.'},
  {name: 'E-Waste', impactFactor: 4.2, description: 'Small electronics, chargers, circuit boards, and cables.'},
  {name: 'Biomedical', impactFactor: 3.6, description: 'Clinical consumables and regulated healthcare waste.'},
  {name: 'Construction', impactFactor: 1.4, description: 'Tiles, debris, rubble, and construction leftovers.'},
  {name: 'Battery', impactFactor: 4.8, description: 'Household cells, lithium packs, and backup batteries.'},
  {name: 'Rubber', impactFactor: 2.3, description: 'Tyres, seals, tubing, and rubber accessories.'},
];

const IMPACT_BY_CATEGORY = WASTE_CATEGORIES.reduce((accumulator, category) => {
  accumulator[category.name] = category.impactFactor;
  return accumulator;
}, {});

module.exports = {
  WASTE_CATEGORIES,
  IMPACT_BY_CATEGORY,
};

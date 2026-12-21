// Hot water cylinder prices. One source for the cylinder pages, the cylinder calculator, the central heating
// calculator and llms.txt wording.
// Owner's rule (20 Dec 2026): fitted price = retail price of the cylinder + fittings and pipe + £600 labour.
// Fittings: £150 on unvented, £100 on vented. Smart controls fitted with a cylinder: retail + £100.
// Retail = the HIGHER of at least two UK merchant prices inc VAT, checked live on 20 Dec 2026, rounded up to £5.
// Re-check every 3 months and update `retail` here; every price on the site follows.
export const LABOUR = 600;
export const FITTINGS = { unvented: 150, vented: 100 } as const;
export const SMART_LABOUR = 100;
export const CONVERSION_EXTRA = 400; // vented to unvented: loft tanks out, new discharge run outside (owner OK 20 Dec 2026)

const up5 = (n: number) => Math.ceil(n / 5) * 5;
export const gbp = (n: number) => '£' + n.toLocaleString('en-GB');

export type Cylinder = {
  id: string;
  brand: 'Gledhill' | 'OSO' | 'Mixergy';
  model: string;
  name: string; // full name for cards and AI answers
  kind: 'unvented' | 'vented' | 'smart';
  size: string;
  band: '150' | '210' | '300' | 'vented' | 'smart';
  retail: number; // highest checked retail, inc VAT
  sources: string; // where the retail price was checked
  warranty: string;
  price: number; // fitted, inc VAT
};

const mk = (c: Omit<Cylinder, 'price'>): Cylinder => ({
  ...c,
  price: up5(c.retail + (c.kind === 'vented' ? FITTINGS.vented : FITTINGS.unvented) + LABOUR),
});

export const CYLINDERS: Cylinder[] = [
  mk({ id: 'gl-150', brand: 'Gledhill', model: 'StainlessLite Plus', name: 'Gledhill StainlessLite Plus 150 litre', kind: 'unvented', size: '150 litres', band: '150',
    retail: 689.22, sources: 'PlumbNation £689.22, Electrical Deals Direct £641.78', warranty: '25 years on the tank, 2 years on parts' }),
  mk({ id: 'gl-210', brand: 'Gledhill', model: 'StainlessLite Plus', name: 'Gledhill StainlessLite Plus 210 litre', kind: 'unvented', size: '210 litres', band: '210',
    retail: 757.92, sources: 'PlumbNation £757.92, Electrical Deals Direct £713.92, City Plumbing £674.40', warranty: '25 years on the tank, 2 years on parts' }),
  mk({ id: 'gl-300', brand: 'Gledhill', model: 'StainlessLite Plus', name: 'Gledhill StainlessLite Plus 250 or 300 litre', kind: 'unvented', size: '250 or 300 litres', band: '300',
    retail: 899.41, sources: 'PlumbNation 250L £899.41 / 300L £877.20, Electrical Deals Direct 250L £758.03 / 300L £830.00', warranty: '25 years on the tank, 2 years on parts' }),
  mk({ id: 'oso-150', brand: 'OSO', model: 'Super Coil S2C', name: 'OSO Super Coil S2C 150 litre', kind: 'unvented', size: '150 litres', band: '150',
    retail: 1147.52, sources: 'Electrical Deals Direct £1,147.52, Pirate Heating £989.46', warranty: '25 years on the tank, 2 years on parts' }),
  mk({ id: 'oso-210', brand: 'OSO', model: 'Super Coil S2C', name: 'OSO Super Coil S2C 210 litre', kind: 'unvented', size: '210 litres', band: '210',
    retail: 1278.0, sources: 'Electrical Deals Direct £1,278.00, Pirate Heating £1,098.14', warranty: '25 years on the tank, 2 years on parts' }),
  mk({ id: 'oso-300', brand: 'OSO', model: 'Super Coil S2C', name: 'OSO Super Coil S2C 250 or 300 litre', kind: 'unvented', size: '250 or 300 litres', band: '300',
    retail: 1305.0, sources: 'City Plumbing 300L £1,305.00, Pirate Heating 300L £1,195.43 / 250L £1,168.51', warranty: '25 years on the tank, 2 years on parts' }),
  mk({ id: 'mixergy-120', brand: 'Mixergy', model: 'Mixergy X Direct', name: 'Mixergy X 120 litre smart electric cylinder', kind: 'smart', size: '120 litres', band: 'smart',
    retail: 1817.27, sources: 'BEE £1,817.27, Pirate Heating £1,694.18 (MX-120-ELE-550)', warranty: '25 years on the tank once registered and kept online, 3 years on parts' }),
  mk({ id: 'vented', brand: 'Gledhill', model: 'EnviroFoam copper', name: 'Gledhill EnviroFoam 117 litre copper cylinder (900 x 450mm)', kind: 'vented', size: '117 litres', band: 'vented',
    retail: 460.02, sources: 'City Plumbing £460.02, PlumbNation £418.00 (BIND22)', warranty: "Maker's warranty, registered for you" }),
];

export const cyl = (id: string) => CYLINDERS.find((c) => c.id === id)!;

export const SMART = [
  { id: 'hive', name: 'Hive heating and hot water thermostat', retail: 124.79, sources: 'City Plumbing £124.79, Toolstation £119.99' },
  { id: 'wiser', name: 'Drayton Wiser 2-channel kit (Kit 2)', retail: 165.0, sources: 'Toolstation £165.00, City Plumbing £164.99' },
].map((s) => ({ ...s, price: up5(s.retail + SMART_LABOUR) }));

export const IMMERSION = { vented: 175, unvented: 275 };
export const SERVICE = 120; // unvented cylinder yearly service
export const SERVICE_WITH_BOILER = 195; // boiler and cylinder serviced on one visit

// Headline numbers used in titles, intros and link cards.
export const FROM = {
  unvented: cyl('gl-150').price,
  oso: cyl('oso-150').price,
  vented: cyl('vented').price,
  conversion: cyl('gl-150').price + CONVERSION_EXTRA,
  smart: cyl('mixergy-120').price,
};

// Water hardness by area, mg/l as calcium carbonate (public water quality summaries, Dec 2026).
// OSO: limescale damage voids the warranty, softener recommended; its limit is 5 dH (its page also says 180 ppm).
// Gledhill / Benchmark: scale reducer and descaling above 200 ppm.
export type Area = 'liverpool' | 'wirral' | 'st-helens' | 'formby';
export const WATER: Record<Area, { label: string; hardness: string; oso: boolean; scale: boolean }> = {
  liverpool: { label: 'Liverpool', hardness: 'soft, about 45 to 75 mg/l', oso: true, scale: false },
  wirral: { label: 'the Wirral', hardness: 'moderately soft to slightly hard, about 90 to 125 mg/l', oso: false, scale: false },
  'st-helens': { label: 'St Helens', hardness: 'between about 80 and 190 mg/l, depending on the postcode', oso: false, scale: false },
  formby: { label: 'Formby', hardness: 'hard, about 250 mg/l', oso: false, scale: true },
};

// Full central heating system prices. One source for the calculator, the extras table and the page copy.
// Base prices are the price book bands, all inc VAT. Owner confirmed every figure in this file on 20 Dec 2026.
// Every band includes a Baxi 430 combi as standard; other boilers are priced as the difference between
// the fixed boiler packages in boilers.ts, so the two pages always agree.
import { boilers } from './boilers';
import { cyl } from './cylinders';

export const HOMES = [
  { id: 'two', label: '2-bed flat or house', short: '2-bed', price: 4495, rads: 6, days: 'About 3 days' },
  { id: 'three', label: '3-bed house', short: '3-bed', price: 5295, rads: 10, days: '3 to 5 days' },
  { id: 'four', label: '4-bed house', short: '4-bed', price: 6295, rads: 14, days: '5 to 7 days' },
];

// Each radiator over the number included in the band (price book: new radiator in a new position, from £325).
export const EXTRA_RAD = 325;

const base = boilers.find((b) => b.id === 'pk-landlord')!;
// Glow-worm Easicom 3 is a 24kW entry boiler for small homes, so it is not offered on full systems.
export const CH_BOILERS = boilers
  .filter((b) => b.id !== 'pk-entry')
  .map((b) => ({ id: b.id, short: b.short, warranty: b.warranty, add: b.priceNum - base.priceNum, standard: b.id === base.id }));

// Hot water: a combi is standard. A cylinder means a system boiler plus a Gledhill StainlessLite Plus unvented
// cylinder, at the fitted cylinder prices in cylinders.ts (owner's retail + fittings + labour rule), so both pages agree.
export const HOT_WATER = [
  { id: 'combi', label: 'Combi boiler', note: 'Hot water on demand, no tank. Best for one bathroom', add: 0 },
  { id: 'u150', label: 'Unvented cylinder, 150 litres', note: 'Two showers at once in a 2 to 3 bed home', add: cyl('gl-150').price },
  { id: 'u210', label: 'Unvented cylinder, 210 litres', note: 'Two bathrooms used together', add: cyl('gl-210').price },
  { id: 'u300', label: 'Unvented cylinder, 250 to 300 litres', note: 'Three bathrooms or a big family', add: cyl('gl-300').price },
];

// Things that change with the house and can only be priced honestly once we have seen it.
export const AT_SURVEY = [
  ['Boiler moved to a new place', 'The flue and gas run depend on the wall and the route'],
  ['Gas pipe from the meter made bigger', 'Some older homes have a pipe too small for a modern boiler'],
  ['Back boiler taken out', 'Depends on the fireplace and how the chimney is made safe'],
  ['Solid ground floors', 'Pipes are run in the walls or boxed in instead of under boards'],
  ['Designer or column radiators', 'Priced to the radiator you choose'],
];

export const gbp = (n: number) => '£' + n.toLocaleString('en-GB');

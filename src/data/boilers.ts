// The four fixed-price combi boiler packages. One source for every page that shows boiler prices.
// Prices agreed with the owner on 21 Dec 2026, built from a real landlord quote:
// Baxi 430 30kW, fully fitted with filter, smart control, CO alarm, system flush, inhibitor and gas safety certificate = £1,950.
// Owner OK'd showing the split (21 Dec 2026): fitting is the same £1,070 on every boiler; the boiler part is about merchant retail price.
export const FITTING = 1070;

export type Boiler = {
  id: string;
  tier: string;
  name: string;
  short: string;
  price: string;
  priceNum: number;
  size: string;
  warranty: string;
  best: string;
  points: string[];
  popular?: boolean;
  img?: string; // public/images/boilers/{img}-400/800.(jpg|webp), manufacturer product photos
};

export const boilers: Boiler[] = [
  {
    // Owner confirmed 21 Dec 2026: Easicom 3 24kW only, £1,650, 3-year standard Glow-worm guarantee (not myREWARDS).
    id: 'pk-entry', img: 'glow-worm-easicom-3', tier: 'Entry', name: 'Glow-worm Easicom 3 Combi', short: 'Glow-worm Easicom 3', price: '£1,650', priceNum: 1650,
    size: '24kW only', warranty: '3 years', best: 'Flats and small 1 to 2 bed homes with one bathroom',
    points: ['Our lowest fitted price', 'About 10 litres of hot water a minute', 'Made by Glow-worm, part of the Vaillant group'],
  },
  {
    id: 'pk-landlord', img: 'baxi-430-combi', tier: 'Landlord', name: 'Baxi 430 Combi', short: 'Baxi 430', price: '£1,950', priceNum: 1950,
    size: '30kW (24kW is £40 less)', warranty: '5 years', best: 'Rental homes, flats and small terraces',
    points: ['Reliable, simple and easy to service', 'Parts widely available, so repairs are quick', '30kW, so more hot water than the Easicom'],
  },
  {
    id: 'pk-value', img: 'ideal-logic-max-combi', tier: 'Value', name: 'Ideal Logic Max Combi', short: 'Ideal Logic Max', price: '£2,450', priceNum: 2450,
    size: '24kW, 30kW or 35kW', warranty: '10 years', best: 'Homeowners and landlords who want longer cover',
    points: ['Built in Hull', '10 years of cover, twice the Baxi 430', 'Popular with landlords for the long warranty'],
  },
  {
    id: 'pk-popular', img: 'worcester-greenstar-4000', tier: 'Most homes', popular: true, name: 'Worcester Bosch Greenstar 4000', short: 'Worcester Bosch 4000', price: '£2,450', priceNum: 2450,
    size: '25kW or 30kW', warranty: 'Up to 10 years', best: 'Most 2 to 4 bed homes',
    points: ['Top-rated brand in the 2025 Which? owner survey', 'Quiet, at 45dB', 'Ticks over gently on mild days, so it switches on and off less'],
  },
  {
    id: 'pk-premium', img: 'vaillant-ecotec-plus', tier: 'Premium', name: 'Vaillant ecoTEC plus', short: 'Vaillant ecoTEC plus', price: '£2,650', priceNum: 2650,
    size: '26kW or 32kW', warranty: 'Up to 10 years', best: 'Busier homes and two bathrooms',
    points: ['More hot water at each size', 'Quality German brand', 'Works with Vaillant smart controls'],
  },
];

export const BOILER_FROM = '£1,650';
export const BOILER_TO = '£2,650';
export const BOILER_COUNT = 'five';

// Price changes used by the instant price calculator (same figures as the "What can change the price?" tables).
export const BAXI_24_SAVING = 40;
export const NEXT_SIZE_UP = 200;
export const TANK_TO_COMBI = 695;
export const MOVES = [
  { id: 'same', label: 'Same place as the old one', add: 0 },
  { id: 'room', label: 'Moved within the same room', add: 450 },
  { id: 'floor', label: 'Moved to another room, same floor', add: 750 },
  { id: 'up', label: 'Moved to another floor, the loft or the garage', add: 850 },
];

// Published "from" prices and extras from Liverpool installers' own websites, checked 20 Dec 2026.
// Used, without naming anyone, in the "compare a cheaper quote" table.
export const MARKET = {
  fromLow: 1300, fromHigh: 1550,
  filterLow: 75, filterHigh: 125,
  smartLow: 150, smartHigh: 250,
  checked: 'December 2026',
};

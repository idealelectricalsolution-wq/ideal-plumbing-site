// Area boiler pages: /boilers-{slug}. One page per area covering new boilers, servicing and repairs,
// ordered by what that area searches for (Search Console, 90 days to 21 Dec 2026).
// Prices are the same as Liverpool (owner, 21 Dec 2026). Boiler prices come from ./boilers.
// Local facts come from our own area pages (emergency-plumber-*) and public sources. No invented jobs or reviews.
export const SVC = { service: 120, cp12: 100, combined: 199, cylinder: 120, cylinderWithBoiler: 195 };
export const REPAIR = { weekday: 120, evening: 150, bankHoliday: 180 };

export type BoilerArea = {
  slug: string;
  name: string;
  lead: 'install' | 'service';
  gsc: string; // baseline for the mid-January check
  title: string;
  description: string;
  h1: string;
  badge: string;
  intro: string;
  facts: [string, string][];
  homesTitle: string;
  homesLede: string;
  homes: { h: string; p: string }[];
  local: { id: string; h: string; answer: string; ps: string[]; toc: string };
  extra: { id: string; h: string; answer: string; ps: string[]; toc: string };
  serviceNote: string;
  repairNote: string;
  faqs: { q: string; a: string }[];
  areaServed: string[];
  emergency: string;
  reviews: string[];
};

export const BOILER_AREAS: BoilerArea[] = [
  {
    slug: 'huyton',
    name: 'Huyton',
    lead: 'install',
    gsc: '1,724 impressions, 0 clicks, position 21.9 (1,125 new boiler)',
    title: 'New Boiler Huyton | Fitted From £1,650 | Service £120 | Gas Safe',
    description: 'New boilers in Huyton and Roby from £1,650 fully fitted, inc VAT. Five fixed prices and a free survey from our Gas Safe team in Kirkby. Service £120, repairs from £120. Call 0151 558 0334.',
    h1: 'New Boilers in Huyton, Plus Servicing and Repairs',
    badge: 'Boilers in Huyton, Roby and L36',
    intro: 'Five fixed-price combi boilers for Huyton homes, from a Glow-worm Easicom 3 at £1,650 to a Vaillant ecoTEC plus at £2,650, fully fitted and including VAT. We are based in Kirkby, in the same Knowsley borough. A boiler service is £120. Repairs are from £120 for the first hour, with no call-out fee.',
    facts: [
      ['Area', 'All of Huyton and Roby (L36), Page Moss, Court Hey and Stockbridge Village (L28).'],
      ['Base', 'Our team works from 29 Park Road, Kirkby. The M57 gets us to Huyton in about 10 minutes.'],
    ],
    homesTitle: 'Which boiler suits your Huyton home?',
    homesLede: 'Most Huyton homes went up in the 1950s and 1960s, then were upgraded one by one after right to buy. So two houses on the same street can need different boilers.',
    homes: [
      { h: 'Ex-council semis, 1950s and 1960s', p: 'Most of Huyton. Three-bed semis with one bathroom. Many already have a combi, so the job is a like-for-like swap in one day. A 30kW combi such as the Baxi 430 or Worcester Bosch 4000 suits most of them. If yours still has tanks in the loft, changing to a combi is +£695.' },
      { h: 'Court Hey and Roby family homes', p: 'Bigger detached and semi-detached homes, often with two bathrooms. Two showers at once can be too much for one combi. We test your mains water flow at the survey. If it is low, a system boiler with an unvented cylinder is the better answer, and we are G3 qualified to fit one.' },
      { h: 'Knowsley Lane new builds', p: 'Homes built since about 2010, often with a combi still under the maker\'s warranty. Before you replace it, check the warranty. A fault on a young boiler is often a repair, not a new boiler, and we will tell you so.' },
      { h: 'Stockbridge Village and Page Moss rentals', p: 'Lots of rented homes. Landlords usually pick the Baxi 430 at £1,950 for 5 years of cover, or the Ideal Logic Max at £2,450 for 10 years. The gas safety certificate is issued on the day and is included in the price.' },
    ],
    local: {
      id: 'local', toc: 'Why a Knowsley team?',
      h: 'Why use a Knowsley team for a Huyton boiler?',
      answer: 'Because the people who fit it are the people who come back if it goes wrong. We are based in Kirkby, about 10 minutes from Huyton on the M57.',
      ps: [
        'Huyton is in Knowsley, not Liverpool, and so are we. The same team does the free survey, fits the boiler, services it each year and answers the phone if it breaks down. There is no call centre in between.',
        'Many of the other firms that show up for "new boiler Huyton" are directories or national installers who pass the job on. Ask any installer who will come out if your new boiler fails in the first winter, and how long it will take.',
      ],
    },
    serviceNote: 'Huyton has a lot of boilers fitted in the 2010s that are now out of warranty. A yearly service is the cheapest way to spot a worn part before it fails in January.',
    repairNote: 'We guarantee a 30 minute response across Huyton for a breakdown. If the boiler is old and the repair is big, we will give you the repair price and the new boiler price, so you can choose.',
    faqs: [
      { q: 'How much is a new boiler in Huyton?', a: 'From £1,650 for a Glow-worm Easicom 3 to £2,650 for a Vaillant ecoTEC plus, fully fitted and including VAT. The Baxi 430 is £1,950, and the Ideal Logic Max and Worcester Bosch 4000 are both £2,450. The prices are the same as in Liverpool.' },
      { q: 'Do you cover Roby, Page Moss and Stockbridge Village?', a: 'Yes. We cover all of Huyton and Roby in L36, Page Moss, Court Hey and Stockbridge Village in L28, at the same fixed prices.' },
      { q: 'I have tanks in the loft. Can I have a combi?', a: 'Usually, yes. Changing a tank system to a combi is +£695 on top of the boiler price. It takes out the loft tanks and the cylinder. If you have two bathrooms, we check your water flow first, because a system boiler may suit you better.' },
      { q: 'How fast can you fix a broken boiler in Huyton?', a: 'We guarantee a 30 minute response. The first hour is £120 on weekdays 9am to 4pm, £150 evenings and weekends and £180 on bank holidays, including finding the fault. There is no call-out fee.' },
      { q: 'How long does a new boiler take to fit?', a: 'A like-for-like combi swap is usually one day. A tank system to combi change, or a boiler move, is usually 2 to 3 days.' },
      { q: "Will a combi give me a better shower in Huyton?", a: "Usually, yes, because the hot water comes at mains pressure instead of from a loft tank. We measure your mains flow at the survey so you know before you buy." },
      { q: "Do I need a new boiler or just a repair?", a: "If the boiler is under about 10 years old and one part has failed, a repair is usually better value. Over 15 years old, with a big part needed, a new boiler often makes more sense. We give you both prices." },
    ],
    extra: {"id": "tanks", "toc": "Tanks to a combi", "h": "Changing a Huyton semi from tanks to a combi", "answer": "It costs +£695 on top of the boiler price and usually takes 2 days. The loft tanks and the hot water cylinder come out, and the combi heats water straight from the mains.", "ps": ["On day one we drain the system, take out the old boiler, cylinder and loft tanks, and run the new pipes. On day two we fit the combi, flush the radiators, fill and pressure test the system, and set up the smart control.", "You get the airing cupboard back, and there is no loft tank left to freeze or leak. Hot water comes at mains pressure, so showers are usually stronger.", "A combi only suits a home where one shower or tap runs at a time. Most Huyton semis with one bathroom are fine. We measure your mains flow at the survey, before you commit."]},
    areaServed: ['Huyton', 'Roby', 'Page Moss', 'Court Hey', 'Stockbridge Village', 'Knowsley'],
    emergency: '/emergency-plumber-huyton',
    reviews: ['Brendan C', 'Mark L', 'Greg W'],
  },
  {
    slug: 'garston',
    name: 'Garston',
    lead: 'service',
    gsc: '658 impressions, 0 clicks, position 17.7 (service 255, install 253, repair 150)',
    title: 'Boilers Garston L19 | Service £120 | New From £1,650 | Repairs',
    description: 'Boiler service in Garston for £120, repairs from £120 with no call-out fee, and new boilers from £1,650 fully fitted. Gas Safe team, all of L19. Call 0151 558 0334.',
    h1: 'Boiler Service, Repairs and New Boilers in Garston',
    badge: 'Boilers in Garston, Grassendale and L19',
    intro: 'A boiler service in Garston is £120, fixed price. Repairs are from £120 for the first hour, with no call-out fee. New combi boilers are from £1,650 to £2,650, fully fitted and including VAT. One Gas Safe team, led by James, for all three.',
    facts: [
      ['Area', 'Garston, Grassendale, Cressington, Aigburth borders, Allerton and Speke (L19, L24).'],
      ['Common job', 'Older heating systems with their first copper pipes, sludge and tired cylinders.'],
    ],
    homesTitle: 'What do Garston boilers usually need?',
    homesLede: 'Garston has Victorian terrace streets and a lot of 1950s and 1960s homes built for dock and factory workers. The heating in many of them is older than the boiler.',
    homes: [
      { h: 'Victorian terraces near the village', p: 'Narrow houses with the boiler in the kitchen or back bedroom. Most have had a combi for years. The usual job is a like-for-like swap in one day. A 24kW or 25kW combi is often enough for one bathroom.' },
      { h: '1950s and 1960s post-war homes', p: 'Many still have their first copper pipes and radiators. Sludge builds up over 60 years and kills new boilers early. Every new boiler we fit includes a flush of the whole system, inhibitor and a magnetic filter for that reason.' },
      { h: 'Homes still on a cylinder', p: 'Some L19 homes still have a hot water cylinder in the airing cupboard. You can keep it and fit a new system or regular boiler (priced at the survey), or change to a combi for +£695.' },
      { h: 'Newer regeneration homes', p: 'The newer homes from Garston\'s regeneration usually have a modern combi and plastic pipes. They mostly need a yearly service to keep the warranty valid.' },
    ],
    local: {
      id: 'local', toc: 'Old pipes and a new boiler',
      h: 'Will a new boiler cause leaks on old Garston pipes?',
      answer: 'It can show up weak joints that were already there. A modern combi runs a sealed system at about 1 to 1.5 bar, and some old open-vented systems never held pressure before.',
      ps: [
        'Before we fit a combi in an older home, we look at the pipes and radiator valves, and we pressure test the system once it is filled. Any joint that weeps is fixed before we leave.',
        'If the pipes are too far gone, we tell you at the free survey, not on the day. Sometimes replacing a few radiators or a run of pipe at the same time costs less than coming back later.',
      ],
    },
    serviceNote: 'Many Garston homes have older boilers and older systems. The service is where we spot sludge, a weak expansion vessel or a pressure that keeps dropping, before it stops the heating.',
    repairNote: 'We guarantee a 30 minute response across L19. Most faults that do not need a part are fixed in the first hour. If a part is needed, you get the price before we carry on.',
    faqs: [
      { q: 'How much is a boiler service in Garston?', a: '£120 including VAT, fixed price, with no call-out fee. A boiler service and a landlord gas safety certificate together are £199. An unvented cylinder service is £120.' },
      { q: 'How much is a boiler repair in Garston?', a: '£120 for the first hour on weekdays 9am to 4pm, including finding the fault. £150 evenings, nights and weekends, and £180 on bank holidays. No call-out fee. Parts are priced before we fit them.' },
      { q: 'How much is a new boiler in Garston?', a: 'From £1,650 for a Glow-worm Easicom 3 to £2,650 for a Vaillant ecoTEC plus, fully fitted and including VAT. The same prices as the rest of Liverpool.' },
      { q: 'Do you cover Grassendale, Cressington and Speke?', a: 'Yes. All of L19, plus Speke and Hunts Cross in L24 and L25, at the same prices.' },
      { q: 'Is it worth repairing my old boiler?', a: 'If it is under about 10 years old and one part has failed, usually yes. If it is over 15 years old, needs a big part, and parts are hard to get, a new boiler is often better value. We give you both prices and let you choose.' },
      { q: "How long does a boiler service take?", a: "About an hour for most boilers. We email the Benchmark record and the service report the same day." },
      { q: "Do you service all boiler makes?", a: "We service all the common gas boiler makes, including Baxi, Ideal, Worcester Bosch, Vaillant, Glow-worm and Viessmann. We do not service or repair back boilers." },
    ],
    extra: {"id": "checks", "toc": "What we check on older systems", "h": "What we check when servicing an older Garston system", "answer": "The same full service as any boiler, plus the parts that wear out on older heating systems. It is still £120.", "ps": ["On every service we check the gas pressure and burner, clean the condensate trap, test the flue gases with an analyser, and check every safety device. Then we fill in the Benchmark record.", "On older L19 systems we also check the expansion vessel charge, the pressure relief valve for drips outside, and the colour of the system water. Black water means sludge, and sludge is what blocks heat exchangers and kills pumps.", "If we find sludge, we tell you and give you a price to clean it, but we do not do it unasked. If there is a magnetic filter, we clean it as part of the service."]},
    areaServed: ['Garston', 'Grassendale', 'Cressington', 'Aigburth', 'Allerton', 'Speke', 'Hunts Cross'],
    emergency: '/emergency-plumber-garston',
    reviews: ['David H', 'Peter H', 'Sara R'],
  },
  {
    slug: 'aintree',
    name: 'Aintree',
    lead: 'install',
    gsc: '416 impressions, 0 clicks, position 17.0 (install 224)',
    title: 'New Boiler Aintree | Fitted From £1,650 | Service £120 | Gas Safe',
    description: 'New boilers in Aintree, L9 and L10, from £1,650 fully fitted, inc VAT. Five fixed prices, free survey, Gas Safe engineers. Boiler service £120, repairs from £120. Call 0151 558 0334.',
    h1: 'New Boilers in Aintree, Plus Servicing and Repairs',
    badge: 'Boilers in Aintree, L9 and L10',
    intro: 'Five fixed-price combi boilers for Aintree homes, from £1,650 to £2,650, fully fitted and including VAT. Most Aintree semis take a one-day combi swap. Boiler service £120. Repairs from £120 for the first hour, no call-out fee.',
    facts: [
      ['Area', 'Aintree Village, Old Roan, Orrell Park and the streets around the racecourse (L9, L10).'],
      ['Council', 'Aintree is in Sefton, not Liverpool. The prices are the same either side.'],
    ],
    homesTitle: 'Which boiler suits your Aintree home?',
    homesLede: 'Aintree is mostly semi-detached homes, with newer estates in L10 and older terraces near the station.',
    homes: [
      { h: 'Post-war semis, L9 and L10', p: 'The bulk of Aintree, on streets like Sefton Drive, Aintree Lane and off Ormskirk Road. The heating has usually been replaced two or three times. Most have a combi now, so a new one is a one-day swap. The Worcester Bosch 4000 at £2,450 is the most popular choice for a three-bed.' },
      { h: '1970s and 1980s estates', p: 'Many still have a system or regular boiler with a cylinder in the airing cupboard. You can keep that setup, or change to a combi for +£695 and free up the cupboard. With two bathrooms, we check your water flow before recommending a combi.' },
      { h: 'Terraces near the station', p: 'Older Victorian terraces with the boiler in the kitchen. Smaller homes with one bathroom suit a 24kW combi, so the Glow-worm Easicom 3 at £1,650 or the Baxi 430 at £1,950 is usually enough.' },
      { h: 'Newer infill homes', p: 'Modern combis, often still under the maker\'s warranty. Keep it serviced every year, or the warranty can lapse.' },
    ],
    local: {
      id: 'local', toc: 'Booking around race days',
      h: 'Booking a boiler install near the racecourse',
      answer: 'If you live close to Aintree Racecourse, avoid booking the install for a Grand National festival day in April. The roads around the course get very busy, and our van and your new boiler need to get to you.',
      ps: [
        'Any other day is fine. A like-for-like combi swap usually takes one day, so the heating and hot water are back on by the evening.',
        'Aintree is in Sefton Council\'s area. That does not change anything about the boiler. The rules for gas work are national, and the Building Control notice for a new boiler is filed by us through Gas Safe Register.',
      ],
    },
    serviceNote: 'A yearly service keeps the maker\'s warranty valid. Most boiler warranties need a service every 12 months and the Benchmark record filled in, which we do on the day.',
    repairNote: 'We guarantee a 30 minute response across L9 and L10. If the boiler is out of warranty and the repair is big, you get the repair price and the new boiler price side by side.',
    faqs: [
      { q: 'How much is a new boiler in Aintree?', a: 'From £1,650 for a Glow-worm Easicom 3 to £2,650 for a Vaillant ecoTEC plus, fully fitted and including VAT. Baxi 430 £1,950, Ideal Logic Max £2,450, Worcester Bosch 4000 £2,450.' },
      { q: 'Do you work in Sefton, or only Liverpool?', a: 'Both. Aintree, Old Roan and Orrell Park are covered at the same prices as Liverpool.' },
      { q: 'Can I swap my airing cupboard cylinder for a combi?', a: 'Yes, in most homes with one bathroom. Changing a tank system to a combi is +£695 on top of the boiler price, and usually takes 2 days.' },
      { q: 'How much is a boiler service in Aintree?', a: '£120 including VAT. A service and a landlord gas safety certificate together are £199.' },
      { q: 'What if my boiler breaks down?', a: 'Call us. We guarantee a 30 minute response. The first hour is £120 on weekdays, £150 evenings and weekends and £180 on bank holidays, including finding the fault. No call-out fee.' },
      { q: "Can you move my boiler into the loft?", a: "Yes. Moving a boiler to another floor, the loft or the garage is +£850. A loft boiler needs a fixed ladder, boarding and a light, which we check at the survey." },
      { q: "Which boiler do most Aintree customers choose?", a: "For a three-bed semi, the Worcester Bosch 4000 at £2,450. Landlords usually choose the Baxi 430 at £1,950." },
    ],
    extra: {"id": "example", "toc": "A typical Aintree semi", "h": "What would a new boiler cost for a typical Aintree semi?", "answer": "For a three-bed semi with one bathroom and a combi in the kitchen, most people choose the Worcester Bosch 4000 30kW at £2,450, fully fitted. The lowest-price option that still suits is the Baxi 430 30kW at £1,950.", "ps": ["That price includes taking the old boiler away, fitting the new one in the same place, a smart control, a magnetic filter, a flush of the radiators, a carbon monoxide alarm and the gas safety certificate. It is usually done in one day.", "If the boiler is moving, for example from the kitchen to a cupboard upstairs, it is +£450 in the same room, +£750 to another room and +£850 to another floor or the loft.", "If the house still has a cylinder in the airing cupboard and you want a combi, add £695."]},
    areaServed: ['Aintree', 'Old Roan', 'Orrell Park', 'Netherton', 'Sefton'],
    emergency: '/emergency-plumber-aintree',
    reviews: ['Edward M', 'Frank B', 'Joe M'],
  },
  {
    slug: 'bootle',
    name: 'Bootle',
    lead: 'install',
    gsc: '424 impressions, 0 clicks, position 23.8 (install 234)',
    title: 'New Boiler Bootle | Fitted From £1,650 | Landlords | Gas Safe',
    description: 'New boilers in Bootle, L20 and L21, from £1,650 fully fitted, inc VAT, gas safety certificate included. Landlord and flat boilers, service £120, repairs from £120. Call 0151 558 0334.',
    h1: 'New Boilers in Bootle, Plus Servicing and Repairs',
    badge: 'Boilers in Bootle, L20 and L21',
    intro: 'Five fixed-price combi boilers for Bootle homes and flats, from £1,650 to £2,650, fully fitted and including VAT, with the gas safety certificate included. Built for owners and private landlords. Boiler service £120. Repairs from £120 for the first hour.',
    facts: [
      ['Area', 'Bootle, Orrell, Linacre, Derby Park, Seaforth and Litherland (L20, L21), Netherton (L30).'],
      ['Renting?', 'Housing association tenants should call their landlord first. See below.'],
    ],
    homesTitle: 'Which boiler suits your Bootle home?',
    homesLede: 'Bootle has Victorian terraces, many split into flats, and a lot of post-war housing. Much of it is rented.',
    homes: [
      { h: 'Victorian terraces', p: 'Usually a combi in the kitchen or back room. A one-day like-for-like swap. With one bathroom, the Baxi 430 at £1,950 gives plenty of hot water.' },
      { h: 'Terraces split into flats', p: 'Each flat usually has its own small combi. The Glow-worm Easicom 3 at £1,650 suits a one or two bed flat. The flue has to clear windows and doors by set distances, so we check the route at the survey. A flue that has to go up through the roof is priced then.' },
      { h: 'Post-war homes', p: 'Many still have their first copper pipes. Every new boiler includes a full flush, inhibitor and a magnetic filter, so old sludge does not damage the new one.' },
      { h: 'Homes still on tanks', p: 'If you have a cold water tank in the loft, changing to a combi is +£695. It frees up the airing cupboard and stops the loft tank freezing.' },
    ],
    local: {
      id: 'landlords', toc: 'Landlords and tenants',
      h: 'New boilers for Bootle landlords and tenants',
      answer: 'If you rent from a housing association, such as Cobalt Housing or Plus Dane, your landlord is responsible for the boiler. Report the fault to them first. We work for owners and private landlords.',
      ps: [
        'Private landlords in L20 and L21 usually pick the Baxi 430 at £1,950, for 5 years of maker\'s cover, or the Ideal Logic Max at £2,450, for 10 years. Both include the gas safety certificate on the day, so the property is covered from the start.',
        'After that, the certificate is needed every 12 months. A boiler service and gas safety certificate together are £199. We can arrange access with you or with your tenant, and a combi swap is usually done in one day.',
      ],
    },
    serviceNote: 'For a rented home, book the service and gas safety certificate together for £199. It keeps the boiler warranty valid and meets the yearly legal check in one visit.',
    repairNote: 'We cover Bootle rentals 24/7, with a 30 minute response. If you are a landlord, we send you a written note of what we found and fixed.',
    faqs: [
      { q: 'How much is a new boiler in Bootle?', a: 'From £1,650 for a Glow-worm Easicom 3 to £2,650 for a Vaillant ecoTEC plus, fully fitted and including VAT, with the gas safety certificate included.' },
      { q: 'I rent from a housing association. Can you fix my boiler?', a: 'Report it to your landlord first, such as Cobalt Housing or Plus Dane. They are responsible for the boiler and have their own engineers. We work for owners and private landlords.' },
      { q: 'What is the best boiler for a flat in Bootle?', a: 'For a one or two bed flat with one bathroom, the Glow-worm Easicom 3 at £1,650 is usually enough. If you want longer cover, the Baxi 430 at £1,950 has 5 years.' },
      { q: 'How much is a landlord gas safety certificate in Bootle?', a: '£100 for up to two gas appliances. With a boiler service in the same visit, £199.' },
      { q: 'Do you cover Seaforth, Litherland and Netherton?', a: 'Yes. All of L20, L21 and L30, at the same prices as Liverpool.' },
      { q: "Is the gas safety certificate included with a new boiler?", a: "Yes. We issue it when the boiler is commissioned, so a rented home is covered from the day the boiler is fitted. After that it is needed every 12 months." },
      { q: "Can you fit a boiler in a top-floor flat in Bootle?", a: "Yes. If the flue cannot go out through a wall, a vertical flue through the roof may be needed. We price that at the free survey." },
    ],
    extra: {"id": "flues", "toc": "Flues in flats and terraces", "h": "Where can the flue go in a Bootle flat or terrace?", "answer": "The flue must be set distances from windows, doors, air bricks and boundaries. These come from the boiler maker's instructions and British Standards. We check the route at the free survey.", "ps": ["In most terraces the flue goes straight out through the back wall, next to the boiler. That is the simplest and cheapest route, and it is included in the price.", "In flats, the boiler is often in a cupboard away from an outside wall, or the wall faces a narrow passage or a neighbour's window. Then we use a longer flue run, a plume kit to move the steam away, or a vertical flue through the roof. A vertical flue is priced at the survey.", "If you are a landlord with several flats in one building, tell us. We can survey them on one visit."]},
    areaServed: ['Bootle', 'Orrell', 'Linacre', 'Seaforth', 'Litherland', 'Netherton', 'Sefton'],
    emergency: '/emergency-plumber-bootle',
    reviews: ['Chris C', 'Roger D', 'Tonia K'],
  },
  {
    slug: 'knowsley',
    name: 'Knowsley',
    lead: 'service',
    gsc: '343 impressions, 0 clicks, position 15.3 (service 162, repair 110)',
    title: 'Boiler Service & Repairs Knowsley | £120 | New From £1,650',
    description: 'Boiler service across Knowsley for £120, repairs from £120 with no call-out fee, new boilers from £1,650. Based in Kirkby. Kirkby, Huyton, Prescot, Whiston, Halewood. Call 0151 558 0334.',
    h1: 'Boiler Service and Repairs in Knowsley',
    badge: 'Boilers across Knowsley, based in Kirkby',
    intro: 'We are a Gas Safe team based in Kirkby, so Knowsley is our home patch. A boiler service is £120, fixed price. Repairs are from £120 for the first hour, with no call-out fee. New boilers are from £1,650 fully fitted.',
    facts: [
      ['Area', 'Kirkby (L32, L33), Huyton (L36), Prescot (L34), Whiston (L35), Halewood (L26), Stockbridge Village (L28).'],
      ['Base', '29 Park Road, Kirkby, L32 2AL.'],
    ],
    homesTitle: 'What we see on Knowsley boilers',
    homesLede: 'Most of Knowsley was built or rebuilt after the war, and a lot of it was council housing that is now privately owned. That shapes the boilers we find.',
    homes: [
      { h: 'Kirkby, our home patch', p: 'Much of Kirkby is former council stock from the 1950s and 1960s, now privately owned. Each home was upgraded at a different time, so we find everything from 2020 combis to 1990s regular boilers with tanks.' },
      { h: 'Prescot and Whiston', p: 'Older terraces near the town centre and post-war semis around them. Low pressure and a boiler that keeps needing topping up are common call-outs. Often it is a leaking valve or a worn expansion vessel, not the boiler.' },
      { h: 'Halewood', p: 'Mostly 1960s and 1970s estates, with a lot of system boilers and airing cupboard cylinders. If yours is unvented, it needs its own yearly service too, £120, or £195 with the boiler on one visit.' },
      { h: 'Huyton and Stockbridge Village', p: 'A real mix of owner-occupied and rented homes. Landlords usually book the service and gas safety certificate together for £199.' },
    ],
    local: {
      id: 'council-checks', toc: 'Knowsley Council boiler checks',
      h: 'Can I get a free boiler check from Knowsley Council?',
      answer: 'Possibly. Knowsley Council offers free boiler checks to some owner-occupiers, with repairs to the gas boiler of up to £500 where the check finds a problem. Check the council\'s website to see if you qualify.',
      ps: [
        'If you qualify, use it. It is a good scheme. We are not part of it and we do not arrange it.',
        'If you do not qualify, or you rent the property out, our yearly service is £120, fixed price, and a repair is £120 for the first hour.',
      ],
    },
    serviceNote: 'Because we are based in Kirkby, Knowsley services are often booked for the same week. Tell us when you call if the boiler is already showing a fault, so we bring the right parts.',
    repairNote: 'Kirkby is our base, so most of Knowsley is a short drive. We guarantee a 30 minute response across the borough.',
    faqs: [
      { q: 'How much is a boiler service in Knowsley?', a: '£120 including VAT, fixed price, with no call-out fee. A service and landlord gas safety certificate together are £199.' },
      { q: 'How much is a boiler repair in Knowsley?', a: '£120 for the first hour on weekdays 9am to 4pm, including finding the fault. £150 evenings, nights and weekends, £180 on bank holidays. No call-out fee.' },
      { q: 'Does Knowsley Council do free boiler checks?', a: 'Knowsley Council offers free boiler checks to some owner-occupiers, with repairs up to £500 if needed. See the council\'s website to check if you qualify. We are not part of the scheme.' },
      { q: 'Which parts of Knowsley do you cover?', a: 'All of it: Kirkby, Huyton, Prescot, Whiston, Halewood, Knowsley village, Cronton and Stockbridge Village. We are based at 29 Park Road, Kirkby.' },
      { q: 'How much is a new boiler in Knowsley?', a: 'From £1,650 for a Glow-worm Easicom 3 to £2,650 for a Vaillant ecoTEC plus, fully fitted and including VAT.' },
      { q: "Why does my boiler keep losing pressure?", a: "Usually a small leak on a radiator or valve, a failed expansion vessel, or a pressure relief valve letting by. We find which one in the first hour, £120 on weekdays." },
      { q: "Can I top up my boiler pressure myself?", a: "Yes, using the filling loop and the boiler's instructions, to about 1 to 1.5 bar when cold. If it keeps dropping, call us." },
    ],
    extra: {"id": "pressure", "toc": "Boiler losing pressure", "h": "Boiler keeps losing pressure? What to check first", "answer": "Look at the pressure gauge on the boiler. With the heating off and cold, it should read about 1 to 1.5 bar. If it keeps falling below 1 bar, water is escaping somewhere.", "ps": ["First, look for drips under radiators, valves and the boiler. Then check outside for a small copper pipe dripping from the wall near the boiler. That is the pressure relief pipe. If it drips, the boiler may be over-pressurising, often because of a failed expansion vessel.", "You can top the pressure up yourself using the filling loop, following the boiler's instructions. If you need to do it more than once a month, book a repair. It is £120 for the first hour on weekdays.", "Never open the boiler case yourself. Only a Gas Safe registered engineer should work inside a gas boiler."]},
    areaServed: ['Knowsley', 'Kirkby', 'Huyton', 'Prescot', 'Whiston', 'Halewood', 'Stockbridge Village', 'Cronton'],
    emergency: '/emergency-plumber-kirkby',
    reviews: ['James G', 'Stephen D', 'Jonathon W'],
  },
  {
    slug: 'maghull',
    name: 'Maghull',
    lead: 'service',
    gsc: '208 impressions, 0 clicks, position 19.4 (service 99, install 109)',
    title: 'Boilers Maghull L31 | Service £120 | New From £1,650 | Gas Safe',
    description: 'Boiler service in Maghull for £120, new boilers from £1,650 fully fitted, repairs from £120. System boilers and cylinders too. Next door to our Kirkby base. Call 0151 558 0334.',
    h1: 'Boiler Service, New Boilers and Repairs in Maghull',
    badge: 'Boilers in Maghull, Lydiate and Melling',
    intro: 'A boiler service in Maghull is £120, fixed price. New combi boilers are from £1,650 to £2,650, fully fitted and including VAT. Many Maghull homes have a system boiler and a cylinder, and we service and replace those too. We are next door in Kirkby.',
    facts: [
      ['Area', 'Maghull, Lydiate, Melling and the rest of L31.'],
      ['Base', 'Kirkby, the next postcode south. A short run via the A59 or Switch Island.'],
    ],
    homesTitle: 'Which boiler suits your Maghull home?',
    homesLede: 'Most of Maghull is 1970s and 1980s semis and detached homes, and many still have a system boiler with a hot water cylinder.',
    homes: [
      { h: 'System boiler and a cylinder', p: 'The most common setup in L31. You have three choices: keep it and fit a new system boiler (priced at the survey), change to a combi for +£695, or keep the cylinder and upgrade it. See our hot water cylinder prices.' },
      { h: 'Two bathrooms', p: 'Many Maghull homes have an en-suite. If two showers often run at once, a combi may not keep up. We test your mains flow at the survey. If it is good, the Vaillant ecoTEC plus at £2,650 gives the most hot water of our five.' },
      { h: 'Homes already on a combi', p: 'A like-for-like swap, usually in one day. The Worcester Bosch 4000 at £2,450 is the most popular choice for a three or four bed.' },
      { h: 'Lydiate and Melling', p: 'Larger detached homes and older cottages. Some have long pipe runs or a boiler in a garage or utility. Moving a boiler to another room is +£750.' },
    ],
    local: {
      id: 'system', toc: 'System boiler or combi?',
      h: 'Should I keep my system boiler or change to a combi?',
      answer: 'Keep the system boiler if you have two bathrooms, low mains flow, or a cylinder that is in good condition. Change to a combi if you have one bathroom and want the airing cupboard back.',
      ps: [
        'A combi heats water as you use it, so it only supplies one shower well at a time. A system boiler stores hot water in a cylinder, so two showers can run together. Many Maghull families with an en-suite are better off with a system boiler.',
        'If you have an unvented cylinder, it needs its own yearly service. We do both on one visit for £195. Our engineers are G3 qualified for unvented cylinders.',
      ],
    },
    serviceNote: 'If you have an unvented cylinder as well as the boiler, book both together for £195, instead of £240 separately.',
    repairNote: 'Maghull is the next postcode to our Kirkby base. We guarantee a 30 minute response across L31.',
    faqs: [
      { q: 'How much is a boiler service in Maghull?', a: '£120 including VAT, fixed price. With an unvented cylinder service on the same visit, £195. With a landlord gas safety certificate, £199.' },
      { q: 'How much is a new boiler in Maghull?', a: 'Combi boilers from £1,650 for a Glow-worm Easicom 3 to £2,650 for a Vaillant ecoTEC plus, fully fitted and including VAT. System boilers are priced at a free survey.' },
      { q: 'Can I swap my system boiler for a combi?', a: 'Yes, if you have one bathroom and good mains flow. It is +£695 on top of the combi price, and usually takes 2 days. With two bathrooms, we usually advise keeping a system boiler.' },
      { q: 'Do you cover Lydiate and Melling?', a: 'Yes. All of L31, including Lydiate and Melling, at the same prices.' },
      { q: 'How much is a boiler repair in Maghull?', a: '£120 for the first hour on weekdays 9am to 4pm, including finding the fault. £150 evenings and weekends, £180 bank holidays. No call-out fee.' },
      { q: "How do I know if my cylinder is unvented?", a: "An unvented cylinder has no cold water tank in the loft, and usually has a small expansion vessel and valves on the pipes next to it. Most are white or blue and labelled \"unvented\". If you are not sure, send us a photo." },
      { q: "Does my unvented cylinder need a yearly service?", a: "Yes. Cylinder makers ask for one each year, by a G3 qualified engineer, to keep the warranty valid. It is £120, or £195 with your boiler service." },
    ],
    extra: {"id": "cylinder-service", "toc": "Servicing a boiler and cylinder", "h": "Servicing a system boiler and an unvented cylinder together", "answer": "We service both on one visit for £195. An unvented cylinder needs its own yearly check, by an engineer with a G3 qualification.", "ps": ["On the boiler we do the full service: gas pressure, burner, condensate trap, flue gas analysis and safety devices.", "On the unvented cylinder we test the temperature and pressure relief valve and the expansion relief valve, check and re-charge the expansion vessel, check the incoming pressure reducing valve, and look at the discharge pipe and tundish.", "Most cylinder makers ask for this every year to keep the tank warranty valid. All our engineers are G3 qualified."]},
    areaServed: ['Maghull', 'Lydiate', 'Melling', 'Sefton'],
    emergency: '/emergency-plumber-maghull',
    reviews: ['Ellie J', 'Meghann S', 'Brendan C'],
  },
  {
    slug: 'heswall',
    name: 'Heswall',
    lead: 'install',
    gsc: 'West Wirral villages on /boiler-installation-wirral, 90 days to 21 Dec 2026: about 2,950 impressions, 0 clicks, position about 30 (Thurstaston 517, Frankby 464, Heswall 434, Greasby 350, Caldy 340, Pensby 311, Meols 287, West Kirby 168, Hoylake 61, Irby 20)',
    title: 'New Boiler Heswall & West Wirral | Fitted From £1,650 | Gas Safe',
    description: 'New boilers in Heswall, West Kirby, Caldy, Greasby, Pensby and Irby from £1,650 fully fitted, inc VAT. Combi, system and regular boilers, free survey, G3 qualified. Service £120. Call 0151 558 0334.',
    h1: 'New Boilers in Heswall and West Wirral',
    badge: 'Heswall, West Kirby, Caldy, Greasby, Pensby',
    intro: 'Five fixed-price combi boilers for west Wirral homes, from a Glow-worm Easicom 3 at £1,650 to a Vaillant ecoTEC plus at £2,650, fully fitted and including VAT. Bigger homes often need a system or regular boiler with a hot water cylinder instead, and we price those at a free survey. A boiler service is £120.',
    facts: [
      ['Area', 'Heswall CH60, Pensby, Irby, Thingwall and Thurstaston CH61, Greasby CH49, West Kirby, Caldy and Frankby CH48, Hoylake and Meols CH47.'],
      ['Base', 'Our team works from 29 Park Road, Kirkby. West Wirral is about 35 to 40 minutes away through the tunnel and along the M53.'],
    ],
    homesTitle: 'Which boiler suits your west Wirral home?',
    homesLede: 'West Wirral has more large detached homes than most of Merseyside, and many of them have more than one bathroom. That changes which boiler is right.',
    homes: [
      { h: 'Large detached homes in Heswall and Caldy', p: 'Four and five bedrooms, two or three bathrooms, often with a hot water cylinder already. One combi cannot run two showers well. A system boiler with an unvented cylinder, or a large regular boiler, usually suits these homes better. We size it at the free survey and give you a written fixed price.' },
      { h: 'Bungalows in Pensby, Irby and Greasby', p: 'Lots of post-war bungalows and dormer bungalows, usually with one bathroom. These suit a combi well. If the boiler is in the loft or a cupboard that is hard to reach, we say so at the survey, and moving it is priced before we start.' },
      { h: 'Semis and family homes in Greasby and West Kirby', p: 'Three-bed semis and detached family homes. If you have one bathroom, a 30kW combi such as the Baxi 430 or Worcester Bosch 4000 is the usual choice. If you still have tanks in the loft, changing to a combi is +£695.' },
      { h: 'Period homes near the coast in Hoylake and West Kirby', p: 'Victorian and Edwardian houses near the shore. Salt air is hard on outside metal, so we check the flue terminal at the survey. We also check where the condensate pipe runs outside, because a frozen condensate pipe is the most common reason a boiler stops in a cold snap.' },
    ],
    local: {
      id: 'local', toc: 'Regular or system boiler?',
      h: 'Keeping a cylinder: regular boiler or system boiler?',
      answer: 'If your home already has a hot water cylinder and you want to keep it, you can stay with a regular boiler or change to a system boiler. Which is better depends on whether you also want to get rid of the tanks in the loft.',
      ps: [
        'A regular boiler, also called a heat-only or conventional boiler, works with a cold water tank and a feed tank in the loft and a vented cylinder. Replacing it like-for-like is the simplest job, and it keeps the gravity-fed hot water you have now.',
        'A system boiler has the pump and expansion vessel built in, so the feed tank in the loft can go. Paired with an unvented cylinder, the cold water tank goes too, and hot water comes at mains pressure, which means stronger showers in every bathroom. All our engineers are G3 qualified to fit unvented cylinders.',
        'We check your mains pressure and flow at the free survey. If the flow is too low for an unvented cylinder, we tell you before you commit, and a regular boiler is the safer choice.',
      ],
    },
    extra: {"id": "survey", "toc": "What the survey checks", "h": "What the free survey checks in a bigger home", "answer": "It takes about 45 minutes. We work out the heat your home needs, test your water, and look at where the boiler, flue and cylinder can go. Then you get a written fixed price.", "ps": ["We count the radiators and rooms to size the boiler. A bigger boiler than you need costs more to buy and runs less efficiently, so we do not oversize.", "We measure your mains pressure and flow at the kitchen tap. That tells us whether a combi or an unvented cylinder will give you a good shower upstairs.", "We look at the flue route, the gas pipe size from the meter, and where the condensate pipe can drain. In larger homes the gas pipe sometimes needs upgrading for a bigger boiler, and if so it is on your written price, not added on the day."]},
    serviceNote: 'If you have a system boiler with an unvented cylinder, both need a yearly service. We do the two together on one visit for £195.',
    repairNote: 'West Wirral is 35 to 40 minutes from our base, and we tell you that honestly when you call. If the boiler is old and the repair is big, we give you the repair price and the new boiler price, so you can choose.',
    faqs: [
      { q: 'How much is a new boiler in Heswall?', a: 'A new combi is from £1,650 for a Glow-worm Easicom 3 to £2,650 for a Vaillant ecoTEC plus, fully fitted and including VAT. The Baxi 430 is £1,950, and the Ideal Logic Max and Worcester Bosch 4000 are both £2,450. System and regular boilers with a cylinder are priced at a free survey.' },
      { q: 'Do you cover West Kirby, Caldy, Greasby, Pensby and Irby?', a: 'Yes. We cover Heswall, Pensby, Irby, Thingwall, Thurstaston, Greasby, Frankby, West Kirby, Caldy, Hoylake and Meols, at the same prices as Liverpool.' },
      { q: 'Do you fit regular boilers in Thurstaston and Heswall?', a: 'Yes. We replace regular (heat-only) boilers like-for-like, or change them to a system boiler with an unvented cylinder. Both are priced at a free survey, because the cylinder and pipework differ from house to house.' },
      { q: 'I have two bathrooms. Can I have a combi?', a: 'Sometimes, but two showers at once can be too much for one combi. We measure your mains flow at the survey. If it is not enough, a system boiler with an unvented cylinder is the better answer.' },
      { q: 'How fast can you get to a broken boiler in west Wirral?', a: 'Usually 35 to 40 minutes from our base in Kirkby. The first hour is £120 on weekdays 9am to 4pm, £150 evenings and weekends and £180 on bank holidays, including finding the fault. There is no call-out fee.' },
      { q: 'Do you charge more for the Wirral?', a: 'No. Boiler prices, service and repair rates are the same as in Liverpool. There is no extra charge for the distance.' },
      { q: 'How long does a new boiler take to fit?', a: 'A like-for-like combi swap is usually one day. A change from tanks to a combi, or a new system boiler with an unvented cylinder, is usually 2 to 3 days.' },
    ],
    areaServed: ['Heswall', 'Pensby', 'Irby', 'Thingwall', 'Thurstaston', 'Greasby', 'Frankby', 'West Kirby', 'Caldy', 'Hoylake', 'Meols', 'Wirral'],
    emergency: '/emergency-plumber-wirral',
    reviews: ['Roger D', 'Edward M', 'Amanda'],
  },
];

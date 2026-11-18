export const ASSETS = {
  logo: '/assets/aistudio/footer-logo_028ab900.png',
  heroHimalaya: '/src/assets/images/hero_himalaya_trek_1794985293504.jpg',
  ladakhBiking: '/src/assets/images/ladakh_spiti_biking_1794985294170.jpg',
  kashmirLake: '/src/assets/images/kashmir_alpine_lake_1794985294060.jpg',
  kedarnathValley: '/src/assets/images/kedarnath_temple_valley_1794985295038.jpg',
  jaisalmerDesert: '/src/assets/images/rajasthan_jaisalmer_desert_1794985295878.jpg',
  thailandCoast: '/src/assets/images/thailand_kerala_coast_1794985296466.jpg',
};

export type ListingType = 'treks' | 'tours' | 'activities';

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface Trip {
  slug: string;
  title: string;
  price: number;
  duration: string;
  days: number;
  location: string;
  region: string;
  listings: ListingType[];
  categories: string[];
  summerSpecial?: boolean;
  bestSeller?: boolean;
  difficulty: 'Easy' | 'Easy to Moderate' | 'Moderate' | 'Challenging';
  altitude?: string;
  image: string;
  gallery: string[];
  summary: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  batches: string[];
  itinerary: ItineraryDay[];
}

export const TRIPS: Trip[] = [
  {
    slug: 'manali-kasol-thrill-blazers-way',
    title: 'MANALI – KASOL THRILL BLAZERS WAY',
    price: 13999,
    duration: '10 Days',
    days: 10,
    location: 'Manali, Himachal Pradesh, India',
    region: 'Himachal Pradesh',
    listings: ['treks'],
    categories: ['summer-treks', 'winter-treks'],
    bestSeller: true,
    difficulty: 'Easy to Moderate',
    altitude: '13,050 ft',
    image: ASSETS.heroHimalaya,
    gallery: [ASSETS.heroHimalaya, ASSETS.kashmirLake, ASSETS.ladakhBiking],
    summary:
      'Our signature Himalayan journey combining cedar-lined Manali trails, Solang Valley adventure sports, riverside camping in Kasol, and bonfire evenings curated the Thrill Blazers way.',
    highlights: [
      'Guided snow & ridge trek led by certified mountaineering instructors',
      'Solang Valley & Atal Tunnel scenic high-altitude excursion',
      'Parvati Valley walk through Kasol, Chalal & Manikaran Sahib',
      'Curated theme evenings, bonfire games, and local Himachali cuisine',
    ],
    inclusions: [
      'Accommodation in verified mountain camps and hotels on sharing basis',
      'Nutritious vegetarian breakfast and dinner throughout the itinerary',
      'Certified Thrill Blazers trek leader, local guides, and medical kit',
      'Internal surface transfers across Manali, Solang, and Kasol',
      'Permits, forest entry fees, and bonfire social sessions',
    ],
    exclusions: [
      '5% GST and personal expenses',
      'Optional adventure activities not specified in the batch plan',
      'Personal trekking gear (rentable via adventure partner Decathlon)',
      'Meals during transit on trains/flights',
    ],
    batches: ['14 Dec 2026', '26 Dec 2026', '12 Jan 2027', '18 Mar 2027'],
    itinerary: [
      { day: 1, title: 'Departure & Overnight Journey', description: 'Assemble with the Thrill Blazers batch and begin overnight transit toward Delhi/Chandigarh.' },
      { day: 2, title: 'Arrival in Delhi & Drive to Manali', description: 'Board comfortable mountain coaches for the scenic overnight drive along the Beas River valley.' },
      { day: 3, title: 'Manali Base Camp & Acclimatization Walk', description: 'Check into base camp, orientation briefing by Head Instructor, local Hadimba & Old Manali walk.' },
      { day: 4, title: 'Solang Valley & Snow Ridge Excursion', description: 'Explore Solang snow meadows, optional zipline/paragliding, and mountain safety briefing.' },
      { day: 5, title: 'High-Altitude Acclimatization Hike', description: 'Guided trail through pine and oak forests toward Jogini ridge with panoramic Dhauladhar views.' },
      { day: 6, title: 'Adventure Day & River Rafting at Kullu', description: 'White-water rafting on the Beas followed by transfer to Parvati Valley.' },
      { day: 7, title: 'Kasol Riverside Camp & Chalal Trail', description: 'Forest hike to Chalal village, cafe exploration, and themed bonfire evening.' },
      { day: 8, title: 'Manikaran & Tosh Valley Excursion', description: 'Visit natural hot springs at Manikaran and panoramic mountain views at Tosh.' },
      { day: 9, title: 'Departure from Kasol to Delhi', description: 'Closing batch ceremony, certificate distribution, and return mountain transfer.' },
      { day: 10, title: 'Arrival Back Home', description: 'Arrive back with lifelong trail memories and Thrill Wallet loyalty credits.' },
    ],
  },
  {
    slug: 'kedarnath-with-tungnath-chopta-rishikesh-haridwar',
    title: 'KEDARNATH WITH TUNGNATH – CHOPTA – RISHIKESH – HARIDWAR',
    price: 16849,
    duration: '07 Days',
    days: 7,
    location: 'Kedarnath, Uttarakhand',
    region: 'Uttarakhand',
    listings: ['treks', 'activities'],
    categories: ['kedarnath', 'summer-treks', 'monsoon-treks'],
    bestSeller: true,
    difficulty: 'Moderate',
    altitude: '12,073 ft',
    image: ASSETS.kedarnathValley,
    gallery: [ASSETS.kedarnathValley, ASSETS.heroHimalaya, ASSETS.kashmirLake],
    summary:
      'A deeply moving Garhwal Himalayan pilgrimage and ridge trek uniting Kedarnath Temple, the world’s highest Shiva temple at Tungnath, Chandrashila summit, and Ganga Aarti at Haridwar.',
    highlights: [
      '16 km sacred alpine trek from Gaurikund to Shri Kedarnath Dham',
      'Sunrise climb to Tungnath and Chandrashila Peak from Chopta meadows',
      'Ganga Aarti at Har Ki Pauri and river rafting at Rishikesh',
      '24×7 helpline, oxygen backup, and experienced Garhwal mountain leaders',
    ],
    inclusions: [
      'Swiss camps at Chopta and clean guesthouses/lodges along the yatra route',
      'Daily breakfast and dinner (hygienic vegetarian meals)',
      'Haridwar to Haridwar tempo traveller / mountain coach transfers',
      'Certified trek instructor and in-house medical first-aid support',
    ],
    exclusions: [
      'Pony, palki, or helicopter charges at Kedarnath',
      '5% GST and personal porterage',
      'Lunch and personal snacks en route',
    ],
    batches: ['10 May 2027', '22 May 2027', '05 Jun 2027', '18 Sep 2027'],
    itinerary: [
      { day: 1, title: 'Haridwar Arrival & Drive to Guptkashi', description: 'Meet the batch at Haridwar, drive via Devprayag and Rudraprayag confluences to Guptkashi.' },
      { day: 2, title: 'Gaurikund to Kedarnath Trek (16 km)', description: 'Early start to Sonprayag/Gaurikund and scenic climb alongside the Mandakini River to Kedarnath Dham.' },
      { day: 3, title: 'Morning Darshan & Descent to Sitapur', description: 'Attend serene morning temple darshan framed by Kedarnath massif before trekking down.' },
      { day: 4, title: 'Drive to Chopta (Mini Switzerland)', description: 'Transfer to alpine meadows of Chopta, camp briefing, and starlit mountain evening.' },
      { day: 5, title: 'Tungnath & Chandrashila Summit Trek', description: 'Trek 3.5 km to Tungnath Temple and push to Chandrashila for 360-degree Chaukhamba & Nanda Devi views.' },
      { day: 6, title: 'Chopta to Rishikesh & Rafting', description: 'Drive down to Rishikesh, optional Ganga river rafting, Laxman Jhula walk, and evening Aarti.' },
      { day: 7, title: 'Haridwar Drop & Journey Home', description: 'Breakfast in Rishikesh followed by Haridwar station drop.' },
    ],
  },
  {
    slug: 'kedarkantha-mussoorie-rishikesh',
    title: 'KEDARKANTHA – MUSSOORIE - RISHIKESH',
    price: 13799,
    duration: '09 Days',
    days: 9,
    location: 'Kedarkantha, Uttarakhand',
    region: 'Uttarakhand',
    listings: ['treks'],
    categories: ['winter-treks'],
    difficulty: 'Moderate',
    altitude: '12,500 ft',
    image: ASSETS.heroHimalaya,
    gallery: [ASSETS.heroHimalaya, ASSETS.kedarnathValley, ASSETS.kashmirLake],
    summary:
      'India’s most celebrated winter snow summit trek from Sankri village through frozen Juda Ka Talab, paired with Mussoorie’s ridge views and Rishikesh adventure.',
    highlights: [
      'Summit push to 12,500 ft Kedarkantha Peak at golden sunrise',
      'Camp beside frozen alpine pond Juda Ka Talab inside pine forests',
      'Microspikes, gaiters, and winter snow-craft instruction included',
      'Bonus sightseeing stopovers at Mussoorie and Rishikesh',
    ],
    inclusions: [
      'Alpine four-season dome tents, sleeping bags (-10°C rated), and mattresses',
      'All trail meals from Sankri base camp to return',
      'Forest permits, microspikes, gaiters, and safety oxygen cylinder',
      'Certified NIM/HMI qualified trek leaders',
    ],
    exclusions: [
      '5% GST and backpack offloading',
      'Personal insulated winter jacket and trekking boots',
    ],
    batches: ['18 Dec 2026', '25 Dec 2026', '08 Jan 2027', '22 Jan 2027'],
    itinerary: [
      { day: 1, title: 'Dehradun Pickup & Drive to Sankri', description: 'Scenic drive along Yamuna and Tons valleys to the base village of Sankri.' },
      { day: 2, title: 'Sankri to Juda Ka Talab (9,100 ft)', description: 'Steady climb through maple and pine groves to the iconic alpine clearing.' },
      { day: 3, title: 'Juda Ka Talab to Kedarkantha Base Camp (11,250 ft)', description: 'Open snow meadows with dramatic views of Swargarohini and Bandarpoonch peaks.' },
      { day: 4, title: 'Kedarkantha Summit (12,500 ft) & Descent to Hargaon', description: 'Pre-dawn summit climb for sunrise above a sea of clouds, then descend to forest camp.' },
      { day: 5, title: 'Hargaon to Sankri Base Village', description: 'Easy descent through oak trails and celebratory evening in Sankri.' },
      { day: 6, title: 'Sankri to Mussoorie', description: 'Drive to the Queen of Hills, Mall Road & Camel’s Back Road sunset walk.' },
      { day: 7, title: 'Mussoorie to Rishikesh', description: 'Visit Kempty views en route to Rishikesh riverside camp.' },
      { day: 8, title: 'Rishikesh Adventure & Ganga Aarti', description: 'Rafting session on the Ganga and Triveni Ghat evening ceremony.' },
      { day: 9, title: 'Departure from Dehradun / Haridwar', description: 'Wrap up expedition with summit completion badges.' },
    ],
  },
  {
    slug: 'classic-kashmir',
    title: 'Classic Kashmir',
    price: 20899,
    duration: '10 Days',
    days: 10,
    location: 'Kashmir',
    region: 'Jammu & Kashmir',
    listings: ['treks', 'tours'],
    categories: ['summer-tours', 'winter-tours', 'summer-treks'],
    difficulty: 'Easy',
    altitude: '8,950 ft',
    image: ASSETS.kashmirLake,
    gallery: [ASSETS.kashmirLake, ASSETS.heroHimalaya, ASSETS.kedarnathValley],
    summary:
      'Experience timeless Kashmir across Dal Lake shikaras, snow-laden Gulmarg meadows, Lidder Valley walks in Pahalgam, and the golden glaciers of Sonmarg.',
    highlights: [
      'Traditional cedarwood houseboat stay on Srinagar’s Dal Lake',
      'Gulmarg Gondola zone, Sonmarg Thajiwas glacier, and Pahalgam valleys',
      'Curated Kashmiri Wazwan & Kahwa cultural tasting',
      'Dedicated local team support and verified comfortable stays',
    ],
    inclusions: [
      'Deluxe hotels and 1 night heritage houseboat in Srinagar',
      'Breakfast and dinner daily + complimentary Shikara ride',
      'Dedicated local tour coordinator and sightseeing vehicle',
    ],
    exclusions: [
      'Gondola cable car tickets and union cabs at Pahalgam/Sonmarg',
      'Airfare/rail tickets and 5% GST',
    ],
    batches: ['20 Dec 2026', '15 Jan 2027', '10 Apr 2027', '18 May 2027'],
    itinerary: [
      { day: 1, title: 'Arrival in Srinagar & Dal Lake Shikara', description: 'Warm Kashmiri welcome, check in to heritage houseboat, and sunset Shikara cruise.' },
      { day: 2, title: 'Srinagar Mughal Gardens & Local Craft', description: 'Visit Nishat Bagh, Shalimar Bagh, Chashme Shahi, and Shankaracharya hill.' },
      { day: 3, title: 'Day Excursion to Sonmarg', description: 'Drive along the Sindh river to the Meadow of Gold and Thajiwas glacier valley.' },
      { day: 4, title: 'Srinagar to Gulmarg', description: 'Ascend pine-lined switchbacks to Gulmarg alpine bowl.' },
      { day: 5, title: 'Gulmarg Snow & Gondola Exploration', description: 'Full day at Apharwat viewpoints and meadow walks.' },
      { day: 6, title: 'Gulmarg to Pahalgam', description: 'Drive via saffron fields of Pampore and Awantipora ruins to Pahalgam.' },
      { day: 7, title: 'Pahalgam – Betaab, Aru & Chandanwari', description: 'Explore emerald alpine valleys alongside the glacial Lidder river.' },
      { day: 8, title: 'Baisaran Meadow Walk & Leisure', description: 'Hike or pony ride to Mini Switzerland pines and riverside relaxation.' },
      { day: 9, title: 'Return to Srinagar & Old Bazaar Walk', description: 'Return to Srinagar for saffron, pashmina, and spice market exploration.' },
      { day: 10, title: 'Departure from Srinagar', description: 'Transfer to Srinagar airport/station with Thrill Blazers memories.' },
    ],
  },
  {
    slug: 'spiti-biking-trip',
    title: 'Spiti Biking Trip',
    price: 33500,
    duration: '09 Days',
    days: 9,
    location: 'Himachal Pradesh',
    region: 'Himachal Pradesh',
    listings: ['treks', 'tours', 'activities'],
    categories: ['summer-tours', 'summer-treks'],
    summerSpecial: true,
    bestSeller: true,
    difficulty: 'Challenging',
    altitude: '15,059 ft',
    image: ASSETS.ladakhBiking,
    gallery: [ASSETS.ladakhBiking, ASSETS.heroHimalaya, ASSETS.kashmirLake],
    summary:
      'Conquer the Middle Land on Royal Enfield Himalayan motorcycles through Kunzum Pass, Key Monastery, Hikkim’s world-highest post office, and emerald Chandratal Lake.',
    highlights: [
      'Royal Enfield Himalayan 411/450cc with fuel, backup mechanic, and sweep vehicle',
      'Ride across Atal Tunnel, Kunzum La (15,059 ft), and Kaza high-altitude circuit',
      'Visit Key Monastery, Chicham Bridge, Komic, Langza, and Hikkim',
      'Stargazing camp beside crescent-shaped Chandratal Lake',
    ],
    inclusions: [
      'Royal Enfield motorcycle with fuel for the complete circuit',
      'Backup 4×4 luggage & rescue vehicle with experienced mechanic and oxygen',
      'Swiss camps and Spitian homestays with breakfast and dinner',
      'Road captain, riding safety gear (knee/elbow guards), and inner-line permits',
    ],
    exclusions: [
      'Refundable bike security deposit (₹10,000)',
      'Personal riding jacket, boots, and 5% GST',
    ],
    batches: ['12 Jun 2027', '26 Jun 2027', '15 Jul 2027', '20 Aug 2027'],
    itinerary: [
      { day: 1, title: 'Manali Arrival & Bike Handover', description: 'Check-in, bike inspection, road-captain safety briefing, and test ride.' },
      { day: 2, title: 'Manali to Jibhi / Kalpa Route Start', description: 'Scenic mountain tarmac ride crossing forested ridges.' },
      { day: 3, title: 'Kalpa to Nako & Tabo', description: 'Enter the stark trans-Himalayan terrain via Khab confluence and 1000-year-old Tabo Monastery.' },
      { day: 4, title: 'Tabo to Dhankar, Pin Valley & Kaza', description: 'Visit cliffside Dhankar Gompa and Mudh village before arriving in Kaza.' },
      { day: 5, title: 'Kaza High Villages Loop', description: 'Ride to Langza Buddha statue, Hikkim post office, and Komic village.' },
      { day: 6, title: 'Key Monastery, Kibber & Chicham Bridge', description: 'Cross Asia’s highest suspension bridge and explore Spiti’s iconic monastery.' },
      { day: 7, title: 'Kaza to Chandratal Lake via Kunzum Pass', description: 'Epic off-road water crossings over Kunzum La to Chandratal camps.' },
      { day: 8, title: 'Chandratal to Manali via Atal Tunnel', description: 'Conquer Batal–Gramphu stretch and roll triumphantly back into Manali.' },
      { day: 9, title: 'Manali Departure', description: 'Breakfast, rider patches & completion certificates, and departure.' },
    ],
  },
  {
    slug: 'hampta-pass',
    title: 'Hampta Pass',
    price: 12499,
    duration: '08 Days',
    days: 8,
    location: 'Himachal Pradesh',
    region: 'Himachal Pradesh',
    listings: ['treks'],
    categories: ['monsoon-treks', 'summer-treks'],
    summerSpecial: true,
    difficulty: 'Moderate',
    altitude: '14,100 ft',
    image: ASSETS.kashmirLake,
    gallery: [ASSETS.kashmirLake, ASSETS.heroHimalaya, ASSETS.ladakhBiking],
    summary:
      'A dramatic crossover trek linking the lush green Kullu Valley to the barren moonscapes of Lahaul and Spiti, capped with a drive to turquoise Chandratal Lake.',
    highlights: [
      'Dramatic landscape shift from wildflower meadows to arid Spiti valleys',
      'Cross the exhilarating 14,100 ft Hampta Pass ridge',
      'Visit glacial Chandratal Lake from Shea Goru / Chatru camp',
      'Guided glacial stream crossings with full rope & safety team',
    ],
    inclusions: [
      'Alpine tented stays from Jobra to Chatru + Manali base stay',
      'All freshly cooked nutritious trek meals on the trail',
      'Certified trek guides, rescue tie-ups, and Chandratal excursion cab',
    ],
    exclusions: ['5% GST, personal gear rentals, and offloading'],
    batches: ['18 Jun 2027', '04 Jul 2027', '22 Jul 2027', '12 Aug 2027'],
    itinerary: [
      { day: 1, title: 'Arrival in Manali Base Camp', description: 'Orientation, gear check, and acclimatization walk.' },
      { day: 2, title: 'Drive to Jobra & Trek to Chika', description: 'Short forest hike through maple and birch canopies to riverside camp.' },
      { day: 3, title: 'Chika to Balu Ka Ghera (11,900 ft)', description: 'Walk along Rani Nallah through alpine boulder fields and wildflowers.' },
      { day: 4, title: 'Cross Hampta Pass (14,100 ft) to Shea Goru', description: 'Climb snowy ledges to the pass and descend sharply into Lahaul.' },
      { day: 5, title: 'Shea Goru to Chatru & Chandratal Drive', description: 'Glacial stream crossing to Chatru followed by sunset visit to Chandratal.' },
      { day: 6, title: 'Chatru to Manali via Atal Tunnel', description: 'Return drive to Manali and celebratory group dinner.' },
      { day: 7, title: 'Manali Leisure & Buffer Day', description: 'Explore cafes, Mall Road, or reserve weather buffer.' },
      { day: 8, title: 'Departure from Manali', description: 'Farewell breakfast and onward journey.' },
    ],
  },
  {
    slug: 'bhrigu-lake',
    title: 'Bhrigu Lake',
    price: 4399,
    duration: '05 Days',
    days: 5,
    location: 'Manali, Himachal Pradesh',
    region: 'Himachal Pradesh',
    listings: ['treks'],
    categories: ['summer-treks', 'monsoon-treks'],
    summerSpecial: true,
    difficulty: 'Easy to Moderate',
    altitude: '14,009 ft',
    image: ASSETS.kashmirLake,
    gallery: [ASSETS.kashmirLake, ASSETS.heroHimalaya],
    summary:
      'Reach high-altitude alpine grasslands above 14,000 ft in just 5 days! Walk sweeping emerald ridges with uninterrupted Pir Panjal and Dhauladhar panoramas to sacred Bhrigu Lake.',
    highlights: [
      'Rare high-altitude meadow walk starting right from Day 1',
      'Glacial Bhrigu Lake at 14,009 ft that shifts from frozen white to deep sapphire',
      'Ideal first Himalayan summit experience for students & young explorers',
    ],
    inclusions: [
      'Alpine tents, sleeping bags, nutritious vegetarian trail meals',
      'Certified instructor, forest permits, and Manali–Gulaba transfers',
    ],
    exclusions: ['5% GST and personal trekking poles/shoes'],
    batches: ['15 May 2027', '28 May 2027', '14 Jun 2027', '05 Jul 2027'],
    itinerary: [
      { day: 1, title: 'Manali Arrival & Orientation', description: 'Check-in at Manali base camp and evening briefing.' },
      { day: 2, title: 'Gulaba to Rola Kholi Camp', description: 'Ascend virgin green meadows with expansive Solang views.' },
      { day: 3, title: 'Rola Kholi to Bhrigu Lake (14,009 ft) & Back', description: 'Summit ridge hike to the glacial lake and return to warm camp.' },
      { day: 4, title: 'Descend to Gulaba & Drive to Manali', description: 'Gentle descent and celebratory bonfire evening.' },
      { day: 5, title: 'Departure from Manali', description: 'Breakfast and trip completion certificates.' },
    ],
  },
  {
    slug: 'thailand-phuket-krabi',
    title: 'Thailand Phuket Krabi',
    price: 42500,
    duration: '08 Days',
    days: 8,
    location: 'Thailand',
    region: 'International',
    listings: ['treks', 'tours'],
    categories: ['winter-tours', 'summer-tours'],
    summerSpecial: true,
    difficulty: 'Easy',
    image: ASSETS.thailandCoast,
    gallery: [ASSETS.thailandCoast, ASSETS.jaisalmerDesert],
    summary:
      'Island-hop across Southern Thailand’s dramatic limestone karsts, Phi Phi emerald coves, Krabi’s Four Islands, and vibrant Phuket night markets with Thrill Blazers coordinators.',
    highlights: [
      'Speedboat excursion to Phi Phi Islands, Maya Bay & Pileh Lagoon',
      'Krabi Four-Island longtail boat adventure & Railay Beach caves',
      'Handpicked 4-star coastal stays with seamless airport & ferry transfers',
      'Curated group socials and transparent inclusions with no hidden shocks',
    ],
    inclusions: [
      '7 nights in premium resorts across Krabi and Phuket',
      'Daily breakfast and island-tour lunches',
      'Phi Phi speedboat tour, Krabi 4-Island tour, and Phuket city tour',
      'All airport pickups, inter-city transfers, and dedicated tour captain',
    ],
    exclusions: [
      'International flights, visa fees (if applicable), and 5% GST/TCS',
      'National Park entry fees paid directly on the island',
    ],
    batches: ['19 Dec 2026', '16 Jan 2027', '14 Feb 2027', '22 May 2027'],
    itinerary: [
      { day: 1, title: 'Arrive Phuket & Patong Welcome', description: 'Airport transfer, hotel check-in, and welcome beach walk.' },
      { day: 2, title: 'Phi Phi Islands & Maya Bay Speedboat', description: 'Snorkeling in crystal turquoise coves and lunch at Phi Phi Don.' },
      { day: 3, title: 'Phuket Old Town, Big Buddha & Sunset Cape', description: 'Sino-Portuguese architecture, Promthep Cape sunset, and night market.' },
      { day: 4, title: 'Phang Nga Bay & James Bond Island', description: 'Sea canoeing through limestone sea caves and emerald waters.' },
      { day: 5, title: 'Transfer from Phuket to Krabi (Ao Nang)', description: 'Scenic coastal drive or ferry to Ao Nang beachfront resort.' },
      { day: 6, title: 'Krabi 4-Island Longtail Tour', description: 'Explore Poda Island, Chicken Island, Tub sandbar, and Phra Nang Cave.' },
      { day: 7, title: 'Emerald Pool, Hot Springs & Farewell Dinner', description: 'Jungle lagoon swim and celebratory group dinner.' },
      { day: 8, title: 'Departure from Krabi / Phuket', description: 'Airport drop with unforgettable tropical memories.' },
    ],
  },
  {
    slug: 'royal-jaisalmer',
    title: 'ROYAL JAISALMER',
    price: 5000,
    duration: '03 Days',
    days: 3,
    location: 'Jaisalmer, Rajasthan',
    region: 'Rajasthan',
    listings: ['tours'],
    categories: ['rajsthan', 'winter-tours'],
    bestSeller: true,
    difficulty: 'Easy',
    image: ASSETS.jaisalmerDesert,
    gallery: [ASSETS.jaisalmerDesert, ASSETS.thailandCoast],
    summary:
      'Golden sandstone havelis, sunset camel & jeep safaris across Sam Sand Dunes, Rajasthani Kalbeliya folk performances, and lantern-lit Swiss desert camps.',
    highlights: [
      'Stay in luxury Swiss desert tents under Thar Desert starlight',
      'Sunset camel ride and exhilarating 4×4 dune bashing',
      'Sonar Quila (Jaisalmer Fort), Patwon Ki Haveli & Gadisar Lake',
      'Traditional Rajasthani folk dance, bonfire, and authentic Dal Baati dinner',
    ],
    inclusions: [
      'Swiss tent accommodation at Sam Sand Dunes + heritage stay',
      'Breakfast, evening tea snacks, and traditional Rajasthani dinner',
      'Camel safari, cultural dance evening, and local sightseeing transfers',
    ],
    exclusions: ['Monument tickets, quad biking, and 5% GST'],
    batches: ['05 Dec 2026', '19 Dec 2026', '26 Dec 2026', '23 Jan 2027'],
    itinerary: [
      { day: 1, title: 'Jaisalmer Arrival, Fort & Havelis', description: 'Explore Golden Fort, Patwon Ki Haveli, and sunset boating at Gadisar Lake.' },
      { day: 2, title: 'Kuldhara Ghost Village & Sam Sand Dunes', description: 'Visit historic Kuldhara, check into Swiss desert camp, camel & jeep safari, folk evening.' },
      { day: 3, title: 'Desert Sunrise & Departure', description: 'Morning chai on the dunes, breakfast, and transfer to station.' },
    ],
  },
  {
    slug: 'shimla-manali',
    title: 'SHIMLA - MANALI',
    price: 13999,
    duration: '06 Days',
    days: 6,
    location: 'Himachal Pradesh',
    region: 'Himachal Pradesh',
    listings: ['tours'],
    categories: ['winter-tours', 'summer-tours'],
    difficulty: 'Easy',
    image: ASSETS.heroHimalaya,
    gallery: [ASSETS.heroHimalaya, ASSETS.kashmirLake],
    summary:
      'The classic Himachal twin-hill circuit pairing Shimla’s colonial ridge and Kufri cedar vistas with Manali’s snowy Solang Valley and Kullu riverside adventure.',
    highlights: [
      'Shimla Ridge, Jakhoo Hill, and Kufri Himalayan viewpoints',
      'Kullu valley rafting & shawl weavers stopover',
      'Manali snow excursion at Solang Valley & Atal Tunnel',
    ],
    inclusions: [
      '5 nights in verified 3-star hill hotels',
      'Daily breakfast and dinner + complete surface transport',
      'Thrill Blazers trip manager support throughout',
    ],
    exclusions: ['Personal adventure fees and 5% GST'],
    batches: ['12 Dec 2026', '26 Dec 2026', '15 Jan 2027', '10 Apr 2027'],
    itinerary: [
      { day: 1, title: 'Chandigarh / Delhi to Shimla', description: 'Scenic pine-forested ascent to Shimla, evening stroll on Mall Road.' },
      { day: 2, title: 'Kufri & Shimla Local Heritage', description: 'Visit Kufri Fun Campus, Green Valley, Christ Church, and Ridge.' },
      { day: 3, title: 'Shimla to Manali via Kullu', description: 'Drive along Pandoh Dam and Beas Gorge into Manali.' },
      { day: 4, title: 'Solang Valley & Atal Tunnel Snow Day', description: 'Experience alpine snow zones and optional paragliding.' },
      { day: 5, title: 'Manali Local Sightseeing', description: 'Hadimba Devi Temple, Vashisht hot springs, and Tibetan Monastery.' },
      { day: 6, title: 'Return Drive to Chandigarh / Delhi', description: 'Morning breakfast and scenic return journey.' },
    ],
  },
  {
    slug: 'shaandar-spiti',
    title: 'SHAANDAR SPITI',
    price: 19999,
    duration: '09 Days',
    days: 9,
    location: 'Himachal Pradesh',
    region: 'Himachal Pradesh',
    listings: ['tours', 'activities'],
    categories: ['summer-tours'],
    difficulty: 'Moderate',
    altitude: '15,059 ft',
    image: ASSETS.ladakhBiking,
    gallery: [ASSETS.ladakhBiking, ASSETS.kashmirLake],
    summary:
      'An unforgettable 4×4 & tempo-traveller overland road trip covering the complete Kinnaur–Spiti–Lahaul loop from Shimla to Manali with cozy homestays and high-altitude monasteries.',
    highlights: [
      'Complete Kinnaur to Spiti overland circuit without backtracking',
      'Chitkul — India’s last inhabited village on the Indo-Tibetan border',
      'Key Monastery, Langza fossils, Hikkim postcards & Chandratal camp',
    ],
    inclusions: [
      'Comfortable mountain tempo traveller with experienced hill driver',
      'Boutique Spitian homestays, Chitkul camps, and breakfast/dinner',
      'Trip captain, oxygen backup, and all route permits',
    ],
    exclusions: ['Lunch, monastery donations, and 5% GST'],
    batches: ['20 May 2027', '08 Jun 2027', '25 Jun 2027', '14 Sep 2027'],
    itinerary: [
      { day: 1, title: 'Shimla to Sangla / Chitkul', description: 'Drive through Hindustan-Tibet highway into Baspa Valley.' },
      { day: 2, title: 'Chitkul to Kalpa', description: 'Walk beside Baspa river and view Kinner Kailash massif at sunset.' },
      { day: 3, title: 'Kalpa to Nako & Tabo', description: 'Enter Spiti Valley via Ka Loops and Nako glacial lake.' },
      { day: 4, title: 'Tabo to Dhankar & Kaza', description: 'Explore ancient murals and arrive at Spiti’s capital, Kaza.' },
      { day: 5, title: 'Hikkim, Komic & Langza Circuit', description: 'Post letters from 14,567 ft and search for marine fossils.' },
      { day: 6, title: 'Key Monastery & Chicham Bridge', description: 'Iconic monastery views and Kibber wildlife plateau.' },
      { day: 7, title: 'Kaza to Chandratal Lake', description: 'Cross Kunzum Pass and camp beside Moon Lake.' },
      { day: 8, title: 'Chandratal to Manali', description: 'Drive through Lahaul and Atal Tunnel into Manali.' },
      { day: 9, title: 'Departure from Manali', description: 'Closing breakfast and onward return.' },
    ],
  },
  {
    slug: 'manali-kullu-5n-6d',
    title: 'Manali Kullu 5N 6D',
    price: 9799,
    duration: '06 Days',
    days: 6,
    location: 'Himachal Pradesh',
    region: 'Himachal Pradesh',
    listings: ['tours'],
    categories: ['summer-tours', 'winter-tours'],
    summerSpecial: true,
    difficulty: 'Easy',
    image: ASSETS.heroHimalaya,
    gallery: [ASSETS.heroHimalaya, ASSETS.kashmirLake],
    summary:
      'A crisp, value-packed 5-night Himalayan escape covering Manali’s pine forests, Solang Valley snow thrills, Kullu river rafting, and vibrant Old Manali cafes.',
    highlights: [
      'Perfect 6-day mountain holiday for families, couples, and college groups',
      'Solang Valley excursion, Hadimba Temple & Vashisht hot springs',
      'Beas river rafting and Kullu valley cultural stop',
    ],
    inclusions: [
      '3 nights Manali hotel + overnight Volvo / coach transfers',
      'Daily breakfast and dinner + all local sightseeing',
    ],
    exclusions: ['Adventure activity tickets and 5% GST'],
    batches: ['11 Dec 2026', '24 Dec 2026', '15 Jan 2027', '12 May 2027'],
    itinerary: [
      { day: 1, title: 'Overnight Volvo from Delhi to Manali', description: 'Evening boarding from Majnu Ka Tila / RK Ashram.' },
      { day: 2, title: 'Manali Arrival & Local Sightseeing', description: 'Check-in, Hadimba Devi Temple, Club House, and Mall Road.' },
      { day: 3, title: 'Solang Valley & Sissu Excursion', description: 'Snow activities and panoramic Lahaul valley views.' },
      { day: 4, title: 'Kullu Valley & Naggar Castle', description: 'Beas rafting stretch, Naggar Art Gallery, and riverside picnic.' },
      { day: 5, title: 'Old Manali Cafes & Overnight Return', description: 'Leisure shopping and evening coach back to Delhi.' },
      { day: 6, title: 'Arrival in Delhi', description: 'Early morning arrival in Delhi.' },
    ],
  },
  {
    slug: 'ladakh-biking-with-hanle-umling-la-demchok',
    title: 'Ladakh Biking With Hanle, Umling la, Demchok',
    price: 27500,
    duration: '12 Days',
    days: 12,
    location: 'Ladakh',
    region: 'Ladakh',
    listings: ['tours'],
    categories: ['leh-ladakh', 'summer-tours'],
    summerSpecial: true,
    bestSeller: true,
    difficulty: 'Challenging',
    altitude: '19,024 ft',
    image: ASSETS.ladakhBiking,
    gallery: [ASSETS.ladakhBiking, ASSETS.kashmirLake, ASSETS.heroHimalaya],
    summary:
      'The ultimate Himalayan motorcycle odyssey riding across Khardung La, Nubra Valley dunes, Pangong Tso, Dark Sky Reserve Hanle, and the world’s highest motorable pass — Umling La (19,024 ft).',
    highlights: [
      'Conquer Umling La (19,024 ft) and visit remote border village Demchok',
      'Stargaze at India’s first Dark Sky Sanctuary in Hanle',
      'Cross Khardung La, Pangong Tso, Nubra Valley & Tso Moriri',
      'Full backup vehicle, certified mechanic, oxygen & medical kit',
    ],
    inclusions: [
      'Royal Enfield Himalayan motorcycle with complete expedition fuel',
      'Leh hotels, Nubra Swiss camps, Pangong cottages & Hanle homestays',
      'Breakfast and dinner daily + Inner Line Permits for Hanle & Umling La',
      'Road captain, backup rescue van, mechanic, and oxygen support',
    ],
    exclusions: ['Flights to/from Leh, bike security deposit, and 5% GST'],
    batches: ['10 Jun 2027', '28 Jun 2027', '18 Jul 2027', '14 Aug 2027'],
    itinerary: [
      { day: 1, title: 'Arrive Leh & Full Acclimatization', description: 'Rest, hydration briefing, and gentle evening walk at Leh Market.' },
      { day: 2, title: 'Leh Local & Sham Valley Ride', description: 'Test ride to Magnetic Hill, Sangam confluence, and Hall of Fame.' },
      { day: 3, title: 'Leh to Nubra Valley via Khardung La', description: 'Cross 17,582 ft Khardung La into Hunder’s silver sand dunes.' },
      { day: 4, title: 'Turtuk Village Excursion', description: 'Ride through Shyok gorge to Balti heritage village of Turtuk.' },
      { day: 5, title: 'Nubra to Pangong Tso via Shyok', description: 'Dramatic river-bed riding arriving at radiant blue Pangong Lake.' },
      { day: 6, title: 'Pangong to Hanle via Rezang La', description: 'Ride across Chushul borderlands to Hanle Astronomical Observatory.' },
      { day: 7, title: 'Hanle – Umling La (19,024 ft) – Demchok – Hanle', description: 'Summit the highest motorable pass on Earth and touch Demchok.' },
      { day: 8, title: 'Hanle to Tso Moriri (Karzok)', description: 'Ride across Changthang plains to turquoise Tso Moriri.' },
      { day: 9, title: 'Tso Moriri to Leh via Puga & Tanglang La', description: 'Hot sulphur springs at Puga and exhilarating climb over Tanglang La.' },
      { day: 10, title: 'Leh Rest & Monastery Loop', description: 'Thiksey Monastery, Rancho School, and farewell rider dinner.' },
      { day: 11, title: 'Buffer / Local Exploration Day', description: 'Souvenir shopping and Shanti Stupa golden sunset.' },
      { day: 12, title: 'Departure from Leh', description: 'Airport drop with Umling La finisher medals.' },
    ],
  },
  {
    slug: 'jawai',
    title: 'Jawai',
    price: 10999,
    duration: '03 Days',
    days: 3,
    location: 'Rajasthan',
    region: 'Rajasthan',
    listings: ['activities'],
    categories: ['rajsthan', 'monsoon-tours', 'winter-tours'],
    difficulty: 'Easy',
    image: ASSETS.jaisalmerDesert,
    gallery: [ASSETS.jaisalmerDesert, ASSETS.thailandCoast],
    summary:
      'Track wild Indian leopards across billion-year-old granite hills in Jawai Bandh, Rajasthan — where wildlife thrives harmoniously alongside Rabari pastoralist villages.',
    highlights: [
      '2 guided open-top 4×4 Gypsy leopard safaris with expert naturalists',
      'Sunrise crocodile & migratory bird spotting at Jawai Dam',
      'Authentic Rabari village heritage walk and boutique camp stay',
    ],
    inclusions: [
      '2 nights luxury heritage camp stay in Jawai',
      'All meals (breakfast, lunch, high tea, and dinner)',
      '2 dedicated 4×4 Gypsy wildlife safaris and village walk',
    ],
    exclusions: ['Transfers from Udaipur/Jodhpur/Vadodara (available on request) and 5% GST'],
    batches: ['06 Dec 2026', '20 Dec 2026', '17 Jan 2027', '14 Feb 2027'],
    itinerary: [
      { day: 1, title: 'Arrival in Jawai & Evening Leopard Safari', description: 'Check-in, traditional welcome, and sunset 4×4 granite ridge safari.' },
      { day: 2, title: 'Morning Dam Safari & Rabari Heritage Walk', description: 'Dawn leopard tracking, lakeside breakfast, and cultural village interaction.' },
      { day: 3, title: 'Sunrise Walk & Departure', description: 'Birdwatching at Jawai Bandh followed by breakfast and check-out.' },
    ],
  },
  {
    slug: 'chadar-trek',
    title: 'Chadar Trek',
    price: 22999,
    duration: '09 Days',
    days: 9,
    location: 'Zanskar, Leh Ladakh',
    region: 'Ladakh',
    listings: ['treks'],
    categories: ['winter-treks', 'leh-ladakh'],
    bestSeller: true,
    difficulty: 'Challenging',
    altitude: '11,123 ft',
    image: ASSETS.heroHimalaya,
    gallery: [ASSETS.heroHimalaya, ASSETS.ladakhBiking],
    summary:
      'Walk atop the frozen Zanskar River sheet in sub-zero Ladakhi winter to the giant frozen Nerak Waterfall — one of the planet’s most extraordinary winter expeditions.',
    highlights: [
      'Trek across the glass-like frozen Zanskar River gorge',
      'Witness the towering frozen turquoise ice wall of Nerak Waterfall',
      'Mandatory 3-day Leh acclimatization & ALTOA safety compliance',
      'Sub-zero (-25°C) expedition tents, hot meals & rescue oxygen backup',
    ],
    inclusions: [
      'Heated Leh hotel stay + extreme-weather expedition tents & double sleeping bags',
      'All hot meals, soups, and trail snacks during the frozen river expedition',
      'Wildlife & ALTOA permits, medical checkup coordination, and certified guides',
    ],
    exclusions: ['Flights to Leh, personal gumboots/down gear, and 5% GST'],
    batches: ['14 Jan 2027', '22 Jan 2027', '30 Jan 2027'],
    itinerary: [
      { day: 1, title: 'Arrive Leh & Acclimatization', description: 'Rest in heated hotel and hydration protocol.' },
      { day: 2, title: 'Leh Acclimatization & Gear Check', description: 'Local market check and winter layering briefing.' },
      { day: 3, title: 'Medical Fitness Test & Permits', description: 'Mandatory Leh hospital acclimatization check and permit clearance.' },
      { day: 4, title: 'Drive to Shingra Koma & Trek to Tsomo Paldar', description: 'Step onto the frozen Chadar sheet and walk to first gorge camp.' },
      { day: 5, title: 'Tsomo Paldar to Tibb Cave', description: 'Trek 15 km past frozen waterfalls and canyon walls.' },
      { day: 6, title: 'Tibb to Nerak Frozen Waterfall', description: 'Reach the iconic frozen Nerak ice curtain at -20°C.' },
      { day: 7, title: 'Nerak back to Tibb Cave', description: 'Return trek across changing river ice formations.' },
      { day: 8, title: 'Tibb to Shingra Koma & Drive to Leh', description: 'Finish Chadar walk and return to warm Leh hotel.' },
      { day: 9, title: 'Departure from Leh', description: 'Transfer to Leh airport with expedition honours.' },
    ],
  },
  {
    slug: 'thailand-bangkok-pattaya',
    title: 'Thailand Bangkok Pattaya',
    price: 22500,
    duration: '06 Days',
    days: 6,
    location: 'Bangkok & Pattaya, Thailand',
    region: 'International',
    listings: ['tours'],
    categories: ['summer-tours', 'winter-tours'],
    summerSpecial: true,
    difficulty: 'Easy',
    image: ASSETS.thailandCoast,
    gallery: [ASSETS.thailandCoast, ASSETS.jaisalmerDesert],
    summary:
      'Discover Thailand’s dynamic duo — Coral Island’s white sands and vibrant Pattaya nightlife combined with Bangkok’s golden temples, floating markets, and Chao Phraya sunset cruise.',
    highlights: [
      'Speedboat day trip to Coral Island (Koh Larn) with water sports',
      'Chao Phraya Princess dinner cruise in Bangkok',
      'Golden Buddha, Marble Temple & Safari World Marine Park',
    ],
    inclusions: [
      '3 nights Pattaya + 2 nights Bangkok in quality 4-star hotels',
      'Daily breakfast, Coral Island lunch, and Chao Phraya dinner cruise',
      'All airport and sightseeing transfers in private AC coach',
    ],
    exclusions: ['International airfare and 5% GST/TCS'],
    batches: ['18 Dec 2026', '22 Jan 2027', '15 Apr 2027', '20 May 2027'],
    itinerary: [
      { day: 1, title: 'Bangkok Arrival & Transfer to Pattaya', description: 'Airport pickup, drive to Pattaya, and evening Alcazar show.' },
      { day: 2, title: 'Coral Island Speedboat Excursion', description: 'Turquoise beaches, optional parasailing & snorkeling.' },
      { day: 3, title: 'Nong Nooch Garden & Pattaya Leisure', description: 'Botanical gardens, cultural show, and beachfront evening.' },
      { day: 4, title: 'Pattaya to Bangkok & City Temple Tour', description: 'Golden Buddha, Marble Temple, and evening Chao Phraya dinner cruise.' },
      { day: 5, title: 'Safari World & Marine Park + Shopping', description: 'Wildlife drive-through and evening at Pratunam / MBK.' },
      { day: 6, title: 'Departure from Bangkok', description: 'Breakfast and airport transfer.' },
    ],
  },
  {
    slug: 'patalsu-peak',
    title: 'Patalsu Peak',
    price: 6999,
    duration: '04 Days',
    days: 4,
    location: 'Solang, Manali, Himachal Pradesh',
    region: 'Himachal Pradesh',
    listings: ['treks'],
    categories: ['summer-treks', 'winter-treks'],
    summerSpecial: true,
    difficulty: 'Moderate',
    altitude: '13,845 ft',
    image: ASSETS.heroHimalaya,
    gallery: [ASSETS.heroHimalaya, ASSETS.kashmirLake],
    summary:
      'A thrilling 4-day summit climb overlooking Solang Valley with jaw-dropping views of Hanuman Tibba, Friendship Peak, and Shitidhar right from the summit ridge.',
    highlights: [
      'True Himalayan peak summit (13,845 ft) achievable in a long weekend',
      'Camp at scenic Shagadugh alpine clearing surrounded by deodars',
      'Panoramic views of Rohtang & Pir Panjal glacier amphitheatre',
    ],
    inclusions: [
      'Base stay in Solang + high-altitude dome tents and sleeping bags',
      'All freshly cooked vegetarian trail meals & certified summit guides',
    ],
    exclusions: ['Personal trekking gear and 5% GST'],
    batches: ['14 May 2027', '28 May 2027', '11 Jun 2027', '19 Nov 2026'],
    itinerary: [
      { day: 1, title: 'Arrival in Solang Valley', description: 'Meet team at Solang base, gear distribution, and acclimatization walk.' },
      { day: 2, title: 'Solang to Shagadugh Camp', description: 'Climb through pine ridges and apple orchards to Shagadugh meadow.' },
      { day: 3, title: 'Summit Patalsu Peak (13,845 ft) & Return to Solang', description: 'Early ridge ascent to the summit cairn and descent back to Solang.' },
      { day: 4, title: 'Departure from Manali', description: 'Morning breakfast and summit certificate presentation.' },
    ],
  },
  {
    slug: 'char-dham',
    title: 'Char Dham',
    price: 37900,
    duration: '11 Days',
    days: 11,
    location: 'Uttarakhand',
    region: 'Uttarakhand',
    listings: ['tours'],
    categories: ['kedarnath', 'summer-tours'],
    summerSpecial: true,
    difficulty: 'Moderate',
    altitude: '11,755 ft',
    image: ASSETS.kedarnathValley,
    gallery: [ASSETS.kedarnathValley, ASSETS.heroHimalaya],
    summary:
      'A well-paced, deeply supportive 11-day Uttarakhand Himalayan pilgrimage to Yamunotri, Gangotri, Kedarnath, and Badrinath with dedicated tour captains and family-first comfort.',
    highlights: [
      'Complete four sacred Himalayan shrines with balanced acclimatization',
      'Guided assistance for senior travelers & families throughout',
      'Visit Mana Village (First Village of India) near Badrinath',
    ],
    inclusions: [
      '10 nights comfortable hotels/guesthouses along the circuit',
      'Daily hygienic sattvik vegetarian breakfast and dinner',
      'Haridwar to Haridwar dedicated transport and yatra registration assistance',
    ],
    exclusions: ['Pony/palki/helicopter charges and 5% GST'],
    batches: ['15 May 2027', '01 Jun 2027', '15 Jun 2027', '12 Sep 2027'],
    itinerary: [
      { day: 1, title: 'Haridwar to Barkot', description: 'Drive via Mussoorie hills to Barkot base.' },
      { day: 2, title: 'Yamunotri Darshan & Return to Barkot', description: 'Drive to Janki Chatti and 6 km trek to Yamunotri.' },
      { day: 3, title: 'Barkot to Uttarkashi', description: 'Visit Vishwanath Temple along the Bhagirathi river.' },
      { day: 4, title: 'Gangotri Dham Excursion', description: 'Sacred dip at Bhagirathi and Gangotri Temple darshan.' },
      { day: 5, title: 'Uttarkashi to Guptkashi', description: 'Scenic mountain drive through Tehri Garhwal.' },
      { day: 6, title: 'Kedarnath Trek & Evening Aarti', description: 'Ascend from Gaurikund to Kedarnath valley.' },
      { day: 7, title: 'Kedarnath Morning Darshan & Descent', description: 'Return to Guptkashi/Sitapur for rest.' },
      { day: 8, title: 'Guptkashi to Pipalkoti / Joshimath', description: 'Scenic drive through Chopta forest corridor.' },
      { day: 9, title: 'Badrinath Dham & Mana Village', description: 'Darshan at Badrinath Temple and visit Vyas Gufa & Bhim Pul.' },
      { day: 10, title: 'Badrinath to Rudraprayag / Srinagar', description: 'Descend along Alaknanda confluences.' },
      { day: 11, title: 'Return to Haridwar', description: 'Drop at Haridwar with blessings and group farewell.' },
    ],
  },
  {
    slug: 'classic-kerala-escape',
    title: 'Classic Kerala Backwaters & Munnar',
    price: 18500,
    duration: '06 Days',
    days: 6,
    location: 'Munnar & Alleppey, Kerala',
    region: 'Kerala',
    listings: ['tours'],
    categories: ['classic-kerala', 'monsoon-tours', 'winter-tours'],
    bestSeller: true,
    difficulty: 'Easy',
    image: ASSETS.thailandCoast,
    gallery: [ASSETS.thailandCoast, ASSETS.kashmirLake],
    summary:
      'Emerald tea plantations in Munnar, spice-scented Periyar wildlife boat rides in Thekkady, and an iconic private houseboat overnight across Alleppey’s palm-fringed backwaters.',
    highlights: [
      'Overnight traditional Kettuvallam houseboat cruise in Alleppey',
      'Munnar tea estates, Eravikulam National Park & Echo Point',
      'Kalaripayattu martial arts & Kathakali cultural evening in Thekkady',
    ],
    inclusions: [
      '4 nights boutique resorts + 1 night Alleppey houseboat with all meals',
      'Daily breakfast and private AC transfers from Cochin',
    ],
    exclusions: ['Flights/trains to Cochin and 5% GST'],
    batches: ['14 Dec 2026', '18 Jan 2027', '15 Feb 2027', '10 Jul 2027'],
    itinerary: [
      { day: 1, title: 'Cochin Arrival to Munnar Hills', description: 'Drive past Cheeyappara waterfalls into misty tea gardens.' },
      { day: 2, title: 'Munnar Tea Estates & Top Station', description: 'Visit Tea Museum, Mattupetty Dam, and Eravikulam slopes.' },
      { day: 3, title: 'Munnar to Thekkady Spice Country', description: 'Spice plantation walk and evening Kathakali show.' },
      { day: 4, title: 'Thekkady to Alleppey Houseboat', description: 'Board Kettuvallam for serene backwater cruising and Kerala Sadhya.' },
      { day: 5, title: 'Alleppey to Fort Kochi', description: 'Chinese fishing nets, Jew Town, and seaside sunset.' },
      { day: 6, title: 'Departure from Cochin', description: 'Airport/railway transfer.' },
    ],
  },
];

export interface CategoryMeta {
  slug: string;
  name: string;
  subtitle: string;
  banner: string;
}

export const CATEGORIES: Record<string, CategoryMeta> = {
  'winter-treks': {
    slug: 'winter-treks',
    name: 'Winter Treks',
    subtitle: 'Crisp snow ridges, frozen Himalayan rivers, and starry alpine winter camps.',
    banner: ASSETS.heroHimalaya,
  },
  'summer-treks': {
    slug: 'summer-treks',
    name: 'Summer Treks',
    subtitle: 'High-altitude passes, glacial lakes, and sunlit meadows across Himachal & Uttarakhand.',
    banner: ASSETS.kashmirLake,
  },
  'monsoon-treks': {
    slug: 'monsoon-treks',
    name: 'Monsoon Treks',
    subtitle: 'Wildflower valleys, mist-draped trails, and dramatic rain-shadow crossovers.',
    banner: ASSETS.kashmirLake,
  },
  kedarnath: {
    slug: 'kedarnath',
    name: 'Kedarnath',
    subtitle: 'Sacred Garhwal Himalayan treks and pilgrimage journeys to Kedarnath, Tungnath & Char Dham.',
    banner: ASSETS.kedarnathValley,
  },
  'leh-ladakh': {
    slug: 'leh-ladakh',
    name: 'Leh Ladakh',
    subtitle: 'High-altitude biking over Umling La, Pangong Tso, Hanle Dark Sky Reserve, and Chadar.',
    banner: ASSETS.ladakhBiking,
  },
  'winter-tours': {
    slug: 'winter-tours',
    name: 'Winter Tours',
    subtitle: 'Desert camps in Rajasthan, snowy Himachal retreats, and tropical winter getaways.',
    banner: ASSETS.jaisalmerDesert,
  },
  'summer-tours': {
    slug: 'summer-tours',
    name: 'Summer Tours',
    subtitle: 'Cool Himalayan circuits, Spiti road trips, Kashmir valleys, and Thailand islands.',
    banner: ASSETS.ladakhBiking,
  },
  'monsoon-tours': {
    slug: 'monsoon-tours',
    name: 'Monsoon Tours',
    subtitle: 'Lush backwaters of Kerala, leopard safaris in Jawai, and emerald mountain drives.',
    banner: ASSETS.thailandCoast,
  },
  rajsthan: {
    slug: 'rajsthan',
    name: 'Rajasthan',
    subtitle: 'Golden Thar Desert Swiss camps, Jaisalmer heritage forts, and Jawai leopard hills.',
    banner: ASSETS.jaisalmerDesert,
  },
  'classic-kerala': {
    slug: 'classic-kerala',
    name: 'Classic Kerala',
    subtitle: 'Misty Munnar tea gardens, spice reserves, and tranquil Alleppey houseboats.',
    banner: ASSETS.thailandCoast,
  },
};

export interface ContestEntry {
  id: string;
  type: 'photo' | 'video';
  title: string;
  author: string;
  location: string;
  tripName: string;
  image: string;
  votes: number;
  date: string;
}

export const INITIAL_CONTEST_ENTRIES: ContestEntry[] = [
  {
    id: 'c-1',
    type: 'photo',
    title: 'Golden Ridge Above the Clouds',
    author: 'Aarav Mehta',
    location: 'Kedarkantha Summit, Uttarakhand',
    tripName: 'KEDARKANTHA – MUSSOORIE - RISHIKESH',
    image: ASSETS.heroHimalaya,
    votes: 142,
    date: 'Oct 2026',
  },
  {
    id: 'c-2',
    type: 'photo',
    title: 'Prayer Flags at 15,000 Feet',
    author: 'Neha Deshmukh',
    location: 'Kunzum La, Spiti Valley',
    tripName: 'Spiti Biking Trip',
    image: ASSETS.ladakhBiking,
    votes: 118,
    date: 'Sep 2026',
  },
  {
    id: 'c-3',
    type: 'video',
    title: 'Dawn Reflections at Bhrigu Meadows (01:45 Reel)',
    author: 'Rohan Joshi',
    location: 'Bhrigu Lake, Manali',
    tripName: 'Bhrigu Lake',
    image: ASSETS.kashmirLake,
    votes: 96,
    date: 'Aug 2026',
  },
  {
    id: 'c-4',
    type: 'photo',
    title: 'Lantern Trail Across Sam Dunes',
    author: 'Kavya Nair',
    location: 'Jaisalmer, Rajasthan',
    tripName: 'ROYAL JAISALMER',
    image: ASSETS.jaisalmerDesert,
    votes: 84,
    date: 'Nov 2026',
  },
];

export interface DiaryArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
  excerpt: string;
  body: string[];
}

export const THRILL_DIARIES: DiaryArticle[] = [
  {
    id: 'first-i-then-others-spiti',
    title: 'How to Prepare for Your First High-Altitude Spiti & Ladakh Bike Expedition',
    category: 'Biking Guide',
    readTime: '5 min read',
    date: '12 Nov 2026',
    author: 'Mr. Akshay Bhatt · Head Instructor',
    image: ASSETS.ladakhBiking,
    excerpt:
      'From hydration discipline above 12,000 ft to layering for Kunzum Pass and Umling La — our instructors share the real checklist used before every batch departure.',
    body: [
      'Every high-altitude motorcycle expedition starts weeks before you twist the throttle in Leh or Manali. At Thrill Blazers, our founder’s rule — "First I, and then others" — means our instructors ride every new stretch first to measure road conditions, oxygen stations, and weather windows.',
      'Start cardiovascular conditioning at least 30 days ahead: brisk 4 km jogs, stair intervals, and core endurance make a noticeable difference when crossing 15,000+ ft passes like Kunzum La or Umling La.',
      'Pack modular layers rather than one bulky jacket: a moisture-wicking thermal base, fleece mid-layer, windproof riding shell, waterproof gloves, and UV-protected eyewear. Our sweep vehicle carries backup oxygen cylinders, first-aid kits, and a full mechanical toolkit so you ride with focus and peace of mind.',
    ],
  },
  {
    id: 'kedarkantha-winter-packing',
    title: 'Kedarkantha Summit in December: What to Pack & What to Leave Behind',
    category: 'Winter Trekking',
    readTime: '4 min read',
    date: '04 Nov 2026',
    author: 'Mr. Kathan Patel · Trip Manager',
    image: ASSETS.heroHimalaya,
    excerpt:
      'Snow trekking rewards light backpacks and smart foot care. Here is our field-tested list for staying warm from Sankri to the 12,500 ft summit push.',
    body: [
      'Standing atop Kedarkantha at 6:30 AM while golden sunrise washes over Swargarohini and Bandarpoonch is unforgettable — provided your toes and fingers stay warm.',
      'Invest in high-ankle waterproof trekking shoes broken in at least two weeks before departure, paired with two pairs of merino wool socks. We provide microspikes and gaiters on the trail whenever fresh snowfall demands traction.',
      'Keep your daypack under 8 kg: two reusable 1-litre water bottles (insulated thermos recommended for summit morning), a 200+ lumen headlamp with spare batteries, lip balm, SPF 50 sunscreen, and quick-energy dry fruits.',
    ],
  },
  {
    id: 'kedarnath-chopta-guide',
    title: 'Walking the Sacred Trail: Kedarnath to Chandrashila in Seven Days',
    category: 'Himalayan Trails',
    readTime: '4 min read',
    date: '21 Oct 2026',
    author: 'Mr. Dhaivat Pandya · Founder & MD',
    image: ASSETS.kedarnathValley,
    excerpt:
      'Combining devotion and mountain craft along the Mandakini valley — pacing tips for trekkers tackling Kedarnath and Tungnath in a single week.',
    body: [
      'The 16 km trail from Gaurikund to Kedarnath Dham climbs steadily beside the roaring Mandakini River. The secret to enjoying every kilometre is an unhurried rhythm: take short breathing pauses every 45 minutes and stay hydrated with warm water.',
      'Following your Kedarnath darshan with Chopta’s alpine meadows and the short steep climb to Tungnath and Chandrashila gives you one of Uttarakhand’s finest Himalayan views.',
    ],
  },
];

export const MEDIA_COVERAGE_ITEMS = [
  {
    id: 'media-1',
    outlet: 'Gujarat Tourism Awards 2019',
    headline: 'Best Tour Operator for Adventure Awarded to Thrill Blazers',
    date: '2019 · Ahmedabad, Gujarat',
    summary:
      'Recognized by Gujarat Tourism for excellence in safety-first Himalayan trekking, themed youth expeditions, and transparent adventure operations.',
    image: ASSETS.heroHimalaya,
  },
  {
    id: 'media-2',
    outlet: 'Vadodara City Chronicle',
    headline: 'From Solo Mountaineering Dream to 48,000+ Happy Explorers',
    date: 'Feature Profile · Vadodara',
    summary:
      'Spotlight on Founder & MD Mr. Dhaivat Pandya and how the "First I, and Then Others" field-testing policy shaped Thrill Blazers since 2015.',
    image: ASSETS.ladakhBiking,
  },
  {
    id: 'media-3',
    outlet: 'Outdoor & Adventure India',
    headline: 'TBH Club Blends Monthly Biking Trails with Business Networking',
    date: 'Community Feature',
    summary:
      'Coverage of Thrill Blazers Biking & Hiking Club’s mountain cleaning drives, tree plantation camps, and Rubaru business networking sessions.',
    image: ASSETS.kashmirLake,
  },
  {
    id: 'media-4',
    outlet: 'Campus & Corporate Trail Report',
    headline: '30+ Corporate & Educational Hubs Partner for Safe Outdoor Leadership',
    date: 'Industry Recognition',
    summary:
      'Highlighting ISO 9001:2015 certified procedures, ATOAI registration, Decathlon adventure partnership, and in-house medical backup.',
    image: ASSETS.kedarnathValley,
  },
];

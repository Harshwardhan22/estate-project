/* ============================================================
   LUXE ESTATES — Data Layer (data.js)
   Mock backend: listings, users, agents, messages, alerts
   All data initialised into localStorage on first load.
   ============================================================ */

'use strict';

/* ── Namespace ── */
const LuxeData = (() => {

  /* ==========================================================
     CONSTANTS
  ========================================================== */
  const KEYS = {
    LISTINGS  : 'luxe_listings',
    USERS     : 'luxe_users',
    SESSION   : 'luxe_session',
    FAVORITES : 'luxe_favorites',
    MESSAGES  : 'luxe_messages',
    ALERTS    : 'luxe_alerts',
    INQUIRIES : 'luxe_inquiries',
    VIEWS     : 'luxe_views',
    SEEDED    : 'luxe_seeded',
  };

  /* ==========================================================
     SEED DATA — LISTINGS (12 varied properties)
  ========================================================== */
  const SEED_LISTINGS = [
    {
      id          : 'prop-001',
      title       : 'The Meridian Penthouse',
      slug        : 'meridian-penthouse',
      type        : 'Penthouse',
      status      : 'For Sale',
      price       : 4750000,
      pricePerSqft: 1582,
      address     : '1 Harbour View Tower, San Francisco, CA 94105',
      city        : 'San Francisco',
      state       : 'CA',
      zip         : '94105',
      neighbourhood: 'Financial District',
      lat         : 37.7955,
      lng         : -122.3937,
      beds        : 4,
      baths       : 4.5,
      sqft        : 3002,
      garage      : 2,
      yearBuilt   : 2020,
      lotSize     : null,
      description : 'Perched atop Harbour View Tower, The Meridian Penthouse redefines luxury urban living. Floor-to-ceiling glass walls reveal a panoramic sweep of the San Francisco Bay, the Golden Gate Bridge, and the city skyline. Designed by award-winning firm Studio Kelley, the interiors marry raw concrete with hand-selected white oak and brushed-bronze fixtures. A private rooftop terrace, chef\'s kitchen with Sub-Zero appliances, and a dedicated concierge floor complete this once-in-a-generation offering.',
      features    : [
        'Private rooftop terrace (800 sq ft)',
        'Panoramic Bay & Bridge views',
        'Chef\'s kitchen – Sub-Zero & Wolf appliances',
        'Wine cellar (200-bottle)',
        'Home automation – Crestron system',
        'Private elevator access',
        'Heated marble floors throughout',
        'Spa bathroom with Japanese soaking tub',
        'Smart home theatre',
        '24/7 concierge & doorman',
      ],
      amenities   : {
        pool      : true,
        gym       : true,
        parking   : true,
        petFriendly: false,
        security  : true,
        balcony   : true,
        laundry   : true,
        elevator  : true,
        storage   : true,
        rooftop   : true,
      },
      images      : [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80',
        'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&q=80',
      ],
      floorPlanImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      agentId     : 'agent-001',
      featured    : true,
      approved    : true,
      active      : true,
      views       : 1482,
      saves       : 247,
      inquiries   : 38,
      listedDate  : '2024-11-05',
      tags        : ['luxury', 'penthouse', 'waterfront', 'new'],
    },
    {
      id          : 'prop-002',
      title       : 'Sunridge Family Estate',
      slug        : 'sunridge-family-estate',
      type        : 'House',
      status      : 'For Sale',
      price       : 1890000,
      pricePerSqft: 472,
      address     : '48 Sunridge Drive, Palo Alto, CA 94301',
      city        : 'Palo Alto',
      state       : 'CA',
      zip         : '94301',
      neighbourhood: 'Crescent Park',
      lat         : 37.4419,
      lng         : -122.1430,
      beds        : 5,
      baths       : 3.5,
      sqft        : 4002,
      garage      : 3,
      yearBuilt   : 2017,
      lotSize     : 0.45,
      description : 'A masterfully crafted family estate nestled in the coveted Crescent Park neighbourhood of Palo Alto. Sunridge offers the perfect blend of formal entertaining and relaxed everyday living across four thoughtfully designed levels. The wraparound porch, resort-style pool, and professionally landscaped grounds create an outdoor sanctuary, while the state-of-the-art kitchen and spacious family room serve as the heart of the home.',
      features    : [
        'Resort-style pool & spa',
        'Professional chef\'s kitchen',
        'Grand formal dining room',
        'Home office / library',
        'Three-car garage with EV chargers',
        'Wraparound porch',
        'Hardwood floors throughout',
        'Solar panels (owned)',
        'Outdoor kitchen & BBQ pavilion',
        'Top-rated Palo Alto school district',
      ],
      amenities   : {
        pool      : true,
        gym       : false,
        parking   : true,
        petFriendly: true,
        security  : true,
        balcony   : true,
        laundry   : true,
        elevator  : false,
        storage   : true,
        rooftop   : false,
      },
      images      : [
        'https://images.unsplash.com/photo-1598228723793-52759bba239c?w=1200&q=80',
        'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80',
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1200&q=80',
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80',
      ],
      floorPlanImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      agentId     : 'agent-001',
      featured    : true,
      approved    : true,
      active      : true,
      views       : 863,
      saves       : 119,
      inquiries   : 21,
      listedDate  : '2024-12-01',
      tags        : ['family', 'pool', 'garden', 'suburban'],
    },
    {
      id          : 'prop-003',
      title       : 'The Glass Loft',
      slug        : 'the-glass-loft',
      type        : 'Loft',
      status      : 'For Sale',
      price       : 975000,
      pricePerSqft: 975,
      address     : '221 SoMa Industrial Way, San Francisco, CA 94103',
      city        : 'San Francisco',
      state       : 'CA',
      zip         : '94103',
      neighbourhood: 'SoMa',
      lat         : 37.7785,
      lng         : -122.4056,
      beds        : 1,
      baths       : 2,
      sqft        : 1000,
      garage      : 1,
      yearBuilt   : 2015,
      lotSize     : null,
      description : 'The Glass Loft is a photographer\'s dream — a converted industrial warehouse reimagined as a dramatic single-volume living space bathed in natural light through 18-foot factory windows. Exposed brick, polished concrete floors, and custom steel staircases to the sleeping mezzanine create an atmosphere unlike any conventional home. Located in the heart of SoMa, steps from the city\'s best galleries, restaurants, and tech campuses.',
      features    : [
        '18-ft factory windows',
        'Exposed brick & polished concrete',
        'Custom steel mezzanine',
        'Open-plan chef\'s kitchen',
        'In-unit laundry',
        'Bike storage',
        'Rooftop deck access',
        'High-speed fibre broadband',
      ],
      amenities   : {
        pool      : false,
        gym       : true,
        parking   : true,
        petFriendly: true,
        security  : true,
        balcony   : false,
        laundry   : true,
        elevator  : true,
        storage   : true,
        rooftop   : true,
      },
      images      : [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80',
        'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200&q=80',
        'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=1200&q=80',
      ],
      floorPlanImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      agentId     : 'agent-002',
      featured    : true,
      approved    : true,
      active      : true,
      views       : 541,
      saves       : 88,
      inquiries   : 14,
      listedDate  : '2025-01-10',
      tags        : ['loft', 'industrial', 'urban', 'modern'],
    },
    {
      id          : 'prop-004',
      title       : 'Malibu Oceanfront Villa',
      slug        : 'malibu-oceanfront-villa',
      type        : 'Villa',
      status      : 'For Sale',
      price       : 8200000,
      pricePerSqft: 1640,
      address     : '7 Pacific Coast Highway, Malibu, CA 90265',
      city        : 'Malibu',
      state       : 'CA',
      zip         : '90265',
      neighbourhood: 'Carbon Beach',
      lat         : 34.0259,
      lng         : -118.7798,
      beds        : 6,
      baths       : 7,
      sqft        : 5000,
      garage      : 4,
      yearBuilt   : 2019,
      lotSize     : 0.30,
      description : 'Set directly on the sand of the legendary Carbon Beach — dubbed "Billionaire\'s Beach" — this Malibu villa is the ultimate California dream. Designed by famed architect Thomas Harkin, the 5,000 sq ft residence blurs the boundary between interior and ocean with retractable glass walls that open the entire main level to the Pacific. Infinity pool, private beach access, and a rooftop observatory make every moment feel cinematic.',
      features    : [
        'Direct Pacific Ocean beachfront',
        'Infinity pool to the ocean',
        'Retractable glass walls',
        'Private beach access',
        'Rooftop observatory deck',
        'Home cinema (12-seat)',
        'Gourmet kitchen with dual islands',
        'Guest cottage (separate)',
        'Four-car garage',
        'Smart home automation',
      ],
      amenities   : {
        pool      : true,
        gym       : true,
        parking   : true,
        petFriendly: true,
        security  : true,
        balcony   : true,
        laundry   : true,
        elevator  : true,
        storage   : true,
        rooftop   : true,
      },
      images      : [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80',
        'https://images.unsplash.com/photo-1571939228382-b2f2b585ce15?w=1200&q=80',
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80',
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
      ],
      floorPlanImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      agentId     : 'agent-002',
      featured    : true,
      approved    : true,
      active      : true,
      views       : 2841,
      saves       : 512,
      inquiries   : 67,
      listedDate  : '2024-10-18',
      tags        : ['oceanfront', 'luxury', 'villa', 'beachfront'],
    },
    {
      id          : 'prop-005',
      title       : 'Midtown Modern Apartment',
      slug        : 'midtown-modern-apartment',
      type        : 'Apartment',
      status      : 'For Rent',
      price       : 5800,
      pricePerSqft: 8.28,
      address     : '550 Park Avenue, New York, NY 10065',
      city        : 'New York',
      state       : 'NY',
      zip         : '10065',
      neighbourhood: 'Midtown East',
      lat         : 40.7614,
      lng         : -73.9705,
      beds        : 2,
      baths       : 2,
      sqft        : 700,
      garage      : 0,
      yearBuilt   : 2018,
      lotSize     : null,
      description : 'A sophisticated two-bedroom apartment on prestigious Park Avenue, offering white-glove building services and an impeccably designed interior. Custom millwork, herringbone oak flooring, and a sleek open kitchen with Bosch appliances set the tone for refined Manhattan living. The building\'s full-service amenities include a rooftop terrace with panoramic skyline views.',
      features    : [
        'White-glove building services',
        'Herringbone oak flooring',
        'Custom millwork & built-ins',
        'Bosch appliance package',
        'Floor-to-ceiling windows',
        'In-unit washer/dryer',
        'Climate control – Nest thermostats',
        'Dedicated storage unit',
      ],
      amenities   : {
        pool      : false,
        gym       : true,
        parking   : false,
        petFriendly: false,
        security  : true,
        balcony   : false,
        laundry   : true,
        elevator  : true,
        storage   : true,
        rooftop   : true,
      },
      images      : [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80',
        'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=1200&q=80',
      ],
      floorPlanImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      agentId     : 'agent-001',
      featured    : false,
      approved    : true,
      active      : true,
      views       : 329,
      saves       : 54,
      inquiries   : 9,
      listedDate  : '2025-01-28',
      tags        : ['rental', 'apartment', 'manhattan', 'furnished'],
    },
    {
      id          : 'prop-006',
      title       : 'Aspen Mountain Chalet',
      slug        : 'aspen-mountain-chalet',
      type        : 'Chalet',
      status      : 'For Sale',
      price       : 3400000,
      pricePerSqft: 1133,
      address     : '12 Elk Run Ridge, Aspen, CO 81611',
      city        : 'Aspen',
      state       : 'CO',
      zip         : '81611',
      neighbourhood: 'Red Mountain',
      lat         : 39.1911,
      lng         : -106.8175,
      beds        : 5,
      baths       : 5,
      sqft        : 3001,
      garage      : 2,
      yearBuilt   : 2016,
      lotSize     : 1.20,
      description : 'A true ski-in/ski-out mountain sanctuary perched on Red Mountain with unobstructed views of the Elk Mountain Range. This Aspen chalet combines the warmth of reclaimed timber and Montana stone with thoroughly modern amenities — heated stone floors, a steam spa, and a 16-seat home cinema. Après-ski doesn\'t get better than a glass of Burgundy by the double-sided stone fireplace.',
      features    : [
        'Ski-in / Ski-out access',
        'Panoramic mountain views',
        'Double-sided stone fireplace',
        'Heated stone floors',
        'Steam spa & sauna',
        'Home cinema (16 seats)',
        'Reclaimed timber & Montana stone',
        'Heated driveway & garage',
        'Wine cellar (400-bottle)',
        'Private outdoor hot tub',
      ],
      amenities   : {
        pool      : false,
        gym       : true,
        parking   : true,
        petFriendly: true,
        security  : true,
        balcony   : true,
        laundry   : true,
        elevator  : false,
        storage   : true,
        rooftop   : false,
      },
      images      : [
        'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
        'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1200&q=80',
        'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80',
      ],
      floorPlanImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      agentId     : 'agent-002',
      featured    : true,
      approved    : true,
      active      : true,
      views       : 1105,
      saves       : 203,
      inquiries   : 29,
      listedDate  : '2024-11-20',
      tags        : ['ski', 'mountain', 'luxury', 'chalet'],
    },
    {
      id          : 'prop-007',
      title       : 'Hyde Park Townhouse',
      slug        : 'hyde-park-townhouse',
      type        : 'Townhouse',
      status      : 'For Sale',
      price       : 2150000,
      pricePerSqft: 717,
      address     : '14 Kensington Gate, Chicago, IL 60637',
      city        : 'Chicago',
      state       : 'IL',
      zip         : '60637',
      neighbourhood: 'Hyde Park',
      lat         : 41.7943,
      lng         : -87.5907,
      beds        : 4,
      baths       : 3,
      sqft        : 3000,
      garage      : 2,
      yearBuilt   : 2014,
      lotSize     : 0.12,
      description : 'An architectural gem in Chicago\'s storied Hyde Park neighbourhood, this four-storey townhouse marries Victorian grandeur with a clean contemporary interior. Original limestone façade and period ironwork give way to double-height ceilings, a floating steel staircase, and a gourmet kitchen that opens onto a private walled garden — a rare urban oasis. Walking distance to the University of Chicago and the Museum of Science and Industry.',
      features    : [
        'Four-storey Victorian limestone façade',
        'Double-height ceilings',
        'Floating steel staircase',
        'Private walled garden',
        'Gourmet open-plan kitchen',
        'Master suite with dressing room',
        'Roof deck with city views',
        'Radiant floor heating',
        'Two-car garage',
        'Smart home integration',
      ],
      amenities   : {
        pool      : false,
        gym       : false,
        parking   : true,
        petFriendly: true,
        security  : true,
        balcony   : true,
        laundry   : true,
        elevator  : false,
        storage   : true,
        rooftop   : true,
      },
      images      : [
        'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200&q=80',
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80',
      ],
      floorPlanImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      agentId     : 'agent-001',
      featured    : false,
      approved    : true,
      active      : true,
      views       : 412,
      saves       : 71,
      inquiries   : 12,
      listedDate  : '2025-02-03',
      tags        : ['townhouse', 'historic', 'garden', 'chicago'],
    },
    {
      id          : 'prop-008',
      title       : 'Desert Modern Compound',
      slug        : 'desert-modern-compound',
      type        : 'House',
      status      : 'For Sale',
      price       : 2800000,
      pricePerSqft: 700,
      address     : '88 Ironwood Court, Scottsdale, AZ 85255',
      city        : 'Scottsdale',
      state       : 'AZ',
      zip         : '85255',
      neighbourhood: 'North Scottsdale',
      lat         : 33.6870,
      lng         : -111.8979,
      beds        : 5,
      baths       : 6,
      sqft        : 4000,
      garage      : 3,
      yearBuilt   : 2021,
      lotSize     : 1.50,
      description : 'A stunning desert modern compound that dissolves the boundary between architecture and landscape. Rammed-earth walls, raw steel, and ipe wood wrap a series of pavilion-like volumes centred on a sparkling negative-edge pool surrounded by native Sonoran desert. Floor-to-ceiling glass frames McDowell Mountain views from every room. This is indoor-outdoor living at its most breathtaking.',
      features    : [
        'Negative-edge pool & spa',
        'Rammed-earth construction',
        'McDowell Mountain views',
        'Floor-to-ceiling pivot glass doors',
        'Outdoor kitchen & fire pit lounge',
        'Solar + battery system (net-zero)',
        'Casita / guest house',
        '3-car garage with epoxy floors',
        'Bocce court & putting green',
        'Native desert landscaping',
      ],
      amenities   : {
        pool      : true,
        gym       : true,
        parking   : true,
        petFriendly: true,
        security  : true,
        balcony   : true,
        laundry   : true,
        elevator  : false,
        storage   : true,
        rooftop   : false,
      },
      images      : [
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80',
      ],
      floorPlanImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      agentId     : 'agent-002',
      featured    : false,
      approved    : true,
      active      : true,
      views       : 678,
      saves       : 134,
      inquiries   : 18,
      listedDate  : '2025-01-05',
      tags        : ['desert', 'modern', 'pool', 'solar'],
    },
    {
      id          : 'prop-009',
      title       : 'Brooklyn Heights Condo',
      slug        : 'brooklyn-heights-condo',
      type        : 'Condo',
      status      : 'For Sale',
      price       : 1250000,
      pricePerSqft: 1042,
      address     : '320 Columbia Heights, Brooklyn, NY 11201',
      city        : 'Brooklyn',
      state       : 'NY',
      zip         : '11201',
      neighbourhood: 'Brooklyn Heights',
      lat         : 40.6958,
      lng         : -73.9969,
      beds        : 2,
      baths       : 2,
      sqft        : 1200,
      garage      : 1,
      yearBuilt   : 2019,
      lotSize     : null,
      description : 'Perched above the Brooklyn Heights Promenade with sweeping views of Lower Manhattan and the Brooklyn Bridge, this corner condo is a rare find. The thoughtfully designed 2-bed/2-bath layout maximises the 1,200 sq ft with custom storage throughout, a chef-calibre kitchen, and a private terrace perfectly oriented to catch sunsets over the Manhattan skyline.',
      features    : [
        'Private terrace – Manhattan & Bridge views',
        'Corner unit with triple exposure',
        'Chef\'s kitchen – Thermador appliances',
        'Custom millwork & storage throughout',
        'In-unit Miele washer/dryer',
        'Pre-war building with modern renovation',
        'Virtual doorman system',
        'Bike room & storage cage',
      ],
      amenities   : {
        pool      : false,
        gym       : true,
        parking   : true,
        petFriendly: true,
        security  : true,
        balcony   : true,
        laundry   : true,
        elevator  : true,
        storage   : true,
        rooftop   : false,
      },
      images      : [
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80',
        'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=1200&q=80',
      ],
      floorPlanImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      agentId     : 'agent-001',
      featured    : false,
      approved    : true,
      active      : true,
      views       : 293,
      saves       : 47,
      inquiries   : 8,
      listedDate  : '2025-02-14',
      tags        : ['condo', 'views', 'brooklyn', 'terrace'],
    },
    {
      id          : 'prop-010',
      title       : 'Capitol Hill Studio',
      slug        : 'capitol-hill-studio',
      type        : 'Studio',
      status      : 'For Rent',
      price       : 2400,
      pricePerSqft: 5.33,
      address     : '1120 E Pike St, Seattle, WA 98122',
      city        : 'Seattle',
      state       : 'WA',
      zip         : '98122',
      neighbourhood: 'Capitol Hill',
      lat         : 47.6152,
      lng         : -122.3155,
      beds        : 0,
      baths       : 1,
      sqft        : 450,
      garage      : 0,
      yearBuilt   : 2022,
      lotSize     : null,
      description : 'A beautifully appointed studio in Seattle\'s vibrant Capitol Hill neighbourhood — walkable to Pike/Pine\'s best coffee shops, restaurants, and music venues. Maximised with a smart Murphy-bed system, built-in desk, and full-size kitchen appliances, this is urban living done exceptionally well. The building\'s rooftop lounge and co-working space are community highlights.',
      features    : [
        'Smart Murphy bed system',
        'Full-size kitchen appliances',
        'Built-in desk & shelving',
        'Polished concrete floors',
        'Rooftop lounge access',
        'Co-working space in building',
        'Bike storage & repair station',
        'Nest thermostat & keyless entry',
      ],
      amenities   : {
        pool      : false,
        gym       : true,
        parking   : false,
        petFriendly: false,
        security  : true,
        balcony   : false,
        laundry   : true,
        elevator  : true,
        storage   : false,
        rooftop   : true,
      },
      images      : [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80',
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80',
      ],
      floorPlanImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      agentId     : 'agent-002',
      featured    : false,
      approved    : true,
      active      : true,
      views       : 187,
      saves       : 31,
      inquiries   : 6,
      listedDate  : '2025-02-20',
      tags        : ['studio', 'rental', 'seattle', 'urban'],
    },
    {
      id          : 'prop-011',
      title       : 'Lakewood Golf Retreat',
      slug        : 'lakewood-golf-retreat',
      type        : 'House',
      status      : 'For Sale',
      price       : 1450000,
      pricePerSqft: 483,
      address     : '9 Fairway Crescent, Lake Tahoe, CA 96150',
      city        : 'Lake Tahoe',
      state       : 'CA',
      zip         : '96150',
      neighbourhood: 'Incline Village',
      lat         : 39.2525,
      lng         : -119.9748,
      beds        : 4,
      baths       : 3,
      sqft        : 3002,
      garage      : 2,
      yearBuilt   : 2010,
      lotSize     : 0.65,
      description : 'A four-season mountain retreat on the 9th fairway of the prestigious Incline Village Golf Course, with shimmering Lake Tahoe visible through a grove of mature pines. Vaulted ceilings with exposed timber framing, a floor-to-ceiling stone fireplace, and a wraparound deck create the quintessential mountain lodge experience — yet with all the comforts of a fully updated modern home.',
      features    : [
        'Golf course frontage (9th fairway)',
        'Lake Tahoe views',
        'Vaulted ceilings with timber framing',
        'Floor-to-ceiling stone fireplace',
        'Wraparound deck',
        'Updated chef\'s kitchen',
        'Hot tub on private patio',
        'Ski storage & boot room',
        'Two-car garage',
        'Private boat dock rights',
      ],
      amenities   : {
        pool      : false,
        gym       : false,
        parking   : true,
        petFriendly: true,
        security  : false,
        balcony   : true,
        laundry   : true,
        elevator  : false,
        storage   : true,
        rooftop   : false,
      },
      images      : [
        'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1200&q=80',
        'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=1200&q=80',
        'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80',
      ],
      floorPlanImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      agentId     : 'agent-002',
      featured    : false,
      approved    : true,
      active      : true,
      views       : 394,
      saves       : 66,
      inquiries   : 10,
      listedDate  : '2025-01-17',
      tags        : ['lake', 'mountain', 'golf', 'retreat'],
    },
    {
      id          : 'prop-012',
      title       : 'Savannah Historic Mansion',
      slug        : 'savannah-historic-mansion',
      type        : 'House',
      status      : 'For Sale',
      price       : 2350000,
      pricePerSqft: 587,
      address     : '16 Forsyth Park Circle, Savannah, GA 31401',
      city        : 'Savannah',
      state       : 'GA',
      zip         : '31401',
      neighbourhood: 'Historic District',
      lat         : 32.0745,
      lng         : -81.0994,
      beds        : 6,
      baths       : 5,
      sqft        : 4002,
      garage      : 2,
      yearBuilt   : 1887,
      lotSize     : 0.22,
      description : 'One of Savannah\'s most celebrated antebellum mansions, lovingly restored and discreetly modernised over three years by a preservation architect. Original heart-pine floors, plaster medallion ceilings, and twin parlour fireplaces speak to 1887 craftsmanship, while a chef\'s kitchen, primary suite spa bath, and whole-home geothermal system bring the residence firmly into the 21st century. Facing storied Forsyth Park — steps from the city\'s best dining, galleries, and the SCAD campus.',
      features    : [
        'Antebellum architecture (c. 1887)',
        'Original heart-pine floors',
        'Plaster medallion ceilings',
        'Twin parlour fireplaces',
        'Fully modernised chef\'s kitchen',
        'Primary suite with spa bath',
        'Whole-home geothermal system',
        'Formal garden & fountain courtyard',
        'Carriage house / 2-car garage',
        'Forsyth Park frontage',
      ],
      amenities   : {
        pool      : false,
        gym       : false,
        parking   : true,
        petFriendly: true,
        security  : true,
        balcony   : true,
        laundry   : true,
        elevator  : false,
        storage   : true,
        rooftop   : false,
      },
      images      : [
        'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
        'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200&q=80',
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80',
      ],
      floorPlanImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      agentId     : 'agent-001',
      featured    : false,
      approved    : true,
      active      : true,
      views       : 721,
      saves       : 148,
      inquiries   : 23,
      listedDate  : '2024-12-15',
      tags        : ['historic', 'mansion', 'antebellum', 'savannah'],
    },
    /* --- Pending approval (for admin panel demo) --- */
    {
      id          : 'prop-013',
      title       : 'Echo Park Bungalow',
      slug        : 'echo-park-bungalow',
      type        : 'House',
      status      : 'For Sale',
      price       : 980000,
      pricePerSqft: 653,
      address     : '72 Lakeshore Ave, Los Angeles, CA 90026',
      city        : 'Los Angeles',
      state       : 'CA',
      zip         : '90026',
      neighbourhood: 'Echo Park',
      lat         : 34.0784,
      lng         : -118.2604,
      beds        : 3,
      baths       : 2,
      sqft        : 1500,
      garage      : 1,
      yearBuilt   : 1925,
      lotSize     : 0.10,
      description : 'A charming 1925 California bungalow in the heart of Echo Park with original hardwood floors, restored craftsman built-ins, and a lush drought-tolerant garden. A detached studio ADU in the backyard offers rental income or a creative workspace.',
      features    : [
        'Original craftsman built-ins',
        'Hardwood floors throughout',
        'Detached ADU / studio',
        'Drought-tolerant garden',
        'Updated kitchen & baths',
        'Covered front porch',
      ],
      amenities   : {
        pool: false, gym: false, parking: true,
        petFriendly: true, security: false, balcony: false,
        laundry: true, elevator: false, storage: true, rooftop: false,
      },
      images      : [
        'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
      ],
      floorPlanImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      agentId     : 'agent-002',
      featured    : false,
      approved    : false,   /* <-- pending */
      active      : false,
      views       : 0,
      saves       : 0,
      inquiries   : 0,
      listedDate  : '2025-03-10',
      tags        : ['bungalow', 'craftsman', 'adu', 'los-angeles'],
    },
  ];

  /* ==========================================================
     SEED DATA — USERS (buyer, agent × 2, admin)
  ========================================================== */
  const SEED_USERS = [
    {
      id        : 'user-001',
      role      : 'buyer',
      firstName : 'Jamie',
      lastName  : 'Hartwell',
      email     : 'jamie@example.com',
      password  : 'buyer123',           /* plaintext — demo only */
      phone     : '+1 (415) 555-0192',
      avatar    : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
      joinedDate: '2024-09-12',
      bio       : 'First-time buyer looking for a two-bed in San Francisco or the Peninsula.',
      favorites : ['prop-001', 'prop-003', 'prop-009'],
      alerts    : ['alert-001', 'alert-002'],
      active    : true,
      suspended : false,
    },
    {
      id        : 'agent-001',
      role      : 'agent',
      firstName : 'Sophia',
      lastName  : 'Marchetti',
      email     : 'sophia@luxeestates.com',
      password  : 'agent123',
      phone     : '+1 (415) 555-0341',
      avatar    : 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
      joinedDate: '2023-03-08',
      bio       : 'Top-producing luxury agent with 12 years specialising in Bay Area prestige properties. Over $420M in career sales.',
      license   : 'CA-DRE #02145892',
      agency    : 'Luxe Estates Realty',
      listings  : ['prop-001', 'prop-002', 'prop-005', 'prop-007', 'prop-009', 'prop-012'],
      rating    : 4.9,
      reviewCount: 214,
      active    : true,
      suspended : false,
    },
    {
      id        : 'agent-002',
      role      : 'agent',
      firstName : 'Marcus',
      lastName  : 'Okafor',
      email     : 'marcus@luxeestates.com',
      password  : 'agent456',
      phone     : '+1 (310) 555-0788',
      avatar    : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      joinedDate: '2023-07-15',
      bio       : 'Coastal and mountain property specialist with a passion for architecture and design. Clients include tech executives and entertainment professionals.',
      license   : 'CA-DRE #02198374',
      agency    : 'Luxe Estates Realty',
      listings  : ['prop-003', 'prop-004', 'prop-006', 'prop-008', 'prop-010', 'prop-011', 'prop-013'],
      rating    : 4.8,
      reviewCount: 167,
      active    : true,
      suspended : false,
    },
    {
      id        : 'admin-001',
      role      : 'admin',
      firstName : 'Alex',
      lastName  : 'Rivera',
      email     : 'admin@luxeestates.com',
      password  : 'admin2025',
      phone     : '+1 (800) 555-0100',
      avatar    : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
      joinedDate: '2023-01-01',
      bio       : 'Platform administrator. Manages listings, users, and site configuration.',
      active    : true,
      suspended : false,
    },
  ];

  /* ==========================================================
     SEED DATA — MESSAGES / INQUIRIES
  ========================================================== */
  const SEED_MESSAGES = [
    {
      id        : 'msg-001',
      from      : 'user-001',
      to        : 'agent-001',
      listingId : 'prop-001',
      subject   : 'Viewing Request – The Meridian Penthouse',
      body      : 'Hi Sophia, I\'d love to arrange a private viewing of The Meridian Penthouse at your earliest convenience. I\'m free any weekday after 3pm or Saturday mornings. Please let me know what works best.',
      timestamp : '2025-02-28T14:22:00Z',
      read      : false,
      thread    : [
        {
          from     : 'user-001',
          body     : 'Hi Sophia, I\'d love to arrange a private viewing of The Meridian Penthouse at your earliest convenience. I\'m free any weekday after 3pm or Saturday mornings.',
          timestamp: '2025-02-28T14:22:00Z',
        },
        {
          from     : 'agent-001',
          body     : 'Hello Jamie! Wonderful — The Meridian is truly a special property. How does this Friday at 4pm sound? I can arrange champagne and a tour of the rooftop terrace.',
          timestamp: '2025-02-28T16:05:00Z',
        },
      ],
    },
    {
      id        : 'msg-002',
      from      : 'user-001',
      to        : 'agent-002',
      listingId : 'prop-004',
      subject   : 'Price Negotiation – Malibu Oceanfront Villa',
      body      : 'Marcus, I\'m very interested in the Malibu property. Is there any flexibility on the asking price? My clients are serious and can move quickly.',
      timestamp : '2025-03-01T09:45:00Z',
      read      : true,
      thread    : [
        {
          from     : 'user-001',
          body     : 'Marcus, I\'m very interested in the Malibu property. Is there any flexibility on the asking price?',
          timestamp: '2025-03-01T09:45:00Z',
        },
      ],
    },
    {
      id        : 'msg-003',
      from      : 'user-001',
      to        : 'agent-001',
      listingId : 'prop-007',
      subject   : 'Question about Hyde Park Townhouse',
      body      : 'Sophia, could you tell me more about the HOA fees for the Hyde Park Townhouse? Also, is the garden fully enclosed?',
      timestamp : '2025-03-05T11:10:00Z',
      read      : false,
      thread    : [
        {
          from     : 'user-001',
          body     : 'Could you tell me more about HOA fees? Also, is the garden fully enclosed?',
          timestamp: '2025-03-05T11:10:00Z',
        },
      ],
    },
  ];

  /* ==========================================================
     SEED DATA — SEARCH ALERTS
  ========================================================== */
  const SEED_ALERTS = [
    {
      id         : 'alert-001',
      userId     : 'user-001',
      name       : 'SF Condos Under $1.5M',
      filters    : {
        city      : 'San Francisco',
        types     : ['Condo', 'Loft', 'Apartment'],
        minPrice  : 500000,
        maxPrice  : 1500000,
        minBeds   : 1,
        status    : 'For Sale',
      },
      frequency  : 'Daily',
      createdDate: '2025-01-15',
      active     : true,
      lastMatch  : 2,
    },
    {
      id         : 'alert-002',
      userId     : 'user-001',
      name       : 'Bay Area Family Homes 4+ Beds',
      filters    : {
        city      : '',
        types     : ['House', 'Townhouse'],
        minPrice  : 1000000,
        maxPrice  : 3000000,
        minBeds   : 4,
        status    : 'For Sale',
      },
      frequency  : 'Weekly',
      createdDate: '2025-02-02',
      active     : true,
      lastMatch  : 5,
    },
  ];

  /* ==========================================================
     SEED DATA — TESTIMONIALS
  ========================================================== */
  const SEED_TESTIMONIALS = [
    {
      id    : 'testi-001',
      name  : 'Caroline & David Ng',
      role  : 'Homebuyers · San Francisco',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      image : 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
      text  : 'Working with Sophia at Luxe Estates was an extraordinary experience. She understood exactly what we were looking for — something architecturally significant with Bay views — and within six weeks we were signing contracts on our dream penthouse. The level of care and discretion was truly unmatched.',
      rating: 5,
      date  : '2025-01-20',
    },
    {
      id    : 'testi-002',
      name  : 'Elliot Thornton',
      role  : 'Property Investor · Los Angeles',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&q=80',
      image : 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      text  : 'Marcus has an incredible eye for value. He helped me acquire two coastal properties that have already appreciated significantly. The Luxe Estates platform made tracking listings, scheduling viewings, and reviewing documents seamlessly easy. I\'ve recommended them to every serious investor I know.',
      rating: 5,
      date  : '2025-02-10',
    },
    {
      id    : 'testi-003',
      name  : 'Priya Mehta',
      role  : 'First-time Buyer · Chicago',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      image : 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80',
      text  : 'As a first-time buyer I was terrified by the process. The Luxe Estates team held my hand through every step — from understanding mortgage options to negotiating a price $80K below asking. I\'m now settled into my dream Chicago townhouse and couldn\'t be happier.',
      rating: 5,
      date  : '2025-02-28',
    },
  ];

  /* ==========================================================
     SEED DATA — NEIGHBOURHOOD INFO (used on property detail)
  ========================================================== */
  const SEED_NEIGHBOURHOODS = {
    'Financial District': {
      walkScore   : 99,
      transitScore: 100,
      bikeScore   : 72,
      schools     : 'Excellent (8/10 avg)',
      safety      : 'Above average',
      description : 'The beating heart of San Francisco\'s business world, with world-class dining, waterfront promenades, and unrivalled transit connections.',
    },
    'Carbon Beach': {
      walkScore   : 42,
      transitScore: 22,
      bikeScore   : 55,
      schools     : 'Good (7/10 avg)',
      safety      : 'Excellent',
      description : 'One of California\'s most exclusive coastal enclaves, offering absolute privacy, pristine beaches, and a tight-knit community of discerning residents.',
    },
    'SoMa': {
      walkScore   : 97,
      transitScore: 93,
      bikeScore   : 85,
      schools     : 'Good (6/10 avg)',
      safety      : 'Average',
      description : 'San Francisco\'s creative and technology hub — galleries, Michelin-starred restaurants, and major tech campuses all within walking distance.',
    },
    default: {
      walkScore   : 75,
      transitScore: 68,
      bikeScore   : 60,
      schools     : 'Good (7/10 avg)',
      safety      : 'Above average',
      description : 'A vibrant and sought-after neighbourhood offering excellent amenities, community character, and convenient access to the wider city.',
    },
  };

  /* ==========================================================
     HELPER UTILITIES
  ========================================================== */

  /**
   * Safely read JSON from localStorage.
   * @param {string} key
   * @returns {*}
   */
  function lsGet(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  /**
   * Safely write JSON to localStorage.
   * @param {string} key
   * @param {*} value
   */
  function lsSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('[LuxeData] localStorage write failed:', e);
    }
  }

  /**
   * Generate a short unique ID.
   * @param {string} prefix
   * @returns {string}
   */
  function genId(prefix = 'id') {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  /**
   * Format a price value.
   * @param {number} price
   * @param {string} status  'For Rent' shows /mo suffix
   * @returns {string}
   */
  function formatPrice(price, status = 'For Sale') {
    const isRent = status === 'For Rent';
    const formatted = new Intl.NumberFormat('en-US', {
      style   : 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
    return isRent ? `${formatted}/mo` : formatted;
  }

  /**
   * Format a number with commas.
   * @param {number} n
   * @returns {string}
   */
  function formatNumber(n) {
    return new Intl.NumberFormat('en-US').format(n);
  }

  /**
   * Return relative time string e.g. "3 days ago".
   * @param {string} dateStr
   * @returns {string}
   */
  function timeAgo(dateStr) {
    const diff  = Date.now() - new Date(dateStr).getTime();
    const days  = Math.floor(diff / 86_400_000);
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 30)  return `${days} days ago`;
    const months = Math.floor(days / 30);
    if (months < 12) return `${months} month${months > 1 ? 's' : ''} ago`;
    return `${Math.floor(months / 12)} year${months > 12 ? 's' : ''} ago`;
  }

  /* ==========================================================
     INITIALISATION — seed localStorage once
  ========================================================== */
  function seed() {
    if (lsGet(KEYS.SEEDED)) return; // already seeded

    lsSet(KEYS.LISTINGS,  SEED_LISTINGS);
    lsSet(KEYS.USERS,     SEED_USERS);
    lsSet(KEYS.MESSAGES,  SEED_MESSAGES);
    lsSet(KEYS.ALERTS,    SEED_ALERTS);
    lsSet(KEYS.FAVORITES, {});   // { userId: [listingIds] }
    lsSet(KEYS.VIEWS,     {});   // { listingId: count }
    lsSet(KEYS.SEEDED,    true);

    console.info('[LuxeData] Database seeded successfully.');
  }

  /* ==========================================================
     LISTINGS API
  ========================================================== */
  const Listings = {

    /** Return all listings (optionally including unapproved). */
    getAll(includeUnapproved = false) {
      const all = lsGet(KEYS.LISTINGS) || [];
      return includeUnapproved ? all : all.filter(l => l.approved && l.active);
    },

    /** Return a single listing by id. */
    getById(id) {
      return (lsGet(KEYS.LISTINGS) || []).find(l => l.id === id) || null;
    },

    /** Return featured listings. */
    getFeatured(limit = 6) {
      return this.getAll().filter(l => l.featured).slice(0, limit);
    },

    /** Return listings belonging to a specific agent. */
    getByAgent(agentId, includeUnapproved = true) {
      return (lsGet(KEYS.LISTINGS) || []).filter(l => l.agentId === agentId &&
        (includeUnapproved || (l.approved && l.active)));
    },

    /**
     * Search & filter listings.
     * @param {Object} filters
     * @param {'price_asc'|'price_desc'|'newest'|'popular'} sort
     * @returns {Array}
     */
    search(filters = {}, sort = 'newest') {
      let results = this.getAll();

      const {
        query, city, type, status,
        minPrice, maxPrice,
        minBeds, maxBeds,
        minBaths,
        minSqft, maxSqft,
        amenities = {},
      } = filters;

      /* Full-text query */
      if (query) {
        const q = query.toLowerCase();
        results = results.filter(l =>
          l.title.toLowerCase().includes(q) ||
          l.city.toLowerCase().includes(q) ||
          l.neighbourhood.toLowerCase().includes(q) ||
          l.address.toLowerCase().includes(q) ||
          l.type.toLowerCase().includes(q) ||
          (l.tags || []).some(t => t.includes(q))
        );
      }

      /* City */
      if (city) {
        const c = city.toLowerCase();
        results = results.filter(l => l.city.toLowerCase().includes(c));
      }

      /* Property type (single string or array) */
      if (type) {
        const types = Array.isArray(type) ? type.map(t => t.toLowerCase()) : [type.toLowerCase()];
        if (types.length > 0) {
          results = results.filter(l => types.includes(l.type.toLowerCase()));
        }
      }

      /* Listing status */
      if (status) {
        results = results.filter(l => l.status === status);
      }

      /* Price range */
      if (minPrice !== undefined) results = results.filter(l => l.price >= minPrice);
      if (maxPrice !== undefined) results = results.filter(l => l.price <= maxPrice);

      /* Beds */
      if (minBeds !== undefined) results = results.filter(l => l.beds >= minBeds);
      if (maxBeds !== undefined) results = results.filter(l => l.beds <= maxBeds);

      /* Baths */
      if (minBaths !== undefined) results = results.filter(l => l.baths >= minBaths);

      /* Sqft */
      if (minSqft !== undefined) results = results.filter(l => l.sqft >= minSqft);
      if (maxSqft !== undefined) results = results.filter(l => l.sqft <= maxSqft);

      /* Amenities (pool, parking, petFriendly, etc.) */
      Object.keys(amenities).forEach(key => {
        if (amenities[key]) {
          results = results.filter(l => l.amenities && l.amenities[key]);
        }
      });

      /* Sorting */
      switch (sort) {
        case 'price_asc':  results.sort((a, b) => a.price - b.price); break;
        case 'price_desc': results.sort((a, b) => b.price - a.price); break;
        case 'popular':    results.sort((a, b) => b.views  - a.views); break;
        case 'newest':
        default:           results.sort((a, b) =>
          new Date(b.listedDate) - new Date(a.listedDate)); break;
      }

      return results;
    },

    /** Return pending (unapproved) listings — for admin. */
    getPending() {
      return (lsGet(KEYS.LISTINGS) || []).filter(l => !l.approved);
    },

    /** Approve a listing. */
    approve(id) {
      this._update(id, { approved: true, active: true });
    },

    /** Reject (delete) a listing — for admin. */
    reject(id) {
      this.delete(id);
    },

    /** Toggle the featured flag. */
    toggleFeatured(id) {
      const listing = this.getById(id);
      if (listing) this._update(id, { featured: !listing.featured });
    },

    /** Toggle active/inactive. */
    toggleActive(id) {
      const listing = this.getById(id);
      if (listing) this._update(id, { active: !listing.active });
    },

    /** Add a new listing (from agent portal). */
    add(data) {
      const all     = lsGet(KEYS.LISTINGS) || [];
      const listing = {
        id          : genId('prop'),
        views       : 0,
        saves       : 0,
        inquiries   : 0,
        approved    : false,
        active      : false,
        featured    : false,
        listedDate  : new Date().toISOString().slice(0, 10),
        ...data,
      };
      all.push(listing);
      lsSet(KEYS.LISTINGS, all);
      return listing;
    },

    /** Update listing fields. */
    update(id, data) {
      this._update(id, data);
    },

    /** Delete a listing by id. */
    delete(id) {
      const all = (lsGet(KEYS.LISTINGS) || []).filter(l => l.id !== id);
      lsSet(KEYS.LISTINGS, all);
    },

    /** Increment view count and return new count. */
    incrementViews(id) {
      const views   = lsGet(KEYS.VIEWS) || {};
      views[id]     = (views[id] || 0) + 1;
      lsSet(KEYS.VIEWS, views);

      /* Also persist to listing record */
      const listing = this.getById(id);
      if (listing) this._update(id, { views: (listing.views || 0) + 1 });

      return views[id];
    },

    /** Private: update a listing by id. */
    _update(id, data) {
      const all = lsGet(KEYS.LISTINGS) || [];
      const idx = all.findIndex(l => l.id === id);
      if (idx !== -1) {
        all[idx] = { ...all[idx], ...data };
        lsSet(KEYS.LISTINGS, all);
      }
    },

    /** Return neighbourhood info for a given neighbourhood name. */
    getNeighbourhood(name) {
      return SEED_NEIGHBOURHOODS[name] || SEED_NEIGHBOURHOODS.default;
    },

    /** Return similar listings (same type, different id). */
    getSimilar(listing, limit = 3) {
      return this.getAll()
        .filter(l => l.id !== listing.id && l.type === listing.type)
        .slice(0, limit);
    },
  };

  /* ==========================================================
     USERS API
  ========================================================== */
  const Users = {

    getAll() {
      return lsGet(KEYS.USERS) || [];
    },

    getById(id) {
      return this.getAll().find(u => u.id === id) || null;
    },

    getByEmail(email) {
      return this.getAll().find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
    },

    /** Verify credentials. Returns user object or null. */
    authenticate(email, password) {
      const user = this.getByEmail(email);
      if (!user) return null;
      if (user.password !== password) return null;
      if (user.suspended) return null;
      return user;
    },

    /** Register a new user. Returns the new user or null if email taken. */
    register(data) {
      if (this.getByEmail(data.email)) return null;

      const all  = this.getAll();
      const user = {
        id        : genId('user'),
        role      : data.role || 'buyer',
        firstName : data.firstName,
        lastName  : data.lastName,
        email     : data.email,
        password  : data.password,
        phone     : data.phone || '',
        avatar    : `https://ui-avatars.com/api/?name=${encodeURIComponent(data.firstName + '+' + data.lastName)}&background=C9A84C&color=0A1628&size=200`,
        joinedDate: new Date().toISOString().slice(0, 10),
        bio       : '',
        favorites : [],
        alerts    : [],
        active    : true,
        suspended : false,
      };

      all.push(user);
      lsSet(KEYS.USERS, all);
      return user;
    },

    update(id, data) {
      const all = this.getAll();
      const idx = all.findIndex(u => u.id === id);
      if (idx !== -1) {
        /* Never let the update overwrite role or id */
        const { id: _i, role: _r, ...safe } = data;
        all[idx] = { ...all[idx], ...safe };
        lsSet(KEYS.USERS, all);
        return all[idx];
      }
      return null;
    },

    suspend(id) {
      this.update(id, { suspended: true, active: false });
    },

    unsuspend(id) {
      this.update(id, { suspended: false, active: true });
    },

    delete(id) {
      const all = this.getAll().filter(u => u.id !== id);
      lsSet(KEYS.USERS, all);
    },

    /** Return all agents. */
    getAgents() {
      return this.getAll().filter(u => u.role === 'agent');
    },

    /** Return all buyers. */
    getBuyers() {
      return this.getAll().filter(u => u.role === 'buyer');
    },
  };

  /* ==========================================================
     SESSION API (current logged-in user)
  ========================================================== */
  const Session = {

    get() {
      return lsGet(KEYS.SESSION);
    },

    /** Returns full user object for current session. */
    getUser() {
      const session = this.get();
      if (!session) return null;
      return Users.getById(session.id);
    },

    start(user) {
      lsSet(KEYS.SESSION, {
        id       : user.id,
        role     : user.role,
        firstName: user.firstName,
        email    : user.email,
        avatar   : user.avatar,
        loginAt  : new Date().toISOString(),
      });
    },

    end() {
      localStorage.removeItem(KEYS.SESSION);
    },

    isLoggedIn() {
      return !!this.get();
    },

    hasRole(role) {
      const s = this.get();
      return s ? s.role === role : false;
    },
  };

  /* ==========================================================
     FAVORITES API
  ========================================================== */
  const Favorites = {

    _getAll() {
      return lsGet(KEYS.FAVORITES) || {};
    },

    /** Return array of listing ids for a user. */
    getForUser(userId) {
      return this._getAll()[userId] || [];
    },

    /** Return full listing objects for a user. */
    getListingsForUser(userId) {
      const ids = this.getForUser(userId);
      return ids.map(id => Listings.getById(id)).filter(Boolean);
    },

    isFavorited(userId, listingId) {
      return this.getForUser(userId).includes(listingId);
    },

    /** Toggle favorite; returns new state (true = favorited). */
    toggle(userId, listingId) {
      const all  = this._getAll();
      const list = all[userId] || [];
      const idx  = list.indexOf(listingId);

      if (idx === -1) {
        list.push(listingId);
        /* Increment saves counter on listing */
        const l = Listings.getById(listingId);
        if (l) Listings._update(listingId, { saves: (l.saves || 0) + 1 });
      } else {
        list.splice(idx, 1);
        const l = Listings.getById(listingId);
        if (l) Listings._update(listingId, { saves: Math.max(0, (l.saves || 0) - 1) });
      }

      all[userId] = list;
      lsSet(KEYS.FAVORITES, all);
      return idx === -1; // true if just added
    },

    remove(userId, listingId) {
      const all  = this._getAll();
      all[userId] = (all[userId] || []).filter(id => id !== listingId);
      lsSet(KEYS.FAVORITES, all);
    },
  };

  /* ==========================================================
     MESSAGES / INQUIRIES API
  ========================================================== */
  const Messages = {

    getAll() {
      return lsGet(KEYS.MESSAGES) || [];
    },

    /** Messages where to === userId (inbox). */
    getInbox(userId) {
      return this.getAll().filter(m => m.to === userId);
    },

    /** Messages where from === userId (sent). */
    getSent(userId) {
      return this.getAll().filter(m => m.from === userId);
    },

    /** Messages between two users about a listing. */
    getThread(listingId, userId1, userId2) {
      return this.getAll().filter(m =>
        m.listingId === listingId &&
        ((m.from === userId1 && m.to === userId2) ||
         (m.from === userId2 && m.to === userId1))
      );
    },

    /** Count unread messages for a user. */
    countUnread(userId) {
      return this.getAll().filter(m => m.to === userId && !m.read).length;
    },

    /** Send a new message. */
    send(data) {
      const all = this.getAll();
      const msg = {
        id       : genId('msg'),
        from     : data.from,
        to       : data.to,
        listingId: data.listingId || null,
        subject  : data.subject  || 'New Message',
        body     : data.body,
        timestamp: new Date().toISOString(),
        read     : false,
        thread   : [{ from: data.from, body: data.body, timestamp: new Date().toISOString() }],
      };
      all.push(msg);
      lsSet(KEYS.MESSAGES, all);

      /* Increment listing inquiries counter */
      if (data.listingId) {
        const l = Listings.getById(data.listingId);
        if (l) Listings._update(data.listingId, { inquiries: (l.inquiries || 0) + 1 });
      }

      return msg;
    },

    /** Reply to a thread. */
    reply(msgId, fromId, body) {
      const all = this.getAll();
      const idx = all.findIndex(m => m.id === msgId);
      if (idx === -1) return null;

      all[idx].thread.push({ from: fromId, body, timestamp: new Date().toISOString() });
      all[idx].read = false; // mark unread for recipient
      lsSet(KEYS.MESSAGES, all);
      return all[idx];
    },

    markRead(msgId) {
      const all = this.getAll();
      const idx = all.findIndex(m => m.id === msgId);
      if (idx !== -1) {
        all[idx].read = true;
        lsSet(KEYS.MESSAGES, all);
      }
    },

    delete(msgId) {
      lsSet(KEYS.MESSAGES, this.getAll().filter(m => m.id !== msgId));
    },
  };

  /* ==========================================================
     ALERTS API
  ========================================================== */
  const Alerts = {

    getAll() {
      return lsGet(KEYS.ALERTS) || [];
    },

    getForUser(userId) {
      return this.getAll().filter(a => a.userId === userId);
    },

    add(data) {
      const all   = this.getAll();
      const alert = {
        id         : genId('alert'),
        userId     : data.userId,
        name       : data.name,
        filters    : data.filters,
        frequency  : data.frequency || 'Daily',
        createdDate: new Date().toISOString().slice(0, 10),
        active     : true,
        lastMatch  : 0,
      };
      all.push(alert);
      lsSet(KEYS.ALERTS, all);
      return alert;
    },

    toggle(alertId) {
      const all = this.getAll();
      const idx = all.findIndex(a => a.id === alertId);
      if (idx !== -1) {
        all[idx].active = !all[idx].active;
        lsSet(KEYS.ALERTS, all);
      }
    },

    delete(alertId) {
      lsSet(KEYS.ALERTS, this.getAll().filter(a => a.id !== alertId));
    },
  };

  /* ==========================================================
     ANALYTICS API (for agent portal)
  ========================================================== */
  const Analytics = {

    /** Return per-listing stats for an agent. */
    getAgentStats(agentId) {
      const listings = Listings.getByAgent(agentId, true);
      const total    = listings.reduce(
        (acc, l) => ({
          views    : acc.views     + (l.views     || 0),
          saves    : acc.saves     + (l.saves     || 0),
          inquiries: acc.inquiries + (l.inquiries || 0),
        }),
        { views: 0, saves: 0, inquiries: 0 }
      );
      return { listings, total };
    },

    /** Return platform-wide stats for admin. */
    getSiteStats() {
      const allUsers    = Users.getAll();
      const allListings = Listings.getAll(true);
      const allMessages = Messages.getAll();

      return {
        totalUsers    : allUsers.length,
        totalBuyers   : allUsers.filter(u => u.role === 'buyer').length,
        totalAgents   : allUsers.filter(u => u.role === 'agent').length,
        totalListings : allListings.length,
        activeListings: allListings.filter(l => l.active).length,
        pendingListings: allListings.filter(l => !l.approved).length,
        totalMessages : allMessages.length,
        totalViews    : allListings.reduce((a, l) => a + (l.views || 0), 0),
        totalSaves    : allListings.reduce((a, l) => a + (l.saves || 0), 0),
      };
    },

    /**
     * Build bar-chart data (last 7 days) for a listing.
     * Views are spread pseudo-randomly for demo purposes.
     */
    getListingViewChart(listingId) {
      const listing = Listings.getById(listingId);
      if (!listing) return [];

      const total  = listing.views || 0;
      const labels = [];
      const data   = [];

      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        labels.push(d.toLocaleDateString('en-US', { weekday: 'short' }));

        /* Pseudo-random distribution summing to ~total */
        const weight = i === 0 ? 0.25 : (Math.random() * 0.15 + 0.05);
        data.push(Math.round(total * weight));
      }

      return { labels, data };
    },
  };

  /* ==========================================================
     TESTIMONIALS API
  ========================================================== */
  const Testimonials = {
    getAll() { return SEED_TESTIMONIALS; },
  };

  /* ==========================================================
     PUBLIC API
  ========================================================== */
  return {
    /* Initialise */
    init() { seed(); },

    /* Sub-modules */
    Listings,
    Users,
    Session,
    Favorites,
    Messages,
    Alerts,
    Analytics,
    Testimonials,

    /* Helpers exposed globally */
    utils: { lsGet, lsSet, genId, formatPrice, formatNumber, timeAgo },

    /* Constants */
    KEYS,

    /* Enums for dropdowns */
    PROPERTY_TYPES : ['House', 'Apartment', 'Condo', 'Townhouse', 'Villa',
                      'Penthouse', 'Loft', 'Studio', 'Chalet'],
    LISTING_STATUSES: ['For Sale', 'For Rent'],
    SORT_OPTIONS   : [
      { value: 'newest',     label: 'Newest'       },
      { value: 'popular',    label: 'Most Popular'  },
      { value: 'price_asc',  label: 'Price: Low–High' },
      { value: 'price_desc', label: 'Price: High–Low' },
    ],
    US_STATES: [
      'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA',
      'HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
      'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
      'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
      'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY',
    ],
  };

})();

/* ── Auto-initialise on script load ── */
document.addEventListener('DOMContentLoaded', () => LuxeData.init());

/* ── Make available globally ── */
window.LuxeData = LuxeData;
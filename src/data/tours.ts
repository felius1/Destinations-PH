export interface TourPackage {
  id: string;
  name: string;
  duration: string;
  priceManila: number;
  priceProvince: number;
  reservationFee: number;
  description: string;
  itinerary: string[];
  inclusions: string[];
  exclusions: string[];
  schedules: string[];
  accommodations: string;
  promo?: string;
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  priceRange: string;
  tours: TourPackage[];
  category: 'Land Tours' | 'Domestic Tours' | 'International';
}

export const DESTINATIONS: Destination[] = [
  {
    id: "boracay",
    name: "Boracay",
    category: 'Domestic Tours',
    description: "The world-famous white sand beach. Crystal clear waters and vibrant island life.",
    image: "https://images.unsplash.com/photo-1533423996375-f914ab180edc?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱7,465 - ₱15,025",
    tours: [
      {
        id: "boracay-pkg",
        name: "Boracay Standard Package",
        duration: "3D2N / 4D3N / 5D4N",
        priceManila: 7465,
        priceProvince: 7465,
        reservationFee: 2000,
        description: "Standard Inclusions: Roundtrip Airport Transfer, Hotel Accommodation, Tours/Activities, Breakfast.",
        itinerary: [
          "3D2N: 2 pax - ₱9,050/head | 9-10 pax - ₱7,465/head",
          "4D3N: 2 pax - ₱12,025/head | 9-10 pax - ₱9,985/head",
          "5D4N: 2 pax - ₱15,025/head | 9-10 pax - ₱12,505/head"
        ],
        inclusions: ["5-Star Hotel Accommodation", "Daily Breakfast", "Roundtrip Airport Transfer"],
        exclusions: ["Other water activities", "Personal Expenses", "Other Meals"],
        schedules: ["Daily Availability"],
        accommodations: "5-Star Hotel",
        promo: "Package with airfare is subject to quotation."
      }
    ]
  },
  {
    id: "cebu-bohol",
    name: "Cebu & Bohol",
    category: 'Domestic Tours',
    description: "Experience the Best of Central Visayas. From Cebu City's heritage to Bohol's Chocolate Hills.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱5,548 - ₱9,698",
    tours: [
      {
        id: "cebu-3d2n",
        name: "3D2N Cebu Tour Package",
        duration: "3 Days, 2 Nights",
        priceManila: 5548,
        priceProvince: 5548,
        reservationFee: 2000,
        description: "Cebu city tour, Moalboal and Badian, Oslob and Simala.",
        itinerary: ["2 pax - ₱6,698/head", "5-6 pax - ₱5,898/head", "9-10 pax - ₱5,548/head"],
        inclusions: ["3-4 Star Hotel", "Roundtrip Airport Transfer", "Transportation (Land & Sea)", "Boat, snorkeling gears, life jacket", "Guiding"],
        exclusions: ["Airfare", "Foods / Meals", "Optional Activities"],
        schedules: ["Daily"],
        accommodations: "Rana Hotel, RF Suit, Gravino Tourist Inn",
        promo: "Land Arrangement as of August 2025"
      },
      {
        id: "cebu-bohol-4d3n",
        name: "4D3N Cebu-Bohol Package",
        duration: "4 Days, 3 Nights",
        priceManila: 8549,
        priceProvince: 8549,
        reservationFee: 2000,
        description: "Cebu City Tour, Moalboal, Oslob, Simala, and Bohol countryside Tour.",
        itinerary: ["2 pax - ₱9,698/head", "5-6 pax - ₱9,198/head", "9-10 pax - ₱8,549/head"],
        inclusions: ["3-4 Star Hotel", "Roundtrip Airport Transfer", "Transportation (Land & Sea)", "Boat, snorkeling gears, life jacket", "Guiding"],
        exclusions: ["Airfare", "Foods / Meals", "Optional Activities"],
        schedules: ["Daily"],
        accommodations: "Rana Hotel, RF Suit, Gravino Tourist Inn",
        promo: "Land Arrangement as of August 2025"
      }
    ]
  },
  {
    id: "coron",
    name: "Coron, Palawan",
    category: 'Domestic Tours',
    description: "Dive into the shipwrecks and crystal lagoons of Coron. The Ultimate Island Hopping destination.",
    image: "https://images.unsplash.com/photo-1598560917505-59a3ad5246ca?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱5,699 Only",
    tours: [
      {
        id: "coron-land-2pax",
        name: "3D2N Coron Land Arrangement",
        duration: "3 Days, 2 Nights",
        priceManila: 5699,
        priceProvince: 5699,
        reservationFee: 2000,
        description: "Coron Ultimate Island Tour (Kayangan Lake, Twin Lagoon, Sunset beach, Reef Garden, Skeleton Wreck, Coral Garden, CYC Beach).",
        itinerary: [
          "Day 1: Arrival, Transfer to Hotel",
          "Day 2: Coron Ultimate Island Tour",
          "Day 3: Breakfast, Departure"
        ],
        inclusions: ["SIC Roundtrip Airport Transfer", "Hotel (Mountain View Garden Inn)", "Breakfast", "SIC Coron Ultimate Island Tour"],
        exclusions: ["Airfare", "Tipping", "Extra meals", "Personal expenses"],
        schedules: ["Daily"],
        accommodations: "Mountain View Garden Inn",
        promo: "Price for 2 Pax based. Peak season rates apply."
      }
    ]
  },
  {
    id: "el-nido",
    name: "El Nido, Palawan",
    category: 'Domestic Tours',
    description: "Towering limestone cliffs and hidden lagoons. Explore the world's most beautiful islands.",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱6,299 Only",
    tours: [
      {
        id: "elnido-land-2pax",
        name: "3D2N El Nido Land Arrangement",
        duration: "3 Days, 2 Nights",
        priceManila: 6299,
        priceProvince: 6299,
        reservationFee: 2000,
        description: "SIC Tour A Island Hopping (Big Lagoon, Shimisu Island, Secret Lagoon, Seven Commando Beach, Payong-payong Beach).",
        itinerary: [
          "Day 1: Arrival PPS, Van to El Nido (6-7 hrs)",
          "Day 2: Tour A Island Hopping",
          "Day 3: Breakfast, Transfer to PPS"
        ],
        inclusions: ["SIC Roundtrip Van Transfer (PPS-ENI-PPS)", "Hotel (Bayview Country Inn)", "Breakfast", "SIC Tour A Island Hopping"],
        exclusions: ["Airfare", "Tipping", "Eco-tourism fee", "Personal expenses"],
        schedules: ["Daily"],
        accommodations: "Bayview Country Inn",
        promo: "Price for 2 Pax based. Peak season rates apply."
      }
    ]
  },
  {
    id: "balabac",
    name: "Balabac, Palawan",
    category: 'Domestic Tours',
    description: "The last frontier of Palawan. Virgin islands and absolute serenity.",
    image: "https://images.unsplash.com/photo-1621614792617-69b0fa6043bc?auto=format&fit=crop&q=80&w=1000",
    priceRange: "Quote Required",
    tours: [
      {
        id: "balabac-pkg",
        name: "Balabac Expedition",
        duration: "Flexible",
        priceManila: 0,
        priceProvince: 0,
        reservationFee: 3000,
        description: "Explore the southernmost group of islands in Palawan.",
        itinerary: ["Customized based on travel dates"],
        inclusions: ["Full Board Meals", "Island Hopping", "Alternative Accommodations"],
        exclusions: ["Airfare", "Personal expenses"],
        schedules: ["Contact for dates"],
        accommodations: "Standard Hotels or Island Camping",
        promo: "Package with airfare is subject to quotation."
      }
    ]
  },
  {
    id: "elnido-pps",
    name: "El Nido + Puerto Princesa",
    category: 'Domestic Tours',
    description: "Experience the best of mainland Palawan. From the Underground River to the cliffs of El Nido.",
    image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=1000",
    priceRange: "Quote Required",
    tours: [
      {
        id: "enip-pps-pkg",
        name: "Palawan Mainland Combo",
        duration: "Flexible",
        priceManila: 0,
        priceProvince: 0,
        reservationFee: 3000,
        description: "Combined tour of Puerto Princesa and El Nido.",
        itinerary: ["Customized based on travel dates"],
        inclusions: ["Roundtrip Transfers", "Accommodations", "Standard Tours"],
        exclusions: ["Airfare", "Meals not mentioned"],
        schedules: ["Year-round"],
        accommodations: "Local partner hotels",
        promo: "Package with airfare is subject to quotation."
      }
    ]
  },
  {
    id: "puerto-princesa",
    name: "Puerto Princesa",
    category: 'Domestic Tours',
    description: "Home of the Underground River. A perfect mix of nature and city adventure.",
    image: "https://images.unsplash.com/photo-1579712015024-5d5d852a4e40?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱4,500 - ₱6,500",
    tours: [
      {
        id: "pps-3d2n",
        name: "3D2N PPS Package",
        duration: "3 Days, 2 Nights",
        priceManila: 4500,
        priceProvince: 4500,
        reservationFee: 1500,
        description: "City Tour and Underground River Adventure.",
        itinerary: ["Day 1: Arrival & City Tour", "Day 2: Underground River / Honda Bay Tour", "Day 3: Souvenir shopping & Departure"],
        inclusions: ["Airport Transfers", "Hotel Accommodation", "Breakfast", "City Tour / Underground River Tour"],
        exclusions: ["Airfare", "Environmental fees"],
        schedules: ["Year-round"],
        accommodations: "Local Standard Hotel",
        promo: "Available for Solo or Group"
      }
    ]
  },
  {
    id: "tri-city-palawan",
    name: "Tri-City Palawan",
    category: 'Domestic Tours',
    description: "The ultimate Palawan journey. Puerto Princesa + El Nido + Coron in one epic trip. Contact us for a personalized package quotation.",
    image: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&q=80&w=1000",
    priceRange: "Quote Required",
    tours: [
      {
        id: "tricity-pkg",
        name: "Full Palawan Package",
        duration: "Flexible (7-10 Days)",
        priceManila: 0,
        priceProvince: 0,
        reservationFee: 5000,
        description: "Standard Inclusions apply to all cities. Please provide: No. of Adults, No. of Kids (age), Origin Airport, Destination (e.g. Boracay, Coron, El Nido), Preferred Hotel, Travel Date.",
        itinerary: ["Customized based on travel dates"],
        inclusions: ["All transfers", "Hotels", "Main Island Hopping Tours"],
        exclusions: ["Airfare", "Personal expenses"],
        schedules: ["Contact for availability"],
        accommodations: "Multiple properties",
        promo: "Package with airfare is subject to quotation."
      }
    ]
  },
  {
    id: "ilocos",
    name: "Ilocos",
    category: 'Land Tours',
    description: "Vigan-Laoag-Pagudpud Heritage & Adventure. Explore Calle Crisologo, windmills, and white beaches.",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱3,249 - ₱4,250",
    tours: [
      {
        id: "ilocos-3d2n",
        name: "3D2N Ilocos Tour",
        duration: "3 Days, 2 Nights",
        priceManila: 3249,
        priceProvince: 4250,
        reservationFee: 1000,
        description: "Explore the heritage city of Vigan, the landmarks of Laoag, and the scenic beauty of Pagudpud.",
        itinerary: [
          "Day 1: Vigan Heritage Village, Calle Crisologo, Hidden Garden",
          "Day 2: Pagudpud, Bangui Windmills, Blue Lagoon, Patapat Viaduct",
          "Day 3: Laoag City Tour (Paoay Church, Sand Dunes) and Departure"
        ],
        inclusions: [
          "Roundtrip Van Transfer",
          "2 Nights Accommodation (Transient House, Room Sharing)",
          "Complimentary Breakfast (2nd and 3rd day)",
          "Vigan-Laoag-Pagudpud Tour"
        ],
        exclusions: [
          "Entrance fees",
          "4x4 Sand Dunes fee",
          "Any personal expenses or optional tours",
          "Anything not mentioned in inclusions"
        ],
        schedules: [
          "May 8-10, 2026",
          "May 15-17, 2026",
          "May 22-24, 2026",
          "May 29-31, 2026"
        ],
        accommodations: "Transient house, room sharing",
        promo: "13+1 SPECIAL OFFER for EXCLUSIVE/PRIVATE TOUR"
      }
    ]
  },
  {
    id: "sagada",
    name: "Sagada",
    category: 'Land Tours',
    description: "Experience the sea of clouds and the mystical hanging coffins in the Cordillera mountains.",
    image: "https://images.unsplash.com/photo-1528642463366-83ca69b9d62d?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱3,549 - ₱4,049",
    tours: [
      {
        id: "sagada-3d2n",
        name: "3D2N Sagada Tour",
        duration: "3 Days, 2 Nights",
        priceManila: 3549,
        priceProvince: 4049,
        reservationFee: 1000,
        description: "A retreat into the clouds. Visit echo valley, sumaguing cave, and enjoy the cold breeze.",
        itinerary: [
          "Day 1: Arrival, Lumiang & Sumaguing Cave Connection",
          "Day 2: Kiltepan/Marlboro Hills Sunrise, Echo Valley, Hanging Coffins",
          "Day 3: Bomod-ok Falls, Sagada Weaving and Departure"
        ],
        inclusions: [
          "Roundtrip Van Transfer",
          "Accommodation (Transient House, Room Sharing)"
        ],
        exclusions: [
          "Meals",
          "Environmental fees",
          "Registration fees",
          "Entrance fees",
          "Tour guide",
          "Any personal expenses"
        ],
        schedules: [
          "May 22-24, 2026",
          "June 12-14, 2026"
        ],
        accommodations: "Sagada Transient House",
        promo: "Available for Solo, Joiners, Exclusive Tour"
      }
    ]
  },
  {
    id: "baguio",
    name: "Baguio",
    category: 'Land Tours',
    description: "Escape to the Summer Capital and enjoy the cool breeze and pine trees.",
    image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱2,500 - ₱3,900",
    tours: [
      {
        id: "baguio-2d1n",
        name: "2D1N Baguio Getaway",
        duration: "2 Days, 1 Night",
        priceManila: 2500,
        priceProvince: 2900,
        reservationFee: 1000,
        description: "The classic Baguio experience. Mines View, Wright Park, Strawberry Farm.",
        itinerary: [
          "Day 1: Mines View Park, Mansion House, Wright Park",
          "Day 2: Strawberry Farm, BenCab Museum, Session Road"
        ],
        inclusions: [
          "Roundtrip Van Transfer",
          "Accommodation (Transient House, Room Sharing)",
          "Baguio Tour"
        ],
        exclusions: [
          "Entrance fees",
          "Meals",
          "Personal expenses"
        ],
        schedules: [
          "May 9-10, 2026",
          "June 20-21, 2026",
          "July 18-19, 2026"
        ],
        accommodations: "Baguio Transient House",
        promo: "13+1 SPECIAL OFFER for Exclusive Tour"
      },
      {
        id: "baguio-3d2n",
        name: "3D2N Baguio Adventure",
        duration: "3 Days, 2 Nights",
        priceManila: 3500,
        priceProvince: 3900,
        reservationFee: 1000,
        description: "Extended stay in Baguio with extra sightseeing.",
        itinerary: [
          "Day 1: Arrival, Mines View, Mansion House",
          "Day 2: Camp John Hay, Burnham Park, Session Road",
          "Day 3: Strawberry Farm, Bell Church and Departure"
        ],
        inclusions: [
          "Roundtrip Van Transfer",
          "Accommodation (2 Nights, Transient House)",
          "Baguio Tour"
        ],
        exclusions: [
          "Meals",
          "Entrance Fees",
          "Personal Expenses"
        ],
        schedules: [
          "May 15-17, 2026",
          "June 12-14, 2026",
          "July 24-26, 2026"
        ],
        accommodations: "Baguio Transient House",
        promo: "Open for Joiners Solo or Group"
      }
    ]
  },
  {
    id: "la-union",
    name: "La Union",
    category: 'Land Tours',
    description: "Surf, eat, and relax at the surfing capital of the North. Elyu vibes await.",
    image: "https://images.unsplash.com/photo-1542323091-fe69806e00e4?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱2,399 - ₱3,199",
    tours: [
      {
        id: "elu-2d1n",
        name: "2D1N La Union Tour",
        duration: "2 Days, 1 Night",
        priceManila: 2399,
        priceProvince: 3199,
        reservationFee: 1000,
        description: "Catch the sunset at Flotsam & Jetsam and learn to surf in San Juan.",
        itinerary: [
          "Day 1: Arrival, Surf Lessons, Beach Chill",
          "Day 2: Tangadan Falls, Ma-Cho Temple, Halo-halo de Iloko"
        ],
        inclusions: [
          "Roundtrip Van Transfer",
          "Accommodation (Transient House, Room Sharing)",
          "Breakfast (2nd day)",
          "La Union Tour"
        ],
        exclusions: [
          "Entrance fees",
          "Surf Instructor (Optional)",
          "Personal expenses"
        ],
        schedules: [
          "May 16-17, 2026",
          "June 20-21, 2026"
        ],
        accommodations: "San Juan Beach Resort",
        promo: "Open for Joiners Solo or Group"
      }
    ]
  },
  {
    id: "buscalan",
    name: "Buscalan",
    category: 'Land Tours',
    description: "Meet Apo Whang-Od and experience the rich culture of the Butbut tribe in Kalinga.",
    image: "https://images.unsplash.com/photo-1571409575971-f925f483c65e?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱3,849 - ₱4,249",
    tours: [
      {
        id: "buscalan-2d1n",
        name: "2D1N Buscalan Tour",
        duration: "2 Days, 1 Night",
        priceManila: 3849,
        priceProvince: 4249,
        reservationFee: 1000,
        description: "A spiritual and cultural journey to the mountains of Kalinga.",
        itinerary: [
          "Day 1: Trek to Buscalan, Meeting with Apo Whang-Od, Tattoo session",
          "Day 2: Village tour, waterfalls visit, trek down"
        ],
        inclusions: [
          "Roundtrip Van Transfer",
          "Homestay (Transient House, Room Sharing)",
          "3 Hosted Meals (Lunch, Dinner, Breakfast)",
          "Unli Coffee & Unli Rice",
          "Environmental fees",
          "Local Guide Fees"
        ],
        exclusions: [
          "Tattoo fees",
          "Any personal expenses or optional tours",
          "Anything not mentioned in inclusions"
        ],
        schedules: [
          "May 9-10, 2026",
          "May 23-24, 2026",
          "June 13-14, 2026"
        ],
        accommodations: "Homestay in Buscalan (Transient House/Room Sharing)",
        promo: "13+1 SPECIAL OFFER for EXCLUSIVE/PRIVATE TOUR"
      }
    ]
  },
  {
    id: "dingalan",
    name: "Dingalan",
    category: 'Land Tours',
    description: "The Batanes of the East. Panoramic views of the mountains and the Pacific Ocean.",
    image: "https://images.unsplash.com/photo-1541414779316-956a5084c0d4?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱1,850 - ₱2,450",
    tours: [
      {
        id: "dingalan-day",
        name: "Day Tour - Dingalan",
        duration: "Day Tour",
        priceManila: 1850,
        priceProvince: 2450,
        reservationFee: 1000,
        description: "Breathtaking views and fresh seafood in the Aurora province.",
        itinerary: [
          "White Beach",
          "Mountain View Deck",
          "Lighthouse",
          "Lamao Caves",
          "Tanawan Falls"
        ],
        inclusions: [
          "Roundtrip Van Transfer",
          "Boat Transfer",
          "Boodle lunch",
          "Cottage",
          "Local tour guide",
          "Entrance fee",
          "Ecological fee"
        ],
        exclusions: [
          "Travel Insurance",
          "Breakfast/Snacks",
          "Personal expenses"
        ],
        schedules: [
          "Available weekly for joiners"
        ],
        accommodations: "N/A",
        promo: "Open for Joiners"
      }
    ]
  },
  {
    id: "tagaytay",
    name: "Tagaytay",
    category: 'Land Tours',
    description: "Cool weather and Taal Lake views. Perfect quick getaway near Manila.",
    image: "https://images.unsplash.com/photo-1511216335778-7cb8f49fa7a3?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱900 Only",
    tours: [
      {
        id: "tagaytay-day",
        name: "Day Tour - Tagaytay",
        duration: "Day Tour",
        priceManila: 900,
        priceProvince: 900,
        reservationFee: 500,
        description: "A fun-filled day visiting Tagaytay's most popular leisure spots.",
        itinerary: [
          "Nuvali",
          "Perlas ng Silang",
          "People's Park",
          "Crosswind",
          "SVD Farm",
          "Pink Sisters Church",
          "Sky Ranch"
        ],
        inclusions: [
          "Roundtrip Van Transfer",
          "Gas-Toll gate-Driver’s meal and fee",
          "Tagaytay Tour"
        ],
        exclusions: [
          "Meals",
          "Entrance fees",
          "Personal expenses"
        ],
        schedules: [
          "Available weekly for joiners"
        ],
        accommodations: "N/A",
        promo: "From Lucena-San Pablo-Batangas joiners only"
      }
    ]
  },
  {
    id: "bangkok",
    name: "Bangkok, Thailand",
    category: 'International',
    description: "Explore the vibrant streets, temples, and markets of Bangkok. Includes City Tour and Seafood Lunch Buffet.",
    image: "https://images.unsplash.com/photo-1504214208698-ea1919a2f9e5?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱22,888 - ₱28,888",
    tours: [
      {
        id: "bangkok-4d3n",
        name: "4D3N Bangkok Classic",
        duration: "4 Days, 3 Nights",
        priceManila: 22888,
        priceProvince: 22888,
        reservationFee: 5000,
        description: "Includes Roundtrip Airfare, Hotel, City Tour, and Free Travel Insurance.",
        itinerary: [
          "Day 1: Arrival in Bangkok, Transfer to Hotel",
          "Day 2: City Tour (Marble Temple, Gems Gallery, Wat Arun via Shuttle Boat), Seafood Lunch Buffet",
          "Day 3: Free day or Optional Tours (Maeklong Railway/Floating Market)",
          "Day 4: Departure"
        ],
        inclusions: [
          "Roundtrip Airfare Ticket",
          "Round-trip Airport-Hotel Transfers",
          "Travel Insurance (6 mos - 75 yrs)",
          "Hotel Accommodation with Breakfast",
          "Bangkok City Tour with Seafood Lunch Buffet",
          "Licensed Professional Tour Guide"
        ],
        exclusions: [
          "PH Travel Tax: PHP 1,620",
          "Baggage Allowance",
          "Personal expenses"
        ],
        schedules: [
          "May 02-05, 2026 (₱23,888)",
          "May 09-12, 2026 (₱23,888)",
          "June 13-16, 2026 (₱24,888)",
          "Oct 28-31, 2026 (₱25,888)",
          "Dec 23-26, 2026 (₱28,888)"
        ],
        accommodations: "Standard 3-Star Hotel",
        promo: "FREE Travel Insurance (6 mos–75 years old)"
      }
    ]
  },
  {
    id: "hanoi-sapa-halong",
    name: "Hanoi-Sapa-Halong",
    category: 'International',
    description: "The complete Northern Vietnam experience. Sapa mountains, Fansipan Peak, and Ha Long Bay cruise.",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱30,888 - ₱39,888",
    tours: [
      {
        id: "hanoi-5d4n",
        name: "5D4N Triple VIetnam Adventure",
        duration: "5 Days, 4 Nights",
        priceManila: 30888,
        priceProvince: 30888,
        reservationFee: 5000,
        description: "Full board meals, Fansipan Cable Car, and Halong Boat Trip included.",
        itinerary: [
          "Day 1: Arrival, Transfer to Sapa, Cat Cat Village",
          "Day 2: Fansipan Mountain Peak & Moana Check-point",
          "Day 3: Return to Hanoi, City Tour (Ho Chi Minh Mausoleum, One Pillar Pagoda)",
          "Day 4: Halong Bay Boat Trip with Lunch, Return to Hanoi",
          "Day 5: Departure"
        ],
        inclusions: [
          "Roundtrip Airfare",
          "Full Board Meals (except Day 1/4 dinner)",
          "Fansipan Cable Car + 1-way Train",
          "Halong Boat Trip",
          "Hotel & Transfers",
          "Travel Insurance"
        ],
        exclusions: [
          "PH Travel Tax ₱1,620",
          "Guide Tipping (USD $5/day)",
          "Baggage Allowance"
        ],
        schedules: [
          "Jul 17-21, 2026 (₱30,888)",
          "Oct 29-Nov 02, 2026 (₱39,888)",
          "Dec 23-27, 2026 (₱39,888)"
        ],
        accommodations: "3-Star Hotels in Hanoi & Sapa",
        promo: "Full Board Meals Included"
      }
    ]
  },
  {
    id: "taiwan",
    name: "Taiwan",
    category: 'International',
    description: "Discover the beauty of Taiwan. From the Zhongshe Flower Market to the iconic Taipei 101.",
    image: "https://images.unsplash.com/photo-1470004914212-05527e49370b?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱25,888 - ₱33,888",
    tours: [
      {
        id: "taiwan-4d3n",
        name: "4D3N Taiwan Highlights",
        duration: "4 Days, 3 Nights",
        priceManila: 25888,
        priceProvince: 25888,
        reservationFee: 5000,
        description: "Includes Sun Moon Lake Cruise, Taipei 101, and Pingxi Sky Lantern experience.",
        itinerary: [
          "Day 1: Arrival, Zhongshe Flower Market, Night Market",
          "Day 2: Sun Moon Lake Cruise, DIY Pineapple Pastry, Taipei 101",
          "Day 3: Free Day for Leisure",
          "Day 4: Yehliu Geological Park, Pingxi Sky Lantern, Departure"
        ],
        inclusions: [
          "Roundtrip Airfare",
          "20KG Baggage (via Air Asia)",
          "Sun Moon Lake Cruise",
          "Pingxi Sky Lantern",
          "Hotel & Breakfast"
        ],
        exclusions: [
          "PH Travel Tax ₱1,620",
          "Guide Tipping ($5/day)"
        ],
        schedules: [
          "Jul 10-14, 2026 (₱25,888)",
          "Dec 03-07, 2026 (₱27,888)",
          "Dec 23-26, 2026 (₱33,888)"
        ],
        accommodations: "Taichung & Taipei Hotels",
        promo: "Baggage Allowance Included"
      }
    ]
  },
  {
    id: "bali",
    name: "Bali, Indonesia",
    category: 'International',
    description: "The Gods' Island. Uluwatu Temple sunsets, Ubud rice terraces, and Kintamani volcano views.",
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱21,888 - ₱30,588",
    tours: [
      {
        id: "bali-4d3n",
        name: "4D3N Bali Explorer",
        duration: "4 Days, 3 Nights",
        priceManila: 21888,
        priceProvince: 21888,
        reservationFee: 5000,
        description: "Choose between Free & Easy or With Tour package.",
        itinerary: [
          "Day 1: Arrival, Uluwatu Temple Tour",
          "Day 2: Kintamani & Ubud Tour (Rice Terrace, Palace, Market)",
          "Day 3: Free time for leisure",
          "Day 4: Departure"
        ],
        inclusions: [
          "Roundtrip Airfare",
          "Roundtrip Transfers",
          "Hotel & Breakfast",
          "English Speaking Guide"
        ],
        exclusions: [
          "PH Travel Tax ₱1,620",
          "Bali Gov Fee (Approx $10)"
        ],
        schedules: [
          "Nov 26-29, 2026 (₱21,888)",
          "Dec 23-26, 2026 (₱22,888)"
        ],
        accommodations: "Favehotel Kuta or similar",
        promo: "Available as Free & Easy or Full Tour"
      }
    ]
  },
  {
    id: "da-nang",
    name: "Da Nang, Vietnam",
    category: 'International',
    description: "The city of bridges. Visit the famous Golden Bridge Hands at Ba Na Hills and Ancient Hoi An.",
    image: "https://images.unsplash.com/photo-1597258385437-0ea872419572?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱24,888 - ₱38,888",
    tours: [
      {
        id: "danang-4d3n",
        name: "4D3N Da Nang & Hoi An",
        duration: "4 Days, 3 Nights",
        priceManila: 24888,
        priceProvince: 24888,
        reservationFee: 5000,
        description: "Includes Ba Na Hills Cable Car and Coconut Village Boat trip.",
        itinerary: [
          "Day 1: Arrival in Da Nang",
          "Day 2: Ba Na Hills (Golden Bridge, French Village, Fantasy Park)",
          "Day 3: Coconut Village & Hoi An Ancient Town",
          "Day 4: City Tour (Son Tra Peninsula, Dragon Bridge) & Departure"
        ],
        inclusions: [
          "Roundtrip Airfare",
          "Hotel & Breakfast",
          "Ba Na Hills Cable Car",
          "Coconut Boat trip",
          "Travel Insurance"
        ],
        exclusions: [
          "PH Travel Tax ₱1,620",
          "Guide Tipping ($5/day)"
        ],
        schedules: [
          "Jul 03-06, 2026 (₱24,888)",
          "Oct 14-17, 2026 (₱28,888)",
          "Dec 21-25, 2026 (₱35,888)"
        ],
        accommodations: "Da Nang Hotels",
        promo: "Golden Bridge Access Included"
      }
    ]
  },
  {
    id: "hong-kong-disneyland",
    name: "Hong Kong & Disneyland",
    category: 'International',
    description: "The ultimate family getaway. Magical days at Disneyland and a harbor cruise in the city.",
    image: "https://images.unsplash.com/photo-1506351421178-63b52a2bb343?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱32,888 - ₱44,888",
    tours: [
      {
        id: "hk-disney-4d3n",
        name: "4D3N Magical Hong Kong",
        duration: "4 Days, 3 Nights",
        priceManila: 32888,
        priceProvince: 32888,
        reservationFee: 5000,
        description: "Includes Disneyland Day Pass and City Tour with Harbor Cruise.",
        itinerary: [
          "Day 1: Arrival in Hong Kong",
          "Day 2: Full Day Disneyland Adventure",
          "Day 3: Free Day for Leisure or Macau Optional Tour",
          "Day 4: City Tour (Avenue of Stars, Harbor Cruise) & Departure"
        ],
        inclusions: [
          "Roundtrip Airfare (Cebu Pacific)",
          "HK Disneyland Day Pass",
          "Harbor Cruise",
          "Hotel & Breakfast"
        ],
        exclusions: [
          "PH Travel Tax ₱1,620",
          "HK Tipping (USD $7/day)"
        ],
        schedules: [
          "Jul 01-05, 2026 (₱32,888)",
          "Oct 15-18, 2026 (₱35,888)",
          "Dec 23-26, 2026 (₱42,888)"
        ],
        accommodations: "Starphire Hotel or similar",
        promo: "Magical Family Offer"
      }
    ]
  },
  {
    id: "singapore-malaysia",
    name: "Singapore & Malaysia",
    category: 'International',
    description: "A dual-country adventure. Petronas Twin Towers in KL and the futuristic Merlion Park in Singapore.",
    image: "https://images.unsplash.com/photo-1526749837599-b4efa9fd2bd5?auto=format&fit=crop&q=80&w=1000",
    priceRange: "₱26,888 - ₱31,888",
    tours: [
      {
        id: "twin-city-5d4n",
        name: "5D4N Twin City Tour",
        duration: "5 Days, 4 Nights",
        priceManila: 26888,
        priceProvince: 26888,
        reservationFee: 5000,
        description: "Includes Singapore City Tour and Kuala Lumpur City Tour.",
        itinerary: [
          "Day 1: Arrival in Singapore, City Tour",
          "Day 2: Free Day (Optional Universal Studios)",
          "Day 3: Transfer to Kuala Lumpur, Hotel Check-in",
          "Day 4: Free Day in KL",
          "Day 5: KL City Tour (Batu Caves, Twin Towers) & Departure"
        ],
        inclusions: [
          "Roundtrip Airfare",
          "Singapore & KL City Tours",
          "Transfers between Cities",
          "Hotel & Breakfast"
        ],
        exclusions: [
          "PH Travel Tax ₱1,620",
          "Malaysia Tourism Tax",
          "Guide Tipping"
        ],
        schedules: [
          "June 2026 (₱26,888)",
          "Oct 2026 (₱29,888)",
          "Dec 2026 (₱31,888)"
        ],
        accommodations: "Comfort 3-Star Hotels",
        promo: "Two Countries, One Trip"
      }
    ]
  }
];


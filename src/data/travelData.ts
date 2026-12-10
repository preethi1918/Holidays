import { Flight, Hotel, TravelPackage, Destination, TripBooking, UserProfile } from '../types';

export const INITIAL_DESTINATIONS: Destination[] = [
  {
    id: 'dest-bali',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Southeast Asia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
    rating: 4.9,
    reviewsCount: 1420,
    startingPrice: 34999,
    currency: '₹',
    popularFor: ['Beaches', 'Temples', 'Waterfalls', 'Villas'],
    weather: '28°C Sunny'
  },
  {
    id: 'dest-dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    region: 'Middle East',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80',
    rating: 4.8,
    reviewsCount: 2310,
    startingPrice: 42500,
    currency: '₹',
    popularFor: ['Skyscrapers', 'Desert Safari', 'Luxury Shopping', 'Theme Parks'],
    weather: '32°C Clear'
  },
  {
    id: 'dest-swiss',
    name: 'Interlaken & Alps',
    country: 'Switzerland',
    region: 'Europe',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1000&q=80',
    rating: 4.95,
    reviewsCount: 980,
    startingPrice: 89000,
    currency: '₹',
    popularFor: ['Alpine Peaks', 'Lakes', 'Scenic Trains', 'Chocolate'],
    weather: '18°C Mild'
  },
  {
    id: 'dest-tokyo',
    name: 'Tokyo & Kyoto',
    country: 'Japan',
    region: 'East Asia',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80',
    rating: 4.9,
    reviewsCount: 1840,
    startingPrice: 78000,
    currency: '₹',
    popularFor: ['Cherry Blossoms', 'Tech & Anime', 'Ancient Shrines', 'Ramen'],
    weather: '22°C Pleasant'
  },
  {
    id: 'dest-santorini',
    name: 'Santorini',
    country: 'Greece',
    region: 'Europe',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80',
    rating: 4.85,
    reviewsCount: 1670,
    startingPrice: 68500,
    currency: '₹',
    popularFor: ['Caldera Views', 'Sunsets', 'White Architecture', 'Cruises'],
    weather: '26°C Sunny'
  },
  {
    id: 'dest-maldives',
    name: 'Male & Atolls',
    country: 'Maldives',
    region: 'Indian Ocean',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80',
    rating: 4.92,
    reviewsCount: 2100,
    startingPrice: 56000,
    currency: '₹',
    popularFor: ['Overwater Villas', 'Coral Reefs', 'Snorkeling', 'Romantic Dinners'],
    weather: '29°C Tropical'
  },
  {
    id: 'dest-vietnam',
    name: 'Da Nang & Hoi An',
    country: 'Vietnam',
    region: 'Southeast Asia',
    image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1000&q=80',
    rating: 4.8,
    reviewsCount: 1120,
    startingPrice: 28999,
    currency: '₹',
    popularFor: ['Lantern City', 'Golden Bridge', 'Street Food', 'Beaches'],
    weather: '27°C Sunny'
  },
  {
    id: 'dest-phuket',
    name: 'Phuket & Krabi',
    country: 'Thailand',
    region: 'Southeast Asia',
    image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1000&q=80',
    rating: 4.75,
    reviewsCount: 2900,
    startingPrice: 26500,
    currency: '₹',
    popularFor: ['Island Hopping', 'Phi Phi Islands', 'Night Markets', 'Nightlife'],
    weather: '30°C Warm'
  }
];

export const INITIAL_PACKAGES: TravelPackage[] = [
  {
    id: 'pkg-dubai-grand',
    name: 'Majestic Dubai & Desert Romance',
    destination: 'Dubai',
    country: 'United Arab Emirates',
    tagline: '5 Days of ultra-luxury skyline views, VIP desert dune safari, and Burj Khalifa VIP experience.',
    duration: '5 Days / 4 Nights',
    daysCount: 5,
    nightsCount: 4,
    rating: 4.9,
    reviewsCount: 342,
    price: 49999,
    originalPrice: 62000,
    currency: '₹',
    heroImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&w=1000&q=80'
    ],
    badge: 'Bestseller',
    overview: 'Experience the magic of modern Arabia with our top-rated 5-day Dubai getaway. From the heights of Burj Khalifa 124th floor to an exhilarating 4x4 dune bashing adventure with BBQ dinner under starlit desert skies, this package seamlessly balances thrilling leisure, luxury hotel stays, and cultural discovery.',
    highlights: [
      'Burj Khalifa 124th & 125th Floor At The Top ticket with skip-the-line access',
      'Premium Desert Safari with quad biking, camel ride, BBQ buffet & Tanoura dance show',
      'Dubai Marina Luxury Dhow Cruise with international buffet dinner',
      'Full-day Abu Dhabi city tour including Sheikh Zayed Grand Mosque & Louvre Museum',
      'Private airport transfers in luxury chauffeur-driven vehicles'
    ],
    inclusions: [
      '4 Nights stay in 5-Star Hotel (Grand Hyatt Dubai or similar) with daily breakfast',
      'All airport pick-up and drop transfers on private basis',
      'Entry tickets to Burj Khalifa At the Top (Non-prime hours)',
      'Desert Safari with 4x4 Land Cruiser & Desert Camp BBQ dinner',
      'Dubai Marina Marina Cruise dinner with live entertainment',
      'UAE Tourist Visa with COVID-19 Travel Insurance',
      'English-speaking licensed tour guide for Abu Dhabi day tour'
    ],
    exclusions: [
      'International flights (can be bundled at checkout)',
      'Tourism Dirham Fee payable directly at hotel check-in (~AED 15-20/night)',
      'Personal expenses, tips, and optional water sports',
      'Meals not specified in the itinerary'
    ],
    hotelInfo: {
      name: 'Grand Hyatt Dubai Hotel & Residences',
      rating: 4.8,
      roomType: 'Deluxe City View King Room',
      description: 'Set along the historic Dubai Creek, featuring 13 award-winning dining venues, 3 resort-style swimming pools, lush gardens, and luxury spa facilities.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
    },
    importantInfo: {
      visaPolicy: 'Tourist Visa processed within 48-72 business hours upon passport copy submission.',
      cancellationPolicy: '100% Free cancellation up to 7 days before departure. 50% refund between 7 to 3 days.',
      paymentTerms: 'Reserve with just 20% down payment today, pay remainder 10 days before travel.',
      bestTimeToVisit: 'November to April for pleasant 24°C outdoor weather.'
    },
    itinerary: [
      {
        dayNumber: 1,
        title: 'Arrival in Glamorous Dubai & Marina Dhow Cruise',
        theme: 'Welcome & Skyline Magic',
        activities: [
          {
            id: 'act-1-1',
            time: '02:00 PM',
            location: 'Dubai International Airport (DXB)',
            title: 'Chauffeur Meet & Greet',
            description: 'Private transfer to Grand Hyatt Dubai. Express check-in and leisure time to freshen up.',
            duration: '1 Hour',
            category: 'transit'
          },
          {
            id: 'act-1-2',
            time: '07:30 PM',
            location: 'Dubai Marina Yacht Club',
            title: 'Dubai Marina Luxury Dinner Cruise',
            description: 'Glide past illuminated superyachts and skyscrapers while enjoying a 5-star international buffet dinner and live saxophone performance.',
            duration: '2.5 Hours',
            cost: 'Included',
            category: 'food'
          }
        ]
      },
      {
        dayNumber: 2,
        title: 'City Highlights, Gold Souk & Burj Khalifa Pinnacle',
        theme: 'Heritage Meets Modern Feats',
        activities: [
          {
            id: 'act-2-1',
            time: '09:30 AM',
            location: 'Al Fahidi Historic District',
            title: 'Old Dubai & Abra Boat Ride across the Creek',
            description: 'Explore traditional wind-tower architecture, spice souk aromatic markets, and dazzling gold bazaar.',
            duration: '3 Hours',
            category: 'cultural'
          },
          {
            id: 'act-2-2',
            time: '04:30 PM',
            location: 'Downtown Dubai',
            title: 'Burj Khalifa Observation Deck (124th & 125th Floors)',
            description: 'High-speed elevator ride to the world tallest tower observation deck for panoramic sunset views over the Arabian Gulf and Dubai skyline.',
            duration: '2 Hours',
            category: 'sightseeing'
          },
          {
            id: 'act-2-3',
            time: '07:00 PM',
            location: 'Dubai Mall Promenade',
            title: 'Dubai Fountain Light & Music Spectacular',
            description: 'Witness the iconic dancing fountain show set against the glowing Burj Khalifa backdrop.',
            duration: '1 Hour',
            cost: 'Free',
            category: 'relaxation'
          }
        ]
      },
      {
        dayNumber: 3,
        title: 'VIP Red Dune Desert Safari & Arabian Campfire',
        theme: 'Adrenaline & Bedouin Culture',
        activities: [
          {
            id: 'act-3-1',
            time: '10:00 AM',
            location: 'Hotel Resort',
            title: 'Morning Leisure & Spa Poolside Relaxation',
            description: 'Relax at the temperature-controlled outdoor lagoons or indulge in Ahasees Spa treatments.',
            duration: '4 Hours',
            category: 'relaxation'
          },
          {
            id: 'act-3-2',
            time: '03:00 PM',
            location: 'Lahbab High Red Dunes',
            title: '4x4 Dune Bashing & Sandboarding',
            description: 'High-octane rollercoaster ride over golden desert dunes with expert drivers, followed by sandboarding.',
            duration: '2.5 Hours',
            category: 'adventure'
          },
          {
            id: 'act-3-3',
            time: '06:30 PM',
            location: 'Bedouin Oasis Desert Camp',
            title: 'Sunset Camel Trek, Henna Art & BBQ Dinner Feast',
            description: 'Traditional Arabic coffee welcome, live fire dancers, Tanoura dance, belly dancing, and an unlimited grilled BBQ dinner under starry skies.',
            duration: '3.5 Hours',
            cost: 'Included',
            category: 'food'
          }
        ]
      },
      {
        dayNumber: 4,
        title: 'Grand Abu Dhabi Capital Day Tour & Louvre Museum',
        theme: 'Grandeur & Islamic Art',
        activities: [
          {
            id: 'act-4-1',
            time: '08:30 AM',
            location: 'Abu Dhabi Highway',
            title: 'Scenic Drive along the Arabian Gulf Coast',
            description: 'Comfortable air-conditioned coach drive to the capital city of UAE.',
            duration: '1.5 Hours',
            category: 'transit'
          },
          {
            id: 'act-4-2',
            time: '10:30 AM',
            location: 'Sheikh Zayed Grand Mosque',
            title: 'Guided Tour of the Grand Mosque',
            description: 'Marvel at 82 pure white marble domes, 24-carat gold chandeliers, and the world largest hand-knotted carpet.',
            duration: '2.5 Hours',
            category: 'cultural'
          },
          {
            id: 'act-4-3',
            time: '02:30 PM',
            location: 'Saadiyat Island',
            title: 'Louvre Abu Dhabi Museum of Art & Civilizations',
            description: 'Walk beneath Jean Nouvel famous "Rain of Light" dome and admire classical to contemporary masterpieces.',
            duration: '2.5 Hours',
            category: 'sightseeing'
          }
        ]
      },
      {
        dayNumber: 5,
        title: 'Miracle Garden & Departure with Fond Memories',
        theme: 'Floral Wonderland & Farewell',
        activities: [
          {
            id: 'act-5-1',
            time: '10:00 AM',
            location: 'Dubai Miracle Garden',
            title: 'Dubai Miracle Garden Floral Sculptures',
            description: 'Stroll among 150 million blooming flowers crafted into life-sized Emirates A380 planes and fairytale castles.',
            duration: '2 Hours',
            category: 'sightseeing'
          },
          {
            id: 'act-5-2',
            time: '03:00 PM',
            location: 'Dubai International Airport',
            title: 'Private Airport Chauffeur Drop-off',
            description: 'Assisted check-in for your flight back home with unforgettable memories of Dubai.',
            duration: '1 Hour',
            category: 'transit'
          }
        ]
      }
    ]
  },
  {
    id: 'pkg-bali-escape',
    name: 'Tropical Bali: Ubud Serenity & Seminyak Sunsets',
    destination: 'Bali',
    country: 'Indonesia',
    tagline: '6 Days of private jungle pool villas, sacred waterfalls, emerald rice terraces, and beach clubs.',
    duration: '6 Days / 5 Nights',
    daysCount: 6,
    nightsCount: 5,
    rating: 4.95,
    reviewsCount: 512,
    price: 38999,
    originalPrice: 48000,
    currency: '₹',
    heroImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80'
    ],
    badge: 'Popular',
    overview: 'Discover the Island of the Gods. This immersive 6-day itinerary splits your stay between the lush spiritual rainforests of Ubud and the vibrant coastal breeze of Seminyak. Indulge in floating breakfasts, swing over Tegallalang rice paddies, and watch cliffside Kecak fire dances as the sun dips into the Indian Ocean.',
    highlights: [
      '2 Nights Private Pool Villa in Ubud + 3 Nights 5-Star Beachfront Resort in Seminyak',
      'Famous Bali Jungle Swing & Tegallalang UNESCO Rice Terraces visit',
      'Sacred Monkey Forest sanctuary & Tegenungan Waterfall private excursion',
      'Mount Batur sunrise jeep tour with volcanic black lava trails',
      'Uluwatu Sunset Temple tour with iconic Kecak fire dance performance',
      'Complimentary Balinese 90-minute couples aromatic massage'
    ],
    inclusions: [
      '5 Nights luxury accommodation with daily floating/buffet breakfasts',
      'Private air-conditioned vehicle with dedicated English-speaking chauffeur guide',
      'All attraction entrance tickets and parking fees',
      'Mount Batur 4x4 sunrise adventure tour with breakfast on the mountain',
      'Traditional Balinese herbal spa treatment (90 mins)',
      'Local Indonesian SIM Card with high-speed data'
    ],
    exclusions: [
      'International flights (add-on available)',
      'Personal water sport rentals at Tanjung Benoa',
      'Beverages at Seminyak beach clubs'
    ],
    hotelInfo: {
      name: 'The Kayon Jungle Resort & W Seminyak',
      rating: 4.9,
      roomType: 'Kayon Valley Pool Villa',
      description: 'Nested in pristine Ubud rainforest with 3-tier infinity pools inspired by rice terraces, accompanied by vibrant beachfront suites in trendy Seminyak.',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
    },
    importantInfo: {
      visaPolicy: 'Visa on Arrival (VoA) available for 90+ nationalities at DPS Airport (approx. $35 USD).',
      cancellationPolicy: 'Free cancellation up to 10 days before scheduled departure.',
      paymentTerms: 'Deposit 25% today, balance due 7 days prior to arrival.',
      bestTimeToVisit: 'Year-round tropical haven; April to October brings optimal dry breezes.'
    },
    itinerary: [
      {
        dayNumber: 1,
        title: 'Arrival in Denpasar & Ubud Rainforest Check-In',
        theme: 'Island Welcome',
        activities: [
          {
            id: 'act-b1-1',
            time: '01:30 PM',
            location: 'Ngurah Rai International Airport (DPS)',
            title: 'VIP Airport Welcome & Chauffeur Transfer',
            description: 'Warm floral garland reception and transfer to your Ubud jungle sanctuary.',
            duration: '1.5 Hours',
            category: 'transit'
          },
          {
            id: 'act-b1-2',
            time: '06:00 PM',
            location: 'Kepitu Restaurant',
            title: 'Welcome 4-Course Balinese Fusion Dinner',
            description: 'Savor organic local delicacies overlooking tranquil river gorges.',
            duration: '2 Hours',
            cost: 'Included',
            category: 'food'
          }
        ]
      },
      {
        dayNumber: 2,
        title: 'Rice Terraces, Jungle Swings & Sacred Monkey Forest',
        theme: 'Ubud Nature & Culture',
        activities: [
          {
            id: 'act-b2-1',
            time: '09:00 AM',
            location: 'Tegallalang Rice Terrace',
            title: 'Tegallalang Terrace Walk & Giant Bali Swing',
            description: 'Capture iconic Instagram photos flying high over emerald palm canopies and cascading paddy fields.',
            duration: '3 Hours',
            category: 'adventure'
          },
          {
            id: 'act-b2-2',
            time: '02:30 PM',
            location: 'Padangtegal, Ubud',
            title: 'Sacred Monkey Forest Sanctuary',
            description: 'Wander through ancient moss-draped temple ruins inhabited by hundreds of friendly long-tailed macaques.',
            duration: '2 Hours',
            category: 'sightseeing'
          }
        ]
      },
      {
        dayNumber: 3,
        title: 'Mount Batur Sunrise Jeep & Natural Hot Springs',
        theme: 'Volcanic Wonders',
        activities: [
          {
            id: 'act-b3-1',
            time: '04:00 AM',
            location: 'Kintamani Highland',
            title: 'Mount Batur 4x4 Sunrise Jeep Tour',
            description: 'Ascend to the crater rim in custom open-top 4x4s for hot coffee while watching the sun rise above clouds.',
            duration: '4 Hours',
            category: 'adventure'
          },
          {
            id: 'act-b3-2',
            time: '10:30 AM',
            location: 'Toya Devasya',
            title: 'Lake Batur Thermal Mineral Springs Soak',
            description: 'Relax tired muscles in naturally heated infinity pools right on the shores of Lake Batur.',
            duration: '2 Hours',
            category: 'relaxation'
          }
        ]
      }
    ]
  },
  {
    id: 'pkg-swiss-alps',
    name: 'Swiss Panorama: Jungfrau & Lake Lucerne',
    destination: 'Interlaken & Lucerne',
    country: 'Switzerland',
    tagline: '7 Days of Glacier 3000, Top of Europe train journeys, crystal lakes, and Alpine chalets.',
    duration: '7 Days / 6 Nights',
    daysCount: 7,
    nightsCount: 6,
    rating: 4.98,
    reviewsCount: 280,
    price: 119999,
    originalPrice: 145000,
    currency: '₹',
    heroImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1000&q=80'
    ],
    badge: 'Luxury',
    overview: 'Witness postcard-perfect Switzerland on this premier 7-day alpine adventure. Board panoramic cogwheel trains to Jungfraujoch (3,454m), cruise pristine waters of Lake Lucerne, stroll historic wooden Chapel Bridge, and indulge in world-class Swiss fondue and chocolates.',
    highlights: [
      'Swiss Travel Pass 8-Day 1st Class with unlimited scenic trains, boats, and mountain railways',
      'Excursion to Jungfraujoch - Top of Europe with Ice Palace tour',
      'Mount Titlis cable car with 360-degree rotating Rotair & Cliff Walk suspension bridge',
      'Scenic Steamboat cruise across Lake Brienz & Lake Thun',
      'Lindt Home of Chocolate interactive museum tour in Zurich'
    ],
    inclusions: [
      '6 Nights in luxury 4-Star Superior Alpine hotels with daily breakfast',
      'Jungfraujoch Cogwheel Mountain excursion ticket',
      'Mount Titlis Rotair Cable car tickets',
      '1st Class Swiss Travel Pass',
      'Complimentary fondue dining voucher in Interlaken'
    ],
    exclusions: [
      'International flights',
      'City tourist taxes (~CHF 3-5 per night)',
      'Optional tandem paragliding in Lauterbrunnen'
    ],
    hotelInfo: {
      name: 'Victoria-Jungfrau Grand Hotel & Spa',
      rating: 4.95,
      roomType: 'Junior Suite with Jungfrau Mountain View',
      description: 'Legendary 150-year-old luxury palace hotel with 5,500m² spa and unobstructed views of snowcapped alpine peaks.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
    },
    importantInfo: {
      visaPolicy: 'Schengen Visa assistance and official travel itinerary provided upon booking.',
      cancellationPolicy: 'Free cancellation up to 14 days before start date.',
      paymentTerms: 'Pay in 3 equal interest-free installments.',
      bestTimeToVisit: 'June to September for hiking and blooming valleys; Dec to March for winter snow.'
    },
    itinerary: [
      {
        dayNumber: 1,
        title: 'Arrival in Zurich & Scenic Train to Interlaken',
        theme: 'Alpine Welcome',
        activities: [
          {
            id: 'act-s1-1',
            time: '11:00 AM',
            location: 'Zurich Airport Train Terminal',
            title: 'Panoramic Rail Journey through Swiss Lakes',
            description: 'Board the Swiss Federal Railway along turquoise Lake Lucerne into the Bernese Oberland.',
            duration: '2 Hours',
            category: 'transit'
          }
        ]
      }
    ]
  },
  {
    id: 'pkg-vietnam-paradise',
    name: 'Essence of Vietnam: Hanoi, Halong Bay & Hoi An',
    destination: 'Halong Bay & Da Nang',
    country: 'Vietnam',
    tagline: '6 Days of 5-star overnight cruise among karst islands, lantern town walks, and street food safaris.',
    duration: '6 Days / 5 Nights',
    daysCount: 6,
    nightsCount: 5,
    rating: 4.88,
    reviewsCount: 420,
    price: 32999,
    originalPrice: 42000,
    currency: '₹',
    heroImage: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1000&q=80'
    ],
    badge: 'Trending',
    overview: 'From the emerald waters of UNESCO Halong Bay to the glowing silk lanterns of ancient Hoi An, experience the very best of Vietnam. Cruise through towering limestone peaks on a luxury junk boat and taste world-famous pho and egg coffee.',
    highlights: [
      '2 Days / 1 Night Luxury Halong Bay Cruise with private balcony suite and kayaking',
      'Ba Na Hills Golden Bridge tour (The giant stone hands bridge)',
      'Hoi An Ancient Town guided night walk with candlelit river lantern release',
      'Hanoi Old Quarter vintage army jeep food tour'
    ],
    inclusions: [
      '5 Nights accommodation in 4-Star & 5-Star Boutique Hotels + Cruise',
      'All domestic flights within Vietnam (Hanoi - Da Nang)',
      'All meals on Halong Bay luxury cruise',
      'Private transfers and English-speaking tour guides'
    ],
    exclusions: [
      'International roundtrip flights',
      'Vietnam E-Visa fee ($25 USD online)',
      'Personal drinks and shopping'
    ],
    hotelInfo: {
      name: 'Indochine Cruise & Anantara Hoi An Resort',
      rating: 4.85,
      roomType: 'Deluxe Balcony Cabin & Riverside Suite',
      description: 'French colonial charm meeting traditional Vietnamese hospitality right by Thu Bon River and Halong waters.',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80'
    },
    importantInfo: {
      visaPolicy: 'Vietnam 90-day E-Visa easily obtainable online.',
      cancellationPolicy: 'Full refund up to 7 days prior to travel.',
      paymentTerms: 'Book with 20% advance.',
      bestTimeToVisit: 'October to April offers mild, pleasant weather.'
    },
    itinerary: [
      {
        dayNumber: 1,
        title: 'Arrival in Hanoi & Michelin Street Food Tour',
        theme: 'Culinary Heritage',
        activities: [
          {
            id: 'act-v1-1',
            time: '01:00 PM',
            location: 'Noi Bai International Airport (HAN)',
            title: 'Private Chauffeur Pickup',
            description: 'Transfer to Hanoi Old Quarter hotel.',
            duration: '45 Mins',
            category: 'transit'
          }
        ]
      }
    ]
  }
];

export const INITIAL_FLIGHTS: Flight[] = [
  {
    id: 'fl-101',
    airline: 'Emirates',
    airlineCode: 'EK',
    airlineLogo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=120&q=80',
    flightNumber: 'EK 511',
    fromCity: 'Delhi',
    fromAirport: 'Indira Gandhi Intl (DEL)',
    fromCode: 'DEL',
    toCity: 'Dubai',
    toAirport: 'Dubai International (DXB)',
    toCode: 'DXB',
    departureTime: '10:30 AM',
    arrivalTime: '01:00 PM',
    duration: '3h 30m',
    durationMinutes: 210,
    stops: 0,
    price: 18450,
    currency: '₹',
    cabinClass: 'economy',
    seatsAvailable: 9,
    baggage: { cabin: '7 kg', checkIn: '30 kg' },
    refundable: true,
    aircraft: 'Boeing 777-300ER',
    mealsIncluded: true
  },
  {
    id: 'fl-102',
    airline: 'IndiGo',
    airlineCode: '6E',
    airlineLogo: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=120&q=80',
    flightNumber: '6E 1455',
    fromCity: 'Delhi',
    fromAirport: 'Indira Gandhi Intl (DEL)',
    fromCode: 'DEL',
    toCity: 'Dubai',
    toAirport: 'Dubai International (DXB)',
    toCode: 'DXB',
    departureTime: '06:15 AM',
    arrivalTime: '08:45 AM',
    duration: '3h 30m',
    durationMinutes: 210,
    stops: 0,
    price: 13200,
    currency: '₹',
    cabinClass: 'economy',
    seatsAvailable: 14,
    baggage: { cabin: '7 kg', checkIn: '20 kg' },
    refundable: false,
    aircraft: 'Airbus A321neo',
    mealsIncluded: false
  },
  {
    id: 'fl-103',
    airline: 'Air India',
    airlineCode: 'AI',
    airlineLogo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=120&q=80',
    flightNumber: 'AI 995',
    fromCity: 'Delhi',
    fromAirport: 'Indira Gandhi Intl (DEL)',
    fromCode: 'DEL',
    toCity: 'Dubai',
    toAirport: 'Dubai International (DXB)',
    toCode: 'DXB',
    departureTime: '08:20 PM',
    arrivalTime: '11:05 PM',
    duration: '3h 45m',
    durationMinutes: 225,
    stops: 0,
    price: 15800,
    currency: '₹',
    cabinClass: 'economy',
    seatsAvailable: 6,
    baggage: { cabin: '8 kg', checkIn: '25 kg' },
    refundable: true,
    aircraft: 'Airbus A350-900',
    mealsIncluded: true
  },
  {
    id: 'fl-104',
    airline: 'Singapore Airlines',
    airlineCode: 'SQ',
    airlineLogo: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=120&q=80',
    flightNumber: 'SQ 401',
    fromCity: 'Delhi',
    fromAirport: 'Indira Gandhi Intl (DEL)',
    fromCode: 'DEL',
    toCity: 'Bali',
    toAirport: 'Ngurah Rai Intl (DPS)',
    toCode: 'DPS',
    departureTime: '09:50 AM',
    arrivalTime: '08:40 PM',
    duration: '8h 50m',
    durationMinutes: 530,
    stops: 1,
    stopDetails: '1h 45m layover in Singapore (SIN)',
    price: 26900,
    currency: '₹',
    cabinClass: 'economy',
    seatsAvailable: 5,
    baggage: { cabin: '7 kg', checkIn: '30 kg' },
    refundable: true,
    aircraft: 'Boeing 787-10 Dreamliner',
    mealsIncluded: true
  },
  {
    id: 'fl-105',
    airline: 'Qatar Airways',
    airlineCode: 'QR',
    airlineLogo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=120&q=80',
    flightNumber: 'QR 571',
    fromCity: 'Delhi',
    fromAirport: 'Indira Gandhi Intl (DEL)',
    fromCode: 'DEL',
    toCity: 'Zurich',
    toAirport: 'Zurich Kloten (ZRH)',
    toCode: 'ZRH',
    departureTime: '03:40 AM',
    arrivalTime: '01:15 PM',
    duration: '11h 35m',
    durationMinutes: 695,
    stops: 1,
    stopDetails: '2h 10m layover in Doha (DOH)',
    price: 49500,
    currency: '₹',
    cabinClass: 'economy',
    seatsAvailable: 8,
    baggage: { cabin: '7 kg', checkIn: '30 kg' },
    refundable: true,
    aircraft: 'Airbus A350-1000',
    mealsIncluded: true
  },
  {
    id: 'fl-106',
    airline: 'Swiss International',
    airlineCode: 'LX',
    airlineLogo: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=120&q=80',
    flightNumber: 'LX 147',
    fromCity: 'Delhi',
    fromAirport: 'Indira Gandhi Intl (DEL)',
    fromCode: 'DEL',
    toCity: 'Zurich',
    toAirport: 'Zurich Kloten (ZRH)',
    toCode: 'ZRH',
    departureTime: '01:15 AM',
    arrivalTime: '06:10 AM',
    duration: '8h 25m',
    durationMinutes: 505,
    stops: 0,
    price: 58900,
    currency: '₹',
    cabinClass: 'economy',
    seatsAvailable: 12,
    baggage: { cabin: '8 kg', checkIn: '23 kg' },
    refundable: true,
    aircraft: 'Boeing 777-300ER',
    mealsIncluded: true
  },
  {
    id: 'fl-107',
    airline: 'Vistara',
    airlineCode: 'UK',
    airlineLogo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=120&q=80',
    flightNumber: 'UK 945',
    fromCity: 'Delhi',
    fromAirport: 'Indira Gandhi Intl (DEL)',
    fromCode: 'DEL',
    toCity: 'Mumbai',
    toAirport: 'Chhatrapati Shivaji Intl (BOM)',
    toCode: 'BOM',
    departureTime: '07:00 AM',
    arrivalTime: '09:10 AM',
    duration: '2h 10m',
    durationMinutes: 130,
    stops: 0,
    price: 5400,
    currency: '₹',
    cabinClass: 'economy',
    seatsAvailable: 18,
    baggage: { cabin: '7 kg', checkIn: '15 kg' },
    refundable: true,
    aircraft: 'Airbus A320neo',
    mealsIncluded: true
  },
  {
    id: 'fl-108',
    airline: 'AirAsia',
    airlineCode: 'AK',
    airlineLogo: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=120&q=80',
    flightNumber: 'AK 72',
    fromCity: 'Delhi',
    fromAirport: 'Indira Gandhi Intl (DEL)',
    fromCode: 'DEL',
    toCity: 'Bangkok',
    toAirport: 'Suvarnabhumi Intl (BKK)',
    toCode: 'BKK',
    departureTime: '11:45 PM',
    arrivalTime: '05:30 AM',
    duration: '4h 15m',
    durationMinutes: 255,
    stops: 0,
    price: 11400,
    currency: '₹',
    cabinClass: 'economy',
    seatsAvailable: 22,
    baggage: { cabin: '7 kg', checkIn: '20 kg' },
    refundable: false,
    aircraft: 'Airbus A321',
    mealsIncluded: false
  }
];

export const INITIAL_HOTELS: Hotel[] = [
  {
    id: 'ht-dubai-1',
    name: 'Atlantis, The Palm Resort',
    tagline: 'World-famous icon on the Palm Jumeirah with private beaches & Aquaventure Waterpark.',
    city: 'Dubai',
    country: 'United Arab Emirates',
    address: 'Crescent Rd - The Palm Jumeirah, Dubai',
    rating: 4.9,
    reviewCount: 3840,
    reviewLabel: 'Exceptional',
    stars: 5,
    pricePerNight: 28500,
    originalPrice: 35000,
    currency: '₹',
    thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80'
    ],
    amenities: ['Free WiFi', 'Private Beach', 'Waterpark Access', 'Infinity Pool', 'Luxury Spa', '14 Restaurants', 'Fitness Center', 'Valet Parking'],
    locationCoords: { lat: 25.1304, lng: 55.1172 },
    distanceFromCenter: '18 km from Downtown Dubai',
    roomType: 'Ocean King Room with Balcony',
    freeCancellation: true,
    breakfastIncluded: true,
    featured: true
  },
  {
    id: 'ht-dubai-2',
    name: 'Address Downtown Hotel',
    tagline: 'Overlooking Burj Khalifa & Dubai Fountain with direct indoor bridge to Dubai Mall.',
    city: 'Dubai',
    country: 'United Arab Emirates',
    address: 'Sheikh Mohammed bin Rashid Blvd, Downtown Dubai',
    rating: 4.85,
    reviewCount: 2190,
    reviewLabel: 'Exceptional',
    stars: 5,
    pricePerNight: 21000,
    originalPrice: 26000,
    currency: '₹',
    thumbnail: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80'
    ],
    amenities: ['Free WiFi', 'Burj View Pool', 'Club Lounge', 'Spa & Wellness', 'Fine Dining', 'Airport Shuttle', 'Room Service'],
    locationCoords: { lat: 25.1950, lng: 55.2790 },
    distanceFromCenter: 'In City Center',
    roomType: 'Premier Fountain View Room',
    freeCancellation: true,
    breakfastIncluded: true,
    featured: true
  },
  {
    id: 'ht-dubai-3',
    name: 'Rove Downtown Dubai',
    tagline: 'Modern, vibrant lifestyle hotel featuring cool art, cinema room, and great city views.',
    city: 'Dubai',
    country: 'United Arab Emirates',
    address: '312 Al Sa\'ada Street, Zabeel 2, Downtown',
    rating: 4.7,
    reviewCount: 4500,
    reviewLabel: 'Excellent',
    stars: 4,
    pricePerNight: 7800,
    originalPrice: 9900,
    currency: '₹',
    thumbnail: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80'
    ],
    amenities: ['Free WiFi', 'Outdoor Pool', '24h Gym', 'Coin Laundromat', 'Co-working Space', 'Restaurant & Cafe'],
    locationCoords: { lat: 25.2010, lng: 55.2840 },
    distanceFromCenter: '1.2 km from Dubai Mall',
    roomType: 'Rover Room with City Skyline',
    freeCancellation: true,
    breakfastIncluded: false,
    featured: false
  },
  {
    id: 'ht-bali-1',
    name: 'Maya Ubud Resort & Spa',
    tagline: 'Sprawling 10-hectare rainforest sanctuary tucked between river valleys and paddy fields.',
    city: 'Bali',
    country: 'Indonesia',
    address: 'Jl. Gunung Sari, Peliatan, Ubud, Bali',
    rating: 4.92,
    reviewCount: 1650,
    reviewLabel: 'Exceptional',
    stars: 5,
    pricePerNight: 16200,
    originalPrice: 20500,
    currency: '₹',
    thumbnail: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80'
    ],
    amenities: ['Free WiFi', 'River Infinity Pool', 'Spa Pavilions', 'Yoga Shala', 'Tennis Court', 'Complimentary Afternoon Tea', 'Organic Gardens'],
    locationCoords: { lat: -8.5190, lng: 115.2780 },
    distanceFromCenter: '2.5 km from Ubud Royal Palace',
    roomType: 'Impressive Forest Pool Villa',
    freeCancellation: true,
    breakfastIncluded: true,
    featured: true
  },
  {
    id: 'ht-bali-2',
    name: 'Potato Head Suites & Studios',
    tagline: 'Eco-conscious design hotel steps from famous Seminyak Beach and ocean sunset clubs.',
    city: 'Bali',
    country: 'Indonesia',
    address: 'Jl. Petitenget No.51B, Seminyak, Bali',
    rating: 4.88,
    reviewCount: 2310,
    reviewLabel: 'Exceptional',
    stars: 5,
    pricePerNight: 18900,
    originalPrice: 24000,
    currency: '₹',
    thumbnail: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80'
    ],
    amenities: ['Free WiFi', 'Beach Club Access', 'Oceanfront Pool', 'Art Gallery', 'Sunset Bars', 'Organic Breakfast', 'Bicycle Rentals'],
    locationCoords: { lat: -8.6830, lng: 115.1520 },
    distanceFromCenter: 'Beachfront Seminyak',
    roomType: 'Ocean Studio Suite',
    freeCancellation: true,
    breakfastIncluded: true,
    featured: true
  },
  {
    id: 'ht-swiss-1',
    name: 'Grand Hotel Beau Rivage Interlaken',
    tagline: 'Timeless Swiss elegance along the Aare River with direct view of the Jungfrau peak.',
    city: 'Interlaken',
    country: 'Switzerland',
    address: 'Höheweg 211, 3800 Interlaken',
    rating: 4.85,
    reviewCount: 1400,
    reviewLabel: 'Exceptional',
    stars: 5,
    pricePerNight: 34000,
    originalPrice: 42000,
    currency: '₹',
    thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80'
    ],
    amenities: ['Free WiFi', 'Indoor Heated Pool', 'Beauty Spa & Sauna', 'Fine Swiss Cuisine', 'Riverfront Terrace', 'Boutique Bar'],
    locationCoords: { lat: 46.6890, lng: 7.8630 },
    distanceFromCenter: '400m from Interlaken Ost Station',
    roomType: 'Superior Alpine Double Room',
    freeCancellation: true,
    breakfastIncluded: true,
    featured: true
  }
];

export const INITIAL_TRIPS: TripBooking[] = [
  {
    id: 'trip-1',
    bookingRef: 'AV-884291',
    tripName: 'Dubai Skyline & Desert Safari',
    destination: 'Dubai, United Arab Emirates',
    destinationImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    startDate: '2026-09-15',
    endDate: '2026-09-20',
    travelDates: '15 Sep – 20 Sep 2026',
    status: 'upcoming',
    bookingType: 'package',
    indicators: {
      flight: true,
      hotel: true,
      itinerary: true
    },
    totalAmount: 49999,
    currency: '₹',
    passengers: [
      { name: 'Preethi Ravi', type: 'adult' },
      { name: 'Siddharth R.', type: 'adult' }
    ],
    flightDetails: {
      airline: 'Emirates (EK 511)',
      flightNumber: 'EK 511',
      route: 'DEL → DXB',
      departure: '15 Sep, 10:30 AM'
    },
    hotelDetails: {
      hotelName: 'Grand Hyatt Dubai Hotel',
      roomType: 'Deluxe City View King Room',
      nights: 4
    },
    itinerarySummary: {
      days: 5,
      highlights: ['Burj Khalifa At the Top', 'Red Dune 4x4 Safari', 'Marina Dhow Dinner Cruise']
    },
    bookingDate: '2026-08-20'
  },
  {
    id: 'trip-2',
    bookingRef: 'AV-641098',
    tripName: 'Bali Tropical Villa & Temples',
    destination: 'Bali, Indonesia',
    destinationImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    startDate: '2026-04-10',
    endDate: '2026-04-16',
    travelDates: '10 Apr – 16 Apr 2026',
    status: 'completed',
    bookingType: 'package',
    indicators: {
      flight: true,
      hotel: true,
      itinerary: true
    },
    totalAmount: 76000,
    currency: '₹',
    passengers: [
      { name: 'Preethi Ravi', type: 'adult' }
    ],
    flightDetails: {
      airline: 'Singapore Airlines (SQ 401)',
      flightNumber: 'SQ 401',
      route: 'DEL → DPS',
      departure: '10 Apr, 09:50 AM'
    },
    hotelDetails: {
      hotelName: 'Maya Ubud Resort & Spa',
      roomType: 'Forest Pool Villa',
      nights: 5
    },
    itinerarySummary: {
      days: 6,
      highlights: ['Tegallalang Rice Terrace', 'Mount Batur Sunrise Jeep', 'Uluwatu Sunset Dance']
    },
    bookingDate: '2026-03-01'
  },
  {
    id: 'trip-3',
    bookingRef: 'AV-312940',
    tripName: 'Tokyo Cherry Blossom Tour',
    destination: 'Tokyo, Japan',
    destinationImage: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    startDate: '2026-03-22',
    endDate: '2026-03-28',
    travelDates: '22 Mar – 28 Mar 2026',
    status: 'cancelled',
    bookingType: 'package',
    indicators: {
      flight: true,
      hotel: false,
      itinerary: false
    },
    totalAmount: 64000,
    currency: '₹',
    passengers: [
      { name: 'Preethi Ravi', type: 'adult' }
    ],
    itinerarySummary: {
      days: 7,
      highlights: ['Shinjuku Gyoen', 'Mount Fuji Day Excursion']
    },
    bookingDate: '2026-02-14'
  }
];

export const INITIAL_USER: UserProfile = {
  id: 'usr-101',
  fullName: 'Preethi Ravi',
  email: 'preethiravi981@gmail.com',
  phone: '+91 98450 12345',
  country: 'India',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  preferences: ['Scenic & Nature', 'Cultural & Historic', 'Luxury Stays', 'Beach & Sunset', 'Foodie Tours'],
  passportExpiry: '2031-10-15',
  frequentFlyer: 'Emirates Skywards #EK-8941038'
};

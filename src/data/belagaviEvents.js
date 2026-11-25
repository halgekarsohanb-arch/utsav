export const CATEGORIES = [
  { id: 'all', label: 'All Events', countLabel: 'All' },
  { id: 'Public Festivals', label: 'Public Festivals' },
  { id: 'Traditional Processions', label: 'Traditional Processions' },
  { id: 'College Fests', label: 'College Fests' },
  { id: 'Local Fairs & Jatras', label: 'Local Fairs & Jatras' },
  { id: 'Cultural & Music', label: 'Cultural & Music' },
  { id: 'Heritage & Food', label: 'Heritage & Food' }
];

export const NEIGHBORHOODS = [
  'All Areas',
  'Tilakwadi',
  'Shahapur & Kapileshwar',
  'Camp & Fort Area',
  'Udyambag',
  'Nehru Nagar',
  'Sadashiv Nagar',
  'Suvarna Soudha / Halaga',
  'Rajhansgad / Yellur'
];

export const BELAGAVI_CROWD_ZONES = [
  {
    id: 'zone-tilakwadi',
    name: 'Tilakwadi & RPD Cross',
    landmark: 'RPD Cross -> Vaccine Depot Ground -> Gogte Circle',
    x: 42,
    y: 66,
    crowdLevel: 'High Crowd',
    activeEvents: 3,
    parkingNote: 'Two-wheeler & 4W parking at Vaccine Depot East Gate & Lele Ground.',
    transitNote: 'Frequent KSRTC city buses from CBT via Khanapur Road.'
  },
  {
    id: 'zone-shahapur',
    name: 'Shahapur & Kapileshwar',
    landmark: 'Kapileshwar Temple -> Nath Pai Circle -> Kirloskar Rd',
    x: 56,
    y: 54,
    crowdLevel: 'Peak Surge',
    activeEvents: 2,
    parkingNote: 'No vehicles inside Kirloskar Rd after 5 PM. Park near Old PB Road.',
    transitNote: 'Auto-rickshaw drop at Nath Pai Circle; pedestrian procession corridor.'
  },
  {
    id: 'zone-fort',
    name: 'Belagavi Fort & Camp',
    landmark: 'Kamal Basadi -> Kille Lake -> CPED & Sardar Ground',
    x: 52,
    y: 38,
    crowdLevel: 'Moderate',
    activeEvents: 3,
    parkingNote: 'Spacious open parking inside CPED Ground & Fort Moat Road.',
    transitNote: '10 min from Central Bus Stand (CBT) & Belagavi Railway Station.'
  },
  {
    id: 'zone-udyambag',
    name: 'Udyambag Campus Belt',
    landmark: 'Gogte Institute (GIT) -> Angol Cross -> Khanapur Rd',
    x: 34,
    y: 80,
    crowdLevel: 'High Crowd',
    activeEvents: 2,
    parkingNote: 'Campus visitor gate parking + Angol Main Road bays.',
    transitNote: 'Student shuttle & city bus Route 14 directly to Udyambag Gate.'
  },
  {
    id: 'zone-nehru',
    name: 'Nehru & Sadashiv Nagar',
    landmark: 'Kumar Gandharva Rangmandir -> KLE Centenary Hall',
    x: 44,
    y: 26,
    crowdLevel: 'Smooth',
    activeEvents: 2,
    parkingNote: 'Basement & civic auditorium parking at Rangmandir complex.',
    transitNote: 'Easy access via Club Road & Bogarves.'
  },
  {
    id: 'zone-soudha',
    name: 'Suvarna Vidhana Soudha',
    landmark: 'Halaga Promenade -> NH-48 Service Road',
    x: 78,
    y: 34,
    crowdLevel: 'Moderate',
    activeEvents: 1,
    parkingNote: 'Dedicated public visitor bays along North Promenade Gate.',
    transitNote: '15 min express drive along NH-48 bypass from town center.'
  },
  {
    id: 'zone-rajhansgad',
    name: 'Rajhansgad (Yellur Fort)',
    landmark: 'Yellur Hilltop Fort & Heritage Stepwell',
    x: 68,
    y: 84,
    crowdLevel: 'Smooth',
    activeEvents: 1,
    parkingNote: 'Foothill village parking lot; 12-min stone stair ascent.',
    transitNote: 'Accessible via Yellur Road (18 km south of Belagavi city).'
  }
];

export const INITIAL_EVENTS = [
  {
    id: 'belagavi-ganeshotsav-shobha-yatra',
    title: 'Belagavi Sarvajanik Ganeshotsav & Shobha Yatra',
    localTag: 'ಬೆಳಗಾವಿ ಗಣೇಶೋತ್ಸವ · ಶೋಭಾ ಯಾತ್ರೆ',
    category: 'Traditional Processions',
    status: 'Live Now',
    featured: true,
    dateLabel: 'Nov 26 – Nov 28, 2026',
    startDateISO: '2026-11-26',
    timings: '4:30 PM – 11:30 PM (Main Yatra)',
    neighborhood: 'Shahapur & Kapileshwar',
    venueName: 'Kirloskar Road to Kapileshwar Tank',
    exactCrowdLocation: 'Assembles at Hutatma Chowk & Ramdev Galli, merges onto Kirloskar Road towards Kapileshwar Temple Tank',
    coordinates: { lat: 15.8548, lng: 74.5139 },
    zoneId: 'zone-shahapur',
    crowdLevel: 'Peak Surge',
    expectedAttendance: '45,000+ devotees & spectators',
    entryFee: 'Free Public Access',
    organizer: 'Belagavi Central Ganeshotsav Mahamandal',
    viewingTips: [
      'Best elevated view near Shanivar Khoot balconies and Nath Pai Circle junction.',
      'Arrive before 5:15 PM to witness the synchronized 120-dhol tasha pathak salute.',
      'Drinking water & first-aid booths stationed every 250m along Maruti Galli.'
    ],
    parkingInfo: 'Vehicle restriction from 4:00 PM on Kirloskar Rd & Maruti Galli. Park near Old PB Road or Sardar Ground.',
    summary:
      'Belagavi’s iconic heritage procession uniting historic Sarvajanik mandals from Shahapur, Tilakwadi, and Camp with traditional dhol-tasha troupes, Lezim ensembles, and illuminated cultural tableaux.',
    schedule: [
      { time: '4:30 PM', title: 'Mandal Maha Aarti & Assemble', spot: 'Hutatma Chowk & Ramdev Galli' },
      { time: '6:00 PM', title: 'Dhol-Tasha & Lezim Showcase', spot: 'Maruti Galli – Kirloskar Rd Junction' },
      { time: '8:15 PM', title: 'Grand Illuminated Rath Parade', spot: 'Nath Pai Circle, Shahapur' },
      { time: '10:30 PM', title: 'Concluding Pushpa Vrishti & Tank Ceremony', spot: 'Kapileshwar Temple Tank' }
    ],
    processionRoute: [
      { stop: 'Hutatma Chowk Start', eta: '4:30 PM' },
      { stop: 'Maruti Galli Arch', eta: '6:00 PM' },
      { stop: 'Kirloskar Road Center', eta: '7:15 PM' },
      { stop: 'Nath Pai Circle', eta: '8:30 PM' },
      { stop: 'Kapileshwar Tank', eta: '10:30 PM' }
    ],
    coverImage: '/images/ganesh-yatra.svg',
    gallery: [
      { url: '/images/ganesh-yatra.svg', caption: 'Dhol-tasha pathak & glowing archways along Kirloskar Road' },
      { url: '/images/temple-jatra.svg', caption: 'Kapileshwar Temple illuminated courtyard for evening arrivals' },
      { url: '/images/garba-night.svg', caption: 'Youth folk Lezim & festive community gathering' }
    ],
    videoReel: {
      title: 'Shobha Yatra Route & Dhol-Tasha Preview Reel',
      duration: '02:18',
      highlights: ['Drone corridor preview: Maruti Galli to Kapileshwar', 'Live Dhol-Tasha rehearsal audio-visual', 'Crowd safety & pedestrian lanes guide']
    }
  },
  {
    id: 'aura-git-college-fest',
    title: 'Aura 2026: GIT Techno-Cultural Utsav',
    localTag: 'KLS Gogte Institute of Technology · Annual Fest',
    category: 'College Fests',
    status: 'This Weekend',
    featured: true,
    dateLabel: 'Nov 27 – Nov 29, 2026',
    startDateISO: '2026-11-27',
    timings: '10:00 AM – 10:00 PM Daily',
    neighborhood: 'Udyambag',
    venueName: 'KLS GIT Main Amphitheatre & Quadrangle',
    exactCrowdLocation: 'Udyambag Industrial Estate Gate 2, off Khanapur Road (near Angol Cross)',
    coordinates: { lat: 15.8147, lng: 74.4872 },
    zoneId: 'zone-udyambag',
    crowdLevel: 'High Crowd',
    expectedAttendance: '8,500+ students & visitors',
    entryFee: 'Day Pass ₹150 / Free for College ID',
    organizer: 'KLS GIT Student Cultural Council',
    viewingTips: [
      'Pro-Show concert entry opens at 6:00 PM; Gate 2 wristband counter closes at 7:45 PM.',
      'Food & Maker Bazaar runs all day in the Silver Jubilee Lawn.'
    ],
    parkingInfo: 'Dedicated visitor two-wheeler & car lot inside Udyambag Gate 1.',
    summary:
      'North Karnataka’s flagship student cultural and tech convergence featuring Battle of Bands, Robo-Arena, street dance cyphers, and a star-lit concert night under neon truss lights.',
    schedule: [
      { time: '10:30 AM', title: 'Inaugural Flashmob & Robotics Expo', spot: 'Main Quadrangle' },
      { time: '2:00 PM', title: 'Inter-Collegiate Street Dance Battle', spot: 'Auditorium Courtyard' },
      { time: '5:30 PM', title: 'Battle of the Bands Finals', spot: 'Open-Air Amphitheatre' },
      { time: '7:45 PM', title: 'Pro-Nite Live Electronic & Indie Concert', spot: 'GIT Main Ground' }
    ],
    coverImage: '/images/college-fest.jpg',
    gallery: [
      { url: '/images/college-fest.jpg', caption: 'Main stage concert lights at GIT Open-Air Amphitheatre' },
      { url: '/images/classical-sangeet.jpg', caption: 'Classical fusion & acoustic unplugged showcase' }
    ],
    videoReel: {
      title: 'Aura 2026 Aftermovie & Stage Lineup',
      duration: '01:45',
      highlights: ['Main Amphitheatre 360° light rig test', 'Backstage soundcheck with student bands', 'Gate 2 visitor entry walkthrough']
    }
  },
  {
    id: 'kumar-gandharva-sangeet-sabha',
    title: 'Swara-Belagavi: Kumar Gandharva Sangeet Sabha',
    localTag: 'ಕುಮಾರ ಗಂಧರ್ವ ರಂಗಮಂದಿರ · Classical Heritage',
    category: 'Cultural & Music',
    status: 'This Weekend',
    featured: true,
    dateLabel: 'Nov 28, 2026',
    startDateISO: '2026-11-28',
    timings: '5:30 PM – 9:45 PM',
    neighborhood: 'Nehru Nagar',
    venueName: 'Kumar Gandharva Rangmandir',
    exactCrowdLocation: 'Civil Hospital Road, opposite District Stadium Gate, Sadashiv Nagar / Nehru Nagar',
    coordinates: { lat: 15.8691, lng: 74.5072 },
    zoneId: 'zone-nehru',
    crowdLevel: 'Smooth',
    expectedAttendance: '1,200 rasikas (Seated Auditorium)',
    entryFee: '₹200 – ₹600 (Balcony Free Student Passes)',
    organizer: 'Belagavi Sangeet Rasika Mandal',
    viewingTips: [
      'Doors open at 5:00 PM; auditorium doors lock during active raga alap.',
      'Traditional filter coffee & Belagavi kunda counter in the foyer.'
    ],
    parkingInfo: 'Auditorium basement & District Stadium outer perimeter parking.',
    summary:
      'An intimate evening of Hindustani classical vocal, sitar, and tabla jugalbandi honoring Belagavi’s deep musical lineage, curated in the acoustically renowned Rangmandir.',
    schedule: [
      { time: '5:30 PM', title: 'Lamp Lighting & Young Talent Santoor Solo', spot: 'Main Auditorium Stage' },
      { time: '6:30 PM', title: 'Sitar & Tabla Jugalbandi (Raga Yaman)', spot: 'Main Auditorium Stage' },
      { time: '8:15 PM', title: 'Classical Khayal & Abhang Finale', spot: 'Main Auditorium Stage' }
    ],
    coverImage: '/images/classical-sangeet.jpg',
    gallery: [
      { url: '/images/classical-sangeet.jpg', caption: 'Evening sitar and tabla recital at Kumar Gandharva Rangmandir' },
      { url: '/images/suvarna-illumination.svg', caption: 'Cultural heritage evening ambiance across Belagavi' }
    ],
    videoReel: {
      title: 'Raga Yaman Soundcheck & Artist Spotlight',
      duration: '03:05',
      highlights: ['Acoustic stage rehearsal clips', 'Interview with Belagavi percussion maestros', 'Foyer archive photo walk']
    }
  },
  {
    id: 'kapileshwar-rathotsava-jatra',
    title: 'Shri Kapileshwar Annual Rathotsava & Jatra',
    localTag: 'ಕಪಿಲೇಶ್ವರ ರಥೋತ್ಸವ · Traditional Temple Fair',
    category: 'Local Fairs & Jatras',
    status: 'Upcoming',
    dateLabel: 'Dec 04 – Dec 06, 2026',
    startDateISO: '2026-12-04',
    timings: '6:00 AM – 10:30 PM',
    neighborhood: 'Shahapur & Kapileshwar',
    venueName: 'Shri Kapileshwar Temple & Jatra Maidan',
    exactCrowdLocation: 'Kapileshwar Road, behind Belagavi Railway Overbridge, Shahapur',
    coordinates: { lat: 15.8505, lng: 74.5163 },
    zoneId: 'zone-shahapur',
    crowdLevel: 'Peak Surge',
    expectedAttendance: '30,000+ visitors over 3 days',
    entryFee: 'Free Entry',
    organizer: 'Shri Kapileshwar Temple Trust & Local Merchants',
    viewingTips: [
      'Morning Rudrabhisheka at 6:30 AM offers calm darshan before evening crowds.',
      'Rath (Chariot) pull begins sharply at 5:30 PM from the East Gopuram.'
    ],
    parkingInfo: 'Park near Shivaji Garden or Railway Goods Shed Road; 5-min walk.',
    summary:
      'Known as the Dakshin Kashi of Belagavi, Kapileshwar comes alive with a centuries-old wooden chariot procession, brass lamps, clay pottery stalls, giant wheels, and steaming mirchi bhajji.',
    schedule: [
      { time: '6:30 AM', title: 'Maha Rudrabhisheka & Palkhi Seva', spot: 'Garbhagriha & Inner Courtyard' },
      { time: '11:30 AM', title: 'Traditional Annaprasad & Brass Band', spot: 'Temple Sabhamandap' },
      { time: '5:30 PM', title: 'Grand Wooden Rathotsava Pull', spot: 'Kapileshwar Temple Main Road' },
      { time: '8:00 PM', title: 'Folk Bhajan & Illuminated Mela Bazaar', spot: 'Jatra Maidan' }
    ],
    processionRoute: [
      { stop: 'East Gopuram Arch', eta: '5:30 PM' },
      { stop: 'Kapileshwar Tank Circle', eta: '6:20 PM' },
      { stop: 'Shahapur Cross Return', eta: '7:15 PM' }
    ],
    coverImage: '/images/temple-jatra.svg',
    gallery: [
      { url: '/images/temple-jatra.svg', caption: 'Illuminated gopuram and bustling sweet & lantern stalls' },
      { url: '/images/ganesh-yatra.svg', caption: 'Evening devotional procession & brass band escort' }
    ],
    videoReel: {
      title: 'Dakshin Kashi Rathotsava Highlights',
      duration: '02:40',
      highlights: ['Dawn temple bells & flower decoration', 'Evening chariot pull & marigold shower', 'Local artisan mela tour']
    }
  },
  {
    id: 'sardars-navratri-dandiya',
    title: 'Belagavi Rang-Raas Navratri & Dandiya Nights',
    localTag: 'ಸರ್ದಾರ್ ಮೈದಾನ · Community Garba',
    category: 'Public Festivals',
    status: 'Upcoming',
    dateLabel: 'Dec 11 – Dec 13, 2026',
    startDateISO: '2026-12-11',
    timings: '6:30 PM – 10:30 PM',
    neighborhood: 'Camp & Fort Area',
    venueName: 'Sardar’s High School Ground',
    exactCrowdLocation: 'College Road, next to Central Bus Stand (CBT) & Lingaraj College Gate',
    coordinates: { lat: 15.8623, lng: 74.5061 },
    zoneId: 'zone-fort',
    crowdLevel: 'High Crowd',
    expectedAttendance: '6,000+ dancers & families nightly',
    entryFee: '₹100 Community Pass / Free Spectators Gallery',
    organizer: 'Belagavi Cultural Youth Forum',
    viewingTips: [
      'Family seating bleachers along the North edge offer unobstructed views.',
      'Traditional attire gets priority floor entry before 7:15 PM.'
    ],
    parkingInfo: 'Lingaraj College Grounds & College Road marked evening bays.',
    summary:
      'Three nights of live dhol-orchestra Garba, concentric Dandiya circles, festive chaat counters, and Best Dressed Community awards at the heart of Belagavi’s College Road.',
    schedule: [
      { time: '6:30 PM', title: 'Ambe Maa Aarti & Warmup Beats', spot: 'Central Pandal' },
      { time: '7:30 PM', title: 'Live Folk Orchestra Garba Circles', spot: 'Main Turf Arena' },
      { time: '9:15 PM', title: 'High-Tempo Dandiya & Neon Glow Round', spot: 'Main Turf Arena' },
      { time: '10:00 PM', title: 'Best Ensemble & Traditional Attire Awards', spot: 'Main Stage' }
    ],
    coverImage: '/images/garba-night.svg',
    gallery: [
      { url: '/images/garba-night.svg', caption: 'Concentric Garba circles under warm festoon canopies' },
      { url: '/images/college-fest.jpg', caption: 'Evening stage lights & live percussion ensemble' }
    ],
    videoReel: {
      title: 'Rang-Raas Circle Choreography & Stage Preview',
      duration: '01:52',
      highlights: ['Drone view of 1,500-dancer concentric ring', 'Live Gujarati & North Karnataka folk fusion', 'Entry gate & family gallery guide']
    }
  },
  {
    id: 'suvarna-soudha-winter-utsav',
    title: 'Suvarna Belagavi Winter Illumination & Folk Mela',
    localTag: 'ಸುವರ್ಣ ವಿಧಾನಸೌಧ · State Heritage Showcase',
    category: 'Heritage & Food',
    status: 'Upcoming',
    dateLabel: 'Dec 18 – Dec 20, 2026',
    startDateISO: '2026-12-18',
    timings: '4:00 PM – 9:30 PM',
    neighborhood: 'Suvarna Soudha / Halaga',
    venueName: 'Suvarna Vidhana Soudha North Promenade',
    exactCrowdLocation: 'Halaga Hillock, NH-48 Pune–Bengaluru Highway Service Road, 11 km east of city center',
    coordinates: { lat: 15.8398, lng: 74.5976 },
    zoneId: 'zone-soudha',
    crowdLevel: 'Moderate',
    expectedAttendance: '12,000+ families & tourists',
    entryFee: 'Free Public Entry (ID required at Gate)',
    organizer: 'Belagavi District Tourism & Kannada Culture Dept.',
    viewingTips: [
      'Dynamic LED illumination switches on at 6:15 PM sharp — ideal for family photos.',
      'Bring a light jacket; Halaga hillock breeze drops sharply after 7 PM.'
    ],
    parkingInfo: 'Large organized visitor parking bays at North Promenade Gate 3.',
    summary:
      'Spectacular architectural lighting on Belagavi’s monumental Suvarna Vidhana Soudha paired with Dollu Kunitha, Karadi Majalu, and a curated North Karnataka Jolada Rotti & Kunda food court.',
    schedule: [
      { time: '4:30 PM', title: 'Artisan Handicraft & Kunda Pavilion Opens', spot: 'East Lawn' },
      { time: '6:15 PM', title: 'Architectural Tri-Color & Violet Light Show', spot: 'Central Grand Steps' },
      { time: '7:00 PM', title: 'Dollu Kunitha & Veeragase Folk Showcase', spot: 'Promenade Amphitheatre' },
      { time: '8:30 PM', title: 'Laser Heritage Story of Kittur & Belagavi', spot: 'Main Facade' }
    ],
    coverImage: '/images/suvarna-illumination.svg',
    gallery: [
      { url: '/images/suvarna-illumination.svg', caption: 'Grand illuminated facade and promenade lawns at twilight' },
      { url: '/images/temple-jatra.svg', caption: 'North Karnataka craft and sweet pavilion stalls' }
    ],
    videoReel: {
      title: 'Suvarna Soudha Twilight Illumination Preview',
      duration: '02:08',
      highlights: ['6:15 PM lighting switch-on timelapse', 'Dollu Kunitha high-energy folk performance', 'Kunda & Jolada Rotti food plaza tour']
    }
  },
  {
    id: 'vaccine-depot-kunda-craft-mela',
    title: 'Belagavi Kunda, Khadi & Winter Kite Mela',
    localTag: 'ವ್ಯಾಕ್ಸಿನ್ ಡಿಪೋ ಮೈದಾನ · Tilakwadi Hub',
    category: 'Heritage & Food',
    status: 'This Weekend',
    dateLabel: 'Nov 29 – Dec 01, 2026',
    startDateISO: '2026-11-29',
    timings: '11:00 AM – 9:00 PM',
    neighborhood: 'Tilakwadi',
    venueName: 'Vaccine Depot Ground (Heritage Botanical Park)',
    exactCrowdLocation: 'Congress Road, near RPD Cross & 1st Railway Gate, Tilakwadi',
    coordinates: { lat: 15.8384, lng: 74.5046 },
    zoneId: 'zone-tilakwadi',
    crowdLevel: 'High Crowd',
    expectedAttendance: '9,000+ weekend visitors',
    entryFee: 'Free Entry',
    organizer: 'Belagavi Artisans & Bakers Guild',
    viewingTips: [
      'Kite flying workshop runs 3:30 PM – 5:30 PM on the open Western Meadow.',
      '40+ local food stalls serving authentic Belagavi Kunda, Mandige, and Girmit.'
    ],
    parkingInfo: 'Dedicated parking strip along Vaccine Depot East Gate & Congress Road.',
    summary:
      'Set beneath century-old banyan trees in Tilakwadi’s lush Vaccine Depot Ground, celebrating Belagavi’s GI-famed Kunda sweetmakers, Shahapur handloom sarees, acoustic indie sets, and sunset kite flying.',
    schedule: [
      { time: '11:00 AM', title: 'Handloom, Pottery & Book Bazaar Opens', spot: 'Banyan Canopy Walkway' },
      { time: '3:30 PM', title: 'Community Kite Flying & Manja-Free Zone', spot: 'Western Meadow' },
      { time: '5:30 PM', title: 'Live Kunda-Making Demo & Tasting', spot: 'Culinary Pavilion' },
      { time: '7:00 PM', title: 'Acoustic Kannada & Marathi Folk Jam', spot: 'Meadow Stage' }
    ],
    coverImage: '/images/temple-jatra.svg',
    gallery: [
      { url: '/images/temple-jatra.svg', caption: 'Evening lantern-lit craft & sweet stalls in Tilakwadi' },
      { url: '/images/garba-night.svg', caption: 'Community circle & sunset cultural gathering' }
    ],
    videoReel: {
      title: 'Inside Vaccine Depot Kunda & Craft Mela',
      duration: '01:36',
      highlights: ['Slow-simmered Belagavi Kunda culinary demo', 'Shahapur silk & Khadi weavers pavilion', 'Sunset kite spectacle over Tilakwadi']
    }
  },
  {
    id: 'belagavi-fort-kille-lake-walk',
    title: 'Kamal Basadi & Kille Lake Heritage Evening',
    localTag: 'ಬೆಳಗಾವಿ ಕೋಟೆ · 12th Century Architecture Walk',
    category: 'Cultural & Music',
    status: 'Upcoming',
    dateLabel: 'Dec 06, 2026',
    startDateISO: '2026-12-06',
    timings: '4:30 PM – 7:45 PM',
    neighborhood: 'Camp & Fort Area',
    venueName: 'Belagavi Fort & Kille Lake Promenade',
    exactCrowdLocation: 'Fort Main Gate (Ashok Chakra Circle side) -> Kamal Basadi -> Kille Lake Boating Deck',
    coordinates: { lat: 15.8593, lng: 74.5208 },
    zoneId: 'zone-fort',
    crowdLevel: 'Moderate',
    expectedAttendance: '1,800+ heritage walkers & photographers',
    entryFee: 'Free (Guided Walk Registration Suggested)',
    organizer: 'INTACH Belagavi Chapter & Kille Heritage Collective',
    viewingTips: [
      'Wear comfortable walking shoes for the 1.8 km fort rampart loop.',
      'Golden hour photography session inside Kamal Basadi stone pillars at 5:15 PM.'
    ],
    parkingInfo: 'Fort Circle parking bays and Kille Lake South Promenade.',
    summary:
      'A guided twilight heritage trail inside the historic 1204 CE Belagavi Fort, exploring the intricate lotus ceiling of Kamal Basadi, Safa Masjid stonework, and a live flute recital beside Kille Lake.',
    schedule: [
      { time: '4:30 PM', title: 'Assemble & Fort History Briefing', spot: 'Belagavi Fort Main Arch' },
      { time: '5:00 PM', title: 'Kamal Basadi Lotus Pillar Architecture Tour', spot: 'Kamal Basadi Courtyard' },
      { time: '6:15 PM', title: 'Twilight Flute & Percussion by the Water', spot: 'Kille Lake Amphitheatre' },
      { time: '7:15 PM', title: 'Lantern Walk & Belagavi Heritage Quiz', spot: 'Lake Promenade' }
    ],
    coverImage: '/images/suvarna-illumination.svg',
    gallery: [
      { url: '/images/suvarna-illumination.svg', caption: 'Twilight architectural lighting along historic stone promenade' },
      { url: '/images/classical-sangeet.jpg', caption: 'Acoustic lakeside flute & classical recital' }
    ],
    videoReel: {
      title: '800 Years of Belagavi Fort in 90 Seconds',
      duration: '01:30',
      highlights: ['Kamal Basadi carved lotus dome closeup', 'Kille Lake sunset reflections', 'Walking route from Fort Gate to Lake']
    }
  },
  {
    id: 'rajhansgad-hilltop-utsav',
    title: 'Rajhansgad Fort Sunrise Trek & Yellur Gram Mela',
    localTag: 'ರಾಜಹಂಸಗಡ ಕೋಟೆ · Hilltop Heritage Fair',
    category: 'Local Fairs & Jatras',
    status: 'Upcoming',
    dateLabel: 'Dec 13, 2026',
    startDateISO: '2026-12-13',
    timings: '6:15 AM – 1:30 PM',
    neighborhood: 'Rajhansgad / Yellur',
    venueName: 'Rajhansgad Hilltop Fort & Siddheshwar Temple',
    exactCrowdLocation: 'Yellur Village Foothill Arch -> 450-step Stone Ascent -> Rajhansgad Ramparts',
    coordinates: { lat: 15.7641, lng: 74.5441 },
    zoneId: 'zone-rajhansgad',
    crowdLevel: 'Smooth',
    expectedAttendance: '3,500+ trekkers & families',
    entryFee: 'Free Public Access',
    organizer: 'Yellur Gram Utsav Committee & Belagavi Trekkers',
    viewingTips: [
      'Start ascent before 6:30 AM to catch misty valley views over green paddy fields.',
      'Traditional village breakfast (Kande Pohe & Jaggery Chai) served at the foothill mela.'
    ],
    parkingInfo: 'Organized Gram Panchayat parking lot at Yellur Fort Base.',
    summary:
      'Combine a scenic morning climb up the historic 17th-century Rajhansgad Fort with traditional powada folk ballads, ancient stepwell exploration, and Yellur’s seasonal farmers & spice bazaar.',
    schedule: [
      { time: '6:15 AM', title: 'Group Sunrise Ascent from Base Gate', spot: 'Yellur Foothill Arch' },
      { time: '7:15 AM', title: 'Siddheshwar Temple Aarti & Stepwell Walk', spot: 'Fort Summit' },
      { time: '8:30 AM', title: 'Marathi & Kannada Powada Folk Storytelling', spot: 'East Bastion' },
      { time: '10:00 AM', title: 'Yellur Organic Produce & Village Bazaar', spot: 'Foothill Mela Ground' }
    ],
    coverImage: '/images/ganesh-yatra.svg',
    gallery: [
      { url: '/images/ganesh-yatra.svg', caption: 'Traditional folk drummers welcoming visitors at the summit' },
      { url: '/images/temple-jatra.svg', caption: 'Yellur village bazaar & festive sweets stalls' }
    ],
    videoReel: {
      title: 'Rajhansgad Misty Sunrise & Powada Trail',
      duration: '02:02',
      highlights: ['Panoramic drone sweep of Yellur valley', 'Inside the ancient fort stepwell', 'Traditional dhol & powada performance']
    }
  }
];

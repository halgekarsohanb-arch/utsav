export const CATEGORIES = [
  { id: 'all', label: 'All Events' },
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
  'Khade Bazar & Ganpat Galli',
  'Udyambag',
  'Nehru Nagar',
  'Sadashiv Nagar',
  'Suvarna Soudha / Halaga',
  'Rajhansgad / Yellur'
];

export const CATEGORY_FALLBACK_IMAGES = {
  'Traditional Processions': '/images/events/ganesh-yatra.jpg',
  'College Fests': '/images/events/college-fest.jpg',
  'Cultural & Music': '/images/events/classical-sangeet.jpg',
  'Local Fairs & Jatras': '/images/events/kapileshwar-jatra.jpg',
  'Public Festivals': '/images/events/navratri-garba.jpg',
  'Heritage & Food': '/images/events/vaccine-depot-mela.jpg'
};

export function getCategoryFallbackImage(category) {
  return CATEGORY_FALLBACK_IMAGES[category] || '/images/events/ganesh-yatra.jpg';
}

export const BELAGAVI_CROWD_ZONES = [
  {
    id: 'zone-chennamma',
    name: 'Rani Chennamma Circle (Rajyotsava Hub)',
    landmark: 'Rani Chennamma Circle -> College Road -> Kirloskar Road -> Sardar Ground',
    lat: 15.8597,
    lng: 74.5067,
    crowdLevel: 'Peak Surge',
    peakHours: '11:30 PM (Oct 31) – 1:30 AM & 3:00 PM – 9:30 PM (Nov 1)',
    diversionAlert:
      'Traffic diversions apply along Rani Chennamma Circle, College Road, and Kirloskar Road during midnight fireworks & afternoon Bhuvaneshwari Rath procession.',
    parkingNote: 'Use organized parking near C.P.Ed Ground, Sardar Ground outer bays, or Tilakwadi.',
    transitNote: '5-min walk from Belagavi Central Bus Stand (CBT); pedestrian-only procession core.'
  },
  {
    id: 'zone-shahapur',
    name: 'Shahapur (Nath Pai Circle)',
    landmark: 'Nath Pai Circle -> Shahapur Main Rd -> Old PB Road Approach',
    lat: 15.8489,
    lng: 74.5162,
    crowdLevel: 'Peak Surge',
    peakHours: '6:30 PM – 10:45 PM',
    diversionAlert: 'Four-wheelers diverted via Old PB Road & Khasbag Flyover after 5:00 PM.',
    parkingNote: 'Park along Old PB Road outer bays or Shivaji Garden perimeter; 6-min walk.',
    transitNote: 'Auto drop-off at Nath Pai Circle south corner; pedestrian corridor ahead.'
  },
  {
    id: 'zone-kapileshwar',
    name: 'Kapileshwar Temple Tank',
    landmark: 'Kapileshwar Temple East Gopuram -> Tank Bund -> Jatra Maidan',
    lat: 15.8505,
    lng: 74.5163,
    crowdLevel: 'Peak Surge',
    peakHours: '5:30 PM – 11:00 PM',
    diversionAlert: 'Kapileshwar Overbridge approach restricted to pedestrians during Rathotsava & Yatra.',
    parkingNote: 'Two-wheeler lot near Railway Goods Shed Rd & Shivaji Garden.',
    transitNote: '5-min walk from Shahapur Cross; night shuttle buses operate till 11:30 PM.'
  },
  {
    id: 'zone-kirloskar',
    name: 'Kirloskar Road Corridor',
    landmark: 'Shanivar Khoot -> Kirloskar Rd Center -> Bogarves Junction',
    lat: 15.8576,
    lng: 74.5122,
    crowdLevel: 'Peak Surge',
    peakHours: '5:45 PM – 10:30 PM',
    diversionAlert: 'Complete no-vehicle zone from 4:00 PM during Shobha Yatra processions.',
    parkingNote: 'Use Sardar’s High School Ground or CBT outer parking before walking in.',
    transitNote: 'Nearest KSRTC hub: Central Bus Stand (CBT), 700m north.'
  },
  {
    id: 'zone-ramdev-galli',
    name: 'Ramdev Galli & Hutatma Chowk',
    landmark: 'Hutatma Chowk -> Ramdev Galli -> Maruti Galli Junction',
    lat: 15.8594,
    lng: 74.5113,
    crowdLevel: 'High Crowd',
    peakHours: '4:30 PM – 9:00 PM',
    diversionAlert: 'One-way pedestrian entry from Hutatma Chowk towards Maruti Galli.',
    parkingNote: 'Two-wheeler bays behind Khade Bazaar Police Chowki.',
    transitNote: 'Accessible on foot from College Road and CBT.'
  },
  {
    id: 'zone-tilakwadi',
    name: 'Vaccine Depot Ground (Tilakwadi)',
    landmark: 'Congress Road -> RPD Cross -> 1st Railway Gate',
    lat: 15.8384,
    lng: 74.5046,
    crowdLevel: 'High Crowd',
    peakHours: '4:00 PM – 8:30 PM',
    diversionAlert: 'Slow-moving traffic near 1st Railway Gate during evening kite & food mela rush.',
    parkingNote: 'Dedicated 2W & 4W parking at Vaccine Depot East Gate & Lele Ground.',
    transitNote: 'Frequent KSRTC city buses from CBT via Khanapur Road.'
  },
  {
    id: 'zone-udyambag',
    name: 'Udyambag / KLS GIT Campus',
    landmark: 'KLS Gogte Institute (GIT) Gate 2 -> Angol Cross -> Khanapur Rd',
    lat: 15.8147,
    lng: 74.4872,
    crowdLevel: 'High Crowd',
    peakHours: '5:00 PM – 9:45 PM',
    diversionAlert: 'Expect heavy student exit traffic on Khanapur Rd after 9:30 PM Pro-Show.',
    parkingNote: 'Visitor two-wheeler & car parking inside Udyambag Gate 1.',
    transitNote: 'City Bus Route 14 & college shuttles directly to GIT Main Gate.'
  },
  {
    id: 'zone-nehru',
    name: 'Nehru Nagar (Rangmandir)',
    landmark: 'Kumar Gandharva Rangmandir -> District Stadium Gate -> Civil Hospital Rd',
    lat: 15.8691,
    lng: 74.5072,
    crowdLevel: 'Low Crowd',
    peakHours: '5:15 PM – 6:15 PM (Arrival)',
    diversionAlert: 'Normal traffic flow; calm civic corridor with easy drop-off.',
    parkingNote: 'Basement auditorium parking & District Stadium perimeter bays.',
    transitNote: 'Easy access via Club Road & Sadashiv Nagar.'
  },
  {
    id: 'zone-fort',
    name: 'Belagavi Fort & Sardar Ground',
    landmark: 'College Rd (Sardar Ground) -> Kamal Basadi -> Kille Lake',
    lat: 15.861,
    lng: 74.5085,
    crowdLevel: 'Moderate',
    peakHours: '6:30 PM – 10:00 PM',
    diversionAlert: 'College Road eastbound lane slows near Lingaraj Gate during Garba nights.',
    parkingNote: 'Spacious open parking inside CPED Ground & Fort Moat Road.',
    transitNote: '2 min walk from Belagavi Central Bus Stand (CBT).'
  },
  {
    id: 'zone-soudha',
    name: 'Suvarna Vidhana Soudha (Halaga)',
    landmark: 'Halaga Hillock -> NH-48 Service Road -> North Promenade',
    lat: 15.8398,
    lng: 74.5976,
    crowdLevel: 'Moderate',
    peakHours: '6:00 PM – 8:45 PM',
    diversionAlert: 'Use Halaga Service Road exit off NH-48; security check at Gate 3.',
    parkingNote: 'Organized public visitor bays along North Promenade Gate 3.',
    transitNote: '15 min express drive along NH-48 bypass from city center.'
  },
  {
    id: 'zone-rajhansgad',
    name: 'Rajhansgad (Yellur Fort)',
    landmark: 'Yellur Village Foothill Arch -> Stone Steps -> Fort Summit',
    lat: 15.7641,
    lng: 74.5441,
    crowdLevel: 'Low Crowd',
    peakHours: '6:15 AM – 9:30 AM',
    diversionAlert: 'Narrow village approach road near Yellur arch; drive slowly.',
    parkingNote: 'Gram Panchayat foothill parking lot; 12-min stone stair climb.',
    transitNote: '18 km south of Belagavi city via Yellur Road.'
  }
];

export const INITIAL_EVENTS = [
  {
    id: 'karnataka-rajyotsava-belagavi',
    crazeScore: 99,
    crazeBadge: 'City-Wide Craze',
    title: 'Karnataka Rajyotsava (71st State Formation Day)',
    titleKn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯೋತ್ಸವ (71ನೇ ಕರ್ನಾಟಕ ರಾಜ್ಯೋದಯ ದಿನ)',
    localTag: 'ಕರ್ನಾಟಕ ರಾಜ್ಯೋತ್ಸವ · ರಾಣಿ ಚನ್ನಮ್ಮ ವೃತ್ತ',
    category: 'Public Festivals',
    status: 'Completed',
    featured: true,
    dateLabel: 'Nov 01, 2026',
    startDateISO: '2026-11-01',
    endDateISO: '2026-11-01',
    startTime: '00:00',
    endTime: '22:30',
    timings: '12:00 AM (Midnight Fireworks) & 8:30 AM - 10:30 PM (Grand Procession)',
    neighborhood: 'Camp & Fort Area',
    venueName: "Rani Chennamma Circle to Sardar's High School Ground",
    exactCrowdLocation:
      "Rani Chennamma Circle to Sardar's High School Ground (via College Road & Kirloskar Road), Belagavi",
    coordinates: { lat: 15.8597, lng: 74.5067 },
    zoneId: 'zone-chennamma',
    crowdLevel: 'Peak Surge',
    expectedAttendance: '75,000+ residents & cultural troupes',
    entryFee: 'Free Public Access',
    organizer: 'Belagavi District Administration & Kannada Rajyotsava Samiti',
    viewingTips: [
      'Midnight Fireworks',
      'Goddess Bhuvaneshwari Procession',
      'Dollu Kunitha & Folk Arts',
      'Red & Yellow Illumination',
      'State Flag Hoisting'
    ],
    parkingInfo:
      'Heavy pedestrian crowds around Rani Chennamma Circle, College Road, and Kirloskar Road from 11:30 PM (Oct 31) to 1:30 AM and 3:00 PM to 9:30 PM on Nov 1. Traffic diversions apply along main procession routes; use parking near C.P.Ed Ground or Tilakwadi.',
    summary:
      "Belagavi's grandest civic and cultural celebration commemorating the 1956 unification of Karnataka. Festivities kick off at midnight at Rani Chennamma Circle with red-and-yellow flags, fireworks, and \"Namma Belagavi\" chants, followed by morning flag hoisting at District Stadium / Sardar's Ground and a massive afternoon tableau procession featuring Goddess Bhuvaneshwari Rath, Dollu Kunitha, Veeragase, Kamsale, and Yakshagana folk troupes moving through College Road and Kirloskar Road.",
    summaryKn:
      '1956ರ ಕರ್ನಾಟಕ ಏಕೀಕರಣದ ಸ್ಮರಣಾರ್ಥ ಬೆಳಗಾವಿಯ ಅತ್ಯಂತ ಭವ್ಯ ನಾಗರಿಕ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಉತ್ಸವ. ಮಧ್ಯರಾತ್ರಿ ರಾಣಿ ಚನ್ನಮ್ಮ ವೃತ್ತದಲ್ಲಿ ಕೆಂಪು-ಹಳದಿ ಧ್ವಜ, ಪಟಾಕಿ ಸಂಭ್ರಮ, ಬೆಳಿಗ್ಗೆ ಧ್ವಜಾರೋಹಣ ಹಾಗೂ ಮಧ್ಯಾಹ್ನ ಭುವನೇಶ್ವರಿ ದೇವಿ ರಥ, ಡೊಳ್ಳು ಕುಣಿತ, ವೀರಗಾಸೆ ಮತ್ತು ಯಕ್ಷಗಾನ ಕಲಾ ತಂಡಗಳ ಭವ್ಯ ಮೆರವಣಿಗೆ.',
    schedule: [
      { time: '12:00 AM', title: 'Midnight Fireworks & Red-Yellow Flag Salute', spot: 'Rani Chennamma Circle' },
      { time: '8:30 AM', title: 'State Flag Hoisting & Civic Guard Parade', spot: "District Stadium / Sardar's Ground" },
      { time: '3:00 PM', title: 'Goddess Bhuvaneshwari Rath & Folk Troupes Launch', spot: 'Rani Chennamma Circle' },
      { time: '6:30 PM', title: 'Illuminated Tableau & Dollu Kunitha Parade', spot: 'College Road & Kirloskar Road' }
    ],
    processionRoute: [
      { stop: 'Rani Chennamma Circle', eta: '3:00 PM' },
      { stop: 'College Road & CBT Junction', eta: '4:45 PM' },
      { stop: 'Kirloskar Road Center', eta: '6:30 PM' },
      { stop: "Sardar's High School Ground", eta: '9:00 PM' }
    ],
    coverImage:
      'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/karnataka-rajyotsava.jpg',
    gallery: [
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/karnataka-rajyotsava.jpg',
        caption: 'Midnight fireworks & Goddess Bhuvaneshwari Rath at Rani Chennamma Circle'
      },
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/ganesh-yatra.jpg',
        caption: 'Illuminated street archways & folk procession along Kirloskar Road'
      },
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/suvarna-soudha.jpg',
        caption: 'State heritage red-and-yellow illumination across Belagavi'
      }
    ],
    videoReel: {
      title: 'Belagavi Karnataka Rajyotsava Midnight & Rath Parade Reel',
      duration: '02:35',
      instagramUrl: 'https://www.instagram.com/reel/DMpyNFRvQ0k/?cnvx=MXJ0ZzZhem9hMTd5eg==',
      embedUrl: 'https://www.instagram.com/reel/DMpyNFRvQ0k/embed',
      thumbnailUrl:
        'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/karnataka-rajyotsava.jpg',
      highlights: [
        'Midnight fireworks at Rani Chennamma Circle',
        'Goddess Bhuvaneshwari Rath & Dollu Kunitha troupes',
        'College Road & Kirloskar Road procession route'
      ]
    }
  },
  {
    id: 'belagavi-ganeshotsav-shobha-yatra',
    crazeScore: 100,
    crazeBadge: '#1 Mega Craze',
    title: 'Belagavi Sarvajanik Ganeshotsav & Shobha Yatra',
    titleKn: 'ಬೆಳಗಾವಿ ಸಾರ್ವಜನಿಕ ಗಣೇಶೋತ್ಸವ ಮತ್ತು ಶೋಭಾ ಯಾತ್ರೆ',
    localTag: 'ಬೆಳಗಾವಿ ಗಣೇಶೋತ್ಸವ · ಶೋಭಾ ಯಾತ್ರೆ',
    category: 'Traditional Processions',
    status: 'Completed',
    featured: true,
    dateLabel: 'Sep 14 - Sep 25, 2026',
    startDateISO: '2026-09-14',
    endDateISO: '2026-09-25',
    startTime: '16:00',
    endTime: '23:59',
    timings: '4:00 PM - 12:00 AM (Main Yatra on Sep 25)',
    neighborhood: 'Shahapur & Kapileshwar',
    venueName: 'Kirloskar Road to Kapileshwar Tank',
    exactCrowdLocation:
      'Assembles at Hutatma Chowk & Ramdev Galli, merges onto Kirloskar Road towards Kapileshwar Temple Tank',
    coordinates: { lat: 15.8548, lng: 74.5139 },
    zoneId: 'zone-kirloskar',
    crowdLevel: 'Peak Surge',
    expectedAttendance: '45,000+ devotees & spectators',
    entryFee: 'Free Public Access',
    organizer: 'Belagavi Central Ganeshotsav Mahamandal',
    viewingTips: [
      'Best elevated view near Shanivar Khoot balconies and Nath Pai Circle junction.',
      'Arrive before 5:15 PM to witness the synchronized 120-dhol tasha pathak salute.',
      'Drinking water & first-aid booths stationed every 250m along Maruti Galli.'
    ],
    parkingInfo:
      'Vehicle restriction from 4:00 PM on Kirloskar Rd & Maruti Galli. Park near Old PB Road or Sardar Ground.',
    summary:
      'Belagavi’s iconic heritage procession uniting historic Sarvajanik mandals from Shahapur, Tilakwadi, and Camp with traditional dhol-tasha troupes, Lezim ensembles, and illuminated cultural tableaux.',
    summaryKn:
      'ಶಹಾಪುರ, ತಿಲಕವಾಡಿ ಮತ್ತು ಕ್ಯಾಂಪ್ ಮಂಡಲಗಳ ಡೋಲ್-ತಾಷಾ, ಲೇಜಿಮ್ ಮತ್ತು ದೀಪಾಲಂಕೃತ ರಥಗಳ ಭವ್ಯ ಮೆರವಣಿಗೆ.',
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
    coverImage:
      'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/ganesh-yatra.jpg',
    gallery: [
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/ganesh-yatra.jpg',
        caption: 'Dhol-tasha pathak & glowing archways along Kirloskar Road'
      },
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/kapileshwar-jatra.jpg',
        caption: 'Kapileshwar Temple tank illuminated for concluding arrivals'
      },
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/navratri-garba.jpg',
        caption: 'Festive community circles & traditional folk ensembles'
      }
    ],
    videoReel: {
      title: 'Shobha Yatra Route & Dhol-Tasha Preview Reel',
      duration: '02:18',
      thumbnailUrl:
        'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/ganesh-yatra.jpg',
      highlights: [
        'Drone corridor preview: Maruti Galli to Kapileshwar',
        'Live Dhol-Tasha rehearsal audio-visual',
        'Crowd safety & pedestrian lanes guide'
      ]
    }
  },
  {
    id: 'vaccine-depot-kunda-craft-mela',
    crazeScore: 65,
    title: 'Belagavi Kunda, Khadi & Winter Kite Mela',
    titleKn: 'ಬೆಳಗಾವಿ ಕುಂದಾ, ಖಾದಿ ಮತ್ತು ಚಳಿಗಾಲದ ಗಾಳಿಪಟ ಮೇಳ',
    localTag: 'ವ್ಯಾಕ್ಸಿನ್ ಡಿಪೋ ಮೈದಾನ · Tilakwadi Hub',
    category: 'Heritage & Food',
    status: 'Live Now',
    featured: true,
    dateLabel: 'Nov 29 – Dec 01, 2026',
    startDateISO: '2026-11-29',
    endDateISO: '2026-12-01',
    startTime: '11:00',
    endTime: '21:00',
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
    summaryKn:
      'ತಿಲಕವಾಡಿಯ ವ್ಯಾಕ್ಸಿನ್ ಡಿಪೋ ಮೈದಾನದಲ್ಲಿ ಬೆಳಗಾವಿ ಕುಂದಾ ಸಿಹಿತಿಂಡಿ, ಶಹಾಪುರ ಕೈಮಗ್ಗ ಸೀರೆ ಮತ್ತು ಗಾಳಿಪಟ ಉತ್ಸವ.',
    schedule: [
      { time: '11:00 AM', title: 'Handloom, Pottery & Book Bazaar Opens', spot: 'Banyan Canopy Walkway' },
      { time: '3:30 PM', title: 'Community Kite Flying & Manja-Free Zone', spot: 'Western Meadow' },
      { time: '5:30 PM', title: 'Live Kunda-Making Demo & Tasting', spot: 'Culinary Pavilion' },
      { time: '7:00 PM', title: 'Acoustic Kannada & Marathi Folk Jam', spot: 'Meadow Stage' }
    ],
    coverImage:
      'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/vaccine-depot-mela.jpg',
    gallery: [
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/vaccine-depot-mela.jpg',
        caption: 'Kite flying & artisan sweet stalls beneath Tilakwadi banyan trees'
      },
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/navratri-garba.jpg',
        caption: 'Community circle & sunset cultural gathering'
      }
    ],
    videoReel: {
      title: 'Inside Vaccine Depot Kunda & Craft Mela',
      duration: '01:36',
      thumbnailUrl:
        'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/vaccine-depot-mela.jpg',
      highlights: [
        'Slow-simmered Belagavi Kunda culinary demo',
        'Shahapur silk & Khadi weavers pavilion',
        'Sunset kite spectacle over Tilakwadi'
      ]
    }
  },
  {
    id: 'aura-git-college-fest',
    crazeScore: 84,
    crazeBadge: 'Youth Craze',
    title: 'Aura 2026: GIT Techno-Cultural Utsav',
    titleKn: 'ಔರಾ 2026: ಕೆಎಲ್ಎಸ್ ಜಿಐಟಿ ತಾಂತ್ರಿಕ-ಸಾಂಸ್ಕೃತಿಕ ಉತ್ಸವ',
    localTag: 'KLS Gogte Institute of Technology · Annual Fest',
    category: 'College Fests',
    status: 'Completed',
    featured: true,
    dateLabel: 'Mar 11 - Mar 14, 2026',
    startDateISO: '2026-03-11',
    endDateISO: '2026-03-14',
    startTime: '09:30',
    endTime: '22:00',
    timings: '9:30 AM - 10:00 PM Daily',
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
    summaryKn:
      'ಬ್ಯಾಟಲ್ ಆಫ್ ಬ್ಯಾಂಡ್ಸ್, ರೋಬೋ-ಅರೀನಾ, ಸ್ಟ್ರೀಟ್ ಡ್ಯಾನ್ಸ್ ಮತ್ತು ಲೈವ್ ಕನ್ಸರ್ಟ್ ಒಳಗೊಂಡ ಉತ್ತರ ಕರ್ನಾಟಕದ ಪ್ರಮುಖ ಕಾಲೇಜು ಉತ್ಸವ.',
    schedule: [
      { time: '10:30 AM', title: 'Inaugural Flashmob & Robotics Expo', spot: 'Main Quadrangle' },
      { time: '2:00 PM', title: 'Inter-Collegiate Street Dance Battle', spot: 'Auditorium Courtyard' },
      { time: '5:30 PM', title: 'Battle of the Bands Finals', spot: 'Open-Air Amphitheatre' },
      { time: '7:45 PM', title: 'Pro-Nite Live Electronic & Indie Concert', spot: 'GIT Main Ground' }
    ],
    coverImage:
      'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/college-fest.jpg',
    gallery: [
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/college-fest.jpg',
        caption: 'Main stage concert lights at GIT Open-Air Amphitheatre'
      },
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/classical-sangeet.jpg',
        caption: 'Classical fusion & acoustic unplugged showcase'
      }
    ],
    videoReel: {
      title: 'Aura 2026 Aftermovie & Stage Lineup',
      duration: '01:45',
      thumbnailUrl:
        'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/college-fest.jpg',
      highlights: [
        'Main Amphitheatre 360° light rig test',
        'Backstage soundcheck with student bands',
        'Gate 2 visitor entry walkthrough'
      ]
    }
  },
  {
    id: 'kumar-gandharva-sangeet-sabha',
    crazeScore: 62,
    title: 'Swara-Belagavi: Kumar Gandharva Sangeet Sabha',
    titleKn: 'ಸ್ವರ-ಬೆಳಗಾವಿ: ಕುಮಾರ ಗಂಧರ್ವ ಸಂಗೀತ ಸಭಾ',
    localTag: 'ಕುಮಾರ ಗಂಧರ್ವ ರಂಗಮಂದಿರ · Classical Heritage',
    category: 'Cultural & Music',
    status: 'This Weekend',
    featured: true,
    dateLabel: 'Dec 05, 2026',
    startDateISO: '2026-12-05',
    endDateISO: '2026-12-05',
    startTime: '17:30',
    endTime: '21:45',
    timings: '5:30 PM – 9:45 PM',
    neighborhood: 'Nehru Nagar',
    venueName: 'Kumar Gandharva Rangmandir',
    exactCrowdLocation:
      'Civil Hospital Road, opposite District Stadium Gate, Sadashiv Nagar / Nehru Nagar',
    coordinates: { lat: 15.8691, lng: 74.5072 },
    zoneId: 'zone-nehru',
    crowdLevel: 'Low Crowd',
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
    summaryKn:
      'ಬೆಳಗಾವಿಯ ಸಂಗೀತ ಪರಂಪರೆಯನ್ನು ಗೌರವಿಸುವ ಹಿಂದೂಸ್ತಾನಿ ಶಾಸ್ತ್ರೀಯ ಗಾಯನ, ಸಿತಾರ್ ಮತ್ತು ತಬಲಾ ಜುಗಲ್‌ಬಂದಿ ಸಂಜೆ.',
    schedule: [
      { time: '5:30 PM', title: 'Lamp Lighting & Young Talent Santoor Solo', spot: 'Main Auditorium Stage' },
      { time: '6:30 PM', title: 'Sitar & Tabla Jugalbandi (Raga Yaman)', spot: 'Main Auditorium Stage' },
      { time: '8:15 PM', title: 'Classical Khayal & Abhang Finale', spot: 'Main Auditorium Stage' }
    ],
    coverImage:
      'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/classical-sangeet.jpg',
    gallery: [
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/classical-sangeet.jpg',
        caption: 'Evening sitar and tabla recital at Kumar Gandharva Rangmandir'
      },
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/kamal-basadi.jpg',
        caption: 'Heritage cultural ambiance across Belagavi'
      }
    ],
    videoReel: {
      title: 'Raga Yaman Soundcheck & Artist Spotlight',
      duration: '03:05',
      thumbnailUrl:
        'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/classical-sangeet.jpg',
      highlights: [
        'Acoustic stage rehearsal clips',
        'Interview with Belagavi percussion maestros',
        'Foyer archive photo walk'
      ]
    }
  },
  {
    id: 'kapileshwar-rathotsava-jatra',
    crazeScore: 80,
    title: 'Shri Kapileshwar Annual Rathotsava & Jatra',
    titleKn: 'ಶ್ರೀ ಕಪಿಲೇಶ್ವರ ವಾರ್ಷಿಕ ರಥೋತ್ಸವ ಮತ್ತು ಜಾತ್ರೆ',
    localTag: 'ಕಪಿಲೇಶ್ವರ ರಥೋತ್ಸವ · Traditional Temple Fair',
    category: 'Local Fairs & Jatras',
    status: 'Completed',
    featured: false,
    dateLabel: 'Feb 14 - Feb 16, 2026',
    startDateISO: '2026-02-14',
    endDateISO: '2026-02-16',
    startTime: '05:30',
    endTime: '23:00',
    timings: '5:30 AM - 11:00 PM',
    neighborhood: 'Shahapur & Kapileshwar',
    venueName: 'Shri Kapileshwar Temple & Jatra Maidan',
    exactCrowdLocation: 'Kapileshwar Road, behind Belagavi Railway Overbridge, Shahapur',
    coordinates: { lat: 15.8505, lng: 74.5163 },
    zoneId: 'zone-kapileshwar',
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
    summaryKn:
      'ದಕ್ಷಿಣ ಕಾಶಿ ಕಪಿಲೇಶ್ವರ ದೇವಸ್ಥಾನದಲ್ಲಿ ಭವ್ಯ ಮರದ ರಥೋತ್ಸವ, ದೀಪಾಲಂಕಾರ, ಮಣ್ಣಿನ ಮಡಿಕೆ ಮತ್ತು ಮಿರ್ಚಿ ಭಜ್ಜಿ ಜಾತ್ರೆ.',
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
    coverImage:
      'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/kapileshwar-jatra.jpg',
    gallery: [
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/kapileshwar-jatra.jpg',
        caption: 'Illuminated temple chariot and bustling sweet & lantern stalls'
      },
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/ganesh-yatra.jpg',
        caption: 'Evening devotional procession & brass band escort'
      }
    ],
    videoReel: {
      title: 'Dakshin Kashi Rathotsava Highlights',
      duration: '02:40',
      thumbnailUrl:
        'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/kapileshwar-jatra.jpg',
      highlights: [
        'Dawn temple bells & flower decoration',
        'Evening chariot pull & marigold shower',
        'Local artisan mela tour'
      ]
    }
  },
  {
    id: 'sardars-navratri-dandiya',
    crazeScore: 94,
    crazeBadge: '9-Night Craze',
    title: 'Belagavi Rang-Raas Navratri & Dandiya Nights',
    titleKn: 'ಬೆಳಗಾವಿ ರಂಗ್-ರಾಸ್ ನವರಾತ್ರಿ ಮತ್ತು ದಾಂಡಿಯಾ ರಾತ್ರಿಗಳು',
    localTag: 'ಸರ್ದಾರ್ ಮೈದಾನ · Community Garba',
    category: 'Public Festivals',
    status: 'Completed',
    featured: true,
    dateLabel: 'Oct 11 - Oct 19, 2026',
    startDateISO: '2026-10-11',
    endDateISO: '2026-10-19',
    startTime: '19:00',
    endTime: '23:00',
    timings: '7:00 PM - 11:00 PM',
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
    summaryKn:
      'ಕಾಲೇಜ್ ರಸ್ತೆಯ ಸರ್ದಾರ್ ಮೈದಾನದಲ್ಲಿ ಲೈವ್ ಡೋಲ್-ಆರ್ಕೆಸ್ಟ್ರಾ ಗರ್ಬಾ, ದಾಂಡಿಯಾ ನೃತ್ಯ ಮತ್ತು ಕುಟುಂಬ ಸಂಭ್ರಮ.',
    schedule: [
      { time: '6:30 PM', title: 'Ambe Maa Aarti & Warmup Beats', spot: 'Central Pandal' },
      { time: '7:30 PM', title: 'Live Folk Orchestra Garba Circles', spot: 'Main Turf Arena' },
      { time: '9:15 PM', title: 'High-Tempo Dandiya & Neon Glow Round', spot: 'Main Turf Arena' },
      { time: '10:00 PM', title: 'Best Ensemble & Traditional Attire Awards', spot: 'Main Stage' }
    ],
    coverImage:
      'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/navratri-garba.jpg',
    gallery: [
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/navratri-garba.jpg',
        caption: 'Concentric Garba circles under warm festoon canopies'
      },
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/college-fest.jpg',
        caption: 'Evening stage lights & live percussion ensemble'
      }
    ],
    videoReel: {
      title: 'Rang-Raas Circle Choreography & Stage Preview',
      duration: '01:52',
      thumbnailUrl:
        'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/navratri-garba.jpg',
      highlights: [
        'Drone view of 1,500-dancer concentric ring',
        'Live Gujarati & North Karnataka folk fusion',
        'Entry gate & family gallery guide'
      ]
    }
  },
  {
    id: 'suvarna-soudha-winter-utsav',
    crazeScore: 76,
    title: 'Suvarna Belagavi Winter Illumination & Folk Mela',
    titleKn: 'ಸುವರ್ಣ ಬೆಳಗಾವಿ ಚಳಿಗಾಲದ ದೀಪಾಲಂಕಾರ ಮತ್ತು ಜಾನಪದ ಮೇಳ',
    localTag: 'ಸುವರ್ಣ ವಿಧಾನಸೌಧ · State Heritage Showcase',
    category: 'Heritage & Food',
    status: 'Upcoming',
    featured: false,
    dateLabel: 'Dec 18 – Dec 20, 2026',
    startDateISO: '2026-12-18',
    endDateISO: '2026-12-20',
    startTime: '16:00',
    endTime: '21:30',
    timings: '4:00 PM – 9:30 PM',
    neighborhood: 'Suvarna Soudha / Halaga',
    venueName: 'Suvarna Vidhana Soudha North Promenade',
    exactCrowdLocation:
      'Halaga Hillock, NH-48 Pune–Bengaluru Highway Service Road, 11 km east of city center',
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
    summaryKn:
      'ಸುವರ್ಣ ವಿಧಾನಸೌಧದ ಭವ್ಯ ದೀಪಾಲಂಕಾರದೊಂದಿಗೆ ಡೊಳ್ಳು ಕುಣಿತ, ಕರಡಿ ಮಜಲು, ಜೋಳದ ರೊಟ್ಟಿ ಮತ್ತು ಬೆಳಗಾವಿ ಕುಂದಾ ಆಹಾರ ಮೇಳ.',
    schedule: [
      { time: '4:30 PM', title: 'Artisan Handicraft & Kunda Pavilion Opens', spot: 'East Lawn' },
      { time: '6:15 PM', title: 'Architectural Tri-Color & Violet Light Show', spot: 'Central Grand Steps' },
      { time: '7:00 PM', title: 'Dollu Kunitha & Veeragase Folk Showcase', spot: 'Promenade Amphitheatre' },
      { time: '8:30 PM', title: 'Laser Heritage Story of Kittur & Belagavi', spot: 'Main Facade' }
    ],
    coverImage:
      'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/suvarna-soudha.jpg',
    gallery: [
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/suvarna-soudha.jpg',
        caption: 'Grand illuminated facade and promenade lawns at twilight'
      },
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/vaccine-depot-mela.jpg',
        caption: 'North Karnataka craft and sweet pavilion stalls'
      }
    ],
    videoReel: {
      title: 'Suvarna Soudha Twilight Illumination Preview',
      duration: '02:08',
      thumbnailUrl:
        'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/suvarna-soudha.jpg',
      highlights: [
        '6:15 PM lighting switch-on timelapse',
        'Dollu Kunitha high-energy folk performance',
        'Kunda & Jolada Rotti food plaza tour'
      ]
    }
  },
  {
    id: 'belagavi-fort-kille-lake-walk',
    crazeScore: 60,
    title: 'Kamal Basadi & Kille Lake Heritage Evening',
    titleKn: 'ಕಮಲ ಬಸದಿ ಮತ್ತು ಕಿಲ್ಲೆ ಕೆರೆ ಪಾರಂಪರಿಕ ಸಂಜೆ',
    localTag: 'ಬೆಳಗಾವಿ ಕೋಟೆ · 12th Century Architecture Walk',
    category: 'Cultural & Music',
    status: 'Completed',
    featured: false,
    dateLabel: 'Nov 28, 2026',
    startDateISO: '2026-11-28',
    endDateISO: '2026-11-28',
    startTime: '16:30',
    endTime: '19:45',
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
    summaryKn:
      '12ನೇ ಶತಮಾನದ ಬೆಳಗಾವಿ ಕೋಟೆಯ ಕಮಲ ಬಸದಿ ವಾಸ್ತುಶಿಲ್ಪ ವೀಕ್ಷಣೆ ಮತ್ತು ಕಿಲ್ಲೆ ಕೆರೆ ದಡದಲ್ಲಿ ಬಾನ್ಸುರಿ ಸಂಗೀತ ಸಂಜೆ.',
    schedule: [
      { time: '4:30 PM', title: 'Assemble & Fort History Briefing', spot: 'Belagavi Fort Main Arch' },
      { time: '5:00 PM', title: 'Kamal Basadi Lotus Pillar Architecture Tour', spot: 'Kamal Basadi Courtyard' },
      { time: '6:15 PM', title: 'Twilight Flute & Percussion by the Water', spot: 'Kille Lake Amphitheatre' },
      { time: '7:15 PM', title: 'Lantern Walk & Belagavi Heritage Quiz', spot: 'Lake Promenade' }
    ],
    coverImage:
      'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/kamal-basadi.jpg',
    gallery: [
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/kamal-basadi.jpg',
        caption: 'Carved golden sandstone pillars & Kille Lake twilight walk'
      },
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/classical-sangeet.jpg',
        caption: 'Acoustic lakeside flute & classical recital'
      }
    ],
    videoReel: {
      title: '800 Years of Belagavi Fort in 90 Seconds',
      duration: '01:30',
      thumbnailUrl:
        'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/kamal-basadi.jpg',
      highlights: [
        'Kamal Basadi carved lotus dome closeup',
        'Kille Lake sunset reflections',
        'Walking route from Fort Gate to Lake'
      ]
    }
  },
  {
    id: 'rajhansgad-hilltop-utsav',
    crazeScore: 68,
    title: 'Rajhansgad Fort Sunrise Trek & Yellur Gram Mela',
    titleKn: 'ರಾಜಹಂಸಗಡ ಕೋಟೆ ಸೂರ್ಯೋದಯ ಚಾರಣ ಮತ್ತು ಯಳ್ಳೂರು ಗ್ರಾಮ ಮೇಳ',
    localTag: 'ರಾಜಹಂಸಗಡ ಕೋಟೆ · Hilltop Heritage Fair',
    category: 'Local Fairs & Jatras',
    status: 'Upcoming',
    featured: false,
    dateLabel: 'Dec 13, 2026',
    startDateISO: '2026-12-13',
    endDateISO: '2026-12-13',
    startTime: '06:15',
    endTime: '13:30',
    timings: '6:15 AM – 1:30 PM',
    neighborhood: 'Rajhansgad / Yellur',
    venueName: 'Rajhansgad Hilltop Fort & Siddheshwar Temple',
    exactCrowdLocation: 'Yellur Village Foothill Arch -> 450-step Stone Ascent -> Rajhansgad Ramparts',
    coordinates: { lat: 15.7641, lng: 74.5441 },
    zoneId: 'zone-rajhansgad',
    crowdLevel: 'Low Crowd',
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
    summaryKn:
      'ಐತಿಹಾಸಿಕ ರಾಜಹಂಸಗಡ ಕೋಟೆಯ ಸೂರ್ಯೋದಯ ಚಾರಣ, ಪೋವಾಡ ಜಾನಪದ ಗಾಯನ ಮತ್ತು ಯಳ್ಳೂರು ಗ್ರಾಮೀಣ ಸಂತೆ.',
    schedule: [
      { time: '6:15 AM', title: 'Group Sunrise Ascent from Base Gate', spot: 'Yellur Foothill Arch' },
      { time: '7:15 AM', title: 'Siddheshwar Temple Aarti & Stepwell Walk', spot: 'Fort Summit' },
      { time: '8:30 AM', title: 'Marathi & Kannada Powada Folk Storytelling', spot: 'East Bastion' },
      { time: '10:00 AM', title: 'Yellur Organic Produce & Village Bazaar', spot: 'Foothill Mela Ground' }
    ],
    coverImage:
      'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/rajhansgad-trek.jpg',
    gallery: [
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/rajhansgad-trek.jpg',
        caption: 'Golden sunrise ascent along Rajhansgad stone ramparts'
      },
      {
        url: 'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/kapileshwar-jatra.jpg',
        caption: 'Yellur village bazaar & festive sweets stalls'
      }
    ],
    videoReel: {
      title: 'Rajhansgad Misty Sunrise & Powada Trail',
      duration: '02:02',
      thumbnailUrl:
        'https://mvnwzwbkldpjnypiotzv.supabase.co/storage/v1/object/public/event-media/events/rajhansgad-trek.jpg',
      highlights: [
        'Panoramic drone sweep of Yellur valley',
        'Inside the ancient fort stepwell',
        'Traditional dhol & powada performance'
      ]
    }
  },
  {
    id: 'shiv-jayanti-belagavi-2026',
    crazeScore: 96,
    crazeBadge: 'Mega Procession',
    title: 'Chhatrapati Shivaji Maharaj Jayanti Shobha Yatra',
    titleKn: 'ಛತ್ರಪತಿ ಶಿವಾಜಿ ಮಹಾರಾಜ ಜಯಂತಿ ಶೋಭಾ ಯಾತ್ರೆ',
    localTag: 'ಶಿವಾಜಿ ಜಯಂತಿ · ಸಂಭಾಜಿ ಚೌಕ್ – ಕಿರ್ಲೋಸ್ಕರ್ ರೋಡ್',
    category: 'Traditional Processions',
    status: 'Completed',
    featured: true,
    dateLabel: 'Feb 19, 2026',
    startDateISO: '2026-02-19',
    endDateISO: '2026-02-19',
    startTime: '16:00',
    endTime: '23:30',
    timings: '04:00 PM – 11:30 PM',
    neighborhood: 'Channamma Circle – Kirloskar Road – Shahapur',
    venueName: 'Dharmaveer Sambhaji Chowk to Shahapur Shivaji Garden',
    exactCrowdLocation:
      'Dharmaveer Sambhaji Chowk -> Channamma Circle -> Kirloskar Road -> Ramdev Galli -> Shahapur, Belagavi',
    coordinates: { lat: 15.8597, lng: 74.5131 },
    zoneId: 'zone-kirloskar',
    crowdLevel: 'Extreme',
    expectedAttendance: '1,20,000+ devotees, dhol-tasha pathaks & spectators',
    entryFee: 'Free Public Access',
    organizer: 'Madhyavarti Shiv Jayanti Utsav Mahamandal, Belagavi',
    viewingTips: [
      'Peak dhol-tasha salute and saffron flag arch happens near Dharmaveer Sambhaji Chowk and Kirloskar Road between 6:30 PM and 9:30 PM.',
      'Arrive before 5:00 PM for elevated viewing spots near Maruti Galli & Ramdev Galli corners.'
    ],
    parkingInfo:
      'Complete vehicle closure along Kirloskar Road, College Road, and Ramdev Galli from 3:30 PM onward. Park near Sardar Ground outer bays, Tilakwadi 1st Gate, or Old PB Road.',
    summary:
      "Belagavi's thunderous grand street procession featuring 50+ live dhol-tasha pathaks, lezim troupes, historical tableaux, and saffron-lit floats marching from Dharmaveer Sambhaji Chowk through Kirloskar Road and Shahapur.",
    summaryKn:
      'ಧರ್ಮವೀರ ಸಂಭಾಜಿ ಚೌಕ್‌ನಿಂದ ಕಿರ್ಲೋಸ್ಕರ್ ರೋಡ್ ಮತ್ತು ಶಹಾಪುರದವರೆಗೆ 50ಕ್ಕೂ ಹೆಚ್ಚು ಡೋಲ್-ತಾಶಾ ಪಥಕ್‌ಗಳು, ಲೇಜಿಮ್ ತಂಡಗಳು, ಐತಿಹಾಸಿಕ ರೂಪಕಗಳು ಮತ್ತು ಕೇಸರಿ ದೀಪಾಲಂಕಾರದ ರಥಗಳೊಂದಿಗೆ ನಡೆಯುವ ಬೆಳಗಾವಿಯ ಭವ್ಯ ಶಿವಾಜಿ ಜಯಂತಿ ಮೆರವಣಿಗೆ.',
    schedule: [
      { time: '4:00 PM', title: 'Palkhi Puja & Saffron Flag Procession Assembly', spot: 'Dharmaveer Sambhaji Chowk' },
      { time: '6:00 PM', title: '50+ Dhol-Tasha & Lezim Pathak Salute', spot: 'Kirloskar Road Junction' },
      { time: '8:15 PM', title: 'Grand Historical Tableaux & Illuminated Chariots', spot: 'Ramdev Galli – Hutatma Chowk' },
      { time: '10:30 PM', title: 'Concluding Maha Aarti & Floral Shower', spot: 'Nath Pai Circle, Shahapur' }
    ],
    processionRoute: [
      { stop: 'Dharmaveer Sambhaji Chowk', eta: '4:00 PM' },
      { stop: 'Rani Chennamma Circle', eta: '5:30 PM' },
      { stop: 'Kirloskar Road & Ramdev Galli', eta: '7:45 PM' },
      { stop: 'Nath Pai Circle, Shahapur', eta: '10:30 PM' }
    ],
    coverImage: '/images/events/ganesh-yatra.jpg',
    gallery: [
      {
        url: '/images/events/ganesh-yatra.jpg',
        caption: 'Illuminated Shiv Jayanti Shobha Yatra & dhol-tasha pathaks along Kirloskar Road'
      },
      {
        url: '/images/events/karnataka-rajyotsava.jpg',
        caption: 'Midnight & evening crowd surge near Rani Chennamma Circle'
      }
    ],
    videoReel: {
      title: 'Shiv Jayanti 50+ Dhol-Tasha & Saffron Parade Reel',
      duration: '02:20',
      thumbnailUrl: '/images/events/ganesh-yatra.jpg',
      highlights: [
        'Thunderous dhol-tasha salute at Sambhaji Chowk',
        'Historical Maratha tableaux & lezim troupes',
        'Illuminated procession stretch through Shahapur'
      ]
    }
  },
  {
    id: 'belagavi-holi-rangpanchami-2026',
    crazeScore: 92,
    crazeBadge: 'Street Craze',
    title: 'Belagavi Holi & Rang Panchami Rain-Dance Bash',
    titleKn: 'ಬೆಳಗಾವಿ ಹೋಳಿ ಮತ್ತು ರಂಗಪಂಚಮಿ ಬಣ್ಣದ ಸಂಭ್ರಮ',
    localTag: 'ರಂಗಪಂಚಮಿ · ಶಹಾಪುರ ಮತ್ತು ತಿಲಕವಾಡಿ',
    category: 'Public Festivals',
    status: 'Completed',
    featured: true,
    dateLabel: 'Mar 03, 2026',
    startDateISO: '2026-03-03',
    endDateISO: '2026-03-03',
    startTime: '09:00',
    endTime: '16:00',
    timings: '09:00 AM – 04:00 PM',
    neighborhood: 'Shahapur, Tilakwadi & Club Road',
    venueName: 'Shahapur Nath Pai Circle, Vadgaon & Tilakwadi Grounds',
    exactCrowdLocation:
      'Nath Pai Circle (Shahapur), Vadgaon Main Road & Tilakwadi 1st Gate Rain-Dance Zones, Belagavi',
    coordinates: { lat: 15.8435, lng: 74.5152 },
    zoneId: 'zone-shahapur',
    crowdLevel: 'Very High',
    expectedAttendance: '55,000+ youth & neighborhood groups',
    entryFee: 'Free Street Celebration (Paid Club Rain-Dance Arenas)',
    organizer: 'Belagavi Youth Mandals & Rang Panchami Samitis',
    viewingTips: [
      'Peak street colour wave and rain-dance sets run between 10:30 AM and 2:00 PM.',
      'Carry waterproof phone pouches and stick to organic herbal gulal zones.'
    ],
    parkingInfo:
      'Heavy two-wheeler rally traffic around Shahapur, Khasbag, and Congress Road till 3:30 PM; park away from main circle junctions.',
    summary:
      'High-energy city-wide colour celebration with open-air DJ rain-dance stages, organic gulal clouds, youth bike rallies, and festive street food across Shahapur, Vadgaon, and Tilakwadi.',
    summaryKn:
      'ಶಹಾಪುರ, ವಡಗಾಂವ್ ಮತ್ತು ತಿಲಕವಾಡಿ ಪ್ರದೇಶಗಳಲ್ಲಿ ಓಪನ್-ಏರ್ ಡಿಜೆ ರೇನ್ ಡ್ಯಾನ್ಸ್ ವೇದಿಕೆಗಳು, ಸಾವಯವ ಗುಲಾಲ್, ಯುವ ಬೈಕ್ ರ‍್ಯಾಲಿ ಮತ್ತು ಹಬ್ಬದ ತಿನಿಸುಗಳೊಂದಿಗೆ ನಡೆಯುವ ಬೆಳಗಾವಿಯ ಭರ್ಜರಿ ಹೋಳಿ ಮತ್ತು ರಂಗಪಂಚಮಿ ಸಂಭ್ರಮ.',
    schedule: [
      { time: '9:00 AM', title: 'Traditional Holika Dahan Ash & Tilak Gathering', spot: 'Shahapur & Vadgaon Squares' },
      { time: '10:30 AM', title: 'Open-Air DJ Rain-Dance & Organic Gulal Blast', spot: 'Tilakwadi & Club Road Zones' },
      { time: '1:00 PM', title: 'Youth Dhol Beats & Community Thandai Stalls', spot: 'Nath Pai Circle, Shahapur' },
      { time: '3:30 PM', title: 'Closing Colour Parade & Street Clean-Up', spot: 'Congress Road & Shahapur' }
    ],
    processionRoute: [
      { stop: 'Vadgaon Main Circle', eta: '10:00 AM' },
      { stop: 'Nath Pai Circle, Shahapur', eta: '11:45 AM' },
      { stop: 'Tilakwadi 1st Gate', eta: '1:30 PM' }
    ],
    coverImage: '/images/events/navratri-garba.jpg',
    gallery: [
      {
        url: '/images/events/navratri-garba.jpg',
        caption: 'High-energy crowd & colour bash across Shahapur and Tilakwadi'
      },
      {
        url: '/images/events/college-fest.jpg',
        caption: 'Open-air DJ rain-dance stage & youth celebration'
      }
    ],
    videoReel: {
      title: 'Belagavi Rang Panchami Gulal & Rain-Dance Highlights',
      duration: '01:50',
      thumbnailUrl: '/images/events/navratri-garba.jpg',
      highlights: [
        'Colour bursts at Shahapur & Tilakwadi',
        'Open-air DJ rain-dance arena',
        'Festive thandai & street food stalls'
      ]
    }
  },
  {
    id: 'deepavali-khade-bazar-2026',
    crazeScore: 87,
    crazeBadge: 'Festival of Lights',
    title: 'Deepavali Akash Kandil & Khade Bazar Festive Night',
    titleKn: 'ದೀಪಾವಳಿ ಆಕಾಶ ಕಂದೀಲು ಮತ್ತು ಖಡೆ ಬಜಾರ್ ಉತ್ಸವ ರಾತ್ರಿ',
    localTag: 'ದೀಪಾವಳಿ · ಖಡೆ ಬಜಾರ್ ಮತ್ತು ಗಣಪತ್ ಗಲ್ಲಿ',
    category: 'Public Festivals',
    status: 'Completed',
    featured: true,
    dateLabel: 'Nov 08, 2026',
    startDateISO: '2026-11-08',
    endDateISO: '2026-11-08',
    startTime: '17:30',
    endTime: '23:00',
    timings: '05:30 PM – 11:00 PM',
    neighborhood: 'Khade Bazar & Ganpat Galli',
    venueName: 'Khade Bazar, Ganpat Galli & Maruthi Galli Corridor',
    exactCrowdLocation:
      'Khade Bazar Main Stretch -> Ganpat Galli -> Maruthi Galli -> Kirloskar Road Archways, Belagavi',
    coordinates: { lat: 15.8576, lng: 74.5158 },
    zoneId: 'zone-ramdev-galli',
    crowdLevel: 'Extreme',
    expectedAttendance: '65,000+ families & festive shoppers',
    entryFee: 'Free Public Access',
    organizer: 'Belagavi Merchants Association & Heritage Galli Mandals',
    viewingTips: [
      'Walk from Maruthi Galli to Khade Bazar after 6:30 PM to see 20-foot handcrafted Akash Kandils lit overhead.',
      'Sample freshly prepared chivda, chakli, besan laddu, and Belagavi Kunda from heritage sweet shops.'
    ],
    parkingInfo:
      'Pedestrian-only market lanes from 5:00 PM to 11:00 PM; park at CBT outer lot or Bogavesh Road.',
    summary:
      "Belagavi's electric Deepavali night carnival where Khade Bazar, Ganpat Galli, and Maruthi Galli glow with giant handmade Akash Kandils, fireworks, and late-night festive faral & sweet stalls.",
    summaryKn:
      'ಖಡೆ ಬಜಾರ್, ಗಣಪತ್ ಗಲ್ಲಿ ಮತ್ತು ಮಾರುತಿ ಗಲ್ಲಿಗಳು ಬೃಹತ್ ಕೈಯಿಂದ ತಯಾರಿಸಿದ ಆಕಾಶ ಕಂದೀಲುಗಳು, ಪಟಾಕಿ ಸಂಭ್ರಮ ಹಾಗೂ ರಾತ್ರಿ ತಡವಾಗುವವರೆಗೂ ತೆರೆದಿರುವ ಸಿಹಿತಿಂಡಿ ಮತ್ತು ಫರಾಳ ಮಳಿಗೆಗಳಿಂದ ಕಂಗೊಳಿಸುವ ದೀಪಾವಳಿ ಉತ್ಸವ.',
    schedule: [
      { time: '5:30 PM', title: 'Giant Akash Kandil Overhead Lighting Switch-On', spot: 'Khade Bazar & Ganpat Galli' },
      { time: '7:00 PM', title: 'Lakshmi Puja Shopfront Illumination & Brass Band', spot: 'Maruthi Galli' },
      { time: '8:30 PM', title: 'Festive Faral, Kunda & Lantern Bazaar Peak', spot: 'Khade Bazar Main Road' },
      { time: '10:00 PM', title: 'Sky Fireworks & Community Deepotsav', spot: 'Ramdev Galli Junction' }
    ],
    coverImage: '/images/events/karnataka-rajyotsava.jpg',
    gallery: [
      {
        url: '/images/events/karnataka-rajyotsava.jpg',
        caption: 'Glowing Deepavali lanterns, fireworks & illuminated market streets'
      },
      {
        url: '/images/events/vaccine-depot-mela.jpg',
        caption: 'Traditional faral, sweets & artisan lantern stalls'
      }
    ],
    videoReel: {
      title: 'Khade Bazar & Ganpat Galli Deepavali Lights Walk',
      duration: '01:58',
      thumbnailUrl: '/images/events/karnataka-rajyotsava.jpg',
      highlights: [
        'Handcrafted overhead Akash Kandil canopies',
        'Maruthi Galli illuminated heritage shopfronts',
        'Late-night Belagavi faral & sweet bazaar'
      ]
    }
  },
  {
    id: 'camp-christmas-nye-2026',
    crazeScore: 89,
    crazeBadge: 'Upcoming Craze',
    title: "Camp Christmas Carnival & New Year's Eve Street Bash",
    titleKn: 'ಕ್ಯಾಂಪ್ ಕ್ರಿಸ್‌ಮಸ್ ಕಾರ್ನಿವಲ್ ಮತ್ತು ಹೊಸ ವರ್ಷದ ಮುನ್ನಾದಿನದ ಸಂಭ್ರಮ',
    localTag: 'ಕ್ಯಾಂಪ್ ಕ್ರಿಸ್‌ಮಸ್ ಮತ್ತು NYE · ಕ್ಲಬ್ ರೋಡ್',
    category: 'Public Festivals',
    status: 'Upcoming',
    featured: true,
    dateLabel: 'Dec 25 - Dec 31, 2026',
    startDateISO: '2026-12-25',
    endDateISO: '2026-12-31',
    startTime: '18:00',
    endTime: '23:59',
    timings: '06:00 PM – 12:30 AM',
    neighborhood: 'Camp & Club Road',
    venueName: 'St. Mary’s / Camp Church Precinct & Club Road Boulevard',
    exactCrowdLocation:
      'Belagavi Camp Church Road, High Street Bakery Lane & Club Road NYE Countdown Zone, Belagavi',
    coordinates: { lat: 15.8642, lng: 74.5029 },
    zoneId: 'zone-fort',
    crowdLevel: 'Very High',
    expectedAttendance: '45,000+ families, carolers & NYE revelers',
    entryFee: 'Free Street Carnival (Ticketed Club NYE Lounges)',
    organizer: 'Belagavi Camp Parish Guilds & Club Road Festive Collective',
    viewingTips: [
      'Visit Camp lanes between Dec 25–28 evenings for giant illuminated stars, cribs, and plum cake bakeries.',
      'On Dec 31, reach Club Road by 9:30 PM before barricades turn the stretch into a pedestrian countdown boulevard.'
    ],
    parkingInfo:
      'One-way loop along Camp High Street on Dec 25 and Dec 31 evenings; use designated parking near Fort Lake side bays or Bogarves.',
    summary:
      "Heritage churches in Camp light up with giant stars, nativity cribs, and midnight carol parades, building up to Belagavi's biggest New Year's Eve music, fireworks, and street countdown along Club Road.",
    summaryKn:
      'ಕ್ಯಾಂಪ್ ಪ್ರದೇಶದ ಪಾರಂಪರಿಕ ಚರ್ಚ್‌ಗಳು ಬೃಹತ್ ನಕ್ಷತ್ರ ದೀಪಗಳು, ಕ್ರಿಬ್ ಪ್ರದರ್ಶನ ಮತ್ತು ಕ್ಯಾರಲ್ ಪರೇಡ್‌ಗಳಿಂದ ಕಂಗೊಳಿಸಿ, ಡಿಸೆಂಬರ್ 31ರಂದು ಕ್ಲಬ್ ರೋಡ್‌ನಲ್ಲಿ ಸಂಗೀತ, ಪಟಾಕಿ ಮತ್ತು ಹೊಸ ವರ್ಷದ ಕೌಂಟ್‌ಡೌನ್‌ನೊಂದಿಗೆ ಸಂಭ್ರಮಿಸುವ ಉತ್ಸವ.',
    schedule: [
      { time: '6:00 PM', title: 'Giant Star Illumination & Nativity Crib Trail', spot: 'Camp Church Precinct' },
      { time: '8:00 PM', title: 'Candlelight Carol Parade & Brass Choir', spot: 'Camp High Street' },
      { time: '10:30 PM', title: 'Live Band & DJ Countdown Stage (Dec 31)', spot: 'Club Road Boulevard' },
      { time: '12:00 AM', title: "Midnight New Year's Eve Skyshots & Countdown", spot: 'Club Road & Camp Junction' }
    ],
    processionRoute: [
      { stop: 'St. Mary’s Church, Camp', eta: '7:30 PM' },
      { stop: 'Camp Market & Bakery Lane', eta: '8:45 PM' },
      { stop: 'Club Road Countdown Square', eta: '11:30 PM' }
    ],
    coverImage: '/images/events/suvarna-soudha.jpg',
    gallery: [
      {
        url: '/images/events/suvarna-soudha.jpg',
        caption: 'Illuminated heritage avenues & winter festive skyshots in Camp'
      },
      {
        url: '/images/events/college-fest.jpg',
        caption: 'New Year Eve live music & countdown crowd along Club Road'
      }
    ],
    videoReel: {
      title: 'Camp Christmas Cribs to Club Road NYE Countdown',
      duration: '02:10',
      thumbnailUrl: '/images/events/suvarna-soudha.jpg',
      highlights: [
        'Illuminated heritage churches & nativity cribs in Camp',
        'Plum cake & warm winter bakery trail',
        'Dec 31 midnight fireworks & Club Road countdown'
      ]
    }
  },
  {
    id: 'makar-sankranti-kite-2027',
    crazeScore: 79,
    crazeBadge: 'Sky Carnival',
    title: 'Makar Sankranti & Tilgul Kite Festival',
    titleKn: 'ಮಕರ ಸಂಕ್ರಾಂತಿ ಮತ್ತು ತಿಲಗುಳ ಗಾಳಿಪಟ ಉತ್ಸವ',
    localTag: 'ಸಂಕ್ರಾಂತಿ ಗಾಳಿಪಟ · ವ್ಯಾಕ್ಸಿನ್ ಡಿಪೋ ಮೈದಾನ',
    category: 'Public Festivals',
    status: 'Upcoming',
    featured: false,
    dateLabel: 'Jan 14, 2027',
    startDateISO: '2027-01-14',
    endDateISO: '2027-01-14',
    startTime: '10:00',
    endTime: '18:30',
    timings: '10:00 AM – 06:30 PM',
    neighborhood: 'Vaccine Depot Ground, Tilakwadi',
    venueName: 'Vaccine Depot Open Meadow, Tilakwadi',
    exactCrowdLocation: 'Vaccine Depot Ground Western & Central Meadow, Tilakwadi, Belagavi',
    coordinates: { lat: 15.8391, lng: 74.5054 },
    zoneId: 'zone-tilakwadi',
    crowdLevel: 'High',
    expectedAttendance: '20,000+ kite flyers & families',
    entryFee: 'Free Public Access (Cotton-Thread Kite Kits Available)',
    organizer: 'Tilakwadi Kite Flyers Club & Belagavi Cultural Forum',
    viewingTips: [
      'Best thermal wind for giant designer kites picks up between 2:30 PM and 5:30 PM.',
      'Strict cotton-thread (no Chinese manja) policy enforced inside Vaccine Depot meadow.'
    ],
    parkingInfo:
      'Two-wheeler and car parking inside Vaccine Depot Congress Road side bays.',
    summary:
      'Mass kite-flying battles, rooftop DJs, haldi-kumkum gatherings, and traditional tilgul-laddu celebrations filling the skies over Vaccine Depot Ground and Tilakwadi.',
    summaryKn:
      'ವ್ಯಾಕ್ಸಿನ್ ಡಿಪೋ ಮೈದಾನ ಮತ್ತು ತಿಲಕವಾಡಿ ಆಕಾಶದಲ್ಲಿ ಬಣ್ಣಬಣ್ಣದ ಗಾಳಿಪಟಗಳ ಹಾರಾಟ, ಸಂಗೀತ, ಹಳದಿ-ಕುಂಕುಮ ಕೂಟ ಹಾಗೂ ಸಾಂಪ್ರದಾಯಿಕ ಎಳ್ಳು-ಬೆಲ್ಲ ಮತ್ತು ತಿಲಗುಳ ಲಡ್ಡು ಸಂಭ್ರಮ.',
    schedule: [
      { time: '10:00 AM', title: 'Sankranti Tilgul Welcome & Kite Kit Distribution', spot: 'Vaccine Depot Entrance' },
      { time: '12:30 PM', title: 'Haldi-Kumkum & Ellu-Bella Cultural Exchange', spot: 'Banyan Pavilion' },
      { time: '3:00 PM', title: 'Pro Kite Battles & Giant Designer Sky Flyers', spot: 'Central Meadow' },
      { time: '5:30 PM', title: 'Sunset LED Kite Show & Folk Music', spot: 'Tilakwadi Meadow Stage' }
    ],
    coverImage: '/images/events/vaccine-depot-mela.jpg',
    gallery: [
      {
        url: '/images/events/vaccine-depot-mela.jpg',
        caption: 'Colourful Sankranti kites & family picnic lawns at Vaccine Depot'
      },
      {
        url: '/images/events/rajhansgad-trek.jpg',
        caption: 'Crisp January winter skies over Belagavi'
      }
    ],
    videoReel: {
      title: 'Vaccine Depot Sankranti Sky Carnival Reel',
      duration: '01:42',
      thumbnailUrl: '/images/events/vaccine-depot-mela.jpg',
      highlights: [
        'Hundreds of kites filling Tilakwadi sky',
        'Traditional tilgul & ellu-bella stalls',
        'Sunset LED kite showcase'
      ]
    }
  }
];

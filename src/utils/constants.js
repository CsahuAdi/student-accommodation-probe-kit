// Central content model for "The Room Hunt: Your Story" (9 chapters: 0–8).

export const PALETTE = ['blue', 'green', 'yellow', 'pink', 'purple', 'orange'];
export const colorFor = (i) => PALETTE[i % PALETTE.length];

export const CHAPTERS = [
  {
    key: 'passport',
    number: 0,
    path: '/chapter/0',
    shortLabel: 'Check-in',
    title: 'Chapter 0: Room Passport',
    icon: '🛂',
    estTime: '30 sec',
    description: 'Stamp where you stay right now and give your room a vibe.',
    tutorial: {
      steps: [
        'Tap one stay type stamp (e.g. PG, Hostel, or Shared Flat).',
        'Type your area/neighbourhood and tap how long you have lived there.',
        'Pick up to 3 stickers that describe your room.',
      ],
      example: 'Example: "PG" • "Vijay Nagar" • "6–12 months" • Stickers: Cosy + Noisy.',
    },
  },
  {
    key: 'spark',
    number: 1,
    path: '/chapter/1',
    shortLabel: 'Spark',
    title: 'Chapter 1: Rewind Map',
    icon: '🗺️',
    estTime: '1 min',
    description: 'Trace who and what kicked off your room hunt.',
    tutorial: {
      steps: [
        'Tap icons from the palette in the order you used them (Day 1 → Moved in).',
        'Tap any card in your timeline to type a quick note on what they did.',
        'Tap the ☆ star on the one that finally helped you find your place.',
      ],
      example: 'Example: 1. Google Maps → 2. Broker → 3. Seniors ⭐ (told me about this PG).',
    },
  },
  {
    key: 'wishlist',
    number: 2,
    path: '/chapter/2',
    shortLabel: 'Wishlist',
    title: 'Chapter 2: 100 Coins',
    icon: '🪙',
    estTime: '1 min',
    description: 'Spend 100 coins on what actually mattered to you.',
    tutorial: {
      steps: [
        'You have a ₹100 budget. Picking any factor costs ₹15 minimum (so max 6 choices).',
        'Once picked, tap +₹5 to invest more in what mattered most, or Remove to refund.',
        'Tap "💡 Realised after move-in" for anything you only noticed once living there.',
      ],
      example: 'Example: Rent ₹35 + Distance ₹25 + Safety ₹25 + Wi-Fi ₹15 (and 💡 Wi-Fi realised after move-in).',
    },
  },
  {
    key: 'funnel',
    number: 3,
    path: '/chapter/3',
    shortLabel: 'Funnel',
    title: 'Chapter 3: Shrinking Funnel',
    icon: '⏳',
    estTime: '45 sec',
    description: 'See how many places dropped off before you chose one.',
    tutorial: {
      steps: [
        'Use − and + (or type) to enter how many places reached each stage.',
        'Between levels, tap a reason chip showing why places dropped off there.',
      ],
      example: 'Example: Heard about 15 → Shortlisted 8 ("Too far") → Visited 3 → Chose 1.',
    },
  },
  {
    key: 'trust',
    number: 4,
    path: '/chapter/4',
    shortLabel: 'Trust',
    title: 'Chapter 4: Detective Board',
    icon: '🔎',
    estTime: '1 min',
    description: 'Pin green flags, red flags, and how you verified a real place.',
    tutorial: {
      steps: [
        'Think of one real place you seriously considered (optional nickname).',
        'Tap Green Flags that made you trust it and Red Flags that made you doubt it.',
        'Tap the actions you actually took to verify it.',
      ],
      example: 'Example: Green: "Current tenants happy" • Red: "Vague electricity bills" • Verified: "Visited unannounced".',
    },
  },
  {
    key: 'money',
    number: 5,
    path: '/chapter/5',
    shortLabel: 'Money',
    title: 'Chapter 5: Receipt of Reality',
    icon: '🧾',
    estTime: '1 min',
    description: 'Compare advertised rent against your real first-month spend.',
    tutorial: {
      steps: [
        'Enter the monthly rent shown in the listing on the left receipt.',
        'On the right receipt, enter what you actually paid in Month 1 (deposit, brokerage, food, etc.).',
        'Check the Hidden Cost Gap banner at the bottom—toggle "skipped brokers" if you did not use one.',
      ],
      example: 'Example: Advertised ₹10,000 vs. Actual Month 1 ₹24,500 (+₹14,500 gap).',
    },
  },
  {
    key: 'rollercoaster',
    number: 6,
    path: '/chapter/6',
    shortLabel: 'Moods',
    title: 'Chapter 6: Emotion Rollercoaster',
    icon: '🎢',
    estTime: '45 sec',
    description: 'Plot the highs and lows of your search and mark the hardest moment.',
    tutorial: {
      steps: [
        'For each of the 6 stages, tap an emoji from 😍 (Excited) to 😫 (Awful).',
        'Watch your mood curve update at the top.',
        'Select the hardest stage at the bottom and write one line on why.',
      ],
      example: 'Example: Visiting places = 😕 Stressed — "Photos looked nothing like the real room."',
    },
  },
  {
    key: 'scales',
    number: 7,
    path: '/chapter/7',
    shortLabel: 'Decide',
    title: 'Chapter 7: Trade-off Scales',
    icon: '⚖️',
    estTime: '45 sec',
    description: 'Weigh your chosen place against the runner-up.',
    tutorial: {
      steps: [
        'Optionally name your chosen place and your best rejected option.',
        'Tap each factor chip once to put it on Chosen, twice for Rejected, or a third time to clear.',
      ],
      example: 'Example: Chosen won on Distance + Safety; Rejected won on Rent & deposit.',
    },
  },
  {
    key: 'wand',
    number: 8,
    path: '/chapter/8',
    shortLabel: 'Reflect',
    title: 'Chapter 8: The Magic Wand',
    icon: '🪄',
    estTime: '45 sec',
    description: 'Make three wishes and change one thing about the search.',
    tutorial: {
      steps: [
        'Tap quick wish ideas or type up to 3 wishes for future students.',
        'Answer the final question: what one thing would you change about the search process?',
      ],
      example: 'Example: Wish 1: "Verified real photos" • Change one thing: "Show total monthly cost upfront."',
    },
  },
];

// Chapter 0: Room Passport
export const ACCOMMODATION_TYPES = [
  { id: 'pg', icon: '🏘️', label: 'PG' },
  { id: 'hostel', icon: '🛏️', label: 'Hostel' },
  { id: 'flat', icon: '🏢', label: 'Shared Flat' },
  { id: 'family', icon: '🏡', label: 'With Family' },
  { id: 'commute', icon: '🚌', label: 'Daily Commute' },
];

export const DURATION_OPTIONS = [
  '< 3 months',
  '3–6 months',
  '6–12 months',
  '1–2 years',
  '2+ years',
];

export const ROOM_STICKERS = [
  { id: 'cosy', icon: '🧸', label: 'Cosy' },
  { id: 'noisy', icon: '🔊', label: 'Noisy' },
  { id: 'sunny', icon: '☀️', label: 'Always sunny' },
  { id: 'cramped', icon: '📦', label: 'Tiny but works' },
  { id: 'breezy', icon: '🍃', label: 'Good breeze' },
  { id: 'chaotic', icon: '⚡', label: 'Fun & chaotic' },
  { id: 'quiet', icon: '🤫', label: 'Peaceful' },
  { id: 'far', icon: '🚶', label: 'Bit far' },
];

// Chapter 1: Rewind Map
export const SPARK_SOURCES = [
  { id: 'friends', icon: '👥', label: 'Friends' },
  { id: 'seniors', icon: '🎓', label: 'Seniors' },
  { id: 'broker', icon: '🧑‍💼', label: 'Broker' },
  { id: 'whatsapp', icon: '💬', label: 'WhatsApp' },
  { id: 'instagram', icon: '📱', label: 'Instagram' },
  { id: 'maps', icon: '📍', label: 'Google Maps' },
  { id: 'websites', icon: '🌐', label: 'Property Sites' },
  { id: 'walking', icon: '🚶', label: 'Walking Around' },
  { id: 'family', icon: '👨‍👩‍👧', label: 'Family' },
  { id: 'custom', icon: '✨', label: 'Other' },
];

// Chapter 2: 100 Coins
export const WISHLIST_FACTORS = [
  { id: 'rent', icon: '💰', label: 'Rent' },
  { id: 'deposit', icon: '🔐', label: 'Deposit' },
  { id: 'distance', icon: '📍', label: 'Distance' },
  { id: 'food', icon: '🍛', label: 'Food' },
  { id: 'safety', icon: '🛡️', label: 'Safety' },
  { id: 'roommates', icon: '👥', label: 'Roommates' },
  { id: 'curfew', icon: '🌙', label: 'Curfew' },
  { id: 'wifi', icon: '📶', label: 'Wi-Fi' },
  { id: 'laundry', icon: '🧺', label: 'Laundry' },
  { id: 'cleanliness', icon: '🧹', label: 'Cleanliness' },
];
export const TOTAL_COINS = 100;
export const MIN_CHOICE_COST = 15;
export const STEP_COST = 5;

// Chapter 3: Shrinking Funnel
export const FUNNEL_STAGES = [
  { id: 'heard', label: 'Heard about', icon: '👂', defaultCount: 15 },
  { id: 'shortlisted', label: 'Shortlisted', icon: '📌', defaultCount: 8 },
  { id: 'called', label: 'Called / messaged', icon: '📞', defaultCount: 5 },
  { id: 'visited', label: 'Visited in person', icon: '🚶', defaultCount: 3 },
  { id: 'chosen', label: 'Chose & moved in', icon: '🔑', defaultCount: 1 },
];

export const DROPOFF_REASONS = [
  'Full / no vacancy',
  'Too far from college',
  'Photos looked fake',
  'Over budget / hidden fees',
  'Strict curfew / rules',
  'Bad vibe / unclean',
  'Owner / broker unresponsive',
];

// Chapter 4: Detective Board
export const GREEN_FLAGS = [
  'Current tenants seemed happy',
  'Clean washrooms & common area',
  'Clear written rules & rent',
  'Safe, well-lit street',
  'Owner answered directly',
  'Photos matched reality',
  'Recommended by a senior/friend',
];

export const RED_FLAGS = [
  'Rushed to pay token / deposit',
  'Vague about electricity/extra bills',
  'Refused to show the exact room',
  'Stock or heavily filtered photos',
  'Weird curfew or guest rules',
  'Bad smell / dampness',
  'No written agreement',
];

export const VERIFY_ACTIONS = [
  'Called a current tenant',
  'Asked the watchman / neighbours',
  'Visited in person unannounced',
  'Checked Google Maps street / reviews',
  'Walked the route at night',
  'Asked a college senior',
  'Checked Wi-Fi speed on phone',
];

// Chapter 5: Receipt of Reality
export const RECEIPT_EXTRAS = [
  { id: 'deposit', label: 'Security deposit' },
  { id: 'brokerage', label: 'Brokerage / commission' },
  { id: 'electricity', label: 'Electricity / AC bill' },
  { id: 'food', label: 'Food / tiffin extra' },
  { id: 'maintenance', label: 'Maintenance / water' },
  { id: 'laundry', label: 'Laundry / Wi-Fi / misc' },
];

// Chapter 6: Emotion Rollercoaster
export const ROLLERCOASTER_STAGES = [
  { id: 'need', label: 'Deciding to look' },
  { id: 'discover', label: 'Searching & calling' },
  { id: 'visit', label: 'Visiting places' },
  { id: 'verify', label: 'Checking trust & costs' },
  { id: 'decide', label: 'Paying & signing' },
  { id: 'movein', label: 'First week living there' },
];

export const MOOD_LEVELS = [
  { value: 5, emoji: '😍', label: 'Excited' },
  { value: 4, emoji: '🙂', label: 'Good' },
  { value: 3, emoji: '😐', label: 'Meh' },
  { value: 2, emoji: '😕', label: 'Stressed' },
  { value: 1, emoji: '😫', label: 'Awful' },
];

// Chapter 7: Trade-off Scales
export const SCALE_FACTORS = [
  { id: 'price', icon: '💰', label: 'Rent & deposit' },
  { id: 'distance', icon: '📍', label: 'Distance' },
  { id: 'safety', icon: '🛡️', label: 'Safety' },
  { id: 'vibe', icon: '✨', label: 'Room & vibe' },
  { id: 'food', icon: '🍛', label: 'Food' },
  { id: 'roommates', icon: '👥', label: 'Roommates' },
  { id: 'rules', icon: '🌙', label: 'Freedom / rules' },
  { id: 'cleanliness', icon: '🧹', label: 'Cleanliness' },
];

// Chapter 8: Magic Wand
export const WISH_STARTERS = [
  'Verified real photos',
  'Zero brokerage',
  'Transparent total monthly cost',
  'Honest reviews from past students',
  'Live vacancy status',
  'Standardised deposit refund rules',
];

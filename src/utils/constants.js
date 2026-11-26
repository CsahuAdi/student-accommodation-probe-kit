// Central content model for every activity. Keeping copy + option lists here
// (rather than scattered through page components) makes the probe's content
// easy to tweak without touching interaction logic.

export const PALETTE = ['blue', 'green', 'yellow', 'pink', 'purple', 'orange'];
export const colorFor = (i) => PALETTE[i % PALETTE.length];

export const STEPS = [
  { key: 'welcome', path: '/', label: 'Welcome' },
  { key: 'journey', path: '/journey', label: 'Journey' },
  { key: 'detective', path: '/detective', label: 'Detective' },
  { key: 'priorities', path: '/priorities', label: 'Priorities' },
  { key: 'reality', path: '/reality', label: 'Reality' },
  { key: 'day', path: '/day', label: '24 Hours' },
  { key: 'wand', path: '/wand', label: 'Magic Wand' },
  { key: 'complete', path: '/complete', label: 'Complete' },
];

export const JOURNEY_CARDS = [
  { id: 'friends', icon: '👥', label: 'Asked Friends' },
  { id: 'seniors', icon: '🎓', label: 'Asked Seniors' },
  { id: 'whatsapp', icon: '💬', label: 'WhatsApp Group' },
  { id: 'social', icon: '📱', label: 'Instagram / Social Media' },
  { id: 'googleSearch', icon: '🔎', label: 'Google Search' },
  { id: 'googleMaps', icon: '📍', label: 'Google Maps' },
  { id: 'propertyWebsite', icon: '🏢', label: 'Property Website' },
  { id: 'broker', icon: '🧑‍💼', label: 'Broker' },
  { id: 'walkedAround', icon: '🚶', label: 'Searched Physically' },
  { id: 'calledOwner', icon: '📞', label: 'Called Owner' },
  { id: 'visitedProperty', icon: '🏠', label: 'Visited Property' },
  { id: 'askedResidents', icon: '👀', label: 'Asked Current Residents' },
  { id: 'negotiated', icon: '💰', label: 'Negotiated' },
  { id: 'signedAgreement', icon: '📝', label: 'Signed Agreement' },
  { id: 'movedIn', icon: '🔑', label: 'Moved In' },
];

export const JOURNEY_MARKERS = [
  { id: 'helpful', icon: '❤️', label: 'Most helpful moment', color: 'green' },
  { id: 'frustrating', icon: '⚠️', label: 'Most frustrating moment', color: 'orange' },
  { id: 'uncertain', icon: '❓', label: 'Most uncertain moment', color: 'purple' },
];

export const LISTING = {
  title: 'SUNRISE STUDENT PG',
  claims: [
    { id: 'location', icon: '📍', label: '"5 minutes from college"' },
    { id: 'rent', icon: '💰', label: '₹12,000/month' },
    { id: 'deposit', icon: '🔐', label: 'Deposit: ₹20,000' },
    { id: 'wifi', icon: '📶', label: 'Free Wi-Fi' },
    { id: 'food', icon: '🍛', label: 'Food included' },
    { id: 'furnished', icon: '🛏', label: 'Fully furnished' },
    { id: 'safe', icon: '🛡', label: '"Safe locality"' },
    { id: 'premium', icon: '✨', label: '"Premium rooms"' },
  ],
};

export const TRUST_OPTIONS = [
  { id: 'trust', icon: '✓', label: 'I trust this', color: 'green' },
  { id: 'verify', icon: '?', label: 'I would verify this', color: 'yellow' },
  { id: 'distrust', icon: '✕', label: "I don't trust this", color: 'pink' },
];

export const MISSING_INFO_OPTIONS = [
  'Actual recent photos',
  'Current vacancy',
  'Number of roommates',
  'Electricity charges',
  'Maintenance',
  'Brokerage',
  'Food quality',
  'Curfew',
  'Exact walking distance',
  'Safety at night',
  'Washroom details',
  'Laundry',
  'AC',
  'Rules',
  'Current resident reviews',
  'Deposit refund rules',
];

export const VISIT_OPTIONS = [
  { id: 'yes', icon: '✅', label: 'Yes' },
  { id: 'maybe', icon: '🤔', label: 'Maybe' },
  { id: 'no', icon: '🙅', label: 'No' },
];

export const PRIORITY_CARDS = [
  { id: 'rent', icon: '💰', label: 'Affordable Rent' },
  { id: 'proximity', icon: '📍', label: 'Close to College' },
  { id: 'safety', icon: '🛡', label: 'Safety' },
  { id: 'food', icon: '🍛', label: 'Good Food' },
  { id: 'wifi', icon: '📶', label: 'Wi-Fi' },
  { id: 'room', icon: '🛏', label: 'Good Room' },
  { id: 'cleanliness', icon: '🧹', label: 'Cleanliness' },
  { id: 'privacy', icon: '🚪', label: 'Privacy' },
  { id: 'roommates', icon: '👥', label: 'Good Roommates' },
  { id: 'noCurfew', icon: '🌙', label: 'No Curfew' },
];

export const PRIORITY_BUDGET = 20000;
export const PRIORITY_COST = 4000;
export const PRIORITY_MAX_PICKS = 5;

export const REALITY_CATEGORIES = [
  'Room', 'Bathroom', 'Food', 'Roommates', 'Locality',
  'Commute', 'Cleanliness', 'Wi-Fi', 'Cost', 'Rules',
];

export const REALITY_OPTIONS = [
  { id: 'better', icon: '😍', label: 'Better than expected', color: 'green' },
  { id: 'same', icon: '🙂', label: 'About what I expected', color: 'blue' },
  { id: 'worse', icon: '😕', label: 'Worse than expected', color: 'orange' },
  { id: 'na', icon: '➖', label: 'Not relevant', color: 'purple' },
];

export const DAY_SECTIONS = [
  { id: 'morning', icon: '☀️', label: 'Morning', color: 'yellow' },
  { id: 'college', icon: '🎓', label: 'College / Commute', color: 'blue' },
  { id: 'evening', icon: '🌆', label: 'Evening', color: 'orange' },
  { id: 'night', icon: '🌙', label: 'Night', color: 'purple' },
];

export const EMOTION_OPTIONS = [
  { id: 'great', icon: '😍', label: 'Great', color: 'green' },
  { id: 'good', icon: '🙂', label: 'Good', color: 'blue' },
  { id: 'neutral', icon: '😐', label: 'Neutral', color: 'yellow' },
  { id: 'annoying', icon: '😤', label: 'Annoying', color: 'orange' },
  { id: 'terrible', icon: '😫', label: 'Terrible', color: 'pink' },
];

export const NEGATIVE_EMOTIONS = ['annoying', 'terrible'];

export const DAY_TAGS = [
  'Roommates', 'Bathroom', 'Food', 'Commute', 'Safety', 'Noise',
  'Cleaning', 'Wi-Fi', 'Laundry', 'Owner', 'Rules', 'Privacy', 'Other',
];

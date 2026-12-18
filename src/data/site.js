export const business = {
  name: 'PICSTORY', tagline: 'Freeze your memories.', taglineTa: 'உங்கள் நினைவுகளை உறைய வையுங்கள்.', phone: '+91 9952327218', whatsapp: '9952327218', alternate: '+91 9363424312',
  email: 'picstory.pv@gmail.com', address: 'MLR Tower, Pongupalayam Road, Kanakkampalayam Pirivu, Tiruppur – 641 666',
  hours: 'Every day · 10:00 AM – 8:00 PM', map: 'https://www.google.com/maps/search/?api=1&query=11.1842463,77.3514479', reviews: 'https://maps.google.com/?cid=5140365351973304786', rating: null, ratingCount: null, instagram: 'https://www.instagram.com/thisispicstory/', youtube: 'https://www.youtube.com/@thisispicstory'
};
// Replace these sample image URLs with the client's approved photographs before launch.
export const services = [
  { title: 'Wedding Photography', ta: 'திருமண புகைப்படம்', desc: 'Honest, heartfelt frames from every part of your celebration.', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Wedding Films', ta: 'திருமண வீடியோ', desc: 'Your day, told through a beautifully crafted film.', image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Pre-wedding', ta: 'திருமணத்திற்கு முந்தைய படப்பிடிப்பு', desc: 'A relaxed session that tells your story together.', image: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Maternity & Baby', ta: 'மகப்பேறு மற்றும் குழந்தைகள்', desc: 'The little details and big feelings worth keeping.', image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Events & Celebrations', ta: 'நிகழ்வுகள்', desc: 'People, energy and moments as they naturally unfold.', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Portraits & Lifestyle', ta: 'போர்ட்ரெய்ட் புகைப்படம்', desc: 'Thoughtful portraits with personality and feeling.', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85' }
];
// Videos from the PICSTORY YouTube channel (youtube.com/@thisispicstory). Add a new one: { id: 'YOUTUBE_VIDEO_ID', title, category }.
const yt = [
  { id: 'ImYfYpm6ejA', title: 'Vignesh & Poovitha · Wedding reception', category: 'Weddings' },
  { id: '-eaX7xlHhv4', title: 'Jawahar & Monisha · Wedding promo', category: 'Weddings' },
  { id: 'L0aDCIsUikc', title: 'Gunasekaran & Prithvi · Wedding promo', category: 'Weddings' },
  { id: 'KK37M2wEvpQ', title: 'Gnanaguru & Praveena · Tamil wedding promo', category: 'Weddings' },
  { id: 'bhVwD3zYnhs', title: 'Temple annual festival & villupattu', category: 'Events' },
  { id: 'VLW5T-GLByI', title: 'House warming ceremony · Teaser', category: 'Events' },
  { id: 'tZKRCrlMBqs', title: 'Ridhumika · Puberty function promo', category: 'Events' },
  { id: 'Dz-BXSZj_rg', title: 'Ridhumika · Puberty story', category: 'Events' },
  { id: 'P_zQkiK498g', title: 'Puberty ceremony · Album preview', category: 'Events' },
  { id: 'Uc5nS8fM7Jc', title: 'Baby shower · Photo slideshow', category: 'Baby & Maternity' },
  { id: '4VQergQbsU4', title: 'The boss baby', category: 'Baby & Maternity' },
  { id: 'plMunTkMsbI', title: 'Outdoor photoshoot · Slideshow', category: 'Outdoor' },
  { id: 'nq_9WnHYt_0', title: 'Mandapam overview · 360° view', category: '360° Views' },
  { id: 'mP9uncgWw0o', title: 'Wedding vibes · 360° view', category: '360° Views' },
  { id: 'PuwCuCv4-xo', title: 'Wedding · Tiny planet 360° view', category: '360° Views' },
  { id: 'LbPJIL_5rOo', title: 'House warming · 360° view', category: '360° Views' },
  { id: '7mgxYgz4zFQ', title: 'Tiny planet · 360° view', category: '360° Views' }
];
export const portfolio = yt.map((v) => ({ ...v, type: 'video', video: v.id, image: `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`, fallback: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` }));
export const packages = [
  { name: 'Classic', note: 'Coverage of your celebration', items: ['Traditional photography', 'Traditional videography', 'Edited digital videography', 'Classic album'], price: 'Request a quote' },
  { name: 'Premium', note: 'Photography and film, beautifully balanced', items: ['Candid & traditional photography', 'Traditional video + cinematic film', 'Social media reels', 'Premium album'], price: 'Request a quote', featured: true },
  { name: 'Signature', note: 'A fuller team for a fuller story', items: ['Expanded candid & traditional crew', 'Cinematic film & reels', 'Complimentary outdoor couple shoot', 'Signature album'], price: 'Request a quote' },
  { name: 'Luxury', note: 'The most complete PICSTORY experience', items: ['Our largest crew & creative lead', 'Cinematic film, reels & highlights', 'Drone aerial coverage', 'Magazine album & full-day outdoor shoot'], price: 'Request a quote' }
];
export const priceGuide = [
  ['Traditional photography', '₹6,000 – ₹17,000'],
  ['Traditional videography', '₹8,000 – ₹25,000'],
  ['Candid photography', '₹12,000 – ₹27,000'],
  ['Cinematic film & reels', '₹15,000 – ₹35,000'],
  ['Drone aerial coverage', '₹8,000 – ₹20,000'],
  ['Album (per sheet)', '₹400 – ₹1,000']
];
export const addons = ['Drone aerial coverage', 'Pre-wedding / outdoor shoot', 'Additional photographer or videographer', 'Same-day teaser reel', 'Extra albums & prints', 'Private online gallery', 'Digital invitations', 'Travel outside Tiruppur'];
export const process = [
  ['Enquire', 'Call, WhatsApp or send the form with your date and plans.'],
  ['Consult', 'We talk through your people, venue and what matters most.'],
  ['Plan & book', 'You receive a tailored quote. An advance confirms your date.'],
  ['Create & deliver', 'We shoot, edit with care and deliver your memories.']
];

// Real Google reviews only, copied as written. Optional fields: rating (1-5), date. Stars show only when rating is set.
// The Testimonials section on the home page stays hidden until this list has entries.
export const testimonials = [
  { name: 'rajalakshmi kumar', text: 'We had our baby shoot here and it was excellent work by the photographer and people around him. Editing work goes really well. Everyone can come and give a try' },
  { name: 'Aathimoorthy M.D.M', text: "Excellent work & all pic's very nice and album with affordable price" },
  { name: 'vignesh karthi', text: 'Nice work, marriage album super ❤️' },
  { name: 'Mathiazhagan Mathiazhagan', text: 'Photo frame and gift items available good quality and best price' },
  { name: 'Prabha Khan', text: 'Digital oil paint photo frame quality packaging ellamey super ra irunthuchu' },
  { name: 'Ussimbeevisa Ussimbeevisa', text: 'Nice photo editing' }
];

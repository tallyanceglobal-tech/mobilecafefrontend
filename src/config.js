// Backend base URL. Set VITE_API_BASE in .env (see .env.example).
export const API_BASE = (import.meta.env.VITE_API_BASE || 'http://localhost:2585').replace(/\/$/, '');
export const ISSUES_API = `${API_BASE}/api/issues`;

export const BRAND = {
  name: "AZ's Mobile Nation",
  short: "AZ's",
  tagline: 'All Brands. One Destination.',
  phones: ['9966599969', '8688349726', '8885078632'],
  primaryPhone: '9966599969',
  whatsapp: '919966599969',
  email: 'support@azharsmobilecafe.com',
  instagram: 'https://www.instagram.com/azharmobilecafe',
  address: {
    line1: 'Shop No. 55, Chandralok Complex',
    line2: 'Near Paradise Circle, Secunderabad',
    line3: 'Telangana – 500003',
  },
  mapEmbed:
    'https://www.google.com/maps?q=Chandralok+Complex,+Paradise+Circle,+Secunderabad,+Telangana+500003&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Chandralok+Complex+Paradise+Circle+Secunderabad',
  hours: [
    { day: 'Monday – Friday', time: '9:00 AM – 8:00 PM' },
    { day: 'Saturday', time: '10:00 AM – 6:00 PM' },
    { day: 'Sunday', time: '10:00 AM – 4:00 PM' },
  ],
};

export const formatPhone = (p) => `+91 ${p.slice(0, 5)} ${p.slice(5)}`;
export const telLink = (p = BRAND.primaryPhone) => `tel:+91${p}`;
export const waLink = (text = 'Hi AZ\'s Mobile Nation, I need help with my device.') =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`;

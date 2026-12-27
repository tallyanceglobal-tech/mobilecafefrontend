// SEO settings for azmobilecafe.com: one place for page titles, descriptions and
// the business details Google reads. Used by vite.config.js at build time (one HTML
// file per page, sitemap.xml, robots.txt) and by App.jsx when the page changes.

export const SITE_URL = 'https://azmobilecafe.com';
export const SITE_NAME = "AZ's Mobile Cafe";

// Other ways people search for the shop. Used in structured data only, not in visible text.
export const ALTERNATE_NAMES = [
  'AZ Mobile Cafe',
  'AZs Mobile Cafe',
  'AZmobilecafe',
  'Mobile Cafe AZ',
  "Azhar's Mobile Cafe",
  'Azhar Mobile Cafe',
];

export const OG_IMAGE = { url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: "AZ's Mobile Cafe – Every brand. Every fix. One destination." };
export const LOGO = { url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 };

export const BUSINESS = {
  phone: '+91-9966599968',
  email: 'support@azharsmobilecafe.com',
  instagram: 'https://www.instagram.com/azharmobilecafe',
  street: 'Shop No. 55, Chandralok Complex, Near Paradise Circle',
  locality: 'Secunderabad',
  region: 'Telangana',
  postalCode: '500003',
  country: 'IN',
  map: 'https://www.google.com/maps/search/?api=1&query=Chandralok+Complex+Paradise+Circle+Secunderabad',
  // Matches the hours shown in the website footer.
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '20:00' },
    { days: ['Saturday'], opens: '10:00', closes: '18:00' },
    { days: ['Sunday'], opens: '10:00', closes: '16:00' },
  ],
};

export const KEYWORDS = [
  "AZ's Mobile Cafe", 'AZ Mobile Cafe', 'azmobilecafe', 'Mobile Cafe', "Azhar's Mobile Cafe",
  'mobile repair', 'phone repair', 'iPhone repair', 'Samsung repair', 'screen replacement',
  'battery replacement', 'iPad repair', 'MacBook repair', 'smartwatch repair',
  'mobile accessories', 'Paradise Circle', 'Secunderabad', 'Hyderabad',
];

// Every page of the site. `crumb` adds a breadcrumb; `noindex` keeps a page out of Google.
export const ROUTES = [
  {
    path: '/',
    title: "AZ's Mobile Cafe – Mobile Repair, New Phones & Accessories",
    description:
      "AZ's Mobile Cafe near Paradise Circle: expert repairs for phones, iPads, MacBooks and smartwatches of every brand, new smartphones and original accessories.",
    priority: 1.0,
    changefreq: 'weekly',
  },
  {
    path: '/services',
    title: "Phone, iPad, MacBook & Watch Repair – AZ's Mobile Cafe",
    description:
      'Screen, battery, water damage, camera, speaker and motherboard repairs for iPhone, Samsung, OnePlus and every brand, plus iPad, MacBook and smartwatch repairs.',
    crumb: 'Services',
    priority: 0.9,
    changefreq: 'monthly',
  },
  {
    path: '/createrequest',
    title: "Book or Track a Repair – AZ's Mobile Cafe",
    description:
      "Book a phone, tablet, MacBook or smartwatch repair at AZ's Mobile Cafe in a minute and get a tracking ID, or track your repair status live.",
    crumb: 'Book or Track a Repair',
    priority: 0.9,
    changefreq: 'monthly',
  },
  {
    path: '/about',
    title: "About Us – AZ's Mobile Cafe",
    description:
      "The story of AZ's Mobile Cafe: a neighbourhood mobile store at Chandralok Complex, near Paradise Circle, for honest repairs, new devices and accessories.",
    crumb: 'About Us',
    priority: 0.8,
    changefreq: 'monthly',
  },
  {
    path: '/contact',
    title: "Contact & Directions – AZ's Mobile Cafe",
    description:
      "Call, WhatsApp or visit AZ's Mobile Cafe at Shop No. 55, Chandralok Complex, near Paradise Circle. Open 7 days. Send us a message for a quick quote.",
    crumb: 'Contact',
    priority: 0.8,
    changefreq: 'yearly',
  },
  {
    path: '/privacypolicy',
    title: "Privacy Policy – AZ's Mobile Cafe",
    description: "How AZ's Mobile Cafe collects, uses and protects your personal information.",
    crumb: 'Privacy Policy',
    priority: 0.3,
    changefreq: 'yearly',
  },
  {
    path: '/termsconditions',
    title: "Terms & Conditions – AZ's Mobile Cafe",
    description: "The terms for repairs and services at AZ's Mobile Cafe.",
    crumb: 'Terms & Conditions',
    priority: 0.3,
    changefreq: 'yearly',
  },
  {
    path: '/portalmanagement',
    title: "Staff Portal – AZ's Mobile Cafe",
    description: "Staff portal for AZ's Mobile Cafe.",
    noindex: true,
  },
];

export const routeFor = (path) => ROUTES.find((r) => r.path === path);
export const canonicalUrl = (path) => (path === '/' ? SITE_URL + '/' : SITE_URL + path);

const BUSINESS_ID = `${SITE_URL}/#business`;

/** Business + website details for Google, the same on every page. */
export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MobilePhoneStore',
        '@id': BUSINESS_ID,
        name: SITE_NAME,
        alternateName: ALTERNATE_NAMES,
        url: SITE_URL + '/',
        logo: { '@type': 'ImageObject', url: LOGO.url, width: LOGO.width, height: LOGO.height },
        image: [OG_IMAGE.url, LOGO.url],
        description: ROUTES[0].description,
        telephone: BUSINESS.phone,
        email: BUSINESS.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS.street,
          addressLocality: BUSINESS.locality,
          addressRegion: BUSINESS.region,
          postalCode: BUSINESS.postalCode,
          addressCountry: BUSINESS.country,
        },
        hasMap: BUSINESS.map,
        openingHoursSpecification: BUSINESS.hours.map((h) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: h.days,
          opens: h.opens,
          closes: h.closes,
        })),
        areaServed: [
          { '@type': 'City', name: 'Secunderabad' },
          { '@type': 'City', name: 'Hyderabad' },
        ],
        knowsAbout: [
          'Mobile phone repair', 'Screen replacement', 'Battery replacement', 'Water damage repair',
          'iPhone repair', 'Samsung repair', 'iPad repair', 'MacBook repair', 'Smartwatch repair',
          'Smartphones', 'Mobile accessories',
        ],
        sameAs: [BUSINESS.instagram],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL + '/',
        name: SITE_NAME,
        alternateName: ALTERNATE_NAMES,
        inLanguage: 'en-IN',
        publisher: { '@id': BUSINESS_ID },
      },
    ],
  };
}

export function breadcrumbJsonLd(route) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: route.crumb, item: canonicalUrl(route.path) },
    ],
  };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const json = (d) => JSON.stringify(d).replace(/</g, '\\u003c');

/** The <head> tags for one page. */
export function headTags(route) {
  const url = canonicalUrl(route.path);
  const robots = route.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const tags = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${url}" />`,
  ];
  if (!route.noindex) {
    tags.push(
      `<meta name="keywords" content="${esc(KEYWORDS.join(', '))}" />`,
      `<meta name="author" content="${esc(SITE_NAME)}" />`,
      `<meta name="geo.region" content="IN-TG" />`,
      `<meta name="geo.placename" content="Secunderabad, Hyderabad" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
      `<meta property="og:locale" content="en_IN" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:title" content="${esc(route.title)}" />`,
      `<meta property="og:description" content="${esc(route.description)}" />`,
      `<meta property="og:image" content="${OG_IMAGE.url}" />`,
      `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
      `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
      `<meta property="og:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${esc(route.title)}" />`,
      `<meta name="twitter:description" content="${esc(route.description)}" />`,
      `<meta name="twitter:image" content="${OG_IMAGE.url}" />`,
      `<script type="application/ld+json">${json(siteJsonLd())}</script>`,
    );
    if (route.crumb) tags.push(`<script type="application/ld+json">${json(breadcrumbJsonLd(route))}</script>`);
  }
  return tags.join('\n    ');
}

export function sitemapXml(lastmod) {
  const urls = ROUTES.filter((r) => !r.noindex).map((r) => [
    '  <url>',
    `    <loc>${canonicalUrl(r.path)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${r.changefreq}</changefreq>`,
    `    <priority>${r.priority.toFixed(1)}</priority>`,
    ...(r.path === '/' ? ['    <image:image>', `      <image:loc>${OG_IMAGE.url}</image:loc>`, '    </image:image>'] : []),
    '  </url>',
  ].join('\n'));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`;
}

export function robotsTxt() {
  return `User-agent: *\nAllow: /\nDisallow: /portalmanagement\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}

export function webManifest() {
  return JSON.stringify({
    name: SITE_NAME,
    short_name: 'AZ Mobile Cafe',
    description: ROUTES[0].description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0B0B0D',
    theme_color: '#0B0B0D',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }, null, 2);
}

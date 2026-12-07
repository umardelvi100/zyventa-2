import contentData from '@/data/zyventaContent.json';

// Where to buy Zyventa products online. Each marketplace link opens the
// ZYVENTA seller store, which lists all our products there; individual product links
// come from the product data.
export const SHOP_CHANNELS = [
  {
    key: 'own',
    name: 'Zyventa online store',
    short: 'Our online store',
    href: contentData.site.ecommerceUrl,
    note: 'Coming soon',
    blurb: 'Our own online store, launching first across the GCC, with more markets to follow.',
  },
  {
    key: 'amazon',
    name: 'Amazon.ae',
    short: 'Amazon',
    href: 'https://www.amazon.ae/s?me=A29Q2ZYXVHDXCM',
    logo: '/assets/logos/marketplaces/amazon.svg',
    blurb: 'Our Zyventa store on Amazon, with fast delivery across the UAE.',
  },
  {
    key: 'noon',
    name: 'Noon',
    short: 'Noon',
    href: 'https://www.noon.com/uae-en/p-57261/',
    logo: '/assets/logos/marketplaces/noon.png',
    blurb: 'Our Zyventa store on Noon, delivered to your door.',
  },
  {
    key: 'trendyol',
    name: 'Trendyol',
    short: 'Trendyol',
    href: 'https://www.trendyol.ae/sr?mid=1130954',
    blurb: 'Our Zyventa store on Trendyol.',
  },
];

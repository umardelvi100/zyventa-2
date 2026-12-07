// Samcomed Trading LLC: medical consumables range (from product packaging and the ZYVENTA Amazon store).
const IMG = '/assets/images/samcomed';
const AMZ = (asin) => `https://www.amazon.ae/dp/${asin}`;
const NOON = {
  gloves: 'https://www.noon.com/uae-en/samcomed-disposable-gloves-sterile-latex-surgical-gloves-different-sizes-powder-free-polymer-coated-chemical-resistance-gloves-for-medical-exam-home-cleaning-food-prep-50-pack/Z440C625F1D75E2A0FF64Z/p/?o=a683fb2310d301bf',
  oxygen: 'https://www.noon.com/uae-en/samcomed-oxygen-mask-hygienic-oxygen-mask-soft-skin-friendly-standard-size-3-pack/ZCFE56A0D0AB9A02600F2Z/p/?o=cdd4db26d299a24b',
  // One noon listing for both sponge sizes (the size is chosen on noon)
  gauze10: 'https://www.noon.com/uae-en/gauze-sponges-12-ply-cotton-highly-absorbent-wound-care-sponge-and-first-aid-kit-20-packs-10cm-x-10cm/Z4A9175F3C13F4FB31FDEZ/p/?o=ea48e6f50a92fd9d',
};

export const SAMCOMED_CATEGORIES = [
  { id: 'wound-care', name: 'Wound care', icon: 'Layers', blurb: 'Sterile cotton surgical sponges for dressing and wound care.' },
  { id: 'gloves', name: 'Gloves', icon: 'Hand', blurb: 'Sterile latex surgical gloves in a full range of sizes.' },
  { id: 'respiratory', name: 'Respiratory care', icon: 'Wind', blurb: 'Oxygen and nebulizer masks with tubing.' },
];

export const SAMCOMED_PRODUCTS = [
  {
    id: 'surgical-sponges',
    category: 'wound-care',
    name: 'Sterile Surgical Sponges',
    tagline: 'Safe · Absorbent · Reliable',
    details: '100% pure cotton, 12-ply, bleached and purified. 5 pieces per pouch, 20 packs per box. Sterile (EO).',
    sizeLabel: 'Size',
    variants: [
      { label: '5 × 5 cm', image: `${IMG}/sponges-5x5.webp`, amazon: AMZ('B0HHZXHPLR'), noon: NOON.gauze10, trendyol: 'https://www.trendyol.ae/samcomed/gauze-sponges-12-ply-cotton-highly-absorbent-wound-care-sponge-and-first-aid-kit-20-packs-5x5-p-1258596522' },
      { label: '10 × 10 cm', image: `${IMG}/sponges-10x10.webp`, amazon: AMZ('B0HJ3HG2KZ'), noon: NOON.gauze10 },
    ],
  },
  {
    id: 'surgical-gloves',
    category: 'gloves',
    name: 'Sterile Latex Surgical Gloves',
    tagline: 'Sterilized by gamma radiation',
    details: 'Powder-free latex surgical gloves, sterile until the package is opened or damaged. 50 pairs per box.',
    sizeLabel: 'Glove size',
    variants: [
      { label: '6.0', image: `${IMG}/gloves-6-0.webp`, amazon: AMZ('B0H8WQG2SL'), noon: NOON.gloves },
      { label: '6.5', image: `${IMG}/gloves-6-5.webp`, amazon: AMZ('B0H8WQG2SL'), noon: NOON.gloves },
      { label: '7.0', image: `${IMG}/gloves-7-0.webp`, amazon: AMZ('B0H8WQG2SL'), noon: NOON.gloves },
      { label: '7.5', image: `${IMG}/gloves-7-5.webp`, amazon: AMZ('B0H8WQG2SL'), noon: NOON.gloves },
    ],
  },
  {
    id: 'oxygen-mask',
    category: 'respiratory',
    name: 'Oxygen Mask',
    tagline: 'With chamber and tubing',
    details: 'Individually packed, single use, sterile (EO). Includes mask and oxygen tubing.',
    sizeLabel: 'Size',
    sizes: ['L · Adult standard'],
    variants: [{ label: 'All sizes', image: `${IMG}/oxygen-mask.webp`, amazon: AMZ('B0HF1RCVWR'), noon: NOON.oxygen }],
  },
  {
    id: 'nebulizer-mask',
    category: 'respiratory',
    name: 'Nebulizer Mask',
    tagline: 'With chamber and tubing',
    details: 'Mask with medication chamber and tubing. Single use, sterile (EO).',
    sizeLabel: 'Size',
    sizes: ['L · Adult standard'],
    variants: [{ label: 'All sizes', image: `${IMG}/nebulizer-mask.webp`, amazon: AMZ('B0H8MCXHTP') }],
  },
];

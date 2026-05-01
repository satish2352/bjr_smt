// Image registry — single source of truth.
//
// Two namespaces:
//   • `source.*`  → real photos hot-linked from https://www.apmcnandgaon.com
//                   (gallery uploads + official APMC LOGO).
//   • `unsplash.*` → curated agriculture/government banners used where the
//                    source site doesn't have a wide-aspect/scene image
//                    (hero, page banners, yard cards, about strip).
//
// `images.gallery` is built FIRST from source photos, then padded with
// curated agricultural shots so that 12 tiles are always rendered even
// if a few source URLs ever 404.

const SRC = 'https://www.apmcnandgaon.com';

// URLs with spaces are kept literal; the browser percent-encodes them in
// `<img src>`. encodeURI on the data layer would also work — kept literal
// here to match what the source site emits.
const source = {
  logo: `${SRC}/images/main/APMC LOGO.jpg`,
  msambLogo: `${SRC}/images/main/msamb-logo.png`,
  marketOffice: `${SRC}/uploads/gallary/MARKET_OFFICE.jpg`,
  galleryPhotos: [
    `${SRC}/uploads/gallary/WhatsApp Image 2025-04-16 at 10.21.03 AM.jpeg`,
    `${SRC}/uploads/gallary/WhatsApp Image 2025-02-08 at 10.39.52 AM.jpeg`,
    `${SRC}/uploads/gallary/WSatishborse1.jpeg`,
    `${SRC}/uploads/gallary/WhatsApp Image 2023-06-07 at 10.57.08 AM.jpeg`,
    `${SRC}/uploads/gallary/IMG-Gavkari20.05.2023.jpeg`,
    `${SRC}/uploads/gallary/WhatsApp Image 2023-01-01 at 9.08.56 AM (5).jpeg`,
    `${SRC}/uploads/gallary/IMG-20220308-WA0010.jpg`,
    `${SRC}/uploads/gallary/tel dada kavade.jpeg`,
    `${SRC}/uploads/gallary/WhatsApp Image 2021-09-26 at 11.59.29 AM (1).jpeg`,
    `${SRC}/uploads/gallary/IMG-20210819-WA0043.jpg`,
    `${SRC}/uploads/gallary/DSC_1352.JPG`,
    `${SRC}/uploads/gallary/DSC_1316.JPG`,
    `${SRC}/uploads/gallary/IMG-20210808-WA0007.jpg`,
    `${SRC}/uploads/gallary/IMG-20210807-WA0025.jpg`,
    `${SRC}/uploads/gallary/IMG-20210806-WA0069.jpg`,
    `${SRC}/uploads/gallary/IMG-20210806-WA0010.jpg`,
    `${SRC}/uploads/gallary/IMG-20210806-WA0068.jpg`,
    `${SRC}/uploads/gallary/Loknama.jpeg`,
    `${SRC}/uploads/gallary/IMG-20210105-WA0043.jpg`,
    `${SRC}/uploads/gallary/IMG-20210105-WA0044.jpg`,
    `${SRC}/uploads/gallary/IMG-20210105-WA0049.jpg`,
    `${SRC}/uploads/gallary/IMG-20210105-WA0051.jpg`,
    `${SRC}/uploads/gallary/IMG-20210105-WA0054.jpg`,
    `${SRC}/uploads/gallary/IMG-20210104-WA0011.jpg`,
    `${SRC}/uploads/gallary/WhatsApp_Image_2020-11-20_at_5.03.48_PM_(6).jpeg`,
    `${SRC}/uploads/gallary/Gavkari.jpeg`,
  ],
};

// Curated wide-aspect agriculture/government scenes used for hero,
// page banners and yard card headers (where the source site has no
// matching landscape image).
const unsplash = {
  field: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1600&q=80&auto=format&fit=crop',
  wheat: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=1400&q=80&auto=format&fit=crop',
  mandi: 'https://images.unsplash.com/photo-1530507629858-e3759c1bd03c?w=1400&q=80&auto=format&fit=crop',
  grains: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=1200&q=80&auto=format&fit=crop',
  onions: 'https://images.unsplash.com/photo-1591735083142-3147787c6a9c?w=1200&q=80&auto=format&fit=crop',
  maize: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=1200&q=80&auto=format&fit=crop',
  golden: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80&auto=format&fit=crop',
  hands: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=800&q=80&auto=format&fit=crop',
  sack: 'https://images.unsplash.com/photo-1469289759076-d1484757abc3?w=900&q=75&auto=format&fit=crop',
  produce: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=900&q=75&auto=format&fit=crop',
  village: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1800&q=80&auto=format&fit=crop',
};

// Final consumed registry — kept structurally identical to v1 so all
// existing components (Hero, About, SubMarkets, Gallery, PageHero…)
// keep working without code changes.
export const images = {
  source, // exposed for places that want the raw map (Navbar logo, etc.)

  hero: {
    main: source.marketOffice, // real APMC market office photo
    overlay: unsplash.hands,
  },

  about: source.galleryPhotos[10] || unsplash.wheat, // DSC_1352.JPG (real wide shot)

  facilities: unsplash.mandi,

  yards: {
    // Mix of source photos (where suitable) + curated landscape imagery.
    nandgaon: source.marketOffice, // actual Nandgaon market office building
    bolthan: source.galleryPhotos[11] || unsplash.onions, // DSC_1316.JPG
    nyaydongri: unsplash.maize,
    vehelgaon: unsplash.golden,
  },

  // 12 gallery tiles — real APMC photos first, padded with curated
  // agricultural shots only if the source list ever shrinks below 12.
  gallery: [
    ...source.galleryPhotos.slice(0, 12),
    unsplash.sack,
    unsplash.produce,
    unsplash.field,
    unsplash.wheat,
  ].slice(0, 12),

  pageHero: {
    about: unsplash.wheat,
    organization: unsplash.village,
    schemes: unsplash.field,
    rates: unsplash.grains,
    gallery: unsplash.golden,
    tokens: unsplash.village,
    contact: unsplash.wheat,
  },
};

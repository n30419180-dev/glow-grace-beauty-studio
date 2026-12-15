export type ServiceCategoryId = "haircare" | "skincare" | "makeup" | "nail-beauty";

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
  summary: string;
}

export interface BeautyService {
  id: string;
  categoryId: ServiceCategoryId;
  name: string;
  samplePrice: string;
  duration: string;
  description: string;
}

export interface FeaturedServiceItem {
  id: string;
  title: string;
  description: string;
  startingPrice: string;
  imageSrc: string;
  imageAlt: string;
  cropLeftPanel?: boolean;
  targetCategoryId: ServiceCategoryId;
  targetServiceId: string;
}

export type GalleryVisualType = "photo" | "colour-plate" | "nail-plate";

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  caption: string;
  visualType: GalleryVisualType;
  imageSrc?: string;
  imageAlt: string;
  cropLeftPanel?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  demoLabel: string;
  specialty: string;
  monogram: string;
  accentBg: string;
  intro: string;
}

export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface StarterLayerTemplate {
  id: string;
  name: string;
  subtitle: string;
  aspectRatio: "4:3" | "1:1" | "3:4";
  svg: string;
}

export const STUDIO_PHOTOS = {
  hero: "/src/assets/images/hero_beauty_editorial_1797063537866.jpg",
  aboutInterior: "/src/assets/images/about_salon_interior_1797063537862.jpg",
  hairWaves: "/src/assets/images/hair_transformation_waves_1797063539013.jpg",
  skinFacial: "/src/assets/images/skin_rejuvenation_facial_1797063539456.jpg",
  partyMakeup: "/src/assets/images/party_makeup_editorial_1797063540542.jpg",
  bridalMakeup: "/src/assets/images/bridal_makeup_editorial_1797063541220.jpg",
} as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "haircare",
    label: "Haircare",
    shortLabel: "Haircare",
    summary: "Tailored cuts, nourishing spa rituals, effortless styling and dimensional colour.",
  },
  {
    id: "skincare",
    label: "Skincare",
    shortLabel: "Skincare",
    summary: "Gentle clean-ups, calming facials and unhurried one-on-one skincare guidance.",
  },
  {
    id: "makeup",
    label: "Makeup",
    shortLabel: "Makeup",
    summary: "Skin-like luminous finishes for family celebrations, engagements and bridal mornings.",
  },
  {
    id: "nail-beauty",
    label: "Nail and Beauty Care",
    shortLabel: "Nails & Care",
    summary: "Polished manicures, soothing pedicures, subtle nail art and neat extensions.",
  },
];

export const SERVICES: BeautyService[] = [
  // HAIRCARE
  {
    id: "haircut",
    categoryId: "haircare",
    name: "Haircut",
    samplePrice: "₹399",
    duration: "45 min",
    description: "Consultation-led trim or layered shape tailored to your natural hair fall and everyday routine.",
  },
  {
    id: "hair-spa",
    categoryId: "haircare",
    name: "Hair Spa",
    samplePrice: "₹799",
    duration: "60 min",
    description: "Deep conditioning mask, gentle scalp massage and warm steam ritual for soft, manageable hair.",
  },
  {
    id: "hair-styling",
    categoryId: "haircare",
    name: "Hair Styling",
    samplePrice: "₹499",
    duration: "45 min",
    description: "Soft blowout waves, sleek finishes or pinned occasion updos shaped to hold comfortably.",
  },
  {
    id: "hair-colour",
    categoryId: "haircare",
    name: "Hair Colour",
    samplePrice: "Starting at ₹1,499",
    duration: "90–120 min",
    description: "Root touch-ups, global shades or subtle dimensional highlights customized to your undertone.",
  },

  // SKINCARE
  {
    id: "clean-up",
    categoryId: "skincare",
    name: "Clean-up",
    samplePrice: "₹499",
    duration: "35 min",
    description: "Refreshing cleanse, gentle exfoliation and calming mask to leave skin feeling clear and rested.",
  },
  {
    id: "classic-facial",
    categoryId: "skincare",
    name: "Classic Facial",
    samplePrice: "₹899",
    duration: "60 min",
    description: "Balanced multi-step facial with soothing massage and nourishing cream mask for everyday glow.",
  },
  {
    id: "hydrating-facial",
    categoryId: "skincare",
    name: "Hydrating Facial",
    samplePrice: "₹1,199",
    duration: "75 min",
    description: "Moisture-focused treatment designed for dull or parched skin seeking a dewy, supple finish.",
  },
  {
    id: "skin-care-consultation",
    categoryId: "skincare",
    name: "Skin Care Consultation",
    samplePrice: "₹299",
    duration: "25 min",
    description: "An unhurried conversation to understand your skin goals and plan comfortable salon sessions.",
  },

  // MAKEUP
  {
    id: "party-makeup",
    categoryId: "makeup",
    name: "Party Makeup",
    samplePrice: "₹1,499",
    duration: "60 min",
    description: "Polished, breathable evening or festive makeup paired with soft eye definition and comfortable wear.",
  },
  {
    id: "engagement-makeup",
    categoryId: "makeup",
    name: "Engagement Makeup",
    samplePrice: "₹3,499",
    duration: "90 min",
    description: "Camera-ready celebration makeup with custom shade matching and thoughtful hair styling coordination.",
  },
  {
    id: "bridal-makeup",
    categoryId: "makeup",
    name: "Bridal Makeup",
    samplePrice: "Starting at ₹7,999",
    duration: "150–180 min",
    description: "Personalised bridal beauty including skin prep, natural-finish makeup, draping support and hair styling.",
  },

  // NAIL AND BEAUTY CARE
  {
    id: "manicure",
    categoryId: "nail-beauty",
    name: "Manicure",
    samplePrice: "₹399",
    duration: "40 min",
    description: "Warm soak, careful cuticle tidy, gentle hand massage and neat polish application.",
  },
  {
    id: "pedicure",
    categoryId: "nail-beauty",
    name: "Pedicure",
    samplePrice: "₹499",
    duration: "50 min",
    description: "Relaxing foot soak, exfoliation, nail shaping, moisturising massage and fresh polish.",
  },
  {
    id: "basic-nail-art",
    categoryId: "nail-beauty",
    name: "Basic Nail Art",
    samplePrice: "₹599",
    duration: "45 min",
    description: "Minimalist French tips, delicate floral accents or soft neutral line designs on natural nails.",
  },
  {
    id: "nail-extensions",
    categoryId: "nail-beauty",
    name: "Nail Extensions",
    samplePrice: "Starting at ₹999",
    duration: "75 min",
    description: "Natural-looking length and clean shaping finished in your choice of everyday blush or festive shades.",
  },
];

export const FEATURED_SERVICES: FeaturedServiceItem[] = [
  {
    id: "featured-hair",
    title: "Hair Transformation",
    description:
      "Tailored cuts, nourishing hair spa rituals and dimensional colour designed for movement and effortless everyday manageability.",
    startingPrice: "Sample from ₹399",
    imageSrc: STUDIO_PHOTOS.hairWaves,
    imageAlt:
      "Illustrative beauty editorial photograph showing soft dark wavy hair styled in a sunlit studio",
    targetCategoryId: "haircare",
    targetServiceId: "hair-colour",
  },
  {
    id: "featured-skin",
    title: "Skin Rejuvenation",
    description:
      "Calm, unhurried clean-ups and hydrating facials focused on comfort, gentle care and a naturally refreshed finish.",
    startingPrice: "Sample from ₹499",
    imageSrc: STUDIO_PHOTOS.skinFacial,
    imageAlt:
      "Illustrative spa photograph of a woman enjoying a calm hydrating facial treatment in warm daylight",
    targetCategoryId: "skincare",
    targetServiceId: "hydrating-facial",
  },
  {
    id: "featured-party",
    title: "Party Makeup",
    description:
      "Soft, luminous evening and festive makeup that keeps your natural skin texture intact while elevating your look.",
    startingPrice: "Sample from ₹1,499",
    imageSrc: STUDIO_PHOTOS.partyMakeup,
    imageAlt:
      "Illustrative beauty portrait of an Indian woman wearing soft mauve-rose party makeup and silk attire",
    cropLeftPanel: true,
    targetCategoryId: "makeup",
    targetServiceId: "party-makeup",
  },
  {
    id: "featured-bridal",
    title: "Bridal Beauty",
    description:
      "Thoughtfully planned bridal makeup and floral hair styling tailored to your wedding attire, lighting and personal comfort.",
    startingPrice: "Sample from ₹7,999",
    imageSrc: STUDIO_PHOTOS.bridalMakeup,
    imageAlt:
      "Illustrative Indian bridal beauty portrait featuring soft kohl eyes, muted rose lips and fresh floral low bun",
    targetCategoryId: "makeup",
    targetServiceId: "bridal-makeup",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-hair-styling",
    category: "Hair Styling",
    title: "Soft Blowout Waves",
    caption: "Illustrative styling study showcasing glossy movement and natural dimension.",
    visualType: "photo",
    imageSrc: STUDIO_PHOTOS.hairWaves,
    imageAlt: "Illustrative hair styling photograph of glossy dark cascading blowout waves",
  },
  {
    id: "gal-bridal-makeup",
    category: "Bridal Makeup",
    title: "Natural-Finish Bridal Look",
    caption: "Illustrative bridal concept with soft kohl definition, warm muted rose lips and floral bun.",
    visualType: "photo",
    imageSrc: STUDIO_PHOTOS.bridalMakeup,
    imageAlt: "Illustrative bridal makeup portrait of an Indian woman in cream and dusty rose silk",
  },
  {
    id: "gal-facial",
    category: "Facial Treatments",
    title: "Calm Hydrating Facial",
    caption: "Illustrative studio skincare atmosphere emphasising quiet care and warm daylight.",
    visualType: "photo",
    imageSrc: STUDIO_PHOTOS.skinFacial,
    imageAlt: "Illustrative hydrating facial treatment session in a serene cream treatment room",
  },
  {
    id: "gal-party-makeup",
    category: "Party Makeup",
    title: "Festive Evening Glow",
    caption: "Illustrative celebration makeup pairing satin skin with dusty rose and mauve accents.",
    visualType: "photo",
    imageSrc: STUDIO_PHOTOS.partyMakeup,
    imageAlt: "Illustrative evening party makeup portrait with dusty rose silk drape",
    cropLeftPanel: true,
  },
  {
    id: "gal-hair-colouring",
    category: "Hair Colouring",
    title: "Warm Dimensional Tone Guide",
    caption: "Illustrative studio colour palette study featuring espresso, chestnut and soft honey tones.",
    visualType: "colour-plate",
    imageAlt: "Illustrative studio hair colouring shade palette from espresso to warm caramel",
  },
  {
    id: "gal-nail-art",
    category: "Manicure & Nail Art",
    title: "Blush & Minimalist Nail Study",
    caption: "Illustrative nail art palette combining sheer cream, pale blush and fine dusty-rose lines.",
    visualType: "nail-plate",
    imageAlt: "Illustrative minimalist manicure and nail art palette in dusty rose and cream tones",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "team-ananya",
    name: "Ananya Deshmukh",
    demoLabel: "Fictional Demonstration Profile",
    specialty: "Hair Styling & Dimensional Colour",
    monogram: "AD",
    accentBg: "#F0DEDE",
    intro:
      "Focuses on easy-to-wear cuts, soft blowout finishes and natural-looking colour placement shaped around each guest's daily routine.",
  },
  {
    id: "team-meera",
    name: "Meera Nair",
    demoLabel: "Fictional Demonstration Profile",
    specialty: "Skincare & Calming Facial Rituals",
    monogram: "MN",
    accentBg: "#EFE6DC",
    intro:
      "Creates unhurried skincare sessions centred on comfort, attentive consultation and gentle hydration rituals for every season.",
  },
  {
    id: "team-kavya",
    name: "Kavya Kulkarni",
    demoLabel: "Fictional Demonstration Profile",
    specialty: "Bridal & Occasion Makeup",
    monogram: "KK",
    accentBg: "#E9DCE0",
    intro:
      "Brings a soft, skin-first approach to festive and bridal looks—balancing colour harmony with breathable finishes that feel like you.",
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: "why-personalised",
    number: "01",
    title: "Personalised Beauty Services",
    description:
      "Every appointment begins with a short conversation so shades, cuts and finishes reflect your comfort and style.",
  },
  {
    id: "why-thoughtful",
    number: "02",
    title: "Thoughtful Care",
    description:
      "Unhurried sessions, attentive details and calm preparation designed around a relaxed pace from start to finish.",
  },
  {
    id: "why-occasions",
    number: "03",
    title: "Services for Every Occasion",
    description:
      "From routine trims, manicures and clean-ups to family celebrations, engagements and bridal mornings.",
  },
  {
    id: "why-welcoming",
    number: "04",
    title: "A Welcoming Experience",
    description:
      "A bright, friendly studio environment where every guest feels comfortable asking questions and taking time for self-care.",
  },
];

export const TIME_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:30 PM",
  "03:00 PM",
  "04:30 PM",
  "06:00 PM",
  "07:00 PM",
] as const;

export const CONTACT_PLACEHOLDERS = {
  phoneDisplay: "+91 00000 00000 (Placeholder)",
  whatsappDisplay: "+91 00000 00000 (Placeholder Business Number)",
  emailDisplay: "hello@glowandgrace-demo.example (Placeholder)",
  addressLine1: "Studio 14, Sample Courtyard Lane",
  addressLine2: "Indiranagar, Bengaluru 560038 (Demo Address)",
  instagramHandle: "@glowandgrace.demo (Placeholder)",
  hours: [
    { days: "Tuesday – Friday", time: "10:00 AM – 8:00 PM" },
    { days: "Saturday – Sunday", time: "9:30 AM – 8:30 PM" },
    { days: "Monday", time: "Closed (Sample Schedule)" },
  ],
} as const;

export const BRAND_SWATCHES = [
  { name: "Dusty Rose", hex: "#C58F91" },
  { name: "Muted Mauve", hex: "#8B626C" },
  { name: "Warm Cream", hex: "#F7F1EA" },
  { name: "Pale Blush", hex: "#F0DEDE" },
  { name: "Deep Charcoal", hex: "#292526" },
  { name: "Soft White", hex: "#FFFFFF" },
] as const;

export const STARTER_LAYER_TEMPLATES: StarterLayerTemplate[] = [
  {
    id: "bridal-invite-card",
    name: "Bridal Preview Card",
    subtitle: "Editable announcement graphic for bridal makeup enquiries",
    aspectRatio: "4:3",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <g id="layer-backdrop" data-layer-name="Cream Backdrop">
    <rect x="0" y="0" width="800" height="600" fill="#F7F1EA" />
    <rect x="28" y="28" width="744" height="544" rx="8" fill="#FFFFFF" stroke="#E6DBD2" stroke-width="1.5" />
  </g>
  <g id="layer-arch" data-layer-name="Blush Studio Arch">
    <path d="M 480 540 L 480 210 A 120 120 0 0 1 720 210 L 720 540 Z" fill="#F0DEDE" />
    <path d="M 505 540 L 505 220 A 95 95 0 0 1 695 220 L 695 540 Z" fill="none" stroke="#C58F91" stroke-width="1.5" />
  </g>
  <g id="layer-botanical" data-layer-name="Botanical Accent">
    <path d="M 600 495 C 598 410, 610 330, 600 245" fill="none" stroke="#8B626C" stroke-width="2" stroke-linecap="round" />
    <path d="M 600 420 C 565 405, 548 380, 558 358 C 580 364, 594 388, 600 420 Z" fill="#C58F91" />
    <path d="M 602 365 C 636 350, 654 324, 642 302 C 620 310, 606 335, 602 365 Z" fill="#C58F91" />
    <path d="M 599 315 C 570 302, 558 278, 568 258 C 586 266, 596 288, 599 315 Z" fill="#8B626C" />
    <circle cx="600" cy="235" r="14" fill="#C58F91" />
    <circle cx="600" cy="235" r="6" fill="#F7F1EA" />
  </g>
  <g id="layer-typography" data-layer-name="Editorial Typography">
    <text x="72" y="128" fill="#8B626C" font-family="DM Sans, sans-serif" font-size="15" letter-spacing="3">GLOW &amp; GRACE BEAUTY STUDIO</text>
    <text x="72" y="218" fill="#292526" font-family="Playfair Display, Georgia, serif" font-size="50" font-weight="600">Bridal Beauty</text>
    <text x="72" y="276" fill="#292526" font-family="Playfair Display, Georgia, serif" font-size="50" font-weight="600">Consultations</text>
    <text x="72" y="338" fill="#5C5456" font-family="DM Sans, sans-serif" font-size="19">Soft, skin-first bridal &amp; engagement looks</text>
    <text x="72" y="368" fill="#5C5456" font-family="DM Sans, sans-serif" font-size="19">crafted for natural comfort all day.</text>
  </g>
  <g id="layer-offer-band" data-layer-name="Sample Rate Callout">
    <rect x="72" y="428" width="330" height="76" rx="6" fill="#8B626C" />
    <text x="100" y="462" fill="#F7F1EA" font-family="DM Sans, sans-serif" font-size="13" letter-spacing="2">SAMPLE PACKAGE RATE</text>
    <text x="100" y="490" fill="#FFFFFF" font-family="Playfair Display, Georgia, serif" font-size="24">Starting at ₹7,999</text>
  </g>
</svg>`,
  },
  {
    id: "rate-menu-poster",
    name: "Studio Rate Menu",
    subtitle: "Layered price card highlighting Hair & Skincare sample rates",
    aspectRatio: "4:3",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <g id="layer-canvas" data-layer-name="Warm Cream Base">
    <rect x="0" y="0" width="800" height="600" fill="#F7F1EA" />
    <rect x="36" y="36" width="728" height="528" fill="#FFFFFF" stroke="#C58F91" stroke-width="1.25" />
  </g>
  <g id="layer-header-band" data-layer-name="Blush Header Panel">
    <rect x="36" y="36" width="728" height="128" fill="#F0DEDE" />
    <text x="400" y="92" text-anchor="middle" fill="#292526" font-family="Playfair Display, Georgia, serif" font-size="36" font-weight="600">Glow &amp; Grace Menu</text>
    <text x="400" y="130" text-anchor="middle" fill="#8B626C" font-family="DM Sans, sans-serif" font-size="14" letter-spacing="2.5">SAMPLE STUDIO PRICE GUIDE</text>
  </g>
  <g id="layer-hair-list" data-layer-name="Haircare Column">
    <text x="86" y="226" fill="#8B626C" font-family="DM Sans, sans-serif" font-size="14" letter-spacing="2">HAIRCARE</text>
    <line x1="86" y1="242" x2="364" y2="242" stroke="#E6DBD2" stroke-width="1.5" />
    <text x="86" y="286" fill="#292526" font-family="DM Sans, sans-serif" font-size="20">Haircut</text>
    <text x="364" y="286" text-anchor="end" fill="#8B626C" font-family="DM Sans, sans-serif" font-size="20">₹399</text>
    <text x="86" y="338" fill="#292526" font-family="DM Sans, sans-serif" font-size="20">Hair Styling</text>
    <text x="364" y="338" text-anchor="end" fill="#8B626C" font-family="DM Sans, sans-serif" font-size="20">₹499</text>
    <text x="86" y="390" fill="#292526" font-family="DM Sans, sans-serif" font-size="20">Hair Spa</text>
    <text x="364" y="390" text-anchor="end" fill="#8B626C" font-family="DM Sans, sans-serif" font-size="20">₹799</text>
    <text x="86" y="442" fill="#292526" font-family="DM Sans, sans-serif" font-size="20">Hair Colour</text>
    <text x="364" y="442" text-anchor="end" fill="#8B626C" font-family="DM Sans, sans-serif" font-size="20">From ₹1,499</text>
  </g>
  <g id="layer-skin-list" data-layer-name="Skincare Column">
    <text x="436" y="226" fill="#8B626C" font-family="DM Sans, sans-serif" font-size="14" letter-spacing="2">SKINCARE</text>
    <line x1="436" y1="242" x2="714" y2="242" stroke="#E6DBD2" stroke-width="1.5" />
    <text x="436" y="286" fill="#292526" font-family="DM Sans, sans-serif" font-size="20">Clean-up</text>
    <text x="714" y="286" text-anchor="end" fill="#8B626C" font-family="DM Sans, sans-serif" font-size="20">₹499</text>
    <text x="436" y="338" fill="#292526" font-family="DM Sans, sans-serif" font-size="20">Classic Facial</text>
    <text x="714" y="338" text-anchor="end" fill="#8B626C" font-family="DM Sans, sans-serif" font-size="20">₹899</text>
    <text x="436" y="390" fill="#292526" font-family="DM Sans, sans-serif" font-size="20">Hydrating Facial</text>
    <text x="714" y="390" text-anchor="end" fill="#8B626C" font-family="DM Sans, sans-serif" font-size="20">₹1,199</text>
    <text x="436" y="442" fill="#292526" font-family="DM Sans, sans-serif" font-size="20">Consultation</text>
    <text x="714" y="442" text-anchor="end" fill="#8B626C" font-family="DM Sans, sans-serif" font-size="20">₹299</text>
  </g>
  <g id="layer-footer-note" data-layer-name="Tagline Strip">
    <line x1="86" y1="496" x2="714" y2="496" stroke="#E6DBD2" stroke-width="1" />
    <text x="400" y="534" text-anchor="middle" fill="#5C5456" font-family="DM Sans, sans-serif" font-size="14">Your Beauty. Your Confidence. Your Moment. — Sample Portfolio Prices</text>
  </g>
</svg>`,
  },
  {
    id: "self-care-voucher",
    name: "Self-Care Studio Pass",
    subtitle: "Minimalist editable gift & invitation graphic for clients",
    aspectRatio: "4:3",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <g id="layer-base" data-layer-name="Mauve Outer Frame">
    <rect x="0" y="0" width="800" height="600" fill="#8B626C" />
    <rect x="44" y="44" width="712" height="512" rx="12" fill="#F7F1EA" />
  </g>
  <g id="layer-ornament" data-layer-name="Rose Geometric Medallion">
    <circle cx="400" cy="148" r="44" fill="#F0DEDE" />
    <circle cx="400" cy="148" r="32" fill="none" stroke="#C58F91" stroke-width="1.5" />
    <text x="400" y="158" text-anchor="middle" fill="#8B626C" font-family="Playfair Display, Georgia, serif" font-size="26" font-weight="600">G&amp;G</text>
  </g>
  <g id="layer-copy" data-layer-name="Invitation Copy">
    <text x="400" y="256" text-anchor="middle" fill="#292526" font-family="Playfair Display, Georgia, serif" font-size="44" font-weight="600">A Moment Just For You</text>
    <text x="400" y="314" text-anchor="middle" fill="#5C5456" font-family="DM Sans, sans-serif" font-size="19">Complimentary Studio Style Consultation</text>
    <text x="400" y="346" text-anchor="middle" fill="#5C5456" font-family="DM Sans, sans-serif" font-size="19">Hair Spa · Hydrating Facial · Nail Care</text>
  </g>
  <g id="layer-cta" data-layer-name="Booking Band">
    <rect x="230" y="408" width="340" height="58" rx="29" fill="#C58F91" />
    <text x="400" y="444" text-anchor="middle" fill="#FFFFFF" font-family="DM Sans, sans-serif" font-size="16" letter-spacing="2">PLAN YOUR APPOINTMENT</text>
    <text x="400" y="510" text-anchor="middle" fill="#8B626C" font-family="DM Sans, sans-serif" font-size="13" letter-spacing="1.5">GLOW &amp; GRACE BEAUTY STUDIO · PORTFOLIO CONCEPT</text>
  </g>
</svg>`,
  },
];

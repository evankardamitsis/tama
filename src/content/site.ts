import { captioned } from "./captions";
import type { DayCard, SiteSettings } from "./types";

const img = (src: string, alt: string, width: number, height: number) => ({ src: `/images/${src}.jpg`, alt, width, height });
const photo = (src: string, alt: string, width: number, height: number) =>
  ({ type: "image" as const, image: img(src, alt, width, height) });
const reel = (src: string, alt: string, caption?: string) => ({
  type: "video" as const,
  video: { src: `/videos/${src}.mp4`, poster: img(`posters/${src}`, alt, 1080, 1920) },
  caption,
});

/** Shared by the homepage section and the strip on each Days at Tama page. */
const dayCards: DayCard[] = [
    {
      key: "pool-beach",
      eyebrow: "POOL & BEACH",
      heading: "From Morning Light to Sunset",
      body: "Two terraces above the Aegean, a heated 7 × 15 m pool, and a garden path down to the sand.",
      href: "/days-at-tama/pool-beach",
      media: reel("reel-8-beach-2", "The sandy beach below the villa, reached by a path through the garden", "Down at the beach"),
    },
    {
      key: "dining",
      eyebrow: "DINING",
      heading: "At the Table",
      body: "Greek and Mediterranean cooking alongside Asian flavours, planned with you before you arrive.",
      href: "/days-at-tama/dining",
      media: reel("dining-table-2026-12", "Dishes and glasses on the dinner table as the light fades", "At the table"),
    },
    {
      key: "wellness",
      eyebrow: "WELLNESS & FITNESS",
      heading: "Strength and Stillness",
      body: "A Technogym-equipped fitness room, hammam and dedicated massage room, steps from the pool.",
      href: "/days-at-tama/wellness",
      media: reel("reel-3-massage", "The massage room — still from the film", "The massage room"),
    },
  ];

const VILLA = [
  { label: "At a Glance", href: "/the-villa/at-a-glance" },
  { label: "Layout & Bedrooms", href: "/the-villa/layout" },
  { label: "Amenities", href: "/the-villa/amenities" },
  { label: "Services", href: "/the-villa/services" },
];
const DAYS = [
  { label: "Pool & Beach", href: "/days-at-tama/pool-beach" },
  { label: "Dining", href: "/days-at-tama/dining" },
  { label: "Wellness & Fitness", href: "/days-at-tama/wellness" },
];
const MEET_THE_TEAM = { label: "Meet the Team", href: "/about#team" };

export const site: SiteSettings = captioned({
  brand: "TAMA",
  nav: {
    left: [
      { label: "ABOUT", href: "/about" },
      { label: "GALLERY", href: "/gallery" },
    ],
    right: [{ label: "ENQUIRE", href: "/#enquiries" }],
  },
  /* Main menu (Chris, Dec 2026): every page reachable from anywhere, with
     the villa and day pages listed directly — on phones the swipeable cards
     alone did not make Amenities or Services easy to find. */
  menu: [
    { label: "THE VILLA", href: "/the-villa/at-a-glance", children: VILLA },
    { label: "DAYS AT TAMA", href: "/days-at-tama/pool-beach", children: DAYS },
    { label: "GALLERY", href: "/gallery" },
    { label: "LOCATION", href: "/#location" },
    { label: "ABOUT TAMA", href: "/about", children: [MEET_THE_TEAM] },
    { label: "PRESS", href: "/press" },
    { label: "ENQUIRE", href: "/#enquiries" },
  ],
  contact: {
    phone: "+306986744889",
    email: "info@tamamykonos.com",
    whatsapp: "https://wa.me/306986744889",
    mapsUrl: "https://maps.app.goo.gl/L58YZvrQrqbMtvp39",
  },
  footer: {
    contactHeading: "CONTACT",
    contactLines: [
      "Call us at +306986744889",
      "or email us at info@tamamykonos.com",
    ],
    whatsappLine: "or contact us on WhatsApp",
    menuHeading: "MENU",
    /* Every public page, in groups (Chris, Dec 2026). Each group is a link:
       its label is the heading, its sub-links are the list. */
    menuLinks: [
      { label: "THE VILLA", href: "/the-villa/at-a-glance", children: VILLA },
      { label: "DAYS AT TAMA", href: "/days-at-tama/pool-beach", children: DAYS },
      {
        label: "EXPLORE",
        href: "/gallery",
        children: [
          { label: "Gallery", href: "/gallery" },
          { label: "Sense of Place", href: "/gallery#sense-of-place" },
          { label: "Location", href: "/#location" },
        ],
      },
      {
        label: "ABOUT TAMA",
        href: "/about",
        children: [{ label: "About Tama", href: "/about" }, MEET_THE_TEAM, { label: "Press", href: "/press" }],
      },
      {
        label: "PLAN YOUR STAY",
        href: "/#enquiries",
        children: [
          { label: "Enquire", href: "/#enquiries" },
          { label: "Email", href: "mailto:info@tamamykonos.com" },
          { label: "WhatsApp", href: "https://wa.me/306986744889", external: true },
          { label: "Phone", href: "tel:+306986744889" },
        ],
      },
    ],
    followHeading: "FOLLOW US",
    /* From the previous tamamykonos.com. No YouTube channel was linked
       there; add one here when there is a Tama channel. */
    socialLinks: [
      { label: "Instagram", href: "https://www.instagram.com/tama_mykonos/", external: true },
      { label: "Facebook", href: "https://www.facebook.com/TamaMykonos", external: true },
    ],
    copyright: "COPYRIGHT © 2026 – VILLA TAMA – ALL RIGHT RESERVED",
    credit: {
      prefix: "Developed by",
      agency: "Below The Fold",
      href: "https://belowthefold.gr",
    },
  },
  /** Sits above every Explore page hero, in place of the old "FACILITIES". */
  sectionLabel: "THE VILLA",
  exploreHeading: "EXPLORE",
  daysHeading: "DAYS AT TAMA",
  dayCards,
  galleryCta: { label: "View the Full Gallery", href: "/gallery" },
  backCta: { label: "Go Back", href: "/" },
  exploreCards: [
    {
      key: "at-a-glance",
      title: "At a Glance",
      href: "/the-villa/at-a-glance",
      image: {
        src: "/images/villa-tama-2.jpg",
        alt: "The living and dining room with woven pendants and doors open to the garden",
        width: 2560,
        height: 3840,
      },
    },
    {
      key: "amenities",
      title: "Amenities",
      href: "/the-villa/amenities",
      image: {
        src: "/images/card-pool.jpg",
        alt: "Guests by the heated pool at sunset",
        width: 1600,
        height: 2400,
      },
    },
    {
      key: "layout",
      title: "The Layout",
      href: "/the-villa/layout",
      image: {
        src: "/images/card-villa.jpg",
        alt: "The villa's white facade among the greenery",
        width: 1600,
        height: 2400,
      },
    },
    {
      key: "services",
      title: "Services",
      href: "/the-villa/services",
      image: {
        src: "/images/card-food.jpg",
        alt: "A plated dish from the in-house chef",
        width: 1600,
        height: 2400,
      },
    },
  ],
});

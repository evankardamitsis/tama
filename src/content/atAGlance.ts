import { captioned } from "./captions";
import type { AtAGlancePage } from "./types";

export const atAGlance: AtAGlancePage = captioned({
  hero: {
    // Framed low and to the right so the pool and the pergola both show.
    image: {
      src: "/images/081-swimmingpool.jpg",
      alt: "The heated 7 × 15 m pool with sunbeds lining the stone terrace",
      width: 2048,
      height: 1365,
      position: "60% 100%",
    },
    mobileImage: {
      src: "/images/081-swimmingpool.jpg",
      alt: "The heated 7 × 15 m pool with sunbeds lining the stone terrace",
      width: 2048,
      height: 1365,
      position: "82% 50%",
    },
  },
  intro: { heading: "At a Glance" },
  columns: [
    {
      heading: "Setting & Accommodation",
      items: [
        "Seven double bedrooms accommodating up to 14 guests",
        "Direct access to a sandy beach",
        "Panoramic sea and sunset views towards Delos and Rhenia",
        "Five bedrooms in the main house and two independent guesthouses",
        "En-suite bathroom in every guest bedroom",
        "650 m² of interior space",
        "4,600 m² of private grounds",
        "Detached staff studio, available upon request",
      ],
    },
    {
      heading: "Wellness, Leisure & Outdoor Living",
      items: [
        "Heated 7 × 15 m swimming pool",
        "Technogym-equipped fitness room",
        "Hammam and dedicated massage room",
        "Private indoor cinema",
        "Poolside dining and lounge areas overlooking the sea",
        "Two fully equipped outdoor kitchens",
        "Private beach terrace",
        "Landscaped gardens overlooking the Aegean",
      ],
    },
  ],
  carousel: [
    { type: "image", image: { src: "/images/001-drone-2.jpg", alt: "The villa and its grounds from the air, the bay opening to the west", width: 1821, height: 1365 } },
    { type: "image", image: { src: "/images/004-drone.jpg", alt: "The property stepping down towards the shoreline, seen from above", width: 1821, height: 1365 } },
    { type: "image", image: { src: "/images/007-uppergate-mainentrance.jpg", alt: "The upper gate at the main entrance, a tall clay urn beside the door and the sea beyond", width: 2048, height: 1365 } },
    { type: "image", image: { src: "/images/009-dsc-0425-pool-view.jpg", alt: "The pool and pool house above the turquoise bay", width: 2048, height: 1366 } },
    { type: "image", image: { src: "/images/026-masterbedroom-upperlevel.jpg", alt: "The master bedroom on the upper level, glazed doors open onto its terrace", width: 2048, height: 1365 } },
    { type: "image", image: { src: "/images/081-swimmingpool.jpg", alt: "The heated 7 × 15 m pool with sunbeds lining the stone terrace", width: 2048, height: 1365 } },
    { type: "image", image: { src: "/images/083-swimmingpool.jpg", alt: "The swimming pool area with the sunset in the backdrop ", width: 2048, height: 1365 } },
    { type: "image", image: { src: "/images/097-terrace-swimmingpool.jpg", alt: "The pergola dining area on the pool terrace, set for sixteen guests", width: 2048, height: 1365 } },
    { type: "image", image: { src: "/images/106-terrace-privatebeachlevel.jpg", alt: "Shaded seating on the beach-level terrace looking towards Delos and Rhenia", width: 2048, height: 1365 } },
    { type: "image", image: { src: "/images/110-privatebeach.jpg", alt: "The sandy beach below the garden, with sunbeds set out at the water's edge", width: 2048, height: 1365 } },
    { type: "image", image: { src: "/images/tama-77.jpg", alt: "The house and gardens in evening light", width: 2048, height: 1364 } },
  ],
  // 16:9, shown whole: the box takes the film's shape (see the page).
  film: {
    type: "video",
    video: {
      src: "/videos/at-a-glance-2026-12.mp4",
      poster: { src: "/images/posters/at-a-glance-2026-12.jpg", alt: "A tree growing through the floor beside the outdoor dining table", width: 1920, height: 1080 },
    },
    caption: "Tama at a glance",
  },
  cta: { label: "View the Full Gallery", href: "/gallery" },
});

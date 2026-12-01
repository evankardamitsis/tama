import { captioned } from "./captions";
import type { HomePage } from "./types";

const img = (src: string, alt: string, width: number, height: number) => ({ src: `/images/${src}.jpg`, alt, width, height });
const photo = (src: string, alt: string, width: number, height: number) =>
  ({ type: "image" as const, image: img(src, alt, width, height) });

export const home: HomePage = captioned({
  hero: {
    image: { src: "/images/home-hero.jpg", alt: "Guests at the edge of the heated pool overlooking the Aegean", width: 2400, height: 1600, position: "27% 76%" },
    mobileImage: { src: "/images/card-pool.jpg", alt: "Guests by the heated pool at sunset", width: 1600, height: 2400, position: "50% 40%" },
    // Phones get a centre crop of the same film, cut to 9:16.
    video: { src: "/videos/hero-2026-12.mp4", mobileSrc: "/videos/hero-2026-12-mobile.mp4" },
    fullVideo: {
      label: "Watch the full film",
      item: { type: "video", video: { src: "/videos/villa-film.mp4", poster: { src: "/images/posters/villa-film.jpg", alt: "Beachfront Villa Mykonos — the film", width: 1920, height: 1080 } }, caption: "Beachfront Villa Mykonos" },
    },
    showLogo: true,
  },

  description: {
    heading: "Private Cycladic\nbeachfront property",
    facts: ["14 guests", "7 bedrooms", "Direct beach access", "Heated pool", "Fully serviced"],
    body: [
      "Set above a secluded sandy beach, the property unfolds across 4,600 m² of private grounds, overlooking the Aegean Sea, the sacred islands of Delos and Rhenia, and the sunset.",
      "Tama offers 650 m² of interior space across seven double bedrooms, accommodating up to fourteen guests. The stay is complemented by an in-house chef, a wellness area with hammam, a fully equipped gym, and a private cinema room.",
      "Multiple outdoor lounge areas, a beach terrace just above the sand for sunset moments, and a large heated pool invite long, unhurried days outdoors.",
    ],
  },

  /* Black logos on transparent PNG, trimmed to the mark. Articles hosted on
     the publisher's site are linked there; the rest are PDFs in /public/press.
     Newest first. The homepage shows the logos; /press shows the cards. */
  press: {
    heading: "As Seen In",
    items: [
      {
        name: "Forbes",
        title: "Step Inside Villa Tama, the Most Lavish Cycladic-Style Estate on Mykonos",
        issue: "April 2023",
        logo: { src: "/images/press/press-forbes.png", alt: "Forbes", width: 959, height: 240 },
        cover: { src: "/images/villa-tama-2.jpg", alt: "The living and dining room with woven pendants and doors open to the garden", width: 2560, height: 3840 },
        href: "https://www.forbes.com/sites/pauljebara/2023/04/28/step-inside-villa-tama-the-most-lavish-cycladic-style-estate-on-mykonos/",
      },
      {
        name: "Curator",
        title: "The Best Villa for a Crew",
        issue: "Travel Issue 06",
        logo: { src: "/images/press/press-curator.png", alt: "Curator", width: 941, height: 240 },
        cover: { src: "/images/press/cover-curator.jpg", alt: "Curator: the article on Villa Tama", width: 1200, height: 1600 },
        href: "/press/curator.pdf",
      },
      {
        name: "Residence",
        title: "A Dream House on Mykonos",
        issue: "Residence Traveller Nr 2 · June 2023",
        logo: { src: "/images/press/press-residence.png", alt: "Residence", width: 1154, height: 240 },
        cover: { src: "/images/press/cover-residence.jpg", alt: "Residence Traveller: the article on Villa Tama", width: 1200, height: 1600 },
        href: "/press/residence-traveller-2023.pdf",
      },
      {
        name: "Elle Decoration",
        title: "Villa Tama, New Jewel of the Cyclades",
        issue: "Hotels & Co Guide 2023",
        logo: { src: "/images/press/press-elle-decoration.png", alt: "Elle Decoration", width: 537, height: 240 },
        cover: { src: "/images/press/cover-elle-decoration.jpg", alt: "Elle Decoration: the article on Villa Tama", width: 1200, height: 1600 },
        href: "/press/elle-decoration.pdf",
      },
      {
        name: "Arquitectura y Diseño",
        title: "Paraíso helénico",
        issue: "July/August 2022 · Cover story",
        logo: { src: "/images/press/press-arquitectura-diseno.png", alt: "Arquitectura y Diseño", width: 814, height: 240 },
        cover: { src: "/images/press/cover-arquitectura-diseno.jpg", alt: "Arquitectura y Diseño: the article on Villa Tama", width: 1200, height: 1600 },
        href: "/press/arquitectura-y-diseno-2022.pdf",
      },
      {
        name: "The Greek Foundation",
        title: "Tama Beachfront Villa in Mykonos, by Quentin Moyse & Orizon Contract",
        issue: "June 2022",
        logo: { src: "/images/press/press-the-greek-foundation.png", alt: "The Greek Foundation", width: 145, height: 240 },
        cover: { src: "/images/001-drone-2.jpg", alt: "The villa and its grounds from the air, the bay opening to the west", width: 1821, height: 1365, position: "45% 30%" },
        href: "https://www.thegreekfoundation.com/architecture/interiors/tama-beachfront-villa-in-mykonos-designed-by-quentin-moyse-orizon-contract",
      },
      {
        name: "Vogue",
        title: "24 Hours in Mykonos",
        issue: "Vogue Türkiye · August 2022",
        logo: { src: "/images/press/press-vogue.png", alt: "Vogue", width: 938, height: 240 },
        cover: { src: "/images/004-drone.jpg", alt: "The property stepping down towards the shoreline, seen from above", width: 1821, height: 1365, position: "30% 50%" },
        href: "https://vogue.com.tr/travel/ilk-defa-gidenler-ya-da-ilk-defaymis-gibi-gormek-isteyenler-icin-mikonosta-24-saat",
      },
    ],
  },

  film: {
    eyebrow: "LIFE AT TAMA",
    heading: "A Rhythm of Its Own",
    paragraphs: [
      "Life at Tama follows the rhythm of the sea. \nMornings begin slowly, days move between the pool, shaded terraces and the beach below, while \nevenings unfold against the sunset over Delos and Rhenia.",
      "This short film offers a glimpse of the house as it is meant to be lived.",
    ],
    cta: "Watch the film",
    item: {
      type: "video",
      video: { src: "/videos/villa-film.mp4", poster: { src: "/images/posters/villa-film.jpg", alt: "Beachfront Villa Mykonos — the film", width: 1920, height: 1080 } },
      caption: "Beachfront Villa Mykonos",
    },
  },

  team: {
    eyebrow: "PEOPLE",
    heading: "THE TEAM",
    paragraphs: [
      "Behind every stay is a dedicated team, quietly present throughout the day to care for the villa and ensure everything flows with ease.",
      "From the kitchen and housekeeping to service, the gardens and daily villa management, the Tama team brings warmth, discretion and a genuine familiarity with the house.",
    ],
    link: { label: "Meet the team", href: "/about#team" },
    image: { src: "/images/team-group.jpg", alt: "The Villa Tama team", width: 2400, height: 1600 },
  },

  property: {
    eyebrow: "THE PROPERTY",
    heading: "A Glimpse of Tama",
    // The client's selection, in their order (Correction III).
    items: [
      photo("glimpse-00", "The villa, pool and grounds from the air, set in the dry hills above the sea", 1821, 1365),
      photo("glimpse-01", "Sunbeds on the white rocks above clear turquoise water", 2048, 1365),
      photo("glimpse-02", "The beach terrace and gardens above the rocky shore, the island beyond", 1821, 1365),
      photo("glimpse-03", "The pool and its loungers beside the pergola, the sea beyond", 2048, 1365),
      photo("glimpse-04", "The long dining table under the timber roof of the outdoor kitchen", 2048, 1365),
      photo("glimpse-05", "The pool above the garden, looking out over the Aegean", 2048, 1365),
      photo("glimpse-06", "Thatched parasols on the beach terrace, seen from above the rocks", 1821, 1365),
      photo("002-drone", "Aerial view straight down over the pool, loungers and pergola", 1821, 1365),
      photo("glimpse-08", "A whitewashed chimney and terrace walls against the sea", 2048, 1365),
      photo("glimpse-09", "The living room, with white sofas and a long timber table", 2048, 1536),
      photo("glimpse-10", "The living and dining room under woven pendants, curtains drawn back", 2048, 1536),
      photo("glimpse-11", "The dining table under two woven pendant lights", 2048, 1536),
      photo("glimpse-12", "Carved timber armchairs and clay pots in a sea-view lounge", 2048, 1536),
      photo("glimpse-13", "The entrance hall with a timber bench and clay amphorae", 2048, 1536),
      photo("glimpse-14", "A kitchen island with timber stools, the hallway beyond", 2048, 1536),
      photo("glimpse-15", "The open-plan living area with armchairs and fresh flowers", 2048, 1536),
      photo("glimpse-16", "The kitchen island with timber stools under three pendant lights", 2048, 1536),
      photo("glimpse-17", "A bedroom with a timber bench at the foot of the bed, doors open to the terrace", 2048, 1365),
      photo("glimpse-18", "A teak armchair on a whitewashed terrace above the sea", 2048, 1365),
      photo("glimpse-19", "A bathroom with a curved basin and round mirrors", 2048, 1365),
      photo("glimpse-20", "A bedroom with a built-in desk, doors open onto the garden", 2047, 1365),
      photo("glimpse-21", "A bedroom with a pendant lamp, its doors open towards the sea", 2048, 1365),
      photo("glimpse-22", "A double bedroom between two pendant lamps, the terrace beyond", 2048, 1365),
      photo("glimpse-23", "A double bedroom with an arched doorway to the dressing area", 2048, 1365),
      photo("glimpse-24", "A bedroom with grey linen and pendant lights over the bedside shelves", 2048, 1365),
      photo("glimpse-25", "An arched opening from a bedroom into its dressing room", 1365, 2048),
      photo("glimpse-26", "Open shelves and a coffee corner in a guesthouse kitchenette", 1365, 2048),
      photo("glimpse-27", "Shrubs framing a view to the pool and the sea", 2048, 1365),
      photo("glimpse-28", "Drystone walls and native planting below the granite boulders", 2048, 1365),
      photo("glimpse-29", "The sun setting into the sea beyond the garden", 2048, 1365),
      photo("glimpse-30", "Thatched parasols on the beach terrace, the sea behind", 1365, 2048),
      photo("glimpse-31", "The pergola dining area at the end of the pool", 2048, 1536),
      photo("glimpse-32", "The outdoor kitchen and dining table under the timber pergola", 2048, 1536),
      photo("glimpse-33", "The pool in front of the pergola and outdoor kitchen", 2048, 1365),
      photo("glimpse-34", "Sunbeds and thatched parasols on the beach terrace above the bay", 2048, 1365),
      photo("glimpse-35", "The outdoor kitchen's bar and stools, a tree growing through the floor", 2047, 1365),
      photo("glimpse-36", "The upper lounge, with built-in sofas against a stone wall", 2047, 1365),
      photo("glimpse-37", "The fitness room with its Technogym equipment", 2048, 1536),
      photo("glimpse-38", "The private cinema with its screen and lounge seating", 2048, 1536),
      photo("glimpse-39", "The softly lit hammam", 2047, 1365),
      photo("glimpse-40", "A plastered niche of shelves with towels, ceramics and toiletries", 1365, 2048),
      photo("glimpse-41", "The massage room seen through its doorway", 1365, 2048),
      photo("glimpse-42", "Sunbeds along a stone wall on a sheltered terrace", 2048, 1365),
      photo("glimpse-43", "A garden path through the shrubs towards the sea", 2047, 1365),
      photo("glimpse-44", "The villa and its grounds on the coast, seen from high above", 2048, 1149),
      photo("glimpse-45", "The garden paths leading down to the beach terrace, from above", 2048, 1149),
      photo("glimpse-46", "The rocky cove and beach terrace below the villa, from above", 2048, 1149),
      photo("glimpse-47", "The professional kitchen's built-in ovens and timber cabinets", 2048, 1536),
      photo("glimpse-48", "The professional kitchen, with timber units and a stainless range", 2048, 1536),
      photo("glimpse-49", "Whitewashed walls and a pergola on the upper terrace above the sea", 2048, 1536),
      photo("glimpse-50", "The pool at dusk, sunbeds and parasols lining the terrace", 2048, 1365),
      photo("glimpse-51", "The living room in the evening, lamps lit", 2048, 1536),
    ],
    cta: { label: "View the Full Gallery", href: "/gallery#property" },
  },


  location: {
    eyebrow: "LOCATION",
    heading: "Aleomandra, Mykonos",
    paragraphs: [
      "Set on the quiet peninsula of Aleomandra, Tama occupies a secluded position on the western edge of Mykonos. A garden path descends from the villa to the sandy beach below, while open views extend across the Aegean towards the sacred island of Delos and neighbouring Rhenia. Facing west, the house holds the sunset in full view.",
      "The setting feels private and removed, yet some of the island's most sought-after destinations remain close at hand. Beefbar Mykonos and Buddha-Bar Beach are nearby, while Ornos Bay is a short drive away and a convenient departure point for private day charters to Delos, Rhenia and the surrounding Cycladic islands.",
    ],
    distancesHeading: "Approximate driving times",
    distances: [
      "Mykonos Town · 8 minutes",
      "Agios Ioannis Beach · 4 minutes",
      "Mykonos Airport · 15 minutes",
      "New Port · 15 minutes",
    ],
    note: "Journey times may vary according to seasonal traffic.",
    mapsLink: { label: "View on Google Maps", href: "https://maps.app.goo.gl/L58YZvrQrqbMtvp39", external: true },
    // Vertical aerial film; the box takes its 9:16 shape and plays on its own.
    video: {
      type: "video",
      video: {
        src: "/videos/location-vertical-2026-12.mp4",
        poster: img("posters/location-vertical-2026-12", "The villa and its grounds on the coast, seen from the air", 1080, 1920),
      },
      caption: "Tama from the air",
    },
    map: { src: "/images/map_image.png", alt: "Map of Mykonos showing the location of Villa Tama in Aleomandra", width: 1162, height: 924, fit: "contain" },
  },

  enquiries: {
    eyebrow: "ENQUIRIES",
    heading: "Plan Your Stay",
    body: [
      "To enquire about availability, rates or planning a stay at Tama, please share your preferred dates and a few details below. Our team will respond personally and assist you throughout the process.",
      "Tama is offered exclusively as a private, full-property rental for up to fourteen guests.",
    ],
    image: { src: "/images/inquiries-rock.jpg", alt: "Rocky coastline below the villa", width: 1600, height: 2400 },
    messagePlaceholder: "Tell us a little about your plans or any questions you have.",
    // Pending: confirm the Privacy Notice requirement and final text with Evangelos.
    privacy: { label: "Privacy Notice", href: "/privacy" },
    submit: "Send Enquiry",
    directContact: {
      prefix: "Prefer to contact us directly?",
      emailLabel: "Email us",
      whatsappLabel: "enquire on WhatsApp",
      join: "or",
    },
  },

  senseOfPlace: {
    eyebrow: "SENSE OF PLACE",
    heading: "The Island, Close By",
    // The client's selection (Correction III). The first seven are ordered
    // to the collage's slot shapes (see Gallery.tsx): landscape, portrait,
    // portrait, portrait, near-square, landscape, landscape. The rest follow
    // in the client's order; phones show twelve, the lightbox shows all.
    items: [
      photo("sense-00", "Looking down over the roof terrace to the pool and the sea", 2048, 1365),
      photo("sense-01", "A woven pendant over the table, the sea through the open doors", 1519, 2048),
      photo("sense-02", "A guest reading on the sofa beside a vase of wild flowers", 1365, 2048),
      photo("sense-03", "Granite boulders and wild shrubs against a clear sky", 1365, 2048),
      photo("sense-10", "A guest on the terrace beside a whitewashed chimney, the bay below", 2048, 1365),
      photo("sense-13", "Lounge chairs on a sunlit terrace, seen from above", 2048, 1365),
      photo("glimpse-50", "The pool at dusk, sunbeds and parasols lining the terrace", 2048, 1365),
      photo("sense-04", "Guests talking around the kitchen island", 1365, 2048),
      photo("sense-05", "A guest walking through the garden in the evening light", 1365, 2048),
      photo("sense-06", "Clay amphorae in a quiet corner, late light on the wall", 1365, 2048),
      photo("sense-07", "The pool terrace below the garden, the sea beyond", 1365, 2048),
      photo("sense-08", "Timber lounge chairs on a terrace, seen from the roof above", 1365, 2048),
      photo("sense-09", "A guest silhouetted against the sea at sunset", 1365, 2048),
      photo("sense-11", "Guests at dinner by candlelight", 1365, 2048),
      photo("sense-12", "A guest resting on the bed, doors open to the sea", 1365, 2048),
      photo("sense-14", "A guest at the terrace edge above the beach", 1365, 2048),
      photo("sense-15", "The pool beneath the white house and its sunbeds", 1365, 2048),
      photo("sense-16", "Dinner under the pergola, glasses of wine on the table", 1365, 2048),
      photo("sense-17", "A guest walking through flowering ice plants down to the beach", 1365, 2048),
      photo("sense-18", "A sailing boat out at sea beyond a sunlit wall", 1536, 2048),
      photo("sense-19", "The dining room with its woven pendant in the evening light", 1365, 2048),
      photo("sense-20", "Guests sitting at the pool's edge above the bay", 1365, 2048),
      photo("sense-21", "A swimmer in clear water over the rocks", 1365, 2048),
      photo("sense-22", "Two guests relaxing on the terrace in the late afternoon", 1365, 2048),
      photo("sense-24", "The living room in soft afternoon light", 1365, 2048),
      photo("sense-25", "A guest silhouetted at a window onto the sea", 1365, 2048),
      photo("sense-26", "A swimmer diving from the rocks into the sea", 1365, 2048),
      photo("sense-27", "A guest at the terrace wall, the sea shining beyond", 2048, 1365),
      photo("sense-28", "A guest in bed watching the sunset through the open doors", 1365, 2048),
    ],
    cta: { label: "View the Full Gallery", href: "/gallery#sense-of-place" },
  },
});

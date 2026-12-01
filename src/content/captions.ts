/**
 * Captions, one per photo or film file, wherever it appears (carousels, the
 * gallery, the lightbox). Written by the team in Contentful and copied here
 * so the import keeps them; keep the two in step.
 *
 * This list is the only place captions are set. A file not listed has no
 * caption, and any caption written inline on a page is replaced by this one.
 * Keys are file names, as in /public/images and /public/videos.
 */
export const CAPTIONS: Record<string, string> = {
  "001-drone-2.jpg": "Tama from above",
  "002-drone.jpg": "The pool terrace seen from above",
  "004-drone.jpg": "The beach terrace, with a small gate to the sandy beach and clear water beyond",
  "007-uppergate-mainentrance.jpg": "The main entrance to Tama",
  "009-dsc-0425-pool-view.jpg": "The pool area overlooking the Aegean",
  "026-masterbedroom-upperlevel.jpg": "The master bedroom is on the upper level, with a private terrace and panoramic views",
  "081-swimmingpool.jpg": "The heated 7 × 15 m pool has sunbeds, armchairs and a poolside sound system. A pergola shades the dining area, lounge and outdoor kitchen",
  "083-swimmingpool.jpg": "The sun sets straight ahead, with views across the Aegean to Delos and Rhenia",
  "097-terrace-swimmingpool.jpg": "The outdoor dining area and shaded lounge have sea and sunset views and a built-in sound system",
  "106-terrace-privatebeachlevel.jpg": "The beach terrace sits just above the sand, with sunbeds, a sound system and a fridge",
  "110-privatebeach.jpg": "The sandy beach below Tama",
  "at-a-glance-2026-12.mp4": "Tama at a glance",
  "dining-table-2026-12.mp4": "At the table",
  "glimpse-00.jpg": "Tama from above ",
  "glimpse-01.jpg": "The sandy beach below Tama",
  "glimpse-02.jpg": "The beach terrace, with sunbeds and umbrellas, leads down to the sandy beach",
  "glimpse-03.jpg": "The heated swimming pool beside the pergola, which shades the dining area, lounge and outdoor kitchen",
  "glimpse-04.jpg": "Outdoor dining area and shaded lounge with sea and sunset views",
  "glimpse-05.jpg": "The pool terrace with panoramic views across the Aegean to Delos and Rhenia",
  "glimpse-06.jpg": "The sandy beach and its crystal-clear waters",
  "glimpse-08.jpg": "The main entrance to Tama",
  "glimpse-09.jpg": "The living room and indoor dining area",
  "glimpse-10.jpg": "Living room beside the indoor dining area",
  "glimpse-11.jpg": "The indoor dining table",
  "glimpse-12.jpg": "The view as you enter Tama",
  "glimpse-13.jpg": "The entrance hall",
  "glimpse-14.jpg": "The guest kitchen ",
  "glimpse-15.jpg": "The entrance hall, with the open-plan living area on the right",
  "glimpse-16.jpg": "The guest kitchen ",
  "glimpse-17.jpg": "The master bedroom is on the upper level, with a private terrace and panoramic views",
  "glimpse-18.jpg": "The master bedroom terrace, with outdoor seating beneath a pergola and panoramic views",
  "glimpse-19.jpg": "The master en suite with double sinks, a shower and a WC",
  "glimpse-20.jpg": "Bedroom 1 opens directly onto a terrace with sea and sunset views",
  "glimpse-21.jpg": "Bedroom 2 opens directly onto a terrace with sea and sunset views",
  "glimpse-22.jpg": "Bedroom 3 opens directly onto a terrace with sea and sunset views",
  "glimpse-23.jpg": "Bedroom 3",
  "glimpse-24.jpg": "Bedroom 4 opens directly onto a terrace with sea and sunset views",
  "glimpse-25.jpg": "Guesthouse 1 opens directly onto a terrace with sea and sunset views",
  "glimpse-26.jpg": "A minibar in every bedroom",
  "glimpse-27.jpg": "The garden path leading to the pool",
  "glimpse-28.jpg": "Natural rock formations and landscaped gardens throughout the property",
  "glimpse-29.jpg": "Sunset over the Aegean, with views of Delos and Rhenia",
  "glimpse-30.jpg": "Trees by the pool terrace, with the sea below",
  "glimpse-31.jpg": "The pergola by the pool",
  "glimpse-32.jpg": "The dining area and outdoor kitchen in the shade of the pergola",
  "glimpse-33.jpg": "A shaded lounge, dining area and outdoor kitchen beside the heated pool",
  "glimpse-34.jpg": "Sunbeds and umbrellas on the beach terrace overlooking the sandy beach",
  "glimpse-35.jpg": "The breakfast and dining area under the pergola, beside the outdoor kitchen",
  "glimpse-36.jpg": "The upper-level lounge",
  "glimpse-37.jpg": "The gym ",
  "glimpse-38.jpg": "The cinema room ",
  "glimpse-39.jpg": "The hammam ",
  "glimpse-40.jpg": "Wellness area ",
  "glimpse-41.jpg": "The massage room",
  "glimpse-42.jpg": "The gym terrace",
  "glimpse-43.jpg": "The path to the sea through lush gardens",
  "glimpse-44.jpg": "Tama from above",
  "glimpse-45.jpg": "The beach terrace and sandy beach seen from above",
  "glimpse-46.jpg": "The sandy beach and its crystal-clear waters",
  "glimpse-47.jpg": "The professional kitchen ",
  "glimpse-48.jpg": "The professional kitchen ",
  "glimpse-49.jpg": "Panoramic views from the upper terrace",
  "glimpse-50.jpg": "The pool area at sunset",
  "glimpse-51.jpg": "The living room at sunset",
  "location-vertical-2026-12.mp4": "Tama from the air",
  "place-4-shore.mp4": "The shoreline below the villa",
  "reel-1-gym.mp4": "The gym ",
  "reel-10-dinner.mp4": "Dinner prepared by our in-house chef and served by the pool",
  "reel-11-breakfast.mp4": "Morning hour ",
  "reel-14-terrace.mp4": "Tama seen from above",
  "reel-17-single-drone-5.mp4": "Drone view of the bay",
  "reel-18-single-drone-6.mp4": "Drone view at sunset",
  "reel-2-pool.mp4": "The heated pool ",
  "reel-3-massage.mp4": "The massage room",
  "reel-4-living-room.mp4": "The living room opens directly onto a terrace with panoramic views",
  "reel-5-cinema-room.mp4": "The cinema room",
  "reel-6-pool.mp4": "A day by the pool ",
  "reel-8-beach-2-hd.mp4": "Down at the beach",
  "reel-walking-to-beach.mp4": "Walking down to the beach",
  "tama-77.jpg": "The last light of a long day at Tama",
  "villa-film.mp4": "Beachfront Villa Mykonos",
  "wellness-vertical-2026-12.mp4": "Wellness at Tama",
};

const fileOf = (src: string) => src.slice(src.lastIndexOf("/") + 1);

/** Sets every photo and film caption in a page from CAPTIONS. */
export function captioned<T>(page: T): T {
  const visit = (v: unknown): void => {
    if (Array.isArray(v)) return v.forEach(visit);
    if (!v || typeof v !== "object") return;
    const item = v as { type?: unknown; image?: { src: string }; video?: { src: string }; caption?: string };
    const src = item.type === "image" ? item.image?.src : item.type === "video" ? item.video?.src : undefined;
    if (src) {
      const caption = CAPTIONS[fileOf(src)];
      if (caption === undefined) delete item.caption;
      else item.caption = caption;
      return;
    }
    Object.values(v).forEach(visit);
  };
  visit(page);
  return page;
}

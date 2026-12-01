import { captioned } from "./captions";
import type { GalleryItem, GalleryPage } from "./types";
import { home } from "./home";

/**
 * Gallery page. Two named sections — "Property" (the house itself) and
 * "Sense of Place" (the island, the light, the people). Each section gets
 * its own masonry grid, so each also gets its own lightbox sequence.
 *
 * The photographs come from the homepage sets (home.ts: property and
 * senseOfPlace). Add a film by dropping an .mp4 into /public/videos plus a
 * poster into /public/images/posters and pushing a `film(...)` entry below.
 */


const film = (slug: string, caption: string, alt: string, poster = slug, width = 1080, height = 1920): GalleryItem => ({
  type: "video",
  video: {
    src: `/videos/${slug}.mp4`,
    poster: { src: `/images/posters/${poster}.jpg`, alt, width, height },
  },
  caption,
});

/* The photographs are the client's selection shown on the homepage
   (Correction III), so the two never drift apart; the films are the
   gallery's own and are spread evenly between them. */
const PROPERTY_FILMS: GalleryItem[] = [
  film("reel-11-breakfast", "Breakfast on the terrace", "Breakfast on the terrace — still from the film"),
  film("reel-2-pool", "The heated pool", "The heated pool — still from the film"),
  film("reel-4-living-room", "The living room", "The living room — still from the film"),
  film("reel-3-massage", "The massage room", "The massage room — still from the film"),
  film("reel-10-dinner", "Dinner service", "Chef Theo serving dinner at the outdoor table at sunset", "reel-10-dinner-serving"),
  film("reel-14-terrace", "The terrace at golden hour", "The terrace at golden hour — still from the film"),
  film("reel-6-pool", "Evening by the pool", "The pool and the sea beyond, still from the villa film"),
  film("reel-1-gym", "The indoor gym", "The fitness room with its Technogym equipment"),
  film("reel-5-cinema-room", "The cinema room", "The cinema room — still from the film"),
];

const PLACE_FILMS: GalleryItem[] = [
  film("place-1-sea", "The open sea", "The open sea — still from the film"),
  film("reel-13-single-drone-1", "Drone flight over the villa", "Drone flight over the villa — still from the film"),
  film("reel-7-beach-1", "The private beach", "The private beach — still from the film"),
  film("place-2-garden", "The garden paths", "The garden paths — still from the film"),
  film("reel-walking-to-beach", "Walking down to the beach", "Walking down to the beach — still from the film"),
  film("reel-9-balcony", "Balcony at golden hour", "Balcony at golden hour — still from the film"),
  film("place-3-sunset", "Sunset over the Aegean", "Sunset over the Aegean — still from the film"),
  film("reel-15-single-drone-3", "Drone view of the coastline", "Drone view of the coastline — still from the film"),
  film("place-4-shore", "The shoreline below the villa", "The shoreline below the villa — still from the film"),
  film("reel-8-beach-2", "Down at the beach", "The sandy beach below the villa, reached by a path through the garden"),
  film("reel-12-balcony-2", "Morning on the balcony", "Morning on the balcony — still from the film"),
  film("reel-16-single-drone-4", "Drone view over the headland", "Drone view over the headland — still from the film"),
  film("reel-17-single-drone-5", "Drone view of the bay", "Drone view of the bay — still from the film"),
  film("reel-18-single-drone-6", "Drone view at sunset", "Drone view at sunset — still from the film"),
];

/** Photos with the films spread evenly among them, never two films together. */
function interleave(photos: GalleryItem[], films: GalleryItem[]): GalleryItem[] {
  const out: GalleryItem[] = [];
  const step = (photos.length + 1) / (films.length + 1);
  let f = 0;
  photos.forEach((p, i) => {
    out.push(p);
    while (f < films.length && i + 1 >= Math.round(step * (f + 1))) out.push(films[f++]);
  });
  return out.concat(films.slice(f));
}

export const gallery: GalleryPage = captioned({
  hero: {
    image: { src: "/images/gallery-pool-sea.jpg", alt: "Pool and the Aegean at dusk", width: 2400, height: 1600, position: "50% 60%" },
    mobileImage: { src: "/images/gallery-sunbeds.jpg", alt: "Deck chairs above the sea", width: 1600, height: 2400, position: "50% 50%" },
  },
  intro: { eyebrow: "GALLERY", heading: "The House and the Island" },
  featured: {
    type: "video",
    video: {
      src: "/videos/villa-film.mp4",
      poster: { src: "/images/posters/villa-film.jpg", alt: "Beachfront Villa Mykonos — the film", width: 1920, height: 1080 },
    },
    caption: "Beachfront Villa Mykonos",
  },
  sections: [
    { id: "property", title: "The Property", items: interleave(home.property.items, PROPERTY_FILMS) },
    {
      id: "sense-of-place",
      title: "Sense of Place",
      // A photograph already shown under The Property isn't repeated here.
      items: interleave(home.senseOfPlace.items, PLACE_FILMS).filter(
        (it) => it.type === "video" || !home.property.items.some((p) => p.type === "image" && p.image.src === it.image.src),
      ),
    },
  ],
});

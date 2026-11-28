/**
 * Cuts a photo down to what an editor actually decides: the picture, a
 * description and an optional caption.
 *
 *   CONTENTFUL_ENVIRONMENT=staging npm run cf:migrate -- 04-simplify-photos.cjs
 *
 * Needs 02 and 03 applied first. Nothing is deleted and no entry changes:
 * existing values stay where they are, so the site renders exactly as before.
 *
 * - Width, height and kind stop being required. The site reads the size
 *   from the uploaded file and works out "image or film" by itself
 *   (src/lib/contentful/map.ts), so a new photo needs none of them.
 * - The internal name becomes optional and the list shows the description
 *   instead, so there is one less box to fill.
 * - Keys, anchors and page paths are locked: changing one breaks a URL or
 *   a link, and none of them is ever a content decision.
 *
 * 05 then moves every developer setting onto an Advanced tab.
 */
module.exports = function (migration) {
  const help = (ct, id, widget, helpText, extra = {}) =>
    ct.changeFieldControl(id, "builtin", widget, { helpText, ...extra });

  /* ------------------------------- Photo ------------------------------ */
  const media = migration.editContentType("mediaItem");
  media.name("Photo or film");
  media.description(
    "To swap a picture: open it and replace the image. Every page that uses it updates.",
  );
  media.displayField("alt");

  media.editField("title").name("Internal name (optional)").required(false);
  media.editField("kind").required(false);
  media.editField("width").required(false).disabled(true);
  media.editField("height").required(false).disabled(true);
  media.editField("alt").name("Description");
  media.editField("caption").name("Caption (optional)");

  help(media, "image", "assetLinkEditor",
    "To swap: click the photo, then upload a new file on it, or remove it and pick another.");
  help(media, "alt", "singleLine",
    "What the photo shows, in a few words. Read out to blind visitors and used by Google.");
  help(media, "caption", "singleLine", "Shown under the photo where the page has captions.");
  help(media, "title", "singleLine", "Only you see this. Leave it empty if you like.");
  help(media, "kind", "dropdown", "Set automatically. Leave empty.");
  help(media, "width", "numberEditor", "Read from the file automatically.");
  help(media, "height", "numberEditor", "Read from the file automatically.");
  for (const id of ["fit", "position", "cropWidth", "cropHeight", "cropLeft", "cropTop"]) {
    const widget = id === "fit" ? "dropdown" : id === "position" ? "singleLine" : "numberEditor";
    help(media, id, widget,
      "Developer setting. If a swapped photo looks oddly framed, clear the crop boxes.");
  }
  help(media, "videoWebmUrl", "singleLine", "Developer setting.");

  /* ------------------------------- Hero ------------------------------- */
  const hero = migration.editContentType("hero");
  hero.editField("title").name("Internal name (optional)").required(false);
  help(hero, "image", "entryLinkEditor", "The photo at the top of the page.");
  help(hero, "mobileImage", "entryLinkEditor", "Optional. A taller photo for phones.");
  help(hero, "fullVideoLabel", "singleLine", "Text on the button that opens the full film.");

  /* ------------------------ Locked identifiers ------------------------ */
  const lock = (type, ids, text) => {
    const ct = migration.editContentType(type);
    for (const id of ids) {
      ct.editField(id).disabled(true);
      help(ct, id, id === "key" ? "dropdown" : "singleLine", text);
    }
  };
  const fixed = "Fixed by the site. Ask your developer to change it.";
  lock("exploreCard", ["key", "href"], fixed);
  lock("dayCard", ["key", "href"], fixed);
  lock("pageDay", ["key"], fixed);
  lock("gallerySection", ["sectionId"], fixed);

  /* ----------------------- Optional page names ------------------------ */
  for (const type of [
    "pageHome", "pageAbout", "pageGallery", "pageAtAGlance", "pageAmenities",
    "pageLayout", "pageServices", "pageDay",
  ]) {
    help(migration.editContentType(type), "title", "singleLine", "Only you see this.");
  }
};

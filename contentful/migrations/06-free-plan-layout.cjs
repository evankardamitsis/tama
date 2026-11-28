/**
 * Replaces 05's tabs with something the Free plan actually shows.
 *
 *   CONTENTFUL_ENVIRONMENT=staging npm run cf:migrate -- 06-free-plan-layout.cjs
 *
 * Field groups (tabs and sections) need a Premium plan: Contentful stores
 * them but the entry editor ignores them. Field order, names, help text and
 * locks work on every plan, so instead:
 *
 * - every content field comes first, in the order the page reads;
 * - developer settings sink to the bottom, renamed "Developer: …" and
 *   locked (greyed out) so they can be seen but not changed by accident;
 * - the unused layouts are removed so the model says what the editor shows.
 *
 * Locks only stop the web app. Migrations and the import still write these
 * fields, and a migration can unlock one if it ever needs hand-editing.
 */
const LAYOUT_TYPES = [
  "mediaItem", "hero", "exploreCard", "dayCard", "gallerySection", "daySection", "link",
  "siteSettings", "pageHome", "pageAbout", "pageGallery", "pageAtAGlance",
  "pageAmenities", "pageLayout", "pageServices", "pageDay",
];

module.exports = async function (migration, { makeRequest }) {
  // Only types that still have one, so a partial run can be re-run.
  for (const type of LAYOUT_TYPES) {
    const ei = await makeRequest({ method: "GET", url: `/content_types/${type}/editor_interface` });
    if (ei.editorLayout) migration.editContentType(type).deleteEditorLayout();
  }

  /**
   * Sinks fields to the bottom, in the order given, as "Developer: <name>".
   * @param fields [id, current name, widget, lock][]
   */
  const developer = (type, fields) => {
    const ct = migration.editContentType(type);
    for (const [id, name, widget, lock = true] of fields) {
      if (`Developer: ${name}`.length > 50) throw new Error(`Field name too long: ${name}`);
      const field = ct.editField(id).name(`Developer: ${name}`);
      if (lock) field.disabled(true);
      ct.moveField(id).toTheBottom();
      ct.changeFieldControl(id, "builtin", widget, {
        helpText: lock ? "Set by your developer. Leave as is." : "Optional. Only you see this.",
      });
    }
  };

  /* ------------------------------- Photo ------------------------------ */
  developer("mediaItem", [
    ["title", "internal name", "singleLine", false],
    ["kind", "kind", "dropdown"],
    ["width", "width in pixels", "numberEditor"],
    ["height", "height in pixels", "numberEditor"],
    ["fit", "fit", "dropdown"],
    ["position", "focal point", "singleLine"],
    ["cropWidth", "crop width %", "numberEditor"],
    ["cropHeight", "crop height %", "numberEditor"],
    ["cropLeft", "crop left %", "numberEditor"],
    ["cropTop", "crop top %", "numberEditor"],
    ["videoUrl", "film URL", "singleLine"],
    ["videoWebmUrl", "film URL (WebM)", "singleLine"],
  ]);
  const media = migration.editContentType("mediaItem");
  media.changeFieldControl("image", "builtin", "assetLinkEditor", {
    helpText: "To swap: click the photo, replace the file, publish. If it looks oddly framed afterwards, tell your developer.",
  });
  media.changeFieldControl("videoFile", "builtin", "assetLinkEditor", {
    helpText: "Films only: upload the film here. Leave empty for photos.",
  });

  /* ------------------------------- Hero ------------------------------- */
  developer("hero", [
    ["showLogo", "show the TAMA / MYKONOS wordmark", "boolean"],
    ["videoUrl", "old film URL", "singleLine"],
    ["videoMobileUrl", "old film URL (phones)", "singleLine"],
    ["title", "internal name", "singleLine", false],
  ]);
  const hero = migration.editContentType("hero");
  hero.changeFieldControl("videoFile", "builtin", "assetLinkEditor", {
    helpText: "Upload a new film here to replace the current one. Short, muted MP4 under 5 MB: it plays on every visit.",
  });
  hero.changeFieldControl("videoMobileFile", "builtin", "assetLinkEditor", {
    helpText: "Optional. A vertical or lighter film for phones. Leave empty and phones play the desktop film.",
  });

  /* --------------------------- Small blocks --------------------------- */
  developer("exploreCard", [["key", "key", "dropdown"], ["href", "path", "singleLine"]]);
  developer("dayCard", [["key", "key", "dropdown"], ["href", "path", "singleLine"]]);
  developer("gallerySection", [["sectionId", "anchor", "singleLine"]]);

  /* ------------------------------ Pages ------------------------------- */
  developer("siteSettings", [
    ["brand", "brand", "singleLine"],
    ["creditPrefix", "credit — prefix", "singleLine"],
    ["creditAgency", "credit — agency", "singleLine"],
    ["creditHref", "credit — URL", "singleLine"],
  ]);
  for (const type of [
    "pageHome", "pageAbout", "pageGallery", "pageAtAGlance", "pageAmenities",
    "pageLayout", "pageServices",
  ]) {
    developer(type, [["title", "internal name", "singleLine", false]]);
  }
  developer("pageDay", [
    ["key", "key", "dropdown"],
    ["title", "internal name", "singleLine", false],
  ]);
};

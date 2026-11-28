/**
 * Organises every form the way the page reads: a Content tab split into
 * the page's sections, and an Advanced tab for everything an editor
 * should never need.
 *
 *   CONTENTFUL_ENVIRONMENT=staging npm run cf:migrate -- 05-editor-tabs.cjs
 *
 * Layout only: no field or entry changes, so it can be dropped with
 * deleteEditorLayout() on any type without touching the site. Contentful
 * allows at most 5 tabs and 15 sections per form, hence two tabs with
 * collapsible sections inside Content rather than a tab per section.
 */

/**
 * @param sections [label, fieldIds][] shown on the Content tab, in order.
 * @param advanced field ids moved to the Advanced tab.
 * Fields listed in neither stay at the top of Content, above the sections.
 */
function organise(migration, type, { sections = [], advanced = [], collapsed = false }) {
  const layout = migration.editContentType(type).createEditorLayout();
  layout.createFieldGroup("content", { name: "Content" });
  layout.changeFieldGroupControl("content", "builtin", "topLevelTab");
  layout.createFieldGroup("advanced", { name: "Advanced" });
  layout.changeFieldGroupControl("advanced", "builtin", "topLevelTab");

  sections.forEach(([label, ids], i) => {
    const id = `section${i + 1}`;
    layout.editFieldGroup("content").createFieldGroup(id, { name: label });
    layout.changeFieldGroupControl(id, "builtin", "fieldset", {
      collapsible: true,
      collapsedByDefault: collapsed,
    });
    for (const field of ids) layout.moveField(field).toTheBottomOfFieldGroup(id);
  });
  for (const field of advanced) layout.moveField(field).toTheBottomOfFieldGroup("advanced");
}

const intro = ["introEyebrow", "introHeading", "introParagraphs"];

module.exports = function (migration) {
  /* ------------------------- Building blocks ------------------------- */
  organise(migration, "mediaItem", {
    advanced: [
      "title", "kind", "width", "height", "fit", "position",
      "cropWidth", "cropHeight", "cropLeft", "cropTop", "videoUrl", "videoWebmUrl",
    ],
  });
  organise(migration, "hero", {
    advanced: ["title", "videoUrl", "videoMobileUrl", "showLogo"],
  });
  organise(migration, "exploreCard", { advanced: ["key", "href"] });
  organise(migration, "dayCard", { advanced: ["key", "href"] });
  organise(migration, "gallerySection", { advanced: ["sectionId"] });
  organise(migration, "daySection", { advanced: ["mediaSide"] });
  organise(migration, "link", { advanced: ["external"] });

  /* -------------------------- Site settings -------------------------- */
  organise(migration, "siteSettings", {
    collapsed: true,
    sections: [
      ["Contact details", ["contactPhone", "contactEmail", "contactWhatsapp", "contactMapsUrl"]],
      ["Menus", ["navLeft", "navRight", "menu"]],
      ["Explore & Days at Tama cards", ["sectionLabel", "exploreHeading", "exploreCards", "daysHeading", "dayCards", "galleryCta"]],
      ["Footer", [
        "footerContactHeading", "footerContactLines", "footerWhatsappLine", "footerMenuHeading",
        "footerMenuLinks", "footerFollowHeading", "footerSocialLinks", "footerCopyright",
      ]],
    ],
    advanced: ["brand", "creditPrefix", "creditAgency", "creditHref"],
  });

  /* ------------------------------ Pages ------------------------------ */
  organise(migration, "pageHome", {
    collapsed: true,
    sections: [
      ["Hero", ["hero"]],
      ["Introduction", ["descriptionHeading", "descriptionFacts", "descriptionBody"]],
      ["As seen in", ["pressHeading", "pressItems"]],
      ["Film", ["filmEyebrow", "filmHeading", "filmParagraphs", "filmCta", "filmItem"]],
      ["People", ["teamEyebrow", "teamHeading", "teamParagraphs", "teamLink", "teamImage"]],
      ["The Property", ["propertyEyebrow", "propertyHeading", "propertyItems", "propertyCta"]],
      ["Location", [
        "locationEyebrow", "locationHeading", "locationParagraphs", "distancesHeading",
        "distances", "locationNote", "mapsLink", "locationVideo", "locationMap",
      ]],
      ["Enquiries", [
        "enquiriesEyebrow", "enquiriesHeading", "enquiriesBody", "enquiriesImage",
        "messagePlaceholder", "privacyLink", "submitLabel", "contactPrefix",
        "contactEmailLabel", "contactWhatsappLabel", "contactJoin",
      ]],
      ["Sense of Place", ["senseEyebrow", "senseHeading", "senseItems", "senseCta"]],
    ],
    advanced: ["title"],
  });

  organise(migration, "pageAbout", {
    collapsed: true,
    sections: [
      ["Hero", ["hero"]],
      ["Concept", ["conceptEyebrow", "conceptHeading", "conceptParagraphs", "conceptImages"]],
      ["Entirely Private", ["privacyEyebrow", "privacyHeading", "privacyParagraphs"]],
      ["The Quiet Details", ["quietEyebrow", "quietHeading", "quietParagraphs", "quietImage"]],
      ["Local Knowledge", ["localEyebrow", "localHeading", "localParagraphs"]],
      ["People", ["peopleEyebrow", "peopleHeading", "peopleParagraphs", "peopleImages"]],
      ["Team", ["teamHeading", "team"]],
      ["Guest notes", ["guestNotesEyebrow", "guestNotesHeading", "guestNotes"]],
    ],
    advanced: ["title"],
  });

  organise(migration, "pageGallery", {
    sections: [
      ["Hero", ["hero"]],
      ["Introduction", ["introEyebrow", "introHeading", "featured"]],
      ["Gallery", ["sections"]],
    ],
    advanced: ["title"],
  });

  organise(migration, "pageAtAGlance", {
    sections: [
      ["Hero", ["hero"]],
      ["Introduction", intro],
      ["Details", ["columns"]],
      ["Photos & film", ["carousel", "film", "cta"]],
    ],
    advanced: ["title"],
  });

  organise(migration, "pageAmenities", {
    sections: [
      ["Hero", ["hero"]],
      ["Introduction", intro],
      ["Amenities", ["groups"]],
      ["Photos", ["mediaLeft", "mediaRight", "mediaWide", "carousel", "cta"]],
    ],
    advanced: ["title"],
  });

  organise(migration, "pageLayout", {
    sections: [
      ["Hero", ["hero"]],
      ["Introduction", intro],
      ["Rooms", ["accordionsLeft", "accordionsRight"]],
      ["Photos & buttons", ["carousel", "cta", "planCta"]],
    ],
    advanced: ["title"],
  });

  organise(migration, "pageServices", {
    collapsed: true,
    sections: [
      ["Hero", ["hero"]],
      ["Introduction", intro],
      ["Services", ["columns", "media"]],
      ["Occasions", ["occasionsEyebrow", "occasionsHeading", "occasionsParagraphs", "occasionsMedia"]],
      ["People", ["peopleEyebrow", "peopleHeading", "peopleParagraphs", "peopleMembers", "peopleCtas"]],
    ],
    advanced: ["title"],
  });

  organise(migration, "pageDay", {
    sections: [
      ["Hero", ["hero"]],
      ["Introduction", [...intro, "introMedia"]],
      ["Photos", ["carousel"]],
      ["More sections", ["sections", "cta"]],
    ],
    advanced: ["title", "key"],
  });
};

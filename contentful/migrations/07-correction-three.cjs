/**
 * Model changes for the client's third round of corrections.
 *
 *   CONTENTFUL_ENVIRONMENT=staging npm run cf:migrate -- 07-correction-three.cjs
 *
 * - Site settings gain the "Go back" button that now closes the villa and
 *   Days at Tama pages (they no longer repeat the cards).
 * - Amenities shows one film beside the list; the other two boxes stay in
 *   the model, optional, so the older three-photo layout can come back.
 * - A Days at Tama page with no intro film shows its photos there instead.
 *
 * Fields only: entries are filled by the import that follows.
 */
module.exports = function (migration) {
  const site = migration.editContentType("siteSettings");
  site
    .createField("backCta")
    .name("Go back button")
    .type("Link")
    .linkType("Entry")
    .required(false)
    .validations([{ linkContentType: ["link"] }]);
  site.moveField("backCta").afterField("galleryCta");
  site.changeFieldControl("backCta", "builtin", "entryLinkEditor", {
    helpText: "Shown at the bottom of the villa and Days at Tama pages. Leads back to the homepage.",
  });

  const amenities = migration.editContentType("pageAmenities");
  amenities.editField("mediaLeft").name("Film or photo beside the list");
  amenities.editField("mediaRight").name("Extra box — right (optional)");
  amenities.editField("mediaWide").name("Extra box — wide (optional)");
  amenities.changeFieldControl("mediaLeft", "builtin", "entryLinkEditor", {
    helpText: "A vertical film works best: the box takes its shape and runs the length of the list.",
  });
  for (const id of ["mediaRight", "mediaWide"]) {
    amenities.changeFieldControl(id, "builtin", "entryLinkEditor", {
      helpText: "Leave both empty for one box. Fill both for two photos side by side with a wide one below.",
    });
  }

  migration
    .editContentType("pageDay")
    .changeFieldControl("introMedia", "builtin", "entryLinkEditor", {
      helpText: "Leave empty to show the carousel photos beside the intro instead.",
    });
};

/**
 * The Press page: each press item gains a headline, an issue line and a
 * picture for its card. The homepage row still shows only the logos.
 *
 *   CONTENTFUL_ENVIRONMENT=staging npm run cf:migrate -- 09-press-page.cjs
 *
 * Fields only: entries are filled by the import that follows.
 */
module.exports = function (migration) {
  const press = migration.editContentType("pressItem");

  press.createField("title").name("Headline").type("Symbol").required(false);
  press.createField("issue").name("Issue and date").type("Symbol").required(false);
  press
    .createField("cover")
    .name("Picture on the Press page")
    .type("Link")
    .linkType("Entry")
    .required(false)
    .validations([{ linkContentType: ["mediaItem"] }]);

  press.moveField("title").afterField("name");
  press.moveField("issue").afterField("title");
  press.moveField("cover").afterField("logo");

  press.changeFieldControl("name", "builtin", "singleLine", {
    helpText: "The publication, e.g. Forbes.",
  });
  press.changeFieldControl("title", "builtin", "singleLine", {
    helpText: "The article's headline, shown on the Press page.",
  });
  press.changeFieldControl("issue", "builtin", "singleLine", {
    helpText: "Issue and date, e.g. “Nr 2 · June 2023”.",
  });
  press.changeFieldControl("logo", "builtin", "entryLinkEditor", {
    helpText: "Black logo on a transparent background (PNG or SVG), trimmed to the mark.",
  });
  press.changeFieldControl("cover", "builtin", "entryLinkEditor", {
    helpText: "A page of the article, or a photo of the villa. Shown portrait (3:4).",
  });
  press.changeFieldControl("href", "builtin", "singleLine", {
    helpText: "Link to the article online, or to its PDF.",
  });
};

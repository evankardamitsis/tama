/**
 * Links can carry sub-links: the pages under a menu item ("The Villa" →
 * At a Glance, Layout & Bedrooms, …) and the links in each footer group.
 *
 *   CONTENTFUL_ENVIRONMENT=staging npm run cf:migrate -- 10-link-children.cjs
 *
 * Fields only: entries are filled by the import that follows.
 */
module.exports = function (migration) {
  const link = migration.editContentType("link");

  link
    .createField("children")
    .name("Sub-links")
    .type("Array")
    .items({ type: "Link", linkType: "Entry", validations: [{ linkContentType: ["link"] }] })
    .required(false);

  link.changeFieldControl("children", "builtin", "entryLinksEditor", {
    helpText:
      "Only for the main menu and footer groups: the pages listed under this item, in order. Leave empty for an ordinary link or button.",
    bulkEditing: false,
    showLinkEntityAction: true,
    showCreateEntityAction: true,
  });
};

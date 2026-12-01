/**
 * Films: make the thumbnail obvious. A film's still before it plays has
 * always been the media item's photo field; this names it so.
 *
 *   CONTENTFUL_ENVIRONMENT=staging npm run cf:migrate -- 08-film-thumbnails.cjs
 *
 * Editor labels only: no entry is touched.
 */
module.exports = function (migration) {
  const media = migration.editContentType("mediaItem");
  media.editField("image").name("Photo — or, for a film, its thumbnail");
  media.changeFieldControl("image", "builtin", "assetLinkEditor", {
    helpText:
      "Photo: click it, replace the file, publish. Film: this is the still shown before it plays — upload any image (a frame from the film works best), publish.",
  });
  media.changeFieldControl("videoFile", "builtin", "assetLinkEditor", {
    helpText: "Films only: upload the film here. Its thumbnail is the “Photo — or, for a film, its thumbnail” field. Leave empty for photos.",
  });
};

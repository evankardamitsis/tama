/**
 * Lets the hero background film be uploaded to Contentful, with separate
 * files for desktop and phones.
 *
 *   CONTENTFUL_ENVIRONMENT=staging npm run cf:migrate -- 03-hero-video-files
 *
 * The URL fields stay as fallbacks. The mapper prefers an uploaded file and
 * drops back to the path, so clearing an upload moves that film back to
 * Vercel without a code change.
 *
 * Bandwidth: the hero autoplays on every homepage visit. A 32 MB loop served
 * from Contentful spends the Free plan's 50 GB monthly asset allowance in
 * roughly 1,500 visits, so keep uploaded hero films small (a compressed
 * loop of a few MB), or leave the upload empty and use the URL field.
 */
module.exports = function (migration) {
  const hero = migration.editContentType("hero");

  hero
    .createField("videoFile")
    .name("Background film (desktop)")
    .type("Link")
    .linkType("Asset")
    .required(false)
    .validations([{ linkMimetypeGroup: ["video"] }]);

  hero
    .createField("videoMobileFile")
    .name("Background film (phones)")
    .type("Link")
    .linkType("Asset")
    .required(false)
    .validations([{ linkMimetypeGroup: ["video"] }]);

  hero.moveField("videoFile").beforeField("videoUrl");
  hero.moveField("videoMobileFile").afterField("videoFile");

  hero.changeFieldControl("videoFile", "builtin", "assetLinkEditor", {
    helpText:
      "Upload the desktop film here. Keep it small: it autoplays on every visit. Leave empty to use the URL below.",
  });
  hero.changeFieldControl("videoMobileFile", "builtin", "assetLinkEditor", {
    helpText:
      "Upload the phone film here (portrait or lighter). Leave empty to use the phone URL below, or the desktop film.",
  });

  hero.changeFieldControl("videoUrl", "builtin", "singleLine", {
    helpText: "Fallback path, used only when no desktop film is uploaded above.",
  });
  hero.changeFieldControl("videoMobileUrl", "builtin", "singleLine", {
    helpText: "Fallback path, used only when no phone film is uploaded above.",
  });
};

# Contentful — phase 2

Phases 1 and 2 of the [migration plan](../README.md#phase-2--contentful): the
content model, and the import that fills it. Neither needs a Contentful space
to run or to review.

```
contentful/
  migrations/01-initial-model.cjs   the content model, as a versioned script
  lib/plan.ts                       src/content → a flat graph of assets + entries
  import.ts                         validates the graph, then pushes it
  verify.ts                         round-trips the graph back and diffs it
```

## Commands

```bash
npm run cf:setup      # first contact: checks credentials, reports the locale, creates staging
npm run cf:plan       # build the graph, validate it, print a summary. No network.
npm run cf:verify     # reconstruct every page from the graph and diff it. No network.
npm run cf:migrate    # create the content model in a space
npm run cf:import -- --apply   # upload the assets and publish the entries
```

`cf:plan` and `cf:verify` are the ones that matter before access exists.
`cf:verify` is the guarantee: it rebuilds all eleven pages out of the planned
entries and compares them with `src/content`. If it passes, a getter reading
these entries hands components exactly what they receive today.

## Credentials

Copy `.env.example` to `.env.local` and fill it in. The management token is
write access to the whole space — it belongs only in the shell running the
import, never in the app bundle or in git.

## Running it for real

```bash
cp .env.example .env.local        # then fill it in
CONTENTFUL_ENVIRONMENT=staging npm run cf:migrate       # model first
CONTENTFUL_ENVIRONMENT=staging npm run cf:import -- --apply
```

Later migrations run by name, in order, after the model exists:

```bash
npm run cf:migrate -- 02-video-files.cjs       # film uploads on media items
npm run cf:migrate -- 03-hero-video-files.cjs  # hero film uploads, desktop + phones
npm run cf:migrate -- 04-simplify-photos.cjs   # photo = image, description, caption
npm run cf:migrate -- 05-editor-tabs.cjs       # tabs: stored, but hidden on the Free plan
npm run cf:migrate -- 06-free-plan-layout.cjs  # removes 05's tabs; locks developer fields
npm run cf:migrate -- 07-correction-three.cjs  # Go back button; one-film Amenities
npm run cf:migrate -- 08-film-thumbnails.cjs   # names a film's thumbnail field
npm run cf:migrate -- 09-press-page.cjs        # headline, issue and picture per press item
npm run cf:migrate -- 10-link-children.cjs     # sub-links: menu pages and footer groups
```

07 adds a field, so follow it with `cf:import -- --apply` to fill it.

04–06 only change what editors see; no entry is touched. The site reads a
photo's pixel size from the file and works out image-vs-film itself
(`src/lib/contentful/map.ts`), so those fields are optional.

Field groups (tabs and sections) need a Premium plan, so 06 removes them.
Developer settings are renamed "Developer: …", moved to the bottom and
locked. The entry editor doesn't show locked fields at all. Their values
stay in the API, and migrations and the import still write them. To edit
one by hand, unlock it under Content model → field → Edit.

Both read `.env.local`. The import checks the space's locales before it
writes anything: every field is keyed on the locale code, so a space created
as `en` rather than `en-US` would otherwise fail on all 450 records one at a
time.

Do it on `staging`, check it, then alias `master` to that environment. The
import is safe to re-run: every id is derived from the content, so a second
pass updates the same entries rather than creating a second copy.

## When the team has been editing in Contentful

The import writes `src/content` over what is in Contentful. Before any
import, run `npx tsx contentful/verify-live.ts`: anything beyond the known
pixel-size differences is an editor's change. Copy it into `src/content`
first (captions go in `src/content/captions.ts`, one per file), or import
only what you changed:

```bash
npm run cf:import -- --apply --only=pressItem --patch=pageHome:pressItems
```

`--only` rewrites whole entries of those types; `--patch` writes just the
named fields. Anything they link to is created if missing and otherwise
left alone.

## Decisions baked into the model

**Films are referenced by URL, not uploaded.** Every film now fits the 50 MB
asset cap, so this is a delivery question rather than a size one. Contentful
has no adaptive streaming, and the Free plan's 50 GB of monthly asset
bandwidth would be spent by roughly 1,500 homepage visits of the 32 MB hero
loop alone — today Vercel serves those bytes. `mediaItem.videoUrl` is a plain
string, so films can be served from the repo, from Contentful on a paid plan,
or from a video host, without the model changing.

**One `mediaItem` per file *and framing*.** A focal point is a property of a
placement, not of a photograph: the same image in a 3:4 box and a 16:9 box
needs different framing. Two framings of one file are two media items pointing
at one asset.

**Alt text and captions are canonical per file.** They had drifted during the
correction rounds — sixty-five photographs and nine films were described
differently on different pages. The source now carries one description each,
which is both better for screen readers and the reason the round-trip is exact.

**Paragraphs are long text, blank-line separated**, not rich text. It preserves
the `\n` hard breaks the copy relies on and keeps the editing box plain.

**Page fields are flat** rather than nested text blocks. A few more fields per
type, but whoever edits the site gets one form per page instead of a trail of
linked entries.

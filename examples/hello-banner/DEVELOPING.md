# Developing Hello Banner

This file is for you, the author. It stays in your repository: the package
`npm run plugin:pack` builds does not carry it. `README.md` and `docs/` are
what operators and the marketplace read, so they describe the plugin and
not how to build it.

## Commands

- `npm run dev`: Vite dev server for your plugin's views. The sandbox
  (`npm run sandbox`, below) doesn't need it: it builds and serves your
  plugin itself, rebuilding it on every save
- `npm run build`: typecheck, then produce `dist/remoteEntry.js`
- `npm run preview`: serve the built remote for sideload testing
- `npm test`: runs `src/plugin.test.ts`, which checks your manifest
  against the SDK's own `validatePluginManifest`, the same check the
  Kardalum registry runs at install time. Extend this file as you add
  contributions; don't delete it.
- `npm run sandbox`: `kardalum dev start`, a local Kardalum CMS with your
  plugin attached. On the first run the plugin is ready to install: open the
  sandbox admin's Plugins section, where the Installed plugins page shows a
  card for it, and choose Install to see the install screen your users see.
  To install without asking, keep the answers in an `install-answers.json`
  beside `package.json`; saving that file installs with it too.
  Saving a file under `src/` or `docs/`, or `README.md`, `package.json`,
  `sample-content.json` or `marketplace/cover.png`, rebuilds the plugin and
  re-attaches it to the running server. Refresh the admin tab to see it (an
  image a docs page shows from outside `docs/` is not watched).
  The sandbox keeps your plugin active; disabling it in the admin lasts
  until the next save.
  If the plugin ships `templates/` or `public/` files, uninstalling it in
  the sandbox moves its templates and registered assets to the trash and
  keeps the files in your project. The server learns your project's folder
  from each attach, which every start and every save makes, so if the
  sandbox's server has restarted since the last one, save a file under
  `src/` before you uninstall, or the uninstall removes the files as it would
  on any site
- `npm run plugin:validate`: `kardalum plugin validate`, every check the
  marketplace's door can run on your machine
- `npm run plugin:pack`: `kardalum plugin pack`, builds the installable
  package and zips it into `<id>-<version>.zip` (named `plugin:pack` so it
  never shadows `npm pack`, which makes an npm tarball instead)
- `npx kardalum plugin publish --token $KARDALUM_PUBLISH_TOKEN`: builds,
  packs and submits the plugin to the marketplace for review

## What is in this project

- `src/plugin.tsx` is your plugin's manifest: the default export a
  Kardalum host installs. Edit the example contributions to make it yours.
- `src/plugin.test.ts` is your starter test. Keep it green, and add cases
  for any contribution logic you write (hooks, serializers, etc.).
- `README.md` is the overview page of your plugin's docs and the text of
  its marketplace listing. It describes the starter as generated: rewrite
  it as the plugin grows.
- `docs/` (when the scaffold has one) holds the other docs pages. Each is
  declared in the manifest's `docs`; `npm run plugin:validate` says which
  pages your manifest requires.
- `locales/en.json` (when the scaffold has one) holds the words your
  screens show. To translate them, add `locales/de.json` (or another
  language code) with the same keys, and give the manifest's labels the
  same language. `npm run plugin:validate` warns when the two disagree.
- `marketplace/cover.png` is the listing's cover: 1200 by 630 pixels.
  Replace it with your own.
- Keep `react`, `react-dom` and `@kardalum/plugin-sdk` in vite.config.ts's
  `shared` block, each with `import: false`: the host provides them, your
  views run against the HOST's copies at runtime, and the bundle carries no
  copy of them.

## Before you publish

1. Change `description`, `author` and `license` in `src/plugin.tsx`, and
   leave `id` alone once you have published: it is your listing's identity.
2. Rewrite `README.md` (and `docs/`, if you have it) for your plugin.
3. Replace `marketplace/cover.png`.
4. Run `npm run plugin:validate` until every check passes.

## Where to go from here

The plugin guide, the manifest reference and the CLI reference are at
[dev.kardalum.com/docs](https://dev.kardalum.com/docs/v1/plugins/build-a-plugin/).

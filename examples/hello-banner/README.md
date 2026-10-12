# Hello Banner

A Kardalum section plugin (`com.example.hello-banner`), scaffolded with

```sh
npm create kardalum-plugin@latest hello-banner -- --name "Hello Banner" --type section --id com.example.hello-banner --author "Kardalum examples" --description "Minimal example plugin: adds a hello banner admin section"
```

Every file is kept as generated, so you can see what the tool gives you,
except this README, which was edited after scaffolding.

No lockfile is committed yet: the packages it depends on publish under
these names in the next release, and until then `npm install` cannot
resolve them.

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
  plugin installed
- `npm run plugin:validate`: `kardalum plugin validate`, the local checks
  a plugin passes before it can be published
- `npm run plugin:pack`: `kardalum plugin pack`, builds the installable
  package and zips it into `<id>-<version>.zip` (named `plugin:pack` so it
  never shadows `npm pack`, which makes an npm tarball instead)
- `npx kardalum plugin publish`: builds, packs and submits the plugin to
  the marketplace for review. It reads the token from the
  `KARDALUM_PUBLISH_TOKEN` environment variable: in sh,
  `export KARDALUM_PUBLISH_TOKEN=<your token>`; in PowerShell,
  `$env:KARDALUM_PUBLISH_TOKEN = "<your token>"`

## Where to go from here

- `src/plugin.tsx` is your plugin's manifest: the default export a
  Kardalum host installs. Edit the example contribution to make it yours.
- `src/plugin.test.ts` is your starter test. Keep it green, and add cases
  for any contribution logic you write (hooks, serializers, etc.).
- Docs pages live in `docs/` and are declared in the manifest's `docs`;
  `npm run plugin:validate` says which pages your manifest requires.
- Keep `react`, `react-dom` and `@kardalum/plugin-sdk` in vite.config.ts's
  `shared` block: your views run against the HOST's copies at runtime.
- The plugin guide, the manifest reference and the CLI reference are at
  [docs.kardalum.com](https://docs.kardalum.com/v1/learn/build-a-plugin/).

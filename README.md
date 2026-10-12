# Kardalum Devkit

The plugin developer kit for [Kardalum](https://kardalum.com), the free
CMS: scaffold, validate, build and publish Kardalum plugins. Everything
runs from npm; no source checkout is needed.

The packages publish under these names in the next release; until then
the commands below print a reservation notice.

This repository is the official home for **plugin development questions
and bug reports**: open an [issue](../../issues) here.

## Start a plugin

```sh
npm create kardalum-plugin@latest my-plugin -- --name "My Plugin" --type section --id com.me.my-plugin
```

Leave out the flags to be asked for each one. Then, in `my-plugin`:

```sh
npm install
npm run sandbox           # a local Kardalum with your plugin installed
npm run plugin:validate   # the checks a plugin passes before it can be published
npx kardalum plugin publish
```

`publish` reads the token from the `KARDALUM_PUBLISH_TOKEN` environment
variable. Set it for the current shell first:

```sh
export KARDALUM_PUBLISH_TOKEN=<your token>      # sh, bash, zsh
```

```powershell
$env:KARDALUM_PUBLISH_TOKEN = "<your token>"    # PowerShell
```

Publishing submits the plugin for review on the marketplace at
<https://marketplace.kardalum.com>; create a developer account there and
generate a publish token first. Set the token in your own shell or CI
secret store, never in a repository.

The plugin guide, the manifest reference and the CLI reference are at
<https://docs.kardalum.com>.

## Example plugin

[`examples/hello-banner`](examples/hello-banner) is a complete plugin
scaffolded with `create-kardalum-plugin` (type `section`; its README
gives the full command). Every file is as generated except its README,
which was edited afterwards. Use it as a reference for the manifest's shape, the admin UI wiring and
the build output to expect.

## What lives where

| npm package | What it is |
|---|---|
| `create-kardalum-plugin` | The scaffolder |
| `kardalum` | The CLI: `kardalum plugin validate`, `pack` and `publish`, and the `kardalum dev` sandbox |
| `@kardalum/plugin-sdk` | The runtime SDK your plugin imports, with the host's components at `@kardalum/plugin-sdk/ui`, the theme tokens at `/tokens` and the icons at `/icons` (your admin UI matches the CMS automatically) |

This repository hosts the devkit's issue tracker; the code ships as the
npm packages above, licensed Apache-2.0. See
[CONTRIBUTING.md](CONTRIBUTING.md) to take part and
[SECURITY.md](SECURITY.md) to report a vulnerability.

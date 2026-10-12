import { type PluginManifest } from '@kardalum/plugin-sdk'
import { SectionView } from './views'

const plugin: PluginManifest = {
  id: 'com.example.hello-banner',
  name: 'Hello Banner',
  version: '0.1.0',
  type: 'section',
  description: 'Minimal example plugin: adds a hello banner admin section',
  author: 'Kardalum examples',
  license: 'MIT',
  cmsVersion: '^0.14.0',
  databaseCompatibility: {
    storageType: 'simple',
    supported: ['postgresql', 'mysql', 'sqlite'],
  },
  // Every action a contribution names must be declared here with a label;
  // the install screen shows these labels to the operator.
  actions: [
    { id: 'com.example.hello-banner.section.view', label: 'Open the Hello Banner section' },
    { id: 'com.example.hello-banner.status.view', label: 'View the Hello Banner status widget' },
    { id: 'com.example.hello-banner.tree.open', label: 'Open Hello Banner from the content tree' },
  ],
  // Pages shown on this plugin's docs page. The setup page is required
  // because the plugin declares documentTypes below; add a configuration
  // page if you declare settingsPages. `kardalum plugin validate` says
  // which pages the manifest requires.
  docs: [
    { role: 'overview', path: 'README.md', title: 'Hello Banner' },
    { role: 'setup', path: 'docs/setup.md', title: 'Setting up' },
  ],
  // A plugin's `type` above is a marketplace listing label: it decides
  // how this plugin is filed and filtered, never what it may contribute.
  // Declare whatever the plugin actually does, and the install screen,
  // marketplace review and the reference page all read it from here.
  contributions: {
    // A top-level section in the admin's app bar. Its view is the
    // section's landing page. `label` maps a language code to the text the app bar
    // shows; `en` is required, and the admin falls back to it for any
    // language the label does not carry. Add `de: '...'` and so on.
    adminSections: [
      {
        id: 'hello-banner',
        label: { en: 'Hello Banner' },
        icon: 'layout-grid',
        view: SectionView,
        action: 'com.example.hello-banner.section.view',
      },
    ],
    apiRoutes: [
      {
        method: 'GET',
        // Mounted under /api/plugins/com.example.hello-banner/… by the host, so two
        // plugins can never collide on a path.
        path: '/status',
        action: 'com.example.hello-banner.status.view',
        handler: () => ({ ok: true }),
      },
    ],
    // Any plugin may declare any contribution, so a section plugin can
    // add its own entry to the content tree's context menu. This is
    // usually how an editor gets from a node into the screen your
    // section owns.
    contentTreeActions: [
      {
        id: 'hello-banner-open',
        label: 'Open in Hello Banner',
        action: 'com.example.hello-banner.tree.open',
        onSelect: (nodeId: string) => {
          // Replace with whatever your section does with the node.
          console.log('Hello Banner: selected', nodeId)
        },
      },
    ],
    // Document types this plugin provisions at install (the server mints
    // ids). Remove this array entirely if your plugin doesn't need one.
    // The datatypeId below is the built-in Text data type's id
    // (packages/api-schemas/src/data-type-config.schema.ts).
    documentTypes: [
      {
        name: 'Example Item',
        icon: 'file',
        kind: 'page',
        fields: [{ id: 'title', name: 'Title', datatypeId: 'b1e00000-0000-4000-8000-000000000001' }],
        tabs: [],
        treeRules: { allowedAtRoot: true, allowedParentTypes: [], allowedChildTypes: [] },
      },
    ],
  },
}

export default plugin

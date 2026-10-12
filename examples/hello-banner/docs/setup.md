# Setting up Hello Banner

Hello Banner is scaffolded from the section starter. It adds an admin
section, one API route and a content tree action, and it provisions one
document type when it is installed.

This page exists because the plugin declares document types, and a plugin
that does must ship a setup page. Rewrite it for your own plugin before you
publish: say what yours installs and what an operator does first.

## What installing adds

- **Example Item**: a page type with a single Title field, placeable at the
  root of the content tree. This is the starter document type. Rename it, add
  fields and change its tree rules under `contributions.documentTypes` in
  `src/plugin.tsx`.
- A **Hello Banner** section in the admin, rendered by `SectionView` in
  `src/views.tsx`.
- A status route and an "Open in Hello Banner" entry in the content tree's
  context menu.

## First steps

1. Activate the plugin in the installed plugins view.
2. Create an **Example Item** from the content tree.
3. Open the **Hello Banner** section from the admin menu.

## If something does not appear

- **No section in the admin**: the plugin is not active, or your role does
  not include the "Open the Hello Banner section" action.
- **No Example Item in the create menu**: the install did not finish. Read the
  error the install screen shows.

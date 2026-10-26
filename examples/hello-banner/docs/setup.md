# Setting up Hello Banner

This page covers what installing Hello Banner adds to your site and what
to do first.

## What installing adds

- **Example Item**: a page type with a single Title field, which can be
  created at the root of the content tree.
- A **Hello Banner** section in the admin menu, for roles that hold the
  "Open the Hello Banner section" action.
- A status route, `GET /api/plugins/com.example.hello-banner/status`, for roles that hold
  the "Read the Hello Banner status" action.

## First steps

1. Activate the plugin in the installed plugins view.
2. Create an **Example Item** from the content tree.
3. Open the **Hello Banner** section from the admin menu.

## If something does not appear

- **No section in the admin**: the plugin is not active, or your role does
  not include the "Open the Hello Banner section" action.
- **No Example Item in the create menu**: the install did not finish. Read the
  error the install screen shows.

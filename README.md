# RETTER Berlin | Public frontend

Editable static working copy of the public website [berlin-retter.de](https://berlin-retter.de/), exported December 20, 2026. Includes 81 rendered pages (DE, RU and EN), public styles and scripts, images, and the client-side price calculator. This is not a full October CMS export.

## Run locally

From the repository root:

```sh
python -m http.server 8760 --bind 127.0.0.1 --directory site
```

Open <http://127.0.0.1:8760/>. Serve `site/` at the root of the local test origin; the snapshot uses root-relative asset paths.

The production site and DNS are not connected to this repo. No database, credentials, CMS configuration, customer records, form backend or SEO-office data are included. Preview forms do not send data. Production appointment and contact submissions require the live platform. Ten image URLs already returned 404 during the export; those old assets could not be copied.

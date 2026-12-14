# DOCXT

DOCXT is a browser-local document operations workspace for receiving, reviewing, approving and tracking business records.

## Run

```bash
npm ci --include=dev
npm run dev
```

Open the local URL printed by Vite. `npm run build` runs TypeScript checks and creates a production bundle. No server, API key, account or environment variables are required.

## Workflow

Import a sample invoice in the Inbox. The demo generates and reads its own synthetic PDF in the browser. It does not accept personal files. Review and correct extracted fields in the Processing Workspace. Validation checks required fields, dates, duplicate supplier document numbers, financial totals, expired certificates and purchase-order references where required. Submit valid records for approval, then approve, reject with a reason or request correction. Approved metadata can be exported from Reports as CSV or JSON.

The app includes a searchable library, configurable templates, expiration and renewal tracking, activity history, reporting and preferences. Files are stored in browser IndexedDB; document records, templates and preferences are stored in `localStorage`. Data belongs to the current browser profile and is not synchronized or backed up elsewhere. Clearing browser site data removes it. Export records before clearing site data if needed.

## Seeded records and limitations

The first run loads 40 **synthetic** records for fictional Industria Vela S.r.l., with fictional suppliers and employees. Eight readable PDFs are generated locally and saved to IndexedDB. The remaining seed records are metadata records and do not have original files. All email addresses use the reserved `.test` domain.

Extraction is rule-based and works on selectable text. It does not perform OCR or use AI. Scanned PDFs and images can be previewed, then entered manually. Some PDF layouts or unfamiliar labels may not extract correctly; reviewers should compare values with the original document. Data and validations are illustrative operational workflows, not a substitute for accounting or legal review.

## Interface languages

Choose the language in the header or in Settings. Both controls use the same browser preference. The available languages are English, Italian, French, Portuguese, Spanish, German, Dutch, Simplified Chinese, Japanese, Russian, Filipino and Swedish.

The app loads dictionaries from `src/locales/` on demand. Keep field values, record identifiers and storage keys stable when editing labels. Review the machine-translated copy with native speakers before public release.

## Local deployment check

Use the Node release in `.node-version`. Run `npm ci --include=dev`, `npm run build` and `npx wrangler dev --local` to check the static assets in `dist/` with Cloudflare response headers. The Worker name is `ec-docxt`. No runtime credentials are required.

# VIIX website

Follows VIIX Brand Kit v1 (December 2026). Static HTML, one stylesheet, one script, one serverless function.

## Changing a page

1. Edit the words or layout in `site-src/`. `layout.cjs` holds the header and footer, `home.cjs` the homepage, `clients.cjs` the client list, `pages.cjs` everything else.
2. Run `node scripts/build.cjs`. It writes the HTML pages and `sitemap.xml`. Commit both the source and the output, because Vercel serves the output without a build step.
3. Run `node scripts/verify-site.cjs` and `node scripts/test-contact-validation.cjs`.

To look at the site locally: `python3 scripts/preview.py`, then open http://127.0.0.1:8765. It does not run the enquiry form's function or the redirects.

## Rules

- Deep ink ground, white, and one bright colour. Lime is VIIX Solutions, sky is VIIX Schools, blue is VIIX Manufacturing. `data-brand` on `<body>` sets it.
- Bright colours are solid blocks, never thin lines or letters on white.
- The 14 degree angle belongs to the lever. Use it for the load, not as decoration.
- The one movement is the lift: once when the homepage opens, then only when someone chooses an industry.
- Archivo for headings, Public Sans for text. Sentence case.
- Say only what a product does today. VIIX Manufacturing is described as in development.
- No stock photographs.

## Enquiry form

`/contact` posts to `/api/contact`, which sends through Resend. Links such as `/contact?about=custom` choose the subject. `lib/server/spam-check.js` stops advertising and tells the sender so; after changing it, run `node scripts/test-spam-check.cjs`. See `DEPLOYMENT_CHECKLIST.md`.

## VIIX, the website assistant

- `js/assistant-answers.js` holds every answer. `js/assistant.js` is the panel. There is no AI, server or stored conversation behind it.
- The answers file is public, so its rule is simple: if you would not print it in a brochure, leave it out.
- After changing an answer, run `node scripts/test-assistant.cjs`. It checks sample questions, links and a list of internal names.

## Old addresses

`vercel.json` redirects every page of the previous site. The regional pages use temporary redirects so they can return.

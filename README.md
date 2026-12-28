# Intel-Bridge Education

Website and CMS in one Next.js app, using [Payload](https://payloadcms.com).

## Run it locally

Needs Node 20.9 or newer.

```bash
npm install
cp .env.example .env     # then set PAYLOAD_SECRET (openssl rand -hex 32)
npm run setup            # creates the database and fills it with the original page's content
npm run dev
```

Open http://localhost:3000 for the site and http://localhost:3000/admin for the CMS.
The first person to open `/admin` creates the first admin account, so do that straight after deploying.

## What is editable

| In the admin | What it is |
| --- | --- |
| Destinations | The nine countries, their order and their route on the map |
| Schools | Every school, with an optional city and website |
| School collections | Titled groups of schools within a destination, such as "Top-up degrees" |
| Forms | The form builder. Each form gets a page at `/forms/its-slug` |
| Submissions | What visitors sent |
| Homepage, Site settings, Services, Students, Offices | The rest of the page |

The homepage form is chosen under Homepage > Form.

## Emails

Submissions are always saved. To email them too, fill in the `SMTP_*` settings in `.env`.
The counseling form is set up to notify info@ibe-edu.com; change that on the form under Emails.

## Changing the schema

```bash
npm run migrate:create -- name-of-change
npm run migrate
npm run generate:types
```

## Deploying

This needs a Node host; GitHub Pages only serves static files. Run `npm run build`, `npm run migrate`, then `npm start`.
`DATABASE_URL` must point somewhere that lasts: a file on a persistent disk, or a hosted libSQL/Turso database.
On hosts without a persistent disk, such as Vercel, use the hosted option.

## Tests

```bash
npm run build
npx playwright install chromium
npm run test:e2e         # uses its own throwaway database
```

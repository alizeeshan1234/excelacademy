# Excel Academy website

Website for Excel Teachers Training Institute, Hyderabad. Built with Next.js.

## Run it on this computer

```bash
npm install
npm run dev
```

Open http://localhost:3000. The admin area is at http://localhost:3000/admin and the
password is the `ADMIN_PASSWORD` value in `.env.local`.

## What the admin area does

- **Enquiries**: every enquiry, admission form and workshop request, with call and WhatsApp buttons and a spreadsheet download.
- **Videos**: upload short videos; they appear on the home page and the Videos page.
- **Photos**: upload photos into albums for the Gallery page.
- **Reviews**: add or remove student reviews, and see whether Google reviews are connected.
- **Settings**: the announcement bar, phone, WhatsApp, email and social links.

## Settings file (`.env.local`)

See `.env.example`. Live Google reviews need `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID`.

## Where things are stored

Uploads and enquiries are saved in the `data/` folder next to the code (`src/lib/store.ts`).
That works on this computer and on any server with a permanent disk. Hosts without a
permanent disk, such as Vercel, need `src/lib/store.ts` and the upload route pointed at
hosted storage before going live.

Course text lives in `src/content/courses.ts`.

# 8am

Marketing website for the 8am institution platform.

## Requirements

- Node.js 20 or later
- npm

## Setup

```bash
npm install
npm run dev
```

The local site runs at [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Node.js test suite |

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used by metadata, sitemap, and robots |

If `NEXT_PUBLIC_SITE_URL` is unset, the site falls back to `https://www.the8am.in`.

## Main routes

- `/` Home
- `/institutions` Institutions
- `/parents` Parents
- `/features` Features
- `/features/[group]` Module pages
- `/company` About
- `/contact` Contact
- `/demo` Demo request
- `/privacy` Privacy Policy
- `/terms` Terms and Conditions

`/schools` redirects to `/institutions`.

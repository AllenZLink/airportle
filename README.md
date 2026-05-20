# Airportle

Airportle is a daily browser puzzle game where players guess a three-letter IATA airport code in six tries. It uses familiar Wordle-style color feedback, local browser storage for statistics, and static content pages for SEO and site information.

Live site: [Airportle](https://www.airportle.net)

## Tech Stack

- SvelteKit
- TypeScript
- Static prerendering with `@sveltejs/adapter-static`
- JSON-based editable page content
- Deferred airport data loading from `static/airports.json`

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The app will be available at:

```text
http://localhost:5173/
```

## Check and Build

Run type and Svelte checks:

```bash
npm run check
```

Build the static site:

```bash
npm run build
```

The generated static files are written to:

```text
build/
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

This project builds to a fully static site. Deploy the contents of the `build/` directory to any static hosting provider, such as:

- Cloudflare Pages
- Netlify
- Vercel static output
- GitHub Pages
- Any standard static web server

Recommended build settings:

```text
Build command: npm run build
Output directory: build
```

## Content Editing

Editable page copy is stored in JSON files under:

```text
src/lib/content/
```

Each page has its own JSON file, including metadata such as title, description, update date, and H1 text.

## Static Assets

Important static files live in:

```text
static/
```

This includes favicons, `robots.txt`, `sitemap.xml`, and the airport data file.

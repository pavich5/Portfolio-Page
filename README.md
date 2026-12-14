# Antonio Pavic — Portfolio

A responsive React and TypeScript portfolio with a warm neutral palette, lime accents, light and dark themes, and a custom SVG hero illustration.

## Development

```sh
npm install
npm run dev
```

Vite runs the local preview at `http://localhost:3000`.

```sh
npm run build
```

The production website is generated in `dist/` and can be hosted on any static hosting service. The Vite build renders the React app to HTML using `src/entry-server.tsx`. The browser hydrates this markup to enable the interactive controls.

## Search and sharing

- `index.html` contains the canonical URL, social preview and linked WebSite, ProfilePage and Person structured data. Keep the site name consistent with the visible name in the header and introduction.
- `public/robots.txt` points to `public/sitemap.xml`. The portfolio has one canonical URL. Its section links are anchors on that page.
- Keep `public/llms.txt` in sync with the public portfolio. When changing domains, update all four files together.
- To check the production HTML, run `npm run build` and `npx vite preview`. Reload with JavaScript disabled and confirm both project groups, the CV and contact links remain available.

## Content and design

- `src/data/portfolio.ts` contains the personal and work project lists, experience, and skills.
- `src/components/Projects.tsx` displays one project list at a time. The Personal projects tab opens by default. Select Work to see team contributions.
- `src/index.css` contains the design tokens, layouts, responsive styles, and reduced-motion support.
- `public/assets/antonio-pavic-cv.pdf` is the downloadable résumé.
- Project images have 720px and 1440px WebP variants, selected responsively. Original artwork is preserved.
- The site preloads the WOFF2 version of Manrope. The source TTF and SIL Open Font License are in `public/fonts/`.

The contact section opens the visitor’s email app or copies the email address. It does not require a backend or claim that a message has been sent.

The color theme follows the visitor’s system appearance and updates when that setting changes. The header toggle switches themes temporarily; reloading returns to the system setting.

## Browser verification

Check layouts from 320px to 1440px wide. Verify mobile navigation, Escape dismissal, project tabs and expanded details, system appearance changes, manual theme switching, email copying, and asset loading. With a project tab focused, use the left and right arrow keys to switch between lists.

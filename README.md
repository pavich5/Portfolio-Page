# Antonio Pavic — Portfolio

A single scrolling React and TypeScript portfolio with light and dark themes, an introduction, a photo strip, professional and personal projects, skills and contact details.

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
- `src/components/Experience.tsx` shows work projects beside employment and education. `src/components/Projects.tsx` lists personal projects and provides the shared inline disclosures. Both groups are readable without JavaScript.
- `src/components/Hero.tsx` contains the introduction and photo gallery. The five gallery photos are in `public/photos/`. The local `photo-originals/` folder is excluded from Git and the production build.
- `src/index.css` contains the design tokens, layouts, responsive styles, and reduced-motion support.
- `public/assets/antonio-pavic-cv.pdf` is the downloadable résumé.
- Project images have 720px and 1440px WebP variants, selected responsively. Original artwork is preserved.
- The site preloads the WOFF2 version of Manrope. The source TTF and SIL Open Font License are in `public/fonts/`.

The contact section opens the visitor’s email app or copies the email address. It does not require a backend or claim that a message has been sent.

The portfolio opens in dark mode regardless of the device’s appearance. The header toggle switches themes until the page reloads.

## Browser verification

Check layouts from 320px to 1440px wide. Verify mobile navigation, Escape dismissal, section anchors and expanded details, email copying, and asset loading. Focus a project summary and press Enter or Space to open or close it.

With the device set to light mode, verify that the page opens dark. Switch to light mode using the header toggle, change the device appearance, and confirm the page stays light. Reload and confirm it opens dark again.

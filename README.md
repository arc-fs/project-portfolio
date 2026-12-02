# CagLo — Angelo Caguiat's portfolio

A single-page developer portfolio, built one section at a time.
Stack: React, TypeScript, Vite, Tailwind CSS v4 and Lucide React icons.
visit at https://caglo.vercel.app/
## Run it

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # type-check + production build into dist/
npm run lint     # oxlint
```

## Where things live

```
index.html                 page shell; applies the saved theme before first paint
src/
├── App.tsx                assembles the page top to bottom
├── index.css              Tailwind, theme tokens (stage, ink, muted, line, accent, gold, fonts), focus ring, custom CSS
├── data/profile.ts        content: name, role, intro, portrait path, coin traits
├── data/about.ts          content: About heading, intro, one story per trait
├── data/projects.ts       content: Basilience and CagLo (gallery teaser, details, stack, images)
├── data/contact.ts        content: Contact heading, intro, links
├── sections/              page sections; each has an id (Hero → id="hero", About → id="about", Projects → id="projects", Contact → id="contact")
└── components/            everything else (Nav, Footer, CoinIntro, Coin, TraitCoin, FloatingCoin, Lightbox, ProjectDialog, BasilienceDetails, CagLoDetails)
public/images/             portrait, project images
```

- **Changing text or adding a coin trait** → edit `src/data/profile.ts` only.
- **Adding a section** → new file in `src/sections/`, then add it to `App.tsx`.

## How the main pieces work

- **Coin** (`components/Coin.tsx`) — one number, `step`, counts clicks. Each click rotates the coin
  another 180° with CSS. Even steps show the portrait, odd steps show the next trait.
- **Floating coin** (`components/FloatingCoin.tsx`) — appears once the hero is mostly off screen
  (IntersectionObserver) and links to `#top`. It always shows the portrait.
- **Theme** — a `dark` class on `<html>`. `index.html` sets it on load from `localStorage`
  (or the OS setting); the toggle in `Nav.tsx` flips it and saves it. Components use Tailwind `dark:` classes.

## Styling rules

- Tailwind for layout, spacing, responsive design, colours and typography.
- Custom CSS (in `index.css`) only for bespoke effects such as the coin's 3D flip and metal look.
- A colour or value used in more than one place becomes a token or shared class, not a copy.
- Every interactive element must work with the keyboard, have an accessible label and respect
  reduced-motion. Focus rings come from one global rule, so new elements get them automatically.

# BoostHer

The website for **BoostHer**, Boost Turku's concept that brings more women and minorities into entrepreneurship and the startup ecosystem. Live at **https://boosther.boostturku.com**.

A one-page site built with Next.js 16, React 19, Tailwind CSS v4 and TypeScript. Upcoming and recent BoostHer events are pulled from Boost Turku's [lu.ma calendar](https://lu.ma/boost).

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

No environment variables are needed.

## Where things are

```
src/app/            layout (fonts, theme, metadata), the page, favicon, robots and sitemap
src/components/     Header, Footer, the page sections (Sections.tsx) and shared UI (ui.tsx)
src/content/        all copy, photos, FAQ and partner logos (boosther.ts)
src/lib/            lu.ma events, dates, theme switch
public/images/      logo (colour, dark mode, white), partner logos, event photos
```

To change text, photos or the FAQ, edit `src/content/boosther.ts`. BoostHer events are picked from the Boost calendar by name: anything matching `boosther`, `female founder` or `women in tech` (see `eventMatch` in the same file).

## Brand

From the BoostHer brand guidelines. Colours are defined as tokens in `src/app/globals.css`, with a dark version for the theme switch (light is the default).

| Token | Light | Used for |
|---|---|---|
| `red` / `accent` | `#C4161C` | Buttons, accent words, labels |
| `ink` / `navy` | `#0E2D73` | Text, the navy band |
| `rosa` | `#FFDBDC` | Header and pink bands |
| `dusty` | `#DFBABB` | The disc behind the header photos |
| `gray` | `#E9E6E6` | Gray band |
| `beige` | `#F5E8D9` | Events band |
| `wine` | `#4D080A` | Quote band and footer |

Fonts: **Playfair Display** for headings, **Source Serif 4** for body text and **Montserrat** for small caps labels. The header navigation uses Boost Turku's **Instrument Sans** (and **Bricolage Grotesque** in the phone menu) so the two sites feel related. The script "Her" only appears in the logo artwork.

## Deploy

Deployed on Vercel from `main`, no settings needed. To connect the domain, add `boosther.boostturku.com` in the Vercel project's Domains settings. Its DNS already points to Vercel (`CNAME boosther → cname.vercel-dns.com`), so if the domain is still attached to the old BoostHer project on Vercel, remove it there first and Vercel will move it over.

## To do

- Add the BoostHer team section once the new team is set.
- Add the BoostHer LinkedIn page to the join section.

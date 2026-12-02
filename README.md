# Back Door Meats: demo site

A private demo for a sales pitch to Back Door Meats (Hollister, MO). **Not their official site.**
Astro (static output) with plain CSS, deployed to Cloudflare Pages.

> ⚠️ The photos in `src/assets/photos/` are temporary stand-ins from Google reviews and are **not licensed**.
> This repo must stay **private**, and the deployment must sit behind Cloudflare Access.

## Run it

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview
```

## Where things live

| What | File |
|---|---|
| Name, address, phone, hours, links, menu items | `src/content/site.json` |
| Photos and their alt text (one per slot) | `src/assets/photos/index.ts` |
| Colors, type, buttons | `src/styles/global.css` |
| Sections | `src/components/*.astro` |
| Live Open/Closed pill | `src/components/StatusPill.astro` |

- **Swap a photo:** replace the file in `src/assets/photos/` (or change its import in `index.ts`) and update its alt text.
- **Fill a placeholder:** in `index.ts`, set `insideFriends` or `insideWork` to `{ src, alt }`.
- **Change hours:** edit `hours` (drives the live pill) and `hoursSummary` (the text shown) in `site.json`.
- **Change the menu:** edit `menu` in `site.json`. Each item is `{ name, price, description? }`.

## Owner to confirm

- Hours: Tue–Sat 10am–4pm (one listing says 5pm).
- Menu items and prices (taken from the Toast menu).
- Wi-Fi and outlets, before the "quiet place to work" card mentions them.

## Deploy

1. Make the GitHub repo **private** first, then push.
2. Cloudflare → Workers & Pages → Create → Pages → Connect to Git. Preset: Astro. Build command `npm run build`, output directory `dist`.
3. In the Pages project, add the custom domain (e.g. `backdoormeats.carterbhorton.com`) from the Pages screen so Cloudflare creates the DNS record.
4. Zero Trust → Access → Applications → add a self-hosted app for that hostname, allowing only approved emails (one-time PIN). Cover the `*.pages.dev` URL too, or turn off public preview access.

`noindex` is set in the page head and `public/robots.txt` disallows everything. There is no analytics or tracking.

## Before this is ever public

- Replace every photo with the owner's or Carter's own, and remove "Photos are temporary stand-ins" from the footer.
- If the owner signs on: point `eatbackdoormeats.com` here, then remove Cloudflare Access, `noindex`, `robots.txt` and the demo footer.

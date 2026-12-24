# CV Mufflers website

Home page for CV Auto Repair, 5300 S Western Ave, Chicago. English at `/`, Spanish at `/es/`.
React 19, TypeScript and React Router, built to static files. No database, CMS or form.

## Run it

Needs Node 22.22 or newer.

    npm ci
    npm run dev            # http://localhost:5173
    npm run build          # type check, then build to build/client/ in preview mode
    npm run preview        # serve the build the way Cloudflare Pages does
    npm run check:launch   # fails until the owner has confirmed everything

## Preview and live

Builds are in preview mode by default. A preview shows a "Design preview" bar on every page and tells search engines not to list the site.

`npm run build:live` runs the launch check, then builds without the bar and adds the sitemap and the search listing data.

## Change something

| What | Where |
| --- | --- |
| Phone, address, hours, prices, review counts, review quotes | `app/data/shop.ts` (updates both languages) |
| Wording | `app/data/copy.ts` |
| Web address | `app/data/site.ts` |
| Colors, type sizes, layout, motion | `app/styles/global.css` |
| The exhaust drawing | `app/components/ExhaustPart.tsx` |
| Photos | `app/assets/` |

Yellow is for the fence prices, the exhaust part names and the big call button. Gold is for the review stars.

## Deploy to Cloudflare Pages

    npx wrangler login
    npm run deploy:preview   # hidden from search engines, with the "Design preview" bar
    npm run deploy:live      # the real site

Both upload to the `cv-auto-repair` project: https://cv-auto-repair.pages.dev. Pushing to GitHub does not deploy.

- `deploy:live` runs the launch check first and refuses to publish a build that is hidden from search engines.
- `deploy:preview` never replaces the live site. After launch it publishes to https://preview.cv-auto-repair.pages.dev instead.
- Add `-- --dry-run` to either one to build and check without publishing.

After launch, use `deploy:live` for every change, including a price.
To record call, directions and language taps on the live site, set `VITE_GA_ID` to the GA4 measurement ID (see `.env.example`).

## Before launch

1. Get the owner's approval for each price, the "100% guaranteed" emission test claim, the review counts and the four quotes. Then set `confirmed: true` for each in `app/data/shop.ts`. The prices and the claim come from an undated photo of the fence banners.
2. Confirm the owner controls cvmufflers.com and has renewed it. Registration ends January 6, 2027. If the address changes, update `app/data/site.ts`.
3. Replace the shop's Google photos with originals, used with permission. Get the welder's permission for the flex pipe photo too. The sign photo shows the banner prices, so replace it if they have changed.
4. Replace the typed name in the header, and `public/favicon.svg`, with the owner's logo.
5. Have a fluent Spanish speaker review the copy.
6. Remove the forward from cvmufflers.com to cvautorepair.com.

The Barlow fonts are self-hosted under the SIL Open Font License (`public/fonts/OFL.txt`).

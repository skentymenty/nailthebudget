# Nail the Budget

Home improvement cost calculators and guides for US homeowners. Built with [Astro](https://astro.build), deployed as a static site.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploy (Cloudflare Pages)

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick this repo.
2. Framework preset: **Astro**. Build command `npm run build`, output directory `dist`.
3. Add the custom domain `nailthebudget.com` under the project's Custom domains tab.

## Structure

- `src/pages/calculators/` – one page per calculator (logic in the page's `<script>`)
- `src/lib/tools.ts` – calculator list shown on the homepage; flip `live: true` when a new one ships
- `src/styles/global.css` – design tokens and shared styles
- `.ad-slot` elements reserve space for ads so they don't shift the layout once AdSense is live

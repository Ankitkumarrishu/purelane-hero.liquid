# Purelane on Dawn — build notes

## Dev store setup

1. Create a Partner development store with **Dawn** installed.
2. Push this theme: `shopify theme push` (requires [Shopify CLI](https://shopify.dev/docs/api/shopify-cli)).
3. Import products from [`docs/products-seed.csv`](docs/products-seed.csv) via **Products → Import**.
4. Create product metafields per [`docs/metafields.md`](docs/metafields.md).
5. Assign metafields on seed products (examples below).
6. In **Online Store → Themes → Customize**, wire section pickers:
   - **Purelane shop grid** → collection `All` (or a `Bestsellers` collection containing the 8+ SKUs).
   - **Purelane hero** slides → assign products + price products for each tier slide.
   - **Purelane combos** → add combo blocks linked to combo products + stack product lists.
   - **Purelane bundles** → link each tier block to `bundle-any-2`, `bundle-any-3`, `bundle-any-5` products.

### Suggested metafield values after import

| Handle | badge_label | silhouette |
|--------|-------------|------------|
| tap-cleaner-limescale-remover | Best seller | tap |
| kitchen-cleaner-foaming | Best seller | kitchen |
| copper-bronze-brass-cleaner | Top rated | metal |
| washing-machine-cleaner-descaler | New | wm |
| floor-cleaner-herbal | | floor |
| laundry-detergent-non-toxic | | laundry |
| liquid-handwash-hydrating | | handwash |
| toilet-cleaner-non-toxic | | toilet |
| dishwash-liquid-gel | | dish |
| tap-cleaner-no-image | | tap |
| ultra-concentrated-plant-based-... | New | kitchen |

Set **toilet-cleaner-non-toxic** inventory to 0 for the sold-out QA case. Leave **tap-cleaner-no-image** without a featured image.

## What we flagged in the original HTML

- **148 KB single file** with duplicated review markup for the marquee loop, inline base64 SVG product art, and repeated water SVG paths — fine for a prototype, not for production.
- **Global `* { margin:0; padding:0 }` reset** and `body` styles would break Dawn header/cart; scoped under `.purelane-home` / `.purelane-main` instead.
- **Hardcoded ₹ prices and review counts** throughout; moved to Shopify products, variants, compare-at prices, and section blocks.
- **`<button>` add-to-cart with no form** — replaced with real cart POST forms using variant IDs.
- **Scroll scene logic** used `[data-scene]` as zone index but prototype comments conflated it with depth; preserved prototype behaviour (sections declare scene zone 1–4).
- **Invalid HTML** in places (e.g. nested interactive elements); cards use a single overlay link + elevated CTA z-index.
- **Performance**: large inline CSS variables for product silhouettes kept in one cached asset; real product images preferred when uploaded. Google Fonts loaded with `display=swap` on index only.

## Production changes vs prototype markup

| Area | Change | Why |
|------|--------|-----|
| CSS scope | `.purelane-home` body class + `.purelane-main` wrapper | Avoid breaking Dawn globally |
| Product images | `featured_media` with silhouette metafield fallback | Real catalog data + no-image QA case |
| Prices | Liquid `money` filters from variant prices | Merchant-controlled in Admin |
| Reviews | Section blocks (+ optional review metafields later) | Editable without deploys |
| Combos | Product + `product_list` block settings | Real bundle SKUs + stack visuals |
| Bundles | Tier blocks linked to bundle products | Prices from Shopify |
| JS | `shopify:section:load` re-init, single scroll binding | Theme editor safe |
| A11y | `prefers-reduced-motion`, focus-visible, aria on hero tabs | Assignment bar |

## Reusable pieces

- `snippets/purelane-product-visual.liquid` — image or silhouette
- `snippets/purelane-product-card.liquid` — shop shelf card
- `snippets/purelane-combo-card.liquid` — combo rail card
- `snippets/purelane-review-card.liquid` — review marquee card
- `snippets/purelane-price-row.liquid` — card / combo / tier / hero tag pricing
- `snippets/purelane-icons.liquid` — shared SVGs

## With more time

- Bonus sections from the prototype (ingredients, pillars, proof, nav, ticker, sticky CTA).
- Native **Shopify Bundles** or a bundle-builder app for true mix-and-match cart logic instead of standalone bundle SKUs.
- Metaobject-driven reviews shared across PDP and homepage.
- Header group styled as prototype navpill while keeping Dawn cart drawer.
- Critical CSS split + self-hosted fonts for tighter LCP.
- Visual regression tests at 375 / 768 / 1180 px.

## AI workflow notes

- **Delegated to agent**: HTML → section inventory, CSS extraction, snippet boundaries, metafield strategy, seed catalog CSV, index template JSON.
- **Where AI failed**: Could not push to a live dev store or create GitHub remote without Shopify CLI / `gh` on this machine — theme code is complete locally; store URL/password need your Partner login.
- **Would systematise for ×20**: (1) section scaffold script from annotated HTML, (2) checklist for metafield + CSV seed per brand vertical, (3) Playwright visual diff against prototype file, (4) Theme Check in CI on every commit.

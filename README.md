# Purelane homepage — Dawn theme extension

Production Shopify sections for the [Purelane prototype homepage](https://github.com/), built on stock **Dawn**.

## Sections (required)

| Section | File | Prototype anchor |
|---------|------|------------------|
| Hero | `sections/purelane-hero.liquid` | `section.hero` |
| Shop grid | `sections/purelane-shop.liquid` | `#shop` |
| Best-selling combos | `sections/purelane-combos.liquid` | `#combos` |
| Bundles | `sections/purelane-bundles.liquid` | `#bundles` |
| Reviews rail | `sections/purelane-reviews.liquid` | `#reviews` |

Shared assets: `assets/purelane-home.css`, `assets/purelane-home.js`, `snippets/purelane-atmosphere.liquid`.

## Quick start

```bash
cd purelane-shopify
shopify theme dev    # Partner store required
```

See **[BUILD_NOTES.md](BUILD_NOTES.md)** for metafield setup, product import, and submission checklist.

## Product seed

Import [`docs/products-seed.csv`](docs/products-seed.csv) (8+ SKUs including sold out, no image, long title).

## License

Dawn base theme: [Shopify MIT License](LICENSE.md). Purelane section code: same assignment repo license as agreed with reviewer.

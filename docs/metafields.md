# Purelane product metafields

Create these under **Settings → Custom data → Products** in Shopify Admin, or import via Shopify CLI / GraphQL.

| Namespace | Key | Type | Purpose |
|-----------|-----|------|---------|
| `custom` | `badge_label` | Single line text | Card pill: Best seller, New, Top rated |
| `custom` | `silhouette` | Single line text | Prototype fallback art class: `kitchen`, `tap`, `dish`, `laundry`, `floor`, `toilet`, `handwash`, `metal`, `wm`, `eraser`, `kbtl`, `tbtl`, `mbtl`, `combo2` |
| `custom` | `rating` | Decimal | Optional star rating fallback if Reviews app metafields absent |
| `custom` | `review_count` | Integer | Optional review count fallback |

## Silhouette values

Used when a product has no featured image. Must match CSS classes in `assets/purelane-home.css` (`p-kitchen`, `p-tap`, etc.).

## Reviews

The theme reads native Shopify Product Reviews metafields when present:

- `product.metafields.reviews.rating`
- `product.metafields.reviews.rating_count`

Section blocks in **Purelane reviews rail** are the primary merchant-editable review source on the homepage.

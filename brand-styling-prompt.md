# CL 2026 Brand Styling Prompt

## Reusable Prompt

```markdown
Style this web page using the CL 2026 brand colour palette and typography system below. Follow every colour value, contrast rule, and typographic pairing strictly.

### 1. Typography
Load both fonts from Google Fonts:
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,400..700;1,400..700&family=Hanuman:wght@400;700;900&display=swap" rel="stylesheet" />
```
- **Headlines & Display Copy**: `"Hanuman", Georgia, serif`
  - Use for `h1`, `h2`, `h3`, hero headlines, brand wordmarks, and featured pull quotes.
  - Hanuman ships in weights `400`, `700`, and `900` (avoid `600` to prevent faux bolding; prefer `700` for headings and `400` or `700` for display quotes).
  - Use comfortable line-height (`1.22`-`1.28` for headlines, `1.44` for quotes).
- **Body Copy & UI Controls**: `"Figtree", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
  - Use for paragraphs, navigation, buttons, form inputs, labels, badges, metadata, and footers.
  - Use weights `400` (body), `500`-`600` (UI controls and tabs), and `700` (eyebrows, pills, uppercase micro-labels).

### 2. CL 2026 Colour Palette

#### Primary Brand Dark
- **Midnight Navy**: `#10192a` - Primary dark anchor for headers, primary headings/text, dark highlights, and toast notifications. Pair with `#ffffff` text and `#ffcd00` accents.

#### Neutrals
- **Pure White**: `#ffffff` - Primary card and surface background; text on dark colours.
- **Light Grey**: `#f2f2f2` - Page background canvas and soft secondary surfaces.
- **Mid Grey**: `#a7a9ab` - Dividers, borders, connector lines, muted icons, and subtle secondary text on `#10192a` dark surfaces. **Do not** use `#a7a9ab` for body text on white or `#f2f2f2` backgrounds (insufficient contrast).
- **Charcoal**: `#424143` - Secondary body copy, descriptions, and neutral UI labels on light backgrounds.

#### Yellows & Oranges (Warm Highlights & Callouts)
> **Contrast rule:** Always use `#10192a` dark text on all four yellow/orange swatches - never white text.
- **Bright Yellow**: `#ffcd00` - Signature brand highlight stripe, logo mark on navy headers, active focus ring on dark surfaces.
- **Golden Amber**: `#ffad00` - Hover state for bright yellow elements; secondary warm highlight.
- **Marigold**: `#f7a708` - Warm callout borders and warning accents.
- **Vibrant Orange**: `#f78607` - Energetic accent bars, mid-level status indicators, and callout borders.

#### Purples (Primary Interactive Accent)
> **Contrast rule:** Always pair with `#ffffff` text.
- **Brand Purple**: `#712784` - Primary buttons, active badges, interactive hover borders, highlighted paths, and focus rings on light surfaces.
- **Deep Purple**: `#4d1b5a` - Hover state for Brand Purple buttons and controls.
- **Plum Purple**: `#5c2570` - Secondary purple accent or gradient stop.
- **Dark Aubergine**: `#391746` - Active/pressed dark purple state or deep editorial accent.

#### Reds (Alerts, Boundaries & High-Priority States)
> **Contrast rule:** Always pair with `#ffffff` text.
- **Bright Red**: `#e31019` - Vivid alert indicator and bold accent fills.
- **Crimson Red**: `#b80d15` - Hover state for red actions and strong category badges.
- **Rich Red**: `#c31718` - Accessible red for text, category borders, and destructive or high-severity badges on light surfaces.
- **Deep Red**: `#971212` - Dark pressed state or deep crimson accent.

#### Blues (Informational, Links & Secondary Category Accents)
> **Contrast rule:** Pair `#1073a4`, `#0076af`, and `#005985` with `#ffffff` text. Reserve `#0e91cf` for borders, soft background tints, icons, or large display text (or pair with `#10192a` text for small labels).
- **Bright Cerulean Blue**: `#0e91cf` - Subtle ambient background tint, bright accent borders, and data visual highlights.
- **Ocean Blue**: `#1073a4` - Accessible secondary interactive blue.
- **Azure Blue**: `#0076af` - Primary informational category accent, links, and badges.
- **Deep Navy Blue**: `#005985` - Hover/pressed state for blue controls.

### 3. Starter CSS Custom Properties
```css
:root {
  /* CL 2026 Raw Palette */
  --cl-navy: #10192a;
  --cl-white: #ffffff;
  --cl-grey-light: #f2f2f2;
  --cl-grey-mid: #a7a9ab;
  --cl-charcoal: #424143;

  --cl-yellow: #ffcd00;
  --cl-amber: #ffad00;
  --cl-marigold: #f7a708;
  --cl-orange: #f78607;

  --cl-purple: #712784;
  --cl-purple-deep: #4d1b5a;
  --cl-purple-plum: #5c2570;
  --cl-purple-dark: #391746;

  --cl-red-bright: #e31019;
  --cl-red-crimson: #b80d15;
  --cl-red-rich: #c31718;
  --cl-red-deep: #971212;

  --cl-blue-bright: #0e91cf;
  --cl-blue-ocean: #1073a4;
  --cl-blue-azure: #0076af;
  --cl-blue-deep: #005985;

  /* Semantic Tokens */
  --bg-page: var(--cl-grey-light);
  --surface-card: var(--cl-white);
  --text-primary: var(--cl-navy);
  --text-secondary: var(--cl-charcoal);
  --text-muted: #5b5c5f;
  --border-subtle: rgba(167, 169, 171, 0.45);
  --border-medium: var(--cl-grey-mid);

  --accent: var(--cl-purple);
  --accent-hover: var(--cl-purple-deep);
  --accent-tint: rgba(113, 39, 132, 0.07);
  --accent-border: rgba(113, 39, 132, 0.28);

  --font-heading: "Hanuman", Georgia, serif;
  --font-body: "Figtree", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}
```

### 4. Visual & Layout Guidelines
- **Header Anchor**: Use `#10192a` for the top navigation bar with a `4px` `#ffcd00` top accent border, `#ffffff` brand title in Hanuman, and a `#ffcd00` brand mark with `#10192a` iconography.
- **Page & Card Contrast**: Place crisp `#ffffff` cards on a `#f2f2f2` page background with subtle navy-tinted shadows (`rgba(16, 25, 42, 0.07)`) and clean borders derived from `#a7a9ab`.
- **Intentional Colour Hierarchy**: Keep the base UI neutral (`#10192a`, `#ffffff`, `#f2f2f2`, `#424143`), use `#712784` (Brand Purple) for primary interactive actions, reserve `#ffcd00` / `#f7a708` / `#f78607` for signature highlights and callout boxes, and assign Blue (`#0076af`), Purple (`#712784`), and Red (`#c31718`) consistently across categories or statuses.
- **Accessibility**: Maintain WCAG AA contrast (`>= 4.5:1` for normal text, `>= 3:1` for large headings and UI boundaries). Use visible `:focus-visible` outlines (`#712784` on light surfaces, `#ffcd00` on dark `#10192a` surfaces).
```

---

## Quick Palette Reference Table

| Family | Swatch Name | Hex | Recommended Text on Top |
| --- | --- | --- | --- |
| Primary Dark | Midnight Navy | `#10192a` | `#ffffff` |
| Neutrals | Pure White | `#ffffff` | `#10192a` / `#424143` |
| Neutrals | Light Grey | `#f2f2f2` | `#10192a` / `#424143` |
| Neutrals | Mid Grey | `#a7a9ab` | `#10192a` (borders/icons only on light UI) |
| Neutrals | Charcoal | `#424143` | `#ffffff` |
| Yellows & Oranges | Bright Yellow | `#ffcd00` | `#10192a` |
| Yellows & Oranges | Golden Amber | `#ffad00` | `#10192a` |
| Yellows & Oranges | Marigold | `#f7a708` | `#10192a` |
| Yellows & Oranges | Vibrant Orange | `#f78607` | `#10192a` |
| Purples | Brand Purple | `#712784` | `#ffffff` |
| Purples | Deep Purple | `#4d1b5a` | `#ffffff` |
| Purples | Plum Purple | `#5c2570` | `#ffffff` |
| Purples | Dark Aubergine | `#391746` | `#ffffff` |
| Reds | Bright Red | `#e31019` | `#ffffff` |
| Reds | Crimson Red | `#b80d15` | `#ffffff` |
| Reds | Rich Red | `#c31718` | `#ffffff` |
| Reds | Deep Red | `#971212` | `#ffffff` |
| Blues | Bright Cerulean Blue | `#0e91cf` | `#10192a` (or `#ffffff` large text) |
| Blues | Ocean Blue | `#1073a4` | `#ffffff` |
| Blues | Azure Blue | `#0076af` | `#ffffff` |
| Blues | Deep Navy Blue | `#005985` | `#ffffff` |

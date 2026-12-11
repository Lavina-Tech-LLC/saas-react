# LM3 — Foundations (§1–9)

Part of the LM3 design system — start at [README.md](README.md). Section numbers (§) run across all its files, so "LM3 §14" names one section wherever it is cited.

---

## 1. Design Tokens

The color tokens are made at build time from the brand color (§2): `styles/palette.ts` maps the generated scheme onto the M3 role names (`--m3-*`) and Mantine's own variables, `styles/colorVariables.ts` adds the brand's tonal and the sidebar, and `theme.ts` hands both schemes to `cssVariablesResolver`. **Google's own color system (GM3), as Gmail, Drive and Calendar draw it:** the neutrals and the error roles are Google's fixed tokens, the same for every brand — light: white cards on the `#F8FAFD` page; dark: `#1E1F20` cards on the `#131314` page. The brand gives the accent: its tonal and dark links in Google's own blue ramp for a blue brand (`#D3E3FD`, `#041E49`, `#A8C7FA`, `#0842A0`), M3's tones of its own hue for any other. Default scheme **dark**.

### Surfaces

The values below are a blue brand's — Google's own (GM3), whose light container steps lean to Google's blue. A brand that isn't blue takes those four steps (container-low to container-highest: the page, the window and the grey cards) at the same tones without the tint — neutral greys, never tinted with its own hue (`brandGreys`, `m3/generate.ts`); a project or a brand choice with greys of its own names them (`OWN_COLORS`, a choice's `own`: yourlab wears yourlab-admin's WhatsApp palette, `#F7F5F3` / `#EFEDEA` and the rest). White, text, lines and the dark neutrals are Google's for every brand.

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--mantine-color-body` | `#F8FAFD` (container-low) | `#131314` (surface) | The page, the page header at rest, the phones' top row |
| `--m3-surface` | `#FFFFFF` | `#1E1F20` (container) | Cards (Paper), the dark sidebar |
| `--m3-surface-container-low` | `#F8FAFD` | `#1B1B1B` | Sheets (side and bottom), the photo viewer's Info panel, an option list's search strip |
| `--m3-surface-container` | `#F0F4F9` | `#1E1F20` | The compact page header (frosted) and the footer (solid), the phones' navigation bar, the table header row in light, filled areas |
| `--m3-surface-container-high` | `#E9EEF6` | `#282A2C` | The table header row in dark |
| `--m3-group` | `#F0F4F9` (container) | `#131314` (the page) | The secondary of the two backgrounds: the window, the sidebar and drawer, and every card, grouped list, segmented list and accordion on the primary — in a dialog or sheet too, and filled cards |
| `--m3-dialog` | `#FFFFFF` (the surface) | `#1E1F20` (the surface) | Dialogs, modals and sheets: the primary (§5) |
| `--m3-dialog-tile` | `#F0F4F9` | `#131314` | Tiles in a dialog or sheet (SegmentedList, AppAccordion, grouped lists): the secondary (`--m3-group`) |
| `--m3-surface-container-highest` | `#DDE3EA` | `#333537` | The switch track, skeletons |
| `--m3-menu` | `#FFFFFF` | `#1E1F20` | Every floating panel (menus, option lists, popovers, date pickers, chip panels): the primary |
| `--m3-outline-variant` (= `--mantine-color-default-border`, `--m3-menu-border`) | `#C4C7C5` | `#444746` | The one decorative line: dividers, table rows, header strips, panel borders |
| `--m3-card-edge` | transparent | `#444746` (outline-variant) | A card's edge: none in light, where its shadow sets it apart; the hairline in dark, where a shadow doesn't show (§5) |
| `--m3-card-shadow` | the `sm` shadow | none | A card's elevation in light (§5) |
| `--m3-outline` | `#747775` | `#8E918F` | The fields' interactive outline (≥ 3:1); outlined buttons and icon buttons and chips take M3 Expressive's outline-variant edge (`--m3-control-edge`, §5) |
| `--m3-control-edge` | `#C4C7C5` (outline-variant) | `#444746` (outline-variant) | The edge of an outlined control: outlined buttons and icon buttons, unselected chips, filter chips, the date presets — the theme's outline-variant, which the panel layout's lighter decorative line never replaces (§5) |
| `--mantine-color-default-hover` | 8% text-color layer | 8% text-color layer | Hover on any surface (§8) |
| `--m3-inverse-surface` / `--m3-inverse-on-surface` | `#303030` / `#F2F2F2` | `#E3E3E3` / `#303030` | Snackbars (§23), tooltips |
| `--m3-inverse-primary` | brand-3 `#76A0EE` | the filled brand `#195ED9` | The snackbar's action (§23): picked from the brand's shades to read 4.5:1 on the inverse surface, for any brand |
| `--m3-scrim` | the shadow ink at 40% | `rgba(0,0,0,.55)` | Modal / Drawer overlay |

### Text and roles

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--mantine-color-text` (`--m3-on-surface`) | `#1F1F1F` | `#E3E3E3` | Primary text |
| `--mantine-color-dimmed` (`--m3-on-surface-variant`) | `#444746` | `#C4C7C5` | Secondary text (`c="dimmed"`), placeholders, field icons |
| `--mantine-color-anchor` (`--m3-primary-text`) | the brand where it reads 4.5:1 on every light surface, else its first deeper tone that does (`#135BD6`: `#195ED9` reads 4.46:1 on the highest container) | the brand's tone 80, Google's `#A8C7FA` | Brand-colored text: links, text buttons, the chosen tab, a focused field, breadcrumbs — the website kit's `primary`. The fill pair stays `--m3-primary` / `--m3-on-primary` |
| `--m3-indicator` | `--m3-primary-text` (one primary for text and indicators, as M3's) | the brand's tone 80 | Checkboxes, radios, switches, loaders, tabs, focus rings (the filled brand is under 3:1 on dark cards) |
| `--m3-secondary-container` / `--m3-on-secondary-container` | `#D3E3FD` / `#041E49` (tones 90 / 10) | `#0842A0` / `#D3E3FD` (tones 30 / 90) | The brand's tonal (§2) |
| `--mantine-color-error` | Google's `#B3261E` | Google's `#F2B8B5` | Field errors |
| `--mantine-color-disabled` / `-disabled-color` | 12% / 38% of the text color | same | Disabled containers and outlines / content |
| `--m3-button-disabled` | 10% of the text color | same | A disabled button's container (Compose's DisabledContainerOpacity); an outlined button's outline is the outline variant at 10%, an outlined icon button's at 38% (`buttons.css`) |

**Constants:** `primaryColor: 'brand'` (from `BRAND`, §2) · `primaryShade` = the brand's own shade in both schemes (7 for `#195ED9`; dark: `OWN_COLORS.darkShade` when the project names one) — the filled primary itself is M3's, `--m3-primary` with `--m3-on-primary` (theme.ts `m3Resolver`) · `autoContrast: true` · `defaultRadius: 'md'` · `focusRing: 'auto'` · `--mantine-color-default: transparent` (fields and outlined buttons are see-through). Size scales: §9.
**Layering:** `--mantine-z-index-app` (shell, PageLayout header/footer, the FAB) · `-modal` · `-popover` · `-overlay` · `-max` (notifications) — never numbers for these. (A kit part may stack its own layers with a small local `z-index` inside its own box.)
**For stylesheets:** the theme also publishes `--m3-hairline` (§5), `--m3-ease-*` (§6), `--m3-fab-size` (§21) and `--m3-headline-small` (§20), from the TS constants script uses.

```
RULE: Colors come from tokens or light-dark() — never a hex or rgba for anything theme-dependent, never --mantine-color-dark-* for surfaces or text.
```

---

## 2. Color

**Brand:** one constant, `BRAND = '#195ED9'` in `styles/brand.ts` — the only value to change to re-brand. At build time `vite.config.ts` runs `generateColorScheme(BRAND)` (`styles/m3/generate.ts`) into `define: { __M3_SCHEME__ }`, so Mantine's color generator (`@mantine/colors-generator`) and chroma-js stay out of the app bundle; `theme.ts` and `colorVariables.ts` read it.

- **Shades:** the brand's ten shades are Mantine's `generateColors(BRAND)` — never hand-define them. `primaryShade` is the shade the brand itself landed on (7 for `#195ED9`, 9 for a deep brand) in **both** schemes, so the brand fills as itself in light and dark, with the label `autoContrast` picks.
- **A project's own colors** (`OWN_COLORS` in `styles/brand.ts`, empty by default — Google's look): a project whose brand comes with a color system of its own (a product's design tokens) names it there instead of overriding variables in CSS — `light` / `dark` (M3 roles by name, over the generated ones), `page` (the page under the cards, per scheme), `shades` (the brand's own ten, in place of the generator's), `darkShade` (the shade buttons fill with in dark: `primaryShade`'s dark half) and `hues` (Mantine's other colors by name, from one color or ten shades — charts and status badges). The same contrast tests run on the result, so a role that no longer reads fails the build's tests, not the screen. A see-through color (`rgba()`, text as a share of black) is measured as it shows over its background.
- **Other brands to wear** (`BRAND_CHOICES` in `styles/brand.ts` — LStudio's: OneSignal `#E54B4D`, yourlab `#1DAA61`, FereM `#905AF9`; a new project's is empty): each a name, its color and, when the product has them, its own colors (`own?: OwnColors`, as `OWN_COLORS` — LStudio's yourlab choice wears yourlab-admin's palette, WhatsApp's), its color system made at build time as BRAND's (`__M3_BRAND_SCHEMES__`; Google's look over the choice's own colors, never the project's `OWN_COLORS`). The Components page's palette button picks one (`BrandMenu`: a radio menu, the app's own brand first, each with its swatch), kept per browser (`useBrand` in `styles/brandChoice.ts`). The theme stays BRAND's: `installBrands` (from `styles/install.ts`) puts each choice's variables in the page once — Mantine's own for the brand (its shades; filled, light, outline, text; the label on the primary fill) and the kit's roles — under `data-lm3-brand` on `<html>`, so a pick repaints without a render and every other color keeps its variables. The label on the brand's fill stays the one BRAND takes (white, the theme's `autoContrast` from BRAND), as each product draws its own: 3.9:1 on OneSignal's red, 3.0:1 on yourlab's green, 4.2:1 on FereM's violet. The color tests run for each one (`m3/generate.test.ts`, `styles/brandChoice.test.ts`).
- **Red is M3's error roles** wherever Mantine draws red (`colorVariables.ts`): its text and icons the error, the filled red the error with on-error on it (white in light, the deep red in dark: `theme.ts`), the tonal the error container with the error on it, the outline the error — so a destructive button, a badge's count, a danger row and a field's error are one red, 4.5:1 or more.
- **Every other hue** (green, yellow, teal…) is Mantine's default palette with Mantine's own filled and light fills; `autoContrast: true` puts black text on light fills (yellow, lime, green). Only their **inks** change, so they read 4.5:1 and keep their hue: in light the deepest shade, deepened toward black where it falls short (green, yellow, teal, orange, lime) — the tonal's label (`light-color`) and coloured text (`text`); in dark shade 3, where Mantine's shade 0 is a near-white that loses the hue.
- **Thin marks in dark** (a slider's track and handle, the loading indicator, today's ring in the calendar, the clock's hand and knob) take the indicator, the brand's tone 80, as checkboxes and switches do: the filled brand is under 3:1 on dark surfaces. Fills (buttons, a selected day) stay the brand itself.
- **The brand's tonal** (Mantine's `light` variant, pointed at the M3 secondary container: tonal buttons and badges, the active nav item, selected segments, chips, rows and options) is the brand's tones 90 / 10 in light and 30 / 90 in dark — Google's own blue ramp for a blue brand (`#D3E3FD` / `#041E49`, `#0842A0` / `#D3E3FD`, Gmail's selected item), M3's tonal palette of the brand's hue for any other. Hover lays an 8% layer of the ink over it.
- **Roles:** the kit reads colors by their M3 role names (`--m3-*`, `palette.ts`, §1): brand-colored text (links, text buttons, the chosen tab, a focused field) and the indicators and focus rings take one primary, as M3's: `--m3-primary-text` — the brand or, where it reads under 4.5:1 on a light surface, its first deeper tone that does (the website kit's `primary`) — and the brand's tone 80 in dark (Google's `#A8C7FA`); error is Google's error roles, success Mantine's green. **Filled buttons** (`--m3-primary` with `--m3-on-primary`, the website kit's `fill`) take the brand itself with the label that reads best on it, white or Google's `#1F1F1F` — or, where that label reads under 4.5:1, the brand's first deeper tone white reads 4.5:1 on (OneSignal's `#E54B4D` fills `#D33E41`, FereM's `#905AF9` `#8852F1`) — as M3's filled button always reads; a checkbox's tick and a switch's handle on the indicator take its label the same way. Mantine's own filled parts outside the kit's roles keep `autoContrast` (white under its luminance threshold, 0.3, `m3/contrast.ts` `contrastText`, black over it). The color tests check every contrast pair — text, outlines, labels on fills, indicators, the snackbar's text and action — for the project's brand, the other brands it may wear and seven others from deep to light (`m3/generate.test.ts`), so a re-brand holds.

| Intent | Color |
|---|---|
| Primary action | brand (default) |
| Destructive | `red` |
| Success | `green` |
| Warning | `yellow` / `orange` |
| Info / pending | `blue` |
| In progress | `teal` |
| Neutral / inactive | `gray` |
| A row or header action | its action color (`uiKit/TableActions/actionColors.ts`, §14) |
| Secondary text | `c="dimmed"` |

**Rate thresholds** (success rates, health scores): **> 90 green · > 70 yellow · otherwise red**.

```
RULE: Color carries meaning, never decoration — no per-item colors in navigation, no colored text for emphasis.
RULE: Never color alone: a status also has an icon or text.
```

---

## 3. Typography

| Font | Applied to |
|---|---|
| **Google Sans** (`fontFamily`, `headings.fontFamily`) | Everything: body text, labels, inputs, alert and accordion text, `Title` (the PageLayout page title 700; on phones the app bar's title, 22px 700 — §11 — and subtitle 600), dialog and sheet titles, the BrandLogo wordmark (700, 18px) — one face, as M3 Expressive and Google's apps (and the website kit) set it |
| **Figures** | Numbers are Google Sans too, as M3 and Google's apps set them — no monospace face. **Figures of equal width** (`tabular-nums`) only where numbers line up or change in place: a number marked `data-numeric` (a table's number column on its th and td, a count), number fields, page numbers, the slider's value and a chart's axes (`globals.css`), StatCard and Stat figures (RollingNumber `tabularNumbers`), legend values and the rows-per-page choice in their own styles — **never on text** (Google Sans's tabular figures widen its space too, so a label would set wider than the website kit's). Code (Mantine's `Code`, `Kbd`) keeps Mantine's system monospace |

**Loading:** the faces ship with the app — `styles/fonts.css` (imported at the top of `globals.css`) declares them from the files in `styles/fonts/`: a variable font from Fontsource (SIL Open Font License, the license beside it), **one file per script holding every weight** — smaller than a file per weight for the four weights it uses (400–700) — and **only the scripts our languages need**: Latin and Cyrillic with their extended ranges. A browser downloads a file only when the page has a character in its `unicode-range`. **No font server** (Google Fonts): no third-party request, nothing to allow in the CSP but `font-src 'self' data:`, and it works where Google is blocked. A language in another script adds that script's files from Fontsource.
**Headings:** `Title order={1…6}`, in Google Sans — h1 28px 700 · h2 22px 700 · h3 18px · h4 16px · h5 14px · h6 12px at 600 (theme). One h1 per page (PageLayout's title); a card's or a section's title is an h2 drawn at h4 (`<Title order={2} size="h4">`); no skipped levels. `size="h…"` takes that heading's size, line height **and weight**, so a title drawn at another level never needs `fw`.
**Text:** xs 12 · sm 14 · md 16 · lg 18 · xl 22, on M3's lines: body small 12/16, body medium 14/20, body large 16/24, label small 11/16, title large 22/28 (`lineHeights`, as ratios so inheriting text keeps them; `Text` takes them from `fz` as from `size`, a table's cells and the supporting text under a field from the theme) — never Mantine's 1.5–1.6 on 14px text. **Weights:** body, inputs, menus, options, tabs, table header and cells **500** — Google Sans reads thin at 400 (theme, `globals.css`).

```
RULE: Headings are <Title order={n}> (with size="h4" when the level and the look differ) — never a large <Text>, never fw on Title, never a hardcoded font family.
```

---

## 4. Shape & Radius

M3's shape scale (theme `radius`; the full shape is `FULL_SHAPE` in `styles/shape.ts`, the theme's `PILL`):

| Key | Value | Used for |
|---|---|---|
| `xs` | 4px | Text fields of every kind (M3 outlined text field — single- and multi-line, selects, pickers); tooltips; snackbars; split-button inner corners; a connected group's inner corners while pressed |
| `sm` | 8px | Filter chips (FilterGroup), badges, icon tiles in dialog and form-section headers, a row's picture; a pressed button (at 40px), a pressed chip, a connected group's inner corners |
| `md` | 12px | `defaultRadius`: cards (Paper), menus, option lists, popovers, alerts, accordion; the 48px icon tiles of empty states and page errors; chips (`Chip`); a square button and a selected round toggle (at 40px); a split button's inner corners on hover and press |
| `lg` | 16px | Side sheets (leading corners), the phones' nav drawer (open end), the phone FAB |
| `xl` | 28px | Dialogs and modals, the bottom sheet's top corners, calendar cells, the open FAB menu's close button and items |
| full | 999px | Buttons, icon buttons and every ✕ at rest, ThemeIcon circles, a connected group's (and segmented control's) ends and selected segment, a selected chip, the search bar, switches; nav rows on the right side only |

**M3 Expressive's shape morph** (§21): a control's corners change with its state — buttons and icon buttons are round at rest (`data-shape="square"`: the square option) and take the size's pressed corner while held (8px at 40px, 12px from 54px); a toggle swaps round and square when selected; a split button's inner corners widen on hover and press and its open trailing button turns round; a connected group's (and a segmented control's) inner corners tighten when pressed and its selected segment turns round; a chip turns round when selected. A round control's corners are half its height (`--m3-round-corner`), never 999px, so the morph is seen the whole way. Buttons and icon buttons move on the default effects spring (no bounce), toggles, connected groups and chips on the fast spatial one (§6).

Checkbox corners scale with the box (2px at 20px); separated-list tiles are 4px inside the group and 20px at its ends. All set in the theme and CSS. **Screens never pass `radius`.** A kit component whose shape differs from its Mantine default sets it once, with a theme key: the search bar's `FULL_SHAPE`, the FAB's `lg`, a row picture's `sm` — and a button the square option with `data-shape="square"` (the page's main action, §21). **The icon tile** (dialog and form-section headers, empty states, page errors) is the theme's `<ThemeIcon variant="tile">`: the tonal colors, the tonal edge, and `sm` corners up to 32px, `md` above (`styles/iconTile.ts`).

---

## 5. Elevation & Borders

Cards are **elevated in light, outlined in dark**; floating panels get the stronger shadow; everything else is tone and lines.

| Surface | Treatment (theme) |
|---|---|
| Card (Paper) | card tone; **light: elevated** — the `sm` shadow (`--m3-card-shadow`), no line; **dark: outlined** — a 1px outline-variant edge (`--m3-card-edge`), no shadow (a shadow barely reads on the near-black page) |
| Floating panels (menus, option lists, popovers, date pickers, chip panels) | menu tone + its own outline-variant border (`MENU_BORDER`) + `shadow="md"` |
| Dialogs, modals and sheets | `--m3-dialog`, the primary of the two backgrounds (white; the card tone in dark), over the scrim; no border in either scheme (its level-3 shadow and the scrim set it apart); tiles in them (SegmentedList, AppAccordion, grouped lists) take `--m3-dialog-tile`, the secondary (`--m3-group`) — no third tone |
| Fields | 1px `--m3-outline` (`fields.css`) |
| Outlined buttons and icon buttons, chips (M3 Expressive's) | 1px `--m3-control-edge`, the theme's outline-variant (`palette.ts`; `buttons.css`, `selection.css`, `FilterChip.module.css`) — kept in the panel layout, where the decorative line thins to the text at 10%, so an outlined control keeps its edge |
| Badges, alerts, icon tiles | a 1px edge in their own color (`--m3-tonal-edge`: 35% light, 18% dark) |

Two line tokens only: `--m3-outline` marks what the user interacts with (3:1 contrast); `--m3-outline-variant` separates content quietly (an outlined control's edge is its `--m3-control-edge` alias, above) — a border drawn in code takes `HAIRLINE` (`styles/lines.ts`) and a stylesheet `var(--m3-hairline)`, never the value spelled out. A tonal edge drawn by hand takes `tonalEdgeColor()` (`styles/tonalEdge.ts`). Lines only inside cards — space separates cards and sections; cards never nest. Shadows are M3's elevation levels (Material Web's: the black `--m3-shadow` at 30% over 15%, the same in light and dark — `xs`/`sm` level 1, `md` 2, `lg` 3, `xl` 4), as the website kit draws them.

---

## 6. Motion

**Overlays move as M3 Expressive's** (`styles/overlayMotion.ts`): menus, popovers, option lists, hover cards and tooltips grow from 80% at their trigger's side on the fast spatial spring and fade on the fast effects one; a centred dialog grows from 80% over 400ms on the emphasized decelerate curve and only fades out, over 150ms on the emphasized accelerate one (Android's dialog window animation); the phones' full-screen dialogs (`AppModal`, the date picker's) rise over 400ms on that curve and go down over 200ms on the emphasized accelerate one; sheets and the phones' drawer slide in on the default spatial spring and out on the fast effects one, their scrim on the default effects one; what opens in place (`Collapse`: a sidebar parent's pages, the accordion) on the fast spatial spring; folding the sidebar into the rail on the default spatial one. **Easing** comes from `styles/motion.ts` (`EASE`, for script — a Web Animations keyframe can't read a CSS variable) and, in stylesheets, `var(--m3-ease-standard)` (most motion), `var(--m3-ease-emphasized-decelerate)` (what enters the screen) and `var(--m3-ease-legacy)` (where a motion spec names it: the circular loader's arcs, the skeleton's shimmer) — never a `cubic-bezier` spelled out, except a component's own keyframe spec (the M3 linear indicator's). Buttons, icon buttons, nav items, menu items, tabs, chips and segments: the M3 **ripple** (`lib/ripple.ts`, installed once by `styles/install.ts`, which `main.tsx` runs first; `.m3-state-layer` opts a custom surface in; Mantine's press nudge is off). Respect `prefers-reduced-motion`: no ripple, no fold, numbers don't roll, new table rows don't rise in.


**M3 Expressive's springs** (`SPRING` in `styles/motion.ts`, the same curves as the LM3 website kit's): Compose's six, each a `linear()` curve over the time it takes to settle, read in stylesheets as `var(--m3-spring-<name>)` with `var(--m3-spring-<name>-duration)` — `fast-`, `default-` and `slow-spatial` move, resize and reshape and may overshoot; `fast-`, `default-` and `slow-effects` change color and opacity and never do. Every part of the kit moves on them, as Compose's code drives each one: buttons' and icon buttons' shape morph (default effects, no bounce) and toggles, button groups' press expansion, chips, segments, the FAB and FAB menu, checkboxes, radios, switches, fields' labels and outlines, tabs' indicator, the pickers, the search view, lists' and accordions' item shapes, table rows, row drag, the photo grids, the viewer, overlays (above), the app bar's compaction and the sidebar's chevrons; the easing curves stay for what Compose times with a tween (a dialog's entrance) and M3's own keyframes (the loaders, the skeleton). Reduced motion turns them off — the theme's `respectReducedMotion` stops Mantine's own transitions too.
---

**The parts move as Compose's code moves them, the same in both LM3 kits** (2026-12-03): a field's label (its place and size), its notch and its 2px focus line on the fast spatial spring, the label's color on the fast effects one, the placeholder in on the slow effects spring and out on the fast effects one (`fields.css`, TextFieldImpl); the ripple fades in over 75ms while it grows from 30% of the host's longer side on FastOutSlowIn and moves from the press point to the center over 225ms, at M3's 10%, out over 150ms (`lib/ripple.ts`, RippleAnimation); the switch's handle travels and resizes on the fast spatial spring, pressed too; the checkbox's box fills on the default effects spring and empties on the fast effects one, its mark draws on the default spatial spring and snaps off 100ms after unchecking; a chip's ✓ widens its slot on the fast spatial spring and fades in on the default effects one; the navigation bar's and rails' selected pill grows from its centre (its width on the fast spatial spring, overshooting as Compose's) and fades in on the default effects one; the FAB menu's toggle lerps its corners and colors on one fast spatial progress; snackbars scale from 80% on the fast spatial spring and fade on the fast effects one, in and out; the indeterminate progress indicators run Compose's current timing (the bar's four runs on emphasized accelerate in 1750ms; the ring's 6s cycle, 10% to 87% of the ring and back, turning 1080° plus a 90° step every 1500ms — the theme's Loader in CSS too). The focus ring is Material Web's md-focus-ring (the web has no Compose one): 3px, growing to 8px over 150ms and settling back over 450ms on the emphasized curve.

## 7. Spacing

Base unit 4px; theme spacing xs 8 · sm 12 · md 16 · lg 24 · xl 32, and two steps under it for the kit's tight spots: 2xs 4 (an icon beside its label) · 3xs 2 (a split button's halves, rows stacked in one cell). Every key works in style props (`gap="2xs"`, `ml="-sm"`) and as `var(--mantine-spacing-*)`. The page's spacing tokens are in `styles/spacing.ts`; the frame's sizes (header and footer heights, the nav bar, the FAB) in `styles/pageFrame.ts`:

- `PAGE_PADDING_X` — side padding of the header, the footer and the content: 16px on phones, 24px from xs (600).
- `SECTION_GAP` (24px) between a page's sections and between form sections — space alone separates them, no lines.
- `CARD_GAP` (12px on phones, 16px from xs) between sibling cards.
- `HEADING_GAP` (8px) from a section heading to its content.

**Alignment (every surface):** one inset per surface — a dialog's, sheet's or card's title, content, list rows and actions start on the same left edge and end on the same right edge (dialogs and sheets 24px, cards `lg`, list rows and table cells 16px). **Buttons in a row sit 8px apart** (`gap="xs"`) in dialogs, sheets and footers. An **icon button at a surface's edge** is pulled out by half its padding (−10px for a 40px button, set in the component's stylesheet) so its **glyph** lines up with the text and buttons beside it (the date picker's ✎, the time picker's ⌨); a top app bar pads its row 6px so its 40px buttons put their glyphs 16px in, where the title is. A page footer (pagination, the save bar) has the same room over its buttons as under them; a dialog's or sheet's action row sits closer to its content than to the edge (M3: 8px over, 24px under in a dialog).

Full-width page content: `<Stack px={PAGE_PADDING_X} py="md" gap={SECTION_GAP}>` · cards `p={{ base: 'md', xs: 'lg' }}`, compact ones (stat cards) `p="md"`, lists and tables `p={0}` · buttons in a row `gap="xs"`.

```
RULE: Spacing comes from the theme scale (xs–xl, 2xs, 3xs), the `styles/spacing` tokens and the frame's `styles/pageFrame` sizes. Screens never write pixel padding, margin or gap. Inside the kit, an off-scale optical value (6px, a −10px pull) lives in the component's CSS module, with a comment saying why.
```

---

## 8. Interaction States

| State | Treatment |
|---|---|
| Hover | an 8% layer of the element's own content color over its fill (`--m3-hover`; `--mantine-color-default-hover` on surfaces) |
| Focus / press | a 10% layer (`--m3-press`) + the ripple; pressed, buttons, icon buttons, chips and segments take their pressed corners (§4) |
| Clickable row | `rowPressProps` (§14): pointer and press layer; a link inside it is the keyboard path |
| Keyboard focus | Mantine's focus ring (`focusRing: 'auto'`) in `--m3-indicator`, 3px round buttons, icon buttons and segments (M3) — a kit part drawing its own ring uses the same token, never the filled brand (under 3:1 on dark cards; `styles/focusRing.test.ts` checks every stylesheet); white on the sidebar and the dark photo viewer |
| Selected | the tonal secondary container (rows, options, chips, nav); a segment, and a toggle button that is filled or tonal, fill in the primary; an outlined toggle the inverse surface; a standard icon toggle's icon the primary (§21) — with the selected shape (§4) |
| Disabled / loading | the `disabled` / `loading` props — never faked; M3 grey for every variant and color: content at 38%, filled and tonal containers and outlines at 12% (`buttons.css`); text fields fade the M3 way (§18); the cursor stays the default arrow, as Material Web's (`globals.css`) |
| Active nav item | NavLink `active` — the tonal fill, flush left, rounded right; on the sidebar a 16% white fill and a 600 label (§12) |

---

## 9. Icons

**Material Symbols Rounded** (weight 400, grade 0, Google's 24px optical size — the strokes its apps draw: 2px at 24px), from the kit's `uiKit/Icon`: one component per symbol (`DeleteIcon`, `KeyboardArrowDownIcon` — Google's name in PascalCase with `Icon` after it), each an inline SVG on Google's 960 grid in the text color holding both its forms — the outline, and the filled one for `filled` and on its own where its control is chosen: the current destination in the sidebar, rail and navigation bar, a toggle that is on (`aria-pressed`) (globals.css "Icons"). Hidden from screen readers unless it has an `aria-label`. A kit prop that takes an icon is typed `IconComponent` (any component with its props, so a project's own icons fit). A new symbol: add Google's name (fonts.google.com/icons) to `Icon/symbols.json` and run `node frontend/scripts/material-symbols.mjs` in LStudio, which writes `Icon/icons.ts` from Google's SVGs; never `lucide-react` or another set in the kit (a test checks). Always with an explicit `size` — unless a kit slot sizes it in CSS (a list row's leading or trailing icon, the select's caret, a settings row's chevron). Icon buttons are **40px by default** (the theme's `ActionIcon` default — never pass `size="input-sm"`, M3's standard icon button); a smaller one says its size. On a page's top bar (☰, ←) an icon button is `BAR_ICON` (`<ActionIcon {...BAR_ICON}>`: the standard icon button in the text color, like the title). An icon-only button has an `aria-label` and a `Tooltip` with the same words; the theme opens tooltips on hover and on keyboard focus, never on a tap. An icon button inside a field (a calendar, the password eye, a clear ✕) draws its glyph at the **field's icon size** (`--m3-icon-*`, published from `ICON_SIZE` by the theme), not at half its button. `ICON_SIZE[size]` (`styles/iconSize.ts`: xs 16 · sm 18 · md 20 · lg 22 · xl 24 — M3's 18px at the default sm) for field sections, chips, list and media icons; `INLINE_ICON_SIZE` (14) for an icon in 12–14px text (sort arrows). Buttons and icon buttons size their own glyphs whatever is passed (`buttons.css`): a button's icon follows its height (18px in the 40px button); an icon button's glyph is **half the button** (20px in the 40px header icon; see §9 for 32px and under). One exception: the field help button (`FieldHelp`) is 28px with an 18px glyph. Menu items draw their icons at 20px; navigation: sidebar 18 · rail 20 · navigation bar 24; stat cards 20. Glyphs on a filled fill are a touch bolder (stroke 2.25).

**Sizes** (`theme.ts` `CONTROL_HEIGHT` / `FIELD_HEIGHT`, `sizes.css`) — every Mantine size works:

| Scale | xs | sm (default) | md | lg | xl |
|---|---|---|---|---|---|
| Controls `--m3-control-*`: buttons (a button at xs is M3 Expressive's XSmall, 32), segmented controls, `size="input-*"` icon buttons | 34 | 40 | 46 | 54 | 64 |
| Fields `--m3-field-*`: text fields, selects, pickers | 38 | 44 | 50 | 58 | 68 |

A field is 4px taller than the button of its size (44px is M3's densest text field), so in a row of both they center on each other. Choice chips (Mantine `Chip`) and filter chips are 8px shorter than the control (sm 32, §17); tabs 8px taller (48 at sm); list rows 56 / 72 / 88 for one to three lines (md); menu and option rows 48, 40 with a mouse (`--m3-menu-density`).

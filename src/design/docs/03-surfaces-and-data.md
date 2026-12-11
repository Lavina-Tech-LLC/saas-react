# LM3 — Surfaces and data (§13–17)

Part of the LM3 design system — start at [README.md](README.md). Section numbers (§) run across all its files, so "LM3 §14" names one section wherever it is cited.

---

## 13. Surfaces: Cards, Lists, Settings

### Paper — L2 · theme `Paper`

- **Use when:** a card — content, forms, tables, chart cards.
- **Built from:** Mantine `Paper`; theme: `radius="md"`, the card tone, `shadow="sm"` and `withBorder` — elevated in light, outlined in dark (`--m3-card-shadow`, `--m3-card-edge`, §5). Mantine's `Card` is the same Paper with sections; the theme draws its section lines in outline-variant.
- **Types:** the app's card is elevated in light and outlined in dark (the default — pass nothing). An area that should recede and not read as a card: `shadow="none" withBorder={false}` (with `bg="var(--m3-surface-container)"` for a filled one). M3's three card types as content cards: `AppCard` (below).
- **A card that opens something** (`StatCard onClick`, `AppCard`) takes M3 Expressive's card states: the state layers, and on hover the elevated card rises a level (the menus' shadow) while the outlined and filled ones gain the first level's; pressed or focused, each is back at its own — on the fast effects spring.
- **Rules:** content `p={{ base: 'md', xs: 'lg' }}`; tables `p={0}`, edge to edge; a list sits on the page, not in a card (§13). A group of cards gets a heading on the page; a single card's title goes in its own header (`FormSection`).
- **Do:** Space between cards and sections; lines only inside a card; one heading for a group of cards, on the page; a full-width line inside a card only where an interactive part meets a static one (M3).
- **Don't:** A card in a card; content forced into cards where space, a heading or a divider would do (M3); a card that scrolls on its own or holds a swipeable carousel (M3); a title and a table in one card (§14).
- **Demo:** none of its own: every section's card is one.

### AppCard — L3 · `uiKit/Card/`

- **Use when:** a content card, M3's card as yourlab's website draws it — something with a picture, a title, a line about it, a few lines of text and its actions: an event, an article, a product, a place, a template to start from. In a `SimpleGrid`.
- **Not when:** a card around a form, a table, a chart or a list → `Paper` (above); a figure → `StatCard`; a picture library → `MediaCardGrid`.
- **Built from:** its own element (not the theme's Paper, so the panel's grey for bordered cards and the app's card shadow never reach it) + `Card.module.css` — Compose's `Card`, `ElevatedCard`, `OutlinedCard` and their tokens.
- **API:** `title` (the headline; on a card that opens something it carries the link or button, so it names it), `order?` (its heading level, 3), `variant?` (`elevated` default · `filled` · `outlined`), `media?` (an `img`, Mantine's `Image`, a video — edge to edge on top) + `ratio?` (`16/9` default · `3/2` · `4/3` · `1/1`), `subhead?`, `children?` (the supporting text), `actions?` (buttons at the end), `href?` / `onClick?` / `renderRoot?` (a router link: gets `className` and `children`) — the whole card opens it.
- **Look:** 12px corners, in the two backgrounds: elevated — the primary (`--m3-surface`) at the first elevation level, with the cards' edge in dark where a shadow barely reads; filled — the secondary (`--m3-group`); outlined — the primary with a 1px outline-variant edge drawn over the content, so the picture meets it. The picture edge to edge on top, clipped to the corners; then 16px in: the title in title medium (16px, 500), the subhead 8px under it and the text 16px under that, both 14px in on-surface-variant; the actions at the end, 8px apart, 16px from the sides and the foot — a text button, then a tonal one (the page's one filled action is never on a card).
- **Behavior:** a card that opens something is one link or button — its title's, stretched over the card — with the state layers (8% hovered, 10% pressed), the ripple and M3 Expressive's card elevations: hovered, a level up (elevated 1 → 2, filled and outlined 0 → 1); pressed, back at its own, on the fast effects spring; the focus ring goes round the card. Its actions sit above that link, so they stay buttons of their own.
- **Don't:** a card in a card; more than two actions — a ⋯ menu; a filled button on a card.
- **Demo:** `AppCard` — the three types, each with a picture, title, subhead, text and actions; the elevated one opens its event.

### Carousel + CarouselItem — L3 · `uiKit/Carousel/`

- **Use when:** a row of pictures to browse, each opening something — places, products, collections, featured items: M3 Expressive's carousel.
- **Not when:** pictures by day or a library → `MediaGrid` / `MediaCardGrid`; content cards with text and actions → `AppCard` in a `SimpleGrid`; slides that each fill the page, or one that turns by itself — M3 has no such carousel.
- **Built from:** its own elements (a region over a native scroller, `ul` / `li`, as the website kit's carousel) + `Carousel.module.css` and `useCarouselMasks` — Compose Material 3's `HorizontalMultiBrowseCarousel`, `HorizontalCenteredHeroCarousel` and `HorizontalUncontainedCarousel` with their keylines, arrangement and strategy ported as they are (`keylines.ts`, `arrangement.ts`, `layouts.ts`, `strategy.ts`). Not `@mantine/carousel`: embla slides keep one size, where M3's items change size as they scroll, and it would add three packages.
- **API:**
  - `Carousel`: `aria-label` (its name), `layout?` (`multi-browse` default: large items, then a medium and a small one · `hero`: one large item centered between two small ones · `uncontained`: items of one size, the last cut off at the edge), `itemWidth?` (multi-browse: the large items' preferred width; uncontained: every item's — 186px, M3's), `height?` (205px, M3's), `children` (its `CarouselItem`s), `className?`, `style?`.
  - `CarouselItem`: `children` (the picture: an `img`, Mantine's `Image`, a video — it covers the item), `label?` (a short label on the picture), `href?` / `onClick?` / `renderRoot?` (a router link: gets `className` and `children`) — the whole item opens it, `aria-label?` (its name when it has no label).
- **Look:** items 205px tall, 8px apart, each a mask with 28px corners (`radius="xl"`) over its picture; the label as M3's elevated assist chip — 32px, 8px corners, 16px in, label large (14px, 500), the low container at the first level — 8px in from the item's start and top. No scrollbar, no arrows, no dots (M3's carousel has none).
- **Behavior:** every item is laid out at the focal size; as it scrolls each one is masked down to the size its keyline gives it and moved so the masks meet edge to edge, its picture staying put under the mask; the first and the last items get their turn at the large size at either end. A label fades out as its item narrows past the room it needs. Touch, the wheel and the keyboard scroll it (the browser's own); multi-browse and hero snap one item per swipe where Compose's pager snaps them, uncontained doesn't snap. It measures again when it or a label changes size, or items come and go. An item that opens something has the state layers (8% hovered, 10% pressed) and the ripple.
- **A11y:** a region named by `aria-label`, its role read as "carousel"; the scroller takes the focus, so the arrow keys scroll it; each item that opens something is one link or button, named by its label (or `aria-label`), with the focus ring just inside its corners.
- **Do:** Pictures of one kind, each with a short label (M3); the large items wide enough to recognize what they show; a `hero` carousel for a few featured items.
- **Don't:** A carousel in a card (M3); text or actions inside an item beyond its label; a carousel standing in for navigation; turning it by itself.
- **Demo:** not shown in the showcase (the owner's call, 2026-12-04).

### List + ListItem — L3 · `uiKit/List/`

- **Use when:** M3's standard style — a long or open-ended list of one kind of thing: people, files, templates, search results, a pick list in a dialog (pick many with select-all), a timeline (`connected`). **One UI's grouped list** (the default, `grouped`): its rows in one container with the cards' corners (12px), set off by its tone with no edge — the surface on a page, the panel's grey on the panel layout, the dialog's tile tone in a dialog — parted by hairlines from where their words start; never in a card. `grouped={false}` for plain rows where something else frames them: a dialog's pick list, a details panel (the photo viewer's), SegmentedList's tiles. Also the rows of every `SegmentedList`.
- **Not when:** settings or a short group of separate items → `SegmentedList`; tabular data with columns → Table (§14).
- **Standard or segmented:** M3 Expressive has both styles with the same behavior; segmented is not the default. Tiles put a gap and corners on every row, which helps a few separate things and slows the scanning of many alike.
- **Built from:** `ul` / `li` + `List.module.css` — One UI's grouped list as the container, M3's list item (Compose Material 3's `ListTokens`) as the rows; rows have no surface of their own.
- **API:**
  - `List`: `children`, `grouped?` (true: One UI's grouped list; `false` plain rows), `dividers?` (`inset` from the text — the default in a grouped list — or `full`), `connected?` (a line joins the leading tiles — an activity history; replaces dividers), `subheader?` (also names the list), `size?` (xs dense … xl comfortable; md the M3 56px row), `aria-label?`, `className?`, `style?`, `ref?` (the `ul`).
  - `ListItem`: `headline`, `supportingText?`, `overline?`, `lines?`, `leading?` + `leadingType?` (icon 24 · avatar 40 · image 56 · video 114×64 · control), `trailing?`, `trailingText?`, `selected?`, `disabled?`, `onClick?` (the whole row is a button), `onPress?` (a row with its own controls: a press elsewhere on it runs this, §14 rules), `onLongPress?` (touch: selects, as in Gmail), `renderRoot?` (a router link), `wrapText?`, `color?` (`red` for a destructive row), `children?` (block content under the row).
- **Look:** 56 / 72 / 88px rows at md for one to three lines, 16px in from each side, 10px above and below, 12px between the leading part, the text and the trailing part; icons 20px from sm to lg (M3 Expressive's list); a picture's corners 8px, an avatar round. Selected: the secondary container, every line and icon in its content color (a tonal icon circle in it swaps to the row's content color, its glyph to the row's tone, so it doesn't vanish into the row).
- **Behavior (M3 Expressive's item states):** in a grouped list a row is square, the container clipping its layers to its corners; in a plain list a row's corners are 4px at rest, 12px hovered, 16px pressed, focused or selected — they morph on the fast spatial spring, the colors change on the default effects spring (§6); the hover and press layers, the ripple (in the row's corners), a focus ring inside the row; disabled fades to 38%. In a card the list keeps 4px clear of the card's edge, so a hovered or selected row is a tile of its own with these corners all round, never a band fused to the card's edge or its corners. An avatar stays a circle in every state (`ListTokens.ItemLeadingAvatarShape`: full). Reduced motion: the corners change at once. ↑ / ↓ / Home / End move between button rows.
- **Do:** One kind of thing per list, rows the same height; the row's picture at its leading edge, of the same type on every row (M3); the main action on the row press; one trailing control at most.
- **Don't:** Several trailing buttons on a row — a ⋯ menu instead; settings or a few separate items in a plain list → `SegmentedList`; a list in a card — the grouped list is its own container.
- **In code, don't:** `onClick` on a row that holds controls (a button in a button) — `onPress`.
- **Demo:** `List, ListItem` (each row opens its person; no row stays picked — a lasting selection is a pick list's or a select's); `List connected, ListItem` (a history).

### SegmentedList + SegmentedListItem — L3 · `uiKit/SegmentedList/`

- **Use when:** M3 Expressive's segmented list (Android 16 Settings) — settings, and a short group of separate items each managed on its own: connected accounts, API keys, notification channels, schedules; choices in a wizard or sheet; a short list to reorder (spread useRowDrag's `listProps` on it).
- **Not when:** a long or open-ended list of one kind → `List`; tabular data with columns → Table (§14); settings with values → SettingsGroup.
- **Built from:** `List` / `ListItem` + `SegmentedList.module.css` — M3 Expressive's segmented list (Compose's `SegmentedListItem`, `ListTokens`): every row its own tile in the surface tone, 2px apart (`SegmentedGap`), with no hairlines; the group's top and bottom corners M3's large corner (16px, `ListTokens.ContainerShape`), every corner between rows the extra-small one (4px); hovered, a tile's inner corners grow to 12px, pressed, focused or selected to 16px (`List`'s item states, fast spatial spring), the group's ends keeping 16px in every state. A surface that is itself white names the tiles' tone (`--page-group-tone`: the panel's grey), so they still stand apart — never an edge or a hairline: M3 Expressive's lists have none (`ListTokens` and `ExpandedListTokens` name no outline). A selected tile is the secondary container.
- **API:**
  - `SegmentedList`: `aria-label?`, `children` — `SegmentedListItem` rows, or `ListItem` rows for the rest of a row's slots (overline, trailing text, a leading checkbox or drag handle, `onPress`, `onLongPress`); `className?`, `style?`, `ref?` (where useRowDrag's `listProps` go).
  - `SegmentedList` also takes `size?`: by default M3's touch rows (md: 56/72px, 16px text) below sm and the compact sm rows from sm up (48/64px, 14px text, a 32px leading circle, 12px padding) — the tiles fit a desktop admin.
  - `SegmentedListIcon`: `icon`, `color?` — the leading tonal circle, sized by the row's avatar slot (never a fixed `size={40}`).
  - `SegmentedListItem`: `title`, `description?`, `leading?` (`SegmentedListIcon`, or an Avatar at `size="var(--li-avatar)"`), `trailing?` (chevron, Switch, Badge, meta, a row menu), `onClick?` (the whole row becomes a button), `selected?` (tonal, for single-choice lists).
- **In dialogs and sheets:** inside a Modal or a Drawer (sheets) the group takes `--m3-dialog-tile`, the secondary of the two backgrounds, on the primary dialog or sheet.
- **Reorder:** a row lifted to drag becomes M3 Expressive's dragged item — a tile of its own with 16px corners in the tertiary container, its content in that container's color, raised (§14, `useRowDrag`); it settles back into the group on drop.
- **A11y:** clickable rows are buttons with keyboard focus.
- **Do:** A few separate things each managed on its own; a tonal icon circle per row, one color per meaning.
- **Don't:** A long list of alike items in a group (it slows scanning) → `List`; a card around the group, or a group per row.
- **In code, don't:** An `onClick` row that also holds buttons or switches — actions in `trailing`, the row left unclickable.
- **Demo:** `SegmentedList, SegmentedListItem`; `SegmentedList, useRowDrag, RowDragHandle` (a list to reorder).

### AppAccordion + AppAccordionItem — L3 · `uiKit/Accordion/`

- **Use when:** items that open in place to show more — a run's steps with their input and output, a payload, FAQ answers. M3 Expressive's expandable list (Android 16 Settings, Google Account).
- **Not when:** navigation or a form's sections (→ `FormSection`, `FormTabs`); content everyone needs to see — show it.
- **Built from:** Mantine `Accordion` + `Accordion.module.css`.
- **API:**
  - `AppAccordion`: Mantine's `multiple`, `value` / `defaultValue` / `onChange`, `order` (the headers' heading level, 3 by default), style props; children are `AppAccordionItem`s.
  - `AppAccordionItem`: `value`, `title`, `description?` (a second line, dimmed), `leading?` (a tonal icon circle, an avatar, a step number), `trailing?` (a status badge, meta), `disabled?`, `children` (what opens).
- **Look:** M3 Expressive's expandable list (`ListTokens`, `ExpandedListTokens`) — the card tone on a page, the panel's grey on the panel layout's white panel (`--page-group-tone`), never an edge; tiles 2px apart, 4px corners inside the group and 16px at its ends. In a Modal the tiles take `--m3-dialog-tile`, in a sheet the highest container. The header is an M3 list row: 56px (72px with a description), 16px in, a 12px gap, the title 16px 500 over the description 14px, the 24px expand icon in the text color in a 40px circle that fills as the item opens (the highest container in light, the high one in dark) and turns. **An open item steps out of the group** — an 8px gap above and below, every corner 16px — and its neighbours round the side facing the gap. Hover and press tint the tile with the primary color, 8% / 10% (a neutral layer vanishes against the light page), and the ripple; a closed tile's corners round to 12px hovered and 16px pressed or focused, as a list row's.
- **Motion (§6):** the corners morph on the fast spatial spring; the panel opens and closes, the item steps out and the icon turns on the default spatial spring; the colors on the default effects spring. Reduced motion: all at once.
- **Do:** One kind of thing per accordion; the status or count that matters in the header (`trailing`, `description`) so a closed item still says it; one open at a time unless comparing (`multiple`).
- **Don't:** A card around the tiles, or hairlines between them; the primary color on an open item; long headers cut off — they wrap.
- **Demo:** `AppAccordion, AppAccordionItem`.

### SettingsGroup + SettingsRow — L3 · `uiKit/SettingsGroup/`, `uiKit/SettingsRow/`

- **Use when:** a settings page — one row per setting (M3 list rows, as Android Settings).
- **Built from:** an optional heading on the page (h2 at h4, a helper line, 8px above the tiles) over a `SegmentedList` — each row its own tile, 2px apart, with no hairlines and no card around it; each `SettingsRow` is a `ListItem` with a tonal `ThemeIcon` circle. Groups on one page are 24px apart (`SECTION_GAP`).
- **API:**
  - `SettingsGroup`: `title?`, `description?` (a line under the title — a group without a title shows neither), `children`.
  - `SettingsRow`: `icon`, `label`, `value?` (the current value — the row's second line, under the label), `description?` (the second line of a row without a value: what a switch or a page is for), `onClick?` (the whole row opens the setting's sheet or dialog, a chevron at its end), `action?` (a control at the end instead: a Switch named by the row — `action={(aria) => <Switch {...aria} />}` — a ⋮ menu, an icon button such as copy), `disabled?` (fades the row; its second line says why), `danger?` (red label and icon), `color?`.
- **Look:** the setting's name over its value, as M3 lists show it — no value column beside the label, no Edit or Change buttons: the row itself is the button. One icon tone per group (the primary); red only for a danger row; `color` only where a row means something else than its group.
- **Rules:** editing opens `BasicDialog` (one or two fields) or `AppModal` (more) with that setting's fields; destructive rows go last with `danger` and confirm with `ConfirmDialog`.
- **Content:** the label is the setting's name ("Email"); the value its current value, or "Not set"; a disabled row's second line says what to do first.
- **Do:** One setting per row; the row press to change it; destructive rows last, red, and confirmed.
- **Don't:** A form of every setting on one page; a switch and a button on the same row; a row of several colored icons in one group.
- **Demo:** `SettingsGroup, SettingsRow`.

### MediaGrid + MediaViewer — L3 · `uiKit/MediaGrid/`, `uiKit/MediaViewer/`

- **Use when:** pictures by day — a photo library, uploads, attachments (Google Photos).
- **Built from:** `MediaGridSection`, `MediaTile`, `DateScrubber`, `useMediaSelection`, `groupMediaByDay` (`mediaSections.ts`); the viewer is a Mantine `Modal` with `MediaViewerBody` (its row of `MediaViewerSlide`s, moved by `useViewer` through the website kit's ImageViewer controller, ported as plain TypeScript: `viewer.ts`, `stage.ts`, `gestures.ts`, `zoom.ts`, `swipe.ts`, `transform.ts`, `geometry.ts`), `MediaViewerInfo` (a categorized list: each detail's `group` its own `List` under its subheader — "Details", "Used in" — of M3 two-line rows: an icon, the value, a line under it, the label for screen readers; a detail with `renderRoot` is a link with a chevron) and `MediaViewerButton`.
- **Behavior:** each day under its header, its pictures in justified rows that fill the width; a dominant-color placeholder until a picture loads; selection by the hover circle, Shift for a range, a day's circle for the whole day (`useMediaSelection`; the page shows the count and the actions in its footer while anything is selected); windowed, so thousands of pictures scroll like a few; the dates as Notion's page outline on the right edge, centred on it (`DateScrubber`, not on phones): a short dash per month, the one in view longer in the indicator color, opening on hover or focus into the list of months — one scrolls there. `fit="contain"` shows each whole picture on the tile's tone instead of cropping it (`cover`, the default, for photos) — for artwork, logos and pictures with transparency. A picture with `selectable: false` (in use, so it can't be deleted) shows its check faint with `lockedReason` on it, and no click, Space, Shift range or day's check takes it; pass `useMediaSelection` the selectable ids only. The viewer, as the website kit's: the picture full-bleed on black in both schemes; ← → (Home, End), the side arrows and swipes to step; zoom and pan — up to 4× or to fill the screen, a double tap or double click 2× (or fill) and back, `+` `=` by 1.5, `-` back by 1.5, `0` back to the whole picture, Ctrl+wheel or a pinch round the pointer, the wheel or a drag pans a zoomed picture, which gives past its limits and springs back; a tap on a touch screen hides or shows the controls; Esc, a pull down (96px, or a flick) or the bar's ✕ to close. It opens out of the page: the element that opens a picture carries `data-media-source="<id>"` (`MediaTile`, `MediaCard`, `ImageViewer`'s pictures), its `<img>` the picture, its nearest `[data-media-clip]` (else itself) the crop; the page's picture hides while it is open, the one the viewer shows is scrolled into view as it closes, and focus goes back to it — the bar's buttons all on the right, Info, the page's actions, then Close (no Back on the left, where the Info panel opens: a deliberate change from Google Photos) — an Info panel — on the left from xs (600) on its own surface (`surface-container-low`) with a line where it meets the picture, its title first and ✕ at the header's end (on the side away from the picture's Back — a deliberate change from Google Photos), the details as a dense (`sm`) list under category subheaders with no dividers, as Google Photos, open by default on a desktop (from md), a bottom sheet on phones. While the library loads, `MediaGridSkeleton`: day headers and justified rows at the grid's row heights, a light sweeping across them (a slow fade with reduced motion) — never one big block.
- **Motion (§6, M3 Expressive's springs):** a selected picture shrinks into its tonal frame and its square corners round to the frame's width (12px, 8px on phones) on the default spatial spring, as Google Photos selects, and its check fills and grows a step on the fast spatial one; pressed (or held to select on a touch screen), a picture gives to 96%; the hover band, the checks and the heart fade on the fast effects spring, a picture that loads on the default effects one; the date outline's months slide in on the fast spatial spring. The viewer opens and closes with M3's container transform, as Google Photos and the website kit's: the picture grows out of its page picture — place, size, crop and corners — on the slow spatial spring, and shrinks back into the page picture of the one it shows on the default spatial spring; the black scrim, the bar and Info fade on the default effects spring; with no page picture in view the picture fades instead (in on default effects, out on fast effects). The row slides to a step (24px between pictures), zoom moves, a pull that doesn't close springs back, and the Info panel slides in as the picture grows — all on the default spatial spring. Reduced motion: none of it — the viewer opens and closes at once.
- **Do:** Pictures by day with the newest first; the selection's actions in the page footer while anything is selected.
- **Don't:** Captions or buttons on the tiles; a grid of pictures in a card with its own scroll.
- **Demo:** none on the Components page (the owner took it off Lists & cards); the Gallery page shows the media library (`MediaCardGrid`).

### ImageViewer — L3 · `uiKit/ImageViewer/`

- **Use when:** a few pictures of one thing in the page — a product's, a place's, a record's — browsed one at a time, as the website kit's ImageViewer (Google Store's gallery).
- **Not when:** many pictures by day → `MediaGrid`; a row of things to open → `Carousel`.
- **Built from:** Mantine `UnstyledButton`, `ActionIcon`, `Tooltip` + `ImageViewer.module.css`; `MediaViewer` for full screen.
- **API:** `images` (`{ id, src, width, height, alt, takenAt, thumb? }`), `aria-label` (the pictures' name), `ratio?` (the main picture's box, `4 / 3`).
- **Look:** the main picture on the high container with 28px corners, cropped to its box, a native scroller that snaps one picture at a time, never past one (touch swipes it); tonal ‹ › over it on hover or focus from xs, each disabled at its end, none on phones (a tap anywhere on the picture opens it); 12px under it 56px thumbnails (64 from xs, 4px of room round the row for a focus ring) with 12px corners, the chosen one round on the fast spatial spring; the hover state over the picture and the thumbnails.
- **Behavior:** a thumbnail or an arrow shows its picture (its thumbnail chosen at once, not the ones its scroll passes); a press on the picture opens it full screen in `MediaViewer`, which steps through them all — the picture grows out of the gallery's, the gallery follows the viewer, and closing shrinks the picture back into it.
- **A11y:** a named region; the shown picture its one tab stop, ←/→ stepping between them with the focus; each picture its `alt`; the chosen thumbnail `aria-current`; the arrows named by their tooltips.
- **Demo:** `ImageViewer, MediaViewer` — the website kit's five demo photos.

### MediaCardGrid — L3 · `uiKit/MediaCardGrid/`

- **Use when:** a library of uploaded images an admin manages — reuse, sizes, where each is used, deleting the unused ones (yourlab's gallery); pictures by day are `MediaGrid`.
- **Built from:** `MediaCard` (Mantine `UnstyledButton` + `Checkbox`), `LoadingBar`, `useMediaSelection` (from `MediaGrid`), `gridFocus.ts`; `MediaCardGridSkeleton` while the first page loads. The viewer is `MediaViewer`.
- **API:** `items` (the page's pictures, `MediaItem`s in display order), `selection` (`useMediaSelection` of the selectable ids), `onOpen`, `caption(item)` → `{ name, meta }` (what uses the picture, or its kind; its size and upload day: "1.2 MB · 11 Oct 2026"), `marks?(item)` → `MediaCardMark[]` (`icon`, `label`, `count?`: not used, its copies), `label` (the grid's name), `selectAllLabel?` ("Select unused on this page" over the cards: every selectable one, half-checked for some), `loading?` (a refetch: the loading bar on the grid's top edge), `disabled?`.
- **Look:** square tiles with no corners (the owner's call: "gallery part no border radius") in even columns 8px apart (4px on phones), as many as fit at 200px (136px on phones), filling the row; each picture whole (contain) on the frame's tone — the page's grey in light, white in dark, a picture's own white canvas melting into it (multiply) — fading in as it loads, an icon where it fails; its name and facts in white over a dark fade at the bottom; the check a circle in the top-left corner, as Google Photos' (on hover or focus, while anything is selected, always on touch screens; faint with `lockedReason` for a picture in use); the marks small in the top-right corner. Selected, as Google Photos: the picture shrinks into its tile (86%) over the brand's tonal, and the check fills and grows a step.
- **Motion (§6, M3 Expressive's springs):** the cards come in on the default spatial spring (from 92%, a 24ms stagger, capped near half a second) when a page, section or filter shows new ones; the selected picture shrinks on the default spatial spring; pressed, it gives to 96%; the pictures fade in on the default effects spring. Reduced motion: none of it.
- **Behavior:** a press opens the picture (Shift: the range from the last one toggled); one card is a Tab stop, the arrow keys, Home and End move it, Space selects, Enter opens, Esc clears. The page holds the rest: its sections as `ScrollerTabs` in `tabs`, usage and sort in `FilterGroup`, the search, the figures as `StatCard`s, `TablePagination` in the footer, `TableSelectionBar` for the bulk delete, `EmptyState` for nothing found or nothing yet, `ConfirmDialog` before deleting.
- **Do:** The name of what uses the picture on its card; only unused pictures selectable when the action deletes.
- **Don't:** Buttons on the cards; pictures cropped to fill the tile (that is `MediaGrid`'s photo look).
- **Demo:** the Gallery page (`/showcase/gallery`): a media library by section, with the usage and sort filters, the search, the page and the section in the address, the four figures, select all on the page, the viewer's Info ("Used in") with Copy link and Delete, and the delete confirmed.

---

## 14. Tables

### Table — L2 · theme `Table` + `TableScroll` (L3)

- **Use when:** tabular data with columns.
- **Built from:** Mantine `Table`. M3 has no table: the structure is LM3's, and the rows take M3 Expressive's list-row states only where a grid reads them — the hover and press layers on the default effects spring, a selected row (`data-selected` on `Table.Tr`, set with its checkbox) in the secondary container with its content color, the layers over it — never its corners (a row that rounds would cut the column lines). The theme sets `highlightOnHover`, compact rows (`verticalSpacing={8}`) with cells 16px in (`horizontalSpacing="md"` — the same left edge as list rows), `stickyHeader`, outline-variant row lines and a **48px header row** in the container tone (container-high in dark) with 14px dimmed 500 labels that **stays in view** while the rows scroll under the page header — `TableScroll` moves it (`useStickyHead`), since the sideways scroller stops CSS sticky — with a hairline under it once it has left its place; cells 500; the last row has no line (the card ends it). `TableScroll` (`uiKit/TableScroll/`) wraps `Table.ScrollContainer`: a named region keyboard users can focus and scroll, mostly-vertical wheel gestures pass to the page, and `loading` dims the rows under a `LoadingBar` on the card's top edge.
- **The main table in the panel layout** (§10): `TableScroll fill` makes the page's main table fill the panel down to its footer, as Google Drive's lists — its rows scroll in its own box under its header row (CSS sticky), with thin scrollbars shown on hover over its bottom and end edges, the loading bar on the line under its header row; with nothing above it on the page it starts right under the title row. Tables on the panel drop their card's edge, reach 16px past the content's start so the first column's text lines up with the title, and their row actions are plain icon buttons (grey, or their action's own color). Outside the panel `fill` does nothing.
- **Structure:** `Paper p={0}` → (`TableSelectionBar`, while rows are selected) → `TableScroll minWidth={480 | 720 | 820–880}` (3–4 / 5–6 / 7+ data columns — the checkbox, № and actions columns don't count) → `Table`. A section table's **title sits outside the card**, on the page: `<Stack component="section" gap={HEADING_GAP}>` → `Title order={2} size="h4"` → the Paper. **The card around a table is flat, with the rows' hairline edge (`--m3-outline-variant`) in both schemes** — not light's elevated white card, whose edge read as a white rim around the header row; `TableScroll`'s stylesheet does this for any Paper holding a table.
- **Scrolling:** one vertical scroller per page — a table never scrolls on its own vertically, only sideways (the one exception: the page's main table in the panel layout, `TableScroll fill`, below); its 12px scrollbar sticks to the bottom of the screen above the page footer while the table is in view — under a mouse only: on a touch screen the rows swipe sideways with no bar (`TableScroll`), as Google's apps and the website kit's table. Cells stay whole and on one line — never wrapped, never cut: a long value widens its column and the table scrolls sideways. The one exception is a free-text value that can run very long (a company's or a person's own wording): `CellText cutAt={px}` ends it in "…" past that width and shows it whole in a tooltip while the pointer is on it, only when it is cut. Badges in a cell keep their whole label however narrow the column.
- **Phones:** the same table, every column (the user hides columns with Columns, never the breakpoint): it scrolls sideways inside its card, as everywhere else; the pager footer stays.
- **Cell patterns:**

  | Content | Pattern |
  |---|---|
  | Selection | first column, `Checkbox size="xs"`, the cell `data-row-controls` |
  | Row number | `№` column, `w={40}`, at every width, continues across pages |
  | Name + detail | `CellName` (picture, name, detail; `onOpen` makes the name the row's keyboard path; `picture` in place of the photo when the record's picture isn't one — a wide logo whole (48px tall, `sm` corners), an icon as the theme's 48px `tile` ThemeIcon (§4) — or `false` for none; `fit="contain"` shows a product shot or a logo whole, in a frame grey in light and white in dark, its white canvas melting into it — a person's photo keeps `cover`) or `CellText fw={600}` + `CellSubtext` |
  | Status | `StatusBadge` (§22) |
  | Numbers | `ta="end"` and `data-numeric` on th and td: figures of equal width (§3) |
  | Timestamp | `RelativeTime` |
  | Row actions | `TableActions` in a narrow end-aligned last column (`w={1}`, header `ta="end"`), the cell `data-row-controls` |

- **Row press** (`uiKit/List/rowPress.ts`): spread `rowPressProps(onPress)` on `Table.Tr` — **pressing a row does its main action** (open, edit). Presses on its controls and on `data-row-controls` cells, modified clicks, the end of a text selection and clicks in its portals keep their own behavior. The row is not a tab stop: put the same action on a link or button inside it (the name) — its focus outlines the row. A pressable card list uses the same test: `isRowPress(event)` (`uiKit/List`) says whether a click is the card's own press.
- **Row actions** (`uiKit/TableActions/`): the main action is the row press and gets no button. The others are **filled icon buttons** (`TableAction`: M3 Expressive's 32px extra small icon button with its 20px glyph, aria-label + Tooltip), each in its action's color from `uiKit/TableActions/actionColors.ts` — the same action has the same color everywhere (history `brand`, edit `teal`, duplicate `indigo`, view `green`, retry / revert `orange`, run `lime`, email `cyan`, suspend `yellow`, billing `violet`, invoice `cyan`, failures and delete `red`; back and insert `gray`; anything else the brand). **Up to 3 actions** all show; **with 4 or more**, the first 2 show and the rest go in a **tonal ⋯ menu** in the third slot, so a row never holds more than three buttons. **On phones only the ⋯.** Destructive actions (`destructive: true`) are red and last — after a divider in the menu, red there too, and their row hovers red (the menu's 8% hover layer takes the item's own color).
- **Rules:**
  - A row that only opens something has **no actions column** — the row press is enough.
  - Every column shows at every width — on phones the table scrolls sideways in its card; the user hides columns with `ColumnsMenu`, never the breakpoint.
- **Do:** The row press for the main action; the name as its keyboard path; numbers aligned to the end, with their units in the header; secondary columns hideable in Columns.
- **Don't:** Striped rows; a title inside the table's card; a button for the row's main action, or more than three buttons on a row; wrapped cells; a fixed-height table with its own vertical scroll, or a list in place of the table on phones.
- **In code, don't:** Icon buttons without `aria-label` and a Tooltip.
- **Demo:** `Table` (search, Columns, sorting, row press, row actions, selection, pager, empty state).

### SortableTh — L3 · `uiKit/SortableTh/`

- **Use when:** a column the user can sort.
- **API:** Mantine `Table.Th` props + `direction` (`'asc' | 'desc' | null`) + `onSort`. Use `ta="end"` on numeric columns: the arrow then leads, so the label keeps the column's end over its figures (Material's data table). The label stays in the header's color whichever column sorts; the arrow shows which one.
- **A11y:** sets `aria-sort`.
- **Do:** Sort only columns people compare (names, dates, amounts).
- **Don't:** Sorting a column whose order means nothing (free-text notes); a header sort and a FilterGroup sort chip on the same table.
- **Demo:** `Table` (sorting).

### TableSelectionBar — L3 · `uiKit/TableSelectionBar/`

- **Use when:** table rows (or a list's rows, or a grid's pictures — the Gallery) have checkboxes and there are bulk actions. The header's checkbox selects the page's rows.
- **Built from:** Mantine `Group`, `Text`, `ActionIcon`, `Tooltip`.
- **API:** `count`, `onClear`, `disabled?` (a bulk action is running), `children` (the bulk actions: `AdaptiveButton iconOnly` — an icon named by its tooltip, as Gmail's, Drive's and ChromeOS Files' selection toolbars, in its action's color, the destructive one in `ACTION_COLOR.delete` and last; a scope action that changes the selection — "Select all 120 matching" — a bare text `Button`, which the bar styles; §21).
- **Look:** M3's contextual action bar, a labeled region: the ✕ (Clear selection, its tooltip), the count ("Selected: N"; on phones the number alone, as Gmail's), then the bulk actions as plain buttons in the bar's tone. On the tonal primary, or in the panel's title row in the text color with the count in the title's size.
- **Where:** in the panel layout (§10) it takes the page's title row while rows are selected, as Gmail's and ChromeOS Files' do (`usePageHeaderSlot`; the title, search, actions and profile step out of view and out of the tab order); elsewhere, in a `PageLayout` with a `footer`, it covers the footer (the pager steps out of view until the selection clears — `usePageFooterSlot`), with nothing for the page to wire; on a page without a footer it sits on the table's top edge, above its header.
- **Rules:** destructive bulk actions confirm first; the page clears the selection after a bulk action.
- **Do:** The count and Clear first, the bulk actions after, each in its action color; the destructive action red and last, confirmed first.
- **Don't:** Bulk actions that act on a single row — those go in the row; the selection bar in the page header; a second selection bar on the table while the footer shows one.
- **Demo:** `Table`.

### TableSkeleton — L3 · `uiKit/TableSkeleton/`

- **Use when:** the table's data is loading the first time (a refetch keeps the rows: `TableScroll loading`).
- **API:** `columns` (match the header), `rows?` (default 5). Render it **in place of `Table.Tbody`**, under the real `Table.Thead`.
- **Do:** As many skeleton columns as the real header; the real header above it, so the table doesn't jump.
- **Don't:** A skeleton on a refetch — the rows stay, dimmed.
- **Demo:** `TableSkeleton`.

### RelativeTime — L3 · `uiKit/RelativeTime/`

- **Use when:** a timestamp cell. Shows "2 days ago" in the cell's text color; the exact date and time on hover. **API:** `value` (ISO string).
- **Do:** Relative time in tables, the exact time on hover.
- **Don't:** Relative time where the exact moment matters (an invoice date).
- **Demo:** `Table` (Last active).

### ColumnsMenu — L3 · `uiKit/ColumnsMenu/`

- **Use when:** a wide table where the user may hide columns.
- **API:** `columns` (only hideable ones — never identity, status or actions), `value`, `onChange`, `size?`.
- **Rules:** at the end of the filter row (`FilterGroup actions`), shaped like its chips (M3's filter chip: as tall, the outline-variant edge, 8px corners, the icon in the primary — §17), never in the page header; the menu stays open while toggling.
- **Do:** Only optional columns in it.
- **Don't:** Hiding the name, the status or the actions column.
- **Demo:** `Table` (Columns).

### DraftNumberInput — L3 · `uiKit/DraftNumberInput/`

- **Use when:** a number cell in an editable table, or any number field bound to a numeric draft.
- **API:** NumberInput props + `value` (number, `NaN` = empty) + `onChange(number)`.
- **Why:** it keeps the half-typed text ("12.", "-") instead of re-formatting on every keystroke.
- **Do:** The unit in the column header or the field's affix.
- **Don't:** Reformatting the number while it is typed.
- **Demo:** `DraftNumberInput`.

### useRowDrag + RowDragHandle — L3 · `uiKit/RowDrag/`

- **Use when:** the user orders rows by hand (a list or a table body).
- **API:** `useRowDrag({ ids, getName, onReorder(from, to), disabled?, insets? })` returns `listProps` (on the element whose children are the rows — a `SegmentedList`, a `List`, `Table.Tbody`), `handleProps(index)` (each row's `RowDragHandle`), `statusProps` (one `RowDragStatus` beside the list) and `move(from, to)` (for Move up / Move down actions).
- **Behavior:** drag the grip with a mouse, pen or finger, or focus it and press ↑ / ↓; the lifted row is M3 Expressive's dragged item (`ListTokens`, `ReorderListTokens`): a tile with 16px corners in the tertiary container, its content in that container's color, with the shadow of a raised surface (a table's row takes the tone and shadow, its corners stay square); passed rows slide aside and a drop glides into place on the fast spatial spring, the scroll area scrolls near its edges, Esc cancels; each move is announced ("moved from position 1 to 2"). A change of `ids` (a refetch) cancels a drag in progress. Reduced motion: no slides.
- **Look:** the grip is M3's 40px standard icon button with a 24px drag glyph; a list row led by it keeps M3's one-line 56px, 8px above and below (as with a 40px avatar).
- **Do:** A visible grip on every row; Move up / Move down in the row's menu too.
- **Don't:** Drag as the only way to reorder.
- **Demo:** `SegmentedList, useRowDrag, RowDragHandle`.

---

## 15. Stat Cards

### StatCard — L3 · `uiKit/StatCard/`

- **Use when:** KPIs — a few headline numbers above a dashboard or list.
- **Built from:** Mantine `Paper`, `Text`, `Skeleton`, `StatisticNumber` (a `RollingNumber` that rolls in on mount, grouped the language's way), `FieldHelp`.
- **API:**
  - `label`, `icon`.
  - `value?`: `RollingNumber` props such as `value`, `prefix`, `suffix`, `decimalScale`, `thousandSeparator`. `valueText?`: a value that isn't a plain number ("1.5 h", "—", "Active"), in the same face. Neither = its skeleton.
  - `color?` (rates: §2 thresholds), `caption?` (the period, e.g. "Last 30 days"; its line is kept when empty, so cards in a row match), `help?` (an ⓘ beside the label).
  - `meter?`: the figure as a share of a whole, 0–100 and more (a quota in use): a 52px donut with its percent beside the value and caption, in the value's color, in place of the icon.
  - `change?`: the change since the period before, in percent: a trending arrow and "+12%" (green) or "−2.1%" (red) before the caption, as the website kit's StatCard.
  - `onClick?`: the card opens what it counts (a filtered list) — the whole card is one button, a chevron after the value, M3's hover and press layers over its tone and M3 Expressive's card elevations (hovered it rises a level, §13 Paper); no `help` on it (a button can't hold one).
- **Rules:** lay out in `SimpleGrid cols={{ base: 2, md: 4 }} spacing={CARD_GAP}`; the value is 24px 700 and rolls in (not under reduced motion).
- **In the panel layout** (§10): a filled card — the secondary, the window's own grey, with the soft line as its edge, the figure in the text face. Every card on the panel takes the same tone and edge (`--page-group-tone`, `--page-group-edge`), so each stands out from the white panel; grouped lists (segmented, expandable) take the tone only, with no edge.
- **Do:** 2 to 4 cards in a row, each one number with its label and period; color only when it means a threshold (§2).
- **Don't:** A chart, a list or several numbers in one card; a different card height per card in a row.
- **In code, don't:** A plain number as `valueText`; `Grid` for stat cards.
- **Demo:** `StatCard` — four in a row, as SalesBridge's dashboard: label and icon, the figure, the period.

### Stat — L3 · `uiKit/StatCard/`

- **Use when:** one figure on its own, as a page's headline number ("1,200+ clients") — no card, no period.
- **API:** `value` (`RollingNumber` props), `children` (what it counts), `caption?`, `size?` (`display` by default: 36/44, 45/52 from sm; `headline`: 32/40).
- **Don't:** It in a KPI row (that is `StatCard`); several in one line without space between them.
- **Demo:** not shown in the showcase (a page's headline figure, not a dashboard's).

### SplitFlapTimer — L3 · `uiKit/SplitFlapTimer/`

- **Use when:** a countdown that matters to the person (a departure, a sale's end, a held booking) or a running timer, shown as an airport board: days (while there are any), hours, minutes and seconds.
- **Built from:** Mantine `Box`, `useReducedMotion`, `useDocumentVisibility`; its clock in `flapClock.ts`, the same file as the website kit's SplitFlapTimer.
- **API:** one of `to` (a moment: Date, ms or ISO string), `duration` (seconds from when it mounts; a new `key` starts it again) or `from` (counts up); `label?` (what it counts down to: over the board, title small in on-surface-variant, and the start of its name); `size?` (`md` by default: 36px digits, M3's display small; `sm` 24px, headline small; `lg` 57px, display large); `onDone?` (a countdown reached zero, once).
- **Look:** each unit two tiles over its name (label medium, on-surface-variant), the units parted by a ":" — as M3's time selector draws its digits: the highest container, on-surface digits at 500 with tabular figures, 8px corners (shape small); a tile 4:3 tall with a 1px hinge in the surface's tone. Every size is in em of the digits, which shrink to fit a narrow container (a container query), so a phone shows the whole board.
- **Motion:** a digit's change flips its tile — the old top half falls over the hinge on the emphasized accelerate curve (150ms), the new bottom half lands on the emphasized decelerate one (250ms); under reduced motion the digit just changes. It ticks on its clock's own seconds and not while the page is hidden; it catches up as it shows.
- **Accessibility:** a `timer` named by its time in words, to the minute, in the language shown ("Departs in: 3 days, 4 hours, and 26 minutes"); the board is hidden from screen readers.
- **Don't:** It for a figure that isn't time (that is `StatCard` or `Stat`); a moment in a list or a table (that is `RelativeTime`); several on one screen.
- **Demo:** `SplitFlapTimer`.

---

## 16. Charts

### Charts — L1 · `@mantine/charts` + `ChartLegend` (L3)

- **Use when:** a figure over time: `AreaChart`, the one chart the kit shows (no bar chart, no Bar / Line switch). `recharts` only for what Mantine charts can't do.
- **Chart card:** a `Paper` → a title row (`Title order={2} size="h4"`) → the chart at a fixed height — 220px for a chart among other cards, 300px when it is the page's main content — the same for its `Skeleton` while loading, so the card never resizes → `ChartLegend`.
- **Look:** quiet dashed guides in the decorative line (`gridAxis="x"`, `gridColor="var(--m3-outline-variant)"`, `strokeDasharray="4 4"`), no tick lines, 11px dimmed ticks in the body font.
- **ChartLegend** (`uiKit/ChartLegend/`): pills under the chart — color dot, label and total, no percentage; pressing one hides or shows its series (`aria-pressed`). API: `label`, `items: { key, label, color, value? }[]`, `hidden`, `onToggle`; pass the chart only the series not hidden.
- **Rules:** series in M3's roles, as the website kit's charts: `var(--m3-primary)`, the status inks (`var(--mantine-color-green-light-color)` success, `var(--m3-error)` failed…), never Mantine's raw shades (`green.6`). The tooltip's title names the day in full in the user's language ("Thursday, October 22": the rows' `dataKey` holds it, the axis's `tickFormatter` shortens it to "Thu"), never an ISO date, as the website kit's.
- **Over time** (a week, a month): `AreaChart` — monotone lines without dots over their areas at 16% (`curveType="monotone"`, `withDots={false}`, `fillOpacity={0.16}`, no gradient), the same guides and ticks.
- **Do:** One message per chart, its title saying it; the legend under the chart, its pills toggling series.
- **Don't:** More than about 6 series in one chart; color as the only way to tell series apart — the legend names them; 3D charts; a pie for more than 4 parts.
- **Demo:** `AreaChart, ChartLegend`.

---

## 17. Dashboard & List Pages

**Dashboard order:** filters → stat cards → chart cards → section tables.
**List page:** `PageLayout` (`search`, `overflowActions` / `fab`, `filters`, `TablePagination` in `footer`) → table or `EmptyState`.

### FilterGroup — L3 · `uiKit/FilterGroup/`

- **Use when:** any filtering on a list or dashboard — the one filter bar, Google style, no drawer or sheet.
- **Not when:** free-text search → `SearchBar` in the header; bulk actions → `TableSelectionBar` (§14).
- **Built from:** Mantine `Button`, `Menu`, `Popover`, `Combobox`, `DatePicker`, `RangeSlider`, `Scroller`, and the kit's `AppModal` + `DialogList` (via `FilterChip`, `FilterChipCombo`, `FilterChipDialog`, `FilterChipPanels`).
- **API:**
  - `fields: FilterField[]`, `values: FilterValues`, `onChange(patch)` (only the changed keys), `leading?` (a control before the chips, set off by a hairline — e.g. a small mode switch as tall as the chips: a `SegmentedControl` with `styles={{ root: { '--seg-h': 'var(--chip-h)' } }}`. **A list page's views with counts — All / My tasks / New — never go here: they are `ScrollerTabs` with `count` in `PageLayout tabs`, under the header and above the filters (§26)**), `actions?` (e.g. `ColumnsMenu`), `size?` (sm), `withClearAll?` (default on), `disabled?` (e.g. while the list loads).
  - **Field:** `key`, `label`, `icon?`, `pinned?`, `defaultValue?` (what the screen falls back to when cleared, e.g. a period's "Last 30 days"), `disabled?`, plus a type:
    - `select` takes `options` and `clearable?` (`false`: a sort order — always holds a value, shows "Sort: Newest" with no ✕, "Clear all" leaves it);
    - `multi` takes `options`;
    - `date` takes `compact?` (one-month calendar), `presetLabels?` (a preset pick reads as its name), `defaultPreset?` (the preset the field's `defaultValue` is — `'thisMonth'`, `'last30'`) and `pastOnly?` (the calendar stops at today);
    - `toggle` has no extra props;
    - `range` takes `min`, `max`, `step?`, `format`.
- **Look:** M3's filter chips (`FilterChipTokens`): 8px under a button of their size (32px at sm; a shell may name its own height, `--filter-chip-h`), 8px corners, an outline-variant edge with the label in on-surface-variant and the leading icon in the primary; set, the secondary container with no edge, the label and icons in its content color. A set chip with no icon of its own leads with ✓, which slides in (its slot widens on the fast spatial spring as it fades in on the slow effects one); the colors change on the default effects spring. `ColumnsMenu` at the row's end takes the same shape.
- **Behavior:**
  - **Pinned field:** always shown as an unset chip `icon Label ▾`.
  - **Set filter:** a tonal chip `icon Value ✕`, read as "Label: Value"; the ✕ clears it. A field that holds its `defaultValue` or can't be cleared stays unset (outlined) with its value and ▾.
  - **Unpinned field:** sits behind "+ Add filter"; picking it adds its chip already open (a toggle is simply switched on); closed without a value, it goes away again. A **single** unpinned field shows as its chip — no Add filter for a menu of one.
  - **Clear all:** shown while any filter is set to something other than its default.
  - **Add filter** and **Clear all** are text buttons as tall as the chips.
  - **Date range:** applies once both ends are picked; a start date alone stays in the panel. The panel is the kit's `DateRangePanel` (§18): the picked range as the headline (the chip already names the filter), quick ranges as pills, the M3 calendar — one month with `compact` (and always below md), stopping at today with `pastOnly`. **On phones the chip opens Google's full-screen `DatePickerDialog` instead** (no room for a calendar under a chip): no quick ranges, Save applies once both ends are picked, the chip's ✕ unsets. A range two quick ranges cover (on the 1st This month is Today; on the 30th of a 31-day month Last 30 days is This month) is named by the field's `defaultPreset` when that is one of them — so a page's starting period keeps its name every day — otherwise by the calendar one (Today, This month, This year), in the chip and the pills alike (`presetFor`). **A date field with a `defaultValue` from a preset always names it in `defaultPreset`.**
  - **Lists:** select and multi open the same lists as ComboSelect and MultiCombobox (§19).
  - **A dialog picker** (`dialog: true` on a select or multi field, when the picks should be made together and applied at once): the chip picks in the kit's list dialog in an `AppModal`, full screen on phones (`FilterChipDialog`) — search (focused on desktop only), a "Select all" row over the matches with the count picked, the compact (sm) rows with the checkbox at the end and the full name, windowed (`useVirtualRows`), and Apply (Cancel beside it on tablets and desktop; the ✕ on phones); the filter changes once, on Apply. A single-choice list applies the option pressed. Other fields keep the menu.
  - **Layout** (`filterLayout.ts`, set by `PageLayout filters`): chips wrap with 8px gaps on desktop; below md one row that scrolls sideways within the page's side margin (like `ScrollerTabs`), "Add filter" and "Clear all" at its end.
- **Rules:**
  - **One period control per page:** a `date` field with `compact` + `presetLabels` (the kit's standard), never a period select beside it.
  - Keep the screen's own shape in the URL or store and map it to `FilterValues` with two small functions.
- **Do:** The filters people use most pinned, the rest behind Add filter; one period control per page.
- **Don't:** A labelled filter form, a filters drawer or a sheet; a hand-built row of selects; search as a filter chip.
- **Demo:** `FilterGroup` (every field type).

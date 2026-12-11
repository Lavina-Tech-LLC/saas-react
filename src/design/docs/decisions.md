# LM3 — Design decisions log

What changed in the design system, when, what it replaced and why — newest first. The rules themselves live in the
LM3 sections named here; this log keeps a settled decision from being argued again, or quietly undone. **Every design
decision gets a line here in the same commit that changes LM3** (§31).

Each entry: **the decision** — what it replaced — why. (§ where the rule lives.)

## 2026-12-09

- **The panel layout's desktop sidebar folds into the navigation rail, as Gmail's** (the owner: "add navigation rail
  for desktop view"): the ☰ before the logo folds it into M3 Expressive's collapsed rail and the rail's ☰ unfolds it,
  remembered in this browser with the classic layout's `nav-collapsed`, the panel taking the room on the same default
  spatial spring — replaced the panel layout's sidebar that never folded ("no ☰ and no folding"). The rail is the
  shell's own `NavRail` in the panel's colors, on the window's tone, with no line under its ☰ and no avatar row: the
  profile stays the avatar at the end of the page's title row (its menu naming the build), as Gmail keeps it, rather
  than a second one at the rail's foot; the app's announcement goes under the title row beside the rail, as on
  tablets. Tablets keep their drawer and phones theirs. In both layouts the ☰ that takes the pressed one's place now
  takes the focus, which was lost with the pressed one. (§10, §12, §24)

## 2026-12-04

- **Two backgrounds everywhere, no third tone for a surface** (the owner: "do not choose your own tone"): the primary
  (`--m3-surface`: white, the card tone in dark) for dialogs, sheets, menus and the viewer's info panel; the secondary
  (`--m3-group`: `#F0F4F9`, the page's `#131314` in dark) for the window, the sidebar and phone drawer, filled cards and
  every grouped list, segmented list and accordion on the primary — in a dialog or sheet too (`--m3-dialog-tile`).
  Replaced the high container for dialogs, the low container for sheets and drawers, white or the highest container
  for tiles in them, and the low and highest containers for elevated and filled cards. (§1, §5, §10, §13)
- **A side sheet's details sit in the kit's grouped List** (one container, hairlines between the rows) — the plain
  rows didn't read as a list. (§20)
- **The website kit's sidebar keeps Components open as React's does**: opened with one of its pages and left as the
  user leaves it when they go to the Gallery (kept for the tab); only a Gallery page opened afresh starts closed. (§12)
- **The website kit's Table holds its header row under the page's top edge as React's TableScroll** (the same scroll
  timeline, the same fallback). (§14)
- **`BottomSheet expandTo` expands the sheet, as M3's goes from partially expanded to expanded** — it opens at its
  content's height, half the screen at most, and grows to `expandTo`% of the screen's height (`true`: 90; 100: the
  whole screen, no corners): its top dragged up grows it with the finger, dragged down shrinks it back and, from its
  first height, closes it; past 56px or flung it settles in the next height; the handle expands and collapses it
  (`aria-expanded`). The owner asked for a bottom sheet expandable to 100%, 90% or n%; the website kit's `BottomSheet`
  takes the same. The Components page's share sheet expands to 90%, with enough ways to share to need it. (§20)
- **The sheets' section shows the modal side sheet's details in a `List`** — a row each, the value over what it is
  under its icon, as a contact's details; the standard side sheet's demo (its Details button and the sheet under the
  buttons) went: the owner called it weird. `SideSheet modal={false}` stays in the kit. (§20)
- **The Navigation group shows its parts plainly, and SearchBar and NavigationRail not at all** — the tabs' two rows
  without placeholder panels (the website kit's `Tabs` gives a tab with no content no panel, as ScrollerTabs does); the
  app bar, navigation bar, header and footer edge to edge in their cards (a flush card), not framed again inside them;
  the drawer opened from a labelled tonal button (`NavDrawer openerLabel`, the website kit's `openerKey`), as the
  sheets' buttons open theirs, not a lone ☰. SearchBar (the website kit's `Search`) and NavigationRail stay in both
  kits but out of both showcases: the owner's call. The owner called the page weird. (§12, §31)
- **One word over the table's section: "Table"** — its parts' list (TableScroll, SortableTh, CellName, TableActions,
  TableSelectionBar) made the heading a sentence. (§14)
- **No bar chart: the kit's one chart is `AreaChart`, over time** — the BarChart sections, the website kit's `BarChart`
  and the Bar / Line switch went; nothing used them. (§16)
- **A running or processing status wears `sync`**, never a spinner's glyph: a still one read as stuck loading. (§15)
- **An AppAlert's action is a compact light button in the severity's color** (a soft tint under its ink) — replaced the text button, which read
  as more of the alert's text. The AnnouncementBar keeps its text button. (§24)
- **The sticky table header moves on the page scroller's scroll timeline** where the browser has one (the scroll
  handler stays for the rest) — the handler moved it a frame after the rows, so it trailed with a gap under the page
  header while scrolling. (§14)
- **The showcase's figures are four plain stat cards in one row, as SalesBridge's dashboard (label and icon, the
  figure, the period; two to a row on phones, four from md)**; the Stat, a page's headline figure, isn't shown there, nor is the Carousel. The page feedback's two states sit one under
  the other with a divider — side by side they read as one screen.
- **Both kits' Components pages title every section with the same words: React LM3's names for its components** —
  each kit named the components in its own names ("ActionIcon" over React's section, "IconButton" over the site's),
  so the two pages read differently (2026-12-03's entry below); the owner asked for the same labels. React's names stay
  its code names; the website kit's `/kit` takes them from `NAMES` in `src/showcase/groups.ts`, and its README maps
  each to the website kit's component. (§31)
- **Both kits' Components pages show each component by itself, with no stand-in page around it** — grey skeleton
  blocks and fake pages framed the demos (the navigation bar under a stand-in page, the header over a grid of grey
  cards, the rail and the standard side sheet beside one, the sheet's details scrolling inside a 384px frame), the FAB
  section was a 340px card kept empty for the FAB menu, the announcement stack sat under 250px of empty card, the two
  button groups ran together in one row, the page feedback stood under stand-in page titles. Now a hairline frame only
  where a component needs a box (a bar at a phone's width, the rail's column, the header, the footer, the standard
  sheet's edge), sized to it; the FAB menu opens over the page, as a screen's; the stack sits beside the bars and fans
  out over their height; the groups one under the other; the search says what it searched for in a snackbar. The
  owner: "simple separated", show what we have, not more. (§31)
- **`BottomSheet sheetOnDesktop` keeps the bottom sheet on desktop** — the Components page's Bottom sheet button opened
  the AppModal from md up, the sheet's desktop form (the 2026-10-29 rule, which stays every screen's default); the
  owner asked why a modal shows for the bottom sheet. The prop keeps the sheet at every width; the website kit's
  `BottomSheet` takes the same. (§20)
- **Calendars start the week on the UI language's first day** — Mantine's Monday in every language; now
  `DatesProvider`'s `firstDayOfWeek` from the browser's week data (`lib/dayjs.ts` `firstDayOfWeek`: Sunday in en,
  Monday in ru and uz), as the website kit's calendars and Compose's DatePicker — the owner compared the two kits'
  pickers and asked for one look and behavior. (§18)
- **The picked day, a range's ends and the picked month or year fill with Primary (`--m3-indicator`, on-indicator
  digits)** — they were Mantine's filled brand (a dark brand blue with white digits in dark); M3's
  `DatePickerModalTokens` take Primary — tone 80 (#A8C7FA) with On Primary in dark, as the ring round today and the
  website kit's picker. Where the kits differ in color, M3's wins. (§18)
- **The website kit's date and time fields are React LM3's DatePickerInput and TimeField** — the site's docked picker
  was Google's 360 × 454 one (Month ▾ ‹› Year ▾ ‹›, six weeks of 48px cells, Cancel and OK, a separate calendar
  button) that opened over the page and scrolled, its range panel showed preset names, outlined chips and the months
  before the range, and its time dialog was Compose's; now the field opens the drop-down React's draws (314 × 279,
  the compact calendar, levels up to the months and the years, a pick closes it, flipping above where there's no
  room), the range panel and the time dialog React's. React LM3 is the reference for layout and size. (§18, §19)
- **A date field writes the date as its language does (dayjs's localized `LL`)** — Mantine's English "MMMM D, YYYY"
  read "декабрь 12, 2026" in Russian; now "12 декабря 2026 г.", "12 Dekabr 2026", as the website kit's. (§18)
- **The website kit's Select and MultiSelect menus are React LM3's option lists** — they sat flush with the field, had
  no edge (a reset cancelled it), 16px insets, 48px rows under a mouse and no height limit; now 8px from the field,
  the hairline edge, 12px in, 40px rows under a mouse, scrolling past six and a half rows. (§19)
- **The TextInput section shows the field and the password alike, the password in a form of its own** — the browser's
  password manager took the field beside the password for its user name and offered passwords there. (§31)
- **A component phones never show (Breadcrumbs) has no section on phones** — its card stood empty. (§31)

## 2026-12-03

- **LoadingIndicator draws and moves as the website kit's (Compose's LoadingIndicator)** — a `clip-path` of seven
  polar approximations morphing on the standard curve over three even turns, the contained shape shrunk to 62% and,
  with reduced motion, a slow turn — MaterialShapes' seven shapes (the website kit's 128-point data) springing into the
  next every 650ms a quarter turn more, the whole turning once every 4666ms; still with reduced motion. (§24)
- **Every motion is the same in both LM3 kits, as Compose's code moves it (Material Web's for the web's own focus
  ring)** — the website kit drew Material Web's: its field label slid over 150ms on the standard curve, its notch and
  focus line on 150ms emphasized; its ripple was a soft circle growing 450ms, in at 105ms and out over 375ms; its switch
  handle snapped while pressed and its colors took 67ms; its checkbox scaled in over 350ms; its chips' ✓ faded in on the
  slow effects spring; its drawer's scrim came in on the default spatial spring; its snackbars slid up; its connected
  buttons' colors switched at once; its bar's pill grew on the default spatial spring and its rail's from the start
  edge. React's notch and placeholder switched at once, its ripple started at nothing under the pointer at 12%, its focus
  ring stood still at 2px, its dialogs faded out on the fast effects spring, its FAB toggle's colors faded apart from its
  shape, its navigation pills only changed color, its progress indicators ran the older Material timing (1.4s ring).
  Now: the field label, notch and focus line on the fast spatial spring, the placeholder slow in and fast out
  (TextFieldImpl); Compose's ripple (RippleAnimation: 75ms in, 225ms grow from 30% to 10px past the host while moving to
  the center, 150ms out, 10%); the switch handle on the fast spatial spring pressed too (ThumbNode); the checkbox box
  default effects in, fast effects out, its mark drawn on default spatial and snapped off after 100ms; a chip's ✓ in on
  fast spatial and default effects; the drawer's scrim on default effects both ways; snackbars from 80% (SnackbarHost);
  connected buttons' colors on default effects (React's); navigation pills growing from the centre on fast spatial, fading
  in on default effects (NavigationBarItem); the FAB toggle's colors on its fast spatial progress (ToggleFloatingActionButton);
  dialogs out over 150ms and full-screen ones over 200ms on emphasized accelerate (Android's dialog animation); the
  progress indicators on Compose's current keyframes (ProgressIndicator.kt); the focus ring Material Web's (3px, to 8px
  and back over 600ms). (§6)
- **Both kits' Components pages name the same components over each section, in each kit's own names** — the website
  kit's /kit named sub-parts React's headings leave out ("SplitButton, SplitButtonItem", "Menu, MenuItem, MenuGroup")
  and one name where React has two ("Toolbar" for FloatingToolbar, DockedToolbar): a sub-part isn't named, and a
  variant the website kit draws with a prop is written as its prop (`Toolbar type="docked"`, `Tooltip rich`), as
  `ProgressIndicator type="circular"` was. (§31)
- **The website kit's /kit takes React's tones at every width: the dark surface is the container (#1E1F20), the low
  container stays M3's (#1B1B1B) and only an elevated card steps up to the high one** — the site raised every
  low-container part to the high container in dark (an elevated chip, button or sheet was #282A2C, React's #1B1B1B) and
  kept M3's darker surface (#131314) on phones. (§1)
- **A compact window's margin is M3's 16px in the website kit too** (`Container`; its Footer in React) — it was 12px,
  "so a phone's cards and lists get the width", against React's 16px pages; the bar's icon buttons still reach 8px in.
  (§7)
- **An icon button at xs is M3 Expressive's XSmall, 32px**, as the xs button (XSmallIconButtonTokens) — it was 34px, on
  the control scale. **A tile's icon is 18px** (BasicDialog, FormSection), M3's small icon, as the website kit's — it was
  17px. A field's help button is named for its field ("Help: Tax ID") in both kits. (§9, §18)
- **The image uploader is React's in both kits: one 200px frame, empty or filled — centred in the dashed drop area a
  40px tonal icon and an XS tonal Upload; with an image, the picture whole on the high container, Replace and ✕ (XS)
  8px in from its bottom corner — its size and limits in tabular figures** — the website kit's frame was ~218px with a
  48px icon and a 40px Upload, its filled state a file name and size, its figures proportional; React's empty state sat
  7px low (Mantine's inner wrapper in a grid beside the hidden input) — the owner: the kits match, React's look where
  M3 says nothing else; tabular figures where numbers line up (§3). (§18)
- **A row drag grip is M3's 40px icon button (a 24px glyph) and its list row stays M3's one-line 56px, 8px above and
  below as with a 40px avatar, in both kits** — React's grip was 34px (the input-xs icon button), the website kit's
  rows 60px (10px above and below its 40px grip) — M3's standard icon button and ListItem's one-line height. (§14)
- **Avatar's default is 40px, M3's, as the website kit's** — Mantine's md, 38px. (§13, Appendix B)
- **A carousel item's mask is the highest container until its picture loads, in both kits** — the website kit's was
  clear, the page showing through — React's Carousel.module.css. (§13)
- **FieldHelp is M3's 32px XS icon button, 6px from a field's end, in both kits** — React's was 28px, the website
  kit's glyph on-surface-variant — IconButtonXSmallTokens; React's glyph in the text color stays. (§18)
- **A FormSection's title is M3's title medium (16px at 500) and its fields stand 16px across and 24px down, in both
  kits** — React's title was the h4's 600, the website kit's fields 16px apart down too — TypographyTokens TitleMedium;
  the rows as React's forms lay them out (`SimpleGrid spacing="md" verticalSpacing="lg"`). (§18)
- **An alert's 18px icon sits in a box its own width and its ✕ is M3's 32px XS icon button, in both kits; the website
  kit's alert action is React's compact text button (9px sides, a 20px icon 8px before the label, 8px under the line
  when it wraps)** — Mantine's 20px icon box set React's text 2px further in, its ✕ was 20px; the site's action had
  10px sides, a 16px icon 6px before the label and 4px under the line — IconButtonXSmallTokens, React's
  AlertActionButton. (§24)
- **The AnnouncementBar's action is M3's XSmall text button (32px, 12px sides) and its ✕ the 32px XS icon button, in
  both kits; on phones React's bar puts the action under the message, as the website kit's** — React's was the 26px
  compact button with a 22px ✕, and on phones it kept the action at the row's end, the message wrapping beside it —
  ButtonXSmallTokens, the website kit's banner. (§24)
- **Breadcrumbs are Google Drive's in both kits: plain links on 32px pills with the hover and press layers, a 20px ›,
  48px rows, the first label on the trail's edge, none on phones** — React's links underlined on hover with an 18px ›
  4px from them, shown on phones too — Drive's path bar, the website kit's. (§12)
- **A top app bar's title is 52px in after its navigation icon, and a site header on a phone puts its ☰ 8px in, in
  both kits** — the website kit's title was 56px in, React's Header logo 56px after its ☰, the site's header ☰ 4px in
  on phones (its 12px margin less the 8px pull) — Compose's TopAppBar: 4dp in, then the 48dp navigation box. The ☰
  of a header, the rail and the NavDrawer is the standard icon button, a bar's ☰ in on-surface (AppBarTokens); React's
  were Mantine's subtle gray. (§11, §12)
- **The Header holds the language and theme menus (`controls`): in the bar from sm, 8px apart, the main action 16px
  after them with its edge on the content's (hidden on phones), and at the NavDrawer's foot below sm** — React's demo
  put them in `actions` 4px apart and kept them and the action in the bar on phones; the site's links stood 16px after
  the logo (now 24) and its call to action 8px past the content edge — the website kit's Header. (§12)
- **Disabled buttons are Compose's in both kits: a 10% container, an outlined button's outline the outline variant at
  10%, an outlined icon button's at 38%, the content on-surface at 38%** — React's containers and outlines took
  on-surface at 12%, the website kit's label on-surface-variant (Compose's token, marked outdated in its own source) —
  FilledButtonTokens DisabledContainerOpacity 0.1, `outlinedButtonBorder`, OutlinedIconButtonTokens DisabledOpacity;
  `--m3-button-disabled`, the elevated button, the connected group's segments and the pager's arrows (Mantine faded
  them to 40%) too. (§9, §21, §25)
- **A button at xs is 32px, M3 Expressive's XSmall** — 34px, the control scale's xs — as the website kit's and
  ButtonXSmallTokens; the other xs controls (pagination, segmented, input-size icon buttons) keep 34. (§9)
- **Every table swipes sideways with no bar on a touch screen** — only TableScroll's did; a table straight in
  `Table.ScrollContainer` showed the mouse's 12px bar — as Google's apps and the website kit. (§14)
- **The website kit's tables, charts and pager follow React's** — the sort header plain text with no pill or state
  layer (React's SortableTh, as Google Drive's column headers), the selection column 48px; StatusBadge's icon 4px
  before its label on a 24px line; the rows-per-page choice 12px in, its 18px arrow 8px from the end; a chart's
  height its plot and 30px day row together (Recharts' `h`: a 190px plot in 220), 11px axis labels in a 30px value
  column, the top value hanging inside the plot, the first day centred on its point, the legend 24px under. (§14, §16)
- **The website kit's gallery arrows stop at the first and the last picture, each disabled there** — they went round
  from the last to the first — as Google Photos and React's ImageViewer. (§13)
- **Inside a card on the panel a part on the page's surface takes the card's tone, and the panel's lines are the text
  color at 10%, in the website kit's /kit too** — its frames inside cards stayed white (#FFFFFF, the page's #1E1F20 in
  dark) on the card's grey with outline-variant lines — as React's panel (AppLayout.module.css). (§10)
- **MediaViewer opens and closes with M3's container transform, and zooms as the website kit's ImageViewer** — it faded
  in on the fast effects spring over a 40% scrim, its picture rendered by React with its own zoom (`MediaViewerStage`,
  `useZoomPan`) — as Google Photos and the website kit: the picture grows out of its page picture (`data-media-source`,
  `data-media-clip`) on the slow spatial spring and shrinks back into the one it shows on the default spatial one, on
  black; the site's controller is ported as it is (`viewer.ts`, `stage.ts`, `gestures.ts`), so steps, keys, touch,
  wheel and pinch, double tap and the limits are the same in both kits. Copy link in the Gallery copies the absolute
  address, as the site's. (§13)
- **The page's scrollbar lies over its end edge in both kits, with Google's apps' thumb in every ScrollArea** — the
  website kit's /kit page kept the browser's own scrollbar beside the page, which took 11px of its width (its cards
  were 11px narrower than React's), and Mantine's thumb was 3.6px of black at 40% on a grey track — as ChromeOS and
  Android, which draw a scrollbar over the content: an 11px bar (`ScrollArea` defaults to 11, the panel's main table's
  too), a 7px thumb 2px in from its edge, no track, on-surface at 26% and 42% under the pointer or held, the website
  kit's thumb. (§11)
- **SideSheet has M3's standard side sheet too (`modal={false}`)** — React had the modal one only — as the website kit's:
  an `<aside>` beside the content on the surface, an outline-variant edge facing it, no corners, 256px, opening and
  closing in place on the springs; the Sheets section shows it open beside a stand-in page in both kits. A sheet's body
  is on-surface with 24px under its content in both kits — the website kit's was on-surface-variant with none. (§20)
- **The Components page's search is the website kit's /kit search** — a plain SearchInput filtering as it typed — the
  SearchBar with recent searches (`showcase-components-recent-searches`) and every section as a suggestion (its name,
  the widgets icon) that opens its group at the section; Enter shows the matching sections, which then follow the
  typing. A suggestion can open a place of its own (`onPick`), and a search can wait for Enter
  (`searchWhileTyping={false}`). (§18)
- **A disabled or busy control keeps the default cursor** — Mantine's `not-allowed` (the filter chips' and the media
  grid's checks too) — as Material Web and the website kit; set once in `globals.css`. (§8)
- **ImageUploader takes PNG, JPEG and WEBP; no SVG** — SVG was accepted by default — as the website kit's: an SVG can
  carry scripts. (§18)
- **A table's sideways scrollbar shows under a mouse only; on a touch screen the rows swipe with no bar** — the 12px bar
  showed on phones too — as Google's apps and the website kit's table. (§14)
- **The checkbox's mark is Material Web's: two 2px bars on the box's 18px grid, or a 10px dash** — Mantine's 70% check
  (12.6 × 8.8px at 18px) — so both kits draw the same mark. (§18)
- **Every table line is outline variant, the sticky header's too** — the header's line took Mantine's grey (#DEE2E6 in
  light, #424242 in dark), its theme border color unset — as the website kit's. (§14)
- **A button's side space is measured from its edge** — Mantine's 1px border sat outside it, so every button was 2px
  wider than Compose's, and the website kit's outlined button 2px wider than its others — as Compose draws a border
  inside the button. (§21)
- **Dialogs have no edge in dark either; the text 15px under the title, the actions 24px under it** — React drew an
  outline-variant hairline in dark (and a transparent one in light, 1px in from the website kit's), the site its actions
  25px down — as M3's dialog and both kits alike. (§20)
- **No tracking on badges, tooltips or the navigation bar's labels either** — Mantine's badge kept 0.25px, the tooltip
  0.4px and the bar's labels 0.5px, so "Completed" set 2px wider than the website kit's — the kits' one rule: Google Sans
  with no tracking. (§3)
- **A red tonal (light) button is the error container with on-error-container on it** — the label was the error red —
  M3's color pair, as the website kit's tonal error button (`buttonVars.ts`); a red badge or avatar keeps the error
  red, as the website kit's. (§2, §21)
- **A filter chip's side space is measured from its edge too** — the 1px edge sat outside its 16px, 2px wider than the
  website kit's chip — as Compose's chips. (§21)
- **Page numbers (PagePagination) take figures of equal width**, as the rule already named them — its numbers were
  proportional ("12" 3px narrower than the website kit's). (§3, §25)
- **A textarea runs on body medium's 20px lines, and a radio, checkbox or switch group's label sits on its own 20px line,
  8px over its options** — the textarea took Mantine's 21px lines (4px taller than the website kit's at three rows), and
  the inline-block group label sat in a 24px line (2px lower, 2px further from its options). (§18)
- **In the website kit a switch's label is 12px after the track, the language button is spaced as a button with an icon
  (16 · 8 · 16) and a tonal menu button's label is 500** — they were 16px, 12 · 8 · 16 and 600 — as React's. (the site
  kit's README)
- **The docked search view is one surface with the bar** (ExpandedDockedSearchBar, as Gmail and Drive draw it): the list
  right under the bar at its width, the outline divider between them, 28px corners, level 3, the bar's own fill; rows
  with 20px icons — it hung 2px under the bar, at least 360px wide, with 12px corners, level 2 and 22px icons — the
  owner: both kits the same, and M3's; the website kit's `Search` keeps the same recent searches (five, per page, the
  same storage and Clear). (§18)
- **The phone search view is the bar grown to the window** (ExpandedFullScreenSearchBar): surface container high, a 64px
  header with the back arrow 2px in and the field with no fill, the outline divider, rows 12px in — it was a pill field
  beside the arrow on the page's tone in a 60px header with rows 20px in — as M3 and the website kit; the search bar's ✕
  is M3's trailing icon button (40px, its 24px icon, 2px from the end), not the fields' 22px one. (§18)
- **A tab row is 48px with its divider inside it** — the website kit's was 49 (a border under 48px tabs) — as Compose's
  TabRow draws its divider over the row's foot. **A scrollable row's tab is at least 90px wide**
  (`ScrollableTabRowMinimumTabWidth`) — React's had no minimum ("Выбор" was 75.8px, the website kit's 90) — its
  indicator staying the content's width. **The scroll arrows show only with a mouse and only while the row has more that
  way** — 32px, the 24px chevrons, over a fade of the row's end, a press scrolls 200px — the website kit had none. (§26)
- **NavigationRail at Compose's WideNavigationRail token values** — 44px over the ☰, items 40px under it, the content at
  the item's top (pill at 0, label at 36), the current label in the primary as text, the wide rail 220 to 360px with
  pills hugging their content from 20px in — it had the ☰ 8px down, items from 60px with the pill 6px in, and a fixed
  220px with 196px pills; the website kit already drew Compose's. (§12)
- **The side sheet's corners are M3's modal ones: 16px on the edge facing the page, none on the screen's edge; on phones
  it stays the window less 56px** — it had 16px on all four corners, and full width with none on phones — as M3's modal
  side sheet and the website kit's. (§20)
- **The announcement stack sits 12px in from the sidebar's foot in both kits and sets M3's type** — title small (14/20,
  500), `+N` in label medium (12/16, 500), the message in body small (12/16) — the website kit's stack had no margin and
  both set the title at 700 on 19.6px and the message on 17.4px. (§24)

- **Numbers are Google Sans; JetBrains Mono is gone** — a pure number (KPIs, money, number fields, page numbers, legend
  values, the slider's value) took JetBrains Mono (the 2026-10-29 rule) — the owner: both kits follow M3, and M3 and
  Google's apps set numbers in their own face; the font files are removed, and code keeps Mantine's system monospace.
  (§3)
- **Figures of equal width only where numbers line up** (`data-numeric`, number fields, page numbers, the slider's
  value, chart axes and tooltip values, StatCard and Stat figures, the rows-per-page choice) — `tabular-nums` was on the
  body, so every label had it, and Google Sans's tabular figures widen its space: "Поля ввода" set 0.9px wider than the
  website kit's — the owner: the two kits must measure the same. (globals.css, §3)
- **Body text on M3's lines: body small 12/16, body medium 14/20, body large 16/24** — 14px text inherited the 16px
  body's 1.5 (21px), `fz`-only Text kept Mantine's 24px ratio (21px at 14, 18 at 12), a dialog's text stood on 22.4px
  (`lh={1.6}`), supporting text on 14.4px, the alert and announcement on 19.6px — the owner: both kits follow M3, which
  the website kit already did; `lineHeights` are M3's ratios, `Text` takes them from `fz`, tables, segmented labels and
  supporting text from the theme. (theme.ts, themeComponents.ts, §3)
- **Brand-colored text takes `--m3-primary-text`: the primary where it reads 4.5:1 on every light surface, else its
  first deeper tone that does** — links, text buttons, the chosen tab, a field's focus, breadcrumbs and chips' icons
  were the fill itself (OneSignal's #E54B4D read 3.6:1) — the owner: the kits must read the same, and the website kit's
  primary is M3's (always 4.5:1); the fill pair (`--m3-primary`) is unchanged. LStudio's #195ED9 reads 4.46:1 on the
  highest container, so its links are #135BD6, as the website kit's; yourlab names #187A4D. (m3/generate.ts, §2)
- **Row actions are M3 Expressive's 32px extra small icon button with a 20px glyph** — 34px (the xs control) with a 21px
  one — as the website kit's row actions (IconButtonXSmallTokens). (TableAction, §14)
- **The Loader is M3's circular indicator: 40px by default, its ring the whole size, the stroke a tenth (4px)** —
  Mantine's md (36px) drew a 30px ring with a 3px stroke — Compose's CircularProgressIndicatorTokens (40dp, 4dp), as
  the website kit's. (CircularLoader, themeComponents.ts, §24)
- **An AdaptiveButton folds to its icon only under a mouse (hover and a fine pointer); a touch screen keeps its label;
  `iconOnly` stays a toolbar icon everywhere** — it folded below its breakpoint on touch too — the owner: both kits the
  same, and the website rules keep every touch action labelled; `iconOnly` icons (the phone header's, a selection
  bar's) are toolbars, named by a held press. (§20)
- **A list's avatar is the list's own (40px at md, M3's ListItem)** — the list dialog's demo set Mantine's md (38px) —
  as the website kit's. (§13)
- **The website kit takes React's rules where both were valid:** a segmented list's rows are md below sm and sm from sm
  (they were sm everywhere); a long form's sections are cards of their own (`FormSection`, ChromeOS Settings), frameless
  on a phone's page (the site drew one card per form); an outlined field keeps M3's 8px room above its box for the
  floated label (Compose's label cutout: React's fields sat 8px lower in a card); a StatCard hides its icon in a
  narrow card (React's container query); on phones a table is an outlined card with its header on the container tone
  and a group takes the card tone with no edge, as React's. (the site kit's README)
- **Both kits' showcases show the same photos, served locally** — React drew picsum.photos' seeded photos at run time,
  the site its own SVG scenes — 40 WebP files of those photos (Unsplash License, each listed with its author in
  `public/demo/photos/README.md`), each shape's first photos as files and later ones taking them in turn. (showcase)
- **The website kit's full-screen viewer is MediaViewer's** — its tonal bar (Close first, "3 / 8", share, download), the
  caption under the picture and the thumbnails strip — the owner: the two kits the same: the bar at the top right
  (Info, the page's actions, Close last; white 46px buttons on a black 55% fade), the arrows on hover, both fading
  after 2.5s at rest, and the Info panel (360px on the left, open from md; a half-height sheet on phones) with the
  caption and the details; thumbnails only when asked for. (§13, the site's ImageViewer)
- **The website kit's button labels are 500, M3's label large** — 600 (buttons, split and connected buttons, an alert's
  action, filter chips) — as this kit's buttons; the owner: both kits follow M3 and look the same. (website
  `src/kit/README.md`)
- **The website kit's required marker is a red " *" in the error role** — the label's own color, no space — as this
  kit's (Mantine's asterisk in the error color), dimmed with a disabled field. (website Field, §16)
- **The website kit's avatar initials are 40% of the avatar** (19.2px at 48, 16px at 40) — 16px at every size — as this
  kit's Avatar. (website Avatar, §15)
- **The website kit's MultiSelect search is this kit's strip**: 44px, body medium (14px), no icon, its text 15px in, on
  surface container low with a hairline under it — a 16px field with a search icon. (website MultiSelect, §19)

- **The panel sidebar measures as the website kit's `/kit` sidebar, and the phones' drawer is that sidebar too** — a
  parent's chevron is M3's 24px arrow (Mantine's 16px chevron before), the current sub-link's label really 600 (the
  theme's 500 on the label beat the rule), and in the panel layout a phone's drawer is the panel sidebar with the
  profile row at its foot (it was the compact sidebar: 40px rows, group names, a hairline under the logo) — the owner:
  both kits share one design system and tokens, so their spacing can't differ; ChromeOS Files keeps one sidebar at every
  width. (§10, §12)
- **The logo names its kit: a small "React" pill after LStudio's name** (`LOGO_BADGE` in brand.ts; the website kit's
  `/kit` logo says "Astro") — 20px, label small on the secondary container, 8px after the name, so the two LM3 kits
  are told apart at a glance (the owner's ask). A project's logo has none: `make new` sets it to null. (§28)
- **A filled button's label reads 4.5:1, and text and indicators share one primary** — the brand filled with
  Mantine's autoContrast label (white on OneSignal's red at 3.6:1) and indicators in the brand where it read 3:1 — as
  M3's filled button and primary role and the website kit's `fill` and `primary`: the brand with the label that reads
  best, or where that is under 4.5:1 its first deeper tone white reads 4.5:1 on (OneSignal #D33E41, FereM #8852F1);
  checkboxes, switches, tabs, loaders and focus rings in `--m3-primary-text` (LStudio's #135BD6, yourlab's #187A4D). The
  owner: no differences between the two kits, M3 deciding. (m3/generate.ts, §2)
- **The phones' top app bar is laid out as Compose's TopAppBar** (4dp in, 48dp icon boxes): the row 8px in, so the ☰
  or ←'s 24px glyph starts 16px from the edge, the title 52px in after it (16px with none), the actions 8px apart and
  8px from the end — 6px in with 4px gaps before, measured for 20px glyphs, which left the 24px ones 14px in and the
  title at 54 — as the website kit's `/kit` bar. (PageLayout.module.css, §11)
- **A worn logo mark is the filled button's pair, `--m3-primary` with `--m3-on-primary`** — Mantine's filled shade
  with white — as the mark's own rule says (the brand's fill, its glyph in the label color on it), as the website kit's
  `--m3-fill` pair: yourlab's mark is #21C063 with a near-black glyph in dark, as its buttons. (§28)
- **yourlab's secondary text and lines are solid colors** (#666666 and #E6E6E6 in light, #A9AAAA and #2D2E2E in dark)
  — black or white at 60% and 10% — as M3's roles are, and as the website kit's yourlab choice; they read the same on
  every tone. (brand.ts, §2)
- **A countdown or a running timer is a `SplitFlapTimer`: an airport board's flap tiles, drawn as M3's time selector
  draws its digits** (the highest container, on-surface digits with tabular figures, 8px corners), each change flipping
  its tile on M3's emphasized easing — the old top half on the accelerate curve (150ms), the new bottom half landing on
  the decelerate one (250ms) — new in both LM3 kits, the same design, API and clock (`flapClock.ts`), its section in
  the data group after the stat cards — the owner asked for an airport-like timer. (§15)

- **The website Footer is spaced as the website kit's: 48px over its content (64 from 52.5em), its links pills M3's
  touch target tall (48px, 40 to a mouse)** — 32px in and 20px link lines — the owner: both kits look the same; the
  website kit's Footer, the original, keeps M3's 48dp touch targets. (§12)
- **A sortable number column's arrow leads its label** (`SortableTh ta="end"`) — it followed the label, which then
  stopped short of the figures' edge — Material's data table puts a numeric column's sort arrow first, and the website
  kit's table did; both kits look the same. (§14)
- **An unset filter chip ends in M3's drop-down arrow (▾)** — the chip drew a chevron (`keyboard_arrow_down`) where §17
  already said ▾ — Google Drive's and Gmail's filter chips, and the website kit's FilterGroup. (§17)
- **The side sheet's title is M3's side sheet headline: title large (22px, 400) in on-surface-variant** — it was the
  dialogs' headline small (24px) in on-surface — M3's side sheet tokens (`md.comp.sheet.side.docked.headline`), the
  owner: both kits follow M3 and look the same; the website kit's side sheet draws it so. (§20)
- **A select's caret is M3's drop-down arrow (▾), and the docked toolbar's controls start 20px in** — a chevron
  (`keyboard_arrow_down`), and 16px — the owner: both kits follow M3 and draw the same; Compose's
  ExposedDropdownMenuDefaults.TrailingIcon is the drop-down arrow, and its docked toolbar's 16dp leading space sits
  outside the 48dp target, 4dp around each 40dp button. (§11, §19)
- **`ScrollerTabs secondary`: M3's secondary tabs** — LM3 had primary tabs only, the website kit both — both kits
  follow M3 and show the same instances; the Components page's Tabs section is a primary row and a secondary one, as
  the website kit's. (§26)
- **A chart tooltip names the day in full ("Thursday, October 22")** — React's showed the row's ISO date — the website
  kit's tooltip names the day; the axis keeps the short weekday. (§16)
- **The Components page shows each component once, in its telling state, variants only where the look differs — the
  same instances as the LM3 website's `/kit`** — React's sections held several (four checkboxes, three switches, five
  sliders, four menus) — the owner's one-of-each rule (2026-11-04, 11-09), which the website kit already followed, now
  for both showcases. (§31 Demo, README)
- **`DatePickerInput` has M3's trailing calendar icon** — the icon was a demo's leading section — M3's docked date
  field (DatePickerDocked) puts it at the end, as the website kit's. (§18)
- **Tables & data, Status & progress and Messages list the same sections as the website kit's /kit** — each kit had
  its own — the owner: "use same elements and if there is some elements that does not exist either of them create it".
  New here: `PagePagination` (the website kit's Pagination), `Stat` and StatCard's `change`, an AreaChart section, the
  plain Tooltip in the tooltip section and the Loading section's picture block. (§15, §16, §21, §24, §25)
- **Chart series take M3's roles: the primary and the status inks** — Mantine's raw `green.6` / `red.6` — the owner:
  both kits follow M3 and look the same; the website kit has only the roles. (§16)
- **Skeleton bars are the highest container in both schemes** (`#DDE3EA` / `#333537`) — Mantine's gray 3 in light and
  dark 4 in dark — one tone in both kits. (§24)
- **Both LM3 showcases list the same components with the same examples** — the website kit's /kit and this
  Components page each showed their own — the owner: "use same elements and if there is some elements that does not
  exist either of them create it". New here: `Fab` and `ExtendedFab` (the website kit's; the section is "Fab,
  ExtendedFab, FabMenu"), `LanguageMenu` and `ThemeMenu`, the `elevated` button variant (and SplitButton's elevated
  and outlined), a Textarea section; the sections take the union of both kits' examples. (§21)
- **The Components page and the website kit's /kit pages list the same components, in the same order, with the same
  examples** (Forms: a contact form, FormSection, FormTabs, ImageUploader, SaveBar; Lists & cards: List, the reorder
  list, the segmented list, Accordion, settings, the history list, AppCard, Carousel, Avatar, Divider) — each kit showed
  its own set — the owner: "use same elements, and if some don't exist on either side, create them". New here: the
  contact form (`useForm`, the busy button, the sent line), the Avatar (initials, a picture, an icon) and Divider (full,
  inset) sections, and M3's plain list beside the grouped one. (§13, §18)
- **LM3 has the website kit's navigation parts and its gallery: `Header`, `NavigationRail`, `NavDrawer`,
  `Breadcrumbs`, `Footer` and `ImageViewer`** — new; the app kit had only the shell's own rail, drawer and bar, and
  MediaViewer without a gallery in the page — the owner: both kits list the same components, built where one lacks
  them. They serve a public page or a frame of their own; the app's pages keep the shell (navSections) and
  PageLayout's ← over a trail. (§12, §13)
- **Chips keep M3's 8px corners in every state** (FilterChipTokens: CornerSmall) — 12px, round once selected, 8px
  pressed — the owner: both kits follow M3 and look the same; Compose's chip has no selected shape. (§21)
- **The FAB menu's FAB is M3's: the primary container at level 3, the primary once open** (FabMenu toggle FAB) — the
  brand filled at level 2 — the owner: both kits follow M3. (§21)
- **The floating toolbar spaces and lifts as Compose's code does:** its 40px controls 12px apart and 12px in from its
  ends (8px around their 48px boxes), level 0 on its own and level 1 beside its FAB — 4px apart, 8px in, level 3 (the
  token, which Compose's FloatingToolbarDefaults overrides) — as the website kit. (§11)
- **A pressed filled toggle and the connected group's picked segment fill with M3's primary** (`--m3-primary` with
  `--m3-on-primary`: tone 80 with tone 10 in dark) — the brand's shade — as the other filled buttons. (§21)
- **Dialogs are M3's: the high container in both schemes, level 3, the headline-small title at 400** — the dark dialog
  on the card tone, at level 4, its title at 500 ("600 reads heavy") — the owner: both kits follow M3 and look the same;
  DialogTokens' container and headline, the level Google's apps draw a dialog at; side sheets' titles at 400 with it.
  (§20)
- **One face, Google Sans, for headings too; Noto Sans is gone** — `Title` and the other headings were Noto Sans
  (600–800) — the owner: both LM3 kits use Google Sans, as M3 Expressive and Google's apps; h1 is 700, Google Sans's
  heaviest file. (§3)
- **The filled primary is M3's: `--m3-primary` with `--m3-on-primary`, in both schemes** — dark filled with the brand
  and white — the owner: both kits follow M3; in dark it is the brand's tone 80 with its tone 10 (Google's dark apps'
  main action), and a brand choice's own primary reaches its buttons (yourlab's #21C063 with near-black labels).
  (theme.ts `m3Resolver`, §21)
- **Shadows are M3's elevation levels** (Material Web's: black at 30% over 15%, the same in light and dark; `xs`/`sm`
  1, `md` 2, `lg` 3, `xl` 4; the FAB 3, hovered 4) — soft brand-tinted shadows, stronger in dark — the owner: both
  kits follow M3 and draw the same shadows. (§1, §5)
- **LM3 has M3 Expressive's carousel (`Carousel` + `CarouselItem`): multi-browse, hero and uncontained, its items
  masked to Compose's keylines as they scroll, the label as an elevated assist chip** — new; the website kit had it and
  the app kit didn't — the owner: a component one kit needs and the other lacks goes in both. Built on the native
  scroller as the website kit's, not `@mantine/carousel` (embla keeps every slide one size; M3's items change size as
  they scroll). Never in a card (M3). (§13)

## 2026-12-01

- **LM3's icons are Material Symbols Rounded (weight 400, Google's 24px optical size), from the kit's `uiKit/Icon`,
  filled on the current destination and an "on" toggle; M3 Expressive's icon sizes back (24px in icon buttons, tabs, the
  sidebar and the rail; 20px in buttons)** — replaced lucide-react and the kit's smaller sizes — the owner: "go ahead
  switch to material symbols rounded" (Lucide's 2px strokes read heavy at M3's 24dp). The 24px design, not the npm
  package's 48px one, after the owner found the strokes weak: 2px at 24px, as Google's apps. The auth SDK's own screens
  (sign-in, the profile menu) keep Lucide until the SDK takes an icon option. (§9, §21)
- **LM3 is M3 Expressive across the kit, from Compose Material 3's tokens and component code (androidx-main)** —
  replaced M3 (2024) values and fixed-time easing — the owner: "apply material 3 expressive to the whole lm3 library",
  with the official post (m3.material.io "Start building with Material 3 Expressive") as the brief. Its 14 components:
  common buttons and icon buttons (round or square, the pressed corner while held, toggles swapping shapes, on the
  default effects spring), button groups (the standard group's press expansion; connected groups' round selected
  item), the split button, the FAB, extended FAB and FAB menu, the loading and progress indicators, the slider, the
  navigation bar and rail (96px rail with 64px items), toolbars (new: `FloatingToolbar`, `DockedToolbar`; the phones'
  selection actions are the vibrant floating toolbar) and app bars (the page header compacts on a spring, regular
  weight titles, the subtitle kept). Also: SegmentedControl drawn as a connected button group; chips 12px → round when
  selected → 8px pressed (the page filters too); checkbox 18px, switch 52×32 with its 28px pressed handle, tabs 48px
  with M3's 3px content-width indicator sliding between tabs, filled search bar, fields' labels and outlines on
  springs; list items 4px → 12px hovered → 16px pressed or selected; dragged rows in the tertiary container; overlays
  growing from their trigger; the shape library (`styles/materialShapes.ts`, `List selectedShape`). Compact heights
  stay. (§4, §6, §9–§26)
- **Kept from before, on the owner's word after seeing the Expressive pass:** the sidebar's sub-links as M3 rows
  (rounded at the end only, 86% labels, the current one 600) under Expressive pill items ("sublinks keep m3 style
  navlinks like before, only them"); menus as M3's baseline menu as Gmail draws it, with only the Expressive opening
  motion ("wtf happened to menus"). Checked menu items are no longer filled (a green tertiary block came with the
  Expressive menu: LM3's tertiary is the fixed success green, not an accent of the brand). (§6, §12, §21)
- **SegmentedList is M3 Expressive's segmented list: every row its own tile, 2px apart, the group's ends 16px, the
  corners between rows 4px, morphing on hover and press; no hairlines** — replaced One UI's grouped list (2026-11-19,
  one container with inset hairlines) — the owner: "this is not m3 expressive list". SettingsGroup takes it. (§13)
- **Lists draw no edges, on the panel too: the segmented and the expandable list's tiles take the panel's grey
  (`--page-group-tone`) and nothing else** — replaced a hairline round each tile on the panel (the cards' edge, which
  grouped lists shared) and AppAccordion's white tiles there, which vanished on the white panel — the owner: "u sure m3
  expressive list use border" and "is accordion supposed to be like that": Compose's `ListTokens` and
  `ExpandedListTokens` name no outline; tiles part by tone and their 2px gap. Cards keep their edge. An open item's
  expand circle is the high container in both schemes, so it shows on the grey. (§13)
- **A content card in the kit, `AppCard`: M3's card as yourlab's website has it — a picture edge to edge, the
  title, the subhead, the text and the actions, elevated, filled or outlined, and a card that opens something with the
  state layers, the ripple and its hover elevation** — replaced the Components page's three empty boxes of Mantine's
  Card ("Same content, another container") — the owner: "card component should really include card component like
  card yourlab website have". In dark the elevated card is the high container: M3's low one sits under the kit's dark
  surface and read as sunk in. (§13)
- **The self-audit after "why don't you check yourself", fixed in one pass** (every Components group in light and dark,
  the overlays opened, against Compose's tokens): red is M3's error roles everywhere Mantine draws red (one red, 4.5:1:
  Mantine's red filled under white was 3.8:1, the danger row's text 3.5:1); the other hues' inks read 4.5:1 and keep
  their hue in dark (the warning yellow was 2.7:1, dark action colors near-white); thin marks in dark take the indicator
  (slider, loading indicator, today's ring, the clock dial); inside a grey card on the panel the container and the high
  container step up to the highest, so off toggles, toolbars, search fields and frames don't vanish (1.05:1); outlined
  controls keep the theme's outline-variant (`--m3-control-edge`) where the panel thins its decorative lines (1.2:1);
  the snackbar's icon and loader in inverse-on-surface (SnackbarTokens); a badge's dot round; the side sheet full width
  on phones; a selected table row's avatar on the surface tone; disabled fields' icons at 38%; the vibrant toolbar's
  FAB the brand (Compose's tertiary is LM3's fixed green); the table demo's bulk actions icon buttons (§14). Replaced
  each one's earlier value. (§2, §10, §11, §14, §18, §20, §22, §23)
- **Motion fixed from the same audit (watched slowed in the browser):** the FAB menu's actions leave as they came (counted
  out, narrowing, fading) instead of vanishing; a page's own sidebar links fold on the fast spatial spring as a parent's
  sub-pages do (`useCollapse`, kept mounted); a dropped row's lifted tile eases back instead of snapping; the loading
  indicator turns three whole turns a cycle (140° steps left a 20° jump each loop); the extended FAB's label folds by
  its own width (a grid column 1fr → 0fr, not a guessed 240px max-width); the switch handle springs to its pressed
  28px (Compose's ThumbNode) instead of snapping; snackbars grow from 80% and fade (SnackbarHost) instead of sliding;
  the ripple takes Compose's timings (in over 75ms, grown in 225ms, out over 150ms once grown); the Gallery cards'
  opacity on an effects spring; the accordion's corners on the same spring as its gap. Not taken: the navigation
  indicator growing from its centre (Compose's), which the owner had removed on 2026-11-24. (§6, §11, §13, §21, §23)
- **A brand that isn't blue gets neutral light greys, and a brand choice may wear its product's own: the four light
  container steps (the page, the window, the grey cards) at Google's tones without the blue tint; yourlab's choice
  wears yourlab-admin's whole palette — WhatsApp's: `#F7F5F3` / `#EFEDEA` greys, `#ACFCAC` / `#15603E` selected, `#1B8755`
  links, its green scale, its dark set — except its dark button fill, as a choice's labels come from BRAND's theme
  (`BRAND_CHOICES` `own`, as OWN_COLORS)** — replaced
  Google's blue-grey steps for every brand, which the brand choices (OneSignal, yourlab, FereM) wore too — the owner:
  "don't you add different primary and secondary backgrounds for light theme? current one is specifically for blue".
  Not tinted with the brand's own hue: the owner turned down a green-tinted page before ("google does not use it like
  that", 2026-11-06). A blue brand keeps Google's exact greys; white, text, lines and the dark neutrals stay Google's for
  every brand. (§1, §2)
- **The kit's regular list is One UI's grouped list: `List` draws its rows in one container with the cards' corners,
  set off by its tone, parted by inset hairlines, the rows square (`grouped`, the default; the timeline too)** —
  replaced the same day's rows straight on the surface with M3 Expressive's per-row corners — the owner: "our regular
  list should be one ui list style" (One UI's grouped list was SegmentedList's look from 2026-11-19 until it became M3
  Expressive's segmented tiles today). `grouped={false}` keeps plain rows in a dialog's pick list, the photo viewer's
  details and SegmentedList. (§13)
- **The logo mark wears a brand choice: its shape in the brand's fill, its glyph in the label color, both cut from the
  logo** — replaced the fixed blue mark on every brand — the owner: "change our brand logo color when brand color
  changed". The project's own brand shows its logo as it is. (§28)
- **A parent's sub-pages stay open on other pages, its chevron always shown; the Components page's groups are its sub-pages
  in the nav (`NavChild.search`, `?tab=`)** — replaced sub-pages that closed again as soon as another page was picked
  (open only while one of them was current) and the Components page's own links (`ShellNav`, `PageNavPlace`, removed),
  which existed only while the page was open: no chevron from another page, gone on leaving it — the owner: "why aren't
  you showing arrow for navlinks that have sublinks and why are you closing them automatically when I jump another
  navlink". (§12)
- **A standard list sits straight on the surface, with no card or edge around it (the List and the history demos)** —
  replaced the card round them (`Paper p={0}`) — the owner, of the list in its card: "remove that, this is not a thing",
  then "why didn't you remove that": M3 Expressive's standard list is rows on the surface. (§5, §13)
- **The List demo's rows open their person; none stays picked** — replaced a picked row in the secondary container
  (the owner: "remove that, this is not a thing"): a standard list opens things; a lasting selection is a pick list's
  (FilterGroup's dialog) or a select's option. (§13)
- **A list's avatars stay circles when selected, and a list in a card keeps 4px clear of the card's edge, so a
  hovered or selected row is a tile of its own with M3 Expressive's corners all round** — replaced List
  `selectedShape` (a selected row's avatar morphing into one of M3 Expressive's shapes, `styles/materialShapes.ts`,
  both removed) and rows edge to edge in the card, whose 16px selected corners sat inside the card's 12px ones — the
  owner: "is that a thing in m3? why is it buggy? corners different than parent", then, of the same day's fix (end rows
  capped to the card's corners: a selected first row glued to the card's top, its bottom corners round), "that's
  weird". Compose's `ListTokens` keep the avatar full-round in every state; the shape morph was ours, not M3's. (§13)
- **The Components page's three card types are Compose's card tokens on every surface: outlined = the surface with a
  1px outline-variant edge, filled = the highest container, elevated = the low container at the first elevation level**
  — replaced an elevated card in the card tone on the app's card shadow, which is none in dark and on the panel (so it
  vanished on the white panel), and an outlined card the panel's rule turned grey — the owner: "what about cards? are
  they right". The app's own card (the theme's Paper) is unchanged. (§5)
- **The photo grid (MediaGrid) has no Components page section** — replaced the same day's section under Lists & cards
  — the owner: "why there is a gallery view inside it". (§13)
- **The compact page header is M3 Expressive's small app bar, 64px** (the sidebar's logo row and the rail's top row
  with it) — replaced 60px. (§11)

- **Labels on the brand are Mantine's: white on any fill under luminance 0.3 — the checkbox's tick and the switch's
  handle too** — replaced the kit's own 0.179 threshold, which put black ticks and handles on yourlab's green while its
  buttons stayed white (the owner: "why the fuck those checkboxes are dark instead of white"). The color tests hold
  labels on the brand's fill and the indicator to 3:1 (4.5:1 before); everything else is unchanged. (§2)
- **The Gallery's tiles have no corners** — replaced the same day's rounded M3 Expressive tiles and their corner morph
  on hover (the owner: "gallery part no border radius"); the springs, the selection's shrink, the circle check and the
  stagger stay. (§13)
- **A sidebar item's sub-links open and close: a parent's row toggles them, the current page's too, and the open
  page's own links (ShellNav) get a chevron at its row's end** — replaced "stays open" and links with no toggle (the
  owner: "where is open close of that navlink it has sublinks"). Hidden page links stay mounted, so the page keeps its
  layout. (§12)
- **The Gallery's cards in M3 Expressive: rounded tiles, Google Photos' selection (the picture shrinking into its
  tile over the brand's tonal, a circle check), pill marks, and M3 Expressive's springs for their motion — the cards'
  entrance stagger, the selection, a corner morph on hover, a press** — replaced the same day's square, still yourlab
  tiles with a primary ring ("nothing moves or changes size") — the owner: "can u apply m3 expressive to it". The six
  springs join LM3's motion tokens (`SPRING`, `--m3-spring-*`), the website kit's curves; only `MediaCardGrid` uses them
  so far, the rest of the kit keeps M3's easing curves. (§6, §13)
- **The Gallery page is yourlab's media library, on a new kit component, `MediaCardGrid`** — replaced the Google
  Photos library by day there (`MediaGrid`, which stays in the kit for pictures by day, now with a Components page
  section of its own) — the owner: yourlab-admin's gallery "is better than our current google photos section". Square
  file cards with each picture whole on the frame's tone, its name and facts over a fade, marks for not used and copies;
  the page's sections as tabs, usage and sort filters, the search, four figures, select all on the page, the pager,
  the bulk delete in the selection bar and the viewer's "Used in". yourlab's grid moved from its page into the kit, so
  every project gets it. (§13)
- **The app may wear other brands: `BRAND_CHOICES` in `styles/brand.ts` (LStudio: OneSignal `#E54B4D`, yourlab
  `#1DAA61`, FereM `#905AF9`), picked from the Components page's palette button and kept per browser** — replaced
  2026-11-02's "no brand presets in the kit; BRAND is one color" (then generic swatches and a custom color) — the owner
  asked to choose between named products' brands: the current blue, OneSignal's red, yourlab's green and FereM's color.
  BRAND stays the build's color and the theme's; a choice is only CSS variables under `data-lm3-brand` (the brand's and
  the kit's roles), so every other color and the labels worked out in JS stay BRAND's. Labels on the brand's fill stay
  white, as each product draws its own, below AA's 4.5:1: 3.9:1, 3.0:1 and 4.2:1. A new project's list is empty
  (make new). (§2)

## 2026-11-24

- **The sidebar's active pill no longer grows in** (the owner: "that navlink select animation is weird, back to
  original"): it appears at once on the page that opened, as before 2026-11-19. The other motion of that day stays.
  (§10)

## 2026-11-22

- **The panel layout is LM3's default (`SIDEBAR = 'page'`)** (the owner: "push every not committed change", after
  SalesBridge went live on it): Gmail's and Drive's shell, the navigation on the window's tone and each page in a
  rounded panel — replaced the classic brand-filled sidebar as the default, which stays a setting away (`null` or a
  tone of its own). (§10)

## 2026-11-19

- **A little motion where Google's apps have it** (the owner: "add some animations … do not overengineer it", React
  Bits as the reference): a page's content fades in as it opens (M3's fade-through, opacity only), the sidebar's active
  pill grows out from its centre, an empty state eases in with its tile a beat later, and Refresh's arrow stops only at
  the end of a turn. Each in CSS, once, and none under reduced motion. (§6, §10, §11, §24)
- **Several account alerts stack at the sidebar's foot (`AnnouncementStack`)**, as Android's notifications: the most
  urgent in front with `+N`, the rest peeking out and fanning out upward on hover, each card's message sliding open
  (the owner: "we have 2 problems right now we are showing only one"; "show description with animations when i hover
  that card") — replaced one card naming only the biggest problem. (§24)
- **A failed load keeps the page's tabs**, the error centered under them — it replaced the whole page, tabs included,
  so a tab that failed left no way to the others (SalesBridge's Dashboard). (§24)
- **A failed route and the crash screen lead with `PageError`'s red tile** (the owner: "we had a error screen you are
  not even using them"): the same tile as a page that failed to load, so every error screen looks the same — replaced
  the 2026-11-01 minimal `PageMessage` without an icon, which read as a blank page. Not found stays without one. (§24)
- **The panel's title-row actions carry their labels** (the owner: "action icons icon only, u did not do anything about
  them"): from md up each header action is an icon and its label, as Google Cloud console's action bar, icons with
  tooltips below; a colored status action keeps its fill (the owner: "this should be red filled"). (§11, §21)

- **Labels or icons, as Google's apps and ChromeOS Files** (the owner: "about action icons use best practise chrome os
  and google version"): the page's main action keeps its label and fill in the panel's title row too (Drive's New) —
  replaced the icon-only main action taken from yourlab; bulk actions in the selection bar are icons with tooltips, as
  Gmail's, Drive's and Files' toolbars; "Select all N matching" stays text. **Both lists kept** (the owner, after A/B
  side by side: "keep both lists"): One UI's grouped list for short groups, Google's plain list on the panel for long
  lists of one kind. (§21, §14, §13, §10)

- **The sidebar's announcement card is the alert alone, pressed as a whole** (the owner: "just show alert message and
  clicking itself is a action no need to button"), and **sidebar labels keep one line** with a tooltip when cut ("keep
  one line and show tool tip if it does not fit"). (§24, §12)

- **The panel layout in two backgrounds with lines by tone** (the owner, showing yourlab's Statistics: "it uses tone
  like WhatsApp, not border", "mainly two colors, primary and secondary, cuz it looks clean"; and of the sidebar's
  group lines, "remove divider"): the panel is the primary, and one secondary grey is the window, the sidebar's ground
  and every card and grouped list on the panel; inside the shell the decorative line is the text color at 10% —
  replaced Google's `#C4C7C5` edges and a third grey for the cards. The sidebar's groups are parted by room alone. (§10, §15)

- **Google's own color system, GM3, for light and dark** (the owner: "use google's recommended color system", then,
  of M3's generated Content scheme that went in first, "this is not google color system"): Google's fixed neutrals and
  error roles as Gmail and Drive draw them (`#F8FAFD` page, `#F0F4F9` / `#E9EEF6` containers, `#C4C7C5` lines; dark
  `#131314` under `#1E1F20` cards), the brand's tonal and dark links from Google's own blue ramp for a blue brand
  (`#D3E3FD` / `#041E49`, `#A8C7FA`, `#0842A0`), M3's tones of its hue for any other — replaced the generated scheme,
  whose brand-tinted greys read lavender, YouTube's dark page and Mantine's red. In the panel layout the window is the
  page's own tone and the cards on the panel Google's container grey, as Drive's; the dark sidebar marks its page in the
  tonal too. Buttons still fill with the brand itself. (§1, §2, §10)
- **Announcements at the sidebar's foot in the panel layout** (the owner: "show it somewhere else, use Google best
  practice", then, of the strip under the title row, "not here … maybe sidebar bottom section"): on desktop the shell's
  `ANNOUNCEMENT` is a compact card at the sidebar's foot, as Google Drive keeps its storage notice; tablets, whose
  sidebar is a drawer, show it under the page's title row — replaced, there, the bar across the whole window above the
  sidebar. The classic layout and phones keep the window-wide bar. (§24, §10)

- **The panel layout, opt-in** (from yourlab's admin, the owner's go: "get recommended ones"): `SIDEBAR = 'page'` puts
  the sidebar on the window's tone and each page in a rounded panel, as Gmail, Drive and ChromeOS Files — a 64px title
  row with plain buttons ending in the profile's avatar, panes parted by hairlines, tables and form sections straight on
  the panel, the main table filling it (`TableScroll fill`), the selection bar taking the title row, filled grey cards,
  plain row actions, forms centered, an `aside` preview pane on desktop. Off by default: LM3 keeps its rail, floating
  header and brand sidebar. The panel and the cards and grouped lists on it keep yourlab's edge (the owner: the tone
  with a line "to make cards more noticeable and add extra contrast"); no pinned pages, and the sticky sideways
  scrollbar kept outside the panel. (§10, §11, §14, §15)
- **A page's tabs in one row under the header** (from yourlab's admin): `PageLayout tabs`, and `pageTabs` on
  `ScrollerTabs` (FormTabs on by default) moves a form's tab list there, its line across the page; dialogs and sheets
  keep theirs (`NoPageTabs`). A list page's views with counts go in the same row, above the filters (the owner,
  showing yourlab's Leads: All · My tasks · New under the header, then the filters) — replaced the views under the
  filters, right above the table. (§11, §26)
- **The selection bar is M3's contextual action bar:** ✕ with its tooltip, the count (the number alone on phones), the
  bulk actions as plain buttons in the bar's tone — replaced the "Selected: N" text with an outlined Clear selection
  pill and filled action buttons. (§14)

- **SegmentedList is One UI's grouped list** (the owner: "get this too", from yourlab's admin): a group's rows in one
  container in the card tone with the cards' corners, parted by inset hairlines that end 16px before the edge —
  replaced M3 Expressive's separated tiles (2px apart, 4px / 20px corners, no hairlines). SettingsGroup takes it with
  it; AppAccordion keeps its tiles. (§13)

- **Small kit fixes from yourlab's admin:** `CellText cutAt` cuts one long free-text value with "…" and its tooltip
  (the rule "cells are never cut" keeps every other value); `CellName fit="contain"` shows a product shot or logo
  whole in a grey (light) / white (dark) frame; a badge in a squeezed column keeps its label ("+1" showed as "+"); a
  long option ends in "…" inside its list instead of running past it; `AdaptiveButton rightSection` (a menu's ▾); red
  text and icons in dark take M3's error instead of Mantine's near-white red shade 0. (§14, §19, §21, §2)

- **A project's own colors in one constant** (from yourlab's admin, which runs on WhatsApp's tokens): `OWN_COLORS` in
  `styles/brand.ts` takes a project's M3 roles per scheme, its page tones, the brand's own ten shades, the dark fill's
  shade and Mantine's other hues by name, over what `generateColorScheme` makes from `BRAND`; empty, LM3 is Google's
  look as before — replaced overriding variables by hand, which skipped the contrast tests. The tests run on the result,
  and measure see-through text (`rgba`) over its background. (§2)

- **Dates through dayjs, one pattern in every language** (from yourlab's admin, the owner's ask to bring its changes
  in): "11 Oct 2026", "11 Oct 2026, 14:30", "2 days ago" and the gallery's day and month headers come from dayjs in the
  interface's language (`utils/format.ts`: `formatDate`, `formatDateTime`, `formatRelative`, `dateIn`) — replaced the
  browser's `Intl`, whose Chrome has no Uzbek ("2026 M10 24", "-2 d"). English loses the US order ("Oct 11, 2026,
  6:00 PM") for the one 24-hour pattern; "Today" and "Yesterday" over the gallery are the kit's texts (`media.today`,
  `media.yesterday`), which dayjs doesn't carry. (§30)

## 2026-11-05

- **No names on hover on the Components page** (the owner: "remove the hover that shows the element's name … from LM3
  too"): a demo's code name in a tooltip with a copy button (`Named`) is gone; every demo sits in a plain `Demo`, and
  the section's heading names its components. (Showcase)

## 2026-11-04

- **The Components page's search in its header, not the sidebar** (the owner: "the sidebar doesn't need that search
  box"; a removal of the whole search was taken back the next day — "where is my LM3 header search bar? bring it
  back"): the search sits in the page header on every size, as a list page's does (on phones behind 🔍), its results
  across the groups (`?q=`); the sidebar holds the groups alone. (Showcase; §10, §18)
- **A page's own links in the sidebar look as sub-pages do** (the owner, showing SalesBridge's Workspace Settings
  beside the Components groups): plain text along the 2px line, the current one marked by its segment of the line and
  its bold label, with no fill — replaced the groups as nav pills. `SUBLINK_PROPS` (`subLink.ts`) gives both the same
  look. (§10)
- **No phone or tablet view on the Components page** (the owner tests on real devices): the device in an iframe, its
  keyboard, Rotate and the Desktop / Phone / Tablet switch are gone — replaced the same day's device view (below). The
  sidebar's search and groups stay. (Showcase)
- **The Components page as Cappuccino's** (the owner's ask: "lm3 should also showcase its components like cappuccino"):
  with the desktop sidebar open, the search and the groups sit in it under Components (the groups only — the page
  titles its sections; the owner turned down a dropdown of sections per group) and the page shows one group without
  tabs; the header offers Desktop, Phone and
  Tablet: the page in an iframe at a Pixel 7's or an iPad Air's width, upright or turned, drawn in M3's roles with
  Android's keyboard, which then has the whole page (no page header), the switch and Rotate floating down its right
  side in a column, the device in the middle of the page. Desktop / Phone / Tablet are M3 toggle icon buttons, the
  chosen one on the tonal fill (a segmented button's outline and check read badly in a column). On the rail and on
  phones the page keeps its tabs and header search — replaced the tabs as the only way. The sidebar's place for a page's links is `ShellNav` (§10), and a field in the sidebar now takes its
  placeholder in the secondary tone. (Showcase; §10, §12)

## 2026-11-02

- **No brand presets in the kit; BRAND is one color the project sets** — replaced the same day's `BRAND_PRESETS` (tested
  blues, reds, greens) and the Components page's brand color control — the owner tried them and removed them. (§2)
- **Light neutrals are Google's own too (Gmail, Drive): the `#F8FAFD` page, white cards, cool containers `#F0F4F9` /
  `#E9EEF6` / `#DDE3EA`, lines `#C4C7C5`, secondary text `#444746`** — replaced the soft warm set of 2026-10-26 — the owner
  wanted light to follow M3 as closely as dark does (Google Photos, YouTube); on trial. (§1)
- **A brand may name its own light sidebar tone (`SIDEBAR` in `styles/brand.ts`); without one the sidebar is the
  filled brand at 70% over black** — replaced "one formula for every brand" (2026-10-26) — the formula turned yourlab's
  production sidebar `#265B3C` into `#135927`; the owner keeps the brand's own tone. The theme tests hold any named tone to
  white labels at 4.5:1 and deeper than the brand. (§12)
- **The fonts ship with the app: variable files for Latin and Cyrillic only, in `styles/fonts/`** — replaced the Google
  Fonts link in `index.html` — the owner's call: no request to a third party, a stricter CSP, it works where Google is
  blocked; one variable file per script is smaller than a file per weight for the 3–4 weights each face uses, and a
  browser fetches only the scripts a page uses (about 440 KB for all twelve files). (§3)
- **A card that holds a table is flat, with the rows' hairline edge (`--m3-outline-variant`), in light and dark** —
  replaced light's elevated white card around tables — its edge read as a white rim around the header row. Tables only;
  other cards stay elevated in light. (§14)
- **A list page's views with counts (All / My tasks / New) are `ScrollerTabs` with `count`, under the filters, right
  above the table** — replaced a `SegmentedControl` leading the filter row — the filters narrow the list and the tabs pick
  which part shows; tabs scroll on phones where segments squeeze; the counts rendered badly inside segments. A
  `SegmentedControl` stays for small mode switches without counts. (§17, §26)
- **The phone navigation drawer closes with a swipe back to the left; no edge swipe opens it** — before, only the scrim,
  Esc or a page picked closed it — M3's modal drawer, as in Gmail; the screen edge is the phone's own back gesture. (§12)
- **A swipe on a sheet never closes it when the gesture is interrupted, and a drag never presses the button it ends on**
  — the boilerplate's swipe had lost these (yourlab's original had them). (§20, `useSwipeToClose`)
- **The page footer is solid, the surface container tone with a hairline on top** — replaced the frosted, see-through
  footer — colored rows glowed through it and it lost its edge against the page. (§11)
- **Multiline fields (`Textarea`) are padded like a one-line field of their size** — replaced Mantine's smaller
  multiline padding — the first line sat right under the floated label. (§18)
- **No two files whose names differ only in case** (`FilterGroup.tsx` beside `filterGroup.ts`) — the kit's helpers were
  renamed — a macOS or Windows disk sees one file, so the app broke on a Mac while Linux built fine.
  (Convensions `frontend/react/naming.md`, the kit's `fileNames.test.ts`)

## 2026-11-01

- **The table pager is minimal: the rows-per-page choice "25 ▾" as an outlined pill (its label is a tooltip), then
  round outlined page buttons on the xs control size (34px); the "76–100 of 137" range only on phones** — replaced the
  2026-10-29 pager (40px unoutlined page buttons with the "Rows per page" label and the range beside them), which itself
  replaced the 2026-10-26 Google-style pager without page numbers — the owner found the labels crowded, wanted the round
  page buttons kept, and 40px too big. (§25)
- **Not found, a failed route and the crash screen are one minimal `PageMessage`**: centered h1, one dimmed line, one
  button — replaced a route error drawn as a whole page with its title up in the header. (§24)
- **A date field names the period it starts on (`defaultPreset`)** — on the 1st "This month" is the same range as
  "Today" and read as Today. (§17)

## 2026-10-27

- **Two kinds of list:** `SegmentedList` tiles for settings, short groups managed one by one and choices; standard
  `List` rows for long or open-ended lists of one kind — replaced "every list as tiles" — M3 Expressive has both, each for
  its job. (§13, LM3 4.2)
- **Settings are a separated list everywhere:** a `SettingsGroup` heading over `SegmentedList` tiles, no card. (§13)
- **Every page header button is filled:** the main action (the FAB) is the only one with a label; the other actions
  are filled icon buttons with a tooltip, only the ⋮ is tonal — replaced 2026-10-26's "the FAB is the only filled header
  button" — LM3 caught up with the kit's header as built. (§11, §21)
- **Dialog and sheet actions: the dismissive one outlined, the confirming one filled** (Android 16 / M3 Expressive) —
  replaced M3 text buttons. (§20)

## 2026-10-26

- **Light neutrals are soft and warm, dark neutrals are Google's own** — light: the page `#F7F7F4` (warm paper), white
  cards, warm containers (`#F1F1EE`, `#EDEDE9`, `#E6E6E1`), light warm lines (`#E4E3DF`), secondary text `#5F5E5A`; dark:
  Gmail's and Drive's neutrals (cards `#1E1F20`, the page `#0F0F0F` as YouTube) — replaced Google's cool light neutrals
  (Gmail's blue-greys) — the owner found the cool light theme "aggressive". Both pass the same contrast tests. (§1, §2)
- **The color system comes from the brand through Mantine's color generator** (`BRAND` → every light and dark role at
  build time); every other hue is Mantine's palette — replaced a hand-made MD3 scheme. (§2)
- **The sidebar is brand-colored in light only; in dark it is the card tone**, with no brand tint. (§12)
- **The desktop sidebar folds into the rail (☰, remembered); phones get M3's modal drawer and a bottom bar for 3–5 main
  pages.** (§10, §12)
- **A table row's press is its main action**; up to three secondary actions inline, four or more as two plus ⋯, phones ⋯
  only. (§14)
- **The system rules from the yourlab/M3 audit:** one vertical scroller per page, tables scroll sideways only; one main
  action per page (the FAB); interactive outlines 1px `--m3-outline`, decorative lines
  `--m3-outline-variant`; spacing tokens; 40px controls and 44px text fields; one h1 per page. (§0, §5, §7, §11, §21)

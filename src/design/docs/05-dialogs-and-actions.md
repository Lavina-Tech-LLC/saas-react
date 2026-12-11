# LM3 — Dialogs and actions (§20–21)

Part of the LM3 design system — start at [README.md](README.md). Section numbers (§) run across all its files, so "LM3 §14" names one section wherever it is cited.

---

## 20. Dialogs, Modals & Sheets

Two different things, never mixed: **dialogs** are a short decision or a one- or two-field form; **modals** hold longer forms and content; **sheets** hold things to read and act on.

**Which one, by what it holds (every screen):** a decision, or a form of one or two fields or selects (a name, a timezone, a location to move to) → `BasicDialog` / `ConfirmDialog`, a small centered dialog on phones too; three fields or more, or a list picker with a search → `AppModal`, full screen on phones; a record's details or a short list of actions with **no field or select** → `BottomSheet` on phones and tablets (the modal on desktop). A sheet never holds a field or select: a list opening in a sheet and the phone's keyboard fight the sheet for the screen.

**One header for every dialog and modal** (theme `Modal`): 28px corners on the dialog surface (`--m3-dialog`: M3's high container in both schemes) at M3's level 3 (`shadow="lg"`, as Google's apps draw a dialog), the title 24px in with 16px above it and the ✕ 12px from the edge, a **start-aligned title** in M3's headline small (24px, 400), in `BasicDialog` and `ConfirmDialog` an optional **icon tile** before it (`ThemeIcon variant="tile"`, §4: 30px, 8px corners, the tonal edge — `AppModal` has none), and **a plain ✕** — an M3 standard icon button, 40px with a 24px icon, no fill or outline (`globals.css`). Actions follow Android 16: the **dismissive one outlined** (`variant="default"`, the thin gray M3 outline) first, the **confirming one filled** last (`color="red"` when destructive), right-aligned; on a narrow screen they wrap and stay right-aligned. A dialog with a single way out (Done, Close) fills it; other actions (Back, Copy link) are outlined. Never text buttons, and never Mantine's `variant="outline"` (its border takes the brand color).

**How they come and go** (`styles/overlayMotion.ts`, M3 Expressive as Android and Compose move them): a **centred dialog** grows from 80% about its centre as it fades in, over 400ms on the emphasized decelerate curve (Android's Material3Expressive dialog), the scrim with it, and only fades out, on the fast effects spring (`DIALOG_MOTION`); the **phones' full-screen dialog** rises from the bottom edge over 400ms on the same curve — no spring, so it never bounces past the window's top — and drops away on the fast effects spring (`FULL_SCREEN_MOTION`); **sheets and the phones' drawer** slide from their edge with no fade, in on the default spatial spring (a solid shadow of their own tone fills the gap where it overshoots) and out on the fast effects spring, their scrim fading on the default effects spring (`SHEET_MOTION`, `SCRIM_MOTION`). Nothing moves with reduced motion (`globals.css`).

### ConfirmDialog — L3 · `uiKit/ConfirmDialog/`

- **Use when:** confirming a destructive or irreversible action (delete, disconnect, cancel a run, revoke).
- **Built from:** `BasicDialog` + Mantine `Button`, `TextInput`, `AppAlert`.
- **API:** `opened`, `onClose`, `onConfirm`, `title`, `description` (what happens, whether it can be undone), `confirmLabel?` ("Delete"), `cancelLabel?` ("Cancel"), `color?` (red), `loading?`, `error?` (why it failed — shown in it as an error alert; the dialog stays open), `confirmText?` (type-to-confirm), `icon?` (a tonal tile; none by default).
- **Rules:** `loading` while the request runs — then Cancel, Esc, the scrim and the ✕ can't close it and confirm can't be pressed twice; close on success; `confirmText` (the record's name) for deleting something big for good. Focus starts on Cancel (or on the type-to-confirm field).
- **Content:** the title is a question ("Delete this template?"); the description states the consequence; the confirm label repeats the verb ("Delete", "Cancel run") — never "OK" or "Yes".
- **A11y:** focus is trapped; Esc, the ✕ and Cancel close it.
- **Do:** A title that asks one specific question ("Delete this template?") (M3); the confirm label repeating the verb; type-to-confirm only for losing something big for good.
- **Don't:** "OK" or "Yes"; M3: an unclear Cancel; a confirm dialog for an action that can be undone — a snackbar with Undo; opening another dialog from the confirming action (M3).
- **Demo:** `BasicDialog, DialogList, ConfirmDialog, UnsavedChangesDialog` (Delete report); a table row's Remove (`Table`).

### BasicDialog — L3 · `uiKit/BasicDialog/`

- **Use when:** a short decision with custom actions (discard a draft, pick one of a few settings with `Radio.Group` in `children`), or a form of one or two fields or selects: the fields in `children`, in a `<form id>`, and the submit in `actions` with `form="…"`.
- **API:** `opened`, `onClose`, `title`, `icon?` / `iconColor?` (a tonal tile before the title), `description?` (in on-surface-variant), `children?`, `actions` (the dismissive button outlined first, the action filled last), `busy?` (nothing closes it while a request runs), `onExitTransitionEnd?` (reset a form after it closes).
- **List dialog:** `DialogList` (`maxHeight?` 280, `ref?` its scroll viewport for a windowed list) runs a kit `List` edge to edge between a hairline under the text and one over the actions, the rows' content on the dialog's 24px inset (lined up with its title and fields), scrolling in a `ScrollArea` (never the browser's scrollbar).
- **Look:** the shared header, 440px (`size="md"`); it stays a small centered dialog on phones.
- **Do:** Dialogs only for decisions that block the task (M3); one action only when it is an acknowledgement (Got it) (M3); the confirming action off until a choice is made; the dismissive one never off (M3).
- **Don't:** A dialog for low- or medium-priority news — a snackbar (M3); a form of three fields or more, or long content (→ `AppModal`); the dismissive action after the confirming one (M3).
- **Demo:** `BasicDialog, DialogList, ConfirmDialog, UnsavedChangesDialog`.

### UnsavedChangesDialog — L3 · `uiKit/UnsavedChangesDialog/`

- **Use when:** navigating away from unsaved edits — pair it with the router's `useBlocker` (`useSaveBar` does both).
- **API:** `opened`, `onStay`, `onLeave`, `title?`, `description?`. Stay first, Leave in red.
- **Do:** A basic dialog to confirm discarding unsaved changes (M3).
- **Don't:** Leaving silently with unsaved edits.
- **Demo:** `BasicDialog, DialogList, ConfirmDialog, UnsavedChangesDialog` (Unsaved changes); `SaveBar, useSaveBar` asks it on leaving.

### AppModal — L3 · `uiKit/AppModal/`

- **Use when:** a form of three fields or more (create / edit), a list picker with a search (the kit's list dialog — `FilterChipDialog`), long content, or read-only details.
- **Not when:** a yes/no decision → a dialog; content that should sit beside the page → `SideSheet`.
- **Built from:** Mantine `Modal` (the shared header, the scrim, the dialog's motion) + `AppModalFullScreen` on phones.
- **API:**
  - `opened`, `onClose`, `title`, `children`.
  - `mainAction?`: `{ label, onClick?, form?, loading?, disabled? }` — Save, Create; `form="…"` submits that form from outside it. `cancelLabel?` (Cancel closes the modal).
  - `footer?`: with `mainAction`, extra actions before Cancel; without it, the whole action row. Omit both for read-only.
  - `size?`: md 440 details · **lg 620 default** · xl 780.
  - `busy?`: work that closing would cut short (an image cropping).
- **Behavior:** the actions sit right-aligned under the content — extras and Cancel outlined, the main action filled and last; while the main action is `loading` or the modal is `busy`, nothing closes it (Cancel, the ✕, Esc, the scrim); long content scrolls in a `ScrollArea` between the title and the actions (`DialogScroll`, the dialog's `scrollAreaComponent` set to `OwnScroll`), with a **divider under the title once it has scrolled and one above the actions while more is below** (`useScrollEdges`). **Every AppModal is full screen on phones** (the M3 full-screen dialog), a form or a window of details alike: it rises from the bottom edge, a 56px top bar holds ✕ · title (22px) · the main action as a filled button, the bar takes the container tone once content scrolls under it (on the default effects spring), extra actions in a row at the bottom.
- **Do:** Field errors under their fields; an error about the whole form as an alert in the modal (M3); a short title in the phones' full-screen bar — a long one goes in the content (M3).
- **Don't:** The confirming action closing a full-screen dialog without doing its job (M3); a modal opened from a modal.
- **In code, don't:** A raw Mantine `Modal` with a hand-built header or footer; `overlayProps`, `centered`, `radius` (theme).
- **Demo:** `AppModal`.

### SideSheet — L3 · `uiKit/Sheets/`

- **Use when:** content read beside the page (a record's details while the list stays in view). A form goes in `BasicDialog` (one or two fields) or `AppModal`.
- **Built from:** Mantine `Drawer` (right) + `DialogScroll`; its look is the theme's `Drawer` (`themeOverlays.ts`) — the component only lays out its column.
- **API:** Drawer props + `title`, `onBack?` (back arrow for a sheet opened from a sheet), `actions?` (a bar pinned at the bottom over a divider, start-aligned: the main action filled first, then Cancel outlined, `variant="default"`, 8px apart), `width?` (400).
- **Standard (`modal={false}`, `StandardSideSheet`):** M3's standard side sheet, as the website kit's `SideSheet modal={false}` — beside the content in the page's flow, no scrim: an `<aside>` named by its title, on the surface with a divider (outline variant) on its edge facing the content and no corners, 256px (`width?`), the same headline row (24px in, 16px over and under, the ✕ 12px from the end), body (24px in and under) and actions. API: `id?` (its toggle carries `aria-controls` and `aria-expanded`), `title`, `opened`, `onClose` (the ✕: the focus goes back to the toggle), `actions?`, `width?`. It opens from nothing to its width in place on the default spatial spring and closes on the fast effects one, its content keeping its width. For wide windows (M3); on phones a page opens the modal one.
- **Look:** the M3 modal side sheet — the primary (`--m3-dialog`) at level 1, 400px and never wider than the window less 56px (on phones the scrim beside it stays in view, as M3's modal sheets leave it), 16px corners on the edge facing the page and none on the screen's edge, M3's side sheet headline — title large (22px, 400) in on-surface-variant — 24px in, and the plain ✕; the body (on-surface, 24px in and under its content) scrolls in a `ScrollArea`, a line under the title once it has scrolled. It slides in from the end edge on the default spatial spring and out on the fast effects one.
- **Do:** On the right edge, scrolling inside when its content is long (M3); content read beside the page.
- **Don't:** Content that scrolls sideways in it (M3); a form in it — `BasicDialog` or `AppModal`.
- **Content:** a record's details in the kit's grouped `List` (`grouped`: one container, hairlines between the rows): a row each, the value as the headline over what it is (supporting text), under its icon, as a contact's details.
- **Demo:** `BottomSheet, SideSheet` (a team member's details in a list, in the modal sheet from its button; the standard one has no demo of its own).

### BottomSheet — L3 · `uiKit/Sheets/`

- **Use when:** content to read and act on with no field or select: a record's details, a short list of actions (share, open with). A sheet on phones and tablets (below md), where it suits tall and small screens and a side sheet would squeeze the page; **on desktop (md up) the same component is the modal** (`AppModal`, the `actions` in its footer, the ✕ in its header) — a sheet sliding up a wide screen reads as mobile.
- **Built from:** Mantine `Drawer` (bottom) + `DialogScroll` + `hooks/useSwipeToClose` (with `expandTo`, `useExpandableSheet`) below md; `AppModal` from md up (`useScreen`), unless `sheetOnDesktop`.
- **API:** Drawer props + `title?`, `actions?` (a row pinned under the content, right-aligned: Cancel outlined, the main action filled and last, 8px apart), `width?` (640 — on desktop ≤ 480 gives the md modal, wider the lg one), `sheetOnDesktop?` (the sheet on desktop too, in place of the modal: the Components page's demo; screens keep the default), `expandTo?` (the sheet expands, below), `onExitTransitionEnd?` on both.
- **Expanding (`expandTo`):** M3's partially expanded and expanded sheet. It opens at its content's height, half the screen at most, and grows to `expandTo`% of the screen's height — `true` for 90 (the scrim still showing above it), 100 for the whole screen (no corners, clear of the status bar). Its top dragged up grows it with the finger; dragged down, an expanded sheet shrinks back to its first height, and from there the drag closes it; let go past 56px or flung, it settles in the next height, else it settles back, its height moving on the default spatial spring. The handle expands and collapses it (a tap, Enter or Space; named "Expand the sheet", its state in `aria-expanded`) instead of closing it — the swipe, the scrim and Esc close it. For a list longer than half the screen; a short one needs none.
- **Look:** M3 Expressive's modal bottom sheet (SheetBottomTokens) — 640px max and centered, the primary (`--m3-dialog`) at level 1 with 28px top corners, the 32 × 4 drag handle in on-surface-variant (also a button) with 22px above and below it (a 48px row, Compose's DragHandle), a 24px headline-small title, up to the screen's height less a 56px top margin; the content scrolls in a `ScrollArea` with M3's lines under the top and above the actions. It rises on the default spatial spring and drops on the fast effects one; let go mid-swipe, it settles back on the default spatial spring. Swipe the top down to close. No ✕.
- **Do:** One task per sheet: details or a list of actions; the main action filled and last in `actions`.
- **Don't:** A field or select in a sheet — `BasicDialog` for one or two, `AppModal` for more; a sheet opened from a sheet; a ✕ — the handle, a swipe, the scrim and Esc close it.
- **Demo:** `BottomSheet, SideSheet` (a share list of eight ways, the sheet at every width: `sheetOnDesktop`, expanding to 90%: `expandTo`).

### Modal · Drawer — L2 · theme

The theme sets Mantine `Modal` and `Drawer` defaults (scrim, header, title font, ✕, the dialog's motion and the sheets' scrim) so the kit pieces inherit them; each kit sheet passes its own edge's `SHEET_MOTION`. **Every dialog scrolls in Mantine's `ScrollArea`:** a plain modal through the theme's `scrollAreaComponent: ScrollArea.Autosize` (the title sticks at the top); one with a pinned action row through `DialogScroll` between the title and the actions. Built from compound parts (`Modal.Root` — the date picker, the phones' search screen), a dialog lays out its own Mantine `ScrollArea`: compound parts don't take the theme's `Modal` defaults. Never the browser's own scrollbar (`styles/dialogScroll.test.tsx`). Scrolling inside a dialog stops dead at its edge — no bounce or glow, nothing carried on to the page (`overscroll-behavior: none` on the content box from the theme and on the dialog's own viewport in `globals.css`; scroll areas nested inside still hand the scroll on to the dialog). Custom sheet scroll bodies do the same. **Don't use them directly** — use the kit components above.

- **Do:** The kit's dialogs and sheets.
- **Don't:** The browser's own scrollbar in a dialog.
- **In code, don't:** `Modal` or `Drawer` directly in a screen.

---

## 21. Buttons & Actions

**Labels or icons, as Google's apps and ChromeOS Files decide it:** the page's one main action is labelled — an icon and its words ("+ New automation", Drive's New, Gmail's Compose), in the panel's title row too. In the panel layout's title row the header's other actions carry their labels too, from md up, as Google Cloud console's action bar — an admin's actions are its own, not universal glyphs. Toolbars of known actions are icons with a tooltip that names them: the header's actions outside the panel layout, a row's actions (TableActions, as Gmail's hover actions), a selection's bulk actions (TableSelectionBar, as Gmail's, Drive's and Files' selection toolbars — `AdaptiveButton iconOnly`). An action that changes what is selected rather than acting on it ("Select all 120 matching") stays text, as Gmail's banner does. An action whose icon wouldn't say what it does without its tooltip goes in the ⋮ menu with icon and label. On phones a lone action gets its label where there is room — no hover there to show a tooltip.

### Button · ActionIcon — L2 · theme `Button`, `ActionIcon` + `buttonVars.ts` + `buttons.css` + `sizes.css` + `stateLayers.css` + `lib/ripple.ts`

- **Built from:** Mantine, as M3 Expressive's common buttons and icon buttons (Compose Material 3's `Button`, `IconButton`, `ToggleButton` and their tokens) on the kit's compact heights (§9: 40px by default, M3 Expressive's S). The theme (`buttonVars.ts`) gives each size its tokens; `buttons.css` draws the shapes; the theme adds the `elevated` button variant (ElevatedButtonTokens: the low container, the label in the primary, level 1 — 2 under the pointer) and the `standard` icon-button variant (no container or outline, only the state layers; the icon in on-surface-variant, or its own color when it has one) and the `adaptive` button variant (light in light, filled in dark, via CSS `light-dark()`); hover and press lay state layers over the resting fill, Mantine's press nudge is off, and the ripple answers every press. Disabled is Compose's grey for every variant: the content on-surface at 38%, a container on-surface at 10%, an outlined button's outline the outline variant at 10% (an outlined icon button's, and a pager arrow's, at 38%), as the website kit's.
- **Sizes** (Compose's `contentPaddingFor`, `iconSizeFor`, `iconSpacingFor`, `textStyleFor` for each height; the side space measured from the button's edge, as Compose draws a border inside the button — Mantine's 1px border comes off it, `sizes.css`):

  | Size | Height | Side space (with an icon too) | Icon · icon-label space | Label | Pressed corner | Square corner |
  |---|---|---|---|---|---|---|
  | xs | 34 | 12 | 20 · 4 | 14px 500 | 8 | 12 |
  | sm (default) | 40 | 16 | 20 · 8 | 14px 500 | 8 | 12 |
  | md | 46 | 16 | 20 · 8 | 14px 500 | 8 | 12 |
  | lg | 54 | 16 | 20 · 8 | 14px 500 | 12 | 16 |
  | xl | 64 | 24 | 24 · 8 | 16px 500 | 12 | 16 |

  An icon button's glyph is 24px from 40px up and 20px at 32px (half the button plus 4px, at most 24: 20px in the 32px row action) — M3 Expressive's, on Material Symbols (§9); `--ai-icon` gives one glyph another size. A toggle that is on shows its icon's filled form. Its corners follow the same scale (8 and 12 up to 46px, 12 and 16 above).
- **Shape — round or square, morphing:** a button is round at rest (its corners half its height, so they can morph); `data-shape="square"` makes it M3 Expressive's square (12px at 40px). **Pressed**, either takes the size's pressed corner (8px at 40px). A **toggle** (`aria-pressed`) swaps the shapes when selected: a round one squares off, a square one turns round. Buttons and icon buttons morph on the default effects spring (no bounce), a button toggle on the fast spatial one — as Compose's; none under reduced motion. A button given its own `radius` (the floating FAB) keeps it.
- **Colors** (the button and icon-button tokens): filled — the primary with its label; tonal (`light`) — the secondary container (the brand's tonal), no edge; outlined (`default`) — a 1px outline-variant edge (`--m3-control-edge`, which keeps the theme's outline-variant where the panel layout thins its decorative lines, §5), the label and icon in on-surface-variant; text (`subtle`) — the label in the primary; filled and tonal buttons rise to level 1 under the pointer. **Toggles** (`aria-pressed`, theme): a filled toggle is the surface container while off (a step up in dark, where cards are that tone) and filled while on; a tonal toggle is tonal off and filled on; an outlined toggle turns the inverse surface; a standard icon toggle turns its icon the primary. The colors fade on the default effects spring.
- **Keyboard focus:** M3's 3px ring in the indicator color.
- **Variants:**

  | Action | Variant |
  |---|---|
  | Page header actions and the main action | `PageLayout overflowActions` / `fab` — **filled**, styled by the header (§11); only the ⋮ is tonal. The main action is **square with an emphasized (700) label**, so it leads the round actions beside it (M3 Expressive's "make an important button dominant") |
  | Primary on a page (Save, Create) | default `filled` |
  | Secondary on a page, toolbars | tonal `variant="light"` or outlined `variant="default"` |
  | Dialog, modal and sheet actions | Cancel outlined `variant="default"`, the confirm filled (§20) |
  | Low-emphasis (Discard, Add filter, Clear all) | `variant="subtle"` |
  | Row actions | `TableActions` — filled, each in its action color (§14) |
  | Icon buttons in toolbars, menu triggers, back, ☰, ⓘ | `variant="standard"` |
  | A toggle (Bold, Star, a view's on/off) | `aria-pressed` on a `light`, `filled`, `default` or `standard` button — the theme colors and shapes it |
  | Destructive | `color="red"` |
  | Tonal in light, filled in dark (optional, nowhere by default) | `variant="adaptive"` |

- **Icon buttons:** `size="input-sm"` (40px, level with a button and a field) or another `input-*` size. Tonal, outlined and filled give more weight than standard. Every icon button has `aria-label` and a Tooltip.
- **Tooltips** (L2, theme): the inverse surface, 4px corners, 15px 500 text with 8×12px padding.
- **Rules:** `loading` while working; icons via `leftSection` (sized by the button's size); a toggle sets `aria-pressed`, never swaps its variant by hand; the square shape for the one action that should lead (the page's main action), not for every button.
- **Content:** a verb, sentence case, two or three words ("New automation", "Export CSV").
- **Do:** One emphasized action per area — filled for it, tonal or outlined for the rest (M3); a verb in sentence case on one line (M3); the icon before the label, one icon at most (M3); an icon button with a name and a Tooltip; round and square mixed only to make one action stand out (M3 Expressive).
- **Don't:** Too many buttons — move the rarely used ones into a ⋮ (M3); a wrapped label, or a button narrower than its label (M3); an outlined button where it could read as a chip (M3); a toggle icon button for an action with no on state (a ⋮) (M3).
- **In code, don't:** `radius` (theme — `data-shape="square"` is the shape option); an icon button without `aria-label` and a Tooltip; switching a toggle's `variant` with its state.
- **Demo:** `Button` (filled, tonal, square, outlined, text, delete); `ActionIcon` (the four variants and a toggle).

### AdaptiveButton — L3 · `uiKit/AdaptiveButton/`

- **Use when:** a labeled action that must fit on one line on small screens.
- **API:** `icon`, `label`, `ariaLabel?`, `tooltip?`, `iconPosition?` (`'end'` for Next →), `rightSection?` (after the label, the labelled form only: a menu's ▾), `collapseBelow?` (md), `iconOnly?`, `size?` (sm), `variant?`, `color?`, `loading?`, `disabled?`, `onClick?`, `renderRoot?`.
- **Behavior:** icon and label from `collapseBelow` up; below it, under a mouse only (hover and a fine pointer), the same action as an icon button of the same variant and color, named by its label and showing it in a tooltip. A touch screen keeps the label at every width (no hover there to show a tooltip; the website kit's rule too); an `iconOnly` one is a toolbar's icon everywhere, named on touch by a held press. Without a variant it takes the Button default where it is rendered (filled in the page header). The header's action icons are `AdaptiveButton iconOnly`. Both forms are the theme's, so they morph and toggle as buttons do.
- **Do:** A label that still reads well in its tooltip once it folds to an icon.
- **Don't:** Two adaptive buttons with the same icon.
- **Demo:** `AdaptiveButton`.

### SplitButton — L3 · `uiKit/SplitButton/`

- **Use when:** a main action with related variants (New automation ▾ Import · From template; Export PDF ▾ Send by email).
- **Not when:** unrelated actions → separate buttons; more than ~5 related actions → reconsider.
- **Built from:** Mantine `Button`, `Group`, `Menu` + `SplitButton.module.css`.
- **API:** `children` (main label), `onClick`, `leftSection?`, `menu` (`Menu.Item` elements), `menuLabel` (the chevron's accessible name), `variant?`, `color?`, `size?`, `disabled?`, `loading?`, `menuPosition?`.
- **Look:** M3 Expressive's split button (SplitButtonSmallTokens): the leading button and the trailing one 2px apart; the outer corners full, the inner ones 4px, widening to 12px (8px at xs) on hover and press; the leading button 16px before its label and 12px after, the trailing one 13px either side of a 22px chevron. While its menu is open the trailing button turns round all over, keeps the pressed layer and its chevron turns over, nudged to look centred in the narrower corner. Corners and the chevron move on the default effects spring; none under reduced motion.
- **Do:** The menu's items as variants of the main action (M3); a short main label.
- **Don't:** A long label, or another icon in place of the chevron (M3); unrelated actions in its menu.
- **Demo:** `SplitButton`.

### ButtonGroup — L3 · `uiKit/ButtonGroup/`

- **Use when:** a few related actions side by side (Copy · Share · Download), or a toggle set (Bold · Italic · Underline) — M3 Expressive's button group.
- **Not when:** one main action with variants → `SplitButton`; switching views → `SegmentedControl` (drawn as a connected group).
- **Built from:** a `div` (`role="group"`) + `ButtonGroup.module.css` + `groupPress.ts` around Mantine `Button`s and `ActionIcon`s; it gives spacing, shape and the press, no colors.
- **API:** `children`, `variant?` (`standard` · `connected`), `fullWidth?`, `aria-label`.
- **Behavior:** **standard** — 12px apart; the pressed button widens by 15% of its width and its neighbours give the room up (a middle button half from each side, an end one from its one neighbour; none more than its own end space), so the group keeps its width — on the fast spatial spring, springing back once let go (Compose's ButtonGroup). **Connected** — 2px apart, the ends round and the inner corners 8px, 4px while pressed, a selected button round all over, on the fast spatial spring. Nothing moves under reduced motion.
- **Rules:** a toggle is a button with `aria-pressed` and one variant for both states — tonal (`light`) toggles fill when selected, filled toggles are the container tone until selected (the theme, §21 Button); one size for the whole group.
- **Do:** The same shape for every button in a group; width and color may change (M3); a connected group for two opposite choices.
- **Don't:** Mixed color styles in a connected group (M3); more than about five buttons — a ⋮ for the rest.
- **Demo:** `ButtonGroup`.

### Fab · ExtendedFab — L3 · `uiKit/Fab/`

- **Use when:** a screen's one main action floats over it (Compose, New order) — a FAB, or an extended FAB with its words; on a page, `PageLayout fab` already draws it.
- **Not when:** several related actions → `FabMenu`; an action in a bar or a card → `Button`.
- **Built from:** Mantine `UnstyledButton`, `Tooltip` + `Fab.module.css` (FabBaselineTokens, FabMedium/LargeTokens, ExtendedFabSmallTokens; the website kit's `Fab` and `ExtendedFab`).
- **API:** `Fab`: `icon`, `label` (its name and tooltip), `size?` (`small` 40 · `baseline` 56, the default · `medium` 80 · `large` 96), `color?` (`primary-container` default · `secondary-container` · `tertiary-container` · `primary`), `onClick?`, `renderRoot?`. `ExtendedFab`: `icon`, `label`, `color?`, `expanded?` (false folds it to the FAB's square), `onClick?`, `renderRoot?`.
- **Look:** a rounded square — 12 · 16 · 20 · 28px corners by size — or a 56px rounded rectangle with 16px corners, 16px each side, the 24px icon 8px from a title-medium label; level 3, level 4 under a hovering pointer, back to 3 while pressed; the kit's state layers and ripple.
- **Do:** One per screen, bottom end; the extended form where the words help (M3).
- **Don't:** Two FABs on a screen; a FAB for a secondary action (M3).
- **Demo:** `Fab, ExtendedFab, FabMenu`.

### FabMenu — L3 · `uiKit/FabMenu/`

- **Use when:** a page's main action opens a few related ones (Create → Order · Customer · Invoice), mostly on phones.
- **Not when:** a single main action → `PageLayout fab`; unrelated actions → a `Menu`.
- **Built from:** Mantine `UnstyledButton`, `useDisclosure`, `useClickOutside` + `FabMenu.module.css` + `fabMenuStagger.ts` — not Mantine's `Menu`: the M3 FAB menu is pill buttons stacked on the FAB, not a menu panel, and on `Menu` each would undo the theme's M3 menu look. The FAB shares `PageFab`'s size (`--m3-fab-size`) and corners.
- **API:** `icon`, `label` (the FAB's and the menu's name), `items: { label, icon, onClick }[]` (up to six).
- **Behavior:** M3 Expressive's FAB menu (FabMenuBaselineTokens): the 56px FAB (16px corners, the primary container at level 3; the primary once open, as Compose's toggle FAB) morphs into the 56px round close button on the fast spatial spring, its icon shrinking from 24 to 20px and turning into the ✕ halfway. The items rise above it 8px up and 4px apart, right-aligned, the first at the top: 56px primary-container pills, 24px in from each side, a 24px icon 8px from a 16px label, flat (level 4 under the pointer); each widens from its end on the fast spatial spring and fades in on the fast effects one, the bottom one first, as Compose's stagger spring counts them in; closing, they are counted out from the top the same way, each narrowing back to its end edge and fading, before they go. A menu to the keyboard (WAI-ARIA): the arrows, Home and End move between them, Esc closes it with the focus back on the FAB, and moving the focus away (Tab) or a press outside closes it. Nothing moves under reduced motion.
- **Do:** 2 to 6 related actions, each with its icon and label (M3); on the page's main action, bottom right.
- **Don't:** A FAB menu with one item (→ the FAB itself) (M3); removing labels, or changing the items' shape or size (M3); a FAB menu with a toolbar or a navigation rail on the same screen (M3).
- **Demo:** `FabMenu`.

### SegmentedControl — L2 · theme `SegmentedControl` + `selection.css`

- **Use when:** switching between 2–5 views of the same content (Day / Week, Login / Register).
- **Not when:** switching whole page sections → tabs (§26); a list page's views with counts (All / My tasks / New) → `ScrollerTabs` with `count` in `PageLayout tabs`, above the filters (§26).
- **Built from:** Mantine; M3 Expressive replaces segmented buttons with the connected button group, so the theme and CSS draw it as one (ConnectedButtonGroupSmallTokens): separate segments 2px apart with no frame, each as tall as a button of its size with a button's side space and 14px 500 label (16px at xl) and at least 48px wide; the group's outer corners full, the inner ones 8px; the selected segment filled in the primary with on-primary on it (`--m3-primary`: tone 80 in dark, as the website kit's) and round all over; the others in the surface container (a step up in dark) with on-surface-variant labels. Stacked (`orientation="vertical"`), the ends are the top and the bottom, as round as a `radius` passed (the crop dialog's).
- **Motion:** pressed, a segment's inner corners tighten to 4px; picked, it rounds on the fast spatial spring while the colors fade on the default effects one — nothing slides between segments. None with reduced motion.
- **Do:** 2 to 5 short, consistent labels (M3); icons or text — one kind for every segment (M3).
- **Don't:** More than five segments (→ chips) (M3); a segmented control across the full width of a large screen (M3); labels that wrap (M3).
- **In code, don't:** `radius` or colors (`color` only where the selected fill must say something else).
- **Demo:** `SegmentedControl`.

### Chip — L2 · theme `Chip` + `selection.css` + `sizes.css`

- **Use when:** a few on/off choices inside content (Unread · Starred · Attachments), or one of a few views (All · Favorites).
- **Not when:** filtering a list → `FilterGroup` (§17).
- **Built from:** Mantine; M3's filter chip (FilterChipTokens, ChipsTokens) — `size="sm"` (32px), 500 labels, 16px each side, 8px corners (CornerSmall) in every state, as the website kit's. Unselected: a 1px outline-variant edge (`--m3-control-edge`, §5) on a see-through fill, the label in on-surface-variant. Selected: the secondary container with no edge, an 18px outlined ✓ (theme `icon`) 8px in and 8px from the label, level 1 under the pointer. Hover and press lay M3's state layer over either.
- **Motion:** the colors fade on the default effects spring; selected, the ✓ springs in at the start, widening the chip (the fast spatial spring, fading in on the default effects one). None with reduced motion.
- **Do:** Chips in a set, with short labels (under 20 characters) (M3); chips for options beside the content, buttons for the next step (M3).
- **Don't:** A single chip on its own (M3); chips that finish or move a task on (→ buttons) (M3); an elevated chip on the page (M3).
- **Demo:** `Chip`.

### Menu — L2 · theme `Menu`, `Popover`, `HoverCard` + `globals.css`

- **Use when:** a list of actions behind a button (row menus, "more", user menu).
- **Built from:** Mantine. The theme gives the M3 menu: one panel in the menu tone with `MENU_BORDER`, `shadow="md"`, 12px corners, 8px above and below, 112–280px wide; rows edge to edge and square, 48px (40 with a mouse), 12px in from the sides, a 20px leading icon 12px from the label, trailing text (a shortcut) after it, an 8% hover and 10% press; the same panel for submenus.
- **Rules:** `Menu.Divider` between groups; `Menu.Label` is the group's subheader; destructive items `color="red"` (label and icon) and last, after a divider; one-of / many-of choices as `Menu.RadioItem` / `Menu.CheckboxItem`. A trigger outside the page header and table rows is a standard icon button.
- **Content:** items are verbs ("Edit", "Duplicate", "Delete").
- **Do:** Verbs as items, grouped by dividers; the destructive item last and red; a ⋮ trigger for the rarely used actions.
- **Don't:** More than about 7 items without groups; a menu with one item (→ a button); nested menus more than one level deep.
- **Demo:** `Menu`.

### LanguageMenu · ThemeMenu — L3 · `uiKit/LanguageMenu/`, `uiKit/ThemeMenu/`

- **Use when:** a page or a bar offers the language or the color scheme outside the profile menu (a sign-in screen, a public page, the showcase) — the same two menus the website kit draws.
- **Built from:** Mantine `Menu` (`Menu.RadioGroup`, `Menu.RadioItem` with `closeMenuOnClick`), `Button`, `ActionIcon`, `Tooltip`, `useMantineColorScheme`, `useComputedColorScheme` + i18next.
- **API:** none — `LanguageMenu` lists `LANGUAGES` (`uiKit/LanguageMenu/languages.ts`: each named in itself) and switches `i18n`; `ThemeMenu` offers light, dark and the device's (`auto`).
- **Look:** LanguageMenu — a text button in on-surface-variant with the 20px translate icon and the language's short name (EN); ThemeMenu — a standard icon button showing the scheme on screen (the sun in light, the moon in dark), named by its tooltip; their menus check the current choice, the theme's items with their icons.
- **Demo:** `LanguageMenu, ThemeMenu`.

### RichTooltip — L3 · `uiKit/RichTooltip/`

- **Use when:** a control needs more than a name — a short explanation, optionally with a link-like next step (what a setting does, "Learn more").
- **Not when:** just naming an icon button → a plain `Tooltip`; help on a field → `FieldHelp` (§18).
- **Built from:** Mantine `Popover`, `Button`, `useTimeout`.
- **API:** `children` (one button-like trigger), `title?` (the subhead), `text`, `actions?` (up to two: `{ label, onClick }`), `position?`.
- **Behavior:** the M3 rich tooltip — a card in the menu tone with a subhead, a line or two of text and up to two text actions. Hover opens it after a short delay and it stays while the pointer is on the trigger or the card; pressing the trigger (or Enter) pins it with the focus inside; Esc or a press outside closes it.
- **Do:** Extra information or a new feature's explanation, with up to two actions (M3).
- **Don't:** Critical information only in a tooltip (M3); a rich tooltip pinned open on an icon button (M3); more than one tooltip open at a time (M3).
- **Demo:** `Tooltip, RichTooltip` — the plain tooltip naming an icon button first (the theme's: the inverse surface, body small), then the rich ones, as the website kit's Tooltip section.

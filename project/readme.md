# Farm RPG Tracker Design System

## What this is
Design system for **Farm RPG Quest Tracker**, a companion web app + mobile web app for the browser game farmrpg.com. It helps players track questlines, cross-reference inventory against quest requirements, plan crop-growing queues, and avoid selling items future quests will need.

Source context (as described by the user — no codebase/Figma was attached, so this system was built from that description, not read from source):
- Stack: React 19 + TypeScript, Vite, Tailwind CSS v4, Zustand, Lucide React icons.
- Products: the tracker web app (desktop + mobile web), plus an iOS Scriptable widget (out of scope for this design system — home-screen widget, not a web surface).
- Audience: developers, primarily the app's own author. Tone can be terse, information-dense, technically direct.

## Core product concepts
- **Questlines** — ordered quest sequences (e.g. "Sweet Tooth I → II → III"). Completing one auto-activates the next.
- **Inventory** — user-entered item counts, cross-referenced against active quest requirements.
- **Grow queue** — crops to plant based on outstanding item needs, with time-to-ready.
- **Future needs scanner** — looks 5 quests ahead per questline, flags items to keep (lock badges).
- **Item lookup** — click an item to see every quest that needs it and that quest's status.
- **Crafting chain resolution** — recursively expands crafted items to raw ingredients.

## Layout (as described)
Single-page app, tab bar up top:
- **Active Quests** — quest summary cards, item breakdowns, progress bars, crafting chain detail. Each questline: active quest + collapsible "upcoming quests" list.
- **Inventory** — searchable item list with quantity inputs. Progress indicator when flagged by an active quest; purple lock badge when needed by a future quest. Click to expand a lookup panel of needing quests.

Dark navy/slate theme throughout. Base palette given by the user: `#0f172a` background, green = success, orange = deficit, yellow = active count, purple = future/locked.

## Index
- `styles.css` — root stylesheet, imports all tokens/fonts. Link this one file.
- `tokens/` — colors, typography, spacing, shadows, radius.
- `assets/` — icons (Lucide, see Iconography below). No logo was provided — brand name renders as wordmark type; do not invent a logo.
- `components/forms/` — Button, Input, Select, Checkbox, Switch.
- `components/feedback/` — Badge, Toast, Tooltip, Dialog.
- `components/navigation/` — Tabs.
- `components/data/` — Card, ProgressBar.
- `guidelines/` — foundation specimen cards (Design System tab).
- `ui_kits/tracker/` — Active Quests + Inventory screen recreations.

## Intentional additions
No component source was attached (no codebase/Figma), so this is a from-scratch standard core set sized to what the app description calls for: Button, Input, Select, Checkbox, Switch, Card, Badge, Tabs, Dialog, Tooltip, Toast, ProgressBar. ProgressBar and the lock-Badge variant are added specifically because the product description calls for quest-progress bars and future-need lock badges.

## Content fundamentals
The app's primary (really, only) user is a developer tracking their own gameplay — copy should be terse and information-dense, closer to a devtool or admin panel than consumer marketing.

- **Voice**: second person implied through UI labels, not sentences ("Need", "Have", "Missing 4") rather than "You still need 4 more". Favor fragments and labels over full sentences.
- **Casing**: sentence case for everything — labels, buttons, empty states. No title case, no all-caps except tiny eyebrow/meta labels (e.g. a questline eyebrow tag), which may use letter-spaced small caps/uppercase at 11-12px.
- **Numbers over adjectives**: state facts in counts, not qualitative language. "3/8 collected", not "almost there". Data over vibes.
- **No exclamation points, no hype.** This is a utility, not a marketing surface. Avoid "Great job!" / "You did it!" — prefer plain confirmation: "Quest complete", "Synced".
- **Emoji**: none in UI chrome or copy. The source game (farmrpg.com) may use playful emoji, but the tracker itself stays plain — it's a data tool layered on top of a game, not the game itself.
- **Errors/empty states**: direct and actionable. "No items match your search" not "Oops, nothing here!". "Sync failed — check your bookmarklet" not vague failure text.
- **Item/quest names**: always exactly as they appear in-game (proper nouns, e.g. "Sweet Tooth III", "Golden Wheat") — never paraphrased.

## Visual foundations
- **Palette**: single dark navy/slate surface family (`--slate-900` base ≈ `#0f172a`, `--slate-800` cards) — no light mode. Functional accent hues are fixed-meaning, not decorative: green = success/fulfilled, orange = deficit, yellow = active count, purple = future-need/locked, blue = primary action/info, red = destructive only. Never swap an accent's meaning for a different one in a new context.
- **Type**: Space Grotesk for headings/display (technical-geometric, a little distinct without being loud), Public Sans for body/UI copy, JetBrains Mono for anything numeric or tabular — item counts, quest IDs, timers, progress fractions. Mixing in mono for numbers is a deliberate "data tool" signal.
- **Spacing**: 4px base unit, scale at 4/8/12/16/20/24/32/40/48/64. Compact by default — this is a dense tracker UI, not a spacious marketing page.
- **Backgrounds**: flat solid surfaces only. No gradients, no photography, no illustration, no texture/grain. Depth comes from a 2-3 step surface scale (app → card → hover) plus thin borders, not shadows or blur.
- **Corners**: modest radii — 6px small controls (badges, chips, inputs), 8px cards/buttons, 12px large containers/dialogs. Nothing pill-shaped except true pill badges/tags.
- **Cards**: `--surface-card` fill, 1px `--border-subtle` border, 8px radius, `--shadow-sm` at rest. No colored left-border accent stripes. On hover (interactive cards only): background steps to `--surface-card-hover`, border steps to `--border-default` — no lift/scale.
- **Borders over shadows**: shadows are subtle (`--shadow-sm`/`md`/`lg`, black-alpha only) and used sparingly for real elevation (dialogs, popovers, dropdown menus). Everyday surface separation is a 1px border, not a shadow.
- **Hover states**: background shifts one step up the slate scale (e.g. card → card-hover) or accent background gains opacity. Never darken-on-hover on a dark theme — always step lighter.
- **Press/active states**: brief scale-down (~0.98) on buttons plus a slightly deeper background step. No color change beyond that.
- **Focus states**: a visible 3px accent-blue ring (`--shadow-focus`) on every focusable element — this is a keyboard/dev-heavy tool, focus visibility matters.
- **Transparency/blur**: reserved for true overlays only — modal scrim (`--surface-overlay`, ~72% opaque slate-950, no blur needed since it's already near-opaque). Not used decoratively on cards or nav.
- **Animation**: minimal and fast. 120-180ms ease transitions for hover/press/focus and expand-collapse (accordion-style "upcoming quests" lists, item lookup panel). No bounce, no springs, no page-transition choreography — this is a tool, motion should feel instant, not delightful-for-its-own-sake.
- **Data density**: bias toward showing more real numbers (progress bars with fraction labels, counts) rather than icons/badges alone — but avoid decorative stat-padding; every number shown must be one the user actually needs (have/need/missing, not invented metrics).

## Iconography
No icon assets were attached, but the stated stack uses **Lucide** (`lucide-react`) — a clean 1.5-2px stroke, 24px grid, no-fill outline icon set that fits a technical dark UI well. This system links Lucide from CDN rather than vendoring SVGs (see `assets/README.md`).

- Icons are always outline/stroke style, never filled, matching Lucide's default weight.
- Icon-only buttons get an accessible label; icons paired with text sit at 16-18px, `--text-secondary` color by default, inheriting accent color when inside a status badge (e.g. lock icon in a purple future-need badge).
- No emoji-as-icon anywhere in the UI.
- Suggested icon-to-concept mapping used in the UI kit: `Sprout`/`Wheat` (crops/grow queue), `Package` (inventory), `Lock` (future-need/locked item), `CheckCircle2` (quest complete), `Search` (inventory search), `ChevronDown` (collapsible sections), `RefreshCw` (bookmarklet sync).

## Caveats
No codebase or Figma was attached — this system is built from the user's written description only. If a real codebase exists, attach it and this system should be reconciled against actual component code, exact Tailwind values, and real screen layouts.

# Design Spec: Developer Portfolio (v5)

A dark portfolio for a software / web developer, built around one warm accent and a calm, useful layout. This document is the source of truth for look, feel, and behavior. Content (copy, projects, bio) comes from the existing CV and project notes; this file decides how it is presented.

**Changes in v5:** Spacing is tightened across the page: smaller outer margins, shorter section gaps, reduced hero/project/contact padding, and more compact component gaps. The layout stays dense and readable without large empty stretches.

**Changes in v4:** “Node” is added to the site-wide Stack. Futsal FC and Talkdemy are dated 2026. “Read the code” is removed from project rows. The email hover uses a slower, smoother 260ms transition. About is titled “About me” and includes GitHub and LinkedIn links. The “What I did” section is removed from Talkdemy and Bus Ticket Booking. The contact section includes the phone number `+977 9841379888`.

**Changes in v3:** “Projects” in the nav now goes to the all-project page. About and Experience sit before Projects on the home page. Hover effects are simple and restrained: no pointer-reactive type or width shifting. The hero description is short and contains no technology names. PHP is not listed in the site-wide Stack, though it remains in the Bus Ticket Booking case study where it was actually used. Project previews/screenshots are removed. A **Download CV** button is added to the hero.

---

## 1. Concept

**A working developer's desk, at night.**

The page feels like a tidy, well-lit workspace in a dark room: dense enough to be useful, calm enough to read. The accent marks only what is alive or clickable. Interactions answer the user directly and then get out of the way.

**Mood:** deep, cool, slightly watery darkness with one warm amber highlight. Confident and approachable, with a person visible (the avatar) from the first screen.

**What this is not:** a template. No gradient blobs, glassmorphism, fake terminal chrome, “Hi, I'm ___ 👋”, tech-logo grids, giant empty heroes, pointer-reactive typography, or project screenshots in fake frames.

---

## 2. Color

The base is a deliberately colored deep teal-navy, not a tinted black. The accent is warm enough to read as a desk lamp against the cool ground.

| Token | Name | Hex | Use |
|---|---|---|---|
| `--ground` | Harbour Night | `#0E1B26` | Page background |
| `--surface` | Slate Water | `#16293A` | Raised areas: expanded project panels, avatar backing, code blocks |
| `--line` | Tide Line | `#2A4156` | Rules, borders, row separators, avatar ring |
| `--text` | Bone | `#E8E4DA` | Primary text, name |
| `--text-muted` | Fog | `#8FA3B3` | Secondary text, dates, captions |
| `--accent` | Desk Lamp | `#F2B544` | The only accent. See rules below |

Text placed on Desk Lamp uses `--ground`.

### Accent rules (strict)

Desk Lamp appears **only** for:

1. Interactive states: link hover/focus, the active project row marker, buttons.
2. The status dot next to “Available”.
3. The avatar's hover ring and the keyboard focus ring.

Desk Lamp never appears as a gradient, background wash, decorative shape, section divider, or a highlighted word inside a heading.

### Contrast

- Bone on Harbour Night: above 7:1. Fog on Harbour Night: above 4.5:1 (never use Fog below 14px). Desk Lamp on Harbour Night: above 4.5:1.

---

## 3. Typography

Two families for display and prose, plus a code face used **only for actual code**.

| Role | Family | Notes |
|---|---|---|
| Display | **Anybody** (variable: `wdth` 50–150, `wght` 100–900) | Name, project titles, contact email. Used at a fixed resting setting; no width animation. |
| Text | **Literata** (variable, optical size) | Prose and descriptions. Serif body against a width-shifting grotesque gives strong contrast. |
| Code | **JetBrains Mono** | Only real code or inline code. |

Load via Google Fonts with `font-display: swap`. Fallbacks: Display → `"Arial Narrow", Arial, sans-serif`; Text → `Georgia, serif`; Code → `ui-monospace, monospace`.

### Scale (fluid)

| Step | Size | Use |
|---|---|---|
| Name | `clamp(2.75rem, 6vw, 5rem)` | Hero name only. Line-height 0.95, letter-spacing −0.015em |
| Title | `clamp(1.5rem, 2.8vw, 2.25rem)` | Project titles, contact email |
| Heading | `clamp(1.25rem, 2vw, 1.625rem)` | Section headings, sentence case |
| Lead | `1.25rem` | Hero intro sentence |
| Body | `1.0625rem` (17px) | Line-height 1.65 |
| Small | `0.9375rem` (15px) | Captions, margin notes, dates, status line |

### Rules

- **Sentence case everywhere.** No all-caps labels, no tracked-out eyebrows.
- No single word italicized, bolded, or colored for emphasis inside a heading.
- Body measure 60–70 characters; never exceed 75.
- Real typographic punctuation: ’ “ ” – and proper ellipses.
- Tabular numerals for dates and years.
- The display font stays at `wdth 100 / wght 600` for the name and `wdth 100 / wght 500` for titles and the email.

---

## 4. Layout

**Grid:** 12 columns, 24px gutters, outer margin `clamp(20px, 3vw, 48px)`. Max content width 1200px.

**Alignment:** Everything is **left-aligned, ragged-right**. Nothing is centered, including the name. The avatar sits in the right column.

**Vertical rhythm:** 8px base unit. Section spacing `clamp(40px, 6vw, 72px)`. Related content is paired side by side wherever it can be, and internal gaps stay compact to avoid excess negative space.

### Page structure

```
┌────────────────────────────────────────────────────────────┐
│ (●) Name                          Projects  About  Contact │  ← nav, avatar 32px
├────────────────────────────────────────────────────────────┤
│                                                            │
│  Name Surname                              ╭─────────╮     │
│  Short, plain description.                 │         │     │
│  No tech names.                            │ AVATAR  │     │
│                                            │ (circle)│     │
│  [View projects] [Get in touch]            ╰─────────╯     │
│  [Download CV]                       Based in …             │
│                                                            │
│  ──────────────────────────────────────────────────────    │
│  Building: …   │  Available: …   │  Stack: no PHP          │  ← status strip
├────────────────────────────────────────────────────────────┤
│  About (cols 1–6)                 │ Experience (cols 8–12) │
│  prose + margin notes inline      │ timeline               │
│  Tools I reach for (grouped)      │                        │
├────────────────────────────────────────────────────────────┤
│  Projects                                                  │
│  ──────────────────────────────────────────────────────    │
│  ▪ Project title (open by default)        2026  Outcome    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ short details                  │ stack + links        │  │
│  └──────────────────────────────────────────────────────┘  │
│  ──────────────────────────────────────────────────────    │
│  Project title                            2025  Outcome    │
│  ──────────────────────────────────────────────────────    │
│  Project title                            2024  Outcome    │
├────────────────────────────────────────────────────────────┤
│  Say hello           │  GitHub                             │
│  name@email.com      │  LinkedIn                           │
│  +977 9841379888     │  Resume                  © year     │
└────────────────────────────────────────────────────────────┘
```

---

## 5. Sections

### 5.1 Nav

- Left: a 32px circular avatar followed by the developer's name (Display, weight 600, Small size). Right: **Projects**, **About**, **Contact** (Text face, sentence case).
- **Projects** links to `/projects/`, the all-project page. About and Contact remain home-page anchors.
- Not sticky. Link hover: a simple Desk Lamp underline draws in from the left (150ms).

### 5.2 Hero (compact, two columns)

**Left (cols 1–8):**

- Name at Name size, left-aligned. It stays static. No load sequence and no pointer reaction.
- Intro sentence at Lead size (Text face), max ~55 characters wide, directly below the name with a 16px gap. It is short, plain, and contains no technology names.
- Three buttons in a row, 24px below the intro:
  - primary **View projects** (Desk Lamp fill, Ground text, 2px radius)
  - secondary **Get in touch** (1px Tide Line outline, Bone text; Desk Lamp outline on hover)
  - secondary **Download CV** (1px Tide Line outline, Bone text; Desk Lamp outline on hover), linking to `/Aayush_Rajkarnikar_CV.pdf` with `download`

**Right (cols 9–12): the avatar**

- A **circular** avatar, 240px on desktop (200px tablet, 120px mobile), `object-fit: cover`, face centered with `object-position` set per photo.
- Behind it, a circle of `--surface` offset 14px down and to the right. A 1px Tide Line ring sits 8px outside the photo.
- Hover or keyboard focus: the outer ring changes to Desk Lamp (200ms). This is the only avatar interaction.
- No drop shadow, no glow, no gradient border. Photo is shown natural color.
- Under the avatar: one Small-size line with location and time zone (Fog).
- Alt text describes the person briefly (“Portrait of [Name]”).

**Status strip (full width, below hero content):**

- A single row separated by Tide Line vertical rules, three short items of real information, each a Small-size label in Fog above a Bone value in the Text face: what they are building now, availability (with a small Desk Lamp dot), and primary stack.
- The Stack value is **Flutter, React, TypeScript, Node**. PHP is not listed here; it stays only in the Bus Ticket Booking case study where it was actually used.
- Collapses to stacked rows on mobile.

### 5.3 Projects: the index

Section heading: **Projects**. The section sits after About and Experience on the home page. On `/projects/`, the same index is the primary content.

Projects are an index of full-width rows separated by Tide Line rules, not identical cards.

**Collapsed row:**

- Title in Display at Title size (weight 500, fixed width).
- Year (tabular numerals, Fog) and a one-line outcome in the Text face (Fog) aligned to the right columns. The outcome states what the project does or changed, in plain words.
- Row height ~80px desktop. The whole row is the click target.

**Hover / focus (simple):**

- A 10px Desk Lamp square marker appears at the row's left edge.
- The title gains a thin Tide Line underline.
- No font-width shift, no lift, no scale, no color wash.

**Expanded row (click, Enter, or Space):**

- The first project is open by default so the section shows real content on first view.
- Panel on `--surface`, border radius 2px. Details on the left, stack and links on the right. No screenshot, preview image, or video.
- Details: 2–3 sentences covering what it is, the problem, and one decision worth noting.
- Stack is a plain sentence. Links are **Read the case study** and **View live** (when available). There is no “Read the code” link in project rows.
- Only one row open at a time. Height animates 320ms with `cubic-bezier(.2,.7,.2,1)`.
- Semantics: row title is a `<button aria-expanded>` controlling a region with `aria-labelledby`.
- Mobile: details, stack, and links stack vertically.

### 5.4 About and experience (side by side, before Projects)

**Left (cols 1–6): About**

- Heading **About me**. Prose in Literata, Body size.
- Short **margin notes** (Small, Fog) appear inline beneath the relevant paragraph with a 2px Tide Line rule on the left. They carry real asides: current focus, what they are learning, the tools they actually reach for.
- Below the prose, **Tools I reach for**: a compact definition list grouped by area. Each group is one line of comma-separated names in the Text face. No icons, no logos, no skill bars. PHP is not part of the site-wide tools list.
- Under the tools, **GitHub** and **LinkedIn** links appear as plain Text-face links. They reuse the same behavior as the Contact links.
- Education is stated in the About prose.

**Right (cols 8–12): Experience**

- Heading **Experience**. One vertical Tide Line on the left with entries hanging from it.
- Each entry: role and company (Bone, semibold), dates (Fog, tabular numerals), 1–2 sentences on what was built or changed.
- On tablet and mobile this column stacks below About.

### 5.5 Contact (paired)

**Left (cols 1–7):** heading **Say hello**. The email address at Title size in Display is the primary link. Click copies to clipboard and the text swaps to “Copied” in the same position for 1.5s; also a real `mailto:` on middle-click or long press. Hover colors the text Desk Lamp and draws a Desk Lamp underline with a smooth 260ms ease. Type does not widen. Below the email, a Small-size **Phone** line links to `tel:+9779841379888` and displays `+977 9841379888`.

**Right (cols 9–12):** GitHub, LinkedIn, Resume as a stacked list in the Text face, each underlined on hover.

**Footer line:** copyright year at the far right, Small, Fog.

---

## 6. Surfaces, shape, and depth

- **Border radius:** 2px on panels and buttons, 50% on the avatar only. No media frames because there are no project screenshots.
- **Separation:** Tide Line 1px rules and spacing. No drop shadows; depth comes from the `--surface` shift.
- **Texture:** one static grain overlay on `--ground` (SVG noise at 4% opacity). No gradients anywhere.
- **Project previews:** none. Do not add screenshots, fake browser frames, or looping video panels.

---

## 7. Motion principles

1. **No automatic motion.** No load sequence, no scroll-triggered reveals, no scroll-triggered slide-ups. Content is simply there.
2. **No pointer-reactive typography.** The name and display titles stay at their resting settings.
3. **Motion that answers an action is allowed:** row expand/collapse, copy confirmation, link underline, avatar ring change, button color change.
4. Durations 150–320ms for UI. Easing `cubic-bezier(.2,.7,.2,1)`.
5. `prefers-reduced-motion: reduce` makes expand/collapse and transitions instant.
6. Touch devices use the same simple states as desktop. There are no touch-only animations.

---

## 8. Voice for interface copy

- Plain, specific, active. Sentence case.
- Buttons and links say what happens: “View projects”, “Get in touch”, “Download CV”, “Read the case study”, “Copy email”.
- The same action keeps the same name everywhere (“Copy email” then “Copied”).
- The hero description contains no jargon and no technology names.
- Project one-liners state results, not adjectives.
- No filler: no “Welcome to my portfolio”, no “Scroll down”, no “Let's build something amazing.”
- If something is unavailable, say what happened and offer the next step.

---

## 9. Responsive behavior

| Breakpoint | Changes |
|---|---|
| ≥1100px | Full layout: hero two-column, About/Experience side by side, split project panel details |
| 768–1099px | Avatar shrinks to 200px; About and Experience stack; project panel stays split |
| <768px | Single column. Avatar (120px) sits above the name, left-aligned. Status strip stacks. Project rows show title and year, outcome beneath. Panels stack. Contact email may break at `@`. Hero buttons wrap. |

Minimum supported width: 320px. Tap targets ≥ 44px tall.

---

## 10. Accessibility floor

- Visible keyboard focus: 2px Desk Lamp outline, 3px offset, on every interactive element.
- One `h1` (the name on home, the project title on case studies); logical heading order.
- Display text does not animate its axes or change its text content.
- Accordion rows fully keyboard operable.
- Color is never the only state indicator (markers and underlines accompany color).
- Avatar has meaningful alt text.

---

## 11. Performance notes

- Subset variable fonts; preload the Display font stylesheet.
- Avatar uses explicit width/height and is served at 2x its largest size.
- There are no project screenshots or videos to load.
- Target: Lighthouse performance ≥ 95, LCP < 1.5s.

---

## 12. Design review notes

**Changed in v5 and why**

- **Spacing tightened** across global sections, hero, projects, about/experience, contact, and case studies so the page feels fuller and more deliberate.

**Changed in v3 and why**

- **Projects nav link** now goes to `/projects/` so “Projects” always means the full index.
- **About/Experience moved above Projects** so the page introduces the person before the work.
- **Hover effects simplified** to a marker, an underline, and color changes. The pointer-reactive name and project-title width shift are gone.
- **Hero intro** is now a short, plain sentence with no technology names.
- **PHP removed from the site-wide Stack and tools list.** It remains in the Bus Ticket Booking case study because that project actually used it.
- **Project screenshots removed** from accordion panels; panels now use text, stack, and links only.
- **Download CV button added** to the hero next to the other primary actions.

**Still rejected as defaults**

- Near-black background with acid green, hot pink, or candy-orange accents.
- Monospace for small labels and tags (mono is only for real code).
- Numbered section markers.
- Identical rounded project cards with hover lift.
- Staggered fade-up on every section.
- Tech-stack icon grids and skill bars.
- Fake browser/phone frames around project previews.

**Chanel check:** if the page feels crowded in review, remove the grain overlay first, then the margin notes. Do not remove the avatar or the simple, direct states on interactive elements.

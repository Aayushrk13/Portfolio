# Portfolio Site Structure

Stack: **Astro** (static site generator) + plain CSS + small vanilla JS for interactions.
Output: fully static. `design.md` is the source of truth for visual design and behavior.

## Pages

- `/` — Home
  - Compact hero: name, circular avatar, plain short intro, CTAs (`View projects`, `Get in touch`, `Download CV`), status strip with `Flutter, React, TypeScript, Node`
  - About me + Experience side by side; About me includes GitHub and LinkedIn links
  - Projects index: full-width accordion rows, first project open by default, no screenshots
  - Contact: click-to-copy email, phone `+977 9841379888`, and social/resume links
- `/projects/` — Projects index (all projects)
- `/projects/futsal-fc/` — Futsal FC case study + documentation
- `/projects/talkdemy/` — Talkdemy case study + documentation
- `/projects/bus-ticket-booking/` — Bus Ticket Booking case study + documentation

The nav **Projects** link points to `/projects/`. About and Contact remain home-page anchors.

## Deployment

`.github/workflows/deploy.yml` builds the site with `npm ci && npm run build` and publishes `dist/` to GitHub Pages on every push to `main`. `astro.config.mjs` reads `GITHUB_REPOSITORY` so a user site (`aayushrk13.github.io`) uses `/` as its base, while a project repo uses `/<repo-name>`. For a custom domain, add `public/CNAME` and set the `SITE_URL` repository variable.

## Component-based structure

```text
.github/
  workflows/
    deploy.yml        # build and publish dist/ to GitHub Pages
src/
  components/
    layout/
      Header.astro
      Footer.astro
      Nav.astro              # 32px circular avatar + name, Projects/About/Contact
      ThemeGlow.astro        # intentionally empty: no glow in the design
    home/
      Hero.astro             # two-column hero, avatar disc, status strip, Download CV button
      AboutExperience.astro  # paired About / Experience section, placed before Projects
      About.astro
      Experience.astro
      Contact.astro
      FeaturedProjects.astro # Projects section heading + accordion index
      Skills.astro           # intentionally empty: skills are in About tools list
      Education.astro        # intentionally empty: education is in About prose
    projects/
      ProjectCard.astro      # accordion row: title, year, outcome, details, stack, links
      ProjectMeta.astro
      ProjectNav.astro
      Tag.astro
    ui/
      SectionHeading.astro
      Button.astro
      Container.astro
  layouts/
    BaseLayout.astro        # shared shell: head, fonts, global styles, header/footer
    ProjectLayout.astro     # project-doc layout: hero, meta, content slot, prev/next
  pages/
    index.astro
    projects/
      index.astro
      [slug].astro          # generates one page per project from content
  content/
    projects/
      futsal-fc.md
      talkdemy.md
      bus-ticket-booking.md
    config.ts               # schema for title, summary, details, stack, role, period, links, order
  styles/
    global.css              # tokens, reset, typography, layout utilities, grain
    animations.css          # intentionally empty: no scroll-triggered reveals
public/
  .nojekyll            # keeps GitHub Pages from ignoring _astro assets
  Aayush_Rajkarnikar_CV.pdf
  favicon.svg
  images/
    DSC08674.JPG
```

## Project content (Markdown) fields

Each project entry:

- `title`, `summary`, `details`, `stack[]`, `role`, `period`, `order`
- `github` (optional), `live` (optional)
- Body sections: Overview, Key features, Architecture / How it works, Challenges & Learnings, Links. Futsal FC also keeps a “What I did” section; Talkdemy and Bus Ticket Booking do not.

No `cover` field or preview image is used. PHP remains in the Bus Ticket Booking stack because that project used it; it is not part of the site-wide Stack or tools list.

## Design direction

Follows `design.md` v5:

- Harbour Night ground (`#0E1B26`), Slate Water surfaces (`#16293A`), Tide Line rules (`#2A4156`)
- Bone text (`#E8E4DA`), Fog secondary text (`#8FA3B3`), Desk Lamp accent (`#F2B544`) only on interactive states, the availability dot, avatar hover ring, and focus ring
- Anybody variable display face at a fixed setting, Literata text face, JetBrains Mono only for real code
- 12-column grid, 24px gutters, 1200px max width, tighter `clamp(20px, 3vw, 48px)` outer margin and `clamp(40px, 6vw, 72px)` section spacing
- Circular avatar with offset surface disc and thin ring; natural color photo
- Simple hover states only: marker, underline, color/border change. No pointer-reactive type, width shifts, lifts, or scroll reveals
- Full-width project rows with accordion panels, first row open by default, no screenshots, no “Read the code” link
- Futsal FC and Talkdemy are dated 2026
- About me and Experience paired before Projects; Contact split into two columns
- Email hover uses a smooth 260ms eased color/underline transition
- Static grain overlay at 4%; no gradients, glow, shadows, cards, icon grids, or skill bars

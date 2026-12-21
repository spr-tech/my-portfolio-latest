# CLAUDE.md — Muizz Jamiu portfolio

Personal portfolio for Muizz Jamiu, frontend engineer in Lagos. It will be sent to hiring managers
and company founders, so it has to load fast, read clearly and look finished on a phone.

Read this file before making any change. Structure rules come from `docs/frontendStructureGuide.md`
(the frontend structure guide). Where this file and the guide disagree, this file wins, and the
reason is listed under "Departures from the guide".

The approved visual design is in `docs/design/` (see "Design reference" below).

---

## How to work with me

- Build each part yourself and run the checks (`npx tsc --noEmit`, `npm run lint`, `npm run dev`).
  Then stop and summarise what you built and why, so I can review and test before the next part.
- Work one part at a time. Finish a part, then wait for me to ask for the next.
- Each part gets its own branch, created from an up-to-date `main`. When a part is done, stop, tell me
  the branch name and leave it uncommitted for review.
- If I reply "approved", commit with a clear message, merge the branch into `main`, push, then start
  the next part. If I reply with changes instead, make them, then stop again for review.
- Give the full path of every file you mention, e.g. `src/components/ui/button/button.tsx`.
- Spell out every abbreviation the first time, e.g. LCP (Largest Contentful Paint).
- When I explain something back to you, grade it out of 10 and correct me honestly.
- If an idea of mine is flawed, push back and say why. Use everyday comparisons.

---

## Stack

- Next.js with the App Router, TypeScript, strict mode
- Tailwind CSS v4 (configured in `src/app/globals.css`, no `tailwind.config` file)
- `next-themes` for light and dark mode
- Animation is plain CSS (keyframes in `src/app/globals.css`). No animation library; `motion` was
  removed because nothing used it.
- `next/font` for Poppins (and IBM Plex Mono for the terminal), `next/image` for every image
- `clsx` + `tailwind-merge` behind a `cn()` helper

Do not add a library without asking first. This site has no backend, no auth and no data fetching.

---

## Pages

Tabs are separate routes, not client-side tab state, so each one has its own link, title and
preview, and the browser's back button works.

| Route         | File                             | Content                                  |
| ------------- | -------------------------------- | ---------------------------------------- |
| `/`           | `src/app/page.tsx`               | Projects (default tab)                   |
| `/experience` | `src/app/experience/page.tsx`    | Work experience and skills               |
| `/about`      | `src/app/about/page.tsx`         | Short bio                                |

There is no Contact tab: the sidebar already shows email, location, GitHub, LinkedIn and the CV, and
"Get in touch" on About opens an email. See "Later" for the planned contact form.

The sidebar card and the tab bar live in `src/app/layout.tsx` through the app shell, so they stay on
screen while only the tab content changes.

Layout: sidebar card on the left on desktop, sticky (`lg:sticky lg:top-6`) so it stays in view while
the tab content scrolls. On mobile it collapses to a compact card at the top: photo, name, role badge,
theme toggle, then "Show contacts" and "Download CV" side by side. Contacts open in a dropdown on
mobile. The sidebar must never be sticky below the `lg` breakpoint.

Profile photo: a rounded square, not a circle, with no accent ring. 128px with `rounded-2xl` on
desktop, 76px with `rounded-xl` on mobile, `object-top` so the face isn't cropped, quality 90.
Contacts: Email and Location are full rows with uppercase captions; GitHub and LinkedIn are a centred
row of icon links (20px icons, 44px tap targets) underneath. On mobile both sit inside the dropdown.

---

## Project structure

```
src/
├── app/                          # Routing only. Thin files.
│   ├── layout.tsx                # Font, metadata, ThemeProvider, AppShell
│   ├── globals.css               # Tailwind import, theme tokens
│   ├── template.tsx              # Per-tab wrapper for the tab-change fade
│   ├── page.tsx                  # Projects tab
│   ├── experience/page.tsx
│   ├── about/page.tsx
│   ├── icon.png                  # 512px "MJ" icon; apple-icon.png (180px) and favicon.ico too
│   ├── sitemap.ts                # Built from the tab list
│   ├── robots.ts
│   └── not-found.tsx             # 404 inside the normal shell
│
├── assets/
│   └── images/
│       ├── profile/muizz.png     # Imported, so next/image knows its size
│       └── projects/             # fastship.png, flowboard.png, enter.webp, foodbridge.webp, ekowatch.webp
│
├── components/
│   ├── ui/                       # Generic. Knows nothing about projects or jobs.
│   │   ├── button/button.tsx
│   │   ├── badge/badge.tsx
│   │   ├── badge/tagList.tsx     # Wrapping list of outline badges (tech tags)
│   │   ├── card/card.tsx
│   │   ├── typography/text.tsx
│   │   ├── link/externalLink.tsx
│   │   ├── link/cardLink.tsx     # Title link stretched over its card (whole card clickable)
│   │   ├── icons/icons.tsx       # Inline SVG icons from the design, all aria-hidden
│   │   └── themeToggle/themeToggle.tsx
│   │
│   ├── layouts/
│   │   ├── appShell.tsx          # Sidebar + tab bar + content area
│   │   ├── sidebar.tsx
│   │   ├── contactsDisclosure.tsx # Mobile "Show contacts" toggle (client)
│   │   ├── contactList.tsx       # Email and location rows in the sidebar
│   │   ├── socialLinks.tsx       # GitHub and LinkedIn icon row
│   │   ├── pageHeader.tsx        # h1 + intro at the top of every tab
│   │   └── tabNav.tsx            # Active tab via usePathname()
│   │
│   ├── providers/
│   │   └── themeProvider.tsx
│   │
│   └── content/                  # One folder per tab
│       ├── projects/
│       │   ├── projectsContent.tsx
│       │   ├── projectCard.tsx       # Featured card
│       │   ├── teamProjectCard.tsx   # Smaller team card
│       │   └── toolsStrip.tsx        # Marquee of tools
│       ├── experience/
│       │   ├── experienceContent.tsx
│       │   ├── jobCard.tsx           # One role on the work timeline
│       │   ├── educationCard.tsx     # One line in "Education and training"
│       │   └── certificateLink.tsx   # "View certificate", opens in a new tab
│       ├── about/
│       │   ├── aboutContent.tsx
│       │   └── terminalCard.tsx      # Always-dark terminal window
│       └── notFound/notFoundContent.tsx
│
├── data/                         # All site copy, typed
│   ├── profile.ts                # Name, photo, tagline, email, contacts, CV
│   ├── projects.ts               # Projects tab intro, featured and team projects
│   ├── experience.ts             # Experience tab intro, jobs, education
│   ├── skills.ts                 # Skill groups and the tools strip
│   ├── about.ts                  # About tab copy, terminal lines, principles
│   └── notFound.ts               # 404 copy
│
├── models/                       # Types for the data files
│   ├── page.ts                   # PageIntro: title, intro, meta description for every page
│   ├── profile.ts
│   ├── project.ts
│   ├── experience.ts             # Job, SkillGroup, Education
│   ├── about.ts
│   └── notFound.ts
│
└── utilities/
    ├── helpers/cn.ts
    ├── helpers/pageMetadata.ts   # Full metadata set for a page (title, description, OG, X)
    ├── helpers/mailto.ts         # mailto: link with an encoded subject
    ├── helpers/riseDelay.ts      # Inline delays for the staggered entrance
    ├── constants/navigation.ts   # Tab list: label + href
    └── constants/site.ts         # Public site URL for metadata
```

Outside `src/`:

```
public/files/muizz-jamiu-cv.pdf   # Download CV links here
public/og-image.png               # 1200×630 link preview for every page
docs/frontendStructureGuide.md
docs/design/                      # Approved design files, reference only
```

Rules:

- `ui/` never imports from `content/` or `data/`. Pass things in as props.
- Route files only render a content component and export `metadata`.
- Images used on the page are imported from `src/assets/images/` (static imports), never referenced
  by string path, so `next/image` gets width and height at build time. Crop each screenshot to its frame's shape
  (16:10 featured, 16:9 team): a wider image gets stretched to fill the frame's height and looks
  blurry. Screenshots load at quality 90 so their text stays sharp. Images can be PNG or WebP:
  `next/image` converts them to a modern format for the browser automatically.
- Copy lives in `src/data/`, never hard-coded in components. Changing a project description should
  mean editing one data file.
- Server Components by default. `"use client"` only where needed: `themeToggle.tsx`, `tabNav.tsx`,
  `themeProvider.tsx`, `contactsDisclosure.tsx` (mobile contacts toggle) and `toolsStrip.tsx`
  (marquee pause button). Keep client components small and at the leaves.

---

## Naming

From the guide: files camelCase (`projectCard.tsx`), components PascalCase (`ProjectCard`), folders
lowercase, camelCase when multi-word (`themeToggle/`), booleans `is`/`has`/`can`, handlers `handleX` defined and `onX` as props. Exception: Next.js
reserved files (`page.tsx`, `layout.tsx`, `not-found.tsx`) keep their required names.

---

## Design system

### Colour

Dark and light mode, both first-class. Default follows the system setting; the toggle in the sidebar
overrides it. Accent is indigo, used only for the active tab, links, focus rings and small badges.

Never use raw Tailwind colours (`text-gray-500`, `bg-white`) or hex codes in components. Use the role
tokens below.

```css
/* src/app/globals.css */
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --bg: #f7f7f8;
  --surface: #ffffff;
  --surface-raised: #f1f2f4;
  --border: #e4e5e9;
  --text-primary: #15171a;
  --text-body: #33373d;
  --text-secondary: #555b65;
  --text-muted: #6b717a;
  --accent: #5b46f0;
  --accent-text: #4a35e0;
  --accent-subtle: #efedff;
  --accent-foreground: #ffffff;
  --danger: #dc2626;
}

.dark {
  --bg: #121417;
  --surface: #1b1e23;
  --surface-raised: #22262c;
  --border: #2a2e35;
  --text-primary: #e7e9ec;
  --text-body: #c9cdd3;
  --text-secondary: #9aa0a8;
  --text-muted: #858b94;
  --accent: #7c6cff;
  --accent-text: #b3a8ff;
  --accent-subtle: #2a2550;
  --accent-foreground: #0e0b24;
  --danger: #f87171;
}

@theme inline {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-surface-raised: var(--surface-raised);
  --color-border: var(--border);
  --color-text-primary: var(--text-primary);
  --color-text-body: var(--text-body);
  --color-text-secondary: var(--text-secondary);
  --color-text-muted: var(--text-muted);
  --color-accent: var(--accent);
  --color-accent-text: var(--accent-text);
  --color-accent-subtle: var(--accent-subtle);
  --color-accent-foreground: var(--accent-foreground);
  --color-danger: var(--danger);
  --font-sans: var(--font-poppins);
  --font-mono: var(--font-plex-mono);
}
```

Usage: `bg-bg`, `bg-surface`, `border-border`, `text-text-primary`, `text-text-secondary`,
`text-accent-text`, `bg-accent-subtle`.

Use `--text-body` for paragraphs inside cards, `--text-secondary` for supporting copy, and
`--text-muted` only for captions, labels and dates. Text on an `--accent` fill (the Download CV
button) uses `--accent-foreground`. All text tokens pass WCAG AA contrast on their backgrounds; do
not introduce new greys. Never fade
text with `opacity`.

Theme setup notes:

- `ThemeProvider` uses `attribute="class"`, `defaultTheme="system"`, `enableSystem`.
- Add `suppressHydrationWarning` to `<html>` in `layout.tsx`, because next-themes sets the class
  before React hydrates.
- `themeToggle.tsx` must render a placeholder until mounted, or the icon flickers and mismatches.

### Typography

- One font: Poppins via `next/font/google`, weights 400, 500, 600 and 700 only (not a variable
  font, so each weight is a separate file; add none without a reason), exposed as
  `--font-poppins`. The only exception is IBM Plex Mono (400, 500) for the About terminal card,
  loaded with `preload: false` since only one tab uses it.
- Headings use 600 or 700. The name in the sidebar is 700.
- Hierarchy comes from size and weight only. Use the `Text` component so sizes stay consistent.
- Scale: 32/24/18 for headings, 16 body, 14 small, 12 captions. Line height 1.6 for body.
- Sentence case for headings, tabs and buttons. No all-caps section titles.

### Spacing and shape

- Spacing on the Tailwind 4px scale. Sections separated by generous space (`gap-12` or more).
- Card radius `rounded-xl`, controls `rounded-lg`. Borders 1px `border-border`.
- No gradients, glows or heavy shadows. A card is separated by surface colour and border, not shadow.
- Text content max width about 680px for readability.

### Animation

A little motion, never decorative noise. Every animation must have a reason.

| Where              | What                                                         | Duration          |
| ------------------ | ------------------------------------------------------------ | ----------------- |
| Page load          | First load only, staggered ~110ms apart: sidebar and tab bar fade in and rise 14px; the heading and cards slide up 14px without fading (see rules) | ~600ms each |
| Profile photo      | Pops in from 90% scale (rounded square, no ring)             | ~600ms            |
| Tab bar            | Floating pill; the active tab gets an `--accent-subtle` background that fades in | ~200ms |
| Tab content        | Fades and rises 8px on every tab change (not on first load)  | ~200ms            |
| Cards              | On hover: lift 4px, border turns `--accent`, screenshot zooms to 104% | ~250ms   |
| Links with arrows  | Arrow nudges up-right 2px on hover                           | ~200ms            |
| Buttons            | Lift 1px and brighten on hover, scale to 97% when pressed    | ~150ms            |
| Theme switch       | Colours transition, no flash                                 | ~200ms            |
| Mobile contacts    | Dropdown fades in and slides down 8px, chevron rotates 180°  | ~350ms            |
| Page background    | Static dot grid with a soft accent glow at the top (not animated) | —            |
| Sidebar tagline    | "I build interfaces that are fast / accessible / reliable": the last word slides up to the next | 7.5s loop |
| Status pill        | "Open to frontend roles" with a green dot that pings outward | 2s loop           |
| Tools strip        | Projects tab: tool names scroll sideways in a marquee, pauses on hover; a pause button (`aria-pressed`) stops it for keyboard and touch | 40s loop |
| About terminal     | Lines type out one by one, then a blinking cursor            | ~5s, cursor loops |

Rules:

- Ease-out curves only (`cubic-bezier(.2,.7,.2,1)` for entrances). No bounce, no spring overshoot.
- Entrance animations must not hold a final `transform` (use `animation-fill-mode: backwards`), or
  they block the hover lift on cards.
- Loops are allowed only for the four listed above (tagline, status pill, tools strip, terminal
  cursor). No other looping animation. Every loop stops under `prefers-reduced-motion`.
- The rotating tagline word is `aria-hidden`; screen readers get the full sentence from visually
  hidden text instead. The marquee's duplicated copy is also `aria-hidden`.
- Respect `prefers-reduced-motion`: every animation is behind `motion-safe:` or a
  `prefers-reduced-motion: no-preference` media query. With reduced motion, things appear instantly.
- All animation is CSS (keyframes in `src/app/globals.css`); no animation JavaScript ships. Ask
  before adding an animation library.
- Page content never starts at opacity 0 on first load. Chrome doesn't count an element as painted
  while it's invisible, so fading content in delayed LCP (Largest Contentful Paint) by about 0.7s
  on every page in Lighthouse. Content uses `rise-on-load` (slide only); only the sidebar and tab
  bar, which are never the LCP element, use `rise-fade-on-load`.
- How first load and tab changes differ: elements with `rise-on-load` or `rise-fade-on-load` run
  the staggered entrance; `src/app/template.tsx` wraps each tab in `page-enter`. The tab bar sets
  `<html data-navigated>` on the first tab change, which turns the entrance off and `page-enter`
  on. Next keeps visited tabs mounted but hidden (`cacheComponents` uses `<Activity>`), and a
  hidden-then-shown element restarts its CSS animation, so revisited tabs fade in too.
- Stagger delays are inline (`riseDelay()` / `staggerDelay()` in `src/utilities/helpers/`), so they
  always beat the `animation` shorthand.
- Animate only `transform` and `opacity` (plus colour for hover and theme). Never animate width,
  height via layout thrash, or anything that causes layout shift.
- No scroll-triggered animation on text. Content must be readable immediately.

---

## Design reference

`docs/design/` holds the approved screens as `.dc.html` files exported from the design canvas:

| File                          | Screen                    |
| ----------------------------- | ------------------------- |
| `Main.dc.html`                | Desktop, Projects, dark   |
| `DesktopLight.dc.html`        | Desktop, Projects, light  |
| `DesktopExperience.dc.html`   | Desktop, Experience, dark |
| `DesktopAbout.dc.html`        | Desktop, About, dark      |
| `MobileDark.dc.html`          | Mobile, Projects, dark    |
| `MobileLight.dc.html`         | Mobile, Projects, light   |
| `MobileExperience.dc.html`    | Mobile, Experience, dark  |
| `MobileAbout.dc.html`         | Mobile, About, dark       |

Use them for layout, spacing, sizes, copy and animation behaviour. Do not copy their markup: they
use inline styles and hex values, and a design-tool template syntax (`{{ }}`, `<sc-for>`, `<sc-if>`,
`class Component extends DCLogic`). In the real code, every colour becomes a token from this file,
every repeated block becomes a component, and every piece of copy moves to `src/data/`.
Light versions of Experience and About follow the same layout with the light tokens.

---

## Content rules

These apply to every piece of copy in `src/data/`.

- Featured projects, in this order: Flowboard (first), Enter, then the Fastship.Africa redesign
  concept (last, badge "Concept", since it showcases another company's product). With an odd number of featured cards, the first spans the full row (screenshot beside the
  text) once the grid has two columns, so no card sits alone with a gap beside it. Team projects (smaller cards):
  FoodBridge and EkoWatch, with the badge "Capstone project" (never "In progress", which reads as
  unfinished).
- Experience and About copy comes from the CV and the design files in `docs/design/`. Three roles:
  TeSA Africa (Software Engineering Fellow), RWA Inc and STX Technology (Frontend Developer Intern).
- Don't narrow the role to one industry anywhere on the site.
- Each project card: screenshot, title, two short lines (the problem and what was built), tech
  used, GitHub link where public. The whole card opens the live site in a new tab
  (`cardLink.tsx` on the title, stretched over the card); there is no separate "Live site" link.
- FoodBridge and EkoWatch are team projects. Say so, and state my role: interface engineer working
  with backend engineers.
- Enter appears once only, not in both projects and experience.
- Never expose employer internals: no internal route names, architecture, tooling, weaknesses or
  incidents. Describe the contribution at a product level.
- Do not state years of experience anywhere.
- Do not list Python.
- RWA Inc internship has ended. Show the end date, not "Present".
- No soft-skill tags ("Growth Mindset", "Flexibility"). Show qualities through project write-ups.
- Write plainly. No "leverage", "seamless", "passionate", "cutting-edge". Short sentences.

---

## Metadata and sharing

The old site's link preview was blank; this one has a designed preview image on every page.

- Root `metadata` in `src/app/layout.tsx`: title template `%s · Muizz Jamiu`, default title
  "Muizz Jamiu · Frontend Engineer", description, `openGraph`, `twitter` and `metadataBase` (from
  `src/utilities/constants/site.ts`).
- Every page builds its metadata with `pageMetadata()` from `src/utilities/helpers/pageMetadata.ts`.
  Next merges page metadata shallowly, so a page's `openGraph` replaces the layout's whole object;
  the helper always returns the full set (title, description, canonical, Open Graph, X card).
- The home page sets no title, so it shows the full default title. Other tabs show "Experience ·
  Muizz Jamiu". Meta descriptions live in each data file as `metaDescription`.
- The preview image is `public/og-image.png`, 1200×630, described by `profile.previewImage` (path,
  size, alt text) in `src/data/profile.ts`, and added to every page by `pageMetadata()`. Not the
  `opengraph-image` file convention: that attaches the image to the root segment's `openGraph`,
  which each page's own `openGraph` then replaces, so only the home page kept it. It was rendered
  from HTML with the site's colours and Poppins; regenerate it if the name, role or tagline changes.
- Icons: `src/app/icon.png`, `apple-icon.png` and `favicon.ico` (32 and 48px), all "MJ" on indigo.
- `src/app/sitemap.ts` (built from the tab list) and `src/app/robots.ts`.
- Test the preview by pasting the link into WhatsApp and LinkedIn before calling it done. This needs
  the deployed site, since those apps can't reach localhost.

---

## Performance and accessibility

Target: Lighthouse 95+ on mobile for Performance, Accessibility, Best Practices and SEO (Search
Engine Optimisation). This site is evidence that I care about performance, so it has to score well.

- Every image through `next/image` with correct `sizes`. Source images in PNG or WebP;
  `next/image` serves an optimised format.
- The LCP (Largest Contentful Paint) element, measured with mobile Lighthouse: the first featured
  screenshot (Flowboard) on Projects, the first job card on Experience, the first bio paragraph on
  About. The first featured screenshot loads with `loading="eager"` and `fetchPriority="high"`;
  every other screenshot stays lazy.
- The sidebar photo is never the LCP element, so it uses `loading="eager"` (it's above the fold)
  rather than `preload`. React 19 still adds a preload hint for every non-lazy image during server
  rendering, so the photo is fetched early either way; the difference is that it no longer asks for
  high priority, leaving that to the real LCP image. Next 16 deprecated `priority`; use `preload`
  only for an image that is the LCP element on every screen.
- No layout shift: fixed image dimensions, fonts through `next/font`.
- Keep client JavaScript small. Do not make a whole page a client component for one interactive bit.
- Tabs: `aria-current="page"` on the active link. Visible focus ring using `--accent`.
- Colour contrast meets WCAG (Web Content Accessibility Guidelines) AA in both themes.
- Every image has meaningful `alt` text. Decorative icons get `aria-hidden`.
- Whole site usable with keyboard only.

---

## Departures from the guide

The guide is written for a data-heavy app. This site has no backend, so:

- **No `services/`, `configs/` or API client.** There is nothing to fetch.
- **No `models/requests`, `models/responses` or `models/validations`.** Types for the data files live
  directly in `src/models/`.
- **Added `src/data/`.** Site copy needs one obvious home, and the guide has no folder for static content.
- **Added `src/assets/images/`.** Static image imports give `next/image` real dimensions, which
  prevents layout shift.
- **Added `src/components/providers/`.** The theme provider is neither a generic UI component nor a
  page shell.
- **No table, modal or toast components** until a screen actually needs one. Third use, then extract.
- If a contact form is added later, follow the guide's form rules (section 7): schema in its own
  file, field components bound to the form object, messages that name the field and the fix.

---

## Later

- **Contact tab removed for now.** A contact form (Resend + Server Action + Zod, no file upload or
  reCAPTCHA) may be added later. The removed tab, its data and its type can be restored from git
  history (branch `chore/remove-contact-tab`).

---

## Smells to grep for

| Search for                         | Why it is wrong                                         |
| ---------------------------------- | ------------------------------------------------------- |
| `text-gray-`, `bg-white`, `#` hex  | Breaks dark mode. Use role tokens.                      |
| `<img`                             | Skips image optimisation. Use `next/image`.             |
| `"use client"` at the top of a page | Ships the whole page as JavaScript.                    |
| Project or job text inside a component | Copy belongs in `src/data/`.                        |
| `ui/` importing from `content/` or `data/` | Breaks the one-way dependency rule.            |
| `: any`                            | A type nobody finished.                                 |
| `opacity-` on text                 | Use `text-text-secondary` or `text-text-muted`.         |
| Animation without reduced-motion handling | Ignores users who turned motion off.             |
| `useEffect` with no dependency array | Runs every render.                                    |

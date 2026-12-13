# KTP Miami — redesign notes & maintainer guide

First iteration of the 2026 redesign, on the `redesign` branch.
Creative direction: *modern technology meets digital nostalgia*. The layouts are editorial, with oversized
Lato type, scroll-driven motion and real chapter photography. Small Y2K and pixel-art accents add personality.

## Where things live

| What | File |
| --- | --- |
| Brand colors, spacing, focus states (design tokens) | `src/app/globals.css` (`:root`) → mapped in `tailwind.config.ts` as `ktp-*` |
| Members (actives, alumni, headshots, links) | `src/data/members.ts` |
| Executive board & director titles | `src/data/leadership.ts` |
| Rush semester, events, application link, FAQ | `src/data/rush.ts` |
| About copy, DEI, pillars, socials, photos | `src/data/site.ts` |
| "Why we love KTP" members, responses, sprites | `src/data/whyWeLoveKtp.ts` (sprites in `public/images/sprites/testimonials/`) |
| "KTP in numbers" | `src/data/stats.ts` (mostly auto-calculated) |
| "Where we work" companies | `src/data/companies.ts` |
| Motion helpers (Reveal, SplitText, CountUp, Parallax, MaskReveal) | `src/components/motion/` |
| Pixel accents (PixelIcon, PixelNumber, PixelBubble, PixelDissolve) | `src/components/pixel/` |

### Every-semester checklist
1. **New class:** add the class to `PLEDGE_CLASSES`, put headshots in `public/images/headshots/<class>/` and add entries to `members.ts`.
2. **Graduates:** change their `status` to `"alumni"`.
3. **New board:** rewrite the two lists in `leadership.ts`. A misspelled name stops the build with a clear error.
4. **Rush:** when the next cycle is announced, fill in `upcoming` in `rush.ts` (semester, events with `YYYY-MM-DD` dates, application link). While it's `null`, the Rush page explains the process with no dates. Past events are labeled automatically.
5. **Hero photo:** the homepage hero uses the newest class photo. Change the `main` line at the top of `src/components/home/Hero.tsx`.
6. Run `npm run build` before you push (stop `npm run dev` first; both write to `.next`).

> Image paths are **case-sensitive** on the live server: `Photo.JPG` and `Photo.jpg` are different files. Copy each filename exactly.

### Assets
Photos are organized by type in `public/images/` (`GroupShots`, `ProfessionalPics`, `Brotherhood`, `JerPics`, `Icons_and_Logos`, `headshots/<class>`). See `public/images/README.md`.
Pages only use photos listed in `communityPhotos` in `src/data/site.ts`. `JerPics/` holds older photos that are intentionally not used on the site.

## Motion & accessibility
- All motion uses **framer-motion**, which was already installed. No new dependencies were added.
- `prefers-reduced-motion` is respected everywhere: framer's `MotionConfig reducedMotion="user"`, explicit `useReducedMotion` checks on scroll-linked effects, and a global CSS override.
- No scroll hijacking and no loading screen. The pinned pillars section uses native scroll with `position: sticky`. On mobile and with reduced motion it becomes a plain vertical stack.
- Skip link, keyboard-operable mobile menu (Escape closes it), visible focus rings, `aria-current` on nav links, and alt text on every photo.

## Skiper UI (`skiper31`) — licensing
The "Where we work" interaction (letters and logos converge as you scroll) is adapted from Skiper UI's
`skiper31`. It was **rewritten** rather than copied: the original depends on `lenis` for smooth scrolling, and we left that out on purpose.
**Before launch:** check Skiper UI's license terms (https://skiper-ui.com) and add any attribution they require.

## Content that needs review
- **Contact email:** `ktp@miami.edu` comes from the Fall 2026 Open House slides and now shows in the footer and on the Rush page. Confirm it should be public.
- **Pillars:** descriptions and examples come from the Open House presentation. Service and inclusion activities sit under Social Growth, and networking/mentorship under Alumni Connection, because neither has its own pillar. Move them if the chapter prefers.
- **Where we work:** shows 46 company logos (PNC was dropped to make the 7/6 rows even; its file is still in `companies/`) under the label "The KTP national network". Confirm whether this list is KTP-wide or Sigma-specific; if Sigma, move it to `sigmaCompanies` in `companies.ts` and the section shows it under "Sigma members and alumni" instead.
- **Why we love KTP:** all seven responses are approved by the members. "Billy" is matched to Isabella Song (VP of Finance, Civil Engineering); confirm the match and the display name.
- **KTP in numbers:** "21+ academic disciplines" is from the Open House slide. The alumni count is only as complete as the alumni list in `members.ts`.
- **Rush, for the next cycle:** confirm the eligibility rules, the 8 process steps and the dress codes. The Meet & Greet slide says both "Business Casual" and "Casual". Fall 2026 dates are kept in `rush.lastCycle` but not shown. The old site data differs from the slides on the mixer location (Room 395A vs. Lakeview Terrace) and the application deadline (11:59 PM vs. 10:00 PM). No application link or FAQ yet.
- **About:** the old paragraph's last sentences describe recruiting the *first* class. They're kept in `site.ts → about.outdated` but not displayed.
- **Members:**
  - Ella Hartsell's website differs between the old member list (`ellahartsell.com`) and the old director list (`ellahartsell.lovable.app`).
  - Rick Howell, Andaiye Gibson and Alvin Lam had the chapter's LinkedIn as a stand-in. Those links were removed; add personal profiles if they exist.
  - Kavya Jain (Founding) and John L'Amoreaux (Alpha) are in the data but not displayed anywhere (they never had cards, and the class roster was removed).
  - Old roster spellings "Chris Eager" and "Kali Rhyder" were replaced with "Eagar" and "Ryder", from the directory data.
- **Future idea:** member projects from the Open House (the Rush App, UM Athletics in VR) could become a project showcase later.
- **Blog (`/blog`):** not in the navigation. The second post looks like a personal research write-up under a "Hackathon Win" title.

## Fixed during the redesign
- 10 broken headshot paths (case and extension mismatches: every Eta image, plus 4 Epsilon and 1 Zeta) now match the files on disk.
- 2 LinkedIn URLs that were missing `https://`.
- The two conflicting Tailwind configs were merged into `tailwind.config.ts`.

## Security & dependencies
- Removed unused packages: `@mui/material`, `@mui/icons-material`, `@emotion/react`, `@emotion/styled`,
  `animate.css`, `react-card-image-gallery`, `react-grid-gallery`, `react-vertical-timeline-component`.
- Next.js updated to 14.2.35 (latest 14.x); PostCSS to 8.5.
- Security headers are set in `next.config.js` (HSTS, no framing, nosniff, referrer and permissions policies).
- Remaining `npm audit` items: Next.js advisories fixed only in Next 15/16 (a major upgrade; they mainly
  affect image-optimizer remote patterns, rewrites and self-hosting, none of which this site uses), and
  lint-tooling packages that never ship to visitors. Plan a Next 15 upgrade separately.

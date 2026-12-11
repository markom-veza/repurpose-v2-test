# Brand Analysis: rePurpose Global (repurpose.global)

> Analysis created 2026-12-11 for the homepage refresh project.

## Source
- **URL:** https://repurpose.global/ (Webflow site, last published 7 Dec 2026)
- **Screenshot:** `public/references/original-repurpose-2026-12-11.png` (1440px desktop, full page)
- **Rebuild:** `/original` (`src/pages/original.astro`)

## Remake Approach
- **Selected:** Exact remake. This is a client project: brand guidelines and visual identity must not change.
- **Font handling:** Match exactly (the site's own BDO Grotesk files, self-hosted in `public/original/fonts/`)
- **Color handling:** Match exactly (tokens below come straight from the site's CSS variables)
- **Layout handling:** Replicate faithfully (original markup, original Webflow CSS)

## Brand Overview
- **Business:** B2B SaaS plus expert service for packaging EPR (Extended Producer Responsibility) compliance across the US and Canada, plus verified plastic-recovery claims.
- **Audience:** Consumer packaged goods brands (beauty, food & beverage, household). Roles: operations/compliance, brand leaders, sustainability teams.
- **Tone:** Confident, plain-spoken, outcome-led ("AI speed. Expert judgment. EPR done.")
- **Energy / feel:** Calm, credible, premium-accessible. Modern and minimal, with warm orange accents.

## Color Palette (from the site's CSS variables)

| Role | Hex | Variable | Usage |
|------|-----|----------|-------|
| Primary accent | `#f9680a` | `--_color---primary--orange` | Banner, primary buttons, card accent bars, active nav, hero pattern |
| Secondary | `#045255` | `--_color---secondary--turquoise` | Dashboard panels, testimonial quote band, impact cards |
| Soft orange | `#fbe6d8` | `--_color---primary--soft-orange` | Section backgrounds ("Why leading brands…", testimonials), team cards |
| Soft turquoise | `#d0e6e8` | `--_color---secondary--soft-turquoise` | Hero word highlight, solution cards, testimonial cards |
| Off-white | `#f7f3f1` | `--_color---primary--soft-orange-v4` | Alternate light surface |
| Background | `#ffffff` | `--colors--background` | Page background |
| Text | `#000000` | `--colors--text` | Headings and body |
| Text, muted | `#0009` / `#0006` | `--_color---neutral--dark-gray` / `mid-gray` | Secondary copy, captions |
| Borders | `#0000001a` / `#0003` | `lighter-gray` / `light-gray` | Dividers, outlines |

## Typography
- **Family:** BDO Grotesk (headings and body), weights 300 / 400 / 500 / 600 / 700 / 900. Fallback `Arial, sans-serif`.
- **Headings:** weight 400, tight tracking `-0.03em`, line-height 1.1 (H1–H3) / 1.2 (H4–H6)
- **Scale (desktop):** H1 4rem · H2 3rem · H3 2.5rem · H4 2rem · H5 1.5rem · H6 1.125rem · body 1rem (line-height 1.5)
- **Fluid sizing:** root font-size is `1.111vw` between 992px and 1440px (16px at 1440px and above, and 16px at 991px and below). Everything is in rem, so the whole layout scales with the viewport.
- **Buttons:** pill shape (`border-radius: 100rem`), 1rem line-height. Filled orange (primary) or black outline (secondary).

## Section-by-Section Breakdown
1. **Announcement banner:** orange strip promoting the "EPR Snapshot".
2. **Nav:** logo; click-to-open dropdowns (Solutions mega-menu with screenshots; Resources; Industries with icons; Our Impact; About Us with icons); "Get Started" (orange) and "Login ↗" (outline).
3. **Hero (`header.intro`):** centred "Packaging [sustainability / claims / compliance] made simple" with a rotating word on a soft-turquoise highlight; three-line subhead; CTA; product dashboard composite over an orange wireframe-sphere graphic.
4. **Logo marquee:** "Trusted by 500+ Consumer Companies", 25 infinitely scrolling logos on a turquoise band.
5. **Why leading brands choose rePurpose:** 3 feature cards on soft orange (automation, EPR experts, credible claims).
6. **Discover our Solutions:** 3 large split cards (Packaging Compliance, Packaging Simulator, Plastic Recovery Claims), each with checklist and "Learn More".
7. **Built for your entire team:** 3 persona cards with an orange left bar and "See Case Study".
8. **Trusted to deliver credible impact:** testimonial slider (5 quotes) plus case-study slider (Tillamook, MegaFood, Adams Group, SmartSweets).
9. **Impact stories:** slider of 5 plastic-recovery projects with stats, plus "See Our Impact Standards".
10. **Final CTA:** "Ready to transform your packaging strategy?" with "Book a Demo".
11. **Footer:** logo, blurb, Solutions / Resources / Company columns, social links.

(A "numbers" section, "95% of consumers…", exists in the Webflow markup but is hidden on the live site, so it isn't rebuilt.)

## Visual Elements
- **Images:** product UI screenshots composed with packaging photography; on-site project photography for impact stories.
- **Icons:** Phosphor (regular) and thin-line custom SVGs.
- **Decoration:** orange/peach wireframe globe and grid patterns, very subtle diagonal line textures.
- **Motion:** rotating hero word (every 3s), logo marquee, cards fading up on scroll, sliders with arrows and dots.

## Messaging
- **Hero:** "Packaging compliance made simple" / "AI speed. Expert judgment. EPR done."
- **Value props:** 1) software automates messy packaging data → report-ready; 2) human EPR experts make the judgment calls and optimise fees; 3) verified plastic-recovery claims without greenwashing risk.
- **CTAs:** "Get Started" (primary), "Book a Demo" (final), "Learn More" / "Read case study" (secondary outline).

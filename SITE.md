# SITE.md: rePurpose Global homepage refresh

## Project
- **Client:** rePurpose Global (repurpose.global)
- **Goal:** Produce an updated homepage based on the client's feedback, reviewed side by side with the current one.
- **Hard rule:** Do not change the brand guidelines or visual identity. Same fonts, colours, button styles, spacing system and imagery style. See `BRAND-ANALYSIS.md`.

## Pages
| Route | What it is | Source |
|-------|------------|--------|
| `/` | Internal hub that links both versions | `src/pages/index.astro` (Tailwind, `Layout.astro`) |
| `/original` | 1:1 rebuild of the current live homepage, including all nav dropdowns | `src/pages/original.astro` |
| `/updated` | The new homepage: the client's Webflow staging page (repurpose-staging.webflow.io, published 10 Dec 2026) plus brief changes C1–C6. Components in `src/components/updated/`, staging CSS in `public/updated/css/`, styles for the new elements in `public/updated/css/updated.css`. `?highlight=demo` previews the optional case-study highlight (C6) | `src/pages/updated.astro` |
| `/v2` | Homepage V2 ("V2 homepage" brief, 11 Dec 2026): `/updated` + the new site-wide header (Part A, `src/components/v2/Nav.astro`, script `src/scripts/nav-v2.ts`) + V2 tweaks to C3/C5. Styles in `public/v2/css/v2.css` (layout prop `v2`). `?dropdown=1..6`, `?menu=open`, `?tbc=show` | `src/pages/v2.astro` |
| `/platform` | New Platform overview page (V2 brief Part C, P1–P11), V2 header. Visuals are labelled `.pf-ph` placeholders until images arrive (PQ2) | `src/pages/platform.astro` |
| `/compare` | Side by side with synced scrolling. Each pane renders at 1440px (or 375px in the mobile view) and is scaled to fit. Params: `?pages=/original,/updated,/v2` (2–3 panes), `&view=desktop\|mobile&mode=proportional\|pixel&sync=on\|off&at=0..1`. The toolbar switches between Current + Updated, Updated + V2, and All three | `src/pages/compare.astro` |

## How `/original` is built
- **Markup:** the live Webflow markup, split into one component per section in `src/components/original/` (Banner, Nav, Hero, LogoMarquee, WhyChoose, Solutions, Teams, Testimonials, ImpactStories, CTA, Footer). Class names are unchanged, so the original CSS applies directly.
- **Styles:** the site's own CSS, served as-is from `public/original/css/` (`webflow-shared.css`, `webflow-page.css`, `webflow-embeds.css`, `rebuild.css`, `swiper-bundle.min.css`). It is deliberately linked from `OriginalLayout.astro`, not imported, so Vite/Tailwind never rewrites it.
- **Assets:** images, fonts (BDO Grotesk) and favicons are self-hosted in `public/original/`.
- **Behaviour:** `src/scripts/original-site.ts` replaces webflow.js, jQuery and GSAP for what the homepage uses: click dropdowns, mobile menu, skip link, rotating hero word (Swiper), testimonial / case-study / impact sliders (Swiper, same config as the live site) and the scroll-in card animation.
- **Review helpers:** `?dropdown=1`…`5` opens a nav menu on load; `?menu=open` opens the mobile menu.

## Brand tokens (summary)
- Font: **BDO Grotesk** (300–900); headings weight 400, tracking -0.03em
- Orange `#f9680a` · Turquoise `#045255` · Soft orange `#fbe6d8` · Soft turquoise `#d0e6e8` · Black text on white
- Pill buttons (filled orange or black outline); fluid rem scale (root font-size 1.111vw between 992px and 1440px)

## Guidance for `/updated`
- Reuse the same Webflow CSS and class system (or the brand tokens above) so the identity is identical; only structure, content and section order should change, as the client requested.
- Keep the shared Banner / Nav / Footer components unless the feedback says otherwise.
- Images shared with `/original` are referenced from `/original/img/`; only images new on staging live in `public/updated/img/`.
- Links whose URL is still TBC with the client use `href="#"` plus a `data-tbc="…"` note. `grep -r data-tbc src/` lists them.
- The case-study highlight text (C6) lives in the `highlights` map at the top of `src/components/updated/CaseStudies.astro`. An empty string renders nothing.
- In V2 every link still waiting on the client uses `href="#"` + `data-tbc="<question id>: …"`. Clicks on them are ignored, they stay keyboard-focusable, and `?tbc=show` outlines them.

## Client preview (Cloudflare Pages)
- Live at the project `preview-97eca5e0` (generic random name on purpose: no client name in the URL). Not indexed: `noindex` meta in both layouts, `X-Robots-Tag` in `public/_headers`, and `public/robots.txt`.
- Redeploy after changes: `npm run build && wrangler pages deploy dist --project-name preview-97eca5e0 --branch main`

## V2 — SEO + CRO round (11 Dec 2026)
- Hero rebuilt from the CRO before/after (src/components/v2/Hero.astro): eyebrow, 3 bullets, "Talk to a Compliance Specialist", plastic recovery text link (URL TBC), product image beside the copy.
- Section order per SEO: hero, logos, value props, compliance card + plastic band, journey, team, case studies, FAQ, CTA.
- Value props card 2 names + links CA/OR/CO/WA (OR/CO/WA URLs TBC). Tillamook $100,000 quote as text in the case-study card. Case-study links name the brand.
- FAQ (src/components/v2/Faq.astro): 8 SEO questions, DRAFT answers for client review, FAQPage JSON-LD, answers in the HTML. `/v2#faq`.

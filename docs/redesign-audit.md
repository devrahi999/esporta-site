# Esporta website redesign audit

## Architecture and routes

- Next.js 16.3.5 App Router, React 19, TypeScript, Tailwind CSS 4.
- Shared shell: `app/layout.tsx`, `Navbar`, `Footer`; content in `content/`.
- Public routes: `/`, `/features`, `/about`, `/download`, `/contact`,
  `/privacy`, `/terms`, `/account-deletion`, `/safety-standards`.
- SEO endpoints: `/robots.txt`, `/sitemap.xml`, `/opengraph-image`.
- `/account-delete` is not an existing route. The account-deletion policy links
  to the real external flow at `https://app.esporta.site/delete-account`.
- The uncommitted child-safety work from the preceding task is part of the
  baseline and must be preserved.

## Functionality and content sources

- `content/site.ts` owns the production domain, `info@esporta.site`, and the
  official Android listing (`com.esporta.esporta`). iOS remains coming soon.
- `/contact` provides direct email-based support through `info@esporta.site`.
  The former form was removed; there is no website submission API or data storage.
- No social-network profiles are configured. Do not invent social links.
- Profiles, feed, teams, discovery, and recruitment are described in existing
  website content. Communities are described in the supplied product context
  and existing policies. Avoid adding technical or operational claims.
- The app/backend are unavailable; website copy is not independent verification
  of application functionality.

## Existing assets

- Official wordmark: `public/esporta_text_logo.png` (used by `Logo`).
- Brand marks: `esporta_color`, `esporta_black`, `esporta_white` SVG/PNG assets.
- Favicons: `app/favicon.ico`, `public/favicon.ico`; both use valid ICO encoding
  derived from the official colour mark.
- Official store badges: `public/store/`.
- Ten legacy images in `public/screenshots/`, registered in
  `content/screenshots.ts`. Preserve the files, but do not treat them as approved
  current screenshots: the user will supply actual application screenshots later.
- Existing font: Noto Sans through `next/font`. The new foundation uses Sora for
  display type and Inter for body copy, loaded through the same Next.js system.

## Design findings and current direction

- Current homepage repeats full phones, rounded cards, green checks, glow,
  uppercase headlines, and similar alternating blocks.
- Scroll-driven product screens add length and JavaScript without a clear story.
- The user superseded the initial editorial-photography direction with a premium
  dark product UI specification. The final implementation follows that updated
  specification: centered hero, restrained green gradients, rounded feature
  cards, interactive role nodes, CSS/SVG rings, paths, and conceptual bars.
- Existing shared navigation, footer, buttons, headings, homepage sections, and
  feature-page components are reused and improved. Obsolete phone/photography
  components and the unused Motion dependency are removed.
- Four approved screenshots (`profile.png`, `feed.png`, `communities.png`, and
  `post.png`) render in the selectable three-device stage with an accessible
  enlarged preview. Legacy screenshots remain unused.
- The FAQ answers only from established website/product content. Testimonial
  infrastructure remains unpublished because no authentic feedback was found.
- Policy source files and the real external account-management destination are
  preserved. The shared shell carries the new visual system through all routes.
- Motion is finite and triggered on first view. There are no looping backgrounds,
  JavaScript animation loops, chart libraries, or measured activity claims.

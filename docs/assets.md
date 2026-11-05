# Esporta asset inventory

## Official assets

- `public/esporta_text_logo.png`: original white wordmark, used in navigation,
  footer, and reserved screenshot frames.
- `public/esporta_color.png`: original brand mark, used in the ecosystem diagram.
- Existing black/white/colour SVG and PNG marks are retained unchanged.
- `app/favicon.ico` and `public/favicon.ico`: valid ICO files regenerated from
  the official colour mark after the previous `.ico` files were found to contain
  JPEG data under the wrong extension.
- `public/store/`: original official store badges, used on `/download`.
- Sora and Inter: self-hosted by `next/font`; no browser requests to Google Fonts.

## Original illustrations

`components/visuals/` contains original CSS/SVG illustrations created for this
website: segmented rings, connected nodes, bars, paths, content stacks, and the
interactive ecosystem diagram. They are conceptual, explicitly captioned, and
contain no measured platform statistics or claims to show actual app screens.

No stock photography or external illustration assets are shipped. Photography
downloaded during the superseded design direction was removed.

## Four approved product screenshots

`content/product-visuals.ts` is the single source of truth. The four slots are:

1. `profiles` — Player Profile — `public/profile.png`
2. `feed` — Home Feed — `public/feed.png`
3. `communities` — Communities — `public/communities.png`
4. `post` — Create & Share — `public/post.png`

All four user-supplied, approved screenshots render in the interactive
three-device `AppShowcase`; the fourth remains available through its selector.
The active screen can be enlarged in an accessible preview dialog. Images use
their intrinsic dimensions and `object-fit: contain` so the full UI remains
visible. Legacy files in `public/screenshots/` remain unused.

Screenshot metadata remains centralized in `content/product-visuals.ts`.
No social-profile URLs are configured, so no speculative links appear.

## Community feedback

`content/testimonials.ts` is intentionally empty because no authentic, approved
feedback exists in the repository. `CommunityFeedback` is ready for approved
quotes, attribution, reduced-motion behavior, pausing, and touch scrolling, but
returns no public section until real content is supplied.

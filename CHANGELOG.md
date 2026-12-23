# Changelog

## v2.1 – Character artwork – Dec 23, 2026
- **Artwork for all 54 fighters**: every character card (overview), every character detail page (large hero art) and every Meta Team card now shows the fighter's official Dragon Ball artwork. 34 images come from the Dragon Ball API (dragonball-api.com), 20 from the Dragon Ball Wiki (Fandom) – every URL was verified live (HTTP 200, image) before publishing.
- Form-accurate picks where the sources offer them (e.g. Golden Frieza uses the golden form, Super Saiyan Blue Goku/Vegeta/Vegito use the Blue forms, Super Saiyan 4 Vegeta uses the SSJ4 artwork).
- Graceful fallback: if an image ever fails to load, the card keeps a designed surface (gradient in the fighter's element colour + tier letter) instead of a broken-image icon.
- Sources are kept as data (`image` field per fighter, `SOURCE_IMAGES` constant in src/data/game.ts); About page gains an artwork credit (© Toei Animation / Bird Studio, fan site, not affiliated).

## v2 – Dec 23, 2026
- New **Meta Team** page (/meta-team): the editor's known 9-fighter roster ranked by long-term meta value (roles & synergies over momentary power), grouped into Core / Strong / Bench with a reason per fighter, a team-building-logic section (Rage battery, buffs, main DPS, sub-DPS, sustain, flex control) and the honest roster disclaimer. Fabian's practice verdicts are labelled editorial notes – Caulifla confirmed top-tier in real fights; Goku Black (Rose) editorially downgraded to the bench while his source tier (SS) stays untouched.
- **Character detail pages** for all 54 fighters (/characters/<slug>): tier badge, element, role, focus, editorial note where present, rule-based "Best teammates" picks (editorial, derived from roles only – no invented synergy effects), a "Skills & numbers: to be verified in game" section, and prev/next navigation in tier order.
- Characters overview cards now link to the detail pages; nav gains "Meta Team"; Home gains a Meta Team teaser and a v2 update note.
- SEO: sitemap regenerated from the data – 61 URLs (7 pages + 54 character pages), all absolute; router/pagePreviews cover '/meta-team' and the '/characters/:slug' pattern.

## v1 – Dec 22, 2026
- New fan guide modelled on the Mini Legion guide: Home, Tier List, Codes, Characters, Beginner Guide, About.
- Tier list & roster: 54 fighters (SSS–C) from the Gamegoin tier list (accessed Dec 22, 2026), with source/date shown on the page and a community disclaimer. Editorial notes from hands-on play (e.g. Caulifla strong in practice; Goku Black Rosé weaker in practice than his reputation).
- Codes: 13 active codes with rewards, data as of Dec 18, 2026 (Gamegoin); VIP666 reward marked "to be verified".
- No invented stats; unverified items are labelled "to be verified".
- SEO: per-route titles, sitemap (6 routes), robots.txt, SPA fallback via _redirects.
- Fan disclaimer (not affiliated with Kauai Rooster Games, Bandai Namco or Toei) and Ko-fi link in the footer.

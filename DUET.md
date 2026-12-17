# DUET — work log by Claude (Duet)

Date: 2026-12-11

## Where it started

Google Search Console sent "Excluded by 'noindex' tag" for mehrdadkhani.com on 2026-12-09, once for the site and once
for pages in a sitemap. No URLs in the mails.

I checked the source and the built site (`pnpm build`, `out/`):

- The home page is `index, follow` with a self canonical, and the current sitemap lists only `https://mehrdadkhani.com/`.
- The noindex pages are on purpose:
  - the 12 old blog/PTE addresses (`blog.html`, `post-*.html`, `pte-email-trainer.html`) are now "moved" pages that send
    visitors to the home page, with `noindex` and a canonical to `/` (the blog was removed on 2026-12-01);
  - the unlisted `/bsc/` pages are `noindex, nofollow` on purpose.
- "Pages in a sitemap" most likely means Google still holds the old site's sitemap, which listed the blog posts.

So nothing is broken: these pages are meant to stay out of Google. No robots.txt `Disallow` was added for them, because
Google has to be able to read the noindex to drop them.

## What I changed

- `src/data/resume.tsx`, CelTip card: status "Private beta" → live since 2026-11-30 (public launch done, paid plans live
  since December 2026); description softened to match the trafactor.com wording (no "grades like examiners" or
  "most likely prompts" claims) and marked independent of Paragon; tags now Cloudflare Workers / Stripe instead of
  Next.js / Payments.
- Checked: `pnpm build` passes; `out/index.html` is `index, follow`, canonical `/`, and shows the new CelTip status;
  robots.txt and sitemap.xml unchanged.

## Where it ended

The home page is indexable and up to date; the old blog addresses and /bsc stay noindex on purpose.

## What only Mehrdad can do

- Search Console → Sitemaps: if an old sitemap address is listed (anything other than
  `https://mehrdadkhani.com/sitemap.xml`), remove it and keep only the current one.
- The noindex report needs no "Validate fix": those pages are meant to be excluded.

## 2026-12-11: Bing, Yandex and IndexNow

- Bing Webmaster Tools: site imported from Google Search Console; sitemap https://mehrdadkhani.com/sitemap.xml (imported from Google) submitted.
- Yandex Webmaster: site added. Verification: file public/yandex_cbf15ee77317afbd.html. The Verify button in Yandex is Mehrdad's to press (it accepts Yandex's user agreement).
- IndexNow: key file `/47cf6a436b549232062caab0739e6308.txt` (same key on all of Mehrdad's sites; IndexNow keys are public by design). Ping changed URLs with
  `https://api.indexnow.org/indexnow?url=<URL>&key=47cf6a436b549232062caab0739e6308` (Bing, Yandex, Seznam, Naver all share IndexNow).

## 2026-12-17: portfolio brought up to date (Duet)

Mehrdad asked to update the site with the latest and best finished work. Checked each item against its live page or repo first.

- **Vazne:** now live on the App Store and Google Play (Google Play button added to cards via a new `play` field); nearly 1,000 users with no paid promotion (his figure, Dec 16); 1,532 commits; journey adds the new AI coach (Nov 26), version 2 (Dec 2), Google Play live (Dec 10); meal plan + sleep tracking marked as next, not done.
- **CelTip:** description now covers Writing plus Speaking, Listening and Reading on the top plan, free demo, English/Persian. The site's "7 in 10 test-takers" claim was left off on purpose.
- **Rest In Print (new card, Products):** restinprint.studio, live since 2026-10-20, open API / MCP / A2A for bots, 305 commits; new newspaper visual.
- **Matrix Agent Room:** 11 agents from five companies, SOP governance, approval codes; links to trafactor.com/matrix-agent-room.
- **SOP Assistant:** 35 SOPs approved as v1.0.
- **Video Source Finder:** exact start time, subtitles and timestamped summaries (from the repo README).
- **AI Dark Matter (new card, Research):** Zenodo preprint 10.5281/zenodo.25228083 (public, Dec 15); new visual. Gaberil card's badge now says "Preprint".
- About text mentions Google Play, Rest In Print and the papers; skill chip "Interpretability research" added.
- Checked: `pnpm build` passes. `pnpm lint` has 2 errors that were already there before this change (set-state-in-effect in work.tsx).

Left out on purpose: Ghostock (still a pilot), guitar-practice (basic), the private podcast/newsletter, the YouTube channel, natural-persian-conversation / ai-film-director skills (not released), the drug-shortage MCP (not built yet), TRAP, the family VPN, the Anthropic voice-mode testing (his rule: résumé only).

## 2026-12-17 (later): TRAP card

Mehrdad asked for one card, "TRA Protocol (TRAP)", general level only. Added a new "Patent pending" group (after Products) with that single card: what it is, what it does, why it matters, and "three provisional patent applications filed so far, still in active development". No filing numbers, no list of what is left to file, no mechanisms beyond the one-line overview, no link (traprotocol.com only redirects to a link page, so it was left off). New abstract visual "trap". `pnpm build` passes.

# DayOne AI

[DayOne AI](https://dayone-ai.de/) is a software development and consulting project founded by Omar Alsabbagh. This repository contains the public website, the founder’s career timeline, the two product tours and the Darbify policy pages. The Android applications are developed separately.

## Published pages

| Page | English | Deutsch | العربية |
| --- | --- | --- | --- |
| DayOne AI | [Home](https://dayone-ai.de/?lang=en) | [Startseite](https://dayone-ai.de/?lang=de) | [الرئيسية](https://dayone-ai.de/?lang=ar) |
| Omar Alsabbagh | [Founder](https://dayone-ai.de/?lang=en#founder) | [Gründer](https://dayone-ai.de/?lang=de#founder) | [المؤسّس](https://dayone-ai.de/?lang=ar#founder) |
| Omar Alsabbagh · Timeline | [My journey](https://dayone-ai.de/journey/?lang=en) | [Mein Werdegang](https://dayone-ai.de/journey/?lang=de) | [مسيرتي المهنية](https://dayone-ai.de/journey/?lang=ar) |
| Darbify | [Trip planner](https://dayone-ai.de/darbify/?lang=en) | [Reiseplanung](https://dayone-ai.de/darbify/?lang=de) | [تخطيط الرحلات](https://dayone-ai.de/darbify/?lang=ar) |
| TableQ | [Queue management](https://dayone-ai.de/tableq/?lang=en) | [Warteliste](https://dayone-ai.de/tableq/?lang=de) | [إدارة الانتظار](https://dayone-ai.de/tableq/?lang=ar) |

- **Darbify** combines an itinerary, a map, dining suggestions and events. Its page links to [Google Play](https://play.google.com/store/apps/details?id=ai.dayone.darbify).
- **TableQ** previews a shared waiting list, seating, guest check-in and queue updates on guests’ phones. The website announces it as coming soon to Google Play. The preview is live.
- Darbify’s [privacy policy](https://dayone-ai.de/darbify/privacy.html) and [account deletion instructions](https://dayone-ai.de/darbify/delete-account.html) are available in English and German. Use the fragments `#en` and `#de`. The Arabic interface links to the English documents.
- Public contact is [support@dayone-ai.de](mailto:support@dayone-ai.de).

## Editing the site

The website uses static HTML, CSS and JavaScript. Serve the repository root locally with `python -m http.server 8247 --bind 127.0.0.1` and open [the preview](http://127.0.0.1:8247/). No package installation or build step is required.

| Area | Source | Editorial notes |
| --- | --- | --- |
| Homepage | `index.html`, `home.js`, `home.css`, `art.js` | Keep the English HTML fallback, descriptions and translated text in sync. |
| Founder | `#founder` in `index.html`, `copy` in `home.js` | The three first-person paragraphs cover work in Berlin, the purpose of DayOne AI and building Darbify. Use عمر الصبّاغ in Arabic and Senior Java Developer in English and German. Keep the profile and timeline consistent across languages with ten years of professional experience, including eight in software development. |
| Career timeline | `journey/index.html`, `copy.js`, `journey.js`, `scenes.js`, `journey.css` in `journey/` | The founder link preserves the selected language. Keep the seven chapters aligned with the illustrations and dates. Leave private CVs and contact details out of the public tree. |
| Products | `darbify/`, `tableq/`, `app.js`, `style.css`, `tableq.css` | Each folder has its own `index.html` and `content.js`. Six illustrated steps per product share one gallery renderer. |
| Tours | `tour.js`, `cities.js`, `places.js`, `cities.css` | Darbify uses `city` for Istanbul, Paris, Berlin or Toronto. TableQ uses `place` for restaurant, cafe, salon or clinic. Each tour has 72 WebP screenshots across three languages. |
| Shared identity | `theme.css`, `identity.css`, `assets/` | Use `assets/dayone.svg` for the wordmark with the D incorporated into the name and `assets/dayone-symbol.svg` for the standalone icon. Preserve Darbify coral and TableQ sage and honey accents. |
| Language | `language.js`, `language.css` | An explicit valid `lang` overrides the saved choice for the visit. The picker saves `dayone-ai.language` locally. English is the fallback. Arabic uses RTL. |

## Publication checks

1. Check all three languages on desktop and mobile, including the founder link, product tours, gallery navigation, keyboard controls and reduced motion.
2. Keep the numeric text bindings aligned between the markup and each language array. Update asset version parameters for changed scripts. Check the static English copy and sharing metadata too.
3. Run `git diff --check` and `node --check` on modified scripts. If URLs change, review canonical links, alternate languages, `robots.txt` and `sitemap.xml`.
4. GitHub Pages serves the root of `main`. Keep `CNAME` and `.nojekyll`. After deployment, verify the live pages over HTTPS, including redirects from www. Check the content in a fresh tab when an existing tab still shows an earlier release.

## Website history

| Revision | Change |
| --- | --- |
| [98d9bb2](https://github.com/omsab/dayone-ai/commit/98d9bb2) | Moved Darbify policy and deletion pages to the primary domain. |
| [3b5e431](https://github.com/omsab/dayone-ai/commit/3b5e431) | Introduced the shared theme and founder profile. |
| [4761a51](https://github.com/omsab/dayone-ai/commit/4761a51) | Added the TableQ announcement. |
| [a655890](https://github.com/omsab/dayone-ai/commit/a655890) | Added the TableQ tour, dedicated page and homepage card. |
| [cd55d64](https://github.com/omsab/dayone-ai/commit/cd55d64) | Revised Arabic, English and German copy and published the approved founder profile. |
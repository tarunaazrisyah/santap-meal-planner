# Santap: weekly meal planner

A weekly meal planner for Malaysian meals. Plan sarapan, tengah hari, minum petang and makan malam for each day, see calories against a daily target, and get a tickable shopping list (senarai barang).

It is a single `index.html` file with no build step and no server.

Live at **https://santap-meal-planner.netlify.app/** (also mirrored on GitHub Pages at https://tarunaazrisyah.github.io/santap-meal-planner/). Pushing to `main` updates both.

## Features

- **Week grid**: seven days with four meal slots each. Move between weeks, copy last week, clear a week, undo.
- **Automatic calories**: about 340 built-in foods and dishes, including Malaysian ingredients (santan, ikan bilis, kangkung, belacan) and mamak and hawker dishes (nasi lemak, roti canai, char kuey teow, teh tarik). Write `x2` for quantities, such as `roti canai x2`. Every number can be changed in the meal editor.
- **Daily target**: each day shows how far it is under or over your calorie target.
- **Suggest meals**: fills the week with varied Malaysian dishes that land near your target. **New suggestions** swaps them for a different week, and **Suggest another** swaps a single meal.
- **Bought or eating out**: meals from a mamak, kedai or gerai count towards calories but stay off the shopping list.
- **Shopping list**: built from home-cooked ingredients, with counts and days. Tick items off or copy the list.
- Light and dark mode; works on phones.

## Use it

Open `index.html` in a browser, or use the GitHub Pages site for this repository.

Plans are saved in your browser's local storage, so they stay on the device and browser you use.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole planner (HTML, CSS and JavaScript in one file) |
| `404.html` | Page shown for a wrong address on GitHub Pages |
| `favicon.ico`, `icons/` | Browser tab icon, home screen icons and the SVG logo |
| `site.webmanifest` | App name, colours and icons for "Add to Home Screen" |
| `og-image.png` | Preview image shown when the link is shared |
| `sitemap.xml` | Page list you can submit to Google Search Console |
| `fonts/` | Plus Jakarta Sans, served from this site (licence in `fonts/OFL.txt`) |
| `netlify.toml` | Settings for hosting the same files on Netlify |

## Notes

Usage stats: Google Analytics 4 (`G-FG0YXJQSZG`) loads only after a visitor taps **Allow** on the consent bar. Advertising features and Google signals are off. The ID is set near the end of `index.html` (`GA_ID`).

Calorie figures are rough estimates for one serving, based on typical portions (about USDA averages) and commonly quoted Malaysian hawker figures. They are not medical or dietary advice.

Live visitor count: on Netlify, each open tab sends a random tab ID to `/api/live` (`netlify/functions/live.mjs`) about every 30 seconds while it is visible. The function keeps one tiny Netlify Blobs entry per tab per minute and returns how many tabs were seen in the last 1–2 minutes. Entries older than that are deleted. On GitHub Pages there is no function, so the counter stays hidden.

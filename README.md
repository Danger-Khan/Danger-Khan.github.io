<!-- Author::ImaadUllahKhanYameen -->
# Danger Khan Apps

[![Website](https://img.shields.io/badge/site-danger--khan.github.io-1e5ce0)](https://danger-khan.github.io/)
[![GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-222)](https://pages.github.com/)

The public website for my Android apps, served by GitHub Pages at
**https://danger-khan.github.io/**. It holds the privacy policies and terms that
Google Play links to, the web versions of some apps, and the `app-ads.txt` file that
AdMob reads.

[![The home page](.github/home.jpg)](https://danger-khan.github.io/)

## Apps

| App | What it is | Web version | Policies |
| --- | --- | --- | --- |
| AdsWatcher | Idle tycoon game (18+) | [Play](https://danger-khan.github.io/adswatcher/app/) | [Privacy](https://danger-khan.github.io/adswatcher/privacy.html) · [Terms](https://danger-khan.github.io/adswatcher/terms.html) |
| HSE Check | PPE roll call with photos, site checks, landslide watch and PDF reports | – | [Privacy](https://danger-khan.github.io/hse-check/privacy.html) |
| MarbleCheck | Field survey app for the marble slurry study | [Open](https://danger-khan.github.io/marblecheck/app/) | [Privacy](https://danger-khan.github.io/marblecheck/privacy.html) · [Terms](https://danger-khan.github.io/marblecheck/terms.html) |
| WatchNext | Movie, TV and animation tracker (not released) | [Try](https://danger-khan.github.io/watchnext/app/) | [Privacy](https://danger-khan.github.io/watchnext/privacy.html) · [Terms](https://danger-khan.github.io/watchnext/terms.html) |
| Dumper Operator | Offline trip QR app for each driver | – | [Privacy](https://danger-khan.github.io/dumper-ticket/operator-privacy.html) |
| Dumper Site Engineer | Offline app at the site exit: tickets and reports | – | [Privacy](https://danger-khan.github.io/dumper-ticket/site-privacy.html) |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Home page: the app cards, policy links and contact |
| `404.html` | Page shown for an address that does not exist |
| `favicon.ico`, `brand/` | Site icon and the Danger Khan pixel dragon |
| `app-ads.txt` | AdMob publisher record. It must stay at the top level |
| `adswatcher/` | AdsWatcher privacy policy, terms, and the web version in `app/` |
| `hse-check/` | HSE Check privacy policy |
| `marblecheck/` | MarbleCheck privacy policy, terms, and the web version in `app/` |
| `watchnext/` | WatchNext privacy policy and terms (made from `WatchNext/src/legal.ts`), and the web version in `app/` |
| `dumper-ticket/` | Separate privacy policies for the two Dumper apps (`privacy.html` is the older joint one) |
| `.github/home.jpg` | Screenshot used in this README (not published on the site) |
| `README.md` | This file |

The site is plain HTML with no build step, no external fonts and no tracking scripts.

## Updating

1. Edit the files, then on GitHub use **Add file → Upload files** and commit.
2. Wait a few minutes and open the page to check it.
3. Change a policy **before** releasing an app version that handles data differently,
   and update its effective date.
4. When you add an app, copy one of the `<article class="card">` blocks in `index.html`
   and add a row to the table above.

Do not move or rename a page that Google Play already links to.

This repository is public: never add keys, passwords, signing files or personal data
about users.

## Related

- [Danger Khan website](https://danger-khan.github.io/Brand-Website/): projects and field notes ([source](https://github.com/Danger-Khan/Brand-Website))
- [AtlasA0](https://github.com/Danger-Khan/Atlas_A0): print-ready and GIS-ready maps of Pakistan

## Contact

Engr. Imaad Ullah Khan Yameen · yameenimaad@gmail.com

© 2026 Imaad Ullah Khan Yameen. The apps' names, the Danger Khan name and the dragon
artwork are not licensed for reuse.

# Velocity website pages

Static HTML modules and the **Velocity Staging Site** router (`VelocityStagingSite/`) used for review and testing.

## GitHub Pages

1. Push this repository to GitHub (see below).
2. In the repo on GitHub: **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions** (not “Deploy from a branch”).
4. Select the workflow **Deploy staging site** (`.github/workflows/deploy-staging-pages.yml`).
5. After a successful run, open the staging app at:
   **[https://kory-dotcom.github.io/velocity-website-pages/VelocityStagingSite/](https://kory-dotcom.github.io/velocity-website-pages/VelocityStagingSite/)**
   Or open the repo root; `index.html` redirects into `VelocityStagingSite/`.
   Custom domain (if configured): **[https://staging.velocitytx.com/VelocityStagingSite/](https://staging.velocitytx.com/VelocityStagingSite/)**

**If deploy fails with “Deployment failed, try again later” during `syncing_files`:**

- GitHub Pages may be wedged from a prior failed/cancelled deploy. In **Settings → Pages**, note if status shows **Errored** or **Building** for a long time.
- Go to **Actions → Deploy staging site → Run workflow** (manual re-run after 5–10 minutes).
- Do not cancel in-progress Pages deploy jobs — that often causes the wedge.
- Local preview always works: `npm run preview` → `http://localhost:8000/VelocityStagingSite/?p=dallas-home`

Repository: **[https://github.com/kory-dotcom/velocity-website-pages](https://github.com/kory-dotcom/velocity-website-pages)**

## Local preview (normal / Elementor staging — port **8000**)

This repo’s **staging router** (`VelocityStagingSite/`) loads the same HTML you paste into WordPress. It **does not** use the **`Custom Site/` CMS** (`npm run dev` on port 3000). Use one of:

```bash
cd "/path/to/Velocity Website Pages"
python3 -m http.server 8000
```

Open **[http://localhost:8000/](http://localhost:8000/)** (root redirects into `VelocityStagingSite/`).

Or, from the repo root:

```bash
npm run preview
```

That serves the repo on **8000** with `serve`. Edit files under **`Bundles Page/`**, **`Home/`**, etc., and reload the browser.

Note: **`Custom Site/`** is a separate Express app for JSON-driven content and **`npm run build`**; use it only when you need that workflow.

**Notes**

- `.nojekyll` is included so GitHub does not run Jekyll on these files.
- **Free** GitHub Pages applies to **public** repositories. Private repo Pages may require a paid plan; check current GitHub pricing.
- Paths are relative; they work on both `localhost` and `https://user.github.io/repo/…`.

## WordPress / Elementor — source files (clickable on GitHub)

Use these **blob** links when you need a stable URL (spaces and `&` are encoded). Replace `main` with your branch if needed.


| #   | Page                        | Source on GitHub                                                                                                                                                                                                                     |
| --- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Home                        | [Home/velocity-home-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Home/velocity-home-elementor.html)                                                                                               |
| 2   | Food & Drink / Menu         | [Food & Drink/velocity-food-drink-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Food%20%26%20Drink/velocity-food-drink-elementor.html)                                                             |
| 3   | Group events                | [Parties & Events/velocity-parties-events-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Parties%20%26%20Events/velocity-parties-events-elementor.html)                                             |
| 4   | Book Now                    | [Book Now/velocity-book-now-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Book%20Now/velocity-book-now-elementor.html)                                                                             |
| 5   | Membership                  | [Membership Page/velocity-membership-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Membership%20Page/velocity-membership-elementor.html)                                                           |
| 6   | Gift Cards                  | [Gift Cards/velocity-gift-cards-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Gift%20Cards/velocity-gift-cards-elementor.html)                                                                     |
| 7   | Party Packs                 | [Party Packs/velocity-party-packs-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Party%20Packs/velocity-party-packs-elementor.html)                                                                 |
| 8   | Promotions                  | [Promotions/velocity-promotions-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Promotions/velocity-promotions-elementor.html)                                                                       |
| 9   | Father's Day bundles        | [Bundles Page/velocity-fathers-day-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Bundles%20Page/velocity-fathers-day-elementor.html)                                                              |
| 10  | About / How it works        | [About : How it Works Page_files/velocity-about-how-it-works-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/About%20%3A%20How%20it%20Works%20Page_files/velocity-about-how-it-works-elementor.html) |
| 11  | Site-wide navbar            | [velocity-navbar.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/velocity-navbar.html)                                                                                                                         |
| 13  | Dallas Leagues (`/dallas/leagues/`) | [Dallas/Leagues/velocity-leagues-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Dallas/Leagues/velocity-leagues-elementor.html)                                                             |
| 14  | Holiday Parties (`/holiday-parties/`, both lounges) | [Holiday Parties/velocity-holiday-parties-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Holiday%20Parties/velocity-holiday-parties-elementor.html)                                 |
| 15  | Fast & Frightening Halloween Party (`/halloween/`, free, Houston + Dallas) | [Halloween/velocity-halloween-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Halloween/velocity-halloween-elementor.html)                                   |
| 15a | Spookeasy ticket checkout (`/halloween/spookeasy/`, Ignition · Houston only, $45 21+) | [Halloween/velocity-spookeasy-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Halloween/velocity-spookeasy-elementor.html)                                   |
| 15b | Halloween home popup (Houston + Dallas home, $25 walk-in tournament, 50% off in costume) | [Halloween/halloween-promo-banner.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Halloween/halloween-promo-banner.html)                                     |
| 16  | Million Lap Monday (`/millionlaps/`, both lounges) | [Million Laps/velocity-million-laps-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Million%20Laps/velocity-million-laps-elementor.html)                                               |
| 17  | 3-Hour Le Mans Endurance (`/lemans/`, both lounges) | [Le Mans Endurance/velocity-le-mans-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Le%20Mans%20Endurance/velocity-le-mans-elementor.html)                                            |
| 18  | 2026 End of Year Racing Bonanza (`/2026-racing-bonanza/`, both lounges) | [Racing Bonanza/velocity-racing-bonanza-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Racing%20Bonanza/velocity-racing-bonanza-elementor.html)                                   |
| 19  | Race With Velocity: 2027 Racer Support Program, Champions and Drivers (`/race-with-velocity/`, both lounges) | [Race With Velocity/velocity-race-with-velocity-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Race%20With%20Velocity/velocity-race-with-velocity-elementor.html) |
| 20  | Velocity Ambassadors: 2027 Ambassador Program (`/ambassadors/`, both lounges) | [Ambassadors/velocity-ambassadors-elementor.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/Ambassadors/velocity-ambassadors-elementor.html) |
| 12  | *(optional)* Preview navbar | [preview-navbar.html](https://github.com/kory-dotcom/velocity-website-pages/blob/main/preview-navbar.html)                                                                                                                           |

### Dallas local SEO pages (`/dallas/{slug}/`)

Dedicated Dallas HTML modules live under [`Dallas/`](Dallas/). Paste map, redirects, and GSC URLs: [`Dallas/WORDPRESS-PASTE-MAP.md`](Dallas/WORDPRESS-PASTE-MAP.md), [`Dallas/rank-math-redirects.txt`](Dallas/rank-math-redirects.txt), [`Dallas/gsc-urls.txt`](Dallas/gsc-urls.txt).

Staging preview keys: `?p=dallas-home`, `?p=dallas-party-packs`, `?p=dallas-book-now`, `?p=dallas-leagues`, etc. (see `VelocityStagingSite/replica-app.js`).

In **Cursor / VS Code**, open files with spaces from the terminal using quotes, e.g. `open "Food & Drink/velocity-food-drink-elementor.html"`.

## First-time push

```bash
cd "/path/to/Velocity Website Pages"
git init
git add -A
git commit -m "Initial commit: static site + Local Replica"
git branch -M main
```

Create a new empty repository on GitHub (no README), then:

```bash
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
```

Or with [GitHub CLI](https://cli.github.com/) after `gh auth login`:

```bash
gh repo create YOUR_REPO --public --source=. --remote=origin --push
```


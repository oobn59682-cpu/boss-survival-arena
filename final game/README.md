# Boss Survival Arena (Netlify Global Leaderboard)

This folder now has two main pages:

- `/play` -> game page
- `/leaderboard` -> live global leaderboard page

The leaderboard is backed by a Netlify Function (`/api/scores`) and Netlify Blobs storage, so scores are shared globally across all players.

## Files

- `index.html` -> simple landing page with links to Play + Leaderboard
- `play.html` -> full game
- `leaderboard.html` + `leaderboard.js` -> live leaderboard UI (auto-refresh)
- `game.js` -> gameplay logic + score submit/fetch
- `netlify/functions/scores.js` -> global leaderboard API
- `netlify.toml` -> redirects + function routing
- `package.json` -> dependency for Netlify Blobs

## Deploy (required for global leaderboard)

Do **not** use Netlify drag-and-drop for this version. Functions need a repo deploy.

1. Put this folder in a GitHub/GitLab/Bitbucket repo.
2. In Netlify: **Add new site** -> **Import an existing project**.
3. Set:
   - Publish directory: `.`
   - Build command: *(leave empty)*
4. Deploy.

Netlify will read `netlify.toml`, publish static files, and deploy `netlify/functions/scores.js`.

## API endpoints

- `GET /api/scores` -> returns top leaderboard entries
- `POST /api/scores` -> submits a new score

## Quick verification

1. Open `https://YOUR-SITE.netlify.app/api/scores` and confirm JSON is returned.
2. Open `https://YOUR-SITE.netlify.app/play` and finish a run.
3. Open `https://YOUR-SITE.netlify.app/leaderboard` in another browser/device.
4. Confirm the score appears globally.

## Optional external endpoint

If you ever want to point pages at another backend, append:

- `?leaderboardUrl=https://your-endpoint/scores`

Both `play` and `leaderboard` pages support this query parameter.

# Boss Survival Arena (Wix-ready)

This folder contains a complete browser game you can host and embed inside Wix.

## What is included

- `index.html` -> game page
- `style.css` -> game visuals
- `game.js` -> gameplay logic

## Features implemented

- Character select (Knight, Wizard, Rogue)
- `WASD` movement
- `Space` attack
- `Shift` timed shield (tap)
- `E` dash feature
- `Q` class special ability (unique per class)
- `P` or `Esc` pause/unpause
- Multiple enemy types (Raider, Brute, Stalker, Arcanist, Leech, Sentinel, Splitter)
- Elite enemies with boosted stats and rewards
- Multiple boss types with unique behavior (Iron Tyrant, Void Weaver, Thorn Hydra)
- Boss fights with full boss health bar, phases, enrage, and telegraphed attacks
- Energy orbs that increase your combat strength
- Advanced effects: particles, hit flashes, impact shake, projectile trails, animated arena
- Survival-time leaderboard (local browser storage by default)

## Fastest way to publish (no coding workflow)

1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the entire `game` folder into the page.
3. Netlify gives you a URL (for example `https://your-game-name.netlify.app`).
4. In Wix Editor, open your game page.
5. In Wix, click `Add` -> `Embed Code` -> `Embed a site`.
6. Paste the Netlify URL.
7. Resize the frame so players can see the full game.

## Leaderboard behavior right now

- Works immediately (local leaderboard per browser/device).
- This means each player sees their own top times unless you connect a shared backend.

## Optional: Shared leaderboard through Wix Data (all players)

Use the file `wix-http-functions.js` as a copy template for Wix Velo backend.

### Wix setup steps

1. In Wix, enable **Dev Mode (Velo)**.
2. Create a Data Collection named `LeaderboardScores` with these fields:
   - `name` (Text)
   - `classId` (Text)
   - `className` (Text)
   - `time` (Number)
   - `kills` (Number)
   - `energy` (Number)
   - `date` (Date & Time)
3. Create `backend/http-functions.js` and paste the content from `wix-http-functions.js`.
4. Publish your Wix site.
5. Your endpoints will be:
   - `GET https://yourdomain.com/_functions/scores`
   - `POST https://yourdomain.com/_functions/scores`
6. Open `game.js`, set:
   - `LEADERBOARD_API.enabled = true`
   - `LEADERBOARD_API.fetchUrl = 'https://yourdomain.com/_functions/scores'`
   - `LEADERBOARD_API.submitUrl = 'https://yourdomain.com/_functions/scores'`
7. Republish game hosting (Netlify) so the new `game.js` is live.

### Quick checklist (live leaderboard)

Use this if you want all players to share one leaderboard:

1. Wix Data collection exists as `LeaderboardScores`.
2. `backend/http-functions.js` is deployed (from `wix-http-functions.js`).
3. Your `GET /_functions/scores` returns JSON.
4. Your `POST /_functions/scores` accepts JSON and stores scores.
5. In `game.js`:
   - `LEADERBOARD_API.enabled = true`
   - `LEADERBOARD_API.fetchUrl` and `submitUrl` are your live endpoints.
6. Redeploy the game host.
7. Run one test match and confirm a new score appears from another device/browser.

## Notes

- Feedback form on Wix is separate and can stay exactly as-is.
- Home page can keep linking to the game page and leaderboard page.
- The game is keyboard-first. Mobile users can load it, but desktop/laptop is best for controls.

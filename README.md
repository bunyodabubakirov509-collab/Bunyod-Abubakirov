# MATCH VISION

CS2 demo analysis platform. Upload a real `.dem` file and get statistics parsed from it.

## Run it

```bash
pip install -r parser/requirements.txt   # demoparser2 (real CS2 demo parser)
npm install
npm run dev                              # http://localhost:3000
```

Set `PYTHON_BIN` if your Python is not `python3`.

## What works

- Next.js App Router with a purple dark theme, responsive navigation (sidebar on desktop, top bar on mobile).
- Pages: Home, Matches, Demo Analysis, Player Statistics, Steam Account, Settings.
- Language selector: English, Uzbek, Russian. Language is saved in the browser.
- Demo upload: drag-and-drop or file picker, real upload progress, parsing status.
- Validation: `.dem` extension, 1 GB limit, CS2 file signature (`PBDEMS2`), parser errors shown to the user.
- Parsing with demoparser2 (`parser/parse_demo.py`): map, rounds played, round winners and reasons, kills, deaths, assists, K/D, headshot %, ADR, MVPs, weapon kill counts, utility damage, flashes thrown, event timeline.
- Player statistics aggregated across analysed demos.

Nothing is estimated. If the parser cannot read a file, the app says so instead of showing numbers.

## Not implemented yet (honest status)

- **2D radar replay** (player movement, grenade trajectories, round switching, playback controls). Not built. Demoparser2 can extract tick positions, but a radar renderer and map overlay assets still need to be added.
- **Steam account linking.** Not built. The intended approach is Steam's official OpenID sign-in. It needs a server-side callback route and a Steam Web API key stored in server environment variables. No Steam passwords are requested or stored.
- **Performance trends, favourite maps, and player avatars** in profiles. Not built.
- **Per-player profile pages.** Only the aggregate table exists.
- **Accounts and persistence.** Analysed demos are stored as JSON files in `data/demos/`. There is no user login.
- **Verification against real demos.** The parser was written against demoparser2 0.42.2 and compiled, but it has not yet been checked against a real CS2 `.dem` file, because none was available in this environment. Statistics must be compared with a known-good source (for example scoreboards on the match page) before they are trusted.

## Data handling

- Raw `.dem` files are deleted after parsing. Only the derived JSON is kept.
- No secrets are sent to the frontend. Server-side values belong in environment variables.

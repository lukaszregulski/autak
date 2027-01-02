# Citydrome

A 3D open-wheel racing game that runs in the browser: https://lukaszregulski.github.io/autak/

The earlier game, AUTAK, stays playable at https://lukaszregulski.github.io/autak/classic/ and on the branch `autak-classic`.

This repository holds the built page (`index.html`, `assets/`), the earlier game (`classic/`) and the servers for online rooms (`server/`).

Third-party licences: see THIRD-PARTY.txt.

## Xbox Series X

In Citydrome, leave **Graphics quality** on **Auto**. When Edge identifies
itself as Xbox, Auto uses Light graphics, caps rendering at 960×540 on a
16:9 screen, and skips the graphics benchmark and automatic quality upgrades.
If Edge hides the console name, open
[Citydrome with the Xbox profile](https://lukaszregulski.github.io/autak/?xbox=1).
A manually selected quality still takes precedence.

WebGL 2 is required. If it fails to start, close other tabs and fully quit
Edge before reopening the game.

This checkout contains the built game. When replacing the game bundle from
an upstream build, carry over the Xbox Auto profile and check that a saved
Auto setting starts on Light while a manual setting stays selected.

## Citydrome 0.54.1

Open **Race club** from the title screen. On a standard controller, X opens
Race club and Y opens Settings. Use the D-pad to move, A to select and B to
go back. Xbox enables TV menus automatically. Other devices can opt in.

- **Career** has four cups of four races each. Finish in the top three
  overall to unlock the next career car. Resume a saved cup from **Race club → Career**.
  Career and ordinary tournaments now save separately. Previous career
  saves migrate automatically. You can replay any unlocked cup to improve
  your best position without losing unlocks. Leaving mid-race restarts that
  race when you resume. Progress stays in this browser.
- **Split screen** runs a local 12-car race. Pick a track after choosing
  your car, weather and laps in Play. Player 1 uses the usual controls.
  Player 2 uses another standard controller (left stick, RT, LT, A for
  handbrake, X for nitro) or I/J/K/L to drive and U/O for handbrake/nitro.
- **Instant replay** in the offline pause menu plays the last 12 seconds
  of driving from a moving camera. B or Escape returns to pause.
- **Performance display** shows frame rate, quality, internal resolution
  and adaptive scale. Auto targets 60 fps where the device can sustain it.
  If WebGL restores a lost context, Auto reduces the rendering load.
- **Live races & fastest laps** shows live track maps, driver positions
  and speeds plus the top ten public lap times per track. The list refreshes
  every five seconds. Match the numbered markers to drivers in the timing
  table. The viewer reconnects automatically after brief interruptions. Times are based
  on multiplayer results and are not independently verified.

Under **Play with friends**, choose **Public race** for an available lobby
or to open a new public lobby. The first player controls the start. Choose
**Create room** to keep a race out of public listings and rankings. The
existing room codes, QR invites and online tournaments are still available.

### Building and testing

The upstream repository ships compiled assets. The new browser code lives
in `src/club.js` and `src/career.js`. Run `python3 build.py` from the repository root with Node 22
on PATH to apply the integration hooks to `assets/game.8296b00bb9.js` and
regenerate the hashed output and both manifests. Keep that base file.
The build stops if a hook no longer matches exactly once. When adopting a
new upstream build, review the hooks and map lengths before changing the base.

Serve this directory with `python3 -m http.server 8000 --bind 127.0.0.1`.
Run `node --test tests/*.mjs` for club and local relay tests. Run
`python3 tests/browser.py` with Python Playwright and Chromium installed
to check Xbox mode, controller navigation, career migration and WebGL
recovery. Run `python3 -B tests/spectator.py` to test the live viewer against
a temporary local game server.

Start the multiplayer service with `npm start` in `server/`. The browser
uses the published Render endpoint by default. Deploy the server and client
together for public rooms and spectating. Rankings are in memory by default.
To retain them across restarts, set `CITYDROME_DATA_DIR` to an existing
writable directory on a persistent volume outside the public web root. The
server stores public display names and lap times in `citydrome-laps.json`.

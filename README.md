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

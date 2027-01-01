import test from "node:test";
import assert from "node:assert/strict";
import { raceClub } from "../server/city/club.mjs";

test("only public races and lobbies are discoverable", () => {
  const club = raceClub();
  function room(code, version, busy) {
    return {
      code,
      publicVersion: version,
      peers: new Map([
        ["srv", { s: { ph: busy ? "race" : "lobby" } }],
        ["p", {}],
      ]),
      ref: { busy, live: () => code },
    };
  }
  const rooms = new Map(
    [
      room("secret", null, true),
      room("private", null, false),
      room("open", "city-1", false),
      room("active", "city-1", true),
    ].map((r) => [r.code, r]),
  );
  assert.equal(club.lobby(rooms, "city-1", 8).code, "open");
  assert.equal(club.lobby(rooms, "city-1", 1), undefined);
  assert.deepEqual(club.report(rooms, "secret"), {
    races: ["active"],
    best: {},
  });
  assert.deepEqual(club.report(rooms, "active"), { race: "active" });
});
test("public leaderboard ranks ten valid human lap times per track", () => {
  const club = raceClub();
  for (let i = 12; i > 0; i--)
    club.finish(
      [
        { id: 1, best: i },
        { id: 2, best: 0.1 },
        { id: 3, dnf: true, best: 0.1 },
      ],
      {
        map: "ny",
        own: [
          ["p", 1, "Driver"],
          ["x", 3, "DNF"],
        ],
      },
    );
  assert.deepEqual(
    club.report(new Map()).best.ny.map((r) => r.time),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  );
});

import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
test("configured standings survive a server restart", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "citydrome-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  raceClub(dir).finish([{ id: 1, best: 54 }], {
    map: "ny",
    own: [["p", 1, "Driver"]],
  });
  assert.deepEqual(raceClub(dir).report(new Map()).best.ny, [
    { name: "Driver", time: 54 },
  ]);
});

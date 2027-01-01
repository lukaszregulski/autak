// Public races only. Never include connection keys or private room state.
import { readFileSync, writeFileSync, renameSync } from "node:fs";
import { join } from "node:path";

export function raceClub(directory) {
  const best = new Map();
  const file = directory && join(directory, "citydrome-laps.json");
  if (file) {
    try {
      const entries = JSON.parse(readFileSync(file, "utf8"));
      for (const [map, rows] of entries) best.set(map, rows.slice(0, 10));
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }
  function finish(rows, go) {
    for (const [, id, name] of go.own) {
      const row = rows.find((r) => r.id === id);
      if (
        !row ||
        row.dnf ||
        row.late ||
        !Number.isFinite(row.best) ||
        row.best <= 0
      )
        continue;
      const list = best.get(go.map) || [];
      list.push({ name, time: row.best });
      list.sort((a, b) => a.time - b.time);
      best.set(go.map, list.slice(0, 10));
    }
    if (file) {
      try {
        writeFileSync(file + ".tmp", JSON.stringify([...best]), {
          mode: 0o600,
        });
        renameSync(file + ".tmp", file);
      } catch (error) {
        console.warn("Could not save race standings", error.code);
      }
    }
  }
  function lobby(rooms, version, max) {
    for (const room of rooms.values()) {
      if (
        room.publicVersion === version &&
        !room.ref.busy &&
        room.peers.size > 1 &&
        room.peers.size <= max
      )
        return room;
    }
  }
  function report(rooms, code) {
    const room = rooms.get(code);
    if (room?.publicVersion) return { race: room.ref.live() };
    const races = [];
    for (const r of rooms.values()) {
      if (r.publicVersion && r.peers.get("srv").s.ph === "race")
        races.push(r.code);
      if (races.length === 20) break;
    }
    return { races, best: Object.fromEntries(best) };
  }
  return { finish, lobby, report };
}

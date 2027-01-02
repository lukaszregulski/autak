import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

// Load the same functions injected into the browser closure by build.py.
const { careerStorage, careerProgress } = vm.runInNewContext(
  readFileSync("src/career.js", "utf8") + "\n({careerStorage,careerProgress})",
);

function saves(legacy) {
  const values = new Map([["tour", legacy]]);
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
}
const career = JSON.stringify({
  cfg: { career: { stage: 1, edition: 1 } },
  results: [[]],
});
const regular = JSON.stringify({ cfg: { car: 3 }, results: [] });
test("a legacy career migrates without losing data, then both saves are independent", () => {
  const storage = saves(career);
  const slot = careerStorage(storage, "tour");
  assert.equal(slot(false).getItem("tour"), null);
  assert.equal(slot(true).getItem("tour"), career);
  slot(false).setItem("tour", regular);
  assert.equal(slot(true).getItem("tour"), career);
  slot(true).removeItem("tour");
  assert.equal(slot(false).getItem("tour"), regular);
});
test("an existing regular tournament survives career writes", () => {
  const storage = saves(regular);
  const slot = careerStorage(storage, "tour");
  assert.equal(slot(true).getItem("tour"), null);
  slot(true).setItem("tour", career);
  assert.equal(slot(false).getItem("tour"), regular);
  slot(false).removeItem("tour");
  assert.equal(slot(true).getItem("tour"), career);
});
test("a full store retains the only copy of a legacy career", () => {
  const storage = saves(career);
  storage.setItem = () => {
    throw new Error("quota");
  };
  const slot = careerStorage(storage, "tour");
  assert.equal(slot(false), null);
  assert.equal(slot(true).getItem("tour"), career);
});
test("only completed podium results advance career and replays retain the best position", () => {
  const profile = {};
  const finish = (stage, pos, done = true) =>
    careerProgress(profile, {
      cfg: { car: 7, career: { stage } },
      done,
      standings: () => [{ car: 7, pos }],
    });
  assert.equal(finish(0, 1, false), undefined);
  assert.equal(finish(0, 4), undefined);
  for (let stage = 0; stage < 4; stage++) {
    assert.equal(finish(stage, 3), stage + 1);
    assert.equal(finish(stage, 1), undefined);
    assert.equal(finish(stage, 2), undefined);
    assert.equal(profile.best[stage], 1);
  }
  assert.equal(profile.cups, 4);
});

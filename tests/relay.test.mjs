import { spawn } from "node:child_process";
import { once } from "node:events";
import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:net";

test(
  "public matching, a live race, spectator isolation and private codes",
  { timeout: 30000 },
  async (t) => {
    const probe = createServer();
    probe.listen(0, "127.0.0.1");
    await once(probe, "listening");
    const { port } = probe.address();
    await new Promise((resolve) => probe.close(resolve));
    const child = spawn(process.execPath, ["server/city/server.mjs"], {
      env: { ...process.env, PORT: String(port) },
    });
    child.stderr.pipe(process.stderr);
    const clients = [];
    t.after(() => {
      for (const ws of clients) ws.close();
      child.kill();
    });
    await once(child.stdout, "data");
    async function connect(j, watch) {
      const ws = new WebSocket("ws://127.0.0.1:" + port + "/ws");
      clients.push(ws);
      await once(ws, "open");
      const reply = once(ws, "message");
      ws.send(JSON.stringify({ j, watch, v: 2 }));
      return [ws, JSON.parse((await reply)[0].data)];
    }
    const [leader, a] = await connect("*");
    const [, b] = await connect("*");
    const [, priv] = await connect("");
    assert.equal(a.w.code, b.w.code);
    assert.notEqual(a.w.code, priv.w.code);
    const started = new Promise((resolve) => {
      leader.onmessage = (e) => {
        if (JSON.parse(e.data).s?.ph === "race") resolve();
      };
    });
    leader.send(
      JSON.stringify({ s: { nm: "Host", ask: [1, { do: "start" }] } }),
    );
    await started;
    const [, listing] = await connect("?", priv.w.code);
    assert.deepEqual(listing.races, [a.w.code]);
    const [, live] = await connect("?", a.w.code);
    assert.equal(live.race.map, "ny");
    assert.ok(live.race.cars.some((c) => c[3] === "Host"));
    const [, fresh] = await connect("*");
    assert.notEqual(fresh.w.code, a.w.code);
  },
);

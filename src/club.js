// Runs inside the game closure. Keep all new state private to this module.
const club = (() => {
  const lengths = {
    ny: 3600,
    berlin: 3200,
    tokyo: 5400,
    rome: 2200,
    rio: 3500,
    paris: 4000,
    london: 3400,
    canyon: 4100,
    poland: 3200,
    miami: 2600,
    china: 3500,
    vancouver: 3200,
    scandinavia: 3900,
    buenos: 3800,
    baku: 4600,
    arabia: 4100,
  };
  const key = "citywheels.club.v1";
  let profile = {};
  try {
    profile = JSON.parse(localStorage.getItem(key)) || {};
  } catch {}
  const save = () => {
    try {
      localStorage.setItem(key, JSON.stringify(profile));
    } catch {
      fe.toast("Progress available only until you close this tab");
    }
  };
  const cups = ["Street", "Continental", "World", "Masters"];
  const editions = ["Club", "Sprint", "Apex", "Storm", "Crown"];
  const level = () => Math.max(0, Math.min(4, profile.cups | 0));
  const el = (tag, text, cls = "") => {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = text;
    return node;
  };
  const style = el(
    "style",
    `
    #club{background:#121829;color:white;width:min(34rem,88vw);padding:clamp(14px,3vw,34px);
      border:none;border-top:5px solid #ffda36;font:600 clamp(15px,1.5vw,23px)/1.35 system-ui;
      max-height:80dvh;overflow:auto;box-shadow:0 12px 64px #0009}
    #club::backdrop{background:#060c1dd9}
    .ui .tmenu .clubEntry{height:5.4rem;font-size:2rem!important;padding:0 2rem!important}
    @media(max-width:700px),(max-height:480px){.ui .tmenu .clubEntry{height:4rem;font-size:1.55rem!important;padding:0 1.1rem!important}}
    #club h2{margin:0 0 .4em;font-size:1.75em;font-style:italic;letter-spacing:-.04em}
    #club p{color:#c6d3ea;font-size:.86em;margin:.55em 0;white-space:pre-line}
    #club button{display:block;width:100%;margin:.42em 0;padding:.65em .9em;text-align:left;
      border:none;background:#27334e;color:#fff;font:inherit;cursor:pointer}
    #club button:hover,#club button:focus{background:#2852e3;outline:3px solid #ffda36}
    #club .cupList{display:grid;grid-template-columns:repeat(2,1fr);gap:.5em}
    #club .cupList button{white-space:pre-line;margin:0;font-size:.88em}
    #club .cupList [aria-pressed=true]{background:#2852e3}
    #club button:disabled{opacity:.5;pointer-events:none}
    #club .timingRow{display:grid;grid-template-columns:1.55em 3em 1fr auto;align-items:center;gap:.45em;padding:.35em 0;border-top:1px solid #384660;font-size:.85em}
    #club .timingRow strong{border-radius:50%;text-align:center;line-height:1.55em;color:#101624}
    #club .timingRow span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    #club canvas{width:100%;max-height:40vh;object-fit:contain}
    #clubHints,#clubStatus{position:fixed;z-index:60;pointer-events:none;color:white;
      background:#080d1dee;padding:.4em .8em;font:700 clamp(14px,1.4vw,25px) system-ui}
    #clubHints{right:2vw;bottom:1.5vh}
    #clubStatus{left:50%;bottom:3vh;transform:translateX(-50%);white-space:nowrap}
    #clubSplit{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
    body.clubSplit #c{visibility:hidden}
    body.clubSplit .ui .hud{width:50%}
    body.clubSplit .hud .table,body.clubSplit .hud .wx{display:none}
    body.clubSplit .hud .tl{transform:scale(.75);transform-origin:top left}
    body.clubSplit .hud .tr{transform:scale(.72);transform-origin:top right}
    body.clubSplit .hud .gauge{transform:scale(.75);transform-origin:bottom right}
    body.clubFilm .ui{visibility:hidden}
    body.clubTV .ui button:focus-visible{outline:4px solid #ffda36;outline-offset:3px}
    body.clubTV .ui .b{font-size: max(1.15rem,1.35vw)}
  `,
  );
  document.head.append(style);
  const menu = el("dialog", "");
  menu.id = "club";
  const hints = el("div", "");
  hints.id = "clubHints";
  const status = el("div", "");
  status.id = "clubStatus";
  hints.hidden = status.hidden = true;
  document.body.append(menu, hints, status);
  const pads = () => {
    try {
      return Array.from(navigator.getGamepads?.() || []).filter(
        (p) => p?.connected,
      );
    } catch {
      return [];
    }
  };
  let socket, timer, stopFilm, pad2, display;
  const keys = new Set();
  const closeFeed = () => {
    clearInterval(timer);
    if (socket) {
      socket.onopen = socket.onmessage = socket.onclose = null;
      socket.close();
      socket = null;
    }
  };
  menu.addEventListener("close", closeFeed);
  const page = (title) => {
    closeFeed();
    menu.replaceChildren(el("h2", title));
    menu.scrollTop = 0;
    if (!menu.open) menu.showModal();
  };
  const note = (text) => menu.appendChild(el("p", text));
  const button = (text, action) => {
    const b = el("button", text);
    b.onclick = action;
    menu.append(b);
    if (menu.querySelector("button") === b) b.focus();
    return b;
  };
  function move(delta) {
    const buttons = Array.from(menu.querySelectorAll("button:enabled"));
    if (!buttons.length) return;
    const i = buttons.indexOf(document.activeElement);
    buttons[(i + buttons.length + delta) % buttons.length].focus();
  }
  window.addEventListener(
    "keydown",
    (event) => {
      if (stopFilm) {
        event.stopImmediatePropagation();
        if (["Escape", "Enter", "Space"].includes(event.code)) stopFilm();
      } else if (menu.open) {
        event.stopImmediatePropagation();
        if (event.code.startsWith("Arrow")) {
          event.preventDefault();
          move(["ArrowLeft", "ArrowUp"].includes(event.code) ? -1 : 1);
        }
      } else if (
        xe?.second &&
        ["KeyI", "KeyJ", "KeyK", "KeyL", "KeyU", "KeyO"].includes(event.code)
      ) {
        keys.add(event.code);
        event.stopImmediatePropagation();
      }
    },
    true,
  );
  window.addEventListener("keyup", (event) => keys.delete(event.code), true);
  window.addEventListener("blur", () => keys.clear());
  window.addEventListener("gamepaddisconnected", (event) => {
    if (xe?.second && event.gamepad.index === pad2) fe.setPaused(true);
  });
  let held = "",
    blockPad = false;
  setInterval(() => {
    if (!fe) return;
    const pad = pads()[0];
    const tv = xboxEdge || profile.tv;
    document.body.classList.toggle("clubTV", !!tv);
    const title =
      fe.cur === "title" &&
      fe.top() === fe.screens.title &&
      fe.tGo.offsetParent;
    const hintText = title
      ? "A  Select   ·   B  Back   ·   X  Race club   ·   Y  Settings"
      : "A  Select   ·   B  Back   ·   D-pad  Move";
    if (hints.textContent !== hintText) hints.textContent = hintText;
    hints.hidden =
      !pad ||
      menu.open ||
      !!stopFilm ||
      fe.cur === "hud" ||
      (!tv && !fe.root.classList.contains("padnav"));
    if (!pad) {
      held = "";
      blockPad = false;
      return;
    }
    const pressed = (i) => pad.buttons[i]?.pressed;
    const action = pressed(2)
      ? "club"
      : pressed(3)
        ? "settings"
        : pressed(1)
          ? "back"
          : pressed(0)
            ? "ok"
            : pressed(12) || pad.axes[1] < -0.6
              ? "up"
              : pressed(13) || pad.axes[1] > 0.6
                ? "down"
                : "";
    if (!action) blockPad = false;
    if (action && action !== held) {
      if (stopFilm) {
        blockPad = true;
        stopFilm();
      } else if (menu.open) {
        blockPad = true;
        if (action === "back") menu.close();
        else if (action === "ok") document.activeElement?.click();
        else if (action === "up" || action === "down")
          move(action === "up" ? -1 : 1);
      } else if (title) {
        if (action === "club") open();
        if (action === "settings") fe.openSettings();
      }
    }
    held = action;
  }, 50);

  function open() {
    if (pads()[0]?.buttons[0]?.pressed) held = "ok";
    page("Race club");
    button("Career   ·   " + level() + " / 4 cups", () => career());
    button("Split screen   ·   2 players", split);
    button("Live races & fastest laps", () => feed());
    button(
      "Performance display   ·   " + (fe.settings.fps ? "On" : "Off"),
      () => {
        fe.set("fps", !fe.settings.fps);
        open();
      },
    );
    if (!xboxEdge)
      button("TV menus   ·   " + (profile.tv ? "On" : "Off"), () => {
        profile.tv = !profile.tv;
        save();
        open();
      });
    button("Back", () => menu.close());
  }
  function career(stage = Math.min(3, level())) {
    page("Career");
    const saved = _f(true);
    if (saved && !saved.done) {
      button(
        "Continue " +
          cups[saved.cfg.career.stage] +
          " Cup   ·   Race " +
          (saved.index + 1) +
          " / " +
          saved.of,
        () => {
          menu.close();
          fe.hook("onContinue", true);
        },
      );
      note(
        "Starting another cup replaces your career run after confirmation. Your regular tournament is saved separately.",
      );
    }
    const maps = Ls.slice(stage * 4, stage * 4 + 4).map((m) => m.id);
    const results = el("div", "", "cupList");
    for (let i = 0; i < cups.length; i++) {
      const best = profile.best?.[i];
      const b = button(
        cups[i] +
          "\n" +
          (best
            ? "Best P" + best
            : i < level()
              ? "Complete"
              : i > level()
                ? "Locked"
                : "Open"),
        () => career(i),
      );
      b.disabled = i > level();
      b.setAttribute("aria-pressed", i === stage);
      results.append(b);
    }
    menu.append(results);
    note(
      cups[stage] +
        " Cup   ·   " +
        (stage < level()
          ? "Replay to improve your best finish."
          : "Finish in the top three to unlock " + editions[stage + 1] + ".") +
        "\n" +
        maps.map(Nf).join("  /  "),
    );
    note("Choose your car to start a four-race cup.");
    for (let i = 0; i <= level(); i++) {
      const car = [0, 7, 17, 29, 43][i];
      button(editions[i] + "   ·   " + Qe[car].name, () => {
        menu.close();
        Xe.start();
        ek({
          ...fe.opts,
          maps,
          car,
          career: { stage, edition: i },
          laps: 2,
          grid: "rank",
          count: 12 + stage * 4,
          difficulty: Math.min(2, stage),
          weather: "auto",
        });
      });
    }
    button("Back", open);
    (saved && !saved.done
      ? menu.querySelector("button")
      : results.children[stage]
    ).focus();
  }
  function award(tour) {
    if (!tour.done || !tour.cfg.career) return;
    const unlocked = careerProgress(profile, tour);
    save();
    if (unlocked)
      fe.toast("Cup complete", "good", editions[unlocked] + " unlocked");
  }
  function spec(id, index, options, player) {
    const car = S2(id);
    if (options.career && index === (options.player ?? player)) {
      car.name = editions[options.career.edition] + " " + car.name;
      car.accel *= 1 + 0.012 * options.career.edition;
    }
    return car;
  }
  function split() {
    page("Split screen");
    note(
      "Player 1   ·   Standard controls or first controller\nPlayer 2   ·   I J K L to drive, U to brake hard, O for nitro. Or connect a second controller and use the stick and triggers.",
    );
    note(
      "Choose a circuit. Both players race with the current lap and weather settings.",
    );
    button("Back", open);
    for (const map of Ls)
      button(map.name, () => {
        menu.close();
        Xe.start();
        We = null;
        di({
          ...fe.opts,
          mode: "single",
          map: map.id,
          car: fe.car,
          split: true,
          grid: "back",
          count: 12,
        });
      });
  }
  function feed(code) {
    page(code ? "Live timing   ·   " + code : "Public races");
    const back = button("Back", code ? () => feed() : open);
    const msg = note("Connecting to the race server…");
    const canvas = el("canvas", "");
    canvas.width = 680;
    canvas.height = 400;
    const table = el("div", "", "timing");
    const list = el("div", "");
    if (code) menu.append(canvas, table);
    else menu.append(list);

    let projection,
      previous,
      failures = 0;
    function connect() {
      let ws;
      try {
        ws = socket = new WebSocket("wss://autak.onrender.com/city/ws");
      } catch {
        msg.textContent = "This browser blocked the race connection.";
        return;
      }
      const ask = () => {
        if (ws.readyState === 1 && !ws.bufferedAmount)
          ws.send(JSON.stringify({ j: "?", watch: code }));
      };
      ws.onopen = () => {
        ask();
        timer = setInterval(ask, code ? 300 : 5000);
      };
      ws.onclose = () => {
        clearInterval(timer);
        if (++failures > 4) {
          msg.textContent = "Server unavailable.";
          button("Try again", () => feed(code));
          return;
        }
        msg.textContent = "Connection lost. Reconnecting…";
        timer = setTimeout(connect, 1000 * 2 ** (failures - 1));
      };
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        failures = 0;
        if (data.e) {
          closeFeed();
          msg.textContent = "This server doesn't support live timing yet.";
          return;
        }
        if (!code) {
          msg.textContent = data.races?.length
            ? "Watch a live track map"
            : "No public races in progress";
          if (previous === event.data) return;
          previous = event.data;
          const focused = document.activeElement?.dataset.race;
          list.replaceChildren();
          for (const id of data.races || []) {
            const watch = button("Watch   ·   " + id, () => feed(id));
            watch.dataset.race = id;
            list.append(watch);
            if (id === focused) watch.focus();
          }
          if (focused && !list.contains(document.activeElement)) back.focus();
          list.append(el("p", "Fastest laps   /   Public races"));
          const entries = Object.entries(data.best || {});
          if (!entries.length) list.append(el("p", "No public finishes yet."));
          for (const [map, rows] of entries) {
            list.append(
              el("strong", Nf(map)),
              el(
                "p",
                rows
                  .map(
                    (r, i) => i + 1 + ".   " + r.name + "   ·   " + vs(r.time),
                  )
                  .join("\n"),
              ),
            );
          }
          return;
        }
        const race = data.race;
        if (!race) {
          closeFeed();
          msg.textContent = "Race ended";
          return;
        }
        msg.textContent =
          Nf(race.map) + "   ·   " + race.laps + " laps   ·   " + vs(race.time);
        if (projection?.map !== race.map) projection = projectTrack(race.map);
        const { x, z, path } = projection;
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, 680, 400);
        ctx.lineWidth = 9;
        ctx.strokeStyle = "#536386";
        ctx.stroke(path);
        const drivers = [];
        for (const [a, b, pos, name, speed] of race.cars) {
          if (name)
            drivers.push({
              a,
              b,
              pos,
              name,
              speed,
              number: drivers.length + 1,
            });
          else {
            ctx.fillStyle = pos === 1 ? "#ffda36" : "#fff";
            ctx.beginPath();
            ctx.arc(x(a), z(b), 4, 0, 2 * Math.PI);
            ctx.fill();
          }
        }
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = "bold 17px system-ui";
        table.replaceChildren();
        for (const driver of drivers.sort((a, b) => a.pos - b.pos)) {
          const { a, b, pos, name, speed, number } = driver;
          const color = pos === 1 ? "#ffda36" : "#58cfef";
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x(a), z(b), 12, 0, 2 * Math.PI);
          ctx.fill();
          ctx.fillStyle = "#101624";
          ctx.fillText(number, x(a), z(b));
          const row = el("div", "", "timingRow");
          const badge = el("strong", number);
          badge.style.background = color;
          row.append(
            badge,
            el("span", "P" + pos),
            el("span", name),
            el("span", Math.abs(speed) + " km/h"),
          );
          table.append(row);
        }
      };
    }
    connect();
  }

  function projectTrack(map) {
    const track = E0(map).track;
    const x0 = Math.min(...track.x),
      z0 = Math.min(...track.z);
    const width = Math.max(...track.x) - x0,
      height = Math.max(...track.z) - z0;
    const scale = Math.min(640 / width, 360 / height);
    const x = (v) => 340 + (v - x0 - width / 2) * scale;
    const z = (v) => 200 + (v - z0 - height / 2) * scale;
    const path = new Path2D();
    for (let i = 0; i < track.N; i++) path.lineTo(x(track.x[i]), z(track.z[i]));
    path.closePath();
    return { map, x, z, path };
  }
  function cleanup() {
    display?.remove();
    display = null;
    document.body.classList.remove("clubSplit");
    keys.clear();
    pad2 = undefined;
  }
  function prepare(e) {
    cleanup();
    e.film = [];
    e.lastShot = -1;
    e.second = null;
    e.baseLod = e.fleet.lodDist;
    if (!e.o.split) return;
    const p = (e.second =
      e.race.cars[e.race.player === 0 ? 1 : e.race.player - 1]);
    p.human = p.isPlayer = true;
    p.secondInput = {};
    e.race.hum.push(p);
    display = el("canvas", "");
    display.id = "clubSplit";
    lr.after(display);
    document.body.classList.add("clubSplit");
    pad2 = pads()[1]?.index;
  }
  function readSecond(e) {
    if (!e.second) return;
    const p = pads()[1];
    pad2 = p?.index;
    const axis = p?.axes[0] || 0;
    const analog = (i) => p?.buttons[i]?.value || 0;
    const keyDown = (k) => Number(keys.has("Key" + k));
    e.second.secondInput = {
      steer: keyDown("L") - keyDown("J") || (Math.abs(axis) > 0.13 ? axis : 0),
      throttle: keyDown("I") || analog(7),
      brake: keyDown("K") || analog(6),
      hb: !!(keyDown("U") || analog(0)),
      nitro: !!(keyDown("O") || analog(2)),
    };
  }
  function look(car, distance, height, angle = 0) {
    const h = car.h + angle;
    Pe.position.set(
      car.x - Math.sin(h) * distance,
      car.y + height,
      car.z - Math.cos(h) * distance,
    );
    Pe.lookAt(
      car.x + Math.sin(car.h) * 6,
      car.y + 1,
      car.z + Math.cos(car.h) * 6,
    );
    Pe.updateMatrixWorld();
  }
  function renderFrom(e, cars) {
    e.trim?.(Pe);
    e.fleet.update(cars, 0, Pe);
    pi(e.S);
  }
  function secondView(e) {
    if (!display || !e.second || stopFilm) return;
    if (oo !== "race") {
      cleanup();
      return;
    }
    const w = lr.width,
      h = lr.height;
    if (display.width !== w || display.height !== h) {
      display.width = w;
      display.height = h;
    }
    const ctx = display.getContext("2d");
    ctx.drawImage(lr, w / 4, 0, w / 2, h, 0, 0, w / 2, h);
    const before = Pe.clone();
    look(e.second, 22, 22);
    renderFrom(e, e.race.cars);
    ctx.drawImage(lr, w / 4, 0, w / 2, h, w / 2, 0, w / 2, h);
    Pe.copy(before);
    e.trim?.(Pe);
    ctx.fillStyle = "#101624";
    ctx.fillRect(w / 2 - 1, 0, 3, h);
    ctx.font = "bold " + Math.max(11, h * 0.04) + "px system-ui";
    const p = e.second;
    ctx.fillRect(w * 0.52, h * 0.025, w * 0.46, h * 0.07);
    ctx.fillStyle = "#ffda36";
    ctx.fillText(
      "P2   /   " +
        p.place +
        " of " +
        e.race.cars.length +
        "    ·    " +
        Math.round(p.speed * 3.6) +
        " km/h    ·    Lap " +
        p.lap,
      w * 0.53,
      h * 0.075,
      w * 0.44,
    );
  }
  function frame(e, t) {
    if (oo !== "race") return;
    const c = e.race.me;
    e.fleet.lodDist = e.baseLod * (fe.settings.picked ? 1 : ko.step.scale);
    if (
      c.slip > 0.45 &&
      c.speed > 12 &&
      !c.air &&
      performance.now() > (e.lastPulse || 0) + 180
    ) {
      Mo?.rumble?.(0.08, 0.2, 95);
      e.lastPulse = performance.now();
    }
    if (e.o.online || e.race.time <= 0 || e.race.time - e.lastShot < 0.06)
      return;
    e.lastShot = e.race.time;
    const cars = e.race.cars.map(
      ({
        x,
        y,
        z,
        h,
        roll,
        pitch,
        speed,
        steer,
        brake,
        air,
        dmg,
        wrecked,
        hidden,
      }) => ({
        x,
        y,
        z,
        h,
        roll,
        pitch,
        speed,
        steer,
        brake,
        air,
        dmg,
        wrecked,
        hidden,
      }),
    );
    e.film.push({ at: e.lastShot, cars });
    while (e.film[0].at < e.lastShot - 12) e.film.shift();
  }
  function replay() {
    const e = xe;
    if (!e?.film.length || stopFilm || e.o.online) return;
    if (pads()[0]?.buttons[0]?.pressed) held = "ok";
    const camera = Pe.clone(),
      film = e.film;
    const duration = film.at(-1).at - film[0].at;
    document.body.classList.add("clubFilm");
    document.body.classList.remove("clubSplit");
    if (display) display.hidden = true;
    status.hidden = false;
    let index = 0,
      previous = 0,
      seconds = 0;
    status.textContent = "REPLAY";
    stopFilm = () => {
      stopFilm = null;
      status.hidden = true;
      document.body.classList.remove("clubFilm");
      if (display) {
        display.hidden = false;
        document.body.classList.add("clubSplit");
      }
      Pe.copy(camera);
      e.trim?.(Pe);
      e.fleet.update(e.race.cars, 0, Pe);
      Xs = true;
    };
    function tick(now) {
      if (!stopFilm) return;
      if (previous) seconds += Math.min(0.1, (now - previous) / 1000);
      previous = now;
      if (seconds > duration || club.lost || xe !== e) return stopFilm();
      while (
        index + 1 < film.length &&
        film[index + 1].at <= seconds + film[0].at
      )
        index++;
      const cars = film[index].cars;
      look(
        cars[e.race.player],
        16,
        seconds < duration / 2 ? 7 : 16,
        Math.sin(seconds * 0.5) * 1.3,
      );
      renderFrom(e, cars);
      status.textContent =
        "REPLAY   ·   " +
        (duration - seconds).toFixed(1) +
        " s   ·   B / Esc to exit";
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  let fast = 0;
  function adapt(ms, gpu) {
    const changed = ko.frame(ms, gpu);
    // Browsers without GPU timing still have frame intervals.
    if (!gpu && !changed && ko.i > 0 && !ko.held && ms > 0 && ms < 17.5) {
      if (++fast >= 240) {
        fast = 0;
        ko.i--;
        ko.fresh();
        return true;
      }
    } else fast = 0;
    return changed;
  }
  function restore() {
    club.lost = false;
    if (!fe) return;
    Tl = Ye.getContext().getExtension("EXT_disjoint_timer_query_webgl2");
    if (!fe.settings.picked) {
      ko.i = oa.length - 1;
      ko.fresh();
      qr = -1;
      ws();
    }
    fe.toast("Graphics restored", "", "Resume when ready");
  }
  return {
    lengths,
    menu,
    open,
    prepare,
    readSecond,
    frame,
    secondView,
    cleanup,
    replay,
    award,
    spec,
    adapt,
    restore,
    lost: false,
    get blockPad() {
      return blockPad;
    },
    constrained: () =>
      xboxEdge ||
      ko.i >= 6 ||
      (navigator.deviceMemory || 8) <= 4 ||
      !!xe?.o?.split,
    reserved: (p) => p.index === pad2,
    get replaying() {
      return !!stopFilm;
    },
  };
})();

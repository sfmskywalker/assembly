const { openBrowser, url } = require("../validation/probe.cjs"),
  assert = require("node:assert/strict");
(async () => {
  const b = await openBrowser(),
    p = await b.newPage({ viewport: { width: 1113, height: 1315 } }),
    errors = [],
    requests = [];
  p.on("pageerror", (err) => {
    errors.push(err.message);
    console.error(err.message);
  });
  p.on("request", (req) => {
    if (/^https?:/.test(req.url())) requests.push(req.url());
  });
  const file = url("../../outputs/platform-walkthrough.html"),
    at = async (r) => p.waitForFunction((r) => current === r, r),
    go = async (r) => {
      await p.goto(file + "#" + r);
      await at(r.split("/")[0]);
    },
    act = async (k) =>
      p
        .locator('[data-do="' + k + '"]:visible')
        .first()
        .click(),
    send = async (v) => {
      await p.fill("#irisText", v);
      await p.press("#irisText", "Enter");
    },
    read = async (fn) => p.evaluate(fn),
    reset = async () => {
      await go("iris");
      await read(() => {
        s = init();
        render();
      });
    },
    fit = async () =>
      assert.equal(
        await read(() => document.documentElement.scrollWidth),
        p.viewportSize().width,
      ),
    free = async () =>
      read(() => projectPlan().teams.map((t, i) => remainingDays(i)));
  p.setDefaultTimeout(2600);
  try {
    await p.context().setOffline(true);
    await go("projects/studio");
    await p.locator('.teamHeader a[href="#iris"]').click();
    await at("iris");
    assert.equal(await read(() => org().name), "Aegean Studio");
    assert.deepEqual(await free(), [2, 2, 1]);
    assert.equal(
      await p
        .locator(".irisShell form,.irisShell select,.irisShell input")
        .count(),
      0,
    );
    const old = await read(() =>
      JSON.stringify(projectPlan().projects.slice(0, 2)),
    );
    await act("iris:send");
    assert.match(await p.innerText(".irisTranscript"), /half a second/);
    assert.equal(await read(() => projectPlan().projects.length), 3);
    assert.equal(await read(() => irisProject().active), true);
    assert.deepEqual(await free(), [1, 0, 0]);
    assert.equal(
      await read(() => JSON.stringify(projectPlan().projects.slice(0, 2))),
      old,
    );
    assert.equal(await read(() => irisProject().board.tracker), "off");
    assert.deepEqual(
      await read(() =>
        irisProject()
          .board.cards.slice(2)
          .map((c) => [c.owner, c.lane]),
      ),
      [
        ["t0", 3],
        ["t2", 1],
        ["t1", 0],
      ],
    );
    await p.waitForSelector(".boardReceipt", { timeout: 8500 });
    assert.match(await p.innerText(".irisTranscript"), /full test needs 3/);
    await act("openBoard:2");
    await at("work");
    assert.match(await p.innerText(".board"), /Sketch the first drop/);
    await p.waitForFunction(() => org().iris.finished, null, { timeout: 6000 });
    assert.match(await p.innerText(".board"), /Try a turn/);
    assert.match(await p.innerText(".irisReturn"), /First study ready/);
    console.log(
      "PASS one message activates the planned idea, protects other games, staffs three roles and progresses while viewing the board",
    );
    await p.locator(".irisReturn").click();
    await at("iris");
    await p.locator(".crewThread summary").click();
    assert.match(await p.innerText(".crewThread"), /Eli → Lena/);
    await act("iris:art");
    assert(
      await read(
        () => document.querySelector("#modal img").naturalWidth > 1000,
      ),
    );
    await act("close");
    const state = await read(() => JSON.stringify(projectPlan()));
    await act("iris:replay");
    await act("iris:later");
    assert.equal(await read(() => JSON.stringify(projectPlan())), state);
    await act("iris:letter");
    assert.match(await p.innerText(".irisTranscript"), /handwriting/);
    await act("iris:drift");
    await act("iris:team");
    assert.equal(await read(() => irisProject().board.cards.length), 8);
    await send("Let the shutters be blue.");
    assert.equal(
      await read(() => irisProject().board.cards.at(-1).accept),
      "Let the shutters be blue.",
    );
    await send("Publish the study");
    assert.equal(await read(() => irisProject().board.cards.length), 9);
    assert.equal(
      await read(() =>
        irisProject()
          .board.cards.filter((c) => c.studioStep)
          .every((c) => c.internal && !c.issue),
      ),
      true,
    );
    await p.reload();
    assert.match(await p.innerText(".irisTranscript"), /shutters/);
    assert.equal(await read(() => irisProject().board.cards.length), 9);
    assert.deepEqual(await free(), [1, 0, 0]);
    await go("projects/ventures");
    assert.equal(await read(() => org().iris), undefined);
    assert.equal(await p.locator('.rail a[href="#iris"]').count(), 0);
    console.log(
      "PASS direct review, art, replay without duplicate reservations, creative responses and cross-organization isolation",
    );
    await reset();
    await send("Just thinking aloud about a paper plane. Don’t start yet.");
    assert.deepEqual(await free(), [2, 2, 1]);
    assert.equal(await read(() => org().iris.launched), undefined);
    await send("Go ahead");
    await act("iris:later");
    assert.deepEqual(await free(), [1, 0, 0]);
    await p.reload();
    assert.match(await p.innerText(".irisTranscript"), /Go ahead/);
    await reset();
    await send("Something else entirely.");
    assert.deepEqual(await free(), [2, 2, 1]);
    await act("iris:resetDraft");
    await act("iris:send");
    await act("iris:later");
    assert.equal(await read(() => org().iris.finished), true);
    await reset();
    await read(() => {
      org().paused = true;
      redraw();
    });
    await act("iris:send");
    assert.deepEqual(await free(), [2, 2, 1]);
    assert.match(await p.innerText(".irisTranscript"), /Work is paused/);
    await act("pause");
    await act("iris:begin");
    assert.deepEqual(await free(), [1, 0, 0]);
    await reset();
    await read(() => {
      projectPlan().projects[1].days[2] = 4;
      redraw();
    });
    await act("iris:send");
    assert.match(await p.innerText(".irisTranscript"), /0 days free/);
    assert.deepEqual(await free(), [2, 2, 0]);
    console.log(
      "PASS exploratory idea, later go-ahead, unrelated input, pause, resumption and unavailable team",
    );
    await reset();
    await read(() => {
      const z = projectPlan();
      z.projects[2].name = "Kites";
      redraw();
    });
    await act("iris:send");
    assert.equal(await read(() => irisProject().name), "Paper skies");
    assert.equal(await read(() => org().iris.id), 3);
    assert.equal(await read(() => projectPlan().projects[2].name), "Kites");
    await act("iris:later");
    await reset();
    await read(() => {
      const p = projectPlan().projects[2];
      p.active = true;
      p.days = [1, 2, 0];
      p.board.cards[0].title = "Keep this work";
      org().person = "Jules";
      redraw();
    });
    await act("iris:send");
    await act("iris:later");
    assert.match(await p.innerText(".irisTranscript"), /Jules/);
    assert.equal(
      await read(() => irisProject().board.cards[0].title),
      "Keep this work",
    );
    assert.equal(await read(() => projectPlan().projects.length), 3);
    await reset();
    await act("iris:send");
    await act("openBoard:2");
    await at("work");
    await act("item:4");
    await p.selectOption("#lane", "2");
    await p.locator("#cardForm [type=submit]").click();
    await go("iris");
    await act("iris:later");
    assert.match(await p.innerText(".irisStop"), /board or team has changed/);
    assert.equal(await read(() => irisCard(irisProject(), "look").lane), 2);
    assert.equal(await read(() => irisProject().board.cards.length), 5);
    console.log(
      "PASS project creation, existing board edits, specialist replacement and no stale review after manual changes",
    );
    for (const width of [320, 390, 768, 1024, 1113, 1366]) {
      await p.setViewportSize({ width, height: width < 500 ? 844 : 920 });
      await reset();
      await fit();
      await act("iris:send");
      await fit();
      await act("iris:later");
      await fit();
      await p.waitForFunction(
        () => document.querySelector(".flightStudy img").naturalWidth > 0,
      );
      assert(
        await read(() => {
          const img = $(".flightStudy").getBoundingClientRect(),
            log = $(".irisTranscript").getBoundingClientRect();
          return img.top + 2 >= log.top && img.bottom - 2 <= log.bottom;
        }),
        "study fully visible at " + width,
      );
      await act("iris:drift");
      await fit();
      await act("openBoard:2");
      await at("work");
      await fit();
    }
    assert.deepEqual(requests, []);
    assert.deepEqual(errors, []);
    console.log(
      "PASS all phases across six widths, zero external requests or script errors",
    );
  } finally {
    await b.close();
  }
})();

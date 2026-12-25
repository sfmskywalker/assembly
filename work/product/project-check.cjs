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
  p.setDefaultTimeout(2800);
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
    sub = async (id) =>
      p
        .locator("#" + id + " [type=submit]")
        .first()
        .click(),
    sel = async (id, v) => p.selectOption("#" + id, v),
    read = async (fn) => p.evaluate(fn),
    fill = async (id, n, v) => p.fill("#" + id + " [name=" + n + "]", v),
    fit = async () =>
      assert.equal(
        await read(() => document.documentElement.scrollWidth),
        p.viewportSize().width,
      ),
    free = async () =>
      read(() => projectPlan().teams.map((t, i) => remainingDays(i)));
  try {
    await p.context().setOffline(true);
    await go("portfolio");
    await act("openPlan:1");
    await at("projects");
    assert.equal(await read(() => org().name), "Aegean Studio");
    assert.deepEqual(await free(), [2, 2, 1]);
    await act("teamUse:1");
    assert.match(await p.innerText("#modal"), /The harbour/);
    await act("close");
    await act("planEdit:2");
    assert(await p.isDisabled("#startPlan"));
    assert.match(await p.innerText("#capacityResult"), /3 days but has 2/);
    await p.click("#projectMaker [value=plan]");
    assert.deepEqual(await free(), [2, 2, 1]);
    await act("planEdit:2");
    await act("fitDays:1");
    assert(await p.isEnabled("#startPlan"));
    await p.click("#startPlan");
    assert.deepEqual(await free(), [1, 0, 1]);
    assert.deepEqual(
      await read(() => projectPlan().projects[0].days),
      [3, 2, 1],
    );
    console.log(
      "PASS shared capacity, planned work, constrained start and protected allocations",
    );
    await act("planTab:programs");
    await act("groupNew:program");
    await fill("groupMaker", "title", "Short games");
    await fill("groupMaker", "goal", "Make a set of small, complete games.");
    await sub("groupMaker");
    await act("showGroup:1");
    assert.equal(await p.inputValue("#groupFilter"), "1");
    assert.equal(await p.locator(".projectTile").count(), 0);
    await act("planTab:teams");
    await act("groupNew:team");
    await fill("groupMaker", "title", "Flight design");
    await sel("teamLead", "founder");
    await p.check("#groupMaker [name=distinct]");
    await sub("groupMaker");
    await act("planNew:3");
    assert.equal(await p.inputValue("#leadTeam"), "3");
    await fill("projectMaker", "title", "Night flight");
    await fill("projectMaker", "goal", "Reach the lighthouse at night.");
    await sel("program", "1");
    await p.click("#projectMaker [value=plan]");
    await p.reload();
    assert.deepEqual(await free(), [1, 0, 1, 3]);
    assert.equal(await read(() => projectPlan().projects[3].group), 1);
    await sel("groupFilter", "1");
    assert.equal(await p.locator(".projectTile").count(), 1);
    await act("openBoard:3");
    await at("work");
    assert.equal(await read(() => trackerMode()), "off");
    await act("newTask");
    await fill("newCard", "title", "Unique flight path");
    await fill("newCard", "accept", "Make the runway visible.");
    await sub("newCard");
    await act("item:1");
    assert(await p.isDisabled("#lane"));
    await act("close");
    await sel("activeProject", "0");
    assert(!(await p.innerText(".board")).includes("Unique flight path"));
    assert.equal(await read(() => trackerMode()), "sync");
    await sel("activeProject", "3");
    assert.match(await p.innerText(".board"), /Unique flight path/);
    await act("planEdit:3");
    await p.click("#startPlan");
    assert.deepEqual(await free(), [1, 0, 1, 2]);
    await act("item:1");
    await sel("lane", "1");
    await sub("cardForm");
    assert.equal(await read(() => cardBy(1).lane), 1);
    console.log(
      "PASS creation, program filter, lead, separate boards, backlog before start and reload",
    );
    await act("tracker");
    await sel("tracking", "sync");
    await sub("trackerForm");
    assert.equal(await read(() => trackerMode()), "sync");
    await act("newTask");
    await fill("newCard", "title", "Share flight work");
    await fill("newCard", "accept", "Only this project.");
    await p.check("#newCard [name=share]");
    await sub("newCard");
    assert.equal(await read(() => cardBy(2).issue), 1);
    await go("sources");
    assert.equal(await p.inputValue("#activeProject"), "3");
    await sel("activeProject", "1");
    assert.equal(await read(() => trackerMode()), "off");
    await go("work");
    assert.equal(await read(() => activeProject().name), "The harbour");
    await sel("activeProject", "3");
    assert.equal(await read(() => cardBy(2).issue), 1);
    await p.reload();
    assert.equal(await read(() => cardBy(1).lane), 1);
    await go("projects/ventures");
    assert.deepEqual(await free(), [2, 2, 2]);
    assert.equal(await read(() => projectPlan().projects.length), 3);
    await go("portfolio");
    await act("openPlan:1");
    await at("projects");
    await act("openBoard:3");
    await at("work");
    assert.equal(await read(() => activeProject().name), "Night flight");
    console.log(
      "PASS project-local tracking, switching organizations and returning to saved work",
    );
    await go("portfolio");
    await act("openPlan:0");
    await at("projects");
    await act("planNew:0");
    await fill("projectMaker", "title", "Importer");
    await fill("projectMaker", "goal", "Scope a migration guide");
    assert.equal(await p.inputValue("#program"), "none");
    assert.match(await p.innerText("#planningAdvice"), /Mira/);
    await p.screenshot({ path: "proof-delegate-1113.png" });
    await p.click("#startPlan");
    assert.deepEqual(await free(), [1, 2, 2]);
    assert.match(await p.innerText(".planPrimary"), /Scoping/);
    await act("planEdit:3");
    await sel("leadTeam", "1");
    await fill("projectMaker", "days0", "0");
    await fill("projectMaker", "days1", "1");
    await p.click("#startPlan");
    assert.match(
      await p.innerText("#projectMaker .planError"),
      /Reassign cards/,
    );
    await act("close");
    assert.deepEqual(await free(), [1, 2, 2]);
    console.log(
      "PASS changing the lead preserves the original assignment until a handoff",
    );
    await act("openBoard:3");
    await at("work");
    assert.equal(await read(() => cardBy(1).owner), "t0");
    assert(await read(() => cardBy(1).internal));
    assert.match(await p.innerText(".board"), /Scope Importer/);
    await go("portfolio");
    await act("openPlan:0");
    await at("projects");
    await act("planNew:0");
    await fill("projectMaker", "title", "Invoicing");
    await fill("projectMaker", "goal", "Review the billing model");
    await sel("leadTeam", "2");
    await p.click("#manualPlan summary");
    await p.waitForFunction(
      () =>
        document.querySelector("#startPlan").textContent === "Start project",
    );
    await fill("projectMaker", "days2", "2");
    await fill("projectMaker", "days1", "1");
    await p.click("#startPlan");
    assert.deepEqual(await free(), [1, 1, 0]);
    await act("teamUse:2");
    await act("planNew:2");
    assert(await p.isDisabled("#startPlan"));
    await act("close");
    await act("planEdit:0");
    await p.click("#startPlan");
    assert.deepEqual(await free(), [1, 1, 0]);
    await go("portfolio");
    await act("openOrgBoard:1-1");
    await at("work");
    assert.equal(await read(() => activeProject().name), "The harbour");
    await act("planEdit:1");
    await fill("projectMaker", "days1", "0");
    await p.click("#startPlan");
    assert.match(
      await p.innerText("#projectMaker .planError"),
      /Reassign cards/,
    );
    await act("close");
    await act("item:2");
    await sel("owner", "t2");
    await sub("cardForm");
    await act("planEdit:1");
    await fill("projectMaker", "days1", "0");
    await p.click("#startPlan");
    await p.reload();
    assert.equal(await read(() => cardBy(2).owner), "t2");
    assert.equal(await read(() => remainingDays(1)), 1);
    console.log(
      "PASS explicit reassignment frees the supporting team and retains the card",
    );
    console.log(
      "PASS delegate scoping only, optional manual allocation, full team, edit without double counting and direct board link",
    );
    for (const width of [390, 320]) {
      await p.setViewportSize({ width, height: 900 });
      await fit();
      await go("portfolio");
      await act("openPlan:1");
      await at("projects");
      await fit();
      await act("planNew:0");
      await fit();
      assert(
        await read(
          () =>
            document.getElementById("modal").scrollWidth <=
            document.getElementById("modal").clientWidth + 1,
        ),
      );
      await act("close");
      for (const t of ["teams", "programs", "projects"]) {
        await act("planTab:" + t);
        await fit();
      }
      await act("openBoard:1");
      await at("work");
      await fit();
    }
    assert.deepEqual(requests, []);
    assert.deepEqual(errors, []);
    console.log("PASS narrow layouts, no JS errors and zero network requests");
  } finally {
    await b.close();
  }
})();

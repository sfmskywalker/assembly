const { openBrowser, url } = require("../validation/probe.cjs"),
  assert = require("node:assert/strict");
(async () => {
  let b = await openBrowser(),
    p = await b.newPage({ viewport: { width: 1113, height: 1315 } }),
    errors = [],
    requests = [];
  p.on("pageerror", (err) => {
    errors.push(err.message);
    console.log(err.message);
  });
  p.on("request", (req) => {
    if (/^https?:/.test(req.url())) requests.push(req.url());
  });
  p.setDefaultTimeout(2300);
  const route = async (r) => {
      await p.evaluate((r) => {
        location.hash = r;
      }, r);
      await p.waitForFunction((r) => current === r.split("/")[0], r);
    },
    doIt = async (a) =>
      p
        .locator('[data-do="' + a + '"]:visible')
        .last()
        .click(),
    expect = async (t) =>
      assert((await p.locator("body").innerText()).includes(t), t),
    sel = async (k, v) => p.selectOption("#" + k, v),
    sub = async (k) => p.locator("#" + k + " [type=submit]").click(),
    get = async (fn) => p.evaluate(fn),
    width = async () =>
      assert.equal(
        await get(() => document.documentElement.scrollWidth),
        p.viewportSize().width,
      ),
    snap = async (tag) => p.screenshot({ path: "test-" + tag + ".png" });
  try {
    await p.context().setOffline(true);
    await p.goto(
      url("../../outputs/platform-walkthrough.html") + "#team/studio",
    );
    await p.evaluate(() => document.fonts.ready);
    await expect("Aegean Studio");
    assert.equal(await p.locator(".teamNode").count(), 4);
    await doIt("profile:a");
    await doIt("assigned:a");
    await p.waitForFunction(() => current === "work");
    assert.equal(await p.locator(".task").count(), 3);
    await sel("assignee", "all");
    await doIt("view:list");
    await expect("Build the hidden cave exit");
    await doIt("view:board");
    await p.locator('[data-task="1"]').dragTo(p.locator('[data-lane="1"]'));
    assert.equal(await get(() => cardBy(1).lane), 1);
    await doIt("github");
    assert.equal(await p.inputValue("#remote1"), "1");
    assert(
      !(await p.locator("#modal").innerText()).includes(
        "Plan the founder playthrough",
      ),
    );
    await sel("remote1", "3");
    await expect("Kept in Review");
    await snap("github");
    await doIt("backBoard");
    await expect("Acceptance pending");
    await doIt("item:1");
    await sel("lane", "3");
    await sub("cardForm");
    await expect("Record evidence");
    await p.fill("#evidenceLine input", "Iris verified both routes");
    await sub("cardForm");
    assert.equal(await get(() => cardBy(1).lane), 3);
    await p.reload();
    assert.equal(await get(() => cardBy(1).lane), 3);
    console.log(
      "PASS profile to board, filter, list, drag, simulated GitHub changes, privacy, acceptance evidence and reload",
    );
    await doIt("newTask");
    await p.fill("#newCard [name=title]", "Test the route");
    await p.fill("#newCard textarea", "Private acceptance note");
    assert(await p.isChecked("[name=share]"));
    await sub("newCard");
    await doIt("github");
    await expect("Test the route");
    assert(
      !(await p.locator("#modal").innerText()).includes(
        "Private acceptance note",
      ),
    );
    await doIt("tracker");
    await sel("tracking", "off");
    await sub("trackerForm");
    await expect("Showing the last known status");
    await doIt("item:3");
    assert(await p.locator("#lane").isDisabled());
    await doIt("close");
    await doIt("tracker");
    await sel("tracking", "read");
    await sub("trackerForm");
    await doIt("github");
    await sel("remote3", "3");
    await doIt("backBoard");
    await doIt("item:3");
    await sel("lane", "3");
    await p.fill("#evidenceLine input", "Reviewer confirms");
    await sub("cardForm");
    assert(await get(() => cardBy(3).reviewed));
    console.log(
      "PASS new development card, private notes, disconnect, read-only reconciliation",
    );
    await route("team");
    await doIt("people:list");
    assert.equal(await p.locator(".lineNode").count(), 4);
    await doIt("people:chart");
    await doIt("hire:lead");
    await p.fill("#specialist [name=cost]", "210");
    await expect("exceeds");
    await p.fill("#specialist [name=cost]", "90");
    await p.fill("#specialist [name=guidance]", "Keep the route open");
    await snap("proposal");
    await sub("specialist");
    await expect("Nika");
    assert.equal(await get(() => available()), 860);
    await snap("grown");
    await route("money");
    await expect("€860 available");
    await route("work");
    await expect("Check how reflected light");
    await route("team");
    await doIt("handover");
    await doIt("acceptWork");
    await expect("Jules");
    await route("work");
    await expect("Jules");
    console.log(
      "PASS agent autonomy, limit, reservation, added assignment and handover",
    );
    await route("team");
    await doIt("hire:founder");
    await sel("kind", "human");
    await expect("The founder can change the mandate");
    await doIt("close");
    await route("rules");
    await doIt("editMode");
    await p.check("input[value=ask]");
    await sub("changeMode");
    await route("team");
    await doIt("hire:founder");
    await sel("kind", "human");
    await p.fill("#specialist [name=role]", "Art reviewer");
    await p.fill("#specialist [name=job]", "Review the palette");
    await sub("specialist");
    await expect("Approve this assignment");
    await doIt("close");
    await route("decisions");
    await doIt("reviewSeat");
    await doIt("agreeSeat:approval");
    assert.equal(await get(() => available()), 770);
    await route("team");
    await doIt("profile:specialist2");
    await expect("None until the assignment");
    await doIt("join:specialist2");
    assert.equal(
      await get(
        () => room().cards.filter((c) => c.owner === "specialist2").length,
      ),
      1,
    );
    await snap("human");
    console.log(
      "PASS external boundary, approval, human acceptance and no early access",
    );
    await route("rules");
    await sel("scope", "private");
    await sub("rules");
    await route("team");
    await doIt("hire:founder");
    await sel("kind", "human");
    await expect("client prohibits external");
    await doIt("close");
    await doIt("staffing");
    await sel("agent", "approval");
    await sel("local", "consult");
    await sub("staffPolicy");
    await doIt("hire:founder");
    await p.fill("#specialist [name=role]", "Accessibility tester");
    await sub("specialist");
    await expect("Recommend proceeding");
    await doIt("dismissSeat");
    await route("portfolio");
    await doIt("org:0");
    await route("team");
    assert.equal(await get(() => available()), 420);
    assert.equal(await get(() => staffConfig().members.length), 0);
    console.log(
      "PASS client restriction, project override, consultation, decline and organization isolation",
    );
    await route("team/studio");
    for (let w of [320, 390, 768, 1113, 1366]) {
      await p.setViewportSize({ width: w, height: 970 });
      for (let r of ["team", "work", "rules", "money", "sources"]) {
        await route(r);
        await width();
        if (r === "team")
          for (let a of ["hire:founder", "staffing", "profile:specialist2"]) {
            await doIt(a);
            assert(
              await get(
                () =>
                  document.querySelector("dialog").scrollWidth <=
                  document.querySelector("dialog").clientWidth + 1,
              ),
              [w, r, a],
            );
            await doIt("close");
          }
        if (r === "work")
          for (let a of ["github", "tracker", "newTask", "item:1"]) {
            await doIt(a);
            assert(
              await get(
                () =>
                  document.querySelector("dialog").scrollWidth <=
                  document.querySelector("dialog").clientWidth + 1,
              ),
              [w, r, a],
            );
            await doIt("close");
          }
      }
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(requests, []);
    console.log("PASS expanded desktop and mobile layouts, no live requests");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

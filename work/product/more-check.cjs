const { openBrowser, url } = require("../validation/probe.cjs"),
  assert = require("node:assert/strict");
(async () => {
  let b = await openBrowser(),
    p = await b.newPage(),
    err = [];
  p.setDefaultTimeout(2500);
  p.on("pageerror", (e) => err.push(e.message));
  const click = (a) =>
      p
        .locator('[data-do="' + a + '"]:visible')
        .last()
        .click(),
    sub = (a) => p.locator("#" + a + " [type=submit]").click(),
    sel = (id, v) => p.selectOption("#" + id, v),
    go = async (r) => {
      await p.evaluate((r) => {
        location.hash = r;
      }, r);
      await p.waitForFunction((r) => current === r, r);
    };
  try {
    await p.context().setOffline(true);
    await p.goto(url("../../outputs/platform-walkthrough.html") + "#team");
    await click("staffing");
    await sel("human", "team");
    await sub("staffPolicy");
    await click("hire:founder");
    await sel("kind", "human");
    await sub("specialist");
    assert.equal(await p.evaluate(() => available()), 330);
    await click("profile:specialist1");
    await click("declineSeat:specialist1");
    assert.equal(await p.evaluate(() => available()), 420);
    await click("staffing");
    await sel("agent", "reserved");
    await sub("staffPolicy");
    await click("hire:lead");
    await sub("specialist");
    await sel("candidate", "Milo");
    await click("agreeSeat:reserved");
    assert.equal(await p.evaluate(() => staffConfig().members[0].name), "Milo");
    await go("money");
    await click("limit");
    assert.equal(await p.getAttribute("#changeLimit input", "min"), "270");
    await click("close");
    await go("work");
    await click("github");
    assert(
      !(await p.locator("#modal").innerText()).includes(
        "purchasing independence",
      ),
    );
    await click("close");
    await click("item:3");
    await sel("lane", "2");
    await sub("cardForm");
    await click("github");
    assert.equal(await p.inputValue("#remote3"), "2");
    await click("close");
    await go("rules");
    await sel("scope", "private");
    await sub("rules");
    await go("work");
    await click("github");
    assert(await p.locator("#remote3").isDisabled());
    assert.deepEqual(err, []);
    console.log(
      "PASS autonomous human invitation, decline releases funds, founder chooses candidate, protected minimum, private scope and two-way status",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

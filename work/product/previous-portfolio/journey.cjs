const { openBrowser, url } = require("../validation/probe.cjs"),
  assert = require("node:assert/strict");
(async () => {
  let b = await openBrowser(),
    p = await b.newPage({ viewport: { width: 1366, height: 940 } }),
    errors = [];
  p.setDefaultTimeout(2500);
  p.on("pageerror", (err) => {
    errors.push(err.message);
    console.log(err.message);
  });
  const route = async (r) => {
      await p.evaluate((r) => {
        location.hash = r;
      }, r);
      await p.waitForFunction((r) => current === r.split("/")[0], r);
    },
    at = async (r) => p.waitForFunction((r) => current === r, r),
    doIt = async (a) =>
      p
        .locator('[data-do="' + a + '"]:visible')
        .first()
        .click(),
    expect = async (t) =>
      assert((await p.locator("body").innerText()).includes(t), t),
    sel = async (k, v) => p.selectOption("#" + k, v),
    sub = async (k) => p.locator("#" + k + " [type=submit]").click();
  try {
    await p.context().setOffline(true);
    await p.goto(url("../../outputs/platform-walkthrough.html"));
    await p.evaluate(() => document.fonts.ready);
    await doIt("filter:Creative");
    assert.equal(await p.locator(".template").count(), 2);
    await p.fill("#find", "zzzzz");
    await expect("No templates match");
    await doIt("clearSearch");
    assert.equal(await p.locator(".template").count(), 6);
    await p.locator(".template").first().click();
    await at("template");
    await doIt("use");
    await at("signup");
    await sub("signup");
    await at("verify");
    await doIt("verified");
    await at("setup");
    await p.fill("[name=name]", "My own team");
    await sub("setup");
    await at("mandate");
    await p.fill("[name=cap]", "355");
    await sub("mandate");
    await at("review");
    await expect("€355");
    await doIt("activate");
    await at("brief");
    await expect("My own team");
    await expect("source is still off");
    await route("sources");
    await doIt("feed");
    await route("rules");
    await sel("scope", "private");
    await sel("projectRule", "team");
    await expect("No external sharing");
    await sub("rules");
    await p.reload();
    await expect("No external sharing");
    console.log(
      "PASS gallery, private setup, source consent, binding scope and reload",
    );
    await route("brief");
    await sel("scenario", "different");
    await expect("2 of 3");
    await route("portfolio");
    await doIt("org:2");
    await at("brief");
    await route("rules");
    assert.equal(await p.locator("#scope").inputValue(), "private");
    await route("portfolio");
    await doIt("org:0");
    await at("brief");
    await doIt("role:offer");
    await at("offer");
    await p.check("[name=authorized]");
    await sub("approve");
    await at("response");
    await expect("Conditional authorization recorded");
    await doIt("role:brief");
    await at("brief");
    await expect("3 of 3");
    await expect("provisional orders");
    await route("health");
    await doIt("hold");
    await sub("hold");
    await route("brief");
    await expect("Platform delivery hold");
    await doIt("role:offer");
    await at("offer");
    await doIt("respond:withdrawn");
    await at("response");
    await doIt("role:brief");
    await at("brief");
    await expect("2 of 3");
    await route("health");
    await doIt("hold");
    await sub("hold");
    console.log(
      "PASS independent workspace, buyer authorization, no premature acceptance, hold and withdrawal",
    );
    await route("brief");
    for (const [v, message] of Object.entries({
      lost: "expired",
      won: "Commission secured",
      uncertain: "unresolved",
      double: "duplicate excluded",
      reserved: "One decision for you",
    })) {
      await sel("scenario", v);
      await expect(message);
    }
    await route("decisions");
    await doIt("choice:team");
    await expect("No action needed");
    await route("team");
    await doIt("handover");
    await doIt("acceptWork");
    await expect("Jules");
    await route("release");
    await doIt("publish");
    await route("settings");
    await expect("1.0 active");
    await route("update");
    await doIt("adopt");
    await expect("Practice adopted");
    await route("safety");
    await doIt("readReceipt");
    await expect("Outcome unconfirmed");
    await route("audit");
    await expect("D-717");
    assert(!(await p.locator("body").innerText()).includes("Northbank"));
    console.log(
      "PASS cutoff, exception, handoff, template review, adoption, scoped support log",
    );
    await route("replay");
    await p.screenshot({ path: "replay.png" });
    await doIt("jumpStep:5");
    await expect("Do the buyers want");
    await sel("ending", "resolved");
    await doIt("play");
    await p.waitForFunction(() => !playing, undefined, { timeout: 8500 });
    await expect("The existing viewer solved it.");
    await sel("ending", "lost");
    await doIt("jumpStep:6");
    await expect("Only two buyers");
    await sel("ending", "reserved");
    await doIt("jumpStep:6");
    await expect("Only one question");
    await sel("ending", "won");
    await doIt("jumpStep:6");
    await expect("3 orders");
    console.log("PASS autonomous replay and 4 endings");
    await p.setViewportSize({ width: 320, height: 780 });
    await doIt("map");
    assert.equal(await p.locator("#modal .map a").count(), 37);
    await p.locator('#modal a[href="#brief"]').click();
    await at("brief");
    await doIt("ownerMenu");
    await p.locator('#modal a[href="#work"]').click();
    await at("work");
    await p.fill("#feedback textarea", "Check alternate versions");
    await sub("feedback");
    await expect("Check alternate versions");
    await doIt("reset");
    await doIt("confirmReset");
    await at("gallery");
    assert.equal(await p.evaluate(() => s.orgs.length), 2);
    assert.equal(errors.length, 0);
    console.log("PASS mobile map, menu, feedback and reset");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

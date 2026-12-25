const { openBrowser, url } = require("../validation/probe.cjs");
(async () => {
  let b = await openBrowser(),
    p = await b.newPage();
  p.on("pageerror", (err) => console.error(err.message));
  p.setDefaultTimeout(2500);
  const snap = async (label) => {
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: "proof-iris-" + label + ".png" });
  };
  const act = (a) =>
    p
      .locator('[data-do="' + a + '"]:visible')
      .first()
      .click();
  const go = async (r) => {
    await p.goto(url("../../outputs/platform-walkthrough.html") + "#" + r);
    await p.waitForFunction((r) => current === r.split("/")[0], r);
  };
  try {
    await p.context().setOffline(true);
    for (const [width, height] of [
      [1113, 1315],
      [390, 844],
      [1366, 920],
      [320, 760],
    ]) {
      await p.setViewportSize({ width, height });
      await go("iris");
      await p.evaluate(() => {
        s = init();
        irisReplay = 0;
        render();
      });
      await snap("open-" + width);
      await act("iris:send");
      await p.evaluate(() => {
        org().iris.launched = Date.now() - 6200;
        irisRedraw();
      });
      await snap("staff-" + width);
      await act("iris:later");
      await snap("study-" + width);
      await p.locator(".crewThread summary").click();
      await p.evaluate(() => {
        const l = $(".irisTranscript");
        l.scrollTop = l.scrollHeight;
      });
      await snap("notes-" + width);
      await act("iris:letter");
      await snap("reply-" + width);
      await act("openBoard:2");
      await p.waitForFunction(() => current === "work");
      await snap("board-" + width);
      console.log(
        width,
        await p.evaluate(() => [
          document.documentElement.scrollWidth,
          activeProject().name,
          room().cards.length,
        ]),
      );
    }
  } finally {
    await b.close();
  }
})();

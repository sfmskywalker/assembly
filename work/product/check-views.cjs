const { openBrowser, url } = require("../validation/probe.cjs");
(async () => {
  let b = await openBrowser(),
    p = await b.newPage();
  p.on("pageerror", (e) => console.log(e.message));
  try {
    await p.context().setOffline(true);
    await p.goto(url("../../outputs/platform-walkthrough.html") + "#portfolio");
    await p.evaluate(() => document.fonts.ready);
    for (let w of [1113, 390, 1366, 320]) {
      await p.setViewportSize({ width: w, height: w === 1113 ? 1315 : 1030 });
      for (let r of ["portfolio", "projects/studio", "projects/ventures"]) {
        await p.evaluate((r) => {
          history.replaceState(null, "", "#" + r);
          render();
        }, r);
        await p.screenshot({
          path: "proof-" + r.replace("/", "-") + "-" + w + ".png",
        });
        console.log(
          w,
          r,
          await p.evaluate(() => document.documentElement.scrollWidth),
        );
      }
    }
  } finally {
    await b.close();
  }
})();

const { openBrowser, url } = require("../validation/probe.cjs"),
  assert = require("node:assert/strict");
const routes =
  "gallery template ambition signup verify signin setup mandate review portfolio brief projects work obligations update replay opps case validation decisions round rules team money sources log settings offer response admin directory tenant users catalog release health safety audit iris".split(
    " ",
  );
(async () => {
  let b = await openBrowser(),
    p = await b.newPage(),
    out = [],
    problems = [],
    errors = [];
  p.setDefaultTimeout(2000);
  p.on("pageerror", (err) => {
    errors.push(err.message);
    if (errors.length < 4) console.log(err.message);
  });
  p.on("request", (req) => {
    if (/^https?:/.test(req.url())) out.push(req.url());
  });
  try {
    await p.context().setOffline(true);
    let doc = url("../../outputs/platform-walkthrough.html");
    await p.goto(doc);
    if (errors.length) throw Error("load issue");
    for (const w of [1366, 390, 320, 768, 1024]) {
      await p.setViewportSize({ width: w, height: w === 1366 ? 970 : 870 });
      for (const r of routes) {
        await p.evaluate((r) => {
          history.replaceState(null, "", "#" + r);
          render();
        }, r);
        await p.evaluate(() => document.fonts.ready);
        let result = await p.evaluate(() => [
          document.documentElement.scrollWidth,
          document.querySelector("h1")?.innerText,
          [...document.querySelectorAll("button,a,input,select,textarea")]
            .filter((a) => a.getBoundingClientRect().right > innerWidth + 1)
            .slice(0, 3)
            .map((a) => a.textContent.slice(0, 18)),
        ]);
        if (result[0] > w + 1 || !result[1])
          problems.push([w, r, result[0], result[2]]);
        if (
          [1366, 390].includes(w) &&
          [
            "gallery",
            "projects",
            "portfolio",
            "brief",
            "admin",
            "offer",
            "template",
            "mandate",
            "opps",
            "rules",
          ].includes(r)
        )
          await p.screenshot({
            path: r + "-" + w + ".png",
            fullPage: w === 390 && r === "brief",
          });
      }
      console.log(w, problems.filter((z) => z[0] === w).slice(0, 15));
    }
    console.log(
      "errors",
      errors.slice(0, 4),
      "offline requests",
      out.length,
      "screen checks",
      routes.length * 5,
    );
    assert(!problems.length && !errors.length && !out.length);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

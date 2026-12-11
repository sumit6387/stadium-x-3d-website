// QA capture: node scripts/qa.mjs <url> <outDir> [--headed] [--only=desktop,mobile] [--views=aerial,interior] [--full]
// Contract: window.__sceneReady, [data-view-btn] dock buttons, [data-stand] stand buttons.
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const flag = (k) => args.find((a) => a.startsWith(`--${k}`));
const [url, out = "docs/immersive-3d/qa/tmp"] = args.filter((a) => !a.startsWith("--"));
const only = flag("only")?.split("=")[1]?.split(",");
const views = flag("views")?.split("=")[1]?.split(",") ?? ["aerial", "interior", "top", "pitch", "north", "east", "south", "west"];
mkdirSync(out, { recursive: true });

const VP = {
  desktop: { viewport: { width: 1440, height: 900 } },
  tablet: { viewport: { width: 834, height: 1112 }, hasTouch: true },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({
  channel: "chrome",
  headless: !flag("headed"),
  args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"],
});
const report = {};

for (const [name, opts] of Object.entries(VP)) {
  if (only && !only.includes(name)) continue;
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  const r = (report[name] = { errors: [], warnings: [], failed: [] });
  page.on("console", (m) => (m.type() === "error" ? r.errors : m.type() === "warning" ? r.warnings : []).push(m.text()));
  page.on("pageerror", (e) => r.errors.push(String(e)));
  page.on("requestfailed", (q) => r.failed.push(`${q.failure()?.errorText} ${q.url()}`));
  const shot = (label) => page.screenshot({ path: path.join(out, `${name}-${label}.png`) });
  const t0 = Date.now();
  await page.goto(url, { waitUntil: "load", timeout: 90000 });
  await page.waitForFunction(() => window.__sceneReady === true, null, { timeout: 60000 }).catch(() => r.errors.push("never ready"));
  r.readyMs = Date.now() - t0;
  r.renderer = await page.evaluate(() => {
    const gl = document.querySelector("canvas")?.getContext("webgl2");
    const d = gl?.getExtension("WEBGL_debug_renderer_info");
    return d ? gl.getParameter(d.UNMASKED_RENDERER_WEBGL) : "n/a";
  });
  r.fps = await page.evaluate(() => new Promise((res) => {
    let n = 0; const t = performance.now();
    const f = () => (++n, performance.now() - t < 2000 ? requestAnimationFrame(f) : res(Math.round((n * 1000) / (performance.now() - t))));
    requestAnimationFrame(f);
  }));
  await wait(3500);
  r.renderInfo = await page.evaluate(() => window.__renderInfo?.());
  await shot("00-hero");
  if (name === "desktop") {
    // hover the west stand region for the tooltip
    await page.mouse.move(1010, 590, { steps: 4 }); await wait(900); await shot("01-hover");
    await page.mouse.move(10, 10);
  }
  if (flag("full")) {
    for (const [i, id] of ["matches", "features", "cta"].entries()) {
      await page.evaluate((id) => document.getElementById(id)?.scrollIntoView(), id);
      await wait(3200); await shot(`1${i}-${id}`);
    }
    await page.evaluate(() => window.scrollTo(0, 0)); await wait(1500);
  }
  await page.getByRole("button", { name: "Explore Stadium" }).first().click();
  await wait(3200); await shot("20-explore");
  for (const v of views) {
    const btn = page.locator(`[data-view-btn="${v}"]`);
    if (!(await btn.count())) continue;
    await btn.click(); await wait(3000); await shot(`3x-${v}`);
    if (["north", "west"].includes(v) && name !== "tablet") {
      await page.getByRole("button", { name: "View from this stand" }).click(); await wait(2800); await shot(`3x-${v}-seat`);
    }
  }
  await ctx.close();
}
await browser.close();
writeFileSync(path.join(out, "report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 1).slice(0, 3000));

import { createRequire } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const artifact = path.resolve(process.env.ARTIFACT || "dist");
const liveUrl = process.env.LIVE_URL;
const types = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".html": "text/html",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
};
const browser = await chromium.launch({ headless: true });
const failures = [];
async function check(name, run) {
  try {
    await run();
    console.log(`PASS ${name}`);
  } catch (error) {
    failures.push(name);
    console.error(`FAIL ${name}: ${error.message}`);
  }
}
try {
  const page = await browser.newPage({ viewport: { width: 1352, height: 717 } });
  if (!liveUrl)
    await page.route("**/*", (route) => {
      const pathname = decodeURIComponent(new URL(route.request().url()).pathname);
      const file = path.resolve(artifact, "." + (pathname === "/" ? "/index.html" : pathname));
      return route.fulfill(
        file.startsWith(artifact + "/") && existsSync(file)
          ? {
              status: 200,
              contentType: types[path.extname(file)] || "application/octet-stream",
              body: readFileSync(file),
            }
          : { status: 404, body: "Not found" },
      );
    });
  await page.goto(new URL("#inicio", liveUrl || "https://churrasgrill.vercel.app/").href, {
    waitUntil: "networkidle",
  });
  await page.waitForFunction(() => !document.documentElement.hasAttribute("data-brand-intro"));
  await check(
    "full-width page hides the browser scrollbar without disabling scrolling",
    async () => {
      assert.equal(
        await page.locator("html").evaluate((root) => getComputedStyle(root).scrollbarWidth),
        "none",
      );
      assert(
        await page
          .locator(".craft-site")
          .evaluate((element) => Math.abs(element.getBoundingClientRect().width - innerWidth) < 1),
      );
      await page.mouse.wheel(0, 120);
      await page.waitForTimeout(500);
      assert((await page.evaluate(() => scrollY)) > 0);
    },
  );
  await check(
    "a 125px Windows wheel step starts immediately and settles with inertia",
    async () => {
      const positions = await page.evaluate(async () => {
        scrollTo({ top: 0, behavior: "instant" });
        await new Promise((resolve) => setTimeout(resolve, 50));
        document.body.dispatchEvent(
          new WheelEvent("wheel", { deltaY: 125, cancelable: true, bubbles: true }),
        );
        await new Promise((resolve) => setTimeout(resolve, 45));
        const early = scrollY;
        await new Promise((resolve) => setTimeout(resolve, 900));
        return { early, final: scrollY };
      });
      assert(positions.early > 0 && positions.early < 125, JSON.stringify(positions));
      assert.equal(positions.final, 125);
    },
  );
  await check("precision trackpad and zoom gestures retain native scrolling", async () => {
    const prevented = await page.evaluate(() =>
      [{ deltaY: 5.25 }, { deltaY: 125, ctrlKey: true }, { deltaY: 100, deltaX: 10 }].map(
        (input) => {
          const event = new WheelEvent("wheel", { ...input, bubbles: true, cancelable: true });
          document.body.dispatchEvent(event);
          return event.defaultPrevented;
        },
      ),
    );
    assert.deepEqual(prevented, [false, false, false]);
  });
  await check(
    "the first photo keeps its dynamic opening and returns smoothly to its initial state",
    async () => {
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(150);
      const initial = await page
        .locator(".forge-hero__frame")
        .evaluate((element) => getComputedStyle(element).transform);
      await page.evaluate(() => scrollTo({ top: 230, behavior: "instant" }));
      await page.waitForTimeout(200);
      const changed = await page
        .locator(".forge-hero__frame")
        .evaluate((element) => getComputedStyle(element).transform);
      assert.notEqual(changed, initial);
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(200);
      assert.equal(
        await page
          .locator(".forge-hero__frame")
          .evaluate((element) => getComputedStyle(element).transform),
        initial,
      );
      assert(
        await page
          .locator(".forge-hero__frame img")
          .first()
          .evaluate((image) => image.complete && image.naturalWidth > 0),
      );
    },
  );
  await check("optional observer failure leaves the page usable", async () => {
    await page.addInitScript(() => {
      window.IntersectionObserver = undefined;
    });
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForFunction(() => !document.documentElement.hasAttribute("data-brand-intro"));
    assert(await page.locator(".forge-hero__frame").isVisible());
    assert(await page.locator("#orcamento").count());
  });
} finally {
  await browser.close();
}
if (failures.length) process.exitCode = 1;

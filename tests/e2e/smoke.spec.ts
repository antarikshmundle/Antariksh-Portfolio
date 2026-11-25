import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/** One page of each kind: the homepage, both indexes and one case study. */
const pages = [
  { path: "/", heading: /Antariksh/i },
  { path: "/projects", heading: /./ },
  { path: "/about", heading: /./ },
  { path: "/projects/pce-campus-navigator", heading: /PCE Campus Navigator/i },
];

const widths = [360, 390, 768, 1440];

for (const { path, heading } of pages) {
  test.describe(path, () => {
    test("loads with a heading and no console errors", async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
      page.on("pageerror", (error) => errors.push(error.message));

      const response = await page.goto(path, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1").first()).toHaveText(heading);
      await expect(page.locator("main#content")).toBeAttached();
      expect(errors).toEqual([]);
    });

    test("has no WCAG 2 A/AA axe violations", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path, { waitUntil: "networkidle" });
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      const summary = results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
      expect(summary).toEqual([]);
    });

    for (const width of widths) {
      test(`does not scroll sideways at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow).toBe(0);
      });
    }
  });
}

test("Reveal shows below-the-fold content once it scrolls into view", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/about", { waitUntil: "networkidle" });
  const hiddenCount = () =>
    page.evaluate(() => [...document.querySelectorAll<HTMLElement>("main div")].filter((el) => el.style.opacity === "0").length);
  // Blocks below the fold wait, hidden, for the reader to reach them...
  expect(await hiddenCount()).toBeGreaterThan(0);
  // ...and every one is shown, with its inline styles cleared, once scrolled past.
  for (let y = 0; y <= (await page.evaluate(() => document.body.scrollHeight)); y += 400) {
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(60);
  }
  await expect.poll(() => page.evaluate(() => document.querySelectorAll("main div[style*='opacity']").length)).toBe(0);
});

test("reduced motion: nothing is ever hidden", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about", { waitUntil: "networkidle" });
  const hidden = await page.evaluate(
    () => [...document.querySelectorAll<HTMLElement>("main div")].filter((el) => el.style.opacity === "0").length,
  );
  expect(hidden).toBe(0);
});

test("sitemap lists only public pages, and robots.txt points to it", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  expect(urls).toEqual(
    expect.arrayContaining(["/", "/about", "/projects", "/projects/pce-campus-navigator"]),
  );
  expect(urls).toHaveLength(10);
  for (const url of urls) expect(url).not.toMatch(/design-system|experiments|landing-pages|agriverse/);

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/Sitemap: https:\/\/[^\s]+\/sitemap\.xml/);
});

test("internal pages stay out of search", async ({ page, request }) => {
  for (const path of ["/design-system", "/experiments/kage"]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
  const header = (await request.get("/experiments/kage")).headers()["x-robots-tag"];
  expect(header).toMatch(/noindex/);
});

import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const PORT = Number(process.env.E2E_PORT || 3099);
const PROVIDED_BASE_URL = process.env.E2E_BASE_URL?.trim();
const BASE_URL = PROVIDED_BASE_URL || `http://127.0.0.1:${PORT}`;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForServer(url, timeoutMs = 30000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server still booting
    }
    await sleep(300);
  }
  throw new Error(`Timed out waiting for Next.js server at ${url}`);
}

function startLocalServer() {
  const nextBin = path.resolve("node_modules/next/dist/bin/next");
  return spawn(process.execPath, [nextBin, "start", "-p", String(PORT)], {
    stdio: "pipe",
    env: process.env,
  });
}

async function launchBrowser() {
  const winChrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  if (process.platform === "win32" && fs.existsSync(winChrome)) {
    return chromium.launch({ headless: true, executablePath: winChrome });
  }
  return chromium.launch({ headless: true });
}

async function run() {
  const serverProcess = PROVIDED_BASE_URL ? null : startLocalServer();

  try {
    await waitForServer(`${BASE_URL}/`);
    console.log(`[E2E] Server ready at ${BASE_URL}`);

    // 1. Security Headers, SEO Endpoints & Manifest
    const homeRes = await fetch(`${BASE_URL}/`);
    assert.equal(homeRes.status, 200);
    assert.equal(homeRes.headers.get("x-content-type-options"), "nosniff");
    assert.equal(homeRes.headers.get("x-frame-options"), "SAMEORIGIN");
    assert.equal(
      homeRes.headers.get("referrer-policy"),
      "strict-origin-when-cross-origin"
    );

    const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
    assert.equal(robotsRes.status, 200);
    const robotsTxt = await robotsRes.text();
    assert.match(robotsTxt, /Sitemap:/i);

    const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`);
    assert.equal(sitemapRes.status, 200);
    const sitemapXml = await sitemapRes.text();
    assert.match(sitemapXml, /\/produk</);
    assert.match(sitemapXml, /\/peringkat</);
    assert.match(sitemapXml, /\/berita\/cmqnhwjwz000dp8evb9e8jajx</);

    const manifestRes = await fetch(`${BASE_URL}/manifest.webmanifest`);
    assert.equal(manifestRes.status, 200);
    const manifestJson = await manifestRes.json();
    assert.equal(manifestJson.theme_color, "#061812");

    // 2. Browser Verification (Desktop & Mobile)
    const browser = await launchBrowser();
    const errors = [];

    try {
      const desktopCtx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
      });
      const page = await desktopCtx.newPage();
      let expecting404 = false;
      page.on("console", (msg) => {
        if (msg.type() === "error") {
          if (expecting404 && msg.text().includes("404 (Not Found)")) return;
          errors.push(`console.error: ${msg.text()}`);
        }
      });
      page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));

      const routes = [
        "/",
        "/produk",
        "/berita",
        "/berita/cmqnhwjwz000dp8evb9e8jajx",
        "/peringkat",
        "/kemitraan",
        "/tentang",
      ];

      for (const route of routes) {
        await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
        const check = await page.evaluate(() => {
          const overflowX =
            document.documentElement.scrollWidth > window.innerWidth + 1;
          const brokenImgs = Array.from(document.querySelectorAll("img"))
            .filter((img) => img.complete && img.naturalWidth === 0)
            .map((img) => img.getAttribute("src"));
          const canonical = document
            .querySelector('link[rel="canonical"]')
            ?.getAttribute("href");
          return { overflowX, brokenImgs, canonical };
        });
        assert.equal(check.overflowX, false, `Desktop overflow on ${route}`);
        assert.deepEqual(
          check.brokenImgs,
          [],
          `Broken images on ${route}: ${check.brokenImgs.join(", ")}`
        );
        assert.ok(check.canonical, `Missing canonical link on ${route}`);
      }

      // Custom 404 check
      expecting404 = true;
      const notFoundRes = await page.goto(`${BASE_URL}/halaman-tidak-ditemukan`, {
        waitUntil: "networkidle",
      });
      expecting404 = false;
      assert.equal(notFoundRes?.status(), 404);
      const notFoundText = await page.locator("h1").textContent();
      assert.match(notFoundText ?? "", /Halaman Tidak Ditemukan/);

      // Home interactive checks
      await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });

      // Hero fullwidth + auto-slide check (Konsep 1 motion slider, 5000ms interval)
      const heroBox = await page.locator('#beranda [role="region"]').boundingBox();
      assert.equal(heroBox?.x, 0);
      assert.equal(heroBox?.width, 1440);

      const track = page.locator('[data-testid="hero-slider-track"]');
      assert.equal(await track.getAttribute("data-active-index"), "0");
      await page.waitForTimeout(5400);
      assert.equal(await track.getAttribute("data-active-index"), "1");

      // Next / Prev arrows (desktop Chapter Dock)
      await page.locator('button[aria-label="Slide berikutnya"]:visible').click();
      await page.waitForTimeout(750);
      assert.equal(await track.getAttribute("data-active-index"), "2");

      await page.locator('button[aria-label="Slide sebelumnya"]:visible').click();
      await page.waitForTimeout(750);
      assert.equal(await track.getAttribute("data-active-index"), "1");

      // YouTube click-to-load facade check
      assert.equal(
        await page.locator('iframe[src*="youtube.com"]').count(),
        0
      );
      const ytBtn = page.locator('[data-testid="youtube-facade-play"]');
      await ytBtn.scrollIntoViewIfNeeded();
      await ytBtn.click();
      await page.waitForTimeout(250);
      assert.equal(
        await page.locator('iframe[src*="youtube.com/embed/"]').count(),
        1
      );

      // Conversion tracking + Floating WA + Back to Top
      await page.evaluate(() => {
        window.__e2eEvents = [];
        window.addEventListener("naturaseven:conversion", (e) => {
          window.__e2eEvents.push(e.detail);
        });
        document.querySelectorAll('a[target="_blank"]').forEach((el) => {
          el.addEventListener("click", (ev) => ev.preventDefault());
        });
      });

      await page.locator('[data-testid="floating-whatsapp"]').click();
      const events = await page.evaluate(() => window.__e2eEvents);
      assert.ok(
        events.some(
          (ev) => ev.event === "whatsapp_click" && ev.location === "floating_wa"
        ),
        "Expected floating_wa conversion event"
      );

      await page.evaluate(() => window.scrollTo(0, 1200));
      await page.waitForTimeout(350);
      const backToTop = page.locator('[data-testid="back-to-top"]');
      assert.equal(await backToTop.getAttribute("aria-hidden"), "false");
      await backToTop.click();
      await page.waitForTimeout(900);
      const scrollAfter = await page.evaluate(() => window.scrollY);
      assert.ok(scrollAfter <= 5, `Expected scrollY <= 5, got ${scrollAfter}`);

      // Mobile Viewport checks (390x844)
      const mobileCtx = await browser.newContext({
        viewport: { width: 390, height: 844 },
      });
      const mobilePage = await mobileCtx.newPage();
      mobilePage.on("pageerror", (err) =>
        errors.push(`mobile pageerror: ${err.message}`)
      );

      for (const route of routes) {
        await mobilePage.goto(`${BASE_URL}${route}`, {
          waitUntil: "networkidle",
        });
        const overflowX = await mobilePage.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 1
        );
        assert.equal(overflowX, false, `Mobile overflow on ${route}`);
      }

      // Mobile floating actions vs sticky purchase bar separation
      await mobilePage.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
      await mobilePage.evaluate(() => window.scrollTo(0, 900));
      await mobilePage.waitForTimeout(450);

      const waBox = await mobilePage
        .locator('[data-testid="floating-whatsapp"]')
        .boundingBox();
      const topBox = await mobilePage
        .locator('[data-testid="back-to-top"]')
        .boundingBox();
      const stickyBox = await mobilePage
        .locator('[data-slot="mobile-sticky-cta"]')
        .boundingBox();

      assert.ok(waBox && topBox && stickyBox);
      assert.ok(
        waBox.y + waBox.height < stickyBox.y,
        "Floating WA overlaps mobile sticky CTA"
      );
      assert.ok(
        topBox.y + topBox.height < stickyBox.y,
        "Back-to-top overlaps mobile sticky CTA"
      );

      assert.deepEqual(errors, [], `Browser errors: ${errors.join(" | ")}`);
      console.log("[E2E] ALL CHECKS PASSED SUCCESSFULLY");
    } finally {
      await browser.close();
    }
  } finally {
    if (serverProcess) {
      serverProcess.kill();
    }
  }
}

run().catch((err) => {
  console.error("[E2E] FAILED:", err);
  process.exit(1);
});

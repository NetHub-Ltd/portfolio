import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const baseUrl = process.env.PORTFOLIO_BASE_URL ?? "http://127.0.0.1:4173";
const screenshotDir =
  process.env.PORTFOLIO_SCREENSHOT_DIR ??
  path.join("test-results", "visual-smoke");

const viewports = [
  { width: 1366, height: 768 },
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
  { width: 360, height: 740 },
];

const heroCtas = [
  {
    selector: 'main section:first-of-type a[href="/work/"]',
    label: "Explore selected work",
  },
  {
    selector: 'main section:first-of-type a[href="mailto:hello@nethub.co.ke"]',
    label: "Start a conversation",
  },
];

const secondaryRoutes = [
  "/work/",
  "/work/netpay/",
  "/work/nethub/",
  "/work/tawala/",
  "/capabilities/",
  "/about/",
  "/contact/",
];

const routeAuditViewports = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
];

const failures = [];

function safeFileName(label) {
  return `${label.replace(/[^a-z0-9-]+/gi, "-").toLowerCase()}.png`;
}

async function capture(page, label) {
  fs.mkdirSync(screenshotDir, { recursive: true });
  const file = path.join(screenshotDir, safeFileName(label));
  await page.screenshot({ path: file });
  return file;
}

async function recordFailure(page, label, message) {
  failures.push(`${label}: ${message}`);
  const file = await capture(page, `fail-${label}`);
  process.stderr.write(`FAIL ${label}: ${message} (screenshot: ${file})\n`);
}

async function visibleControlStyles(page, index) {
  return page.evaluate((controlIndex) => {
    const el = document.querySelectorAll("a[href], summary")[controlIndex];
    if (!el) return null;
    const cs = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    if (
      cs.display === "none" ||
      cs.visibility === "hidden" ||
      Number(cs.opacity) === 0 ||
      rect.width === 0 ||
      rect.height === 0
    ) {
      return null;
    }

    const parse = (value) => {
      const match = value.match(/rgba?\(([^)]+)\)/);
      if (!match) return null;
      const parts = match[1]
        .split(/[,\s/]+/)
        .filter(Boolean)
        .map(Number);
      if (parts.length < 3 || parts.some(Number.isNaN)) return null;
      return {
        r: parts[0],
        g: parts[1],
        b: parts[2],
        a: parts.length > 3 ? parts[3] : 1,
      };
    };

    const blend = (fg, bg) => ({
      r: fg.r * fg.a + bg.r * (1 - fg.a),
      g: fg.g * fg.a + bg.g * (1 - fg.a),
      b: fg.b * fg.a + bg.b * (1 - fg.a),
    });

    // Composite semi-transparent ancestor backgrounds to get the real backdrop.
    const layers = [];
    let node = el;
    while (node && node.nodeType === Node.ELEMENT_NODE) {
      const color = parse(getComputedStyle(node).backgroundColor);
      if (color && color.a > 0) layers.push(color);
      node = node.parentElement;
    }
    let background = { r: 255, g: 255, b: 255 };
    for (let i = layers.length - 1; i >= 0; i -= 1) {
      background = blend(layers[i], background);
    }

    const textColor = parse(cs.color);
    const effectiveText = textColor ? blend(textColor, background) : background;
    const channel = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    const lum = (c) =>
      0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b);
    const l1 = lum(effectiveText);
    const l2 = lum(background);
    const contrast = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

    return {
      text: el.textContent.replace(/\s+/g, " ").trim().slice(0, 60),
      color: cs.color,
      opacity: cs.opacity,
      background: `rgb(${Math.round(background.r)}, ${Math.round(background.g)}, ${Math.round(background.b)})`,
      contrast: Number(contrast.toFixed(2)),
      outlineStyle: cs.outlineStyle,
      outlineWidth: cs.outlineWidth,
    };
  }, index);
}

async function auditControlState(page, index, label, state) {
  const styles = await visibleControlStyles(page, index);
  if (!styles) return;
  if (styles.opacity === "0" || styles.contrast < 4.5) {
    await recordFailure(
      page,
      `${label} ${state} "${styles.text}"`,
      `Unreadable label: color ${styles.color} on ${styles.background}, contrast ${styles.contrast}:1`,
    );
  }
  return styles;
}

const browser = await chromium.launch({
  headless: true,
  ...(process.env.PORTFOLIO_CHROMIUM_EXECUTABLE
    ? { executablePath: process.env.PORTFOLIO_CHROMIUM_EXECUTABLE }
    : {}),
});

try {
  for (const viewport of viewports) {
    const label = `${viewport.width}x${viewport.height}`;
    const failureCountBefore = failures.length;
    const context = await browser.newContext({
      viewport,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await capture(page, `viewport-${label}`);

    const headerBottom = await page
      .locator("header")
      .evaluate((el) => el.getBoundingClientRect().bottom);

    for (const cta of heroCtas) {
      const locator = page.locator(cta.selector);
      const box = await locator.boundingBox();
      const checkLabel = `${label} hero CTA "${cta.label}"`;

      if (
        !(await locator.isVisible()) ||
        !(await locator.isEnabled()) ||
        !box
      ) {
        await recordFailure(
          page,
          checkLabel,
          "CTA is not visible, enabled, or sized",
        );
        continue;
      }
      const actualText = (await locator.textContent())
        ?.replace(/\s+/g, " ")
        .trim();
      if (!actualText?.startsWith(cta.label)) {
        await recordFailure(
          page,
          checkLabel,
          `Unexpected CTA label "${actualText}"`,
        );
      }
      if (box.y < headerBottom) {
        await recordFailure(
          page,
          checkLabel,
          `CTA overlaps sticky header (top ${box.y.toFixed(1)} < header bottom ${headerBottom.toFixed(1)})`,
        );
      }
      if (box.y + box.height > viewport.height) {
        await recordFailure(
          page,
          checkLabel,
          `CTA is below the fold (bottom ${(box.y + box.height).toFixed(1)} > ${viewport.height})`,
        );
      }
      if (box.x < 0 || box.x + box.width > viewport.width) {
        await recordFailure(page, checkLabel, "CTA is clipped horizontally");
      }

      const painted = await locator.evaluate((el) => {
        const rect = el.getBoundingClientRect();
        const hit = document.elementFromPoint(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
        );
        const range = document.createRange();
        range.selectNodeContents(el);
        const textRect = range.getBoundingClientRect();
        return {
          unobstructed: hit === el || el.contains(hit),
          labelWithinViewport:
            textRect.width > 0 &&
            textRect.height > 0 &&
            textRect.top >= 0 &&
            textRect.bottom <= window.innerHeight &&
            textRect.left >= 0 &&
            textRect.right <= window.innerWidth,
        };
      });
      if (!painted.unobstructed) {
        await recordFailure(
          page,
          checkLabel,
          "CTA is obstructed by another element",
        );
      }
      if (!painted.labelWithinViewport) {
        await recordFailure(
          page,
          checkLabel,
          "CTA label is not fully rendered inside the viewport",
        );
      }
    }

    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      )
    ) {
      await recordFailure(
        page,
        `${label} layout`,
        "Horizontal overflow detected",
      );
    }

    const isInViewport = (locator) =>
      locator.evaluate((el) => {
        const r = el.getBoundingClientRect();
        return (
          r.width > 0 &&
          r.height > 0 &&
          r.right > 0 &&
          r.left < window.innerWidth &&
          r.bottom > 0 &&
          r.top < window.innerHeight
        );
      });

    const controlCount = await page.locator("a[href], summary").count();
    for (let index = 0; index < controlCount; index += 1) {
      const locator = page.locator("a[href], summary").nth(index);
      if (!(await locator.isVisible())) continue;

      await auditControlState(page, index, label, "default");
      // Off-viewport elements (such as the hidden skip link) cannot be hovered
      // until keyboard focus brings them on screen; their contrast is checked then.
      if (!(await isInViewport(locator))) continue;
      await locator.evaluate((el) => el.scrollIntoView({ block: "center" }));
      try {
        await locator.hover({ timeout: 5000 });
      } catch {
        // Controls obscured by sticky UI (for example anchors under the header)
        // are still audited in default/focus states; skip the hover interaction.
        await page.mouse.move(0, 0);
        continue;
      }
      await auditControlState(page, index, label, "hover");
      await page.mouse.down();
      await auditControlState(page, index, label, "pressed");
      await page.mouse.up();
      await page.mouse.move(0, 0);
    }

    // Open the mobile menu and audit its links where the trigger is visible.
    const menuTrigger = page.locator(
      'summary[aria-label="Open site navigation"]',
    );
    if (await menuTrigger.isVisible()) {
      await menuTrigger.click();
      const openCount = await page.locator("a[href], summary").count();
      for (let index = 0; index < openCount; index += 1) {
        const locator = page.locator("a[href], summary").nth(index);
        if (!(await locator.isVisible()) || !(await isInViewport(locator))) {
          continue;
        }
        await auditControlState(page, index, label, "nav-open default");
        await locator.evaluate((el) => el.scrollIntoView({ block: "center" }));
        try {
          await locator.hover({ timeout: 5000 });
        } catch {
          await page.mouse.move(0, 0);
          continue;
        }
        await auditControlState(page, index, label, "nav-open hover");
        await page.mouse.move(0, 0);
      }
      await menuTrigger.click();
    }

    // Keyboard focus-visible check: tab through controls and verify a visible focus indicator.
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    let focusedCount = 0;
    for (let i = 0; i < controlCount + 4; i += 1) {
      await page.keyboard.press("Tab");
      const active = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        return {
          index: Array.from(
            document.querySelectorAll("a[href], summary"),
          ).indexOf(el),
          outlineStyle: getComputedStyle(el).outlineStyle,
          outlineWidth: getComputedStyle(el).outlineWidth,
          text: el.textContent?.replace(/\s+/g, " ").trim().slice(0, 60) ?? "",
        };
      });
      if (!active) break;
      if (active.index >= 0) {
        focusedCount += 1;
        if (active.outlineStyle === "none" || active.outlineWidth === "0px") {
          await recordFailure(
            page,
            `${label} focus-visible "${active.text}"`,
            "No visible focus outline",
          );
        }
        await auditControlState(page, active.index, label, "focus");
      }
    }
    if (focusedCount < 3) {
      await recordFailure(
        page,
        `${label} keyboard focus`,
        `Only reached ${focusedCount} controls`,
      );
    }

    // High-contrast / forced-colors readability for the primary CTA.
    await page.emulateMedia({ forcedColors: "active" });
    await auditControlState(
      page,
      await page
        .locator(heroCtas[0].selector)
        .evaluate((el) =>
          Array.from(document.querySelectorAll("a[href], summary")).indexOf(el),
        ),
      label,
      "forced-colors",
    );

    if (failures.length === failureCountBefore) {
      process.stdout.write(
        `PASS visual checks: ${label} (CTA + ${controlCount} controls + keyboard + forced-colors)\n`,
      );
    }
    await context.close();
  }

  // Audit every additional static route for overflow, heading structure and
  // readable control labels at desktop and mobile widths.
  for (const route of secondaryRoutes) {
    for (const viewport of routeAuditViewports) {
      const label = `${route} ${viewport.width}x${viewport.height}`;
      const failureCountBefore = failures.length;
      const context = await browser.newContext({
        viewport,
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      const response = await page.goto(`${baseUrl}${route}`, {
        waitUntil: "networkidle",
      });
      if (!response || response.status() !== 200) {
        await recordFailure(page, label, `Unexpected HTTP status ${response?.status() ?? "none"}`);
        await context.close();
        continue;
      }

      const headingCount = await page.locator("main h1").count();
      if (headingCount !== 1) {
        await recordFailure(page, label, `Expected 1 main h1, found ${headingCount}`);
      }
      if (
        await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        )
      ) {
        await recordFailure(page, label, "Horizontal overflow detected");
      }

      const controlCount = await page.locator("a[href], summary").count();
      for (let index = 0; index < controlCount; index += 1) {
        const locator = page.locator("a[href], summary").nth(index);
        if (!(await locator.isVisible())) continue;
        await auditControlState(page, index, label, "default");
      }

      if (failures.length === failureCountBefore) {
        const slug = route.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
        await capture(page, `route-${slug || "home"}-${viewport.width}x${viewport.height}`);
        process.stdout.write(
          `PASS route checks: ${label} (${controlCount} controls + layout)\n`,
        );
      }
      await context.close();
    }
  }
} finally {
  await browser.close();
}

if (failures.length > 0) {
  process.stderr.write(`\n${failures.length} visual check(s) failed.\n`);
  process.exitCode = 1;
} else {
  process.stdout.write(
    `\nAll visual checks passed. Screenshots: ${screenshotDir}\n`,
  );
}

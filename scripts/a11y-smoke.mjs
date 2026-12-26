import AxeBuilder from "@axe-core/playwright";
import { chromium } from "@playwright/test";

const baseUrl = process.env.PORTFOLIO_BASE_URL ?? "http://127.0.0.1:4173";
const routes = [
  "/",
  "/work/",
  "/work/netpay/",
  "/work/nethub/",
  "/work/tawala/",
  "/capabilities/",
  "/about/",
  "/contact/",
];
const browser = await chromium.launch({
  headless: true,
  ...(process.env.PORTFOLIO_CHROMIUM_EXECUTABLE
    ? { executablePath: process.env.PORTFOLIO_CHROMIUM_EXECUTABLE }
    : {}),
});
const failures = [];

async function audit(page, label) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
    .analyze();

  if (results.violations.length > 0) {
    failures.push({ label, violations: results.violations });
  } else {
    process.stdout.write(`PASS accessibility: ${label}\n`);
  }
}

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();

  for (const route of routes) {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
    await audit(page, `desktop ${route}`);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
    await audit(page, `mobile ${route} with navigation closed`);

    await page.locator('summary[aria-label="Open site navigation"]').click();
    await audit(page, `mobile ${route} with navigation open`);
  }
} finally {
  await browser.close();
}

if (failures.length > 0) {
  for (const failure of failures) {
    process.stderr.write(`\nFAIL accessibility: ${failure.label}\n`);
    for (const violation of failure.violations) {
      process.stderr.write(
        `- [${violation.impact ?? "unknown"}] ${violation.id}: ${violation.help}\n`,
      );
      for (const node of violation.nodes) {
        process.stderr.write(`  ${node.target.join(", ")}\n`);
      }
    }
  }
  process.exitCode = 1;
}

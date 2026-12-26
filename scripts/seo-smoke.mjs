const baseUrl = process.env.PORTFOLIO_BASE_URL ?? "http://127.0.0.1:4173";
const siteUrl = "https://davie.nethub.co.ke";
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

const failures = [];

function check(condition, message) {
  if (!condition) {
    failures.push(message);
    process.stderr.write(`FAIL ${message}\n`);
  }
}

function attr(html, pattern) {
  return html.match(pattern)?.[1] ?? null;
}

async function fetchText(path) {
  const response = await fetch(`${baseUrl}${path}`);
  if (response.status !== 200) {
    check(false, `${path} returned HTTP ${response.status}`);
    return "";
  }
  return response.text();
}

const seenTitles = new Set();
const seenDescriptions = new Set();

for (const route of routes) {
  const html = await fetchText(route);
  if (!html) continue;

  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1] ?? null;
  const description = attr(
    html,
    /<meta[^>]+name="description"[^>]+content="([^"]+)"/i,
  ) ?? attr(html, /<meta[^>]+content="([^"]+)"[^>]+name="description"/i);
  const canonical = attr(
    html,
    /<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i,
  ) ?? attr(html, /<link[^>]+href="([^"]+)"[^>]+rel="canonical"/i);
  const ogTitle = attr(
    html,
    /<meta[^>]+property="og:title"[^>]+content="([^"]+)"/i,
  );
  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  const jsonLd = html.match(
    /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i,
  )?.[1] ?? null;

  check(Boolean(title), `${route} missing <title>`);
  check(Boolean(description), `${route} missing meta description`);
  check(canonical === `${siteUrl}${route}`, `${route} canonical "${canonical}" !== "${siteUrl}${route}"`);
  check(Boolean(ogTitle), `${route} missing og:title`);
  check(h1Count === 1, `${route} expected 1 h1, found ${h1Count}`);
  check(!/noindex/i.test(html), `${route} contains noindex`);

  if (title) {
    check(!seenTitles.has(title), `${route} duplicates title "${title}"`);
    seenTitles.add(title);
  }
  if (description) {
    check(
      !seenDescriptions.has(description),
      `${route} duplicates meta description`,
    );
    seenDescriptions.add(description);
  }

  let schema = null;
  if (jsonLd) {
    try {
      schema = JSON.parse(jsonLd);
    } catch {
      check(false, `${route} invalid JSON-LD`);
    }
  } else {
    check(false, `${route} missing JSON-LD`);
  }
  if (schema) {
    check(schema["@type"] === "Person", `${route} Person schema missing`);
    check(
      schema.telephone === "+254783202527",
      `${route} Person.telephone mismatch`,
    );
    check(
      schema.email === "hello@nethub.co.ke",
      `${route} Person.email mismatch`,
    );
    check(
      Array.isArray(schema.sameAs) &&
        schema.sameAs.includes("https://github.com/daviekaranja"),
      `${route} Person.sameAs missing verified GitHub profile`,
    );
  }
}

const sitemap = await fetchText("/sitemap.xml");
if (sitemap) {
  const locs = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
  const expected = routes.map((route) => `${siteUrl}${route}`);
  check(
    locs.length === expected.length && expected.every((url) => locs.includes(url)),
    `sitemap.xml URLs mismatch: ${JSON.stringify(locs)}`,
  );
}

const robots = await fetchText("/robots.txt");
if (robots) {
  check(robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`), "robots.txt missing sitemap directive");
  check(/Allow:\s*\//i.test(robots), "robots.txt missing Allow: /");
  check(!/Disallow:\s*\/[^ ]/i.test(robots), "robots.txt unexpectedly disallows routes");
}

const ogResponse = await fetch(`${baseUrl}/opengraph-image`);
check(ogResponse.status === 200, `/opengraph-image returned HTTP ${ogResponse.status}`);
if (ogResponse.status === 200) {
  const bytes = (await ogResponse.arrayBuffer()).byteLength;
  check(bytes > 0, "/opengraph-image returned empty body");
}

const contactHtml = await fetchText("/contact/");
if (contactHtml) {
  check(contactHtml.includes("0783202527"), "/contact/ missing visible phone display");
  check(contactHtml.includes('href="tel:+254783202527"'), "/contact/ missing tel: link");
  check(
    contactHtml.includes(
      'href="https://wa.me/254783202527?text=Hello%20Davie%2C%20I%20would%20like%20to%20start%20a%20conversation."',
    ),
    "/contact/ missing WhatsApp link with neutral prefilled message",
  );
  check(contactHtml.includes('href="mailto:hello@nethub.co.ke"'), "/contact/ missing mailto: link");
}

if (failures.length > 0) {
  process.stderr.write(`\n${failures.length} SEO check(s) failed.\n`);
  process.exitCode = 1;
} else {
  process.stdout.write(
    `PASS SEO checks: ${routes.length} routes, sitemap, robots, JSON-LD, contact channels, OG image\n`,
  );
}

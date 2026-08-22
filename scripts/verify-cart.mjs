import puppeteer from "puppeteer";
import { writeFileSync } from "node:fs";

const BASE = process.env.BASE ?? "http://localhost:3600";
const SHOT = "/tmp/opencode/test-shot.png";

// Minimal valid 1x1 PNG used as the payment screenshot
writeFileSync(
  SHOT,
  Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
    "base64",
  ),
);

const viewports = [
  { w: 360, h: 740, name: "Small Android" },
  { w: 390, h: 844, name: "iPhone 14/15" },
  { w: 414, h: 896, name: "iPhone Plus" },
  { w: 768, h: 1024, name: "iPad portrait" },
  { w: 1280, h: 800, name: "Desktop" },
];

const SHARE_STUB = `
  window.__shareCalls = [];
  window.__shareAbort = false;
  window.__shareSupport = "yes";
  window.__waUrls = [];
  const origOpen = window.open.bind(window);
  window.open = (u, t, f) => {
    window.__waUrls.push(String(u ?? ""));
    return origOpen(u ?? "about:blank", t ?? "_blank", f);
  };
  Object.defineProperty(navigator, "canShare", {
    value: (d) =>
      !!(d && d.files && d.files.length) && window.__shareSupport === "yes",
    configurable: true,
  });
  Object.defineProperty(navigator, "share", {
    value: async (data) => {
      if (window.__shareSupport !== "yes") throw new Error("unsupported");
      if (window.__shareAbort) {
        const e = new Error("aborted");
        e.name = "AbortError";
        throw e;
      }
      window.__shareCalls.push({
        files: data.files ? data.files.length : 0,
        type: data.files && data.files[0] ? data.files[0].type : "",
        text: data.text || "",
      });
    },
    configurable: true,
  });
`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Click the first Add button reliably: bring it to mid-viewport, verify
// nothing overlays it, confirm the cart badge incremented.
async function addFirstItem(page) {
  let prev = await page.evaluate(() => {
    const label = document
      .querySelector('button[aria-label^="Open your order"]')
      ?.getAttribute("aria-label");
    return parseInt(label?.match(/(\d+)/)?.[1] ?? "0", 10);
  });
  if (Number.isNaN(prev)) prev = 0;

  for (let i = 0; i < 5; i++) {
    const clickable = await page.evaluate(() => {
      const btn = document.querySelector('button[aria-label^="Add "]');
      if (!btn) return false;
      btn.scrollIntoView({ block: "center", behavior: "instant" });
      const r = btn.getBoundingClientRect();
      const el = document.elementFromPoint(
        r.left + r.width / 2,
        r.top + r.height / 2,
      );
      return !!(el && (el === btn || btn.contains(el)));
    });
    if (!clickable) {
      await sleep(300);
      continue;
    }
    await page.click('button[aria-label^="Add "]').catch(() => {});
    const added = await page
      .waitForFunction(
        (p) => {
          const label = document
            .querySelector('button[aria-label^="Open your order"]')
            ?.getAttribute("aria-label");
          const n = parseInt(label?.match(/(\d+)/)?.[1] ?? "-1", 10);
          return n === p + 1;
        },
        { timeout: 3000 },
        prev,
      )
      .then(() => true)
      .catch(() => false);
    if (added) return;
    await sleep(400);
  }
  throw new Error("Could not add item to cart");
}

async function setupPage(browser, vp) {
  const page = await browser.newPage();
  await page.setViewport({ width: vp.w, height: vp.h });
  await page.evaluateOnNewDocument(SHARE_STUB);
  await page.goto(`${BASE}/menu`, { waitUntil: "networkidle2", timeout: 45000 });

  await page.waitForSelector('button[aria-label^="Add "]', {
    timeout: 20000,
  });
  // Full splash lifetime (2300ms + 700ms exit) counted from hydration
  await sleep(3600);

  await addFirstItem(page);

  // Gate 2: open drawer
  try {
    await page.click('button[aria-label^="Open your order (1"]', {
      timeout: 2000,
    });
  } catch {
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll("button")].find((b) =>
        b.textContent.includes("View Order"),
      );
      btn?.click();
    });
  }
  await page.waitForSelector('aside[aria-label="Your order"]', {
    timeout: 5000,
  });

  // Gate 3: drawer must contain items, not the empty state
  await page.waitForFunction(
    () =>
      document
        .querySelector('aside[aria-label="Your order"]')
        ?.textContent.includes("Subtotal"),
    { timeout: 5000 },
  );
  await sleep(500);

  // Gate 4: JazzCash selected → uploader visible
  await page.evaluate(() => {
    const btns = [
      ...document.querySelectorAll('aside[aria-label="Your order"] button'),
    ];
    const jazz = btns.find((b) => b.textContent.includes("JazzCash"));
    if (jazz) jazz.click();
  });
  await page.waitForFunction(
    () => document.body.innerText.includes("Attach Payment Screenshot"),
    { timeout: 5000 },
  );
  await sleep(400);
  return page;
}

const clickSend = (page) =>
  page.evaluate(() => {
    const btn = [...document.querySelectorAll("aside button")].find((b) =>
      b.textContent.includes("Send Order"),
    );
    btn.click();
  });

let fails = 0;
const browser = await puppeteer.launch({
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

for (const vp of viewports) {
  const page = await setupPage(browser, vp);

  const m = await page.evaluate(() => {
    const panel = document.querySelector('aside[aria-label="Your order"]');
    const scroller = [...panel.children].find(
      (el) => getComputedStyle(el).overflowY === "auto",
    );
    return {
      foundScroller: !!scroller,
      overflowY: scroller ? getComputedStyle(scroller).overflowY : null,
      scrollable: scroller ? scroller.scrollHeight > scroller.clientHeight : false,
      panelBottom: Math.round(panel.getBoundingClientRect().bottom),
      headerTop: Math.round(panel.getBoundingClientRect().top),
      viewportH: window.innerHeight,
    };
  });

  await page.evaluate(() => {
    const panel = document.querySelector('aside[aria-label="Your order"]');
    const scroller = [...panel.children].find(
      (el) => getComputedStyle(el).overflowY === "auto",
    );
    scroller.scrollTop = 999999;
  });
  await sleep(300);

  const after = await page.evaluate(() => {
    const panel = document.querySelector('aside[aria-label="Your order"]');
    const scroller = [...panel.children].find(
      (el) => getComputedStyle(el).overflowY === "auto",
    );
    const sendBtn = [...panel.querySelectorAll("button")].find((b) =>
      b.textContent.includes("Send Order"),
    );
    const r = sendBtn.getBoundingClientRect();
    return {
      reachedBottom:
        Math.abs(scroller.scrollTop + scroller.clientHeight - scroller.scrollHeight) <= 2,
      sendBtnVisible: r.top >= 0 && r.bottom <= window.innerHeight + 2,
    };
  });

  // Screenshot enforcement: sending without attachment must be blocked
  await page.type('aside input[aria-label="Your name"]', "Test User");
  await page.type('aside input[aria-label="Phone number"]', "03001234567");
  await clickSend(page);
  await sleep(400);
  const errText = await page.evaluate(
    () => document.querySelector('aside [role="alert"]')?.textContent ?? "",
  );
  const screenshotRequiredOk =
    /screenshot/i.test(errText) &&
    !!(await page.$('aside[aria-label="Your order"]'));

  // Attach screenshot → send → share sheet must carry file + full order text
  await (await page.$('input[aria-label="JazzCash payment screenshot"]'))
    .uploadFile(SHOT);
  await sleep(300);
  await clickSend(page);
  await sleep(800);

  const shareState = await page.evaluate(() => ({
    calls: window.__shareCalls,
    drawerGone: !document.querySelector('aside[aria-label="Your order"]'),
  }));
  const c = (shareState.calls ?? [])[0] ?? {};
  const shareOk =
    (shareState.calls ?? []).length === 1 &&
    c.files === 1 &&
    /^image\//.test(c.type ?? "") &&
    c.text.includes("Karachi Naseeb Biryani") &&
    c.text.includes("Total: ") &&
    c.text.includes("JazzCash — Shah Nawaz Khan (0300-7846391)") &&
    c.text.includes("Payment screenshot: attached below") &&
    c.text.includes("Name: Test User") &&
    shareState.drawerGone;

  const pass =
    m.foundScroller &&
    m.panelBottom <= m.viewportH + 1 &&
    m.headerTop >= -1 &&
    (!m.scrollable || (after.reachedBottom && after.sendBtnVisible)) &&
    screenshotRequiredOk &&
    shareOk;

  if (!pass) fails++;
  console.log(
    `${pass ? "PASS" : "FAIL"}  ${vp.w}x${vp.h} (${vp.name})  ` +
      `overflow=${m.scrollable ? "yes" : "no"} ` +
      `panelBottom=${m.panelBottom}/${m.viewportH} ` +
      `reachedBottom=${after.reachedBottom} sendBtnVisible=${after.sendBtnVisible} ` +
      `shotEnforced=${screenshotRequiredOk} shareWithFileAndText=${shareOk}`,
  );
  await page.close();
}

// Cancel-path safety: aborting the share keeps everything intact
{
  const page = await setupPage(browser, { w: 390, h: 844 });
  await page.type('aside input[aria-label="Your name"]', "Test User");
  await page.type('aside input[aria-label="Phone number"]', "03001234567");
  await (await page.$('input[aria-label="JazzCash payment screenshot"]'))
    .uploadFile(SHOT);
  await sleep(300);
  await page.evaluate(() => {
    window.__shareAbort = true;
  });
  await clickSend(page);
  await sleep(800);

  const cancel = await page.evaluate(() => ({
    calls: window.__shareCalls.length,
    drawerOpen: !!document.querySelector('aside[aria-label="Your order"]'),
    noticeShown: document.body.innerText.includes("Share cancelled"),
    cartKept: !!document.body.innerText.match(/Subtotal/i),
  }));
  const cancelOk =
    cancel.calls === 0 && cancel.drawerOpen && cancel.noticeShown && cancel.cartKept;
  if (!cancelOk) fails++;
  console.log(
    `${cancelOk ? "PASS" : "FAIL"}  cancel-path  drawerOpen=${cancel.drawerOpen} notice=${cancel.noticeShown} cartKept=${cancel.cartKept} shareCalls=${cancel.calls}`,
  );
  await page.close();
}

// Fallback path: no share-sheet support → screenshot must upload and its
// link must travel inside the WhatsApp message URL (works on any device)
{
  const page = await setupPage(browser, { w: 390, h: 844 });
  await page.evaluate(() => {
    window.__shareSupport = "no";
  });
  await page.type('aside input[aria-label="Your name"]', "Test User");
  await page.type('aside input[aria-label="Phone number"]', "03001234567");
  await (await page.$('input[aria-label="JazzCash payment screenshot"]'))
    .uploadFile(SHOT);
  await sleep(300);
  await clickSend(page);
  await sleep(1500);

  const fb = await page.evaluate(() => ({
    waUrls: window.__waUrls,
    drawerGone: !document.querySelector('aside[aria-label="Your order"]'),
  }));
  const last = (fb.waUrls ?? []).pop() ?? "";
  let decoded = "";
  try {
    decoded = decodeURIComponent(last);
  } catch {
    decoded = last;
  }
  const uploadOk =
    decoded.includes("/api/uploads/") &&
    decoded.includes("Payment screenshot:") &&
    decoded.includes("Total: ") &&
    decoded.includes("Name: Test User") &&
    fb.drawerGone;

  // The uploaded file must actually be served back
  let servedOk = false;
  if (uploadOk) {
    const mUrl = decoded.match(/Payment screenshot: (\/api\/uploads\/\S+)/);
    if (mUrl) {
      const res = await page.goto(`${BASE}${mUrl[1]}`, {
        waitUntil: "domcontentloaded",
      });
      servedOk =
        res?.status() === 200 &&
        (await res.headers())["content-type"] === "image/png";
    }
  }
  if (!uploadOk || !servedOk) fails++;
  if (!(uploadOk && servedOk)) {
    console.log(`  DEBUG waUrls count=${(fb.waUrls ?? []).length}`);
    console.log(`  DEBUG last=${last.slice(0, 500)}`);
    console.log(`  DEBUG drawerGone=${fb.drawerGone}`);
    const mUrl = decoded.match(/Payment screenshot: (\S+)/);
    if (mUrl) {
      const res = await page.goto(`${BASE}${mUrl[1]}`).catch(() => null);
      console.log(
        `  DEBUG direct-fetch status=${res?.status()} type=${res ? (await res.headers())["content-type"] : "?"}`,
      );
    }
  }
  console.log(
    `${uploadOk && servedOk ? "PASS" : "FAIL"}  fallback-upload  linkInMessage=${uploadOk} fileServed=${servedOk}`,
  );
  await page.close();
}

await browser.close();
console.log(fails === 0 ? "\nALL TESTS PASS" : `\n${fails} TEST(S) FAILED`);
process.exit(fails === 0 ? 0 : 1);

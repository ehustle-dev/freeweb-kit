import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { fileURLToPath } from "url";
import { spawn } from "child_process";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "tmp-shots");
fs.mkdirSync(out, { recursive: true });

const require = createRequire("D:/Projects/_tmp-shot/package.json");
const puppeteer = require("puppeteer-core");

const port = 4317;
const preview = spawn(
  "npx",
  ["vite", "preview", "--host", "127.0.0.1", `--port`, String(port), "--strictPort"],
  {
    cwd: root,
    shell: true,
    stdio: ["ignore", "pipe", "pipe"],
  }
);

await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error("preview timeout")), 20000);
  const onData = (buf) => {
    const text = String(buf);
    process.stdout.write(text);
    if (text.includes(String(port)) || text.includes("Local:")) {
      clearTimeout(timer);
      resolve();
    }
  };
  preview.stdout.on("data", onData);
  preview.stderr.on("data", onData);
  preview.on("error", reject);
});

const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: "new",
  args: ["--no-sandbox", "--hide-scrollbars"],
});

const page = await browser.newPage();
const base = `http://127.0.0.1:${port}/freeweb-kit/`;
const notes = [];

for (const width of [1440, 390]) {
  await page.setViewport({ width, height: width === 390 ? 844 : 900, deviceScaleFactor: 1 });
  await page.goto(base, { waitUntil: "networkidle0", timeout: 60000 });
  const title = await page.title();
  if (!title.includes("FreeWeb Kit")) {
    throw new Error(`Wrong page title at ${width}: ${title}`);
  }
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const height = () => document.body.scrollHeight;
    for (let y = 0; y < height(); y += 700) {
      window.scrollTo(0, y);
      await sleep(40);
    }
    window.scrollTo(0, 0);
    await sleep(100);
  });

  const metrics = await page.evaluate(() => {
    const doc = document.documentElement;
    const overflow = doc.scrollWidth > doc.clientWidth + 1;
    const clipped = [];
    document.querySelectorAll("h1, .hero__copy, .hero-split__copy, .quote-form-compact").forEach((el) => {
      const r = el.getBoundingClientRect();
      // Only flag elements currently in (or near) the viewport vertically
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      if (r.right > window.innerWidth + 1 || r.left < -1) {
        clipped.push({
          tag: el.tagName,
          className: el.className,
          left: Math.round(r.left),
          right: Math.round(r.right),
        });
      }
    });
    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
      overflow,
      clipped,
    };
  });

  notes.push({ width, ...metrics });
  await page.screenshot({
    path: path.join(out, `demo-${width}.jpg`),
    type: "jpeg",
    quality: 70,
    fullPage: true,
  });
  await page.screenshot({
    path: path.join(out, `demo-${width}-top.jpg`),
    type: "jpeg",
    quality: 80,
  });
}

console.log(JSON.stringify(notes, null, 2));
await browser.close();
preview.kill();
process.exit(notes.some((n) => n.overflow || n.clipped.length) ? 1 : 0);

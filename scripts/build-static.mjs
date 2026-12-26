import { cp, mkdir, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });

const entries = [
  "index.html",
  "aktivasi.html",
  "thankyou.html",
  "app.js",
  "sw.js",
  "site.webmanifest",
  "html2canvas.min.js",
  "css",
  "data",
  "fonts",
  "header",
  "icons",
  "js",
  "logo",
  "running-txt",
  "lapdusingops-main"
];

for (const entry of entries) {
  await cp(entry, `dist/${entry}`, { recursive: true });
}

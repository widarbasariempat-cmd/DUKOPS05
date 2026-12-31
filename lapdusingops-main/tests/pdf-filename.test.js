const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const context = { window: {} };
const source = fs.readFileSync(path.join(__dirname, "..", "pdf-filename.js"), "utf8");
vm.runInNewContext(source, context);

const buildPdfFileName = context.window.PdfFileName.build;

test("builds PDF filename from village code, village, month, and year", () => {
  assert.equal(buildPdfFileName("B6", "Wanagiri", 0, 2027), "B6-Wanagiri_Januari_2027");
});

test("sanitizes forbidden and whitespace characters in PDF filename", () => {
  assert.equal(
    buildPdfFileName("B/6", "Kayu  Putih", 10, 2026),
    "B-6-Kayu Putih_November_2026"
  );
});

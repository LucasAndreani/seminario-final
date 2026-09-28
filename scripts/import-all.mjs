import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, "data");
const pagesDir = join(__dirname, "../src/pages");

mkdirSync(pagesDir, { recursive: true });

const files = readdirSync(dataDir).filter((f) => f.endsWith(".json"));

for (const file of files) {
  const page = JSON.parse(readFileSync(join(dataDir, file), "utf8"));
  for (const f of page.files) {
    const content = f.contents
      .replace(/^"use client";\n\n/, "")
      .replace(/^import React from "react";\n\n/, "");
    const outPath = join(pagesDir, f.fileName);
    writeFileSync(outPath, content);
    console.log(`Wrote ${f.fileName}`);
  }
}

console.log(`Imported ${files.length} pages.`);

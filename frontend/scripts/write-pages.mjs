import { writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pagesDir = join(__dirname, "../src/pages");

mkdirSync(pagesDir, { recursive: true });

const pages = JSON.parse(process.argv[2]);

for (const page of pages) {
  for (const file of page.files) {
    const content = file.contents.replace('"use client";\n\n', "");
    const outPath = join(pagesDir, file.fileName);
    writeFileSync(outPath, content);
    console.log(`Wrote ${outPath}`);
  }
}

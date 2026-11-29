import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const [, , inputPath, outName] = process.argv;

if (!inputPath || !outName) {
  console.error("Usage: node save-pretty.mjs <input.json> <output.json>");
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(inputPath, "utf8"));
const outPath = path.join(__dirname, outName);
fs.writeFileSync(outPath, JSON.stringify(data, null, 2) + "\n");
console.log(`${outName}\t${fs.statSync(outPath).size} bytes`);

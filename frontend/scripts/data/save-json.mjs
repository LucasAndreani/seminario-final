import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const [, , outName] = process.argv;

if (!outName) {
  console.error("Usage: node save-json.mjs <output.json> < input.json");
  process.exit(1);
}

const input = fs.readFileSync(0, "utf8");
const data = JSON.parse(input);
const outPath = path.join(__dirname, outName);
fs.writeFileSync(outPath, JSON.stringify(data, null, 2) + "\n");
const size = fs.statSync(outPath).size;
console.log(`${outName}\t${size} bytes`);

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const [, , outName] = process.argv;

if (!outName) {
  console.error("Usage: node write-from-stdin.mjs <output.json> < input.json");
  process.exit(1);
}

const input = fs.readFileSync(0, "utf8");
const data = JSON.parse(input);
const outPath = path.join(__dirname, outName);
fs.writeFileSync(outPath, JSON.stringify(data, null, 2) + "\n");
console.log(`${outName}\t${fs.statSync(outPath).size} bytes`);

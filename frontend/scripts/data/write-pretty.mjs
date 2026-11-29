import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const [, , inputPath, outputPath] = process.argv;
if (!inputPath || !outputPath) {
  console.error("Usage: node write-pretty.mjs <input.json> <output.json>");
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(inputPath, "utf8"));
fs.writeFileSync(outputPath, JSON.stringify(data, null, 2) + "\n");
const size = fs.statSync(outputPath).size;
console.log(`${path.basename(outputPath)}\t${size} bytes`);

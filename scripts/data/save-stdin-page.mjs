import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const [, , outName] = process.argv;

if (!outName) {
  console.error("Usage: node save-stdin-page.mjs <output.json>");
  process.exit(1);
}

let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  input += chunk;
});
process.stdin.on("end", () => {
  const data = JSON.parse(input);
  const outPath = path.join(__dirname, outName);
  fs.writeFileSync(outPath, JSON.stringify(data, null, 2) + "\n");
  console.log(`${outName}\t${fs.statSync(outPath).size} bytes`);
});

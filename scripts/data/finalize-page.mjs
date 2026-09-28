import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function writePretty(rawPath, outName) {
  const data = JSON.parse(fs.readFileSync(rawPath, "utf8"));
  const outPath = path.join(__dirname, outName);
  fs.writeFileSync(outPath, JSON.stringify(data, null, 2) + "\n");
  const size = fs.statSync(outPath).size;
  console.log(`${outName}\t${size} bytes`);
  return size;
}

function writePrettyFromStdin(outName) {
  const data = JSON.parse(fs.readFileSync(0, "utf8"));
  const outPath = path.join(__dirname, outName);
  fs.writeFileSync(outPath, JSON.stringify(data, null, 2) + "\n");
  const size = fs.statSync(outPath).size;
  console.log(`${outName}\t${size} bytes`);
  return size;
}

const cmd = process.argv[2];
const arg = process.argv[3];

if (cmd === "file") {
  writePretty(process.argv[3], process.argv[4]);
} else if (cmd === "stdin") {
  writePrettyFromStdin(arg);
} else {
  console.error("Usage: node finalize-page.mjs file <raw> <out> | stdin <out>");
  process.exit(1);
}

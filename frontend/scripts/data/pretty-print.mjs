import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rawDir = path.join(__dirname, ".raw");

for (const rawFile of fs.readdirSync(rawDir)) {
  if (!rawFile.endsWith(".json")) continue;
  const outFile = rawFile.replace(/\.raw\.json$/, ".json");
  const data = JSON.parse(fs.readFileSync(path.join(rawDir, rawFile), "utf8"));
  fs.writeFileSync(
    path.join(__dirname, outFile),
    JSON.stringify(data, null, 2) + "\n"
  );
}

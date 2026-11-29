import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rawDir = path.join(__dirname, ".raw");

const mappings = [
  ["listado-de-socios.json", "listado-de-socios.raw.json"],
  ["dashboard-operativo.json", "dashboard-operativo.raw.json"],
  ["ficha-del-socio.json", "ficha-del-socio.raw.json"],
  ["metricas-avanzadas.json", "metricas-avanzadas.raw.json"],
  ["metricas-mobile.json", "metricas-mobile.raw.json"],
  ["ficha-socio-mobile.json", "ficha-socio-mobile.raw.json"],
  ["socios-mobile.json", "socios-mobile.raw.json"],
  ["dashboard-mobile.json", "dashboard-mobile.raw.json"],
];

for (const [outFile, rawFile] of mappings) {
  const rawPath = path.join(rawDir, rawFile);
  if (!fs.existsSync(rawPath)) {
    console.error(`Missing raw file: ${rawPath}`);
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(rawPath, "utf8"));
  fs.writeFileSync(
    path.join(__dirname, outFile),
    JSON.stringify(data, null, 2) + "\n"
  );
  console.log(`Wrote ${outFile}`);
}

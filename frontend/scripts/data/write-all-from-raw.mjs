import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rawDir = path.join(__dirname, ".raw");

const pages = [
  {
    id: "b99d6bba-7489-4d91-b861-aeb09cd59b9e",
    out: "listado-de-socios.json",
    raw: "listado-de-socios.raw.json",
  },
  {
    id: "18485bf8-6bca-47d5-acd6-586916351c37",
    out: "dashboard-operativo.json",
    raw: "dashboard-operativo.raw.json",
  },
  {
    id: "52f978ae-3e6b-41c2-9876-70fff81d577c",
    out: "ficha-del-socio.json",
    raw: "ficha-del-socio.raw.json",
  },
  {
    id: "d44a77f6-f80d-4d5f-a56b-0386f148d0fc",
    out: "metricas-avanzadas.json",
    raw: "metricas-avanzadas.raw.json",
  },
  {
    id: "7bb0e959-6c4b-4f04-8af3-4668a7151434",
    out: "metricas-mobile.json",
    raw: "metricas-mobile.raw.json",
  },
  {
    id: "855368c4-33d8-4977-9762-8ec93c10ca6f",
    out: "ficha-socio-mobile.json",
    raw: "ficha-socio-mobile.raw.json",
  },
  {
    id: "04c47af6-5f82-45bf-bd70-95ca95f2ec5c",
    out: "socios-mobile.json",
    raw: "socios-mobile.raw.json",
  },
  {
    id: "07ed448a-651f-4411-9406-64d65de7c8d8",
    out: "dashboard-mobile.json",
    raw: "dashboard-mobile.raw.json",
  },
];

function prettyWrite(rawPath, outPath) {
  const data = JSON.parse(fs.readFileSync(rawPath, "utf8"));
  fs.writeFileSync(outPath, JSON.stringify(data, null, 2) + "\n");
  return fs.statSync(outPath).size;
}

const results = [];
for (const page of pages) {
  const rawPath = path.join(rawDir, page.raw);
  const outPath = path.join(__dirname, page.out);
  if (!fs.existsSync(rawPath)) {
    results.push({ file: page.out, error: `missing raw: ${page.raw}` });
    continue;
  }
  const size = prettyWrite(rawPath, outPath);
  results.push({ file: page.out, size });
}

for (const r of results) {
  if (r.error) {
    console.error(`${r.file}: ${r.error}`);
    process.exitCode = 1;
  } else {
    console.log(`${r.file}\t${r.size} bytes`);
  }
}

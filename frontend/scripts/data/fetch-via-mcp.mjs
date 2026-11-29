import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectId = "ac18068c3bbe";

const pages = [
  { id: "b99d6bba-7489-4d91-b861-aeb09cd59b9e", out: "listado-de-socios.json" },
  { id: "18485bf8-6bca-47d5-acd6-586916351c37", out: "dashboard-operativo.json" },
  { id: "52f978ae-3e6b-41c2-9876-70fff81d577c", out: "ficha-del-socio.json" },
  { id: "d44a77f6-f80d-4d5f-a56b-0386f148d0fc", out: "metricas-avanzadas.json" },
  { id: "7bb0e959-6c4b-4f04-8af3-4668a7151434", out: "metricas-mobile.json" },
  { id: "855368c4-33d8-4977-9762-8ec93c10ca6f", out: "ficha-socio-mobile.json" },
  { id: "04c47af6-5f82-45bf-bd70-95ca95f2ec5c", out: "socios-mobile.json" },
  { id: "07ed448a-651f-4411-9406-64d65de7c8d8", out: "dashboard-mobile.json" },
];

async function callMcp(toolName, args) {
  const res = await fetch("https://mcp.subframe.com/mcp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: toolName, arguments: args },
    }),
  });
  const text = await res.text();
  return { status: res.status, text };
}

for (const page of pages) {
  const { status, text } = await callMcp("get_page_info", {
    id: page.id,
    projectId,
  });
  console.log(page.out, "status:", status, "len:", text.length);
  if (status !== 200) {
    console.error(text.slice(0, 500));
    process.exit(1);
  }
  // Try to parse SSE or JSON response
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    const jsonLine = text.split("\n").find((l) => l.startsWith("data: "));
    if (jsonLine) {
      data = JSON.parse(jsonLine.slice(6));
    }
  }
  if (!data) {
    console.error("Could not parse response for", page.out);
    process.exit(1);
  }
  const result = data.result?.content?.[0]?.text
    ? JSON.parse(data.result.content[0].text)
    : data.result ?? data;
  const outPath = path.join(__dirname, page.out);
  fs.writeFileSync(outPath, JSON.stringify(result, null, 2) + "\n");
  console.log(`${page.out}\t${fs.statSync(outPath).size} bytes`);
}

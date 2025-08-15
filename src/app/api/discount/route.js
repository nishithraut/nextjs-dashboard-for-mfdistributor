import fs from "fs";
import path from "path";

export async function GET() {
  const filePath = path.join(process.cwd(), "public", "marketIndices.json");
  const fileData = fs.readFileSync(filePath, "utf8");
  const marketData = JSON.parse(fileData);

  const result = marketData.map((item) => {
    const changeValue = item.current - item.previousClose;
    const changePercent = ((changeValue / item.previousClose) * 100).toFixed(2);
    return {
      name: item.name,
      value: item.current.toLocaleString("en-IN", { minimumFractionDigits: 2 }),
      change: `${changeValue.toFixed(2)} (${changePercent}%)`,
      isUp: changeValue >= 0
    };
  });

  return new Response(JSON.stringify(result), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
}

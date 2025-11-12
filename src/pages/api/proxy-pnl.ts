// pages/api/proxy-pnl.ts
import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    // Filter headers: only keep string values and skip invalid ones
    const headers: Record<string, string> = {};
    for (const [key, value] of Object.entries(req.headers)) {
      if (value && typeof value === "string" && key.toLowerCase() !== "host") {
        headers[key] = value;
      }
    }

    // Ensure Content-Type is set for POST
    if (req.method === "POST" && !headers["content-type"]) {
      headers["content-type"] = "application/json";
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_PANDL_REPORT_SERVICE_URL}/api/portfolio/pnl-fo`,
      {
        method: req.method,
        headers,
        body: req.method === "POST" ? JSON.stringify(req.body) : undefined,
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("Proxy error:", err);
    res.status(500).json({ error: "Proxy failed" });
  }
}

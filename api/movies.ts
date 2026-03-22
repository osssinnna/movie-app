import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const query = new URLSearchParams(
      req.query as Record<string, string>
    ).toString();

    const response = await fetch(
      `https://api.poiskkino.dev/v1.4/movie?${query}`,
      {
        headers: {
          "X-API-KEY": process.env.POISKKINO_API_TOKEN || "",
        },
      }
    );

    const text = await response.text();

    res.status(response.status);
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.send(text);
  } catch (error) {
    res.status(500).json({ message: "Proxy request failed", error });
  }
}

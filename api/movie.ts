import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const { id } = req.query;

    if (!id || Array.isArray(id)) {
      return res.status(400).json({ message: "Movie id is required" });
    }

    const response = await fetch(`https://api.poiskkino.dev/v1.4/movie/${id}`, {
      headers: {
        "X-API-KEY": process.env.POISKKINO_API_TOKEN || "",
      },
    });

    const text = await response.text();

    res.status(response.status);
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.send(text);
  } catch (error) {
    res.status(500).json({ message: "Proxy request failed", error });
  }
}

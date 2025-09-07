import type { NextApiRequest, NextApiResponse } from "next";
import db from "../../db";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    db.all("SELECT * FROM conversions ORDER BY created_at DESC", [], (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(200).json(rows);
    });
  } else {
    res.status(405).end();
  }
}

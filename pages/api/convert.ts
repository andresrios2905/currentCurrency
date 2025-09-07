import type { NextApiRequest, NextApiResponse } from "next";
import db from "../../db";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    const { amount, currency } = req.body;

    try {
      const response = await fetch("https://open.er-api.com/v6/latest/USD");
      const data = await response.json();
      const rate = data.rates[currency];
      const converted = amount * rate;

      db.run(
        "INSERT INTO conversions (usd_amount, target_currency, converted_amount) VALUES (?, ?, ?)",
        [amount, currency, converted],
        function (err) {
          if (err) return res.status(500).json({ error: err.message });
          res.status(200).json({ converted, currency });
        }
      );
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  } else {
    res.status(405).end();
  }
}

import { useState, useEffect } from "react";

type Conversion = {
  id: number;
  usd_amount: number;
  target_currency: string;
  converted_amount: number;
  created_at: string;
};

export default function Home() {
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("EUR");
  const [history, setHistory] = useState<Conversion[]>([]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/convert", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: parseFloat(amount), currency }),
    });
    loadHistory();
  }

  async function loadHistory() {
    const res = await fetch("/api/history");
    const data = await res.json();
    setHistory(data);
  }

  useEffect(() => {
    loadHistory();
  }, []);

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">USD Currency Converter</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input
          type="number"
          step="0.01"
          className="border p-2 rounded flex-1"
          placeholder="Amount in USD"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <select
          className="border p-2 rounded"
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
        >
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="JPY">JPY</option>
          <option value="AUD">AUD</option>
        </select>
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Convert
        </button>
      </form>

      {/* History */}
      <h2 className="text-xl font-semibold mb-2">History</h2>
      <ul className="space-y-2">
        {history.map((h) => (
          <li key={h.id} className="border p-2 rounded">
            {h.usd_amount} USD → {h.converted_amount.toFixed(2)} {h.target_currency}
            <br />
            <span className="text-sm text-gray-500">{h.created_at}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

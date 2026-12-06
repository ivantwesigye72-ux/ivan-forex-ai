
import React, { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [pair, setPair] = useState("EUR/USD");
  const [timeframe, setTimeframe] = useState("1H");

  const pairs = [
    "EUR/USD",
    "GBP/USD",
    "USD/JPY",
    "AUD/USD",
    "USD/CAD",
    "XAU/USD"
  ];

  return (
    <div style={{
      background: "#07111f",
      color: "white",
      minHeight: "100vh",
      padding: "22px",
      fontFamily: "Arial, sans-serif"
    }}>
      <style>{`
        * { box-sizing: border-box; }
        select {
          background: #172438;
          color: white;
          padding: 13px;
          border: 1px solid #34445b;
          border-radius: 9px;
          width: 100%;
          font-size: 16px;
        }
        .panel {
          background: #111f32;
          border: 1px solid #26364b;
          padding: 18px;
          border-radius: 14px;
          margin-top: 18px;
        }
        .muted { color: #9aacc2; }
        .green { color: #36d995; }
        button {
          padding: 12px;
          border-radius: 9px;
          border: 1px solid #34445b;
          background: #172438;
          color: white;
          margin: 5px;
        }
        button.active {
          background: #176b4b;
          border-color: #36d995;
        }
      `}</style>

      <div style={{fontSize: 13, color: "#36d995"}}>
        IVAN TECHNOLOGIES
      </div>

      <h1 style={{fontSize: 28}}>Ivan Forex AI</h1>
      <p className="muted">
        Intelligent Forex Trading Signals
      </p>

      <div className="panel">
        <div className="muted">ACCOUNT MODE</div>
        <h2 className="green">DEMO MODE</h2>
        <p className="muted">
          Exness MT5 integration planned
        </p>
      </div>

      <div className="panel">
        <h3>Select trading pair</h3>
        <select value={pair}
          onChange={e => setPair(e.target.value)}>
          {pairs.map(p =>
            <option key={p}>{p}</option>
          )}
        </select>

        <h3>Timeframe</h3>
        {["15M", "30M", "1H", "4H", "1D"].map(t => (
          <button
            key={t}
            className={timeframe === t ? "active" : ""}
            onClick={() => setTimeframe(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="panel">
        <div className="muted">CURRENT SIGNAL</div>
        <h1 style={{fontSize: 36, color: "#f5c451"}}>
          WAIT
        </h1>
        <p className="muted">
          {pair} · {timeframe}
        </p>
        <p>
          Live market data is not connected yet.
          No trading recommendation is being generated.
        </p>
      </div>

      <div className="panel">
        <h3>Trade management</h3>
        <p>Entry price: Pending</p>
        <p>Stop loss: Pending</p>
        <p>Take profit: Pending</p>
        <p>Risk per trade: 0.5% target</p>
      </div>

      <div className="panel">
        <h3>Trading features</h3>
        <p>✓ Multiple currency pairs</p>
        <p>✓ BUY / SELL / WAIT interface</p>
        <p>✓ Stop-loss and take-profit display</p>
        <p>✓ Demo-first design</p>
        <p>○ Live market data integration</p>
        <p>○ MT5 connection</p>
        <p>○ Mobile notifications</p>
      </div>

      <p className="muted" style={{
        textAlign: "center",
        marginTop: 30,
        fontSize: 12
      }}>
        IVAN FOREX AI · Version 1.0
      </p>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

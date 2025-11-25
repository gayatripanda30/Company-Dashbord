import React from "react";

export default function KpiCards({ items = [] }) {
  return (
    <div className="kpi-cards">
      {items.map((item) => (
        <div key={item.id} className="kpi-card">
          <div className="kpi-title">{item.title}</div>
          <div className="kpi-value">{item.value}</div>
          <div
            className={`kpi-delta ${
              item.delta.startsWith("+") ? "positive" : "negative"
            }`}
          >
            {item.delta}
          </div>
        </div>
      ))}
    </div>
  );
}

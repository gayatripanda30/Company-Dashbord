import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jun", revenue: 8000 },
  { month: "Jul", revenue: 12000 },
  { month: "Aug", revenue: 10000 },
  { month: "Sep", revenue: 15000 },
  { month: "Oct", revenue: 17000 },
  { month: "Nov", revenue: 22000 }
];

export default function LineChartCard() {
  return (
    <div className="chart-card">
      <h3>Revenue (last 6 months)</h3>
      <div style={{ width: "100%", height: 220 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

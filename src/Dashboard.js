import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function Dashboard({ products }) {
  const totalProducts = products.length;
  const lowStock = products.filter((p) => p.stock < 5).length;

  const chartData = [
    { name: "Low Stock", value: lowStock },
    { name: "In Stock", value: totalProducts - lowStock },
  ];

  const COLORS = ["#FF6B6B", "#4ECDC4"];

  return (
    <div>
      <h2>📊 Dashboard</h2>
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={{ flex: 1, padding: "20px", background: "#f8f9fa", borderRadius: "10px", textAlign: "center" }}>
          <h4>Total Products</h4>
          <h2>{totalProducts}</h2>
        </div>
        <div style={{ flex: 1, padding: "20px", background: "#f8f9fa", borderRadius: "10px", textAlign: "center" }}>
          <h4>Low Stock</h4>
          <h2>{lowStock}</h2>
        </div>
      </div>

      {/* Chart */}
      <div style={{ marginTop: "40px" }}>
        <h4>Stock Distribution</h4>
        <PieChart width={400} height={300}>
          <Pie data={chartData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </div>
  );
}

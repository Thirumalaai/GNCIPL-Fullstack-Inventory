import React from "react";

export default function Topbar() {
  return (
    <div style={{
      background: "#2c3e50",
      color: "white",
      padding: "12px 20px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 2px 6px rgba(0,0,0,0.15)"
    }}>
      {/* Left - App Title */}
      <h2 style={{ margin: 0, fontSize: "20px" }}>📦 Inventory Management</h2>

      {/* Right - Profile/Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <button style={{
          background: "#3498db",
          border: "none",
          padding: "8px 15px",
          borderRadius: "6px",
          color: "white",
          cursor: "pointer"
        }}>
          + Add Product
        </button>

        <div style={{
          width: "35px",
          height: "35px",
          borderRadius: "50%",
          background: "#1abc9c",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontWeight: "bold"
        }}>
          U
        </div>
      </div>
    </div>
  );
}

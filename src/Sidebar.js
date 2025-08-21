// src/Sidebar.js
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./App.css";  // <-- important!

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">📦 Inventory</h2>
      <ul className="sidebar-menu">
        <li className={location.pathname === "/" ? "active" : ""}>
          <Link to="/">
            <span className="menu-icon">📊</span>
            <span className="menu-text">Dashboard</span>
          </Link>
        </li>
        <li className={location.pathname === "/products" ? "active" : ""}>
          <Link to="/products">
            <span className="menu-icon">📦</span>
            <span className="menu-text">Products</span>
          </Link>
        </li>
      </ul>
    </div>
  );
}

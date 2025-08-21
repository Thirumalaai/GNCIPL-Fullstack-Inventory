import React from "react";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">📦 Inventory System</div>
      <ul className="navbar-links">
        <li><a href="/">Dashboard</a></li>
        <li><a href="/products">Products</a></li>
      </ul>
    </nav>
  );
}

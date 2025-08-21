import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./Dashboard";
import ProductsPage from "./ProductsPage";

function App() {
  // ✅ Centralized state for products
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", stock: 10 },
    { id: 2, name: "Mouse", stock: 2 },
  ]);

  return (
    <Router>
      <div style={{ display: "flex", height: "100vh" }}>
        {/* Sidebar */}
        <div style={{ width: "200px", background: "#222", color: "#fff", padding: "20px" }}>
          <h2>Inventory</h2>
          <nav>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li>
                <Link to="/" style={{ color: "#fff" }}>Dashboard</Link>
              </li>
              <li>
                <Link to="/products" style={{ color: "#fff" }}>Products</Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Main content */}
        <div style={{ flex: 1, padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Dashboard products={products} />} />
            <Route path="/products" element={<ProductsPage products={products} setProducts={setProducts} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

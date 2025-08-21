import React, { useState } from "react";

export default function ProductsPage({ products, setProducts }) {
  const [newName, setNewName] = useState("");
  const [newStock, setNewStock] = useState("");

  // Add Product
  const addProduct = () => {
    if (!newName || !newStock) return;
    const newProduct = {
      id: Date.now(),
      name: newName,
      stock: parseInt(newStock),
    };
    setProducts([...products, newProduct]);
    setNewName("");
    setNewStock("");
  };

  // Delete Product
  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div>
      <h2>📦 Products</h2>

      {/* Add Product Form */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Product name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <input
          type="number"
          placeholder="Stock"
          value={newStock}
          onChange={(e) => setNewStock(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <button onClick={addProduct}>Add</button>
      </div>

      {/* Products Table */}
      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Stock</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.stock}</td>
              <td>
                <button onClick={() => deleteProduct(p.id)}>❌ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

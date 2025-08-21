import React, { createContext, useState } from "react";

export const ProductsContext = createContext();

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 50000, stock: 10 },
    { id: 2, name: "Mouse", price: 500, stock: 50 },
  ]);

  return (
    <ProductsContext.Provider value={{ products, setProducts }}>
      {children}
    </ProductsContext.Provider>
  );
}

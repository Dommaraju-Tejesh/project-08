import React from "react";
import { Container } from "react-bootstrap";
import ProductGrid from "../components/ProductGrid";

function Products({ addToCart }) {
  const products = [
    { id: 1, name: "Laptop", price: 75000 },
    { id: 2, name: "Phone", price: 30000 },
    { id: 3, name: "Headphones", price: 2000 },
    { id: 4, name: "Smart Watch", price: 5000 },
  ];

  return (
    <Container className="mt-4">
      <h2>Products</h2>
      <ProductGrid products={products} addToCart={addToCart} />
    </Container>
  );
}

export default Products;

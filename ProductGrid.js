import React from "react";
import { Row, Col } from "react-bootstrap";
import ProductCard from "./ProductCard";

function ProductGrid({ products, addToCart }) {
  return (
    <Row>
      {products.map((product) => (
        <Col md={3} key={product.id}>
          <ProductCard product={product} addToCart={addToCart} />
        </Col>
      ))}
    </Row>
  );
}

export default ProductGrid;

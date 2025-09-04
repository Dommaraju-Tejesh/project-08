import React from "react";
import { Container } from "react-bootstrap";
import Cart from "../components/cart";  


function CartPage({ cart, removeFromCart }) {
  return (
    <Container className="mt-4">
      <Cart cart={cart} removeFromCart={removeFromCart} />
    </Container>
  );
}

export default CartPage;

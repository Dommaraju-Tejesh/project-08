import React from "react";
import { Row, Col, Button } from "react-bootstrap";

function Cart({ cart, removeFromCart }) {
  return (
    <>
      <h3>Shopping Cart</h3>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cart.map((item, index) => (
          <Row key={index} className="mb-2">
            <Col>{item.name}</Col>
            <Col>₹{item.price}</Col>
            <Col>
              <Button
                variant="danger"
                size="sm"
                onClick={() => removeFromCart(index)}
              >
                Remove
              </Button>
            </Col>
          </Row>
        ))
      )}
    </>
  );
}

export default Cart;

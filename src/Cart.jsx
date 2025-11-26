import React from "react";
import "./Cart.css";
function Cart({ cart, increaseQty, decreaseQty }) {

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="cart">
      <h1>Order Details</h1>

      {cart.length === 0 && <p className="items">No items added</p>}

      {cart.map((item) => (
        <div className="cart-content"
          key={item.id}
        >
          <img src={item.thumbnail} width="120" />

          <div className="info">
            <h3>{item.title}</h3>
            <p>Rs {item.price}</p>

            <div >
              <button onClick={() => decreaseQty(item.id)}>-</button>
              <span><b>{item.qty}</b></span>
              <button onClick={() => increaseQty(item.id)}>+</button>
            </div>

            <p>Rs. {item.price * item.qty}</p>
          </div>
        </div>
      ))}

      <div className="cart-summary">
        <h3>Total Items: <span>{cart.reduce((a, b) => a + b.qty, 0)}</span></h3>
        <h3 className="price">Total Price: <span>Rs {totalPrice}</span></h3>
      </div>
    </div>
  );
}

export default Cart;

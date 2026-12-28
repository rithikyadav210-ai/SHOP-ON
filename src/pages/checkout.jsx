
import { useState } from "react";
import { useCart } from "../components/cartcontext";

function Checkout() {
  const { cart, totalItems, totalPrice ,clearcart} = useCart();
  const [order, setOrder] = useState(false);
  const shipping = cart.length > 0 ? 50 : 0;
  const grandTotal = totalPrice + shipping;
  function handlePlaceOrder() {
    if (cart.length === 0) {
      return;
    }
    setOrder(true);
  }
  if (cart.length === 0) {
    return <h2>Your cart is empty</h2>;
  }
  if (order) {
    return (
      <section className="checkout">
        <h1>Order has been placed!</h1>
        <p>Thank you for shopping with ShopEasy.</p>
        <p>Total paid: ₹{grandTotal}</p>
      </section>
    );
  }
  
 
  return (
    <section className="checkout">
      <h1>Checkout</h1>
      {cart.map((product) => (
        <div className="checkout-item" key={product.id}>
          <h2>{product.name}</h2>

          <p>Price: ₹{product.price}</p>
        <img src={product.image} alt={product.name} />
          <p>Quantity: {product.quantity}</p>

          <p>
            Product Total:
            ₹{product.price * product.quantity}
          </p>
        </div>
      ))}

      <div className="checkout-summary">
        <h2>Order Summary</h2>
        <p>Total Items: {totalItems}</p>
        <p>Subtotal: ₹{totalPrice}</p>
        <p>Shipping: ₹{shipping}</p>
        <h2>Grand Total: ₹{grandTotal}</h2>
      </div>
        <button
        type="button"
        onClick={handlePlaceOrder}
      >
        Place Order
      </button>
      <button onClick={clearcart} type="button">remove</button>
    </section>
  );
}

export default Checkout;

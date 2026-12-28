import { Link } from "react-router-dom";

function Cart({ cart, itemCount, totalPrice, removeFromCart }) {
  return (
    <section className="cart" aria-label="Shopping cart">
      <h2>My Cart ({itemCount})</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <h3>{item.name}</h3>
              <p>Price: ₹{item.price}</p>
              <p>Quantity: {item.quantity}</p>
              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                aria-label={`Remove one ${item.name}`}
              >
                Remove One
              </button>
            </div>
          ))}
          <h2>Total Price: ₹{totalPrice}</h2>
          <Link to="/checkout">Proceed to Checkout</Link>
        </>
      )}
    </section>
  );
}

export default Cart;
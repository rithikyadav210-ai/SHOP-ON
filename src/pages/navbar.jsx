import { Link } from "react-router-dom";
import { useCart } from "../components/cartcontext";

function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="navbar">
      <Link className="navbar-brand" to="/" aria-label="Shop On home">
        <img src="/shop-on-logo.svg" alt="Shop On" />
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({totalItems})</Link>
        <Link to="/wishlist">Wishlist</Link>
        <Link to="/checkout">Checkout</Link>
      </div>
    </nav>
  );
}

export default Navbar;
import { Link } from "react-router-dom";
import { useWishlist } from "./wishlistContext.jsx";

function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <section className="wishlist-page">
      <h1>Wishlist</h1>
      {wishlist.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        wishlist.map((product) => (
          <div className="wishlist-item" key={product.id}>
            <h2>{product.name}</h2>
            <p>₹{product.price}</p>
            <img src={product.image} alt={product.name} width="100" />
            <button
              type="button"
              onClick={() => removeFromWishlist(product.id)}
            >
              Remove
            </button>
          </div>
        ))
      )}
      <Link to="/products">Continue shopping</Link>
    </section>
  );
}

export default WishlistPage;
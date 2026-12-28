import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../components/cartcontext";
import { useWishlist } from "./wishlistContext.jsx";


function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageFailed, setImageFailed] = useState(false);
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();
  

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      setError("");
      setProduct(null);
      setImageFailed(false);

      try {
        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load product");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return <h2>Loading product...</h2>;
  }

  if (error) {
    return (
      <div className="product-details__message">
        <p>{error}</p>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  if (!product) {
    return <p>Product not found</p>;
  }

  return (
    <section className="product-details" aria-label={product.title}>
      <div className="product-details__image">
        {!imageFailed ? (
          <img
            src={product.thumbnail}
            alt={product.title}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="product-card__icon" aria-hidden="true">
            {product.title.slice(0, 1)}
          </div>
        )}
      </div>

      <div className="product-details__content">
        <Link className="product-details__back" to="/products">
          Back to Products
        </Link>
        <p className="product-details__category">{product.category}</p>
        <h1>{product.title}</h1>
        <p className="product-details__description">{product.description}</p>
        <h2 className="product-details__price">
          ₹{product.price.toLocaleString("en-IN")}
        </h2>
        <button
          type="button"
          onClick={() =>
            addToCart({
              id: product.id,
              name: product.title,
              price: product.price,
              image: product.thumbnail,
            })
          }
        >
          Add to Cart
        </button>
        
        <button
          type="button"
          onClick={() =>
            addToWishlist({
              id: product.id,
              name: product.title,
              price: product.price,
              image: product.thumbnail
            })
          }
        >
          Add to wishlist
        </button>
        
      </div>
    </section>
  );
}

export default ProductDetails;
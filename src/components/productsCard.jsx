import { useState } from "react";

import { Link } from "react-router-dom";

function ProductsCard({ name, price, image, addToCart, detailsHref }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="product-card">
      {image && !imageFailed ? (
        <img
          className="product-card__image"
          src={image}
          alt={name}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="product-card__icon" aria-hidden="true">
          {name.slice(0, 1)}
        </div>
      )}
      <h2>
        {detailsHref ? (
          <Link to={detailsHref}>{name}</Link>
        ) : (
          name
        )}
      </h2>
      <p className="product-card__price">₹{price.toLocaleString("en-IN")}</p>
      <button type="button" onClick={addToCart}>Add to Cart</button>
    </article>
  );
}

export default ProductsCard;
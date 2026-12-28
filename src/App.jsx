
import {
  useState,
  useEffect,
  useMemo,
  useCallback
} from "react";

import { Navigate, Routes, Route } from "react-router-dom";
import ProductsCard from "./components/productsCard";
import Cart from "./pages/cart";
import Navbar from "./pages/navbar";
import { useCart } from "./components/cartcontext";
import "./App.css";
import ProductDetails from "./pages/productdetails";
import WishlistPage from "./pages/wishlistpage.jsx";
import Checkout from "./pages/checkout.jsx";
import Login from "./pages/login.jsx";
import Signup from "./pages/signup.jsx";
import { useAuth } from "./components/authification";

const LIMIT = 6;

function App() {
  const { islogin } = useAuth();

  const protectedRoute = (element) => (
    islogin ? element : <Navigate to="/login" replace />
  );

  // Cart context
  const {
    cart,
    addToCart,
    decreaseQuantity,
    totalItems,
    totalPrice
  } = useCart();

  // API states
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Pagination states
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  // Calculate products to skip
  const skip = (page - 1) * LIMIT;

  // Calculate total pages
  const totalPages = Math.ceil(total / LIMIT);

  // Search, category and sorting states
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  // Fetch products from API
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`
      );

      if (!response.ok) {
        throw new Error("Failed to load products");
      }

      const data = await response.json();

      setProducts(data.products);
      setTotal(data.total);

    } catch (err) {
      setError(err.message);

    } finally {
      setLoading(false);
    }
  }, [skip]);

  // Fetch whenever the page changes
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Get unique categories
  const categories = useMemo(() => {
    return [
      ...new Set(products.map(product => product.category))
    ].sort();
  }, [products]);

  // Search and category filtering
  const filteredProducts = useMemo(() => {
    return products.filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase()) &&
      (
        category === "All" ||
        product.category === category
      )
    );
  }, [products, search, category]);

  // Sort products by price
  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      if (sort === "low") {
        return a.price - b.price;
      }

      if (sort === "high") {
        return b.price - a.price;
      }

      return 0;
    });
  }, [filteredProducts, sort]);

  // Product listing
  const productPage = (
    <section className="cartproducts">
      <h1>Our Products</h1>

      <div className="catalog-controls">
        <input
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
        />

        <select
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
            setPage(1);
          }}
        >
          <option value="All">All Categories</option>

          {categories.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="default">Default Sorting</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      {/* Display products */}
      {sortedProducts.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="products">
          {sortedProducts.map(product => {
            const cartProduct = {
              id: product.id,
              name: product.title,
              price: product.price,
              image: product.thumbnail
            };

            return (
              <ProductsCard
                key={product.id}
                name={product.title}
                price={product.price}
                image={product.thumbnail}
                detailsHref={`/products/${product.id}`}
                addToCart={() => addToCart(cartProduct)}
              />
            );
          })}
        </div>
      )}

      {/* Pagination */}
      <div className="pagination">

        <button
          disabled={page === 1}
          onClick={() =>
            setPage(previous => previous - 1)
          }
        >
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page >= totalPages}
          onClick={() =>
            setPage(previous => previous + 1)
          }
        >
          Next
        </button>

      </div>
    </section>
  );

  const productRoute = loading ? (
    <h2>Products loading...</h2>
  ) : error ? (
    <div>
      <p>{error}</p>
      <button onClick={fetchProducts}>
        Retry
      </button>
    </div>
  ) : (
    productPage
  );

  return (
    <main className="app">
      {islogin && <Navbar />}
      {islogin && <h1>Shopping Store</h1>}

      <section className="sections">
        <Routes>
          <Route
            path="/"
            element={protectedRoute(productRoute)}
          />

          <Route
            path="/products"
            element={protectedRoute(productRoute)}
          />

          <Route
            path="/cart"
            element={protectedRoute(
              <Cart
                cart={cart}
                itemCount={totalItems}
                totalPrice={totalPrice}
                removeFromCart={decreaseQuantity}
              />
            )}
          />
          <Route
            path="/login"
            element={<Login />}
          />
          <Route
            path="/signup"
            element={<Signup />}
          />
          <Route
  path="/products/:id"
  element={protectedRoute(<ProductDetails />)}
/>
          <Route
            path="/wishlist"
            element={protectedRoute(<WishlistPage />)}
          />
          <Route
            path="/checkout"
            element={protectedRoute(<Checkout />)}
          />
        </Routes>
      </section>

    </main>
  );
}

export default App;

import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  selectAllProducts,
  selectCategories,
  selectFilteredProducts,
  selectProduct,
  clearSelectedProduct
} from "./features/products/productsSlice";

import {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  setDiscountCode,
  selectCartItems,
  selectCartCount,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectCartTotal
} from "./features/cart/cartSlice";

import {
  login,
  logout
} from "./features/auth/authSlice";

import {
  placeOrder
} from "./features/orders/ordersSlice";

import {
  setSearch,
  setCategory,
  setSort
} from "./features/preferences/preferencesSlice";

const money = (value) =>
  "$" + Number(value || 0).toFixed(2);

function App() {

  const dispatch = useDispatch();

  const products = useSelector(selectFilteredProducts);

  const categories = useSelector(selectCategories);

  const productStatus = useSelector(
    (state) => state.products.status
  );

  const productError = useSelector(
    (state) => state.products.error
  );

  const selectedProduct = useSelector(
    (state) => state.products.selectedProduct
  );

  const cartItems = useSelector(selectCartItems);

  const cartCount = useSelector(selectCartCount);

  const subtotal = useSelector(selectSubtotal);

  const discount = useSelector(selectDiscount);

  const tax = useSelector(selectTax);

  const total = useSelector(selectCartTotal);

  const auth = useSelector(
    (state) => state.auth
  );

  const orders = useSelector(
    (state) => state.orders.history
  );

  const orderStatus = useSelector(
    (state) => state.orders.status
  );

  const orderError = useSelector(
    (state) => state.orders.error
  );

  const [page, setPage] = useState("shop");

  const [email, setEmail] = useState(
    "student@example.com"
  );

  const [password, setPassword] = useState("");

  const [discountInput, setDiscountInput] = useState("");

  const [notice, setNotice] = useState("");

  // Fetch products when application loads
  useEffect(() => {

    if (productStatus === "idle") {
      dispatch(fetchProducts());
    }

  }, [dispatch, productStatus]);

  // Login
  const handleLogin = (event) => {

    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setNotice("Enter email and password");
      return;
    }

    dispatch(
      login({
        name: email.split("@")[0],
        email
      })
    );

    setNotice("Login successful!");

    setPage("shop");

  };

  // Logout
  const handleLogout = () => {

    dispatch(logout());

    setPage("shop");

    setNotice("You have logged out.");

  };

  // Checkout
  const handleCheckout = async () => {

    if (!auth.isAuthenticated) {

      setPage("login");

      setNotice("Please login before checkout.");

      return;
    }

    const result = await dispatch(
      placeOrder({
        items: cartItems,
        subtotal,
        discount,
        tax,
        total
      })
    );

    if (placeOrder.fulfilled.match(result)) {

      dispatch(clearCart());

      setPage("confirmation");

    }

  };

  // Discount
  const applyDiscount = () => {

    dispatch(setDiscountCode(discountInput));

    if (discountInput.toUpperCase() === "SAVE10") {
      setNotice("10% discount applied!");
    } else {
      setNotice("Invalid discount code. Try SAVE10.");
    }

  };

  const navigate = (target) => {

    setPage(target);

    setNotice("");

    dispatch(clearSelectedProduct());

  };

  return (

    <div className="app-shell">

      {/* NAVBAR */}

      <header className="topbar">

        <button
          className="brand"
          onClick={() => navigate("shop")}
        >
          🛍️ ShopEase
        </button>

        <nav>

          <button onClick={() => navigate("shop")}>
            Shop
          </button>

          <button onClick={() => navigate("cart")}>
            Cart ({cartCount})
          </button>

          <button onClick={() => navigate("orders")}>
            My Orders
          </button>

          {auth.isAuthenticated ? (

            <button onClick={handleLogout}>
              Logout
            </button>

          ) : (

            <button onClick={() => navigate("login")}>
              Login
            </button>

          )}

        </nav>

      </header>

      <main className="container">

        {/* HERO SECTION */}

        <section className="welcome">

          <div>

            <p className="eyebrow">
              REDUX TOOLKIT E-COMMERCE
            </p>

            <h1>Find Your Next Favourite</h1>

            <p>
              Shop your favourite products online.
            </p>

          </div>

          <div className="welcome-badge">
            Powered by Redux Toolkit
          </div>

        </section>

        {notice && (
          <div className="notice">
            {notice}
          </div>
        )}

        {/* SHOP PAGE */}

        {page === "shop" && (

          <>

            <section className="toolbar">

              <input
                placeholder="Search products..."
                onChange={(e) =>
                  dispatch(setSearch(e.target.value))
                }
              />

              <select
                onChange={(e) =>
                  dispatch(setCategory(e.target.value))
                }
              >

                {categories.map((category) => (

                  <option key={category} value={category}>
                    {category}
                  </option>

                ))}

              </select>

              <select
                onChange={(e) =>
                  dispatch(setSort(e.target.value))
                }
              >

                <option value="default">
                  Recommended
                </option>

                <option value="price-low">
                  Price: Low to High
                </option>

                <option value="price-high">
                  Price: High to Low
                </option>

                <option value="rating">
                  Top Rated
                </option>

              </select>

            </section>

            {productStatus === "loading" && (

              <div className="state-box">
                Loading Products...
              </div>

            )}

            {productStatus === "failed" && (

              <div className="state-box error">

                {productError}

                <button
                  className="primary"
                  onClick={() => dispatch(fetchProducts())}
                >
                  Try Again
                </button>

              </div>

            )}

            {productStatus === "succeeded" &&
              products.length === 0 && (

                <div className="state-box">
                  No products found.
                </div>

              )}

            <section className="product-grid">

              {products.map((product) => (

                <article
                  className="product-card"
                  key={product.id}
                >

                  <button
                    className="product-image"
                    onClick={() =>
                      dispatch(selectProduct(product))
                    }
                  >

                    <img
                      src={product.image}
                      alt={product.title}
                    />

                  </button>

                  <div className="product-info">

                    <span className="category-label">
                      {product.category}
                    </span>

                    <button
                      className="product-title"
                      onClick={() =>
                        dispatch(selectProduct(product))
                      }
                    >
                      {product.title}
                    </button>

                    <div className="rating">
                      ★ {product.rating?.rate}
                    </div>

                    <div className="product-bottom">

                      <strong>
                        {money(product.price)}
                      </strong>

                      <button
                        className="primary small"
                        onClick={() => {
                          dispatch(addToCart(product));
                          setNotice("Product added to cart!");
                        }}
                      >
                        Add to Cart
                      </button>

                    </div>

                  </div>

                </article>

              ))}

            </section>

            {/* PRODUCT DETAILS */}

            {selectedProduct && (

              <div
                className="modal-backdrop"
                onClick={() =>
                  dispatch(clearSelectedProduct())
                }
              >

                <section
                  className="detail-modal"
                  onClick={(e) => e.stopPropagation()}
                >

                  <button
                    className="close"
                    onClick={() =>
                      dispatch(clearSelectedProduct())
                    }
                  >
                    ×
                  </button>

                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.title}
                  />

                  <div>

                    <h2>
                      {selectedProduct.title}
                    </h2>

                    <p>
                      {selectedProduct.description}
                    </p>

                    <h2>
                      {money(selectedProduct.price)}
                    </h2>

                    <button
                      className="primary"
                      onClick={() => {
                        dispatch(addToCart(selectedProduct));
                        dispatch(clearSelectedProduct());
                      }}
                    >
                      Add to Cart
                    </button>

                  </div>

                </section>

              </div>

            )}

          </>

        )}

        {/* CART PAGE */}

        {page === "cart" && (

          <section className="panel">

            <h2>Shopping Cart</h2>

            {cartItems.length === 0 ? (

              <div className="state-box">
                Your cart is empty.
              </div>

            ) : (

              <div className="cart-layout">

                <div>

                  {cartItems.map((item) => (

                    <article
                      className="cart-row"
                      key={item.id}
                    >

                      <img
                        src={item.image}
                        alt={item.title}
                      />

                      <div className="cart-description">

                        <strong>
                          {item.title}
                        </strong>

                        <span>
                          {money(item.price)}
                        </span>

                      </div>

                      <div className="quantity">

                        <button
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                id: item.id,
                                quantity: item.quantity - 1
                              })
                            )
                          }
                        >
                          −
                        </button>

                        <span>
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                id: item.id,
                                quantity: item.quantity + 1
                              })
                            )
                          }
                        >
                          +
                        </button>

                      </div>

                      <strong>
                        {money(item.price * item.quantity)}
                      </strong>

                      <button
                        className="remove"
                        onClick={() =>
                          dispatch(removeFromCart(item.id))
                        }
                      >
                        Remove
                      </button>

                    </article>

                  ))}

                </div>

                {/* ORDER SUMMARY */}

                <aside className="summary">

                  <h3>Order Summary</h3>

                  <div className="discount-row">

                    <input
                      placeholder="Discount code"
                      value={discountInput}
                      onChange={(e) =>
                        setDiscountInput(e.target.value)
                      }
                    />

                    <button onClick={applyDiscount}>
                      Apply
                    </button>

                  </div>

                  <div className="summary-line">
                    <span>Subtotal</span>
                    <strong>{money(subtotal)}</strong>
                  </div>

                  <div className="summary-line">
                    <span>Discount</span>
                    <strong>{money(discount)}</strong>
                  </div>

                  <div className="summary-line">
                    <span>Tax (5%)</span>
                    <strong>{money(tax)}</strong>
                  </div>

                  <div className="summary-line total">
                    <span>Total</span>
                    <strong>{money(total)}</strong>
                  </div>

                  <button
                    className="primary full"
                    onClick={handleCheckout}
                  >
                    Checkout
                  </button>

                </aside>

              </div>

            )}

          </section>

        )}

        {/* LOGIN PAGE */}

        {page === "login" && (

          <section className="auth-card">

            <h2>Login</h2>

            <p>
              Enter your email and password.
            </p>

            <form onSubmit={handleLogin}>

              <label>Email</label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />

              <label>Password</label>

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />

              <button
                type="submit"
                className="primary full"
              >
                Login
              </button>

            </form>

          </section>

        )}

        {/* ORDER HISTORY */}

        {page === "orders" && (

          <section className="panel">

            <h2>Order History</h2>

            {!auth.isAuthenticated ? (

              <div className="state-box">
                Please login to view your orders.

                <button
                  className="primary"
                  onClick={() => navigate("login")}
                >
                  Login
                </button>

              </div>

            ) : orders.length === 0 ? (

              <div className="state-box">
                No orders available.
              </div>

            ) : (

              orders.map((order) => (

                <article
                  className="history-card"
                  key={order.id}
                >

                  <strong>{order.id}</strong>

                  <span>{order.createdAt}</span>

                  <strong>{money(order.total)}</strong>

                  <span className="confirmed">
                    {order.status}
                  </span>

                </article>

              ))

            )}

          </section>

        )}

        {/* ORDER CONFIRMATION */}

        {page === "confirmation" && (

          <section className="confirmation">

            <div className="success-icon">
              ✓
            </div>

            <h1>Order Successful!</h1>

            <p>
              Thank you for shopping with ShopEase.
            </p>

            <button
              className="primary"
              onClick={() => navigate("orders")}
            >
              View Orders
            </button>

            <button
              className="secondary"
              onClick={() => navigate("shop")}
            >
              Continue Shopping
            </button>

          </section>

        )}

        {orderStatus === "loading" && (
          <div className="notice">
            Processing your order...
          </div>
        )}

        {orderStatus === "failed" && (
          <div className="notice error">
            {orderError}
          </div>
        )}

      </main>

      <footer>
        ShopEase | React + Redux Toolkit
      </footer>

    </div>

  );

}

export default App;
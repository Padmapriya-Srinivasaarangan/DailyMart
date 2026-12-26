
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import "C:/Users/S Padmapriya/Desktop/DailyMart/DailyMart/frontend/src/App.css";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <div className="empty-cart">
          <ShoppingBag size={60} />
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <button onClick={() => navigate("/products")}>
            Continue Shopping
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <h1>Shopping Cart</h1>
      <p className="cart-subtitle">
        Review your selected products before checkout.
      </p>

      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item._id}>
              <img
                src={item.image || "https://placehold.co/150x150?text=DailyMart"}
                alt={item.name}
              />

              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>₹{Number(item.price).toLocaleString("en-IN")}</p>

                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      updateQuantity(item._id, item.quantity - 1)
                    }
                    disabled={item.quantity <= 1}
                  >
                    <Minus size={15} />
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(item._id, item.quantity + 1)
                    }
                    disabled={item.quantity >= item.stock}
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>

              <div className="cart-item-right">
                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>

                <button
                  className="remove-cart-item"
                  onClick={() => removeFromCart(item._id)}
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div>
            <span>Subtotal</span>
            <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
          </div>

          <div>
            <span>Delivery</span>
            <strong>Free</strong>
          </div>

          <hr />

          <div className="cart-total">
            <span>Total</span>
            <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
          </div>

          <button
            className="checkout-button"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>

          <button
            className="continue-shopping"
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </button>
        </aside>
      </div>
    </main>
  );
}

export default Cart;

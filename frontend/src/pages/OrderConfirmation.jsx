import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import "../App.css";

function OrderConfirmation() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const order = state?.order;

  if (!order) {
    return (
      <main className="confirmation-page">
        <h2>No recent order found.</h2>
        <button onClick={() => navigate("/orders")}>
          View My Orders
        </button>
      </main>
    );
  }

  return (
    <main className="confirmation-page">
      <div className="confirmation-card">
        <CheckCircle size={75} className="success-icon" />

        <h1>Order Confirmed!</h1>
        <p>
          Thank you for shopping with DailyMart.
          Your order has been placed successfully.
        </p>

        <div className="confirmation-details">
          <div>
            <span>Order ID</span>
            <strong>{order._id}</strong>
          </div>
          <div>
            <span>Order Status</span>
            <strong>{order.orderStatus}</strong>
          </div>
          <div>
            <span>Payment Method</span>
            <strong>Cash on Delivery</strong>
          </div>
          <div>
            <span>Total Amount</span>
            <strong>
              ₹{Number(order.totalAmount).toLocaleString("en-IN")}
            </strong>
          </div>
        </div>

        <button onClick={() => navigate("/orders")}>
          Track My Order
        </button>

        <button
          className="confirmation-secondary"
          onClick={() => navigate("/products")}
        >
          Continue Shopping
        </button>
      </div>
    </main>
  );
}

export default OrderConfirmation;
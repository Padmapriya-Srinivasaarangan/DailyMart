
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelingId, setCancelingId] = useState("");

  const navigate = useNavigate();

  const fetchOrders = async () => {
    try {
      const response = await API.get("/orders/my-orders");
      setOrders(response.data.orders || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load your orders."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmed) return;

    try {
      setCancelingId(orderId);

      await API.put(`/orders/${orderId}/cancel`);

      await fetchOrders();

      alert("Your order has been cancelled successfully!");
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to cancel your order."
      );
    } finally {
      setCancelingId("");
    }
  };

  if (loading) {
    return <main className="orders-page">Loading your orders...</main>;
  }

  return (
    <main className="orders-page">
      <h1>My Orders</h1>

      <p className="orders-subtitle">
        View and track your DailyMart purchases.
      </p>

      {error && <p className="orders-error">{error}</p>}

      {!error && orders.length === 0 && (
        <div className="no-orders">
          <h2>No orders yet!</h2>
          <p>Your placed orders will appear here.</p>
          <button onClick={() => navigate("/products")}>
            Start Shopping
          </button>
        </div>
      )}

      <div className="orders-list">
        {orders.map((order) => (
          <article className="order-card" key={order._id}>
            <div className="order-header">
              <div>
                <span>Order ID</span>
                <strong>{order._id}</strong>
              </div>

              <span className={`order-status ${order.orderStatus?.toLowerCase()}`}>
                {order.orderStatus}
              </span>
            </div>

            <div className="order-products">
              {order.items?.map((item, index) => (
                <div className="order-product" key={item._id || index}>
                  <img
                    src={item.image || "https://placehold.co/100x100?text=DailyMart"}
                    alt={item.name}
                  />

                  <div>
                    <h3>{item.name}</h3>
                    <p>Quantity: {item.quantity}</p>
                    <strong>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </strong>
                  </div>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <div>
                <span>Payment</span>
                <strong>Cash on Delivery</strong>
              </div>

              <div>
                <span>Total</span>
                <strong>
                  ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                </strong>
              </div>
            </div>

            <p className="order-date">
              Ordered on: {new Date(order.createdAt).toLocaleDateString("en-IN")}
            </p>

            {order.orderStatus === "Pending" && (
              <button
                className="cancel-order-btn"
                disabled={cancelingId === order._id}
                onClick={() => handleCancelOrder(order._id)}
              >
                {cancelingId === order._id
                  ? "Cancelling..."
                  : "Cancel Order"}
              </button>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}

export default MyOrders;

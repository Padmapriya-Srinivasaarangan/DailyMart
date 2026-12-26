
import { Routes, Route, Link } from "react-router-dom";
import Register from "./pages/Register";
import Header from "./components/header";
import Footer from "./components/Footer";
import FeaturedProducts from "./components/FeaturedProducts";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import AdminRoute from "./components/AdminRoute";
import Settings from "./pages/Settings";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import MyOrders from "./pages/MyOrders";

import heroImage from "./assets/hero.png";

import "./App.css";


function Home() {
  return (
    <main className="home">

      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">
            EVERYTHING YOU NEED, EVERY DAY.
          </p>

          <h1>Your Everyday Shopping, Made Easy.</h1>

          <p className="hero-description">
            Discover products you love across fashion, groceries,
            electronics, beauty and more.
          </p>

          <Link to="/products" className="shop-button">
            Shop Now
          </Link>
        </div>

        <div className="hero-image-wrap">
          <img src={heroImage} alt="DailyMart shopping collection" />
        </div>
      </section>

      


      {/* 3. Featured Products */}
      <FeaturedProducts />

      

      {/* 5. Why Shop With Us */}
      <section className="benefits-section">
        <div className="section-heading">
          <span className="eyebrow">THE DAILY MART ADVANTAGE</span>
          <h2>Why Shop With Us?</h2>
          <p>We make everyday shopping simple and convenient.</p>
        </div>

        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Get products delivered to your doorstep.</p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">🔒</div>
            <h3>Secure Shopping</h3>
            <p>Enjoy a safe shopping experience.</p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">💳</div>
            <h3>Easy Payments</h3>
            <p>Choose convenient payment options.</p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">⭐</div>
            <h3>Quality Products</h3>
            <p>Explore products for everyday needs.</p>
          </div>
        </div>
      </section>

    </main>
  );
}


function App() {
  return (
    <div className="app">
      <Header />

      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />

  <Route path="/products" element={<Products />} />
  <Route path="/orders" element={<MyOrders />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/checkout" element={<Checkout />} />
  <Route path="/order-confirmation" element={<OrderConfirmation />} />

  <Route path="/settings" element={<Settings />} />

  {/* Admin Dashboard */}
  <Route
    path="/admin"
    element={
      <AdminRoute>
        <Admin />
      </AdminRoute>
    }
  />
</Routes>

      <Footer />
    </div>
  );
}

export default App;

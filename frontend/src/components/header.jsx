
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const { user, logout } = useAuth();
  const { cartCount } = useCart();

  const isHomePage = location.pathname === "/";

  const handleSearch = (e) => {
    e.preventDefault();
    const value = search.trim();

    if (value) {
      navigate(`/products?search=${encodeURIComponent(value)}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const linkStyle = {
    color: "#403653",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: 600
  };

  return (
    <header
      style={{
        minHeight: "82px",
        padding: "15px 5%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "25px",
        flexWrap: "wrap",
        background: "#ffffff",
        borderBottom: "1px solid #eee8f7",
        position: "sticky",
        top: 0,
        zIndex: 100
      }}
    >
      <Link
        to="/"
        style={{
          fontSize: "27px",
          fontWeight: 800,
          color: "#29243a",
          textDecoration: "none"
        }}
      >
        DailyMart<span style={{ color: "#7041c5" }}>.</span>
      </Link>

      {isHomePage && (
        <form
          onSubmit={handleSearch}
          style={{
            display: "flex",
            flex: "1 1 250px",
            maxWidth: "350px",
            height: "44px",
            border: "1px solid #7041c5",
            borderRadius: "8px",
            overflow: "hidden"
          }}
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            style={{
              flex: 1,
              minWidth: 0,
              padding: "10px",
              border: "none",
              outline: "none"
            }}
          />

          <button
            type="submit"
            style={{
              padding: "0 18px",
              border: "none",
              background: "#7041c5",
              color: "#ffffff",
              cursor: "pointer",
              fontWeight: 700
            }}
          >
            Search
          </button>
        </form>
      )}

      <nav
        style={{
          display: "flex",
          alignItems: "center",
          gap: "22px",
          flexWrap: "wrap"
        }}
      >
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/products" style={linkStyle}>Products</Link>

        {user?.role !== "admin" && (
          <Link
            to="/cart"
            style={{
              ...linkStyle,
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            <ShoppingCart size={19} />
            Cart
            <span
              style={{
                background: "#7041c5",
                color: "white",
                borderRadius: "50%",
                minWidth: "21px",
                height: "21px",
                display: "inline-flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "11px",
                padding: "2px"
              }}
            >
              {cartCount}
            </span>
          </Link>
        )}

        {user ? (
          user.role === "admin" ? (
            <>
              <Link to="/admin" style={linkStyle}>
                Admin Dashboard
              </Link>

              <button onClick={handleLogout} style={linkStyle}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/orders" style={linkStyle}>My Orders</Link>
              <Link to="/settings" style={linkStyle}>Settings</Link>

              <button
                onClick={handleLogout}
                style={{
                  ...linkStyle,
                  border: "none",
                  background: "#7041c5",
                  color: "#ffffff",
                  padding: "10px 17px",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                Logout
              </button>
            </>
          )
        ) : (
          <>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/register" style={linkStyle}>Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;

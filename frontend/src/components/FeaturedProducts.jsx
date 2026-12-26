
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, ArrowRight } from "lucide-react";
import API from "../services/api";

// Product images
import apples from "../assets/apples.jpeg";
import speaker from "../assets/Speaker.jpeg";
import denimjean from "../assets/denimjean.jpeg";
import oats from "../assets/oats.jpeg";
import facewash from "../assets/facewash.jpeg";
import smartwatch from "../assets/smartwatch.jpeg";
import hoodie from "../assets/huddie.jpeg";
import dryfruits from "../assets/dryfruits.jpeg";
import shampoo from "../assets/shampoo.jpeg";
import bag from "../assets/bag.jpeg";
import keyboard from "../assets/keyboard.jpeg";
import kurti from "../assets/kurti.jpeg";
import moisturizer from "../assets/moisturizer.jpeg";
import oil from "../assets/oil.jpeg";

// Product name to image mapping
const productImages = {
  "Smart Watch": smartwatch,
  "Bluetooth Speaker": speaker,
  "Mechanical Keyboard": keyboard,
  "Denim Jeans": denimjean,
  "Casual Hoodie": hoodie,
  "Printed Kurti": kurti,
  "Travel Backpack": bag,
  "Fresh Apples": apples,
  "Breakfast Oats": oats,
  "Mixed Dry Fruits": dryfruits,
  "Cooking Oil": oil,
  "Face Wash": facewash,
  "Hair Shampoo": shampoo,
  "Moisturizing Lotion": moisturizer,
};

function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/products");

        const productList = Array.isArray(response.data)
          ? response.data
          : response.data.products || [];

        console.log("FEATURED API RESPONSE:", response.data);
        console.log("TOTAL PRODUCTS:", productList.length);

        // Departments to display
        const departments = [
          "Electronics",
          "Fashion",
          "Groceries",
          "Beauty",
        ];

        console.log(
          "AVAILABLE CATEGORIES:",
          [...new Set(productList.map((p) => p.category))]
        );

        // Select one in-stock product from each department
        const featured = departments
          .map((department) =>
            productList.find(
              (product) =>
                product.category?.toLowerCase() ===
                  department.toLowerCase() &&
                Number(product.stock) > 0
            )
          )
          .filter(Boolean);

        console.log("FEATURED PRODUCTS:", featured);

        setProducts(featured);
      } catch (err) {
        console.error("Featured products error:", err);
        setError("Unable to load featured products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const getProductImage = (product) => {
    return (
      productImages[product.name] ||
      product.image ||
      "https://placehold.co/400x300?text=DailyMart"
    );
  };

  return (
    <section className="featured-section">
      <div className="featured-top">
        <div className="section-heading">
          <span className="eyebrow">OUR PICKS FOR YOU</span>

          <h2>Featured Products</h2>

          <p>
            Explore our favourite picks from every department.
          </p>
        </div>

        <Link to="/products" className="view-all-link">
          View All Products <ArrowRight size={17} />
        </Link>
      </div>

      {loading && (
        <p className="product-message">
          Loading products...
        </p>
      )}

      {error && (
        <p className="product-message">
          {error}
        </p>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="product-message">
          No featured products available yet.
        </p>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="product-grid">
          {products.map((product) => (
            <article
              className="product-card"
              key={product._id}
            >
              <div className="product-image">
                <img
                  src={getProductImage(product)}
                  alt={product.name}
                />

                <span
                  className={`stock-badge ${
                    product.stock > 0
                      ? "available"
                      : "unavailable"
                  }`}
                >
                  {product.stock > 0
                    ? "In Stock"
                    : "Out of Stock"}
                </span>
              </div>

              <div className="product-info">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <div className="product-bottom">
                  <strong>
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </strong>

                  <Link
                    to="/products"
                    className="product-cart-link"
                    aria-label={`View ${product.name}`}
                  >
                    <ShoppingCart size={18} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default FeaturedProducts;

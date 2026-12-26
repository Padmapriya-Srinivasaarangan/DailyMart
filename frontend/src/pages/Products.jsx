
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ShoppingCart, Search } from "lucide-react";
import API from "../services/api";
import { useCart } from "../context/CartContext";

// Product images
import dryfruits from "../assets/dryfruits.jpeg";
import apples from "../assets/apples.jpeg";
import bag from "../assets/bag.jpeg";
import bodywash from "../assets/bodywash.jpeg";
import brushes from "../assets/brushes.jpeg";
import cap from "../assets/cap.jpeg";
import chococookies from "../assets/chococookies.jpeg";
import conditioner from "../assets/conditionar.jpeg";
import denimjean from "../assets/denimjean.jpeg";
import facewash from "../assets/facewash.jpeg";
import handcream from "../assets/handcream.jpeg";
import hoodie from "../assets/huddie.jpeg";
import keyboard from "../assets/keyboard.jpeg";
import kurti from "../assets/kurti.jpeg";
import lapstand from "../assets/lapstand.jpeg";
import lipbalm from "../assets/lipbalm.jpeg";
import moisturizer from "../assets/moisturizer.jpeg";
import muffler from "../assets/muffler.jpeg";
import multigraincereal from "../assets/multigraincereal.jpeg";
import oats from "../assets/oats.jpeg";
import oil from "../assets/oil.jpeg";
import orgrice from "../assets/org rice.jpeg";
import powerbank from "../assets/pb.jpeg";
import shampoo from "../assets/shampoo.jpeg";
import shirt from "../assets/shirt.jpeg";
import shoes from "../assets/shoes.jpeg";
import smartwatch from "../assets/smartwatch.jpeg";
import speaker from "../assets/Speaker.jpeg";
import spf50 from "../assets/spf50.jpeg";
import teapowder from "../assets/teapowder.jpeg";
import usb from "../assets/usb.jpeg";
import watch from "../assets/watch.jpeg";
import webcam from "../assets/webcam.jpeg";
import wheatflour from "../assets/wheatflour.jpeg";
import wirelessmouse from "../assets/wirelessmouse.jpeg";
import tshirt from "../assets/tshirt.png";
import grocerypack from "../assets/grocerypack.png";
import skincare from "../assets/skincare.png";

// Product name to image mapping
const productImages = {
  "Fresh Apples": apples,
  "Travel Backpack": bag,
  "Bluetooth Speaker": speaker,
  "Sports Cap": cap,
  "Breakfast Oats": oats,
  "Denim Jeans": denimjean,
  "Casual Hoodie": hoodie,
  "Mechanical Keyboard": keyboard,
  "Printed Kurti": kurti,
  "Laptop Stand": lapstand,
  "Cotton Scarf": muffler,
  "Organic Rice": orgrice,
  "Power Bank": powerbank,
  "Cotton Shirt": shirt,
  "Casual Sneakers": shoes,
  "Smart Watch": smartwatch,
  "Classic Wrist Watch": watch,
  "HD Webcam": webcam,
  "Whole Wheat Flour": wheatflour,
  "Wireless Mouse": wirelessmouse,
  "USB-C Charger": usb,
  "Mixed Breakfast Cereal": multigraincereal,
  "Multigrain Cereal": multigraincereal,
  "Chocolate Cookies": chococookies,
  "tshirt": tshirt,
  "Body Wash": bodywash,
  "Makeup Brushes": brushes,
  "Makeup Brush Set": brushes,
  "Hair Brushes": brushes,
  "Conditioner": conditioner,
  "Face Wash": facewash,
  "Hand Cream": handcream,
  "Lip Balm": lipbalm,
  "Moisturizer": moisturizer,
  "Moisturizing Lotion": moisturizer,
  "Shampoo": shampoo,
  "Hair Shampoo": shampoo,
  "Sunscreen SPF 50": spf50,
  "Skincare": skincare,
  "grocerypack": grocerypack,
  "Cooking Oil": oil,
  "Tea Powder": teapowder,
  "Premium Tea": teapowder,
  "Dry Fruits": dryfruits,
  "Mixed Dry Fruits": dryfruits,
};

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Groceries",
    "Beauty"
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");
        setProducts(response.data.products || []);
      } catch (err) {
        console.error("Product error:", err);
        setError("Unable to load products. Please try again.");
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

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category.toLowerCase() === category.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const handleSearch = (value) => {
    setSearch(value);

    if (value.trim()) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  };

  return (
    <main className="products-page">
      <section className="products-heading">
        <span className="eyebrow">DISCOVER DAILY MART</span>
        <h1>Shop All Products</h1>
        <p>Find everything you need, all in one place.</p>
      </section>

      <section className="products-toolbar">
        <div className="products-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>

        <div className="category-filters">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active-filter" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="products-listing">
        <div className="products-count">
          <h2>{category === "All" ? "All Products" : category}</h2>
          <span>{filteredProducts.length} products found</span>
        </div>

        {loading && (
          <p className="product-message">Loading products...</p>
        )}

        {error && (
          <p className="product-message">{error}</p>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="product-message">No products found.</p>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product._id}>
                <div className="product-image">
                  <img
                    src={getProductImage(product)}
                    alt={product.name}
                  />

                  <span
                    className={`stock-badge ${
                      product.stock > 0 ? "available" : "unavailable"
                    }`}
                  >
                    {product.stock > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                <div className="product-info">
                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <div className="product-bottom">
                    <strong>
                      ₹{Number(product.price).toLocaleString("en-IN")}
                    </strong>

                    <button
                      className="product-cart-link"
                      disabled={product.stock <= 0}
                      onClick={() => addToCart(product)}
                      aria-label={`Add ${product.name} to cart`}
                    >
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Products;

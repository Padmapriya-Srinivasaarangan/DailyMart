
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import {
  Package,
  PlusCircle,
  Trash2,
  Pencil,
  ShoppingBag,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

function Admin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  const initialForm = {
    name: "",
    description: "",
    price: "",
    category: "Electronics",
    image: "",
    stock: "",
  };

  const [form, setForm] = useState(initialForm);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await API.get("/products");
      setProducts(response.data.products || []);
    } catch (err) {
      setError("Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const productData = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      };

      if (editingId) {
        await API.put(`/products/${editingId}`, productData);
        setMessage("Product updated successfully!");
      } else {
        await API.post("/products", productData);
        setMessage("Product added successfully!");
      }

      setForm(initialForm);
      setEditingId(null);
      await fetchProducts();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save product."
      );
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price ?? "",
      category: product.category || "Electronics",
      image: product.image || "",
      stock: product.stock ?? "",
    });

    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to remove this product?")) {
      return;
    }

    try {
      await API.delete(`/products/${id}`);
      setMessage("Product removed successfully!");
      await fetchProducts();
    } catch (err) {
      setError("Unable to delete product.");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div>
          <span className="eyebrow">DAILYMART MANAGEMENT</span>
          <h1>Admin Dashboard</h1>
          <p>Welcome, {user?.name || "Admin"}!</p>
        </div>

        <button className="admin-logout" onClick={handleLogout}>
          <LogOut size={17} /> Logout
        </button>
      </header>

      <section className="admin-stats">
        <div className="admin-stat-card">
          <Package size={25} />
          <div>
            <h2>{products.length}</h2>
            <p>Active Products</p>
          </div>
        </div>

        <div className="admin-stat-card">
          <LayoutDashboard size={25} />
          <div>
            <h2>4</h2>
            <p>Departments</p>
          </div>
        </div>

        <div className="admin-stat-card">
          <ShoppingBag size={25} />
          <div>
            <h2>COD</h2>
            <p>Payment Method</p>
          </div>
        </div>
      </section>

      <section className="admin-form-section">
        <div className="admin-section-heading">
          <div>
            <span className="eyebrow">PRODUCT MANAGEMENT</span>
            <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>
          </div>
          <PlusCircle size={27} />
        </div>

        {message && <p className="admin-success">{message}</p>}
        {error && <p className="admin-error">{error}</p>}

        <form className="admin-product-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <input
              name="name"
              placeholder="Product Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Groceries">Groceries</option>
              <option value="Beauty">Beauty</option>
            </select>

            <input
              name="price"
              type="number"
              min="0"
              placeholder="Price (₹)"
              value={form.price}
              onChange={handleChange}
              required
            />

            <input
              name="stock"
              type="number"
              min="0"
              placeholder="Stock Quantity"
              value={form.stock}
              onChange={handleChange}
              required
            />

            <input
              name="image"
              placeholder="Product Image URL"
              value={form.image}
              onChange={handleChange}
            />
          </div>

          <textarea
            name="description"
            placeholder="Product Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <div className="admin-form-actions">
            <button type="submit" className="admin-submit">
              {editingId ? "Update Product" : "Add Product"}
            </button>

            {editingId && (
              <button
                type="button"
                className="admin-cancel"
                onClick={() => {
                  setEditingId(null);
                  setForm(initialForm);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="admin-products-section">
        <div className="admin-section-heading">
          <div>
            <span className="eyebrow">YOUR STORE</span>
            <h2>Manage Products</h2>
          </div>
          <Package size={27} />
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>
                      <div className="admin-product-name">
                        {product.image && (
                          <img src={product.image} alt={product.name} />
                        )}
                        {product.name}
                      </div>
                    </td>
                    <td>{product.category}</td>
                    <td>₹{Number(product.price).toLocaleString("en-IN")}</td>
                    <td>{product.stock}</td>
                    <td>
                      <div className="admin-actions">
                        <button
                          onClick={() => handleEdit(product)}
                          aria-label="Edit product"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(product._id)}
                          aria-label="Delete product"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default Admin;

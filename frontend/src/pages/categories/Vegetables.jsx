import React, { useEffect, useState } from "react";
import "../../styles/Category.css";
import { useCart } from "../../context/CartContext";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

axios.defaults.withCredentials = true;

const Vegetable = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products?category=vegetable");
        setProducts(res.data);
      } catch (error) {
        console.error("Error fetching vegetable products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <h2 className="loading-text">Loading Vegetables...</h2>;

  return (
    <div className="category-page">
      <h1>Fresh Vegetables 🥦</h1>
      <div className="items-grid">
        {products.length === 0 ? (
          <p>No vegetable products found.</p>
        ) : (
          products.map((item) => (
            <div className="item-card" key={item._id}>
              <img src={`http://localhost:5000${item.image}`} alt={item.name} />
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <button
                className="btn"
                onClick={() => {
                  addToCart(item);
                  toast.success(`${item.name} added to cart!`, {
                    position: "top-right",
                    autoClose: 2000,
                    hideProgressBar: false,
                    pauseOnHover: true,
                    draggable: true,
                    theme: "colored",
                  });
                }}
              >
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
      <ToastContainer />
    </div>
  );
};

export default Vegetable;

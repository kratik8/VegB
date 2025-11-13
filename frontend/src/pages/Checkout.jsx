import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";   // ✅ Use CartContext
import "../styles/Checkout.css";

axios.defaults.withCredentials = true;

const Checkout = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const { cartItems, clearCart } = useCart(); // ✅ Use cartItems from context
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/customers/me")
      .then((response) => {
        setUser(response.data.user);
      })
      .catch(() => {
        toast.error("Please login first");
        navigate("/login");
      });
  }, [navigate]);

  const handlePlaceOrder = async () => {
    if (!user) return toast.error("Please login first");
    if (cartItems.length === 0) return toast.error("Cart is empty");

    setLoading(true);

    try {
      const payload = {
        cartItems,       // ✅ Correct field name (backend expects this)
        paymentMethod,
      };

      await axios.post("http://localhost:5000/api/orders/checkout", payload);

      toast.success("Order placed successfully!");
      clearCart();  // ✅ Empty cart AFTER order
      navigate("/orders");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="section">
        <h2>User Details</h2>
        {user ? <p>Name: {user.name}</p> : <p>Loading...</p>}
      </div>

      <div className="section">
        <h2>Cart Summary</h2>
        {cartItems.length > 0 ? (
          cartItems.map((item, index) => (
            <div key={index} className="cart-item">
              <p>{item.name} — {item.quantity} × ₹{item.price}</p>
            </div>
          ))
        ) : (
          <p>Your cart is empty</p>
        )}
      </div>

      <div className="section">
        <h2>Payment Method</h2>
        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="COD">Cash on Delivery</option>
          <option value="ONLINE">Online Payment</option>
        </select>
      </div>

      <button onClick={handlePlaceOrder} disabled={loading}>
        {loading ? "Placing Order..." : "Place Order"}
      </button>
    </div>
  );
};

export default Checkout;

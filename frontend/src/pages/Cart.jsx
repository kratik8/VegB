import React from "react";
import { useCart } from "../context/CartContext";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/Cart.css";

const Cart = () => {
  const {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    updateCartQuantity,
  } = useCart();

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // ✅ Add product to MongoDB (only if logged in)
  const syncCartWithDB = async (item) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      toast.warn("Please login or register to save items to cart!");
      window.location.href = "/login";
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/cart/add", {
        userId: user._id,
        product: item,
      });
      toast.success(`${item.name} saved to your cart successfully!`);
    } catch (error) {
      console.error("Error saving cart:", error);
      toast.error("Failed to save to cart. Please try again.");
    }
  };

  // Helper function for manual quantity change
  const handleQuantityChange = (item, value) => {
    const newQuantity = parseFloat(value);

    if (isNaN(newQuantity) || newQuantity <= 0) {
      removeFromCart(item);
      toast.info(`${item.name} removed from cart`);
    } else {
      updateCartQuantity(item.name, newQuantity);
      toast.success(`${item.name} quantity updated`);
    }
  };

  return (
    <div className="cart-container">
      <ToastContainer position="top-right" autoClose={1500} />
      <h2 className="cart-title">Your Cart 🛒</h2>

      {cartItems.length === 0 ? (
        <div className="empty-cart">Your cart is empty!</div>
      ) : (
        <>
          {cartItems.map((item, i) => (
            <div key={i} className="cart-item">
              <div className="item-info">
                <h3>{item.name}</h3>
                <p>Price: ₹{item.price}</p>
                <p>Total: ₹{(item.price * item.quantity).toFixed(2)}</p>
              </div>

              <div className="item-controls">
                <div className="quantity-section">
                  <button
                    onClick={() => {
                      const newQty = item.quantity - 1;
                      if (newQty <= 0) {
                        removeFromCart(item);
                        toast.info(`${item.name} removed from cart`);
                      } else {
                        updateCartQuantity(item.name, newQty);
                        toast.success(`${item.name} quantity updated`);
                      }
                    }}
                  >
                    -
                  </button>

                  <input
                    type="number"
                    step="0.25"
                    min="0.25"
                    value={item.quantity}
                    onChange={(e) =>
                      handleQuantityChange(item, e.target.value)
                    }
                  />

                  <button
                    onClick={() => {
                      addToCart(item);
                      syncCartWithDB(item); // ✅ save to DB when user logged in
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}

          <h3 className="cart-total">Total Amount: ₹{total.toFixed(2)}</h3>

          <div className="cart-actions">
            <button
              onClick={() => {
                clearCart();
                toast.info("Cart cleared successfully!");
              }}
              className="clear-btn"
            >
              Clear Cart
            </button>

            <button
              className="checkout-btn"
              onClick={() => {
                const user = JSON.parse(localStorage.getItem("user"));
                if (!user) {
                  toast.warn("Please login to proceed to checkout!");
                  window.location.href = "/login";
                } else {
                  toast.success("Proceeding to checkout...");
                  window.location.href = "/checkout";
                }
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;

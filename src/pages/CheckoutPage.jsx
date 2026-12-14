
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import { useCart, clearCart } from "../store/cartStore";
import { getCsrfToken } from "../api/csrf";

export default function CheckoutPage() {
  const cartItems = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    address: "",
  });

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();

  if (cartItems.length === 0) return;

  const invalidItem = cartItems.some(
    (item) => !Number.isInteger(item.variantId)
  );

  if (invalidItem) {
    alert("Please remove old items and add them to the cart again.");
    return;
  }

  const orderData = {
    shippingName: form.name.trim(),
    shippingPhone: form.phone.trim(),
    shippingAddress: `${form.city.trim()}, ${form.address.trim()}`,
    items: cartItems.map((item) => ({
      variantId: item.variantId,
      quantity: item.qty,
    })),
  };

  try {
    const csrf = await getCsrfToken();

    const response = await fetch("http://localhost:8080/api/orders", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        [csrf.headerName]: csrf.token,
      },
      body: JSON.stringify(orderData),
    });

    if (response.status === 401 || response.status === 403) {
      alert("Authorization error. Please sign in again.");
      return;
    }

    if (!response.ok) {
      throw new Error(`Order failed: ${response.status}`);
    }

   
const order = await response.json();

clearCart();

alert(`Order #${order.id} placed successfully!`);

  } catch (error) {
    console.error("Checkout error:", error);
    alert("Could not place your order. Please try again.");
  }
};


  const inputStyle = {
    width: "100%",
    padding: "14px",
    background: "#111",
    border: "1px solid #444",
    borderRadius: "6px",
    color: "#fff",
    fontSize: "15px",
    boxSizing: "border-box",
  };

  return (
    <>
      <Header />

      <main
        style={{
          maxWidth: "1100px",
          margin: "60px auto",
          padding: "30px",
          color: "#fff",
        }}
      >
        <h1 style={{ marginBottom: "35px" }}>Checkout</h1>

        {cartItems.length === 0 ? (
          <div>
            <p>Your cart is empty.</p>
            <Link to="/catalog/all" style={{ color: "#ff2993" }}>
              Continue shopping
            </Link>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "50px",
            }}
          >
            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              <h2>Delivery information</h2>

              <input
                style={inputStyle}
                type="text"
                name="name"
                placeholder="Full name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                style={inputStyle}
                type="tel"
                name="phone"
                placeholder="Phone number"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <input
                style={inputStyle}
                type="text"
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
                required
              />

              <input
                style={inputStyle}
                type="text"
                name="address"
                placeholder="Delivery address"
                value={form.address}
                onChange={handleChange}
                required
              />

              <button
                type="submit"
                className="btn"
                style={{
                  background: "#ec298c",
                  color: "#000",
                  padding: "16px",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Place order
              </button>
            </form>

            <section
              style={{
                background: "#111",
                padding: "25px",
                borderRadius: "10px",
                alignSelf: "start",
              }}
            >
              <h2 style={{ marginBottom: "25px" }}>Order summary</h2>

              {cartItems.map((item, index) => (
                <div
                  key={`${item.id}-${item.size}-${index}`}
                  style={{
                    display: "flex",
                    gap: "15px",
                    marginBottom: "20px",
                    alignItems: "center",
                  }}
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    style={{
                      width: "75px",
                      height: "85px",
                      objectFit: "cover",
                      borderRadius: "5px",
                    }}
                  />

                  <div>
                    <p>{item.name}</p>
                    <p style={{ color: "#aaa" }}>
                      Size: {item.size} · Qty: {item.qty}
                    </p>
                    <p>${item.price * item.qty}</p>
                  </div>
                </div>
              ))}

              <div
                style={{
                  borderTop: "1px solid #444",
                  paddingTop: "20px",
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: "bold",
                  fontSize: "20px",
                }}
              >
                <span>Total</span>
                <span>${total}</span>
              </div>
            </section>
          </div>
        )}
      </main>
    </>
  );
}

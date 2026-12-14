
import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  useCart,
  itemKey,
  changeQty,
  removeFromCart,
  restoreItem,
} from "../store/cartStore";

export default function Cart({ isOpen, onClose }) {
  const navigate = useNavigate();

  const cartItems = useCart();
  const [removed, setRemoved] = useState(null);
  const timer = useRef(null);

  const handleRemove = (key) => {
    const result = removeFromCart(key);
    if (!result) return;

    setRemoved(result);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setRemoved(null), 5000);
  };

  const handleUndo = () => {
    if (removed) {
      restoreItem(removed);
      setRemoved(null);
    }
  };

  const handleCheckout = () => {
    onClose();
    navigate("/checkout");
  };

  const count = cartItems.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const notification = removed && (
    <div className="cart-notification">
      Item removed · <span onClick={handleUndo}>Undo</span>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div
        className="cart-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-header">
          <h2>Ur Cart {count > 0 && `(${count})`}</h2>

          <button
            className="cart-close-btn"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="cart-content">
          {cartItems.length === 0 ? (
            <>
              {notification}

              <div className="cart-empty-box">
                <svg
                  className="cart-empty-svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>

                <p className="cart-empty-heading">
                  Your cart is empty
                </p>

                <p className="cart-empty-note">
                  Nothing here yet. Go find something loud.
                </p>

                <Link
                  to="/catalog/all"
                  className="btn cart-empty-link"
                  onClick={onClose}
                >
                  Shop All
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="cart-items-list">
                {cartItems.map((item) => {
                  const key = itemKey(item);

                  return (
                    <div key={key} className="cart-item">
                      <div className="cart-item-image">
                        <img src={item.img} alt={item.name} />
                      </div>

                      <div className="cart-item-details">
                        <h3>{item.name}</h3>

                        <p className="cart-item-size">
                          Size: {item.size}
                        </p>

                        <p className="cart-item-price">
                          ${item.price}
                        </p>

                        <div className="cart-item-row">
                          <div className="cart-item-qty">
                            <button
                              onClick={() => changeQty(key, -1)}
                            >
                              -
                            </button>

                            <span>{item.qty}</span>

                            <button
                              onClick={() => changeQty(key, 1)}
                            >
                              +
                            </button>
                          </div>

                          <button
                            onClick={() => handleRemove(key)}
                            className="remove-btn"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {notification}
            </>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Subtotal:</span>
              <span>${total}</span>
            </div>

            <p className="cart-taxes">
              Shipping & taxes calculated at checkout
            </p>

            <button
              type="button"
              className="btn cart-checkout-btn"
              onClick={handleCheckout}
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

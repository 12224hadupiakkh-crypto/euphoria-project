import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import MobileMenu from "./MobileMenu";
import SearchModal from "./SearchModal";
import Cart from "./Cart";
import { useCart } from "../store/cartStore";

export default function Header({ overlay = false }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Кошик відкривається сам, коли кількість товарів у ньому збільшилась.
  const cartItems = useCart();
  const count = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const previousCount = useRef(count);

  useEffect(() => {
    if (count > previousCount.current) setIsCartOpen(true);
    previousCount.current = count;
  }, [count]);

  return (
    <>
      <div className={overlay ? "header header-overlay" : "header"}>
        <div className="header-inner">
          <button className="icon-btn" aria-label="Menu" onClick={() => setIsMenuOpen(true)}>
            <svg viewBox="0 0 24 24"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" /></svg>
          </button>

          <Link className="logo" to="/" aria-label="Euphoria">
            <img src="/images/logo.png" alt="EUPHORIA" />
          </Link>

          <div className="icons">
            <button className="icon-btn" aria-label="Cart" onClick={() => setIsCartOpen(true)}>
              <svg viewBox="0 0 24 24"><path d="M18 6h-2a4 4 0 0 0-8 0H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm-6-2a2 2 0 0 1 2 2h-4a2 2 0 0 1 2-2zm6 15H6V8h2v2h2V8h4v2h2V8h2z" /></svg>
            </button>
            <Link className="icon-btn" to="/login" aria-label="Account">
              <svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-3.3 0-8 1.7-8 5v2h16v-2c0-3.3-4.7-5-8-5z" /></svg>
            </Link>
            <button className="icon-btn" aria-label="Search" onClick={() => setIsSearchOpen(true)}>
              <svg viewBox="0 0 24 24"><path d="M15.5 14h-.8l-.3-.3A6.5 6.5 0 1 0 14 15.5l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z" /></svg>
            </button>
          </div>
        </div>
      </div>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
import { useState } from "react";
import { Link } from "react-router-dom";

export default function MobileMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="mobile-menu-overlay" onClick={onClose}>
      <div className="mobile-menu-panel" onClick={(e) => e.stopPropagation()}>
        
        <div className="mobile-menu-header">
          <div className="mobile-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input type="text" placeholder="Search" />
          </div>
          <button className="mobile-close-btn" onClick={onClose}>×</button>
        </div>

        <nav className="mobile-nav">
          <Link to="/catalog/all" onClick={onClose}>Shop All <span>›</span></Link>
          <Link to="/catalog/hoodies" onClick={onClose}>Hoodies <span>›</span></Link>
          <Link to="/catalog/tops" onClick={onClose}>Tops <span>›</span></Link>
          <Link to="/catalog/shoes" onClick={onClose}>Shoes <span>›</span></Link>
          <Link to="/catalog/accessories" onClick={onClose}>Accessories <span>›</span></Link>
          <Link to="/lookbook" onClick={onClose}>Lookbook <span>›</span></Link>
        </nav>

        <div className="mobile-socials">
          <a href="#instagram" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
          </a>
          <a href="#tiktok" aria-label="TikTok">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.43 5.7 3 0 5.43-2.42 5.43-5.43V8.38a7.3 7.3 0 0 0 4.77 1.92V7.23s-1.82.09-3.02-1.41z" /></svg>
          </a>
          <a href="#telegram" aria-label="Telegram">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.5 3.2 2.6 10.5c-1 .4-1 1 0 1.3l4.8 1.5 1.8 5.6c.2.6.8.7 1.2.3l2.7-2.5 4.9 3.6c.9.5 1.5.2 1.8-.8L22.8 4.4c.3-1.1-.4-1.6-1.3-1.2z" /></svg>
          </a>
        </div>
      </div>
    </div>
  );
}
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

export default function DeliveryPage() {
  // Стан для вибраного варіанту (null означає, що нічого не вибрано)
  const [selectedOption, setSelectedOption] = useState(null);

  // Ефект для відстеження кліку поза картками
  useEffect(() => {
    const handleClickOutside = (e) => {
      // Якщо клік не по картці (немає класу .shipping-card), знімаємо виділення
      if (!e.target.closest('.shipping-card')) {
        setSelectedOption(null);
      }
    };

    document.addEventListener('click', handleClickOutside);
    
    // Очищення при розмонтуванні компонента
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  return (
    <>
      <Header />
      <main className="page info-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / Delivery
        </nav>

        <div className="info-layout">
          <aside className="info-sidebar">
            <Link to="/delivery" className="active">Delivery</Link>
            <Link to="/returns">Returns</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/contact">Contact</Link>
          </aside>

          <div className="info-content">
            <h1 className="info-title">Delivery</h1>

            <h2 className="info-subtitle">Shipping Options</h2>
            <div className="shipping-options">
              {/* Картка Standard */}
              <div 
                className={`shipping-card ${selectedOption === 'standard' ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation(); // Зупиняємо спливання, щоб не спрацював клік поза карткою
                  setSelectedOption('standard');
                }}
              >
                <h3>Standard</h3>
                <p>7-14 business days</p>
                <p>$10</p>
              </div>

              {/* Картка Express */}
              <div 
                className={`shipping-card ${selectedOption === 'express' ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation(); // Зупиняємо спливання
                  setSelectedOption('express');
                }}
              >
                <div className="shipping-card-header">
                  <h3>Express</h3>
                  <span className="shipping-badge">Fastest</span>
                </div>
                <p>3-5 business days</p>
                <p>$25</p>
              </div>
            </div>

            <div className="info-block">
              <h2 className="info-subtitle">Free Shipping</h2>
              <p>Free shipping on orders over $150.</p>
            </div>

            <div className="info-block">
              <h2 className="info-subtitle">Processing Time</h2>
              <p>Orders ship within 1-3 business days.</p>
            </div>

            <div className="info-block">
              <h2 className="info-subtitle">Tracking</h2>
              <p>We email you a tracking number as soon as your order ships.</p>
            </div>

            <div className="info-block">
              <h2 className="info-subtitle">Worldwide Delivery, Customs and Duties</h2>
              <p>Worldwide delivery, customs and duties are paid by the recipient.</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("/api/products", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("HTTP " + response.status);
        }

        const data = await response.json();
        setProducts(data.filter((product) => product.isActive));
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Search error:", err);
          setError("Failed to load products.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, [isOpen]);

  const search = query.trim().toLowerCase();

const results = search
  ? products.filter((product) => {
      const name = product.name.toLowerCase();
      const description = String(product.description).toLowerCase();

      return name.includes(search)
        ? true
        : description.includes(search);
    })
  : [];
  if (!isOpen) return null;

  return (
    <div className="search-modal-overlay" onClick={onClose}>
      <div
        className="search-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="search-modal-input-wrapper">
          <svg
            className="search-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>

          <input
            type="text"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />

          <button
            className="search-close-btn"
            onClick={onClose}
            aria-label="Close search"
          >
            ×
          </button>
        </div>

        {search && (
          <div
            className="search-results"
            style={{
              maxHeight: "350px",
              overflowY: "auto",
              padding: "12px 20px"
            }}
          >
            {loading ? (
              <p>Loading...</p>
            ) : error ? (
              <p>{error}</p>
            ) : results.length === 0 ? (
              <p>No products found.</p>
            ) : (
              results.map((product) => (
                <Link
                  key={product.id}
                  to={"/product/" + product.slug}
                  onClick={() => {
                    setQuery("");
                    onClose();
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "10px 0",
                    color: "inherit",
                    textDecoration: "none",
                    borderBottom: "1px solid #333"
                  }}
                >
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    style={{
                      width: "50px",
                      height: "60px",
                      objectFit: "cover"
                    }}
                  />

                  <div>
                    <div>{product.name}</div>
                    <div>${Number(product.price).toFixed(2)}</div>
                  </div>
                </Link>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
import { useState } from "react";

// Тут задані найменша та найбільша ціна.
const MIN_PRICE = 69;
const MAX_PRICE = 299;
const START_PRICE = { min: MIN_PRICE, max: MAX_PRICE };
const START_STOCK = { inStock: false, outOfStock: false };

// Ця функція переводить ціну у відсотки довжини повзунка.
const toPercent = (price) =>
  ((Math.min(Math.max(price, MIN_PRICE), MAX_PRICE) - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100;

export default function FilterMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [openSection, setOpenSection] = useState(null);
  const [sortBy, setSortBy] = useState(null);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [priceRange, setPriceRange] = useState(START_PRICE);
  const [availability, setAvailability] = useState(START_STOCK);
  const [isApplied, setIsApplied] = useState(false);

  const toggleSection = (section) => setOpenSection(openSection === section ? null : section);

  const handleSort = (value) => {
    setSortBy(value);
    setIsApplied(false);
  };

  const handleSizeClick = (size) => {
    setSelectedSizes((prev) => (prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]));
    setIsApplied(false);
  };

  const handlePrice = (key, value) => {
    setPriceRange((prev) => ({ ...prev, [key]: value }));
    setIsApplied(false);
  };

  // Ця функція не дає ціні вийти за дозволені межі.
  const fixPrice = (key) => {
    setPriceRange((prev) => {
      const lowest = key === "min" ? MIN_PRICE : prev.min;
      const highest = key === "min" ? prev.max : MAX_PRICE;
      return { ...prev, [key]: Math.min(Math.max(prev[key], lowest), highest) };
    });
  };

  const handleAvailability = (key) => {
    setAvailability((prev) => ({ ...prev, [key]: !prev[key] }));
    setIsApplied(false);
  };

  // Ця функція скидає всі фільтри.
  const handleClear = () => {
    setSortBy(null);
    setSelectedSizes([]);
    setPriceRange(START_PRICE);
    setAvailability(START_STOCK);
    setIsApplied(false);
  };

  const header = (id, title) => (
    <div className={`filter-group-header ${openSection === id ? "active" : ""}`} onClick={() => toggleSection(id)}>
      {title} <span className="arrow-icon"></span>
    </div>
  );

  return (
    <div className="filter-wrapper">
      <button className={`filter-btn ${isOpen ? "filter-btn-active" : ""}`} onClick={() => setIsOpen(!isOpen)}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6" />
        </svg>
        Filter
      </button>

      {isOpen && (
        <div className="filter-dropdown">
          <div className="filter-header">
            <h3>FILTER</h3>
            <button onClick={() => setIsOpen(false)} className="filter-close-btn">×</button>
          </div>

          <div className="filter-group">
            {header("sort", "Sort By")}
            {openSection === "sort" && (
              <div className="filter-options">
                {[["low-high", "Price, Low To High"], ["high-low", "Price, High To Low"]].map(([value, text]) => (
                  <label key={value} className="radio-label">
                    <input type="radio" name="sort" checked={sortBy === value} onChange={() => handleSort(value)} />
                    <span className="custom-radio"></span>
                    {text}
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="filter-group">
            {header("size", "Size")}
            {openSection === "size" && (
              <div className="filter-options sizes-options">
                {["XS", "S", "M", "L", "XL"].map((size) => (
                  <button
                    key={size}
                    className={`filter-size-btn ${selectedSizes.includes(size) ? "active" : ""}`}
                    onClick={() => handleSizeClick(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="filter-group">
            {header("price", "Price")}
            {openSection === "price" && (
              <div className="filter-options price-range">
                <div className="price-range-row">
                  <span>From</span>
                  <span>To</span>
                </div>
                <div className="price-range-track">
                  {/* Це рожева смуга між двома точками. */}
                  <span
                    style={{
                      position: "absolute",
                      top: 5,
                      height: 4,
                      background: "var(--pink)",
                      left: `${toPercent(priceRange.min)}%`,
                      right: `${100 - toPercent(priceRange.max)}%`,
                    }}
                  />
                  <input
                    type="range"
                    aria-label="Minimum price"
                    min={MIN_PRICE}
                    max={MAX_PRICE}
                    value={priceRange.min}
                    onChange={(e) => handlePrice("min", Math.min(Number(e.target.value), priceRange.max))}
                    style={{ zIndex: priceRange.min > (MIN_PRICE + MAX_PRICE) / 2 ? 2 : 1 }}
                  />
                  <input
                    type="range"
                    aria-label="Maximum price"
                    min={MIN_PRICE}
                    max={MAX_PRICE}
                    value={priceRange.max}
                    onChange={(e) => handlePrice("max", Math.max(Number(e.target.value), priceRange.min))}
                    style={{ zIndex: 1 }}
                  />
                </div>
                <div className="price-range-row">
                  {["min", "max"].map((key) => (
                    <input
                      key={key}
                      type="text"
                      inputMode="numeric"
                      className="price-input-field"
                      value={`$${priceRange[key]}`}
                      onChange={(e) => handlePrice(key, Number(e.target.value.replace(/\D/g, "")))}
                      onBlur={() => fixPrice(key)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="filter-group">
            {header("availability", "Availability")}
            {openSection === "availability" && (
              <div className="filter-options">
                {[["inStock", "In Stock"], ["outOfStock", "Out Of Stock"]].map(([key, text]) => (
                  <label key={key} className="checkbox-label">
                    <input type="checkbox" checked={availability[key]} onChange={() => handleAvailability(key)} />
                    <span className="custom-checkbox"></span>
                    {text}
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="filter-actions">
            <button className="btn-clear" onClick={handleClear}>Clear</button>
            <button className="btn-apply" style={isApplied ? { background: "#888" } : undefined} onClick={() => setIsApplied(true)}>
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
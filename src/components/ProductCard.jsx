import { useState } from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const [selected, setSelected] = useState(null);

  return (
    <article className="product">
      <div className="product-photo">
        {/* Обгортка Link для переходу на сторінку товару */}
        <Link to={`/product/${product.id}`}>
          <img src={product.img} alt={product.name} />
        </Link>

        <div className="sizes" role="group" aria-label="Size">
          {product.sizes.map(({ label, inStock }) => (
            <button
              key={label}
              type="button"
              className={selected === label ? "size size-active" : "size"}
              disabled={!inStock}
              onClick={(e) => {
                e.preventDefault(); // Щоб клік на розмір не перекидав на сторінку товару
                setSelected(selected === label ? null : label);
              }}
              aria-pressed={selected === label}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <Link className="product-name" to={`/product/${product.id}`}>
        {product.name}
      </Link>
      <p className="product-price">${product.price}</p>
    </article>
  );
}
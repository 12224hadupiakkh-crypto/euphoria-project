import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import { products as localProducts } from "../data/products";
import { addToCart } from "../store/cartStore";

function Accordion({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="accordion">
      <button className={`accordion-btn ${isOpen ? "active" : ""}`} onClick={() => setIsOpen(!isOpen)}>
        {title}
        <span className="accordion-icon">{isOpen ? "⌃" : "⌄"}</span>
      </button>
      {/* Висота блоку плавно змінюється під час відкриття та закриття. */}
      <div
        style={{
          display: "grid",
          gridTemplateRows: isOpen ? "1fr" : "0fr",
          opacity: isOpen ? 1 : 0,
          visibility: isOpen ? "visible" : "hidden",
          transition: "grid-template-rows .45s ease, opacity .45s ease, visibility .45s",
        }}
      >
        <div style={{ overflow: "hidden", minHeight: 0 }}>
          <div className="accordion-content">{children}</div>
        </div>
      </div>
    </div>
  );
}

function ProductView({ product }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);
  const [mainImage, setMainImage] = useState(product.img);
  const [brokenImages, setBrokenImages] = useState([]);

  const images = product.images?.length ? product.images : [product.img];
  const allImages = [...new Set([product.img, ...images])].filter(Boolean);
const recommended = localProducts
  .filter((p) => p.id !== product.id)
  .slice(0, 4);
  // Новий товар відкривається з початку сторінки.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSize = (label) => {
    setSelectedSize(selectedSize === label ? null : label);
    setSizeError(false);
  };
  // Без вибраного розміру товар у кошик не додається.
  const handleAdd = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    
const selectedVariant = product.sizes.find(
  (size) => size.label === selectedSize
);

if (!selectedVariant?.variantId) {
  alert("Cannot find this product size");
  return;
}

addToCart(
  { ...product, variantId: selectedVariant.variantId },
  selectedSize
);

    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <main className="product-page">
      <div className="product-main">
        <div className="product-gallery-wrapper">
          <div className="thumbnail-list">
            {Array.from({ length: 6 }).map((_, index) => {
              const src = images[index];
              const hasImage = src && !brokenImages.includes(src);

              return (
                <button
                  key={index}
                  className={`thumbnail-btn ${hasImage && mainImage === src ? "active" : ""}`}
                  style={{ minHeight: 0 }}
                  onClick={() => setMainImage(src)}
                  disabled={!hasImage}
                >
                  {hasImage ? (
                    <img src={src} alt="" onError={() => setBrokenImages((prev) => [...prev, src])} />
                  ) : (
                    <div className="empty-thumb"></div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Усі фото лежать одне на одному, а видно лише вибране. */}
          <div className="product-gallery">
            {allImages.map((src) => (
              <img
                key={src}
                src={src}
                alt={mainImage === src ? product.name : ""}
                className="main-img"
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: mainImage === src ? 1 : 0,
                  transition: "opacity .5s ease",
                }}
              />
            ))}
          </div>
        </div>

        <div className="product-info">
          <h1 className="product-title">{product.name}</h1>
          <p className="product-price-large">${product.price}</p>
          <p className="product-short-desc">{product.shortDescription}</p>

          <div className="size-selector">
            <p style={sizeError ? { color: "var(--pink)" } : undefined}>
              {sizeError ? "Please select a size" : "Size"}
            </p>
            <div className="sizes-row">
              {product.sizes.map(({ label, inStock }) => (
                <button
                  key={label}
                  className={selectedSize === label ? "size-btn size-active" : "size-btn"}
                  disabled={!inStock}
                  onClick={() => handleSize(label)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <button className={`btn add-to-cart-btn ${added ? "btn-added" : ""}`} onClick={handleAdd}>
            {added ? "Added to cart" : "Add to cart"}
          </button>

          <div className="accordions">
            <Accordion title="Description">
              <p>{product.description}</p>
            </Accordion>
            <Accordion title="Details">
              <ul>
                {product.details.split("\n").map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="Care">
              <ul>
                <li>Machine wash cold, inside out</li>
                <li>Do not bleach</li>
                <li>Tumble dry low</li>
              </ul>
            </Accordion>
            <Accordion title="Shipping & returns">
              <ul>
                <li>Worldwide shipping, delivery in 7-14 business days</li>
                <li>Free shipping on orders over $100</li>
                <li>Easy 14-day returns, items must be unworn with tags attached</li>
              </ul>
            </Accordion>
          </div>
        </div>
      </div>

      <div className="recommended-section">
        <h2>Recommended products</h2>
        <div className="catalog-grid">
          {recommended.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </main>
  );
}


export default function ProductPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadProduct() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          "http://localhost:8080/api/products"
        );

        if (!response.ok) {
          throw new Error("Cannot load products");
        }

        const data = await response.json();
        const item = data.find((p) => p.slug === id);

        if (!item) {
          throw new Error("Product not found");
        }

        const [imagesResponse, variantsResponse] =
          await Promise.all([
            fetch(
              `http://localhost:8080/api/products/${item.id}/images`
            ),
            fetch(
              `http://localhost:8080/api/products/${item.id}/variants`
            ),
          ]);

        if (!imagesResponse.ok || !variantsResponse.ok) {
          throw new Error("Cannot load product details");
        }

        const imagesData = await imagesResponse.json();
        const variantsData = await variantsResponse.json();

        const original = localProducts.find(
          (p) => p.id === item.slug
        );

        const adaptedProduct = {
          ...original,
          id: item.slug,
          databaseId: item.id,
          name: item.name,
          price: Number(item.price),
          description: item.description,
          shortDescription:
            original?.shortDescription ?? item.description,
          details: original?.details ?? "",
          img: item.imageUrl,
          images: imagesData
            .map((image) => image.imageUrl)
            .filter(Boolean),
          
sizes: variantsData.map((variant) => ({
  label: variant.size,
  inStock: variant.stockQuantity > 0,
  variantId: variant.id,
})),

        };

        if (!cancelled) {
          setProduct(adaptedProduct);
          setAllProducts(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <>
        <Header />
        <p style={{ padding: "2rem" }}>Loading product...</p>
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Header />
        <p style={{ padding: "2rem" }}>
          {error || "Product not found"}
        </p>
      </>
    );
  }

  return (
    <>
      <Header />
      <ProductView key={id} product={product} />
    </>
  );
}

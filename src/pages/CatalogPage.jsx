import { useEffect, useState } from "react";
import { useParams, useSearchParams, Navigate } from "react-router-dom";
import Header from "../components/Header";
import CategoryFilter from "../components/CategoryFilter";
import ProductCard from "../components/ProductCard";
import FilterMenu from "../components/FilterMenu";
import { categories, products as localProducts } from "../data/products";

export default function CatalogPage() {
  const { category } = useParams();
  const [searchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("/api/products", {
          signal: controller.signal,
          credentials: "include"
        });

        if (!response.ok) {
         throw new Error(`HTTP ${response.status}`);
        }

        const serverProducts = await response.json();

        const mergedProducts = serverProducts
          .filter((product) => product.isActive)
          .map((serverProduct) => {
            const localProduct = localProducts.find(
              (product) => product.id === serverProduct.slug
            );

            return {
              ...localProduct,
              id: serverProduct.slug,
              backendId: serverProduct.id,
              name: serverProduct.name,
              price: Number(serverProduct.price),
              description: serverProduct.description,
              img: serverProduct.imageUrl,
              category: {
                1: "hoodies",
                2: "tops",
                3: "shoes",
                4: "accessories"
              }[serverProduct.categoryId]
            };
          });

        setProducts(mergedProducts);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Failed to load products:", err);
          setError("Failed to load products from server.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, []);

  const idsParam = searchParams.get("ids");
  const lookbookIds = idsParam ? idsParam.split(",") : null;

  const current = categories.find((c) => c.slug === category);
  const isAll = category === "all";
  const isLookbook = category === "lookbook";

  if (!isAll && !isLookbook && !current) {
    return <Navigate to="/catalog/all" replace />;
  }

  let list = products;

  if (lookbookIds) {
    list = products.filter((p) => lookbookIds.includes(p.id));
  } else if (!isAll && !isLookbook) {
    list = products.filter((p) => p.category === category);
  }

  const word = isLookbook
    ? "Lookbook"
    : isAll
      ? "All"
      : current.label;

  return (
    <>
      <Header />
      <main className="catalog">
        <div className="breadcrumbs">
          <span>Home</span> / <span>{word}</span>
        </div>

        <div className="catalog-header">
          <h1 className="catalog-title">Shop {word}</h1>
          <span className="catalog-count">{list.length} items</span>
        </div>

        <div className="catalog-bar">
          <CategoryFilter current={isLookbook ? null : category} />
          <FilterMenu />
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : error ? (
          <p style={{ color: "#aaa" }}>{error}</p>
        ) : (
          <div className="catalog-grid">
            {list.length > 0 ? (
              list.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <p style={{ color: "#aaa" }}>
                No products found.
              </p>
            )}
          </div>
        )}
      </main>
    </>
  );
}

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
    async function loadProducts() {
      try {
        const response = await fetch("http://localhost:8080/api/products");

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        const adaptedProducts = data.map((item) => {
          const original = localProducts.find(
            (p) => p.id === item.slug
          );

          const productCategory = categories.find(
            (c, index) => index + 1 === item.categoryId
          );

          return {
            ...original,
            id: item.slug,
            databaseId: item.id,
            name: item.name,
            price: Number(item.price),
            category: productCategory?.slug ?? original?.category,
            description: item.description,
            img: item.imageUrl,
            images: original?.images ?? [item.imageUrl],
          };
        });

        setProducts(adaptedProducts);
      } catch (err) {
        console.error("Помилка завантаження товарів:", err);
        setError("Не вдалося завантажити товари з сервера.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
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
          <span className="catalog-count">
            {loading ? "Loading..." : `${list.length} items`}
          </span>
        </div>

        <div className="catalog-bar">
          <CategoryFilter current={isLookbook ? null : category} />
          <FilterMenu />
        </div>

        {error ? (
          <p style={{ color: "#ff7777" }}>{error}</p>
        ) : loading ? (
          <p style={{ color: "#aaa" }}>Loading products...</p>
        ) : (
          <div className="catalog-grid">
            {list.length > 0 ? (
              list.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <p style={{ color: "#aaa" }}>
                No products found for this look.
              </p>
            )}
          </div>
        )}
      </main>
    </>
  );
}

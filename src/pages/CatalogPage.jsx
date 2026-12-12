import { useParams, useSearchParams, Navigate } from "react-router-dom";
import Header from "../components/Header";
import CategoryFilter from "../components/CategoryFilter";
import ProductCard from "../components/ProductCard";
import FilterMenu from "../components/FilterMenu";
import { categories, products } from "../data/products";

export default function CatalogPage() {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  
  // Отримуємо ID товарів з URL (якщо є)
  const idsParam = searchParams.get("ids");
  const lookbookIds = idsParam ? idsParam.split(",") : null;

  const current = categories.find((c) => c.slug === category);
  const isAll = category === "all";
  const isLookbook = category === "lookbook"; // Перевіряємо, чи це перехід з лукбука

  if (!isAll && !isLookbook && !current) return <Navigate to="/catalog/all" replace />;

  // Логіка фільтрації
  let list = products;
  
  if (lookbookIds) {
    // Якщо прийшли з лукбука — показуємо тільки ті товари, чиї ID є в списку
    list = products.filter(p => lookbookIds.includes(p.id));
  } else if (!isAll && !isLookbook) {
    // Якщо це звичайна категорія — фільтруємо по категорії
    list = products.filter((p) => p.category === category);
  }

  // Заголовок сторінки
  const word = isLookbook ? "Lookbook" : (isAll ? "All" : current.label);

  return (
    <>
      <Header />
      <main className="catalog">
        
        {/* Хлібні крихти */}
        <div className="breadcrumbs">
          <span>Home</span> / <span>{word}</span>
        </div>

        {/* Заголовок і кількість товарів */}
        <div className="catalog-header">
          <h1 className="catalog-title">Shop {word}</h1>
          <span className="catalog-count">{list.length} items</span>
        </div>

        {/* Верхній рядок: кружечки зліва, кнопка фільтра справа */}
        <div className="catalog-bar">
          <CategoryFilter current={isLookbook ? null : category} />
          <FilterMenu />
        </div>

        {/* Сітка товарів */}
        <div className="catalog-grid">
          {list.length > 0 ? (
            list.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p style={{ color: "#aaa" }}>No products found for this look.</p>
          )}
        </div>
      </main>
    </>
  );
}
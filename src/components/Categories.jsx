import { Link } from "react-router-dom";

// Список карток категорій. Поле cls визначає місце картки в сітці,
// to це адреса сторінки каталогу, img це шлях до фото, label це підпис на картці.
// Підпис записаний як список, і кожен його елемент виводиться з нового рядка.
// Щоб додати нову картку, достатньо дописати ще один рядок у цей список.
const items = [
  { cls: "c-hoodies", to: "/catalog/hoodies", img: "/images/hoodies.jpg", label: ["Our", "hoodies"] },
  { cls: "c-tops", to: "/catalog/tops", img: "/images/tops.jpg", label: ["Our tops"] },
  { cls: "c-shoes", to: "/catalog/shoes", img: "/images/shoes.jpg", label: ["Our", "shoes"] },
  { cls: "c-acc", to: "/catalog/accessories", img: "/images/accessories.jpg", label: ["Our", "accessories"] },
];

// Компонент Categories виводить блок із картками категорій одягу.
export default function Categories() {
  return (
    <section className="categories" aria-label="Categories">
      {/* Для кожного елемента зі списку items створюється окрема картка. */}
      {items.map(({ cls, to, img, label }) => (
        <Link
          key={cls}
          className={`card ${cls}`}
          to={to}
          // Фото відрізняється для кожної картки, тому його задаємо прямо тут.
          style={{ backgroundImage: `url(${img})` }}
        >
          <span>
            {/* Кожен рядок підпису виводиться окремим блоком, щоб був перенос рядка. */}
            {label.map((line, i) => (
              <span key={i} style={{ display: "block" }}>
                {line}
              </span>
            ))}
          </span>
        </Link>
      ))}
    </section>
  );
}
import { Link } from "react-router-dom";

// Блок з фото та закликом переглянути лукбук. Фото задається у стилях, у файлі index.css.
export default function Lookbook() {
  return (
    <section className="lookbook" aria-label="Lookbook">
      {/* Заголовок і кнопка розташовані внизу фото по центру. */}
      <div className="lookbook-content">
        {/* Навколо літер заголовка стоїть рожеве сяйво. */}
        <h2>Never Blend In.</h2>
        {/* Кнопка веде на сторінку лукбука. При наведенні навколо неї з'являється сяйво. */}
        <Link className="btn" to="/lookbook">
          view lookbook
        </Link>
      </div>
    </section>
  );
}
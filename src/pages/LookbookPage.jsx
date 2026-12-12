import { Link } from "react-router-dom";
import Header from "../components/Header";
import { lookbookLinks } from "../data/products"; // Імпортуємо масиви

const columns = [
  [
    { src: "look1.jpg", grow: 198, label: true, to: `/catalog/lookbook?ids=${lookbookLinks.look1.join(',')}` },
    { src: "look5.jpg", grow: 198, label: true, to: `/catalog/lookbook?ids=${lookbookLinks.look5.join(',')}` },
  ],
  [
    { src: "look2.jpg", grow: 198, to: `/catalog/lookbook?ids=${lookbookLinks.look2.join(',')}` },
    { src: "look6.jpg", grow: 51, to: `/catalog/lookbook?ids=${lookbookLinks.look6.join(',')}` },
    { src: "look7.jpg", grow: 140, to: `/catalog/lookbook?ids=${lookbookLinks.look7.join(',')}` },
  ],
  [
    { src: "look3.jpg", grow: 73, to: `/catalog/lookbook?ids=${lookbookLinks.look3.join(',')}` },
    { src: "look4.jpg", grow: 205, label: true, to: `/catalog/lookbook?ids=${lookbookLinks.look4.join(',')}` },
    { src: "look8.jpg", grow: 111, to: `/catalog/lookbook?ids=${lookbookLinks.look8.join(',')}` },
  ],
];

export default function LookbookPage() {
  return (
    <>
      <Header />
      <main className="page">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / Lookbook
        </nav>

        <h1 className="page-title">Lookbook</h1>
        <p className="page-sub">Wear it loud.</p>

        <div className="lb-grid">
          {columns.map((col, i) => (
            <div key={i} className="lb-col">
              {col.map(({ src, grow, label, to }) => (
                <Link key={src} className="lb-tile" to={to} style={{ flexGrow: grow }}>
                  <img src={`/images/${src}`} alt="" />
                  {label && (
                    <span className="lb-label">
                      Shop
                      <br />
                      this look →
                    </span>
                  )}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="shop-all">
          <div className="shop-all-btn">
            <Link className="btn" to="/catalog/all">
              Shop All
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
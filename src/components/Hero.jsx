import { Link } from "react-router-dom";
import Header from "./Header";

const hotspots = [
  { to: "/product/top-veil-4", label: "Top Veil", labelX: 29.9, labelY: 38.7, labelW: 6.4, points: "36.3,38.7 29.9,38.7 24.7,45.4", dotX: 24.7, dotY: 45.4 },
  { to: "/product/cargo-hoodie-1", label: "Cargo hoodie", labelX: 7.1, labelY: 66.6, labelW: 11, points: "7.1,66.6 18.1,66.6 20.5,60.9", dotX: 20.5, dotY: 60.9 },
  { to: "/product/ashes-shoes-1", label: "Gaiters Restraint", labelX: 48.4, labelY: 63.5, labelW: 13.7, points: "62.1,63.5 48.4,63.5 46.4,66.8", dotX: 46.4, dotY: 66.8 },
  { to: "/product/gaiters-restraint-2", label: "Ashes shoes", labelX: 60.6, labelY: 68.9, labelW: 9.9, points: "70.5,68.9 60.6,68.9 57.8,72.9", dotX: 57.8, dotY: 72.9 },
];

export default function Hero() {
  return (
    <header className="hero">
      {/* Відео на фон. Назва файлу: hero.mp4 */}
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero.jpg"
      >
        <source src="/images/hero.mp4" type="video/mp4" />
      </video>

      <Header overlay />

      <h1>Never Blend In.<br />Always Be You.</h1>

      <Link className="btn" to="/catalog/all">shop all</Link>

      <svg className="hotspot-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {hotspots.map(({ label, points }) => (
          <polyline key={label} points={points} />
        ))}
      </svg>

      {hotspots.map(({ to, label, labelX, labelY, labelW, dotX, dotY }) => (
        <div key={label}>
          <Link className="hotspot-label shadow-text" to={to} style={{ left: `${labelX}%`, top: `${labelY}%`, width: `${labelW}%` }}>
            {label}
          </Link>
          <span className="hotspot-dot" style={{ left: `${dotX}%`, top: `${dotY}%` }} />
        </div>
      ))}
    </header>
  );
}
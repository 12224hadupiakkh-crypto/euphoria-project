// Блок із трьома перевагами. Це одне зображення з макета.
export default function Features() {
  return (
    <section className="features" aria-label="Our advantages">
      {/* Опис в атрибуті alt потрібен для зчитувачів екрана. */}
      <img
        src="/images/features.png"
        alt="Worldwide shipping, easy 14 day returns, secure payments"
      />
    </section>
  );
}
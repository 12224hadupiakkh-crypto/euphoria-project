import { useState } from "react";

// Блок підписки на розсилку зі знижкою.
export default function Subscribe() {
  // Стан email зберігає те, що користувач вводить у поле.
  const [email, setEmail] = useState("");
  // Стан added показує, чи вже натиснули кнопку. Від нього залежить напис і вигляд кнопки.
  const [added, setAdded] = useState(false);

  // Після натискання кнопки зупиняємо перезавантаження сторінки, очищаємо поле і показуємо Added.
  // Відправку пошти на сервер ми додамо пізніше.
  const handleSubmit = (event) => {
    event.preventDefault();
    setAdded(true);
    setEmail("");
  };

  // Коли користувач знову починає вводити пошту, кнопка повертається до початкового вигляду.
  const handleChange = (event) => {
    setEmail(event.target.value);
    setAdded(false);
  };

  return (
    <section className="subscribe" aria-label="Subscribe">
      <h2>Get 10% Off Your First Drop</h2>
      <form className="subscribe-form" onSubmit={handleSubmit}>
        {/* Поле для пошти. Тип email сам перевіряє, чи введено адресу правильно. */}
        <input
          type="email"
          placeholder="Enter your email"
          aria-label="Email"
          required
          value={email}
          onChange={handleChange}
        />
        {/* Після підписки кнопка стає сірою з написом Added. */}
        <button className={added ? "btn btn-added" : "btn"} type="submit">
          {added ? "Added" : "JOIN US"}
        </button>
      </form>
    </section>
  );
}
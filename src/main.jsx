// Основна бібліотека React.
import React from "react";
// Частина React, яка виводить компоненти в браузері.
import ReactDOM from "react-dom/client";
// BrowserRouter вмикає навігацію між сторінками сайту.
import { BrowserRouter } from "react-router-dom";
// Головний компонент сайту, з якого починається вся сторінка.
import App from "./App.jsx";
// Підключає стилі, які діють на весь сайт.
import "./index.css";

// Знаходимо контейнер root у файлі index.html і малюємо в ньому компонент App.
ReactDOM.createRoot(document.getElementById("root")).render(
  // StrictMode під час розробки допомагає помітити потенційні помилки в коді.
  <React.StrictMode>
    {/* Обгортка, без якої посилання між сторінками не працюватимуть. */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
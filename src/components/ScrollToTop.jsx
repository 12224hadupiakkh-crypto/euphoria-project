import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Без цього компонента нова сторінка відкривалася б на тому місці, де була прокручена попередня.
export default function ScrollToTop() {
  // Хук useLocation повертає поточну адресу сторінки.
  const { pathname } = useLocation();

  // Кожного разу, коли адреса змінюється, прокручуємо сторінку нагору.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Компонент нічого не малює, він лише виконує дію.
  return null;
}
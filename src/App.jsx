import { Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import LookbookPage from "./pages/LookbookPage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DeliveryPage from "./pages/DeliveryPage"; // Новий імпорт
import ReturnsPage from "./pages/ReturnsPage";   // Новий імпорт
import FaqPage from "./pages/FaqPage";           // Новий імпорт
import ContactPage from "./pages/ContactPage";   // Новий імпорт
import CheckoutPage from "./pages/CheckoutPage";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lookbook" element={<LookbookPage />} />
        <Route path="/catalog/:category" element={<CatalogPage />} />
        <Route path="/catalog" element={<Navigate to="/catalog/all" replace />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        
        {/* Нові сторінки */}
        <Route path="/delivery" element={<DeliveryPage />} />
        <Route path="/returns" element={<ReturnsPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </>
  );
}
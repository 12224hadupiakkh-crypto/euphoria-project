import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

// Це список питань і відповідей.
const faqData = [
  {
    question: "How do I find my size?",
    answer: "See the size guide on every product page. Our pieces are oversized, so if you're between sizes, take the smaller one."
  },
  {
    question: "How long does delivery take?",
    answer: "Standard shipping takes 7-14 business days. Express shipping takes 3-5 business days."
  },
  {
    question: "Can I change or cancel my order?",
    answer: "Yes, within 12 hours after placing it. Contact us with your order number."
  },
  {
    question: "Do you ship worldwide?",
    answer: "Yes. Customs and duties are paid by the recipient."
  },
  {
    question: "How do I track my order?",
    answer: "We email you a tracking number as soon as your order ships."
  },
  {
    question: "Which payment methods do you accept?",
    answer: "Visa, Mastercard, Apple Pay and Google Pay."
  },
  {
    question: "How do I take care of my items?",
    answer: "Wash cold, inside out, and hang dry. Full details are in the Care section on each product page."
  }
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <Header />
      <main className="page info-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / FAQ
        </nav>

        <div className="info-layout">
          <aside className="info-sidebar">
            <Link to="/delivery">Delivery</Link>
            <Link to="/returns">Returns</Link>
            <Link to="/faq" className="active">FAQ</Link>
            <Link to="/contact">Contact</Link>
          </aside>

          <div className="info-content">
            <h2 className="faq-title">Quick answers to common questions</h2>

            <div className="faq-list">
              {faqData.map((item, index) => {
                const isOpen = openIndex === index;

                return (
                  <div key={index} className="faq-item">
                    <button
                      className={`faq-question ${isOpen ? "active" : ""}`}
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                    >
                      {item.question}
                      <span className="faq-icon">⌄</span>
                    </button>
                    {/* Відповідь завжди в розмітці, а її висота плавно змінюється. */}
                    <div className={`faq-answer-wrap ${isOpen ? "open" : ""}`}>
                      <div className="faq-answer-inner">
                        <div className="faq-answer">{item.answer}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="faq-contact">
              <p>Still have questions?</p>
              <Link to="/contact" className="btn faq-contact-btn">Contact us</Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    order: "",
    message: ""
  });

  const [errors, setErrors] = useState({
    email: "",
    message: ""
  });

  const [isSent, setIsSent] = useState(false);
  const [activeFields, setActiveFields] = useState([]);
  const formRef = useRef(null);

  // Логіка для рожевої обводки, яка не зникає при переході між полями
  const handleFocus = (field) => {
    if (!activeFields.includes(field)) {
      setActiveFields([...activeFields, field]);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (formRef.current && !formRef.current.contains(e.target)) {
        setActiveFields([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Знімаємо помилку при введенні
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    let newErrors = { email: "", message: "" };
    let hasError = false;

    if (!formData.email || !formData.email.includes("@")) {
      newErrors.email = "Enter a valid email";
      hasError = true;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message can't be empty";
      hasError = true;
    }

    setErrors(newErrors);

    if (!hasError) {
      setIsSent(true);
      // Очищаємо форму після успішного надсилання
      setFormData({ name: "", email: "", order: "", message: "" });
      setActiveFields([]);
      
      // Прибираємо повідомлення через 5 секунд
      setTimeout(() => setIsSent(false), 5000);
    }
  };

  return (
    <>
      <Header />
      <main className="page info-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / Contact
        </nav>

        <div className="info-layout">
          {/* Ліва колонка з навігацією */}
          <aside className="info-sidebar">
            <Link to="/delivery">Delivery</Link>
            <Link to="/returns">Returns</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/contact" className="active">Contact</Link>
          </aside>

          {/* Права колонка з контентом */}
          <div className="info-content contact-content">
            
            {/* Форма */}
            <div className="contact-form-wrapper" ref={formRef}>
              {isSent && (
                <div className="contact-success-message">
                  Message Sent ✓<br />
                  <span>We'll Reply Within 24 Hours</span>
                </div>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="input-group">
                  <label>Name</label>
                  <input 
                    type="text" 
                    name="name"
                    placeholder="Enter Your Name" 
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => handleFocus('name')}
                    className={activeFields.includes('name') ? "active-highlight" : ""}
                  />
                </div>

                <div className="input-group">
                  <label>Email</label>
                  <input 
                    type="email" 
                    name="email"
                    placeholder="Enter Your Email" 
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => handleFocus('email')}
                    className={`${errors.email ? "error" : ""} ${activeFields.includes('email') ? "active-highlight" : ""}`}
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="input-group">
                  <label>Order number <span className="optional">(optional)</span></label>
                  <input 
                    type="text" 
                    name="order"
                    placeholder="Enter Your Order Number" 
                    value={formData.order}
                    onChange={handleChange}
                    onFocus={() => handleFocus('order')}
                    className={activeFields.includes('order') ? "active-highlight" : ""}
                  />
                </div>

                <div className="input-group">
                  <label>Message</label>
                  <textarea 
                    name="message"
                    placeholder="Spill the tea" 
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => handleFocus('message')}
                    className={`${errors.message ? "error" : ""} ${activeFields.includes('message') ? "active-highlight" : ""}`}
                  ></textarea>
                  {errors.message && <span className="error-message">{errors.message}</span>}
                </div>

                <button type="submit" className="btn contact-submit-btn">Send Message</button>
              </form>
            </div>

            {/* Права частина з контактами */}
            <div className="contact-info-block">
              <h2 className="contact-info-title">Get In Touch</h2>
              <p className="contact-info-sub">We reply within 24 hours</p>
              <a href="mailto:hello@euphoriamagmail.com" className="contact-email">hello@euphoriamagmail.com</a>
              
              <div className="contact-socials">
                <a href="#instagram" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
                </a>
                <a href="#tiktok" aria-label="TikTok">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.43 5.7 3 0 5.43-2.42 5.43-5.43V8.38a7.3 7.3 0 0 0 4.77 1.92V7.23s-1.82.09-3.02-1.41z" /></svg>
                </a>
                <a href="#telegram" aria-label="Telegram">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.5 3.2 2.6 10.5c-1 .4-1 1 0 1.3l4.8 1.5 1.8 5.6c.2.6.8.7 1.2.3l2.7-2.5 4.9 3.6c.9.5 1.5.2 1.8-.8L22.8 4.4c.3-1.1-.4-1.6-1.3-1.2z" /></svg>
                </a>
              </div>
            </div>

          </div>
        </div>
      </main>
    </>
  );
}
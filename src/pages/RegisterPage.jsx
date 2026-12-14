import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });
  
  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });

  // Стан для відстеження активних полів (рожева рамка)
  const [activeFields, setActiveFields] = useState([]);
  const formRef = useRef(null);

  const handleFocus = (fieldName) => {
    if (!activeFields.includes(fieldName)) {
      setActiveFields([...activeFields, fieldName]);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (formRef.current && !formRef.current.contains(event.target)) {
        setActiveFields([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Якщо користувач почав вводити, знімаємо помилку для цього поля
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };


const handleSubmit = async (e) => {
  e.preventDefault();

  const newErrors = {
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  };

  let hasError = false;

  if (!formData.firstName.trim()) {
    newErrors.firstName = "Enter your first name";
    hasError = true;
  }

  if (!formData.lastName.trim()) {
    newErrors.lastName = "Enter your last name";
    hasError = true;
  }

  if (!formData.email.trim()) {
    newErrors.email = "Enter your email";
    hasError = true;
  } else if (!formData.email.includes("@")) {
    newErrors.email = "Enter a valid email";
    hasError = true;
  }

  if (!formData.password) {
    newErrors.password = "Enter your password";
    hasError = true;
  } else if (formData.password.length < 8) {
    newErrors.password = "Password must be at least 8 characters";
    hasError = true;
  }

  setErrors(newErrors);

  if (hasError) return;

  try {
    const response = await fetch(
      "http://localhost:8080/api/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          password: formData.password
        })
      }
    );

    if (response.status === 409) {
      setErrors((prev) => ({
        ...prev,
        email: "This email is already registered"
      }));
      return;
    }

    if (!response.ok) {
      throw new Error("Registration failed");
    }

    const user = await response.json();

    alert(`Account created successfully! Welcome, ${user.firstName}!`);

  } catch (error) {
    console.error("Registration error:", error);
    alert("Registration failed. Please try again.");
  }
};


  return (
    <>
      <Header />
      <main className="login-page register-page">
        <div className="login-image-wrapper">
          <img src="/images/login-bg.jpg" alt="Euphoria Lifestyle" />
        </div>
        
        <div className="login-form-container">
          <h1 className="login-title">Create Account</h1>
          <p className="login-subtitle">Welcome Back. Create Your Account.</p>
          
          <form className="login-form" onSubmit={handleSubmit} ref={formRef}>
            
            <div className="input-group">
              <label>First Name</label>
              <input 
                type="text" 
                name="firstName"
                placeholder="Enter Your First Name" 
                value={formData.firstName}
                onChange={handleChange}
                onFocus={() => handleFocus('firstName')} 
                className={`${errors.firstName ? "error" : ""} ${activeFields.includes('firstName') ? "active-highlight" : ""}`} 
              />
              {errors.firstName && <span className="error-message">{errors.firstName}</span>}
            </div>

            <div className="input-group">
              <label>Last Name</label>
              <input 
                type="text" 
                name="lastName"
                placeholder="Enter Your Last Name" 
                value={formData.lastName}
                onChange={handleChange}
                onFocus={() => handleFocus('lastName')} 
                className={`${errors.lastName ? "error" : ""} ${activeFields.includes('lastName') ? "active-highlight" : ""}`} 
              />
              {errors.lastName && <span className="error-message">{errors.lastName}</span>}
            </div>

            <div className="input-group">
              <label>Email Address</label>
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
              <label>Password</label>
              <div className="password-input-wrapper">
                <input 
                  type={showPassword ? "text" : "password"} 
                  name="password"
                  placeholder="Enter Your Password" 
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={() => handleFocus('password')} 
                  className={`${errors.password ? "error" : ""} ${activeFields.includes('password') ? "active-highlight" : ""}`} 
                />
                <button 
                  type="button" 
                  className="eye-btn" 
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                      <line x1="1" y1="1" x2="23" y2="23"></line>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>
            
            <a href="#forgot" className="forgot-password">Forgotten Password?</a>
            
            <button type="submit" className="btn login-submit-btn">Create account</button>
          </form>
          
          <p className="create-account-text">
            Already Have An Account? <Link to="/login">Log In</Link>
          </p>
        </div>
      </main>
    </>
  );
}
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // Стан для відстеження активних полів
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


const handleSubmit = async (e) => {
  e.preventDefault();

  setEmailError("");
  setPasswordError("");

  let hasError = false;

  if (!email.trim()) {
    setEmailError("Enter your email");
    hasError = true;
  } else if (!email.includes("@")) {
    setEmailError("Enter a valid email");
    hasError = true;
  }

  if (!password) {
    setPasswordError("Enter your password");
    hasError = true;
  }

  if (hasError) return;

  try {
    
const response = await fetch("http://localhost:8080/api/auth/login", {
  method: "POST",
  credentials: "include",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    email: email.trim(),
    password: password
  })
});


    if (response.status === 401) {
      setPasswordError("Invalid email or password");
      return;
    }

    if (!response.ok) {
      throw new Error("Login failed");
    }

    const user = await response.json();

    alert(`Welcome, ${user.firstName}!`);

  } catch (error) {
    console.error("Login error:", error);
    setPasswordError("Server error. Please try again.");
  }
};


  // Функція для зняття помилки при введенні
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (emailError) setEmailError("");
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    if (passwordError) setPasswordError("");
  };

  return (
    <>
      <Header />
      <main className="login-page">
        <div className="login-image-wrapper">
          <img src="/images/login-bg.jpg" alt="Euphoria Lifestyle" />
        </div>
        
        <div className="login-form-container">
          <h1 className="login-title">Log In</h1>
          <p className="login-subtitle">Welcome Back. Sign In To Your Account.</p>
          
          <form className="login-form" onSubmit={handleSubmit} ref={formRef}>
            <div className="input-group">
              <label>Email Address</label>
              <input 
                type="email" 
                placeholder="Enter Your Email" 
                value={email}
                onChange={handleEmailChange}
                onFocus={() => handleFocus('email')} 
                className={`${emailError ? "error" : ""} ${activeFields.includes('email') ? "active-highlight" : ""}`} 
              />
              {emailError && <span className="error-message">{emailError}</span>}
            </div>
            
            <div className="input-group">
              <label>Password</label>
              <div className="password-input-wrapper">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Enter Your Password" 
                  value={password}
                  onChange={handlePasswordChange}
                  onFocus={() => handleFocus('password')} 
                  className={`${passwordError ? "error" : ""} ${activeFields.includes('password') ? "active-highlight" : ""}`} 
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
              {passwordError && <span className="error-message">{passwordError}</span>}
            </div>
            
            <a href="#forgot" className="forgot-password">Forgotten Password?</a>
            
            <button type="submit" className="btn login-submit-btn">Log In</button>
          </form>
          
          <p className="create-account-text">
            Don't Have An Account? <Link to="/register">Create Account</Link>
          </p>
        </div>
      </main>
    </>
  );
}
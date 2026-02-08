import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [showSuggestion, setShowSuggestion] = useState(false);

  const navigate = useNavigate();

  const isValidEmail = (email) => {
    return /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  };

  const handleRegister = async () => {
    if (!isValidEmail(email)) {
      setMessage("Enter a valid email address");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:8081/api/auth/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, email, password })
        }
      );

      const text = await response.text();
      setMessage(text);

      if (response.ok) {
        setTimeout(() => navigate("/signin"), 1500);
      }

    } catch {
      setMessage("Registration failed");
    }
  };

  const handleEmailChange = (value) => {
    setEmail(value);

    if (!value.includes("@") && value.length > 0) {
      setShowSuggestion(true);
    } else {
      setShowSuggestion(false);
    }
  };

  const fillGmail = () => {
    setEmail(email + "@gmail.com");
    setShowSuggestion(false);
  };

  return (
    <div className="card">
      <h3>Sign Up</h3>

      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <div style={{ position: "relative" }}>
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => handleEmailChange(e.target.value)}
        />

        {showSuggestion && (
          <div
            onClick={fillGmail}
            style={{
              position: "absolute",
              top: "42px",
              left: "0",
              right: "0",
              background: "#f1f1f1",
              padding: "8px",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "14px"
            }}
          >
            {email}@gmail.com
          </div>
        )}
      </div>

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>Sign Up</button>

      <p className="message">{message}</p>

      <p>
        Already have an account? <Link to="/signin">Sign In</Link>
      </p>
    </div>
  );
}

export default Register;

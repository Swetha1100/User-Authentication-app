import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await fetch(
        "http://localhost:8081/api/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password })
        }
      );

      const text = await response.text();

      if (!response.ok) {
        setMessage(text);
        return;
      }

      localStorage.setItem("token", text);
      navigate("/profile"); // ✅ go to profile after login

    } catch {
      setMessage("Server error");
    }
  };

  return (
    <div className="card">
      <h3>Sign In</h3>

      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Sign In</button>

      <p className="message">{message}</p>

      {/* ✅ SIGN UP LINK */}
      <p>
        Don’t have an account?{" "}
        <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
}

export default Login;

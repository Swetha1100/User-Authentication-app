import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Profile() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const loadProfile = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/signin");
      return;
    }

    const response = await fetch(
      "http://localhost:8081/api/user/profile",
      {
        headers: {
          Authorization: "Bearer " + token
        }
      }
    );

    const text = await response.text();
    setMessage(text);
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/signin");
  };

  return (
    <div className="card">
      <h3>Profile</h3>

      {/* ✅ LOAD PROFILE LINK */}
      <Link to="#" onClick={loadProfile}>
        Load Profile
      </Link>

      <br /><br />

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>

      <p>{message}</p>
    </div>
  );
}

export default Profile;

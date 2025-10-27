"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import "./AuthForm.css";
import { useTheme } from "../context/ThemeContext";

export default function AuthForm() {
  const { isDark, toggleTheme, statusMessage, setStatusMessage } = useTheme();
  const router = useRouter();

  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });

  const [loading, setLoading] = useState(false); // Full screen loader
  const [successMsg, setSuccessMsg] = useState(""); // Success message

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (e.target.name === "email") {
      setStatusMessage(e.target.value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");

    try {
      let res;
      if (isLogin) {
        res = await axios.post("http://localhost:5000/api/users/login", {
          email: formData.email,
          password: formData.password,
        });
      } else {
        res = await axios.post("http://localhost:5000/api/users/signup", {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        });
      }

      // Full screen loader delay (5 seconds)
      setTimeout(() => {
        setLoading(false);
        setSuccessMsg(res.data.message || (isLogin ? "Login successful!" : "Signup successful!"));
        toggleTheme();

        // Navigate after showing success message for 1.5s
        setTimeout(() => {
          router.push("/");
        }, 1500);
      }, 5000); // 5 seconds loading
    } catch (error) {
      setLoading(false);
      console.log("Error:", error);
      alert("Error: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div>
      {!isDark && (
        <div className="auth-container">
          {/* Full screen loader */}
          {loading && (
            <div className="fullscreen-loader">
              <div className="spinner"></div>
              <p>Loading...</p>
            </div>
          )}

          <div className={`auth-card ${loading ? "blurred" : ""}`}>
            <h2>{isLogin ? "Login to Your Account" : "Create Your Account"}</h2>

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="input-group">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  />
                </div>
              )}

              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>

              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>

              <button type="submit" className="btn" disabled={loading}>
                {isLogin ? "Login" : "Sign Up"}
              </button>
            </form>

            {successMsg && <p className="success-msg">{successMsg}</p>}

            <p className="toggle-text">
              {isLogin ? "New to the platform?" : "Already have an account?"}{" "}
              <span className="toggle-btn" onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? "Sign Up" : "Login"}
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

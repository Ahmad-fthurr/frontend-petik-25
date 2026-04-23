import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `/api_users?username=${username}&password=${password}`,
      );
      const data = await response.json();

      if (data.length > 0) {
        const user = data[0];
        localStorage.setItem("isLogin", "true");
        localStorage.setItem("userRole", user.role);

        alert(`Login Berhasil sebagai ${user.role}`);
        navigate("/dashboard");
      } else {
        alert("Username atau Password salah!");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleLogin}>
        <h2>A-Doa Login</h2>
        <input
          type="text"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Masuk</button>
      </form>
    </div>
  );
};

export default Login;

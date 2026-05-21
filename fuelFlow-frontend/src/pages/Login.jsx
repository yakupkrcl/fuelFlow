import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

const Login = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
  e.preventDefault();
  const allUsers = JSON.parse(localStorage.getItem("allUsers") || "[]");
  const user = allUsers.find(u => u.username === formData.username && u.password === formData.password);

  if (user) {
    if (user.mustChangePassword) {
  
      login(user);
      navigate("/sifre-degistir"); 
    } else {
      login(user);
      navigate("/");
    }
  } else {
    alert("Hatalı giriş!");
  }
};

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleLogin}>
        <h2>FuelFlow Giriş</h2>
        <input type="text" placeholder="Kullanıcı Adı" onChange={e => setFormData({...formData, username: e.target.value})} />
        <input type="password" placeholder="Şifre" onChange={e => setFormData({...formData, password: e.target.value})} />
        <button type="submit" className="login-btn">Giriş Yap</button>
        <p onClick={() => navigate("/register")}>Hesabın yok mu? Kayıt Ol</p>
      </form>
    </div>
  );
};
export default Login;
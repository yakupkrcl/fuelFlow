import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const [formData, setFormData] = useState({ fullName: "", username: "", password: "", role: "STAFF" });
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const allUsers = JSON.parse(localStorage.getItem("allUsers") || "[]");
    
    if (allUsers.find(u => u.username === formData.username)) {
      alert("Bu kullanıcı adı zaten alınmış knk!");
      return;
    }

    allUsers.push(formData); 
    localStorage.setItem("allUsers", JSON.stringify(allUsers)); // Tarayıcıya göm
    
    alert("Kayıt başarılı! Giriş yapabilirsin.");
    navigate("/login");
  };

  return (
    <div className="register-page">
      <form className="register-card" onSubmit={handleRegister}>
        <h2>Yeni Kayıt</h2>
        <input type="text" placeholder="Ad Soyad" required onChange={e => setFormData({...formData, fullName: e.target.value})} />
        <input type="text" placeholder="Kullanıcı Adı" required onChange={e => setFormData({...formData, username: e.target.value})} />
        <input type="password" placeholder="Şifre" required onChange={e => setFormData({...formData, password: e.target.value})} />
        <select onChange={e => setFormData({...formData, role: e.target.value})}>
          <option value="STAFF">Personel</option>
          <option value="ADMIN">Yönetici (Admin)</option>
        </select>
        <button type="submit" className="register-btn">Kayıt Ol</button>
      </form>
    </div>
  );
};
export default Register;
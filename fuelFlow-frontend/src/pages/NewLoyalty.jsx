import React, { useState } from "react";
import { UserPlus, Save, Star, CreditCard } from "lucide-react";
import "./Forms.css";

const NewLoyalty = () => {
  const [segment, setSegment] = useState("Silver");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Yeni Müşteri Sisteme Katıldı! ⭐");
  };

  return (
    <div className="form-page">
      <div className="form-card elite-shadow">
        <div className="form-header">
          <UserPlus size={40} color="#05CD99" strokeWidth={2.5} />
          <h2>Yeni Sadakat Kaydı</h2>
          <p>Müşteriyi plaka bazlı ödül sistemine dahil edin.</p>
        </div>

        <form className="form-body" onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Araç Plakası</label>
            <input 
              type="text" 
              placeholder="34 YK 817" 
              style={{ textTransform: "uppercase", fontSize: "18px", letterSpacing: "2px" }} 
              required 
            />
          </div>

          <div className="input-group">
            <label>Müşteri Ad Soyad</label>
            <input type="text" placeholder="Örn: Yakup Karacal" required />
          </div>

          <div className="input-group">
            <label>Üyelik Segmenti</label>
            <div className="segment-options">
              {["Silver", "Gold", "VIP"].map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`seg-btn ${segment === s ? "active" : ""}`}
                  onClick={() => setSegment(s)}
                >
                  <Star size={12} fill={segment === s ? "currentColor" : "none"} /> {s}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-submit loyalty-bg">
            <Save size={18} /> Kaydı Tamamla
          </button>

          <div className="promo-badge">
            <CreditCard size={14} /> <span>İlk yakıt alımında %5 indirim tanımlanacak.</span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewLoyalty;
import React from 'react';
import { Tag, Save, ArrowRight } from 'lucide-react';
import "./QuickPriceUpdate.css";

const QuickPriceUpdate = () => {
  const prices = [
    { id: 1, label: "Kurşunsuz 95", old: "42.50", current: "43.10", color: "#4318FF" },
    { id: 2, label: "Motorin (Ultra)", old: "44.20", current: "44.80", color: "#39B7FF" },
    { id: 3, label: "LPG (Otogaz)", old: "22.10", current: "22.50", color: "#EE5D50" }
  ];

  return (
    <div className="quick-price-page">
      <header className="page-header">
        <div className="header-info">
          <h2>Hızlı Fiyat Güncelleme</h2>
          <p>İstasyon tabelasındaki fiyatları anlık olarak senkronize et.</p>
        </div>
        <button className="save-all-btn">
          <Save size={18} /> Tüm Tabelalara Gönder
        </button>
      </header>

      <div className="price-cards-grid">
        {prices.map((item) => (
          <div key={item.id} className="price-premium-card" style={{"--accent-color": item.color}}>
            <div className="price-badge">{item.label}</div>
            <div className="price-compare-area">
              <div className="price-old">
                <span>MEVCUT</span>
                <h4>{item.old} ₺</h4>
              </div>
              <ArrowRight className="compare-icon" />
              <div className="price-new">
                <span style={{color: item.color}}>YENİ FİYAT</span>
                <input type="text" defaultValue={item.current} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickPriceUpdate;
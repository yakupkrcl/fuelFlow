import React from 'react';
import { motion } from 'framer-motion';
import { 
  Moon, Calendar, Plus, Play, StopCircle, Zap, 
  TrendingUp, Users, Star, Gift, Trophy 
} from 'lucide-react';
import "./Campaigns.css";

const Campaigns = () => {
  const aktifKampanyalar = [
    { id: 1, ad: "Gece Tarifesi", oran: "-%3", durum: "Aktif", tip: "DYNAMIC", icon: <Moon size={24}/>, renk: "#4318FF", volume: "+1.2k L", impact: "Ciroda %2 Artış" },
    { id: 2, ad: "Yılbaşı İndirimi", oran: "-%5", durum: "Planlandı", tip: "SEASONAL", icon: <Zap size={24}/>, renk: "#05CD99", volume: "Beklemede", impact: "Tahmini %8 Etki" },
    { id: 3, ad: "Hafta Sonu Fırsatı", oran: "-%2", durum: "Pasif", tip: "FIXED", icon: <Calendar size={24}/>, renk: "#FFB800", volume: "0 L", impact: "Deaktif" }
  ];

  const loyaltyUsers = [
    { rank: 1, plate: "34 YK 817", volume: "4,250 L", points: "12,450", status: "VIP", color: "#4318FF" },
    { rank: 2, plate: "06 BK 1903", volume: "3,100 L", points: "8,200", status: "Gold", color: "#FFB800" },
    { rank: 3, plate: "35 ALP 55", volume: "2,850 L", points: "6,400", status: "Silver", color: "#A3AED0" },
  ];

  return (
    <div className="campaigns-page">
     
      <header className="page-header">
        <div className="header-info">
          <h2>Kampanya & Strateji Yönetimi</h2>
          <p>Dinamik fiyatlandırma ve müşteri sadakat programı merkezi.</p>
        </div>
        <div className="header-actions">
           <div className="active-strategy-count">
              <Users size={16} /> <strong>1,240</strong> Aktif Müşteri
           </div>
           <button className="add-campaign-btn">
             <Plus size={18} /> Yeni Strateji
           </button>
        </div>
      </header>

     
      <div className="campaign-grid">
        {aktifKampanyalar.map(item => (
          <div key={item.id} className="campaign-card" style={{"--accent": item.renk}}>
            <div className="card-top">
              <div className="c-icon-wrapper elite-shadow">{item.icon}</div>
              <span className={`status-pill ${item.durum.toLowerCase()}`}>
                {item.durum === "Aktif" && <span className="live-dot"></span>}
                {item.durum}
              </span>
            </div>
            
            <div className="card-content">
              <div className="title-area">
                <h3>{item.ad}</h3>
                <span className="strategy-type">{item.tip}</span>
              </div>
              
              <div className="impact-stats">
                <div className="discount-badge">{item.oran}</div>
                <div className="stat-detail">
                   <div className="v-row"><TrendingUp size={14} /> {item.volume}</div>
                   <div className="i-row">{item.impact}</div>
                </div>
              </div>

              <div className="strategy-progress">
                 <div className="p-bar-bg">
                    <motion.div 
                      className="p-bar-fill" 
                      initial={{ width: 0 }}
                      animate={{ width: item.durum === "Aktif" ? "75%" : "0%" }}
                      style={{ background: item.renk }}
                    />
                 </div>
              </div>
            </div>

            <div className="card-footer">
              <button className="c-btn stop"><StopCircle size={16}/> Durdur</button>
              <button className="c-btn start primary"><Play size={16}/> Başlat</button>
            </div>
          </div>
        ))}
      </div>

    
      <section className="loyalty-section-elite">
        <div className="loyalty-header-main">
          <div className="l-title">
            <Trophy color="#FFB800" size={28} />
            <div>
              <h3>Sadakat Liderlik Tablosu</h3>
              <p>En çok puan toplayan ve istasyonu en çok tercih eden plakalar.</p>
            </div>
          </div>
          <button className="btn-loyalty-config"><Star size={16}/> Puan Sistemini Yönet</button>
        </div>

        <div className="loyalty-table-container">
          <table className="loyalty-table">
            <thead>
              <tr>
                <th>Sıra</th>
                <th>Plaka / Müşteri</th>
                <th>Toplam Yakıt</th>
                <th>Puan Bakiyesi</th>
                <th>Müşteri Segmenti</th>
                <th>Aksiyon</th>
              </tr>
            </thead>
            <tbody>
              {loyaltyUsers.map((user) => (
                <tr key={user.rank} className="loyalty-row">
                  <td className="rank-cell">#{user.rank}</td>
                  <td className="plate-cell">
                    <strong>{user.plate}</strong>
                    <span>Kayıtlı Plaka</span>
                  </td>
                  <td>{user.volume}</td>
                  <td className="points-cell" style={{ color: user.color }}>{user.points} PT</td>
                  <td><span className={`badge-status ${user.status.toLowerCase()}`}>{user.status}</span></td>
                  <td><button className="btn-send-gift"><Gift size={14}/> Ödül Tanımla</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Campaigns;
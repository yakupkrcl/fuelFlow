import React from "react";
import { motion } from "framer-motion"; // imasyon için knk
import { Truck, Navigation, PackageCheck, AlertCircle, MapPin, Phone, Fuel, Wind } from "lucide-react";
import "./Logistics.css";

const Logistics = () => {
  const activeDeliveries = [
    { id: 1, plate: "34 LOG 2026", cargo: "20.000L Motorin", eta: "45 Dak", progress: 75, status: "Yolda", driver: "Yusuf K.", distance: "12.4 km" },
    { id: 2, plate: "06 FUY 817", cargo: "15.000L 95 Oktan", eta: "3 Saat", progress: 20, status: "Dolumda", driver: "Arda T.", distance: "142 km" }
  ];

  return (
    <div className="logistics-page">
      <header className="page-header">
        <div className="header-info">
          <h2>Lojistik & Sevkiyat Takibi</h2>
          <p>Operasyonel tanker trafiği ve sevkiyat planlaması.</p>
        </div>
        <div className="header-actions">
           <button className="btn-secondary"><Wind size={18} /> Rota Optimizasyonu</button>
           <button className="btn-primary"><Navigation size={18} /> Canlı Harita</button>
        </div>
      </header>

      <div className="logistics-stats-grid">
        <div className="stat-mini-card elite">
          <div className="icon-bg blue"><Truck size={20} /></div>
          <div className="stat-content">
            <span>Yoldaki Araç</span>
            <h4>{activeDeliveries.length} Adet</h4>
          </div>
        </div>
        <div className="stat-mini-card elite">
          <div className="icon-bg green"><PackageCheck size={20} /></div>
          <div className="stat-content">
            <span>Toplam Yük</span>
            <h4>35.000 L</h4>
          </div>
        </div>
        <div className="stat-mini-card elite">
          <div className="icon-bg yellow"><AlertCircle size={20} /></div>
          <div className="stat-content">
            <span>Aktif Gecikme</span>
            <h4>Yok</h4>
          </div>
        </div>
      </div>

      <div className="delivery-main-grid">
        {activeDeliveries.map((delivery) => (
          <div key={delivery.id} className="delivery-premium-card elite">
            <div className="card-header">
              <div className="truck-meta">
                <div className="plate-badge">{delivery.plate}</div>
                <div className={`status-indicator ${delivery.status.toLowerCase()}`}>
                   <span className="dot"></span> {delivery.status}
                </div>
              </div>
              <div className="action-buttons">
                 <button className="btn-icon-only small"><Phone size={14} /></button>
              </div>
            </div>

            <div className="card-body">
              <div className="driver-row">
                <div className="driver-avatar">{delivery.driver.charAt(0)}</div>
                <div className="driver-info">
                   <strong>{delivery.driver}</strong>
                   <p>Kıdemli Lojistik Uzmanı</p>
                </div>
                <div className="distance-badge">{delivery.distance}</div>
              </div>

              <div className="cargo-details-elite">
                <div className="cargo-icon"><Fuel size={18} color="#4318FF" /></div>
                <div className="cargo-text">
                  <small>Aktif Sevkiyat</small>
                  <p>{delivery.cargo}</p>
                </div>
              </div>

              <div className="tracking-section">
                <div className="tracking-meta">
                  <span><MapPin size={12} /> Rafineri</span>
                  <span className="eta-text">{delivery.eta} kaldı</span>
                </div>
                
                <div className="progress-container-elite">
                  <div className="progress-track-bg">
                    <motion.div 
                      className="progress-fill-elite"
                      initial={{ width: 0 }}
                      animate={{ width: `${delivery.progress}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                    <motion.div 
                      className="truck-mover"
                      animate={{ left: `${delivery.progress}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    >
                      <Truck size={14} fill="#fff" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Logistics;
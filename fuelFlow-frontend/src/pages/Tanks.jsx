import React from 'react';
import { Droplets, AlertTriangle, Truck, History } from 'lucide-react';
import "./Tanks.css";

const Tanks = () => {
  // Backend'den gelecek tank verileri (Simüle ediyoruz)
  const tankData = [
    { id: 1, fuelType: "Motorin (Ultra Force)", capacity: 20000, current: 16500, color: "#1B2559" },
    { id: 2, fuelType: "Kurşunsuz 95", capacity: 15000, current: 4200, color: "#4318FF" },
    { id: 3, fuelType: "LPG", capacity: 10000, current: 8500, color: "#05CD99" },
    { id: 4, fuelType: "Motorin (Eco)", capacity: 20000, current: 1500, color: "#EE5D50" }, // Kritik Seviye!
  ];

  return (
    <div className="tanks-page">
      <header className="tanks-header">
        <div className="h-text">
          <h2>Tank & Stok Durumu</h2>
          <p>Anlık yakıt seviyeleri ve lojistik tahminleme.</p>
        </div>
        <button className="order-truck-btn">
          <Truck size={18} /> İkmal Talebi Oluştur
        </button>
      </header>

      <div className="tanks-grid">
        {tankData.map((tank) => {
          const fillPercentage = (tank.current / tank.capacity) * 100;
          const isCritical = fillPercentage < 15;

          return (
            <div key={tank.id} className={`tank-card ${isCritical ? 'critical' : ''}`}>
              <div className="tank-visual">
                <div className="wave-container">
                  {/* Dinamik Dalga Efekti */}
                  <div 
                    className="wave" 
                    style={{ 
                      height: `${fillPercentage}%`, 
                      backgroundColor: tank.color,
                      boxShadow: `0 0 20px ${tank.color}66`
                    }}
                  ></div>
                </div>
                <span className="percentage-label">{fillPercentage.toFixed(1)}%</span>
              </div>

              <div className="tank-info">
                <div className="t-header">
                  <h4>{tank.fuelType}</h4>
                  {isCritical && <AlertTriangle size={18} color="#EE5D50" className="blink" />}
                </div>
                <div className="t-stats">
                  <div className="t-stat">
                    <span>Mevcut</span>
                    <strong>{tank.current.toLocaleString()} L</strong>
                  </div>
                  <div className="t-stat">
                    <span>Kapasite</span>
                    <strong>{tank.capacity.toLocaleString()} L</strong>
                  </div>
                </div>
                <div className="t-progress-bg">
                   <div className="t-progress-bar" style={{ width: `${fillPercentage}%`, background: tank.color }}></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Tanks;
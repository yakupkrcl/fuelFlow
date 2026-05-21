import React from 'react';
import { AlertTriangle, Truck, Droplets } from 'lucide-react';
import "./CriticalStock.css";

const CriticalStock = () => (
  <div className="critical-stock-page">
    <header className="page-header">
      <div className="header-info">
        <h2>Kritik Stok Yönetimi</h2>
        <p>Doluluk oranı %10'un altına düşen tanklar.</p>
      </div>
    </header>

    <div className="critical-alerts-container">
      <div className="critical-alert-card">
        <div className="alert-header">
          <div className="alert-title">
            <AlertTriangle color="#EE5D50" size={24} />
            <strong>Motorin Tankı - Tank #2</strong>
          </div>
          <span className="critical-badge">KRİTİK DURUM</span>
        </div>
        
        <div className="alert-body">
          <div className="stock-visual-bar">
            <div className="stock-fill" style={{width: '8%'}}></div>
            <span className="stock-val">%8</span>
          </div>
          <div className="alert-meta">
            <div className="meta-item"><Droplets size={16}/><span>800 L / 10.000 L</span></div>
            <div className="meta-item"><Truck size={16}/><span>Beklenen İkmal: Yok</span></div>
          </div>
        </div>

        <button className="urgent-order-btn">
          <Truck size={18} /> Acil Lojistik Siparişi Oluştur
        </button>
      </div>
    </div>
  </div>
);

export default CriticalStock;
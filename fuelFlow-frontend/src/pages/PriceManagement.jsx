import React, { useState } from 'react';
import { Tag, Save, History, ArrowUpRight, ArrowDownLeft, RefreshCw, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './PriceManagement.css';

const PriceManagement = () => {
  const [prices, setPrices] = useState([
    { id: 1, fuel: "95 Oktan", current: 42.45, next: 42.45 },
    { id: 2, fuel: "Motorin", current: 41.20, next: 41.20 },
    { id: 3, fuel: "LPG", current: 20.15, next: 20.15 },
  ]);

  const [isUpdating, setIsUpdating] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  
  const handlePriceChange = (id, value) => {
    setPrices(prices.map(p => p.id === id ? { ...p, next: parseFloat(value) || 0 } : p));
  };

 
  const updateSignage = () => {
    setIsUpdating(true);
    setTimeout(() => {
      setPrices(prices.map(p => ({ ...p, current: p.next })));
      setIsUpdating(false);
      alert("⛽ Tabela Başarıyla Güncellendi!");
    }, 2000);
  };

  return (
    <div className="price-dashboard">
      <div className="glass-header">
        <div>
          <h1>Fiyat Komuta Merkezi</h1>
          <p>İstasyon tabelasındaki dijital verileri yönetin.</p>
        </div>
        <div className="action-group">
          <button className="btn-secondary" onClick={() => setShowHistory(true)}>
            <History size={18} /> Arşiv
          </button>
          <button 
            className={`btn-primary ${isUpdating ? 'loading' : ''}`} 
            onClick={updateSignage}
            disabled={isUpdating}
          >
            {isUpdating ? <RefreshCw className="spin" /> : <Save size={18} />}
            {isUpdating ? "Senkronize Ediliyor..." : "Tabelayı Güncelle"}
          </button>
        </div>
      </div>

      <div className="price-grid">
        {prices.map((p) => {
          const diff = p.next - p.current;
          return (
            <motion.div key={p.id} className="price-neon-card" whileHover={{ y: -5 }}>
              <div className="card-top">
                <Tag size={20} color="#4318FF" />
                <span>{p.fuel}</span>
              </div>
              
              <div className="main-price-display">
                <div className="price-block">
                  <small>MEVCUT</small>
                  <div className="val">{p.current.toFixed(2)}<span>₺</span></div>
                </div>
                <div className="price-divider">/</div>
                <div className="price-block">
                  <small>YENİ</small>
                  <input 
                    type="number" 
                    value={p.next} 
                    onChange={(e) => handlePriceChange(p.id, e.target.value)}
                  />
                </div>
              </div>

              <div className={`price-status-bar ${diff > 0 ? 'up' : diff < 0 ? 'down' : ''}`}>
                {diff !== 0 && (diff > 0 ? <ArrowUpRight size={16}/> : <ArrowDownLeft size={16}/>)}
                {diff === 0 ? "Değişim Yok" : `${Math.abs(diff).toFixed(2)} ₺ ${diff > 0 ? 'ZAM' : 'İNDİRİM'}`}
              </div>
            </motion.div>
          );
        })}
      </div>

      
      <AnimatePresence>
        {showHistory && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="history-modal" initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}>
              <div className="modal-header">
                <h3>Fiyat Değişim Arşivi</h3>
                <button onClick={() => setShowHistory(false)}>✕</button>
              </div>
              <div className="history-list">
                <div className="history-row"><span>28.02.2026</span> <span>Motorin</span> <span>+1.20 TL</span></div>
                <div className="history-row"><span>25.02.2026</span> <span>95 Oktan</span> <span>-0.45 TL</span></div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PriceManagement;
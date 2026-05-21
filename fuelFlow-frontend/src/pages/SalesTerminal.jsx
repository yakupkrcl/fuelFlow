import React, { useState } from "react";
import { Fuel, Car, X, Printer, Gauge, Zap, ChevronRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "./SalesTerminal.css";

const SalesTerminal = () => {
  const [activeSale, setActiveSale] = useState(null);
  const [isFinishing, setIsFinishing] = useState(false);
  const [waitingCars, setWaitingCars] = useState([
    { id: "c1", plate: "34 YK 817", model: "BMW M4", color: "#6366f1" },
    { id: "c2", plate: "06 GS 1905", model: "Tesla S", color: "#10b981" },
  ]);

  const onDrop = (e, pumpId) => {
    const carId = e.dataTransfer.getData("carId");
    const car = waitingCars.find(c => c.id === carId);
    if (car) setActiveSale({ car, pumpId });
  };

  const handleComplete = () => {
    setIsFinishing(true);
    setTimeout(() => {
      setWaitingCars(prev => prev.filter(c => c.id !== activeSale.car.id));
      setActiveSale(null);
      setIsFinishing(false);
    }, 1500);
  };

  return (
    <div className="terminal-wrapper">
      
      <div className="terminal-layout">
        <aside className="dock-area">
          <div className="dock-label"><Zap size={14} /> GİRİŞ YAPTI</div>
          <AnimatePresence mode="popLayout">
            {waitingCars.map(car => (
              <motion.div 
                key={car.id} layoutId={car.id} className="car-tag"
                draggable onDragStart={(e) => e.dataTransfer.setData("carId", car.id)}
                exit={{ x: 1000, opacity: 0, rotate: 10, transition: { duration: 0.8, ease: "circIn" } }}
              >
                <div className="car-indicator" style={{ background: car.color }} />
                <div className="car-meta">
                  <span className="p">{car.plate}</span>
                  <span className="m">{car.model}</span>
                </div>
                <ChevronRight size={16} className="arrow" />
              </motion.div>
            ))}
          </AnimatePresence>
        </aside>

        <main className="pumps-bay">
          {[1, 2, 3, 4].map(id => (
            <div key={id} className="pump-node" onDragOver={e => e.preventDefault()} onDrop={e => onDrop(e, id)}>
              <div className="node-id">P-{id}</div>
              <div className="node-icon"><Fuel size={40} /></div>
              <div className="node-hint">YANAŞTIR</div>
            </div>
          ))}
        </main>
      </div>

      <AnimatePresence>
        {activeSale && (
          <motion.div className="pos-full-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="pos-ui-card" initial={{ scale: 0.9, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 50 }}>
              
              <div className="pos-ui-header">
                <div className="pos-title">
                  <span className="live-dot" /> SATIŞ TERMİNALİ
                </div>
                <button className="pos-close" onClick={() => setActiveSale(null)}><X /></button>
              </div>

              <div className="pos-ui-body">
                <div className="car-focus-display">
                  <Car size={48} color={activeSale.car.color} />
                  <h2>{activeSale.car.plate}</h2>
                  <p>{activeSale.car.model} • POMPA {activeSale.pumpId}</p>
                </div>

                <div className="odometer-grid">
                  <div className="odo-item">
                    <label>LİTRE</label>
                    <input type="number" placeholder="00.00" autoFocus />
                  </div>
                  <div className="odo-item total">
                    <label>TOPLAM TUTAR</label>
                    <div className="odo-input-wrap">
                      <span className="curr">₺</span>
                      <input type="number" placeholder="0,00" />
                    </div>
                  </div>
                </div>

                <button className={`pos-confirm-btn ${isFinishing ? "fin" : ""}`} onClick={handleComplete}>
                  {isFinishing ? "LÜTFEN BEKLEYİN..." : <><CheckCircle2 /> İŞLEMİ BİTİR VE ARACI GÖNDER</>}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SalesTerminal;
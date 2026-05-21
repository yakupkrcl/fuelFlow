import React, { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import { Fuel, Car, AlertTriangle, CheckCircle2 } from 'lucide-react';
import "./Operations.css";

const Operations = () => {
  const [pumps, setPumps] = useState([
    { id: 1, name: "Pompa 1", status: "READY", fuel: "Motorin", vehicle: null },
    { id: 2, name: "Pompa 2", status: "FILLING", fuel: "95 Oktan", vehicle: "34 ABC 123" },
    { id: 3, name: "Pompa 3", status: "BUSY", fuel: "LPG", vehicle: "06 DEF 456" },
    { id: 4, name: "Pompa 4", status: "ERROR", fuel: "Motorin", vehicle: null },
  ]);

  const [incomingVehicles, setIncomingVehicles] = useState([
    { id: 'v1', plate: '16 JLT 16' },
    { id: 'v2', plate: '35 KNK 35' }
  ]);

  return (
    <div className="ops-page">
      <header className="ops-header">
        <h2>Canlı Saha Simülasyonu</h2>
        <div className="legend">
          <span className="l-ready">● Hazır</span>
          <span className="l-filling">● Doluyor</span>
          <span className="l-busy">● Beklemede</span>
          <span className="l-error">● Arıza</span>
        </div>
      </header>

      <div className="ops-layout">
        
        <div className="vehicle-queue">
          <h3>Giriş Yapan Araçlar</h3>
          <div className="queue-list">
            {incomingVehicles.map(v => (
              <motion.div 
                key={v.id} 
                drag 
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                onDragEnd={(e, info) => {
                  alert(`${v.plate} pompayla eşleşiyor...`);
                }}
                className="vehicle-card"
              >
                <Car size={20} /> {v.plate}
              </motion.div>
            ))}
          </div>
        </div>

       
        <div className="pump-grid">
          {pumps.map(pump => (
            <div key={pump.id} className={`pump-card ${pump.status.toLowerCase()}`}>
              <div className="pump-top">
                <Fuel size={24} />
                <span className="pump-id">{pump.name}</span>
              </div>
              
              <div className="pump-main">
                {pump.vehicle ? (
                  <div className="filling-info">
                    <span className="plate-tag">{pump.vehicle}</span>
                    <div className="progress-bar">
                      <motion.div 
                        className="progress-fill"
                        animate={{ width: pump.status === 'FILLING' ? "70%" : "100%" }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="pump-empty">
                    {pump.status === 'ERROR' ? <AlertTriangle color="#ee5d50"/> : <CheckCircle2 color="#05cd99"/>}
                    <span>{pump.status === 'ERROR' ? 'Arıza Bildir' : 'Araç Bekleniyor'}</span>
                  </div>
                )}
              </div>

              <div className="pump-footer">
                <small>{pump.fuel}</small>
                <strong>{pump.status === 'FILLING' ? 'Dolan: 42.5L' : 'Boş'}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Operations;
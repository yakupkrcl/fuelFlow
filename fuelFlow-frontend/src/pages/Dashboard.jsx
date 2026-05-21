import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // Animasyon için knk
import DashboardCards from '../components/DashboardCards';
import Charts from '../components/Charts';
import TankStatus from '../components/TankStatus';
import { Activity, Fuel, Droplets } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  
  const [activeFlows, setActiveFlows] = useState([
    { id: 'P1', plate: '34 YK 817', type: '95 Oktan', speed: '42.5 L/m' },
    { id: 'P4', plate: '06 BK 1903', type: 'Motorin', speed: '38.2 L/m' }
  ]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="dashboard-wrapper">
      <section className="stats-section">
        <DashboardCards />
      </section>

      <div className="main-content-grid">
        <aside className="left-side-monitor">
          <TankStatus />
          
          <div className="live-flow-card elite-glass">
            <div className="flow-header">
              <div className="pulse-indicator"></div>
              <span className="header-text">CANLI AKIŞ MERKEZİ</span>
              
              <motion.div 
                animate={{ y: [0, 3, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Droplets size={18} color="#4318FF" />
              </motion.div>
            </div>
            
            <div className="flow-list">
              <AnimatePresence>
                {activeFlows.map((flow) => (
                  <motion.div 
                    key={flow.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flow-item elite"
                  >
                    <div className="p-id-badge">{flow.id}</div>
                    <div className="v-info">
                      <span className="v-plate">{flow.plate}</span>
                      <span className="v-type">{flow.type}</span>
                    </div>
                    <div className="v-speed-box">
                      <span className="v-speed">{flow.speed}</span>
                      <div className="speed-bar">
                        <motion.div 
                          className="speed-fill"
                          animate={{ width: ["20%", "90%", "60%"] }}
                          transition={{ duration: 3, repeat: Infinity }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </aside>

        <main className="chart-section elite-glass">
          <div className="chart-container-header">
            <h3><Activity size={20} color="#4318FF" /> Satış Performans Analizi</h3>
          </div>
          <div className="main-chart-wrapper">
            <Charts />
          </div>
        </main>
      </div>

      <footer className="dashboard-footer">
        <p>Sistem Durumu: <span className="status-online">● ONLINE</span> • {currentTime}</p>
      </footer>
    </div>
  );
};

export default Dashboard;
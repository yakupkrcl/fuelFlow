import React, { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Tag, Users, Droplets, X, Percent, Zap, 
  Activity, AlertCircle, Settings, ShieldAlert, Store 
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./MainLayout.css";
import "./SideDrawer.css";

export default function MainLayout() {
  const navigate = useNavigate();
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // CTRL + K Komut Merkezi
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        setDrawerOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [window.location.pathname]);

  const handleNavigate = (path) => {
    navigate(path);
    setDrawerOpen(false);
  };

  return (
    <div className="layout">
      
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      
      <div className={`sidebar-wrapper ${isMobileMenuOpen ? "open" : ""}`}>
        <Sidebar />
      </div>

      <div className="main">
        <Navbar 
          onOpenAction={() => setDrawerOpen(true)} 
          onMenuClick={() => setIsMobileMenuOpen(true)} 
        />
        
        <div className="content">
          <motion.div
            key={window.location.pathname}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Outlet />
          </motion.div>
        </div>
      </div>

      
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div 
              className="drawer-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
            />
            
            <motion.div 
              className="side-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div className="drawer-header">
                <div>
                  <h3>Komut Merkezi</h3>
                  <span className="qa-badge">CTRL + K</span>
                </div>
                <button className="close-drawer" onClick={() => setDrawerOpen(false)}>
                  <X size={22}/>
                </button>
              </div>

              <div className="drawer-content">
                <div className="quick-actions">
                  
             
                  <div className="qa-group">
                    <h4 className="group-label">Kritik Müdahale 🚨</h4>
                    <div className="action-item emergency" onClick={() => { alert("TÜM POMPALAR DURDURULUYOR!"); setDrawerOpen(false); }}>
                      <div className="action-icon alert-bg"><ShieldAlert size={18} /></div>
                      <div className="action-info">
                        <span className="critical-text">ACİL DURDURMA</span>
                        <small>İstasyon akışını anında kes</small>
                      </div>
                    </div>
                    
                    <div className="action-item" onClick={() => handleNavigate("/operasyonlar/hizli-fiyat")}>
                      <div className="action-icon price"><Tag size={18} /></div>
                      <div className="action-info">
                        <span>Anlık Fiyat Güncelle</span>
                        <small>Litre fiyatlarını anında değiştir</small>
                      </div>
                    </div>
                  </div>

          
                  <div className="qa-group">
                    <h4 className="group-label">Saha & Satış ⛽</h4>
                    <div className="action-item" onClick={() => handleNavigate("/pos")}>
                      <div className="action-icon pos-special"><Store size={18} /></div>
                      <div className="action-info">
                        <span>Hızlı Satış (POS)</span>
                        <small>Aktif vardiya satış ekranı</small>
                      </div>
                    </div>
                    
                    <div className="action-item" onClick={() => handleNavigate("/operasyonlar/saha-canli")}>
                      <div className="action-icon live"><Activity size={18} /></div>
                      <div className="action-info">
                        <span>Canlı Saha İzleme</span>
                        <small>Pompa ve tank durumları</small>
                      </div>
                    </div>
                  </div>

                 
                  <div className="qa-group">
                    <h4 className="group-label">Yönetim & Sadakat ⭐</h4>
                    <div className="action-item" onClick={() => handleNavigate("/sadakat/yeni-kayit")}>
                      <div className="action-icon loyalty"><Users size={18} /></div>
                      <div className="action-info">
                        <span>Yeni Sadakat Kaydı</span>
                        <small>VIP plaka kaydı oluştur</small>
                      </div>
                    </div>

                    <div className="action-item" onClick={() => handleNavigate("/operasyonlar/kampanyalar")}>
                      <div className="action-icon campaign"><Percent size={18} /></div>
                      <div className="action-info">
                        <span>Kampanya Yönetimi</span>
                        <small>Gece ve hafta sonu indirimleri</small>
                      </div>
                    </div>

                    <div className="action-item" onClick={() => handleNavigate("/bakim/yeni-ariza")}>
                      <div className="action-icon fixit-icon"><Settings size={18} /></div>
                      <div className="action-info">
                        <span>FixIt: Arıza Bildir</span>
                        <small>Teknik servis talebi aç</small>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Fuel,
  Leaf,
  TrendingUp,
  Users,
  Settings,
  Wrench,
  BarChart3,
  ChevronDown,
  Truck,
  Activity,
  Tag,
  Droplets,
  Wallet
} from "lucide-react";
import "./Sidebar.css";

export default function Sidebar() {
  const [openSubMenu, setOpenSubMenu] = useState(null);

  const toggleSubMenu = (menuName) => {
    setOpenSubMenu(openSubMenu === menuName ? null : menuName);
  };

  return (
    <aside className="sidebar">
      <div className="logo">
        <span style={{color: '#4318FF'}}>⛽</span> <span>FUELFLOW</span>
      </div>

      <nav>
        {/* DASHBOARD */}
        <NavLink to="/" end className="menu-item">
          <div className="menu-content">
            <LayoutDashboard size={18} />
            Gösterge Paneli
          </div>
        </NavLink>

        {/* OPERASYONLAR - (Eski QuickActions: Pompa, Fiyat, Vardiya buraya geldi) */}
        <div className="menu-wrapper">
          <div 
            className={`menu-item ${openSubMenu === 'ops' ? 'active-parent' : ''}`} 
            onClick={() => toggleSubMenu('ops')}
          >
            <div className="menu-content">
              <Fuel size={18} />
              Operasyonlar
            </div>
            <ChevronDown size={14} className={`arrow ${openSubMenu === 'ops' ? 'rotate' : ''}`} />
          </div>
          {openSubMenu === 'ops' && (
            <div className="sub-menu">
              <NavLink to="/operasyonlar/saha-canli" className="sub-item">
                <Activity size={14} /> Canlı Saha İzleme
              </NavLink>

              <NavLink to="/operasyonlar/pompalar" className="sub-item">
                <Activity size={14} /> Pompa Operasyonları
              </NavLink>
              <NavLink to="/operasyonlar/fiyatlar" className="sub-item">
                <Tag size={14} /> Fiyat Güncelleme
              </NavLink>
              <NavLink to="/operasyonlar/vardiya" className="sub-item">
                <Users size={14} /> Vardiya & Personel
              </NavLink>
            </div>
          )}
        </div>

        {/* STOK VE LOJİSTİK - (Eski QuickActions: Lojistik, Tank Kalibrasyon buraya geldi) */}
        <div className="menu-wrapper">
          <div 
            className={`menu-item ${openSubMenu === 'stok' ? 'active-parent' : ''}`} 
            onClick={() => toggleSubMenu('stok')}
          >
            <div className="menu-content">
              <BarChart3 size={18} />
              Stok & Lojistik
            </div>
            <ChevronDown size={14} className={`arrow ${openSubMenu === 'stok' ? 'rotate' : ''}`} />
          </div>
          {openSubMenu === 'stok' && (
            <div className="sub-menu">
              <NavLink to="/stoklar/lojistik" className="sub-item">
                <Truck size={14} /> Lojistik & Sevkiyat
              </NavLink>
              <NavLink to="/stoklar/tanklar" className="sub-item">
                <Droplets size={14} /> Tank Kalibrasyon
              </NavLink>
            </div>
          )}
        </div>

        {/* RAPORLAR & FİNANS */}
        <div className="menu-wrapper">
          <div 
            className={`menu-item ${openSubMenu === 'rapor' ? 'active-parent' : ''}`} 
            onClick={() => toggleSubMenu('rapor')}
          >
            <div className="menu-content">
              <TrendingUp size={18} />
              Raporlar & Finans
            </div>
            <ChevronDown size={14} className={`arrow ${openSubMenu === 'rapor' ? 'rotate' : ''}`} />
          </div>
          {openSubMenu === 'rapor' && (
            <div className="sub-menu">
              <NavLink to="/raporlar/finans" className="sub-item">
                <Wallet size={14} /> Finansal Raporlar
              </NavLink>
              <NavLink to="/raporlar/satis" className="sub-item">
                <TrendingUp size={14} /> Satış Analizi
              </NavLink>
            </div>
          )}
        </div>
        {/* Sidebar.jsx içine eklenecek kısım */}
<NavLink to="/surdurulebilirlik" className="menu-item">
  <div className="menu-content">
    <Leaf size={18} color="#05CD99" />
    Sürdürülebilirlik
  </div>
</NavLink>

        <NavLink to="/bakim" className="menu-item">
          <div className="menu-content">
            <Wrench size={18} />
            Bakım
          </div>
        </NavLink>

        

        <NavLink to="/ayarlar" className="menu-item">
          <div className="menu-content">
            <Settings size={18} />
            Ayarlar
          </div>
        </NavLink>
      </nav>
    </aside>
  );
}
import React from "react";
import { useLocation, Link } from "react-router-dom";
import { Bell, Search, Command, Menu } from "lucide-react"; // Menu eklendi
import "./Navbar.css";

export default function Navbar({ onOpenAction, onMenuClick }) { // onMenuClick eklendi
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <header className="navbar">
      <div className="navbar-left">
      
        <button className="mobile-menu-btn" onClick={onMenuClick}>
          <Menu size={22} />
        </button>

        <div className="breadcrumb">
          <Link to="/" className={`b-link ${pathnames.length === 0 ? "active-link" : ""}`}>
            Dashboard
          </Link>
          {pathnames.map((value, index) => {
            const to = `/${pathnames.slice(0, index + 1).join("/")}`;
            const displayName = value.charAt(0).toUpperCase() + value.slice(1);
            
            return (
              <span key={to}>
                <span className="b-sep">/</span>
                <Link to={to} className="b-link active-link">{displayName}</Link>
              </span>
            );
          })}
        </div>
      </div>

      <div className="navbar-right">
       

        <button className="icon-btn action-trigger" onClick={onOpenAction} title="Hızlı İşlem Paneli">
          <Command size={18} />
        </button>

        <button className="icon-btn">
          <Bell size={18} />
          <span className="notification-dot"></span>
        </button>

        <div className="profil">
          <div className="profil-text">
            <span className="user-name">Yakup Karaçal</span>
            <span className="user-role">İstasyon Müdürü</span>
          </div>
          <img src={`https://ui-avatars.com/api/?name=Yakup+Karacal&background=4318FF&color=fff`} alt="profil" />
        </div>
      </div>
    </header>
  );
}
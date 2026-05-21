
import React from 'react';
import './Settings.css';
import { User, Bell, Lock, Globe, Save } from 'lucide-react';

const Settings = () => {
  return (
    <div className="settings-page">
      <header className="page-header">
        <h2>Sistem Ayarları</h2>
        <button className="save-btn"><Save size={18} /> Değişiklikleri Kaydet</button>
      </header>

      <div className="settings-container">
        
        <section className="settings-section glass-card">
          <div className="section-title"><User size={20}/> <h3>Profil Bilgileri</h3></div>
          <div className="input-grid">
            <div className="input-group"><label>Ad Soyad</label><input type="text" defaultValue="Yakup Karacal" /></div>
            <div className="input-group"><label>E-posta</label><input type="email" defaultValue="ykaracal817@gmail.com" /></div>
            <div className="input-group"><label>GitHub Username</label><input type="text" defaultValue="yakupkrcl" /></div>
          </div>
        </section>

        
        <section className="settings-section glass-card">
          <div className="section-title"><Bell size={20}/> <h3>Bildirim Tercihleri</h3></div>
          <div className="toggle-list">
            <div className="toggle-item">
              <span>Kritik Stok Uyarıları</span>
              <input type="checkbox" defaultChecked />
            </div>
            <div className="toggle-item">
              <span>Günlük Satış Raporu (E-posta)</span>
              <input type="checkbox" defaultChecked />
            </div>
            <div className="toggle-item">
              <span>Personel Vardiya Değişimi</span>
              <input type="checkbox" />
            </div>
          </div>
        </section>

      
        <section className="settings-section glass-card">
          <div className="section-title"><Lock size={20}/> <h3>Güvenlik & Erişim</h3></div>
          <button className="secondary-btn">Şifre Değiştir</button>
          <button className="secondary-btn danger">İki Faktörlü Doğrulamayı Kapat</button>
        </section>
      </div>
    </div>
  );
};

export default Settings;
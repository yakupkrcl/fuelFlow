import React from 'react';
import './Maintenance.css';
import { Settings, AlertCircle, CheckCircle2, Clock } from 'lucide-react';

const Maintenance = () => {
  const maintenanceLogs = [
    { id: "M-402", birim: "Pompa 1 (P1)", islem: "Filtre Değişimi", tarih: "12.02.2026", durum: "Tamamlandı" },
    { id: "M-405", birim: "LPG Tankı", islem: "Sızıntı Testi", tarih: "28.02.2026", durum: "Beklemede" },
    { id: "M-408", birim: "Yazar Kasa Ünitesi", islem: "Rulo/Donanım Bakımı", tarih: "01.03.2026", durum: "Devam Ediyor" }
  ];

  return (
    <div className="maintenance-page">
      <header className="page-header">
        <div className="header-info">
          <h2>Teknik Bakım & Destek</h2>
          <p>Donanım sağlığı ve periyodik bakım takvimi.</p>
        </div>
        <button className="service-btn">
          <Settings size={18} /> Servis Talebi Aç
        </button>
      </header>

      <div className="maintenance-grid">
        
        <section className="health-status glass-card">
          <h3>Sistem Sağlığı</h3>
          <div className="health-score">
            <div className="score-circle">
              <span className="score-val">%94</span>
              <span className="score-label">Genel Sağlık</span>
            </div>
            <div className="health-details">
              <div className="h-item"><CheckCircle2 color="#05CD99" size={16}/> 12 Aktif Pompa</div>
              <div className="h-item"><AlertCircle color="#EE5D50" size={16}/> 1 Kritik Uyarı</div>
              <div className="h-item"><Clock color="#FFB800" size={16}/> 2 Yaklaşan Bakım</div>
            </div>
          </div>
        </section>


        <section className="logs-section glass-card">
          <h3>Son Bakım Kayıtları</h3>
          <table className="log-table">
            <thead>
              <tr>
                <th>Birim</th>
                <th>İşlem</th>
                <th>Tarih</th>
                <th>Durum</th>
              </tr>
            </thead>
            <tbody>
              {maintenanceLogs.map((log, i) => (
                <tr key={i}>
                  <td><strong>{log.birim}</strong></td>
                  <td>{log.islem}</td>
                  <td>{log.tarih}</td>
                  <td>
                    <span className={`status-tag ${log.durum.replace(/\s+/g, '-').toLowerCase()}`}>
                      {log.durum}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
};

export default Maintenance;
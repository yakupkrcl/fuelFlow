import React from 'react';
import { Users, CheckCircle, Calculator, AlertCircle } from 'lucide-react';

const ShiftClose = () => (
  <div className="logistics-page">
    <header className="page-header">
      <div className="header-info">
        <h2>Vardiya Kapatma İşlemleri</h2>
        <p>Pompa görevlisi devir teslim ve kasa mutabakatı.</p>
      </div>
      <button className="btn-primary" style={{backgroundColor: '#05CD99'}}>
        <CheckCircle size={18} /> Vardiyayı Onayla ve Kapat
      </button>
    </header>

    <div className="logistics-stats-grid">
      <div className="stat-mini-card">
        <div className="icon-bg blue"><Users size={20} /></div>
        <div className="stat-content"><span>Aktif Personel</span><h4>Yakup K. (B-Vardiyası)</h4></div>
      </div>
      <div className="stat-mini-card">
        <div className="icon-bg green"><Calculator size={20} /></div>
        <div className="stat-content"><span>Kasa Toplamı</span><h4>84.250,00 ₺</h4></div>
      </div>
    </div>

    <div className="delivery-premium-card" style={{marginTop: '30px'}}>
       <div className="card-header"><h3>Kasa Mutabakat Detayları</h3></div>
       <div className="card-body">
          <div className="cargo-details" style={{display: 'flex', justifyContent: 'space-between'}}>
             <span>Nakit: 30.000 ₺</span>
             <span>Kredi Kartı: 54.250 ₺</span>
             <span style={{color: '#05CD99', fontWeight: 'bold'}}>Fark: 0.00 ₺</span>
          </div>
       </div>
    </div>
  </div>
);
export default ShiftClose;
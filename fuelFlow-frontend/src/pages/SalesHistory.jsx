import React, { useState } from 'react';
import './SalesHistory.css';
import { Search, Filter, Download, Fuel } from 'lucide-react';

const SalesHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const satislar = [
    { id: "#TR-8921", plaka: "34 YK 817", yakit: "Kurşunsuz 95", miktar: "45.20 L", tutar: "1.850,00 TL", saat: "14:20", durum: "Tamamlandı" },
    { id: "#TR-8920", plaka: "06 BK 1903", yakit: "Motorin", miktar: "60.00 L", tutar: "2.400,00 TL", saat: "14:05", durum: "Tamamlandı" },
    { id: "#TR-8919", plaka: "35 ALP 35", yakit: "LPG", miktar: "32.10 L", tutar: "650,50 TL", saat: "13:45", durum: "İptal Edildi" },
    { id: "#TR-8918", plaka: "34 GS 1905", yakit: "Kurşunsuz 95", miktar: "20.00 L", tutar: "820,00 TL", saat: "13:30", durum: "Tamamlandı" },
  ];

  return (
    <div className="sales-page">
      <header className="page-header">
        <div className="header-left">
          <h2>Satış Geçmişi</h2>
          <p>İstasyondaki tüm pompa işlemlerini buradan takip edebilirsin, Yakup knk. [cite: 2026-01-31]</p>
        </div>
        <button className="export-btn">
          <Download size={18} /> Rapor Al
        </button>
      </header>

      
      <div className="table-controls">
        <div className="search-box">
          <Search size={18} color="#A3AED0" />
          <input 
            type="text" 
            placeholder="Plaka veya İşlem No Ara..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <button className="filter-btn"><Filter size={16} /> Filtrele</button>
        </div>
      </div>

     
      <div className="table-container">
        <table className="sales-table">
          <thead>
            <tr>
              <th>İŞLEM NO</th>
              <th>PLAKA</th>
              <th>YAKIT TİPİ</th>
              <th>MİKTAR</th>
              <th>TOPLAM TUTAR</th>
              <th>SAAT</th>
              <th>DURUM</th>
            </tr>
          </thead>
          <tbody>
            {satislar.map((item, index) => (
              <tr key={index}>
                <td className="id-cell">{item.id}</td>
                <td className="plate-cell">{item.plaka}</td>
                <td>
                  <span className="fuel-badge">
                    <Fuel size={12} /> {item.yakit}
                  </span>
                </td>
                <td>{item.miktar}</td>
                <td className="amount-cell">{item.tutar}</td>
                <td>{item.saat}</td>
                <td>
                  <span className={`status-pill ${item.durum === 'Tamamlandı' ? 'success' : 'danger'}`}>
                    {item.durum}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesHistory;
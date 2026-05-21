import React from 'react';
import { Fuel, Activity, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import './PumpOperations.css';

const PumpOperations = () => {
  const pumps = [
    { id: 1, type: "Kurşunsuz 95", status: "Aktif", flow: "12.5 L/dk", total: "1.450 L", lastService: "12.02.2026" },
    { id: 2, type: "Motorin", status: "Beklemede", flow: "0 L/dk", total: "2.800 L", lastService: "15.01.2026" },
    { id: 3, type: "LPG", status: "Aktif", flow: "8.2 L/dk", total: "950 L", lastService: "20.02.2026" },
    { id: 4, type: "Kurşunsuz 95", status: "Arıza", flow: "0 L/dk", total: "1.100 L", lastService: "01.02.2026" },
  ];

  return (
    <div className="pump-container">
      <header className="pump-header-area">
        <div className="title-section">
          <h2>Pompa İzleme Merkezi</h2>
          <p>İstasyon genelindeki aktif pompa durumları ve akış hızları.</p>
        </div>
        <div className="live-badge">
          <div className="pulse-dot"></div>
          CANLI AKIŞ
        </div>
      </header>

      <div className="table-card">
        <table className="pump-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>YAKIT TİPİ</th>
              <th>DURUM</th>
              <th>ANLIK AKIŞ</th>
              <th>GÜNLÜK TOPLAM</th>
              <th>SON BAKIM</th>
              <th>İŞLEM</th>
            </tr>
          </thead>
          <tbody>
            {pumps.map((pump) => (
              <tr key={pump.id}>
                <td className="pump-id">#{pump.id}</td>
                <td>
                  <div className="fuel-info">
                    <Fuel size={16} />
                    <span>{pump.type}</span>
                  </div>
                </td>
                <td>
                  <span className={`status-pill ${pump.status.toLowerCase()}`}>
                    {pump.status === "Aktif" && <Activity size={12} />}
                    {pump.status === "Arıza" && <AlertCircle size={12} />}
                    {pump.status === "Beklemede" && <CheckCircle2 size={12} />}
                    {pump.status}
                  </span>
                </td>
                <td className="flow-rate">{pump.flow}</td>
                <td className="total-vol">{pump.total}</td>
                <td className="service-date">{pump.lastService}</td>
                <td>
                  <button className="detail-btn">
                    Detay <ArrowUpRight size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PumpOperations;
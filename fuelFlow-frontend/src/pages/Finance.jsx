import React from 'react';
import { Wallet, ArrowUpRight, ArrowDownLeft, ShieldCheck, Hash, FileText } from 'lucide-react';
import "./Finance.css";

const Finance = () => {
  const transactions = [
    { id: "TX-9921", plate: "34 JLT 2026", amount: "2.450 ₺", type: "Gelir", hash: "0x8a2f...3b12", status: "Verified" },
    { id: "TX-9920", plate: "06 KNK 1907", amount: "1.200 ₺", type: "Gelir", hash: "0x4e11...9c88", status: "Verified" },
    { id: "TX-9919", plate: "Tanker İkmal", amount: "150.000 ₺", type: "Gider", hash: "0x7d92...1a44", status: "Verified" },
  ];

  return (
    <div className="finance-page">
      <header className="finance-header">
        <div className="h-text">
          <h2>Finansal Kayıtlar & Ledger</h2>
          <p>Değiştirilemez blokzincir tabanlı işlem defteri.</p>
        </div>
        <div className="balance-cards">
          <div className="b-card income">
            <span>Günlük Ciro</span>
            <h4>84.200 ₺</h4>
          </div>
          <div className="b-card expense">
            <span>Günlük Gider</span>
            <h4>150.000 ₺</h4>
          </div>
        </div>
      </header>

      <div className="ledger-wrapper">
        <div className="ledger-header">
          <h3><ShieldCheck color="#05CD99" size={20} /> İşlem Geçmişi (Immutable Ledger)</h3>
          <button className="export-btn"><FileText size={16} /> Z Raporu Al</button>
        </div>

        <table className="ledger-table">
          <thead>
            <tr>
              <th>İşlem ID</th>
              <th>Açıklama / Plaka</th>
              <th>Tutar</th>
              <th>Blok Hash</th>
              <th>Durum</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, i) => (
              <tr key={i} className="ledger-row">
                <td><span className="tx-id">{tx.id}</span></td>
                <td><strong>{tx.plate}</strong></td>
                <td className={tx.type === "Gelir" ? "income-text" : "expense-text"}>
                  {tx.type === "Gelir" ? <ArrowUpRight size={14}/> : <ArrowDownLeft size={14}/>}
                  {tx.amount}
                </td>
                <td>
                  <div className="hash-box">
                    <Hash size={12} /> {tx.hash}
                  </div>
                </td>
                <td>
                  <span className="verified-badge">✓ Doğrulandı</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Finance;
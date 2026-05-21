import React from 'react';
import { Truck, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const RecentDeliveries = () => {
  const veriler = [
    { id: '1', plaka: '34 ABC 123', yakit: 'Kurşunsuz 95', miktar: '12.000 L', durum: 'Tamamlandı', color: '#05CD99', icon: <CheckCircle size={14}/> },
    { id: '2', plaka: '06 XYZ 789', yakit: 'Motorin', miktar: '8.500 L', durum: 'Yolda', color: '#4318FF', icon: <Truck size={14}/> },
    { id: '3', plaka: '35 GNL 456', yakit: 'LPG', miktar: '5.000 L', durum: 'Beklemede', color: '#FFA500', icon: <Clock size={14}/> }
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Tamamlandı': return { bg: '#E6FFF5', text: '#05CD99' };
      case 'Yolda': return { bg: '#F4F7FE', text: '#4318FF' };
      case 'Beklemede': return { bg: '#FFF5E6', text: '#FFA500' };
      default: return { bg: '#F4F7FE', text: '#A3AED0' };
    }
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h3 style={styles.cardTitle}>Lojistik ve Sevkiyat</h3>
        <span style={styles.viewAll}>Tümünü Gör</span>
      </div>
      <table style={styles.table}>
        <thead>
          <tr style={styles.tableHead}>
            <th style={{ paddingBottom: '12px' }}>Tanker / Plaka</th>
            <th style={{ paddingBottom: '12px' }}>Yakıt</th>
            <th style={{ paddingBottom: '12px' }}>Miktar</th>
            <th style={{ paddingBottom: '12px' }}>Durum</th>
          </tr>
        </thead>
        <tbody>
          {veriler.map((item) => {
            const statusStyle = getStatusStyle(item.durum);
            return (
              <tr key={item.id} style={styles.tableRow}>
                <td style={styles.cellMain}>{item.plaka}</td>
                <td style={styles.cellSub}>{item.yakit}</td>
                <td style={styles.cellValue}>{item.miktar}</td>
                <td style={{ padding: '12px 0' }}>
                  <div style={{ 
                    ...styles.badge, 
                    backgroundColor: statusStyle.bg, 
                    color: statusStyle.text 
                  }}>
                    {item.icon}
                    <span style={{ marginLeft: '5px' }}>{item.durum}</span>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  card: { background: 'white', padding: '25px', borderRadius: '20px', boxShadow: '0px 18px 40px rgba(112, 144, 176, 0.08)', flex: 1 },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  cardTitle: { color: '#1B2559', fontSize: '18px', fontWeight: '700', margin: 0 },
  viewAll: { color: '#4318FF', fontSize: '12px', fontWeight: '700', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableHead: { textAlign: 'left', color: '#A3AED0', fontSize: '12px', fontWeight: '600', borderBottom: '1px solid #F4F7FE' },
  tableRow: { borderBottom: '1px solid #F4F7FE' },
  cellMain: { padding: '15px 0', color: '#1B2559', fontWeight: '700', fontSize: '14px' },
  cellSub: { color: '#A3AED0', fontSize: '13px', fontWeight: '500' },
  cellValue: { color: '#1B2559', fontWeight: '800', fontSize: '14px' },
  badge: { 
    display: 'inline-flex', 
    alignItems: 'center', 
    padding: '6px 12px', 
    borderRadius: '10px', 
    fontSize: '11px', 
    fontWeight: '700' 
  }
};

export default RecentDeliveries;
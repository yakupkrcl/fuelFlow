import React from 'react';
import { CreditCard, Banknote, Fuel } from 'lucide-react';

const RecentTransactions = () => {
  const islemler = [
    { id: 1, p: '34 YK 817', c: 'Yakup Karacal', a: '₺1.450', yakit: 'Kurşunsuz 95', t: '14:20', type: 'Kart' },
    { id: 2, p: '06 ABC 123', c: 'Mehmet Y.', a: '₺2.200', yakit: 'Motorin', t: '13:45', type: 'Nakit' },
    { id: 3, p: '35 GNL 456', c: 'Ayşe K.', a: '₺850', yakit: 'LPG', t: '12:10', type: 'Kart' }
  ];

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h3 style={styles.cardTitle}>Anlık Satışlar</h3>
        <span style={styles.badge}>Canlı</span>
      </div>
      
      {/* Mobil Uyumlu Scroll Container */}
      <div style={{ overflowX: 'auto' }}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHead}>
              <th>Plaka / Müşteri</th>
              <th>Yakıt</th>
              <th>Tutar</th>
              <th>Ödeme</th>
            </tr>
          </thead>
          <tbody>
            {islemler.map((item) => (
              <tr key={item.id} style={styles.tableRow}>
                <td style={styles.customerCell}>
                  <span style={styles.plaka}>{item.p}</span>
                  <span style={styles.name}>{item.c}</span>
                </td>
                <td style={styles.fuelCell}>
                  <Fuel size={14} color="#A3AED0" />
                  <span>{item.yakit}</span>
                </td>
                <td style={styles.amount}>{item.a}</td>
                <td>
                  <div style={styles.paymentBox}>
                    {item.type === 'Kart' ? <CreditCard size={14} /> : <Banknote size={14} />}
                    <span>{item.t}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  card: { background: 'white', padding: '25px', borderRadius: '24px', boxShadow: '0px 18px 40px rgba(112, 144, 176, 0.08)', flex: 1 },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  cardTitle: { color: '#1B2559', fontSize: '18px', fontWeight: '700', margin: 0 },
  badge: { background: '#E6FFF5', color: '#05CD99', padding: '4px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '800' },
  table: { width: '100%', borderCollapse: 'collapse', minWidth: '400px' },
  tableHead: { textAlign: 'left', color: '#A3AED0', fontSize: '12px', borderBottom: '1px solid #F4F7FE' },
  tableRow: { borderBottom: '1px solid #F4F7FE', transition: 'background 0.2s' },
  customerCell: { padding: '15px 0', display: 'flex', flexDirection: 'column' },
  plaka: { color: '#1B2559', fontWeight: '800', fontSize: '14px' },
  name: { color: '#A3AED0', fontSize: '12px' },
  fuelCell: { color: '#1B2559', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px' },
  amount: { color: '#4318FF', fontWeight: '800', fontSize: '15px' },
  paymentBox: { display: 'flex', alignItems: 'center', gap: '8px', color: '#A3AED0', fontSize: '12px' }
};

export default RecentTransactions;
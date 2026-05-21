import React from 'react';
import { Wallet, Droplets, Fuel, AlertCircle } from 'lucide-react';

const DashboardCards = () => {
  const kartlar = [
    { 
      label: "Günlük Toplam Ciro", 
      value: "₺142.580", 
      trend: "+%8.2", 
      isPositive: true,
      icon: <Wallet size={22}/> 
    },
    { 
      label: "Satış Hacmi (Litre)", 
      value: "4.850 L", 
      trend: "+%4.1", 
      isPositive: true,
      icon: <Droplets size={22}/> 
    },
    { 
      label: "Aktif Pompalar", 
      value: "8 / 12", 
      trend: "4 Boşta", 
      isPositive: true,
      icon: <Fuel size={22}/> 
    },
    { 
      label: "Düşük Yakıt Uyarısı", 
      value: "2 Tank", 
      trend: "Kritik!", 
      isPositive: false,
      icon: <AlertCircle size={22}/> 
    }
  ];

  return (
    <div style={styles.grid}>
      {kartlar.map((k, i) => (
        <div key={i} style={styles.card}>
          <div style={styles.content}>
            <div style={styles.iconBox}>{k.icon}</div>
            <div style={styles.textData}>
              <p style={styles.subtitle}>{k.label}</p>
              <h3 style={styles.value}>{k.value}</h3>
              <span style={{ 
                ...styles.trend, 
                color: k.isPositive ? '#05CD99' : '#EE5D50',
                background: k.isPositive ? '#E6FFF5' : '#FFF5F5'
              }}>
                {k.trend}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  grid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
    gap: '20px' 
  },
  card: { 
    background: 'white', 
    padding: '20px', 
    borderRadius: '20px', 
    boxShadow: '0px 18px 40px rgba(112, 144, 176, 0.08)',
    transition: 'transform 0.2s ease-in-out',
    cursor: 'default'
  },
  content: { display: 'flex', alignItems: 'center', gap: '15px' },
  iconBox: { 
    width: '56px', 
    height: '56px', 
    borderRadius: '16px', 
    background: '#F4F7FE', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    color: '#4318FF' 
  },
  textData: { display: 'flex', flexDirection: 'column', gap: '2px' },
  subtitle: { color: '#A3AED0', fontSize: '14px', fontWeight: '600', margin: 0 },
  value: { color: '#1B2559', fontSize: '24px', fontWeight: '800', margin: 0 },
  trend: { 
    fontSize: '12px', 
    fontWeight: '700', 
    padding: '2px 8px', 
    borderRadius: '6px',
    width: 'fit-content',
    marginTop: '4px'
  }
};

export default DashboardCards;
import React from 'react';
import { 
  ChevronRight, 
  Settings, 
  Droplets, 
  Wallet, 
  Activity, 
  Truck, 
  Users, 
  Tag 
} from 'lucide-react';

const QuickActions = () => {
  const menus = [
    { title: "Vardiya & Personel", icon: <Users size={18}/>, desc: "Aktif çalışan yönetimi" },
    { title: "Lojistik & Sevkiyat", icon: <Truck size={18}/>, desc: "Yoldaki tanker takibi" },
    { title: "Pompa Operasyonları", icon: <Activity size={18}/>, desc: "Anlık satış izleme" },
    { title: "Fiyat Güncelleme", icon: <Tag size={18}/>, desc: "Yakıt birim fiyatları" },
    { title: "Tank Kalibrasyon", icon: <Droplets size={18}/>, desc: "Stok ve doluluk analizi" },
    { title: "Finansal Raporlar", icon: <Wallet size={18}/>, desc: "Günlük ciro ve kar" }
  ];

  return (
    <div style={styles.container}>
      <h3 style={styles.sectionTitle}>Hızlı Erişim</h3>
      {menus.map((item, i) => (
        <div key={i} style={styles.menuItem} className="quick-action-item">
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={styles.iconWrapper}>{item.icon}</div>
            <div style={styles.textWrapper}>
              <span style={styles.text}>{item.title}</span>
              <span style={styles.desc}>{item.desc}</span>
            </div>
          </div>
          <ChevronRight size={18} color="#A3AED0" />
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: { display: 'flex', flexDirection: 'column', gap: '12px' },
  sectionTitle: { color: '#1B2559', fontSize: '18px', fontWeight: '700', marginBottom: '8px', paddingLeft: '5px' },
  menuItem: {
    background: '#FFFFFF',
    padding: '12px 18px',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0px 10px 30px rgba(112, 144, 176, 0.05)',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  },
  iconWrapper: { 
    color: '#4318FF', 
    background: '#F4F7FE', 
    padding: '10px', 
    borderRadius: '12px',
    display: 'flex', 
    alignItems: 'center' 
  },
  textWrapper: { display: 'flex', flexDirection: 'column' },
  text: { color: '#1B2559', fontSize: '14px', fontWeight: '700' },
  desc: { color: '#A3AED0', fontSize: '11px', fontWeight: '500' }
};

export default QuickActions;
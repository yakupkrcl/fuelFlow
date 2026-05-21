import React from 'react';
import { MapPin, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

const StationStatus = () => {
  const istasyonlar = [
    { ad: "Merkez İstasyon", durum: "Aktif", icon: <CheckCircle2 size={16}/>, color: "#05CD99" },
    { ad: "Kuzey Otoyolu", durum: "Kritik Seviye", icon: <AlertCircle size={16}/>, color: "#EE5D50" },
    { ad: "Güney Terminal", durum: "Vardiya Değişimi", icon: <Clock size={16}/>, color: "#FFB547" },
    { ad: "Batı Bulvarı", durum: "Aktif", icon: <CheckCircle2 size={16}/>, color: "#05CD99" }
  ];

  return (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>İstasyon Ağ Durumu</h3>
      <div style={styles.list}>
        {istasyonlar.map((ist, i) => (
          <div key={i} style={styles.item}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ ...styles.iconBox, backgroundColor: `${ist.color}15`, color: ist.color }}>
                {ist.icon}
              </div>
              <div>
                <p style={styles.name}>{ist.ad}</p>
                <p style={{ ...styles.statusText, color: ist.color }}>{ist.durum}</p>
              </div>
            </div>
            <MapPin size={16} color="#A3AED0" style={{ cursor: 'pointer' }} />
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  card: { background: 'white', padding: '25px', borderRadius: '24px', boxShadow: '0px 18px 40px rgba(112, 144, 176, 0.08)' },
  cardTitle: { color: '#1B2559', fontSize: '18px', fontWeight: '700', marginBottom: '20px' },
  list: { display: 'flex', flexDirection: 'column', gap: '18px' },
  item: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  iconBox: { width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  name: { color: '#1B2559', fontSize: '14px', fontWeight: '700', margin: 0 },
  statusText: { fontSize: '12px', fontWeight: '600', margin: 0 }
};

export default StationStatus;
import React from 'react';

const TankStatus = () => {
  const tanklar = [
    { ad: '95 Oktan', d: 85, r: '#4318FF', cap: '20k L' },
    { ad: 'Motorin', d: 45, r: '#39B7FF', cap: '25k L' },
    { ad: 'LPG', d: 20, r: '#EE5D50', cap: '10k L' }
  ];

  return (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>Canlı Tank Seviyeleri</h3>
      
      
      <div style={styles.tankGrid}>
        {tanklar.map((tank, i) => (
          <div key={i} style={styles.tankWrapper}>
            <div style={styles.tankBody}>
              
              <div style={{ 
                ...styles.fuelLevel, 
                height: `${tank.d}%`, 
                backgroundColor: tank.r,
                boxShadow: `0px 4px 15px ${tank.r}66`
              }}>
               
                <div style={styles.waveReflect} />
              </div>
              <span style={styles.percentText}>%{tank.d}</span>
            </div>
            <div style={styles.infoBox}>
              <span style={styles.tankName}>{tank.ad}</span>
              <span style={styles.tankCap}>{tank.cap}</span>
            </div>
          </div>
        ))}
      </div>

     
      <div style={styles.liveFeedContainer}>
        <div style={styles.feedHeader}>
          <div style={styles.pulseDot} />
          <span style={styles.feedHeaderText}>ANLIK POMPA AKIŞI</span>
        </div>
        
        <div style={styles.feedItem}>
          <span style={styles.pumpId}>P1</span>
          <span style={styles.plate}>34 YK 817</span>
          <span style={styles.flowRate}>42.5 L/m</span>
        </div>
        
        <div style={styles.feedItem}>
          <span style={styles.pumpId}>P4</span>
          <span style={styles.plate}>06 BK 1903</span>
          <span style={styles.flowRate}>38.2 L/m</span>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: { 
    background: 'white', 
    padding: '24px', 
    borderRadius: '24px', 
    boxShadow: '0px 18px 40px rgba(112, 144, 176, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  cardTitle: { color: '#1B2559', fontSize: '18px', fontWeight: '700', margin: 0 },
  tankGrid: { display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', paddingBottom: '10px' },
  tankWrapper: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' },
  tankBody: { 
    width: '55px', 
    height: '130px', 
    background: '#F4F7FE', 
    borderRadius: '12px', 
    border: '2px solid #E0E5F2', 
    position: 'relative', 
    overflow: 'hidden',
    display: 'flex',
    justifyContent: 'center'
  },
  fuelLevel: { 
    position: 'absolute', 
    bottom: 0, 
    width: '100%', 
    transition: 'height 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
    display: 'flex',
    flexDirection: 'column'
  },
  waveReflect: { 
    width: '100%', 
    height: '6px', 
    background: 'rgba(255,255,255,0.3)', 
    position: 'absolute', 
    top: 0 
  },
  percentText: { position: 'absolute', top: '40%', fontSize: '12px', fontWeight: '800', color: '#1B2559', zIndex: 2 },
  infoBox: { textAlign: 'center' },
  tankName: { display: 'block', color: '#1B2559', fontSize: '12px', fontWeight: '700' },
  tankCap: { color: '#A3AED0', fontSize: '10px', fontWeight: '600' },
  
  liveFeedContainer: { 
    borderTop: '1px solid #F4F7FE', 
    paddingTop: '15px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  feedHeader: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' },
  pulseDot: { 
    width: '8px', 
    height: '8px', 
    background: '#05CD99', 
    borderRadius: '50%',
    boxShadow: '0 0 8px #05CD99'
  },
  feedHeaderText: { color: '#A3AED0', fontSize: '11px', fontWeight: '800', letterSpacing: '0.5px' },
  feedItem: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    background: '#F4F7FE', 
    padding: '10px 12px', 
    borderRadius: '12px' 
  },
  pumpId: { color: '#4318FF', fontWeight: '800', fontSize: '12px' },
  plate: { color: '#1B2559', fontWeight: '700', fontSize: '13px' },
  flowRate: { color: '#05CD99', fontWeight: '800', fontSize: '12px' }
};

export default TankStatus;
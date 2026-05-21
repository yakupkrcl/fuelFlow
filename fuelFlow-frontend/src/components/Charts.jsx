import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { ad: 'Pzt', gelir: 45000, hacim: 2100 },
  { ad: 'Sal', gelir: 38000, hacim: 1800 },
  { ad: 'Çar', gelir: 52000, hacim: 2400 },
  { ad: 'Per', gelir: 41000, hacim: 1950 },
  { ad: 'Cum', gelir: 65000, hacim: 3100 },
  { ad: 'Cmt', gelir: 72000, hacim: 3500 },
  { ad: 'Paz', gelir: 58000, hacim: 2800 },
];

const Charts = () => (
  <div style={styles.card}>
    <div style={styles.header}>
      <div>
        <h3 style={styles.title}>Satış Performansı</h3>
        <p style={styles.subtitle}>Haftalık Gelir ve Hacim Analizi</p>
      </div>
      <div style={styles.legend}>
        <span style={styles.legendItem}><span style={{...styles.dot, background: '#4318FF'}}></span> Gelir (TL)</span>
      </div>
    </div>
    
    <div style={{ height: 320 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorGelir" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4318FF" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#4318FF" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#F4F7FE" />
          <XAxis 
            dataKey="ad" 
            axisLine={false} 
            tickLine={false} 
            tick={{fill: '#A3AED0', fontSize: 12, fontWeight: '500'}} 
            dy={10}
          />
          <YAxis 
            hide={false}
            axisLine={false} 
            tickLine={false} 
            tick={{fill: '#A3AED0', fontSize: 12}} 
            tickFormatter={(value) => `${value / 1000}k`}
          />
          <Tooltip 
            contentStyle={styles.tooltip}
            itemStyle={{ color: '#4318FF', fontWeight: '700' }}
            cursor={{ stroke: '#4318FF', strokeWidth: 2, strokeDasharray: '5 5' }}
          />
          <Area 
            type="monotone" 
            dataKey="gelir" 
            stroke="#4318FF" 
            strokeWidth={4} 
            fillOpacity={1} 
            fill="url(#colorGelir)" 
            animationDuration={2000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

const styles = {
  card: { 
    background: 'white', 
    padding: '30px', 
    borderRadius: '20px', 
    boxShadow: '0px 18px 40px rgba(112, 144, 176, 0.08)',
    flex: 1
  },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '30px' },
  title: { color: '#1B2559', fontSize: '20px', fontWeight: '700', margin: 0 },
  subtitle: { color: '#A3AED0', fontSize: '14px', margin: '5px 0 0 0' },
  legend: { display: 'flex', gap: '15px' },
  legendItem: { fontSize: '12px', color: '#A3AED0', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px' },
  dot: { width: '8px', height: '8px', borderRadius: '50%' },
  tooltip: { 
    borderRadius: '15px', 
    border: 'none', 
    boxShadow: '0px 18px 40px rgba(112, 144, 176, 0.15)',
    padding: '10px'
  }
};

export default Charts;
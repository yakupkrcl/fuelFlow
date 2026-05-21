// components/LivePump.jsx
import React from 'react';
import { Fuel } from 'lucide-react';

const LivePump = () => {
  const pumps = [
    { id: 1, status: 'Active', flow: '45.2 L/min' },
    { id: 2, status: 'Idle', flow: '0.0 L/min' },
    { id: 3, status: 'Active', flow: '38.1 L/min' }
  ];

  return (
    <div style={cardStyle}>
      <h4 style={{ color: '#1B2559', margin: '0 0 15px 0' }}>Canlı Pompa Akışı</h4>
      {pumps.map(p => (
        <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Fuel size={16} color={p.status === 'Active' ? '#05CD99' : '#A3AED0'} />
            <span style={{ fontSize: '14px', fontWeight: '700' }}>Pompa #{p.id}</span>
          </div>
          <span style={{ color: p.status === 'Active' ? '#05CD99' : '#A3AED0', fontWeight: '700' }}>{p.flow}</span>
        </div>
      ))}
    </div>
  );
};
const cardStyle = { background: 'white', padding: '20px', borderRadius: '24px', boxShadow: '0px 18px 40px rgba(112, 144, 176, 0.08)' };
export default LivePump;
import React from 'react';
import { Leaf, TrendingDown, Brain, Zap, BarChart } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import "./Sustainability.css";

const Sustainability = () => {
  // AI Tahmin Verileri (Backend PredictionEngine'den gelecek)
  const forecastData = [
    { name: 'Pzt', actual: 4000, forecast: 4200 },
    { name: 'Sal', actual: 3000, forecast: 3100 },
    { name: 'Çar', actual: 2000, forecast: 2500 },
    { name: 'Per', actual: 2780, forecast: 3000 },
    { name: 'Cum', actual: 1890, forecast: 2100 },
    { name: 'Cmt', actual: 2390, forecast: 2800 },
    { name: 'Paz', actual: 3490, forecast: 4000 },
  ];

  return (
    <div className="sustain-page">
      <header className="sustain-header">
        <div className="h-text">
          <h2>Sürdürülebilirlik & AI Analiz</h2>
          <p>Carbon emisyon takibi ve yapay zeka destekli satış öngörüleri.</p>
        </div>
      </header>

      <div className="sustain-stats">
        {/* Carbon Kartı */}
        <div className="s-card carbon">
          <div className="s-icon"><Leaf color="#05CD99" /></div>
          <div className="s-info">
            <span>Toplam Karbon Ayak İzi</span>
            <h4>12.450 kg CO2</h4>
            <small className="trend-down"><TrendingDown size={14}/> Geçen aya göre %4 azaldı</small>
          </div>
        </div>

        {/* AI Prediction Kartı */}
        <div className="s-card ai">
          <div className="s-icon"><Brain color="#4318FF" /></div>
          <div className="s-info">
            <span>AI Satış Tahmini (Haftalık)</span>
            <h4>+ %12 Artış Bekleniyor</h4>
            <small>Hava durumu ve bölge trafiği analiz edildi.</small>
          </div>
        </div>
      </div>

      <div className="forecast-chart-section">
        <h3><BarChart size={20} /> Satış Tahmin Analizi (AI vs Gerçek)</h3>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={forecastData}>
              <defs>
                <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4318FF" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#4318FF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#a3aed0', fontSize: 12}} />
              <YAxis hide />
              <Tooltip />
              <Area type="monotone" dataKey="actual" stroke="#4318FF" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" />
              <Area type="monotone" dataKey="forecast" stroke="#05CD99" strokeDasharray="5 5" fill="transparent" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Sustainability;
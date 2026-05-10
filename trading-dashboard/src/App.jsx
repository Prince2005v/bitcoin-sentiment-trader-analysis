import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  ArcElement,
  Filler
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { TrendingUp, ShieldAlert, Zap, DollarSign } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Filler,
  Title,
  Tooltip,
  Legend
);

const App = () => {
  const [pnlData, setPnlData] = useState(null);
  const [winRateData, setWinRateData] = useState(null);
  const [stats, setStats] = useState([]);

  useEffect(() => {
    // Fetch stats
    Papa.parse('/dashboard_stats.csv', {
      download: true,
      header: true,
      complete: (results) => {
        const data = results.data.filter(row => row.classification);
        setStats(data);

        // Prepare PnL Chart Data
        setPnlData({
          labels: data.map(d => d.classification),
          datasets: [{
            label: 'Total PnL ($)',
            data: data.map(d => parseFloat(d.total_pnl)),
            backgroundColor: [
              'rgba(244, 63, 94, 0.7)',
              'rgba(34, 197, 94, 0.7)',
              'rgba(245, 158, 11, 0.7)',
              'rgba(16, 185, 129, 0.7)',
              'rgba(99, 102, 241, 0.7)'
            ],
            borderColor: 'rgba(255, 255, 255, 0.1)',
            borderWidth: 1,
            borderRadius: 8
          }]
        });

        // Prepare Win Rate Data
        setWinRateData({
          labels: data.map(d => d.classification),
          datasets: [{
            label: 'Win Rate (%)',
            data: data.map(d => parseFloat(d.win_rate) * 100),
            fill: true,
            backgroundColor: 'rgba(99, 102, 241, 0.15)',
            borderColor: '#6366f1',
            tension: 0.4,
            pointBackgroundColor: '#6366f1',
            pointRadius: 5
          }]
        });
      }
    });
  }, []);

  if (!pnlData || !winRateData) return <div className="loading">Loading insights...</div>;

  return (
    <div className="app">
      <header>
        <h1>Trading Sentiment Alpha</h1>
        <p className="subtitle">Hyperliquid Performance vs Bitcoin Fear & Greed Index</p>
      </header>

      <div className="stat-grid" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <TrendingUp size={24} color="#10b981" />
          <div className="stat-label">Best Strategy</div>
          <div className="stat-value">Short Extreme Greed</div>
        </div>
        <div className="card">
          <Zap size={24} color="#f59e0b" />
          <div className="stat-label">Highest Vol Profit</div>
          <div className="stat-value">$3.35M during Fear</div>
        </div>
        <div className="card">
          <ShieldAlert size={24} color="#6366f1" />
          <div className="stat-label">Most Efficient</div>
          <div className="stat-value">46.5% Win Rate (E.Greed)</div>
        </div>
      </div>

      <div className="dashboard-container">
        <div className="card">
          <h3>Total Profitability by Sentiment</h3>
          <div className="chart-wrapper">
            <Bar 
              data={pnlData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { grid: { color: 'rgba(255,255,255,0.05)' } },
                  x: { grid: { display: false } }
                }
              }} 
            />
          </div>
        </div>

        <div className="card">
          <h3>Win Rate Probability (%)</h3>
          <div className="chart-wrapper">
            <Line 
              data={winRateData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { min: 30, max: 50, grid: { color: 'rgba(255,255,255,0.05)' } },
                  x: { grid: { display: false } }
                }
              }} 
            />
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>Strategic Alpha Table</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', marginTop: '1rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <th style={{ padding: '1rem' }}>Sentiment</th>
                <th style={{ padding: '1rem' }}>Avg PnL</th>
                <th style={{ padding: '1rem' }}>Total PnL</th>
                <th style={{ padding: '1rem' }}>Avg Size</th>
              </tr>
            </thead>
            <tbody>
              {stats.map((s, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem', fontWeight: 'bold' }}>{s.classification}</td>
                  <td style={{ padding: '1rem' }}>${parseFloat(s.avg_pnl).toFixed(2)}</td>
                  <td style={{ padding: '1rem' }}>${(parseFloat(s.total_pnl) / 1e6).toFixed(2)}M</td>
                  <td style={{ padding: '1rem' }}>${parseFloat(s.avg_size).toFixed(0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default App;

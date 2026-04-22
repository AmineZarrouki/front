import React, { useEffect, useRef } from 'react';
import { sampleData, chartColors } from '../utils/api';
import StatCard from '../components/StatCard';

export default function Dashboard() {
  const chartRef = useRef(null);

  useEffect(() => {
    renderCharts();
  }, []);

  const renderCharts = async () => {
    if (!chartRef.current) return;

    // Dynamically import Chart.js
    try {
      const Chart = (await import('chart.js/auto')).default;

      // Destroy existing charts
      Chart.getChart('trafficChart')?.destroy();
      Chart.getChart('sourceChart')?.destroy();

      // Traffic Trend Line Chart
      const trafficCtx = chartRef.current.getContext('2d');
      new Chart(trafficCtx, {
        type: 'line',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'Visitors',
            data: sampleData.visitors,
            borderColor: chartColors.primary,
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: chartColors.primary,
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            x: {
              grid: { color: 'rgba(255,255,255,0.05)' },
              ticks: { color: '#94A3B8' }
            },
            y: {
              grid: { color: 'rgba(255,255,255,0.05)' },
              ticks: { color: '#94A3B8' }
            }
          }
        }
      });
    } catch (e) {
      console.warn('Chart.js not loaded');
    }
  };

  const totalVisitors = sampleData.visitors.reduce((a, b) => a + b, 0);
  const totalPageviews = sampleData.pageviews.reduce((a, b) => a + b, 0);
  const avgBounce = sampleData.bounceRate;
  const avgSession = Math.floor(sampleData.sessionDuration / 60) + 'm ' + (sampleData.sessionDuration % 60) + 's';

  return (
    <div>
      {/* Stats Grid */}
      <div className="grid grid-4" style={{ marginBottom: '32px' }}>
        <StatCard
          title="Total Visitors"
          value={totalVisitors.toLocaleString()}
          change="12.5%"
          changeType="positive"
          icon="👁"
          iconClass="visitors"
        />
        <StatCard
          title="Page Views"
          value={totalPageviews.toLocaleString()}
          change="8.2%"
          changeType="positive"
          icon="📄"
          iconClass="pageviews"
        />
        <StatCard
          title="Bounce Rate"
          value={`${avgBounce}%`}
          change="3.1%"
          changeType="negative"
          icon="↩"
          iconClass="bounce"
        />
        <StatCard
          title="Avg Session"
          value={avgSession}
          change="5.4%"
          changeType="positive"
          icon="⏱"
          iconClass="duration"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-2" style={{ marginBottom: '32px' }}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Traffic Trend</h3>
          </div>
          <div className="chart-container">
            <canvas ref={chartRef} id="trafficChart" />
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Traffic Sources</h3>
          </div>
          <div className="chart-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center' }}>
              {Object.entries(sampleData.sources).map(([source, percent]) => (
                <div key={source} style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: `conic-gradient(${chartColors.primary} 0deg ${percent * 3.6}deg, var(--bg-surface) ${percent * 3.6}deg 360deg)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '8px'
                  }}>
                    <div style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      background: 'var(--bg-card)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '700',
                      fontSize: '14px'
                    }}>
                      {percent}%
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
                    {source}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top Pages Table */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Top Pages</h3>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Page</th>
                <th>Views</th>
                <th>Bounce Rate</th>
              </tr>
            </thead>
            <tbody>
              {sampleData.topPages.map((page, index) => (
                <tr key={index}>
                  <td style={{ fontFamily: 'JetBrains Mono, monospace' }}>{page.path}</td>
                  <td>{page.views.toLocaleString()}</td>
                  <td>{index === 0 ? '32%' : index === 1 ? '45%' : index === 2 ? '28%' : '55%'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import React from 'react';

export default function StatCard({ title, value, change, changeType, icon, iconClass }) {
  return (
    <div className="card stat-card">
      <div className={`stat-icon ${iconClass}`}>{icon}</div>
      <div className="card-title">{title}</div>
      <div className="card-value">{value}</div>
      {change && (
        <div className={`card-change ${changeType}`}>
          <span>{changeType === 'positive' ? '↑' : '↓'}</span>
          <span>{change}</span>
          <span style={{ color: 'var(--text-muted)', marginLeft: '4px' }}>vs last week</span>
        </div>
      )}
    </div>
  );
}

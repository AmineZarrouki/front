import React from 'react';

export default function Navbar({ title, onMobileMenu, onNotifications }) {
  return (
    <header className="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button className="mobile-menu-btn" onClick={onMobileMenu}>
          ☰
        </button>
        <h1 className="navbar-title">{title}</h1>
      </div>

      <div className="navbar-actions">
        <button className="icon-btn" onClick={onNotifications} title="Notifications">
          🔔
        </button>
      </div>
    </header>
  );
}

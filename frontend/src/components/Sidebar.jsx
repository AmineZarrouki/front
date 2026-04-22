import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { sampleData } from '../utils/api';

export default function Sidebar({ currentPage, setCurrentPage, mobileOpen, setMobileOpen }) {
  const { user, logout } = useAuth();
  const unreadCount = sampleData.notifications.filter(n => n.unread).length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'assistant', label: 'AI Assistant', icon: '🤖' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <>
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">🚗</div>
            <span className="logo-text">Traffix AI</span>
          </div>
        </div>

        <nav className="nav">
          {navItems.map(item => (
            <a
              key={item.id}
              className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => {
                setCurrentPage(item.id);
                setMobileOpen(false);
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              {item.id === 'dashboard' && unreadCount > 0 && (
                <span className="nav-badge">{unreadCount}</span>
              )}
            </a>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="user-details">
              <div className="user-name">{user?.name || 'User'}</div>
              <div className="user-email">{user?.email || 'user@example.com'}</div>
            </div>
            <button className="logout-btn" onClick={logout} title="Logout">
              🚪
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

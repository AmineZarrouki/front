import React from 'react';
import { useAuth } from '../hooks/useAuth';

export default function Settings({ showToast }) {
  const { user, logout } = useAuth();
  const [settings, setSettings] = React.useState({
    emailNotifications: true,
    trafficAlerts: true,
    weeklyReport: false,
    darkMode: true
  });

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    showToast('Settings updated', 'success');
  };

  return (
    <div style={{ maxWidth: '700px' }}>
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Manage your account and preferences</p>
      </div>

      {/* Profile Section */}
      <div className="settings-section">
        <h3 className="settings-section-title">Profile</h3>

        <div className="settings-row">
          <div>
            <div className="settings-label">Name</div>
            <div className="settings-description">{user?.name || 'User'}</div>
          </div>
        </div>

        <div className="settings-row">
          <div>
            <div className="settings-label">Email</div>
            <div className="settings-description">{user?.email || 'user@example.com'}</div>
          </div>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="settings-section">
        <h3 className="settings-section-title">Notifications</h3>

        <div className="settings-row">
          <div>
            <div className="settings-label">Email Notifications</div>
            <div className="settings-description">Receive notifications via email</div>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={() => handleToggle('emailNotifications')}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>

        <div className="settings-row">
          <div>
            <div className="settings-label">Traffic Alerts</div>
            <div className="settings-description">Get notified about traffic spikes and drops</div>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={settings.trafficAlerts}
              onChange={() => handleToggle('trafficAlerts')}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>

        <div className="settings-row">
          <div>
            <div className="settings-label">Weekly Report</div>
            <div className="settings-description">Receive weekly traffic summary</div>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={settings.weeklyReport}
              onChange={() => handleToggle('weeklyReport')}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>

      {/* Appearance Section */}
      <div className="settings-section">
        <h3 className="settings-section-title">Appearance</h3>

        <div className="settings-row">
          <div>
            <div className="settings-label">Dark Mode</div>
            <div className="settings-description">Use dark theme (recommended)</div>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={() => handleToggle('darkMode')}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>

      {/* API Configuration */}
      <div className="settings-section">
        <h3 className="settings-section-title">API Configuration</h3>

        <div className="settings-row">
          <div>
            <div className="settings-label">OpenAI API Key</div>
            <div className="settings-description">
              Configured in backend .env file
            </div>
          </div>
          <span style={{
            background: 'var(--bg-surface)',
            padding: '8px 16px',
            borderRadius: '8px',
            fontSize: '13px',
            color: 'var(--success)'
          }}>
            ✓ Configured
          </span>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="settings-section" style={{ borderColor: 'var(--error)' }}>
        <h3 className="settings-section-title" style={{ color: 'var(--error)' }}>
          Danger Zone
        </h3>

        <div className="settings-row">
          <div>
            <div className="settings-label">Logout</div>
            <div className="settings-description">Sign out of your account</div>
          </div>
          <button
            className="btn btn-secondary"
            onClick={logout}
            style={{ borderColor: 'var(--error)', color: 'var(--error)' }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

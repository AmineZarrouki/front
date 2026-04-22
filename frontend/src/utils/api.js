// API utility for making authenticated requests
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const api = {
  async get(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'GET',
      headers,
      ...options,
    });

    return response.json();
  },

  async post(endpoint, data, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
      ...options,
    });

    return response.json();
  },

  async put(endpoint, data, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
      ...options,
    });

    return response.json();
  },

  async delete(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'DELETE',
      headers,
      ...options,
    });

    return response.json();
  },
};

// Sample data for demo/testing
export const sampleData = {
  visitors: [1240, 1580, 1320, 1890, 2100, 1950, 2200],
  pageviews: [4200, 5100, 4800, 6200, 7100, 6500, 7800],
  bounceRate: 42.5,
  sessionDuration: 185,
  sources: {
    organic: 35,
    direct: 25,
    referral: 20,
    social: 15,
    email: 5,
  },
  topPages: [
    { path: '/home', views: 3200 },
    { path: '/products', views: 2800 },
    { path: '/about', views: 1500 },
    { path: '/blog/seo-tips', views: 980 },
    { path: '/contact', views: 720 },
  ],
  activity: [
    { type: 'spike', message: 'Traffic increased by 45% from social media', time: '2 hours ago' },
    { type: 'info', message: 'New visitor record: 2,200 visitors in a day', time: '5 hours ago' },
    { type: 'drop', message: 'Bounce rate increased by 8% on /products page', time: '1 day ago' },
    { type: 'info', message: 'Email campaign drove 150 new visitors', time: '2 days ago' },
  ],
  notifications: [
    {
      id: 1,
      type: 'spike',
      title: 'Traffic Spike Detected',
      message: 'Your site received 45% more traffic than usual in the last hour.',
      time: '2 hours ago',
      unread: true,
    },
    {
      id: 2,
      type: 'info',
      title: 'New Record',
      message: 'Congratulations! You hit 2,200 visitors in a single day.',
      time: '5 hours ago',
      unread: true,
    },
    {
      id: 3,
      type: 'drop',
      title: 'Bounce Rate Alert',
      message: 'Bounce rate on /products increased by 8%. Consider reviewing the page.',
      time: '1 day ago',
      unread: false,
    },
    {
      id: 4,
      type: 'info',
      title: 'Campaign Performance',
      message: 'Your email campaign drove 150 new visitors with a 3.2% conversion rate.',
      time: '2 days ago',
      unread: false,
    },
  ],
};

export const chartColors = {
  primary: '#6366F1',
  secondary: '#8B5CF6',
  accent: '#22D3EE',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  muted: '#64748B',
};

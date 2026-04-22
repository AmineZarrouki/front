import React, { useState } from 'react';
import { api } from '../utils/api';

export default function Analytics({ showToast }) {
  const [formData, setFormData] = useState({
    visitors: '',
    pageviews: '',
    sessionDuration: '',
    bounceRate: '',
    sources: {
      organic: '',
      direct: '',
      referral: '',
      social: '',
      email: ''
    }
  });
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [demo, setDemo] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSourceChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      sources: { ...prev.sources, [name]: value }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        visitors: formData.visitors ? parseInt(formData.visitors) : undefined,
        pageviews: formData.pageviews ? parseInt(formData.pageviews) : undefined,
        sessionDuration: formData.sessionDuration ? parseInt(formData.sessionDuration) : undefined,
        bounceRate: formData.bounceRate ? parseFloat(formData.bounceRate) : undefined,
        sources: {
          organic: formData.sources.organic ? parseInt(formData.sources.organic) : undefined,
          direct: formData.sources.direct ? parseInt(formData.sources.direct) : undefined,
          referral: formData.sources.referral ? parseInt(formData.sources.referral) : undefined,
          social: formData.sources.social ? parseInt(formData.sources.social) : undefined,
          email: formData.sources.email ? parseInt(formData.sources.email) : undefined,
        }
      };

      const response = await api.post('/analyze', payload);

      if (response.analysis) {
        setAnalysis(response.analysis);
        setDemo(response.demo || false);
        showToast('Analysis complete!', 'success');
      } else {
        showToast(response.message || 'Analysis failed', 'error');
      }
    } catch (error) {
      showToast('Failed to analyze data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 70) return 'var(--success)';
    if (score >= 40) return 'var(--warning)';
    return 'var(--error)';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'good': return '✓';
      case 'warning': return '⚠';
      case 'critical': return '✕';
      default: return '•';
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Traffic Analysis</h1>
        <p className="page-subtitle">Enter your traffic data for AI-powered insights and recommendations</p>
      </div>

      <div className="analysis-container">
        {/* Input Form */}
        <div className="card analysis-form-card">
          <h3 style={{ marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>
            Enter Traffic Data
          </h3>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Visitors</label>
                <input
                  type="number"
                  name="visitors"
                  className="form-input"
                  placeholder="e.g., 1500"
                  value={formData.visitors}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Pageviews</label>
                <input
                  type="number"
                  name="pageviews"
                  className="form-input"
                  placeholder="e.g., 5000"
                  value={formData.pageviews}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Session Duration (seconds)</label>
                <input
                  type="number"
                  name="sessionDuration"
                  className="form-input"
                  placeholder="e.g., 180"
                  value={formData.sessionDuration}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Bounce Rate (%)</label>
                <input
                  type="number"
                  name="bounceRate"
                  className="form-input"
                  placeholder="e.g., 45"
                  value={formData.bounceRate}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <h4 style={{ margin: '24px 0 16px', fontSize: '15px', fontWeight: '600', color: 'var(--text-secondary)' }}>
              Traffic Sources (%)
            </h4>

            <div className="grid grid-2">
              {['organic', 'direct', 'referral', 'social', 'email'].map(source => (
                <div key={source} className="form-group">
                  <label className="form-label" style={{ textTransform: 'capitalize' }}>{source}</label>
                  <input
                    type="number"
                    name={source}
                    className="form-input"
                    placeholder="e.g., 35"
                    value={formData.sources[source]}
                    onChange={handleSourceChange}
                    max="100"
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={loading}
              style={{ marginTop: '24px' }}
            >
              {loading ? (
                <>
                  <span className="animate-spin">⟳</span>
                  Analyzing...
                </>
              ) : (
                <>
                  🤖 Analyze with AI
                </>
              )}
            </button>
          </form>
        </div>

        {/* Results */}
        <div className="card analysis-results-card">
          {demo && (
            <div style={{
              background: 'rgba(99, 102, 241, 0.1)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '24px',
              fontSize: '14px',
              color: 'var(--text-secondary)'
            }}>
              ℹ️ Demo mode: Add your OpenAI API key to enable full AI-powered analysis
            </div>
          )}

          {!analysis ? (
            <div className="empty-state">
              <div className="empty-state-icon">📊</div>
              <div className="empty-state-title">No Analysis Yet</div>
              <div className="empty-state-message">
                Enter your traffic data and click "Analyze with AI" to get insights and recommendations
              </div>
            </div>
          ) : (
            <>
              {/* Score Circle */}
              <div className="score-display">
                <div
                  className="score-circle"
                  style={{
                    '--score': analysis.score,
                    '--score-color': getScoreColor(analysis.score)
                  }}
                >
                  <span className="score-value" style={{ color: getScoreColor(analysis.score) }}>
                    {analysis.score}
                  </span>
                </div>
                <div className="score-label">Health Score</div>
                <p style={{ marginTop: '12px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                  {analysis.summary}
                </p>
              </div>

              {/* Insights */}
              <h4 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: '600' }}>Insights</h4>
              {analysis.insights?.map((insight, index) => (
                <div key={index} className="insight-item">
                  <div className={`insight-icon ${insight.status}`}>
                    {getStatusIcon(insight.status)}
                  </div>
                  <div className="insight-content">
                    <h4>{insight.metric}: {insight.value}</h4>
                    <p>{insight.description}</p>
                  </div>
                </div>
              ))}

              {/* Recommendations */}
              <h4 style={{ marginTop: '32px', marginBottom: '16px', fontSize: '16px', fontWeight: '600' }}>
                Recommendations
              </h4>
              {analysis.recommendations?.map((rec, index) => (
                <div key={index} className={`recommendation-item ${rec.priority}`}>
                  <div className="recommendation-header">
                    <span className={`recommendation-priority ${rec.priority}`}>
                      {rec.priority}
                    </span>
                    <span className="recommendation-title">{rec.title}</span>
                  </div>
                  <p className="recommendation-description">{rec.description}</p>
                  <p className="recommendation-impact">Expected: {rec.expected_impact}</p>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

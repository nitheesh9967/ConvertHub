import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
};

const formatFileSize = (bytes) => {
  if (!bytes) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};

const formatRemainingTime = (expiresAtStr) => {
  if (!expiresAtStr) return 'No expiry';
  const expiresAt = new Date(expiresAtStr);
  const now = new Date();
  const diffMs = expiresAt - now;
  if (diffMs <= 0) return 'Expired';
  
  const diffMins = Math.floor(diffMs / (1000 * 60));
  if (diffMins < 60) return `${diffMins}m left`;
  
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h left`;
  
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d left`;
};

const getFileIcon = (mimeType) => {
  if (mimeType?.startsWith('image/')) return '🖼️';
  if (mimeType?.startsWith('video/')) return '🎬';
  if (mimeType?.startsWith('audio/')) return '🎵';
  if (mimeType?.includes('pdf')) return '📄';
  if (mimeType?.includes('zip') || mimeType?.includes('rar') || mimeType?.includes('tar')) return '📦';
  if (mimeType?.includes('text') || mimeType?.includes('json') || mimeType?.includes('xml')) return '📝';
  return '📎';
};

const Dashboard = () => {
  const { user, token, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('snippets');
  const [snippets, setSnippets] = useState([]);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchData();
  }, [isAuthenticated]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [snippetRes, fileRes] = await Promise.all([
        axios.get('http://localhost:5000/api/dashboard/snippets', { headers }),
        axios.get('http://localhost:5000/api/dashboard/files', { headers }),
      ]);
      setSnippets(snippetRes.data);
      setFiles(fileRes.data);
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const totalSnippetViews = snippets.reduce((acc, s) => acc + (s.views || 0), 0);
  const totalFileDownloads = files.reduce((acc, f) => acc + (f.downloads || 0), 0);
  const activeTransfers = files.filter(f => !f.expiresAt || new Date(f.expiresAt) > new Date()).length;
  const secureTransfers = files.filter(f => f.hasPassword).length;

  return (
    <>
      <div className="bg-decoration">
        <div className="bg-blob bg-blob-1" />
        <div className="bg-blob bg-blob-2" />
        <div className="bg-blob bg-blob-3" />
      </div>
      <div className="page-wrapper">
        <div className="container">
          <Navbar />

          {/* Dashboard Header */}
          <div className="animate-slideUp" style={{ marginBottom: '32px' }}>
            <h2 style={{ marginBottom: '8px' }}>
              Welcome back, <span style={{
                background: 'var(--accent-gradient)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>{user?.name}</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Manage your shared code snippets and files
            </p>
          </div>

          {/* Stats Grid */}
          <div className="animate-slideUp-delay-1" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '32px'
          }}>
            <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Snippets</span>
              <div style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--text-primary)' }}>{snippets.length}</div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>👁 {totalSnippetViews} total views</span>
            </div>
            <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Files</span>
              <div style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--text-primary)' }}>{files.length}</div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>⬇ {totalFileDownloads} downloads</span>
            </div>
            <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Active Transfers</span>
              <div style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--accent-secondary)' }}>{activeTransfers}</div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>⏳ Available downloads</span>
            </div>
            <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Secure Transfers</span>
              <div style={{ fontSize: '1.8rem', fontWeight: '700', color: 'rgba(232, 65, 24, 0.95)' }}>{secureTransfers}</div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>🔒 Password protected</span>
            </div>
          </div>

          {/* Tab Switcher */}
          <div className="animate-slideUp-delay-2" style={{ marginBottom: '24px' }}>
            <div className="tab-group">
              <button
                className={`tab-btn ${activeTab === 'snippets' ? 'active' : ''}`}
                onClick={() => setActiveTab('snippets')}
              >
                My Snippets ({snippets.length})
              </button>
              <button
                className={`tab-btn ${activeTab === 'files' ? 'active' : ''}`}
                onClick={() => setActiveTab('files')}
              >
                My Files ({files.length})
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="animate-slideUp-delay-3">
            {loading ? (
              <div className="glass-card" style={{ padding: '60px', textAlign: 'center' }}>
                <div className="spinner" style={{ margin: '0 auto 16px' }} />
                <p style={{ color: 'var(--text-secondary)' }}>Loading your data...</p>
              </div>
            ) : activeTab === 'snippets' ? (
              snippets.length === 0 ? (
                <div className="glass-card" style={{ padding: '60px', textAlign: 'center' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📝</div>
                  <h3 style={{ marginBottom: '8px', color: 'var(--text-secondary)' }}>No snippets yet</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Create your first code snippet to see it here.</p>
                  <Link to="/" className="btn-primary" style={{ textDecoration: 'none' }}>Create Snippet</Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {snippets.map((snippet) => (
                    <Link
                      key={snippet._id}
                      to={`/snippet/${snippet.shortId}`}
                      className="dashboard-item"
                      style={{ textDecoration: 'none' }}
                    >
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: '600', fontSize: '0.95rem', marginBottom: '6px', color: 'var(--text-primary)' }}>
                          {snippet.title || 'Untitled Snippet'}
                        </div>
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                          <span className="badge" style={{ fontSize: '0.7rem' }}>{snippet.language}</span>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>👁 {snippet.views} views</span>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{formatDate(snippet.createdAt)}</span>
                        </div>
                      </div>
                      <span style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>→</span>
                    </Link>
                  ))}
                </div>
              )
            ) : (
              files.length === 0 ? (
                <div className="glass-card" style={{ padding: '60px', textAlign: 'center' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📂</div>
                  <h3 style={{ marginBottom: '8px', color: 'var(--text-secondary)' }}>No files yet</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Upload your first file to see it here.</p>
                  <Link to="/files" className="btn-primary" style={{ textDecoration: 'none' }}>Upload File</Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {files.map((file) => (
                    <Link
                      key={file._id}
                      to={`/file/${file.shortId}`}
                      className="dashboard-item"
                      style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '16px' }}
                    >
                      <div style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '8px',
                        background: 'rgba(0, 206, 201, 0.08)',
                        border: '1px solid rgba(0, 206, 201, 0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.3rem',
                        flexShrink: 0,
                      }}>
                        {getFileIcon(file.mimeType)}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{
                          fontWeight: '600', fontSize: '0.95rem', marginBottom: '6px',
                          color: 'var(--text-primary)', whiteSpace: 'nowrap',
                          overflow: 'hidden', textOverflow: 'ellipsis',
                          display: 'flex', alignItems: 'center', gap: '8px'
                        }}>
                          {file.originalName}
                          {file.hasPassword && (
                            <span title="Password Protected" style={{ fontSize: '0.85rem' }}>🔒</span>
                          )}
                        </div>
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                          <span className="badge" style={{ fontSize: '0.7rem' }}>{formatFileSize(file.sizeBytes)}</span>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>⬇ {file.downloads} downloads</span>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{formatDate(file.createdAt)}</span>
                          <span className="badge" style={{ 
                            fontSize: '0.7rem', 
                            background: formatRemainingTime(file.expiresAt) === 'Expired' ? 'rgba(255, 107, 107, 0.15)' : 'rgba(253, 203, 110, 0.15)', 
                            color: formatRemainingTime(file.expiresAt) === 'Expired' ? 'var(--error)' : 'var(--warning)',
                            border: formatRemainingTime(file.expiresAt) === 'Expired' ? '1px solid rgba(255, 107, 107, 0.3)' : '1px solid rgba(253, 203, 110, 0.3)'
                          }}>
                            ⏳ {formatRemainingTime(file.expiresAt)}
                          </span>
                          {file.hasPassword && (
                            <span className="badge" style={{ 
                              fontSize: '0.7rem', 
                              background: 'rgba(232, 65, 24, 0.15)', 
                              color: 'rgba(232, 65, 24, 0.95)',
                              border: '1px solid rgba(232, 65, 24, 0.3)'
                            }}>
                              Secure
                            </span>
                          )}
                        </div>
                      </div>
                      <span style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>→</span>
                    </Link>
                  ))}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;

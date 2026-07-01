import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

const formatFileSize = (bytes) => {
  if (!bytes) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const getFileIcon = (mimeType) => {
  if (mimeType?.startsWith('image/')) return '🖼️';
  if (mimeType?.startsWith('video/')) return '🎬';
  if (mimeType?.startsWith('audio/')) return '🎵';
  if (mimeType?.includes('pdf')) return '📄';
  if (mimeType?.includes('zip') || mimeType?.includes('rar')) return '📦';
  return '📎';
};

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
};

const getTimeRemaining = (expiresAt) => {
  const now = new Date();
  const expiry = new Date(expiresAt);
  const diff = expiry - now;
  if (diff <= 0) return 'Expired';
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m remaining`;
};

const FileDownload = () => {
  const { shortId } = useParams();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [enteredPassword, setEnteredPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [passwordError, setPasswordError] = useState(null);

  useEffect(() => {
    const fetchFile = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/files/${shortId}`);
        setFile(res.data);
        if (!res.data.hasPassword) {
          setIsUnlocked(true);
        }
      } catch (err) {
        setError(err.response?.status === 404 ? 'not_found' : 'server_error');
      } finally {
        setLoading(false);
      }
    };
    fetchFile();
  }, [shortId]);

  const handleVerifyPassword = async (e) => {
    e.preventDefault();
    if (!enteredPassword) return;
    setVerifying(true);
    setPasswordError(null);
    try {
      await axios.post(`http://localhost:5000/api/files/${shortId}/verify`, { password: enteredPassword });
      setIsUnlocked(true);
    } catch (err) {
      setPasswordError(err.response?.data?.message || 'Verification failed. Incorrect password.');
    } finally {
      setVerifying(false);
    }
  };

  const handleDownload = () => {
    const query = file.hasPassword ? `?password=${encodeURIComponent(enteredPassword)}` : '';
    window.open(`http://localhost:5000/api/files/${shortId}/download${query}`, '_blank');
  };

  if (loading) {
    return (
      <>
        <div className="bg-decoration"><div className="bg-blob bg-blob-1" /><div className="bg-blob bg-blob-2" /></div>
        <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
          <div className="animate-fadeIn" style={{ textAlign: 'center' }}>
            <div className="spinner" style={{ margin: '0 auto 20px' }} />
            <p style={{ color: 'var(--text-secondary)' }}>Loading file info...</p>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <div className="bg-decoration"><div className="bg-blob bg-blob-1" /><div className="bg-blob bg-blob-2" /></div>
        <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
          <div className="glass-card animate-slideUp" style={{ padding: '48px', textAlign: 'center', maxWidth: '480px' }}>
            <div style={{
              width: '80px', height: '80px', borderRadius: '50%',
              background: 'rgba(253, 203, 110, 0.12)', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 24px', fontSize: '2.2rem',
            }}>
              {error === 'not_found' ? '🔍' : '⚠️'}
            </div>
            <h2 style={{ marginBottom: '12px' }}>
              {error === 'not_found' ? 'File Not Found' : 'Server Error'}
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: '1.7' }}>
              {error === 'not_found'
                ? 'This file doesn\'t exist or has expired.'
                : 'We couldn\'t reach the server.'}
            </p>
            <Link to="/files" className="btn-primary" style={{ textDecoration: 'none' }}>← Upload a File</Link>
          </div>
        </div>
      </>
    );
  }

  if (file && file.hasPassword && !isUnlocked) {
    return (
      <>
        <div className="bg-decoration">
          <div className="bg-blob bg-blob-1" />
          <div className="bg-blob bg-blob-2" />
        </div>
        <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
          <div className="container" style={{ maxWidth: '480px' }}>
            <Navbar />
            <div className="glass-card animate-slideUp" style={{ padding: '40px', textAlign: 'center' }}>
              <div style={{
                width: '80px', height: '80px', borderRadius: '50%',
                background: 'rgba(129, 91, 240, 0.12)', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 24px', fontSize: '2.5rem',
                border: '1px solid rgba(129, 91, 240, 0.25)',
                boxShadow: '0 0 20px rgba(129, 91, 240, 0.15)',
              }}>
                🔒
              </div>
              <h2 style={{ marginBottom: '12px', fontSize: '1.5rem' }}>Password Protected</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.9rem', lineHeight: '1.6' }}>
                This file is encrypted and password-protected. Enter the password below to access the download link.
              </p>
              
              <form onSubmit={handleVerifyPassword} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <input
                  type="password"
                  placeholder="Enter file password..."
                  value={enteredPassword}
                  onChange={(e) => setEnteredPassword(e.target.value)}
                  disabled={verifying}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'rgba(10, 10, 15, 0.8)',
                    border: passwordError ? '1px solid var(--error)' : '1px solid var(--border-color)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)',
                    fontSize: '0.95rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
                
                {passwordError && (
                  <p style={{ color: 'var(--error)', fontSize: '0.8rem', margin: 0, textAlign: 'left' }}>
                    ⚠️ {passwordError}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={verifying || !enteredPassword}
                  style={{ width: '100%', padding: '12px', cursor: 'pointer' }}
                >
                  {verifying ? 'Verifying...' : 'Unlock File'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </>
    );
  }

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

          <div className="glass-card animate-slideUp-delay-1" style={{ padding: '40px', textAlign: 'center' }}>
            <div style={{
              width: '80px', height: '80px', borderRadius: '50%',
              background: 'rgba(108, 92, 231, 0.12)', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 24px', fontSize: '2.5rem',
            }}>
              {getFileIcon(file.mimeType)}
            </div>

            <h2 style={{ marginBottom: '8px', fontSize: '1.5rem' }}>{file.originalName}</h2>

            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: '16px', flexWrap: 'wrap', marginBottom: '32px',
            }}>
              <span className="badge">{formatFileSize(file.sizeBytes)}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                📅 {formatDate(file.createdAt)}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                ⬇ {file.downloads} download{file.downloads !== 1 ? 's' : ''}
              </span>
              {file.expiresAt && (
                <span style={{ fontSize: '0.8rem', color: 'var(--warning)' }}>
                  ⏳ {getTimeRemaining(file.expiresAt)}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <Link to="/files" className="btn-secondary" style={{ textDecoration: 'none' }}>
                ← Back
              </Link>
              <button className="btn-primary animate-pulse-glow" onClick={handleDownload} style={{ minWidth: '200px' }}>
                <span style={{ fontSize: '1.2rem' }}>⬇</span>
                Download File
              </button>
            </div>
          </div>

          <div className="animate-slideUp-delay-3" style={{ textAlign: 'center', marginTop: '40px' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.05em' }}>
              Shared via <Link to="/" style={{
                background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontWeight: '600',
              }}>CodeDrop</Link> • Files auto-delete after validity period
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default FileDownload;

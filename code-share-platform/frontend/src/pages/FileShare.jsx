import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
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
  if (mimeType?.includes('zip') || mimeType?.includes('rar') || mimeType?.includes('tar')) return '📦';
  if (mimeType?.includes('text') || mimeType?.includes('json') || mimeType?.includes('xml')) return '📝';
  return '📎';
};

// Interactive Canvas Star Particles background
export function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles = [];
    const count = 30;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.2 + 0.4,
        speed: Math.random() * 0.12 + 0.04,
        opacity: Math.random() * 0.4 + 0.15,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < count; i++) {
        const p = particles[i];
        ctx.fillStyle = `rgba(0, 206, 201, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
        ctx.fill();
        p.y -= p.speed;
        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }} />;
}

const FileShare = () => {
  const fileInputRef = useRef(null);
  const { token } = useAuth();
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [modal, setModal] = useState(null);
  const [copied, setCopied] = useState(false);
  const [password, setPassword] = useState('');
  const [expiresIn, setExpiresIn] = useState('24');

  const handleDragOver = (e) => { e.preventDefault(); setDragOver(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setDragOver(false); };
  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) setSelectedFile(files[0]);
  };
  const handleFileChange = (e) => {
    if (e.target.files.length > 0) setSelectedFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    setUploading(true);
    setUploadProgress(0);
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('password', password);
      formData.append('expiresIn', expiresIn);
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const res = await axios.post(`${API_URL}/files/upload`, formData, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        onUploadProgress: (progressEvent) => {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(percent);
        },
      });
      const APP_URL = import.meta.env.VITE_APP_URL || window.location.origin;
      const shareUrl = `${APP_URL}/file/${res.data.shortId}`;
      setModal({ shortId: res.data.shortId, shareUrl, file: res.data });
    } catch (err) {
      setModal({ error: true });
    } finally {
      setUploading(false);
    }
  };

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const resetUpload = () => {
    setSelectedFile(null);
    setUploadProgress(0);
    setModal(null);
    setPassword('');
    setExpiresIn('24');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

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

          {/* Two-Column split layout */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
            alignItems: 'center',
            marginTop: '20px',
          }} className="animate-slideUp">
            
            {/* Left Column: Branding, Features & Particles */}
            <div 
              style={{ 
                textAlign: 'left', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '24px',
                position: 'relative',
                borderRadius: '24px',
                padding: '48px 40px',
                overflow: 'hidden',
                background: 'radial-gradient(circle at center, #072323 0%, #030808 100%)',
                border: '1px solid rgba(0, 206, 201, 0.1)',
                minHeight: '420px',
                justifyContent: 'center',
                boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.05)',
              }}
            >

              <div style={{ zIndex: 3, position: 'relative' }}>
                <div style={{ marginBottom: '16px' }}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    padding: '6px 16px', background: 'rgba(0, 206, 201, 0.1)',
                    border: '1px solid rgba(0, 206, 201, 0.25)', borderRadius: '24px',
                    fontSize: '0.8rem', fontWeight: '500', color: 'var(--accent-secondary)',
                    letterSpacing: '0.05em', textTransform: 'uppercase',
                  }}>
                    ✦ CodeDrop File Sharing
                  </span>
                </div>
                <h1 style={{
                  background: 'linear-gradient(135deg, #00cec9, #6c5ce7)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text', marginBottom: '16px',
                  fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: '700', letterSpacing: '-0.03em',
                  lineHeight: '1.1',
                }}>
                  File Drop
                </h1>
                <p style={{
                  color: 'var(--text-secondary)', fontSize: '1.05rem', fontWeight: '300',
                  lineHeight: '1.6', marginBottom: '20px',
                }}>
                  Share your files securely with custom expiration and password protection.
                </p>

                {/* Feature bullet checklist */}
                <ul className="about-checklist" style={{ margin: 0, padding: 0 }}>
                  <li style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span className="check-icon" style={{ background: 'rgba(0, 206, 201, 0.15)', color: '#00cec9', margin: 0 }}>✓</span> 
                    Drag & drop uploads up to 50MB
                  </li>
                  <li style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span className="check-icon" style={{ background: 'rgba(0, 206, 201, 0.15)', color: '#00cec9', margin: 0 }}>✓</span> 
                    Instant link with one-click copy
                  </li>
                  <li style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span className="check-icon" style={{ background: 'rgba(0, 206, 201, 0.15)', color: '#00cec9', margin: 0 }}>✓</span> 
                    End-to-end encrypted in transit
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Upload Card */}
            <div className="glass-card" style={{ padding: '32px', minHeight: '420px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              {!selectedFile ? (
                <div
                  className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    padding: '60px 20px',
                    border: '2px dashed var(--border-color)',
                    borderRadius: 'var(--radius-lg)',
                    background: 'rgba(18, 18, 26, 0.2)',
                  }}
                >
                  <span className="upload-zone-icon" style={{ fontSize: '3rem', marginBottom: '16px', display: 'block' }}>☁️</span>
                  <p className="upload-zone-text" style={{ fontSize: '1.05rem', fontWeight: '500', color: 'var(--text-primary)', marginBottom: '8px' }}>
                    Drop your file here or click to browse
                  </p>
                  <p className="upload-zone-subtext" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Supports all file types up to 50MB
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div className="file-card" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '16px',
                    background: 'rgba(0,0,0,0.2)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                  }}>
                    <div className="file-icon" style={{ fontSize: '1.8rem' }}>{getFileIcon(selectedFile.type)}</div>
                    <div className="file-info" style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                      <div className="file-name" style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {selectedFile.name}
                      </div>
                      <div className="file-meta" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', gap: '10px', marginTop: '2px' }}>
                        <span>{formatFileSize(selectedFile.size)}</span>
                        <span>{selectedFile.type || 'unknown'}</span>
                      </div>
                      {uploading && (
                        <div className="progress-bar-container" style={{ width: '100%', height: '4px', background: 'var(--border-color)', borderRadius: '2px', overflow: 'hidden', marginTop: '10px' }}>
                          <div className="progress-bar" style={{ width: `${uploadProgress}%`, height: '100%', background: 'var(--accent-gradient)' }} />
                        </div>
                      )}
                    </div>
                    {!uploading && (
                      <button
                        className="btn-icon"
                        onClick={resetUpload}
                        title="Remove file"
                        style={{ color: 'var(--error)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                  
                  {/* Advanced Transfer Settings */}
                  <div style={{
                    textAlign: 'left',
                    padding: '16px',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(0,0,0,0.15)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    marginTop: '4px',
                  }}>
                    <h4 style={{ margin: 0, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
                      ⚙️ Transfer Settings
                    </h4>
                    
                    {/* Validity Period (Expiry) */}
                    <div>
                      <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Link Validity Period
                      </label>
                      <select
                        value={expiresIn}
                        onChange={(e) => setExpiresIn(e.target.value)}
                        disabled={uploading}
                        style={{
                          width: '100%',
                          padding: '10px',
                          background: 'rgba(10, 10, 15, 0.8)',
                          border: '1px solid var(--border-color)',
                          borderRadius: '8px',
                          color: 'var(--text-primary)',
                          fontSize: '0.85rem',
                          outline: 'none',
                        }}
                      >
                        <option value="1">1 Hour</option>
                        <option value="6">6 Hours</option>
                        <option value="24">24 Hours (Default)</option>
                        <option value="72">3 Days</option>
                        <option value="168">7 Days</option>
                      </select>
                    </div>

                    {/* Password Protection */}
                    <div>
                      <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Password Protection (Optional)
                      </label>
                      <input
                        type="password"
                        placeholder="Set download password..."
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={uploading}
                        style={{
                          width: '100%',
                          padding: '10px',
                          background: 'rgba(10, 10, 15, 0.8)',
                          border: '1px solid var(--border-color)',
                          borderRadius: '8px',
                          color: 'var(--text-primary)',
                          fontSize: '0.85rem',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                    <button className="btn-secondary" onClick={resetUpload} disabled={uploading} style={{ cursor: 'pointer' }}>
                      Cancel
                    </button>
                    <button
                      className="btn-primary animate-pulse-glow"
                      onClick={handleUpload}
                      disabled={uploading}
                      style={{ minWidth: '180px', cursor: 'pointer' }}
                    >
                      {uploading ? (
                        <>
                          <span className="spinner spinner-sm" style={{
                            borderTopColor: '#fff', borderColor: 'rgba(255,255,255,0.3)',
                          }} />
                          Uploading {uploadProgress}%
                        </>
                      ) : (
                        <>
                          <span style={{ fontSize: '1.1rem' }}>🚀</span>
                          Upload & Share
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Footer */}
          <div className="animate-slideUp-delay-3" style={{ textAlign: 'center', marginTop: '40px' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.05em' }}>
              Files auto-delete after validity period • End-to-end encrypted in transit
            </p>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div className="toast-overlay" onClick={() => setModal(null)}>
          <div className="toast-card" onClick={(e) => e.stopPropagation()}>
            {modal.error ? (
              <>
                <div style={{
                  width: '64px', height: '64px', borderRadius: '50%',
                  background: 'rgba(255, 107, 107, 0.15)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px', fontSize: '1.8rem',
                }}>
                  ✕
                </div>
                <h3 style={{ marginBottom: '8px' }}>Upload Failed</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.95rem' }}>
                  Could not upload file. Make sure the backend server is running.
                </p>
                <button className="btn-secondary" onClick={() => setModal(null)} style={{ cursor: 'pointer' }}>Close</button>
              </>
            ) : (
              <>
                <div style={{
                  width: '64px', height: '64px', borderRadius: '50%',
                  background: 'rgba(0, 184, 148, 0.15)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px', fontSize: '1.8rem',
                }}>
                  ✓
                </div>
                <h3 style={{ marginBottom: '8px', color: 'var(--success)' }}>File Uploaded!</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.95rem' }}>
                  Your file is live for {expiresIn === '1' ? '1 hour' : expiresIn === '6' ? '6 hours' : expiresIn === '24' ? '24 hours' : expiresIn === '72' ? '3 days' : '7 days'}. Share this link:
                </p>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '12px 16px', background: 'var(--bg-primary)',
                  borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)',
                  marginBottom: '24px',
                }}>
                  <code style={{
                    flex: 1, fontSize: '0.85rem', color: 'var(--accent-secondary)',
                    wordBreak: 'break-all', textAlign: 'left',
                  }}>
                    {modal.shareUrl}
                  </code>
                  <button
                    className="btn-icon"
                    onClick={() => handleCopy(modal.shareUrl)}
                    style={{
                      flexShrink: 0,
                      background: copied ? 'rgba(0, 184, 148, 0.2)' : undefined,
                      color: copied ? 'var(--success)' : undefined,
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    {copied ? '✓' : '📋'}
                  </button>
                </div>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                  <button className="btn-secondary" onClick={() => setModal(null)} style={{ cursor: 'pointer' }}>Close</button>
                  <button className="btn-primary" onClick={resetUpload} style={{ cursor: 'pointer' }}>Upload Another</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default FileShare;

import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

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
        ctx.fillStyle = `rgba(129, 91, 240, ${p.opacity})`;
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

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const CONVERSIONS = {
  documents: [
    { from: 'DOC/DOCX', to: 'PDF', icon: '📄', endpoint: '/convert/document', outputFormat: 'pdf' },
    { from: 'PDF', to: 'Word', icon: '📝', endpoint: '/convert/document', outputFormat: 'docx' },
    { from: 'XLS/XLSX', to: 'PDF', icon: '📊', endpoint: '/convert/document', outputFormat: 'pdf' },
    { from: 'PDF', to: 'Excel', icon: '📈', endpoint: '/convert/document', outputFormat: 'xlsx' },
    { from: 'PPT/PPTX', to: 'PDF', icon: '📽️', endpoint: '/convert/document', outputFormat: 'pdf' },
    { from: 'TXT', to: 'PDF', icon: '📃', endpoint: '/convert/document', outputFormat: 'pdf' },
  ],
  images: [
    { from: 'JPG', to: 'PNG', icon: '🖼️', endpoint: '/convert/image', outputFormat: 'png' },
    { from: 'PNG', to: 'JPG', icon: '🖼️', endpoint: '/convert/image', outputFormat: 'jpg' },
    { from: 'JPG', to: 'WEBP', icon: '🌐', endpoint: '/convert/image', outputFormat: 'webp' },
    { from: 'WEBP', to: 'JPG', icon: '🌐', endpoint: '/convert/image', outputFormat: 'jpg' },
    { from: 'PNG', to: 'WEBP', icon: '🌐', endpoint: '/convert/image', outputFormat: 'webp' },
    { from: 'WEBP', to: 'PNG', icon: '🌐', endpoint: '/convert/image', outputFormat: 'png' },
    { from: 'SVG', to: 'PNG', icon: '✏️', endpoint: '/convert/image', outputFormat: 'png' },
    { from: 'Images', to: 'PDF', icon: '📄', endpoint: '/convert/image-to-pdf', outputFormat: 'pdf', multi: true },
  ],
  audio: [
    { from: 'MP3', to: 'WAV', icon: '🎵', endpoint: '/convert/audio', outputFormat: 'wav' },
    { from: 'WAV', to: 'MP3', icon: '🎵', endpoint: '/convert/audio', outputFormat: 'mp3' },
    { from: 'MP3', to: 'AAC', icon: '🎶', endpoint: '/convert/audio', outputFormat: 'aac' },
    { from: 'M4A', to: 'MP3', icon: '🎧', endpoint: '/convert/audio', outputFormat: 'mp3' },
    { from: 'OGG', to: 'MP3', icon: '🔊', endpoint: '/convert/audio', outputFormat: 'mp3' },
  ],
  video: [
    { from: 'MP4', to: 'AVI', icon: '🎬', endpoint: '/convert/video', outputFormat: 'avi' },
    { from: 'MP4', to: 'MOV', icon: '🎬', endpoint: '/convert/video', outputFormat: 'mov' },
    { from: 'MP4', to: 'MKV', icon: '🎬', endpoint: '/convert/video', outputFormat: 'mkv' },
    { from: 'WEBM', to: 'MP4', icon: '🌐', endpoint: '/convert/video', outputFormat: 'mp4' },
    { from: 'Video', to: 'MP3', icon: '🎵', endpoint: '/convert/extract-audio', outputFormat: 'mp3' },
  ],
};

const CATEGORIES = [
  { key: 'documents', label: 'Documents', icon: '📄' },
  { key: 'images', label: 'Images', icon: '🖼️' },
  { key: 'audio', label: 'Audio', icon: '🎵' },
  { key: 'video', label: 'Video', icon: '🎬' },
];

const ConvertFiles = () => {
  const [activeCategory, setActiveCategory] = useState('documents');
  const [selectedConversion, setSelectedConversion] = useState(null);
  const [files, setFiles] = useState([]);
  const [converting, setConverting] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [downloadName, setDownloadName] = useState('');
  const [error, setError] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleSelectConversion = (conv) => {
    setSelectedConversion(conv);
    setFiles([]);
    setDownloadUrl(null);
    setDownloadName('');
    setError(null);
  };

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    if (selected.length > 0) {
      setFiles(selected);
      setDownloadUrl(null);
      setError(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = Array.from(e.dataTransfer.files);
    if (dropped.length > 0) {
      setFiles(dropped);
      setDownloadUrl(null);
      setError(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleConvert = async () => {
    if (!selectedConversion || files.length === 0) return;
    setConverting(true);
    setError(null);
    setDownloadUrl(null);

    try {
      const formData = new FormData();
      if (selectedConversion.multi) {
        files.forEach((f) => formData.append('files', f));
      } else {
        formData.append('file', files[0]);
      }
      formData.append('outputFormat', selectedConversion.outputFormat);

      const res = await axios.post(
        `${API_URL}${selectedConversion.endpoint}`,
        formData,
        { responseType: 'blob' }
      );

      const blob = new Blob([res.data]);
      const url = window.URL.createObjectURL(blob);
      const name = `converted.${selectedConversion.outputFormat}`;
      setDownloadUrl(url);
      setDownloadName(name);
    } catch (err) {
      if (err.response?.data instanceof Blob) {
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            setError(parsed.message || 'Conversion failed. Please try again.');
          } catch (e) {
            setError('Conversion failed. Please try again.');
          }
        };
        reader.readAsText(err.response.data);
      } else {
        setError(err.response?.data?.message || 'Conversion failed. Please try again.');
      }
    } finally {
      setConverting(false);
    }
  };

  const handleDownload = () => {
    if (!downloadUrl) return;
    const a = document.createElement('a');
    a.href = downloadUrl;
    a.download = downloadName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <>
      {/* Background Decoration */}
      <div className="bg-decoration">
        <div className="bg-blob bg-blob-1" />
        <div className="bg-blob bg-blob-2" />
        <div className="bg-blob bg-blob-3" />
      </div>

      <div className="page-wrapper">
        <div className="container">
          <Navbar />

          {!selectedConversion ? (
            // ==========================================
            // DEFAULT VIEW: Grid & Mascot Header
            // ==========================================
            <>
              {/* Hero Header Split */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '40px',
                alignItems: 'center',
                marginBottom: '40px',
              }} className="animate-slideUp">
                <div style={{ textAlign: 'left' }}>
                  <div style={{ marginBottom: '16px' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '6px 16px',
                      background: 'rgba(108, 92, 231, 0.1)',
                      border: '1px solid rgba(108, 92, 231, 0.25)',
                      borderRadius: '24px',
                      fontSize: '0.8rem',
                      fontWeight: '500',
                      color: 'var(--accent-primary)',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                    }}>
                      ✦ CodeDrop Converter
                    </span>
                  </div>
                  <h1 style={{
                    background: 'var(--accent-gradient)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    marginBottom: '16px',
                    fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
                    fontWeight: '700',
                    letterSpacing: '-0.03em',
                    lineHeight: '1.1',
                  }}>
                    Convert Your Files
                  </h1>
                  <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: '1.1rem',
                    fontWeight: '300',
                    lineHeight: '1.6',
                  }}>
                    Transform documents, images, audio, and video in seconds.
                    <br />
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '8px', display: 'inline-block' }}>
                      Fast • Secure • Free — all processing happens securely on our servers
                    </span>
                  </p>
                </div>
              </div>

              {/* Category Tabs */}
              <div className="animate-slideUp" style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '8px',
                marginBottom: '32px',
                flexWrap: 'wrap',
              }}>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => setActiveCategory(cat.key)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 24px',
                      borderRadius: 'var(--radius-xl)',
                      border: activeCategory === cat.key
                        ? '1px solid var(--accent-primary)'
                        : '1px solid var(--border-color)',
                      background: activeCategory === cat.key
                        ? 'rgba(108, 92, 231, 0.15)'
                        : 'var(--bg-card)',
                      color: activeCategory === cat.key
                        ? 'var(--accent-primary)'
                        : 'var(--text-secondary)',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      fontWeight: '500',
                      transition: 'var(--transition-smooth)',
                      backdropFilter: 'blur(12px)',
                    }}
                  >
                    <span style={{ fontSize: '1.1rem' }}>{cat.icon}</span>
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Conversion Cards Grid */}
              <div className="animate-slideUp" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: '16px',
                marginBottom: '40px',
              }}>
                {CONVERSIONS[activeCategory].map((conv, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleSelectConversion(conv)}
                    className="glass-card"
                    style={{
                      padding: '24px 20px',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'var(--transition-smooth)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{conv.icon}</div>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      marginBottom: '4px',
                    }}>
                      <span style={{
                        fontWeight: '600',
                        fontSize: '0.95rem',
                        color: 'var(--text-primary)',
                      }}>{conv.from}</span>
                      <span style={{
                        background: 'var(--accent-gradient)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontWeight: '700',
                        fontSize: '1rem',
                      }}>→</span>
                      <span style={{
                        fontWeight: '600',
                        fontSize: '0.95rem',
                        color: 'var(--text-primary)',
                      }}>{conv.to}</span>
                    </div>
                    {conv.multi && (
                      <span className="badge" style={{
                        marginTop: '8px',
                        display: 'inline-block',
                        fontSize: '0.7rem',
                      }}>Multi-file</span>
                    )}
                  </div>
                ))}
              </div>
            </>
          ) : (
            // ==========================================
            // WORKSPACE VIEW: Two-column split
            // ==========================================
            <div style={{
              display: 'grid',
              gridTemplateColumns: '280px 1fr',
              gap: '32px',
              alignItems: 'start',
            }} className="animate-slideUp">
              
              {/* Left Column: Sidebar of tools */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '4px',
                  background: 'rgba(0,0,0,0.2)',
                  padding: '4px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                }}>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.key}
                      onClick={() => setActiveCategory(cat.key)}
                      style={{
                        padding: '10px 0',
                        fontSize: '0.85rem',
                        borderRadius: 'var(--radius-sm)',
                        border: 'none',
                        background: activeCategory === cat.key ? 'rgba(108, 92, 231, 0.15)' : 'transparent',
                        color: activeCategory === cat.key ? 'var(--accent-primary)' : 'var(--text-secondary)',
                        cursor: 'pointer',
                        fontWeight: '500',
                        transition: 'var(--transition-smooth)',
                      }}
                      title={cat.label}
                    >
                      {cat.icon}
                    </button>
                  ))}
                </div>
                
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  maxHeight: '420px',
                  overflowY: 'auto',
                  paddingRight: '4px',
                }}>
                  {CONVERSIONS[activeCategory].map((conv, idx) => {
                    const isSelected = selectedConversion.from === conv.from &&
                      selectedConversion.to === conv.to &&
                      selectedConversion.endpoint === conv.endpoint;
                    return (
                      <div
                        key={idx}
                        onClick={() => handleSelectConversion(conv)}
                        className="glass-card"
                        style={{
                          padding: '12px 14px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          border: isSelected ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
                          background: isSelected ? 'rgba(108, 92, 231, 0.08)' : undefined,
                          transition: 'var(--transition-smooth)',
                        }}
                      >
                        <span style={{ fontSize: '1.1rem' }}>{conv.icon}</span>
                        <div style={{ fontSize: '0.82rem', fontWeight: '500', color: isSelected ? 'var(--accent-primary)' : 'var(--text-primary)' }}>
                          {conv.from} → {conv.to}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Active Workspace Panel */}
              <div className="glass-card" style={{ padding: '32px' }}>
                {/* Workspace Header */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '24px',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', textAlign: 'left' }}>
                    <span style={{ fontSize: '1.8rem' }}>{selectedConversion.icon}</span>
                    <div>
                      <h3 style={{
                        color: 'var(--text-primary)',
                        fontSize: '1.25rem',
                        fontWeight: '650',
                        marginBottom: '2px',
                      }}>
                        Convert {selectedConversion.from} to {selectedConversion.to}
                      </h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        {selectedConversion.multi
                          ? 'Select one or more files to convert'
                          : 'Select a single file to convert'}
                      </p>
                    </div>
                  </div>
                  <button
                    className="btn-secondary"
                    onClick={() => {
                      setSelectedConversion(null);
                      setFiles([]);
                      setDownloadUrl(null);
                      setError(null);
                    }}
                    style={{ padding: '8px 18px', fontSize: '0.82rem', cursor: 'pointer' }}
                  >
                    ✕ Exit Workspace
                  </button>
                </div>

                {/* Drop Zone */}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  style={{
                    border: `2px dashed ${dragOver ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                    borderRadius: 'var(--radius-lg)',
                    padding: '48px 24px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'var(--transition-smooth)',
                    background: dragOver
                      ? 'rgba(108, 92, 231, 0.06)'
                      : 'rgba(255,255,255,0.01)',
                    marginBottom: '24px',
                  }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileChange}
                    multiple={!!selectedConversion.multi}
                    style={{ display: 'none' }}
                  />
                  <div style={{ fontSize: '2.5rem', marginBottom: '12px', opacity: 0.7 }}>
                    {dragOver ? '📂' : '📁'}
                  </div>
                  {files.length > 0 ? (
                    <div>
                      <p style={{
                        color: 'var(--accent-primary)',
                        fontWeight: '600',
                        fontSize: '1rem',
                        marginBottom: '4px',
                      }}>
                        {files.length} file{files.length > 1 ? 's' : ''} selected
                      </p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        {files.map((f) => f.name).join(', ')}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p style={{
                        color: 'var(--text-secondary)',
                        fontWeight: '500',
                        fontSize: '1rem',
                        marginBottom: '4px',
                      }}>
                        Drop your file{selectedConversion.multi ? 's' : ''} here
                      </p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        or click to browse
                      </p>
                    </div>
                  )}
                </div>

                {/* Error Display */}
                {error && (
                  <div style={{
                    padding: '12px 16px',
                    background: 'rgba(255, 107, 107, 0.1)',
                    border: '1px solid rgba(255, 107, 107, 0.3)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--error)',
                    fontSize: '0.9rem',
                    marginBottom: '20px',
                    textAlign: 'left',
                  }}>
                    ⚠️ {error}
                  </div>
                )}

                {/* Actions */}
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                  {downloadUrl ? (
                    <button
                      className="btn-primary"
                      onClick={handleDownload}
                      style={{ minWidth: '200px' }}
                    >
                      <span style={{ fontSize: '1.1rem' }}>⬇️</span>
                      Download {selectedConversion.to}
                    </button>
                  ) : (
                    <button
                      className="btn-primary"
                      onClick={handleConvert}
                      disabled={converting || files.length === 0}
                      style={{ minWidth: '200px' }}
                    >
                      {converting ? (
                        <>
                          <span className="spinner spinner-sm" style={{
                            borderTopColor: '#fff',
                            borderColor: 'rgba(255,255,255,0.3)',
                          }} />
                          Converting...
                        </>
                      ) : (
                        <>
                          <span style={{ fontSize: '1.1rem' }}>⚡</span>
                          Convert
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Footer tagline */}
          <div className="animate-slideUp-delay-3" style={{
            textAlign: 'center',
            marginTop: '40px',
          }}>
            <p style={{
              color: 'var(--text-muted)',
              fontSize: '0.8rem',
              letterSpacing: '0.05em',
            }}>
              Supports 20+ format conversions • Fast & secure processing
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConvertFiles;

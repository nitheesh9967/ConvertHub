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
        ctx.fillStyle = `rgba(0, 206, 201, ${p.opacity})`; // Teal color matching PDF tools accent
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

const PDF_TOOLS = [
  { id: 'merge', name: 'Merge PDF', icon: '🔗', desc: 'Combine multiple PDFs into one', endpoint: '/pdf/merge', multi: true },
  { id: 'split', name: 'Split PDF', icon: '✂️', desc: 'Extract pages from a PDF', endpoint: '/pdf/split', hasRanges: true },
  { id: 'rotate', name: 'Rotate PDF', icon: '🔄', desc: 'Rotate all pages in a PDF', endpoint: '/pdf/rotate', hasAngle: true },
  { id: 'watermark', name: 'Add Watermark', icon: '💧', desc: 'Add text watermark to pages', endpoint: '/pdf/watermark', hasText: true },
  { id: 'remove', name: 'Remove Pages', icon: '🗑️', desc: 'Delete specific pages from PDF', endpoint: '/pdf/remove-pages', hasPages: true },
];

const PdfTools = () => {
  const [selectedTool, setSelectedTool] = useState(null);
  const [files, setFiles] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [downloadName, setDownloadName] = useState('');
  const [error, setError] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  // Tool-specific inputs
  const [ranges, setRanges] = useState('');
  const [angle, setAngle] = useState('90');
  const [watermarkText, setWatermarkText] = useState('');
  const [pageNumbers, setPageNumbers] = useState('');

  const fileInputRef = useRef(null);

  const handleSelectTool = (tool) => {
    setSelectedTool(tool);
    setFiles([]);
    setDownloadUrl(null);
    setDownloadName('');
    setError(null);
    setRanges('');
    setAngle('90');
    setWatermarkText('');
    setPageNumbers('');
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

  const handleProcess = async () => {
    if (!selectedTool || files.length === 0) return;
    setProcessing(true);
    setError(null);
    setDownloadUrl(null);

    try {
      const formData = new FormData();

      if (selectedTool.multi) {
        files.forEach((f) => formData.append('files', f));
      } else {
        formData.append('file', files[0]);
      }

      if (selectedTool.hasRanges && ranges.trim()) {
        formData.append('ranges', ranges.trim());
      }
      if (selectedTool.hasAngle) {
        formData.append('angle', angle);
      }
      if (selectedTool.hasText && watermarkText.trim()) {
        formData.append('text', watermarkText.trim());
      }
      if (selectedTool.hasPages && pageNumbers.trim()) {
        formData.append('pages', pageNumbers.trim());
      }

      const res = await axios.post(
        `${API_URL}${selectedTool.endpoint}`,
        formData,
        { responseType: 'blob' }
      );

      const blob = new Blob([res.data]);
      const url = window.URL.createObjectURL(blob);
      const name = `${selectedTool.id}-result.pdf`;
      setDownloadUrl(url);
      setDownloadName(name);
    } catch (err) {
      if (err.response?.data instanceof Blob) {
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            setError(parsed.message || 'Processing failed. Please try again.');
          } catch (e) {
            setError('Processing failed. Please try again.');
          }
        };
        reader.readAsText(err.response.data);
      } else {
        setError(err.response?.data?.message || 'Processing failed. Please try again.');
      }
    } finally {
      setProcessing(false);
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

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    fontSize: '0.85rem',
    fontWeight: '500',
    color: 'var(--text-secondary)',
    letterSpacing: '0.03em',
    textAlign: 'left',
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

          {!selectedTool ? (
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
                      ✦ CodeDrop PDF Tools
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
                    Powerful PDF Tools
                  </h1>
                  <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: '1.1rem',
                    fontWeight: '300',
                    lineHeight: '1.6',
                  }}>
                    Merge, split, rotate, watermark, and modify PDFs in seconds.
                    <br />
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '8px', display: 'inline-block' }}>
                      All-in-one secure PDF toolkit — fast, free, and easy to use
                    </span>
                  </p>
                </div>
              </div>

              {/* Tool Cards Grid */}
              <div className="animate-slideUp" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '16px',
                marginBottom: '40px',
              }}>
                {PDF_TOOLS.map((tool) => (
                  <div
                    key={tool.id}
                    onClick={() => handleSelectTool(tool)}
                    className="glass-card"
                    style={{
                      padding: '28px 24px',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'var(--transition-smooth)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <div style={{ fontSize: '2.2rem', marginBottom: '14px' }}>{tool.icon}</div>
                    <h3 style={{
                      color: 'var(--text-primary)',
                      fontSize: '1.05rem',
                      fontWeight: '600',
                      marginBottom: '6px',
                    }}>{tool.name}</h3>
                    <p style={{
                      color: 'var(--text-muted)',
                      fontSize: '0.83rem',
                      lineHeight: '1.4',
                    }}>{tool.desc}</p>
                    {tool.multi && (
                      <span className="badge" style={{
                        marginTop: '10px',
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
                <h4 style={{
                  color: 'var(--text-muted)',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  textAlign: 'left',
                  paddingLeft: '4px',
                }}>PDF Toolkit</h4>
                
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}>
                  {PDF_TOOLS.map((tool) => {
                    const isSelected = selectedTool.id === tool.id;
                    return (
                      <div
                        key={tool.id}
                        onClick={() => handleSelectTool(tool)}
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
                        <span style={{ fontSize: '1.1rem' }}>{tool.icon}</span>
                        <div style={{ fontSize: '0.82rem', fontWeight: '500', color: isSelected ? 'var(--accent-primary)' : 'var(--text-primary)' }}>
                          {tool.name}
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {/* Compact visual removed */}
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
                    <span style={{ fontSize: '1.8rem' }}>{selectedTool.icon}</span>
                    <div>
                      <h3 style={{
                        color: 'var(--text-primary)',
                        fontSize: '1.25rem',
                        fontWeight: '650',
                        marginBottom: '2px',
                      }}>
                        {selectedTool.name} Workspace
                      </h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        {selectedTool.multi
                          ? 'Select two or more PDF files to merge'
                          : 'Select a PDF file to process'}
                      </p>
                    </div>
                  </div>
                  <button
                    className="btn-secondary"
                    onClick={() => {
                      setSelectedTool(null);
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
                    accept=".pdf"
                    onChange={handleFileChange}
                    multiple={!!selectedTool.multi}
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
                        Drop your PDF{selectedTool.multi ? 's' : ''} here
                      </p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        or click to browse
                      </p>
                    </div>
                  )}
                </div>

                {/* Tool-specific Inputs */}
                {selectedTool.hasRanges && (
                  <div style={{ marginBottom: '20px' }}>
                    <label style={labelStyle}>Page Ranges (JSON)</label>
                    <input
                      type="text"
                      placeholder='e.g. [[1,3],[5,5],[8,10]]'
                      value={ranges}
                      onChange={(e) => setRanges(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        background: 'rgba(0, 0, 0, 0.4)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--text-primary)',
                        fontSize: '0.9rem',
                        transition: 'var(--transition-smooth)',
                        outline: 'none',
                      }}
                    />
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: '6px', textAlign: 'left' }}>
                      Provide a JSON array of page ranges, e.g. [[1,3],[5,5]] extracts pages 1-3 and 5.
                    </p>
                  </div>
                )}

                {selectedTool.hasAngle && (
                  <div style={{ marginBottom: '20px' }}>
                    <label style={labelStyle}>Rotation Angle</label>
                    <select
                      value={angle}
                      onChange={(e) => setAngle(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        background: 'rgba(0, 0, 0, 0.4)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--text-primary)',
                        fontSize: '0.9rem',
                        transition: 'var(--transition-smooth)',
                        outline: 'none',
                        appearance: 'none',
                      }}
                    >
                      <option value="90">90° Clockwise</option>
                      <option value="180">180°</option>
                      <option value="270">270° Clockwise (90° Counter-clockwise)</option>
                    </select>
                  </div>
                )}

                {selectedTool.hasText && (
                  <div style={{ marginBottom: '20px' }}>
                    <label style={labelStyle}>Watermark Text</label>
                    <input
                      type="text"
                      placeholder='e.g. CONFIDENTIAL'
                      value={watermarkText}
                      onChange={(e) => setWatermarkText(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        background: 'rgba(0, 0, 0, 0.4)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--text-primary)',
                        fontSize: '0.9rem',
                        transition: 'var(--transition-smooth)',
                        outline: 'none',
                      }}
                    />
                  </div>
                )}

                {selectedTool.hasPages && (
                  <div style={{ marginBottom: '20px' }}>
                    <label style={labelStyle}>Page Numbers to Remove</label>
                    <input
                      type="text"
                      placeholder='e.g. 1,3,5'
                      value={pageNumbers}
                      onChange={(e) => setPageNumbers(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        background: 'rgba(0, 0, 0, 0.4)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--text-primary)',
                        fontSize: '0.9rem',
                        transition: 'var(--transition-smooth)',
                        outline: 'none',
                      }}
                    />
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: '6px', textAlign: 'left' }}>
                      Comma-separated page numbers to delete from the PDF.
                    </p>
                  </div>
                )}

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
                      Download Result
                    </button>
                  ) : (
                    <button
                      className="btn-primary"
                      onClick={handleProcess}
                      disabled={processing || files.length === 0}
                      style={{ minWidth: '200px' }}
                    >
                      {processing ? (
                        <>
                          <span className="spinner spinner-sm" style={{
                            borderTopColor: '#fff',
                            borderColor: 'rgba(255,255,255,0.3)',
                          }} />
                          Processing...
                        </>
                      ) : (
                        <>
                          <span style={{ fontSize: '1.1rem' }}>⚡</span>
                          Process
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
              Merge • Split • Rotate • Watermark • Remove Pages — all in one place
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default PdfTools;

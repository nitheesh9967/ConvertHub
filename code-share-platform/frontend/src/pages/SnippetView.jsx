import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { io } from 'socket.io-client';
import CodeEditor from '../components/CodeEditor';
import Navbar from '../components/Navbar';

const SnippetView = () => {
  const { shortId } = useParams();
  const [snippet, setSnippet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const socketRef = useRef(null);

  useEffect(() => {
    const fetchSnippet = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/snippets/${shortId}`);
        setSnippet(res.data);
      } catch (err) {
        if (err.response && err.response.status === 404) {
          setError('not_found');
        } else {
          setError('server_error');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchSnippet();

    socketRef.current = io('http://localhost:5000');
    socketRef.current.emit('join-room', shortId);

    socketRef.current.on('code-change', (newCode) => {
      setSnippet((prev) => prev ? { ...prev, content: newCode } : prev);
    });

    return () => {
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, [shortId]);

  const handleCodeChange = (newCode) => {
    setSnippet((prev) => ({ ...prev, content: newCode }));
    if (socketRef.current) {
      socketRef.current.emit('code-change', { roomId: shortId, code: newCode });
    }
  };

  const handleCopyCode = async () => {
    if (!snippet) return;
    try {
      await navigator.clipboard.writeText(snippet.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = snippet.content;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Loading State
  if (loading) {
    return (
      <>
        <div className="bg-decoration">
          <div className="bg-blob bg-blob-1" />
          <div className="bg-blob bg-blob-2" />
        </div>
        <div className="page-wrapper" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
        }}>
          <div className="animate-fadeIn" style={{ textAlign: 'center' }}>
            <div className="spinner" style={{ margin: '0 auto 20px' }} />
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Loading snippet...
            </p>
          </div>
        </div>
      </>
    );
  }

  // Error State
  if (error) {
    return (
      <>
        <div className="bg-decoration">
          <div className="bg-blob bg-blob-1" />
          <div className="bg-blob bg-blob-2" />
        </div>
        <div className="page-wrapper" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
        }}>
          <div className="glass-card animate-slideUp" style={{
            padding: '48px',
            textAlign: 'center',
            maxWidth: '480px',
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: error === 'not_found'
                ? 'rgba(253, 203, 110, 0.12)'
                : 'rgba(255, 107, 107, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
              fontSize: '2.2rem',
            }}>
              {error === 'not_found' ? '🔍' : '⚠️'}
            </div>
            <h2 style={{ marginBottom: '12px' }}>
              {error === 'not_found' ? 'Snippet Not Found' : 'Server Error'}
            </h2>
            <p style={{
              color: 'var(--text-secondary)',
              marginBottom: '32px',
              lineHeight: '1.7',
            }}>
              {error === 'not_found'
                ? 'This snippet doesn\'t exist or may have expired. Double-check the URL and try again.'
                : 'We couldn\'t reach the server. Make sure the backend is running and try again.'}
            </p>
            <Link to="/" className="btn-primary" style={{ textDecoration: 'none' }}>
              ← Back to Home
            </Link>
          </div>
        </div>
      </>
    );
  }

  // Success State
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

          {/* Snippet Header */}
          <div className="glass-card animate-slideUp-delay-1" style={{
            padding: '28px 32px',
            marginBottom: '20px',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
            }}>
              <div style={{ flex: 1 }}>
                <h2 style={{
                  marginBottom: '12px',
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  letterSpacing: '-0.01em',
                }}>
                  {snippet.title || 'Untitled Snippet'}
                </h2>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  flexWrap: 'wrap',
                }}>
                  <span className="badge">
                    {snippet.language || 'plaintext'}
                  </span>
                  {snippet.views !== undefined && (
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)',
                    }}>
                      👁 {snippet.views} view{snippet.views !== 1 ? 's' : ''}
                    </span>
                  )}
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.8rem',
                    color: 'var(--accent-secondary)',
                    fontWeight: '600',
                    background: 'rgba(0, 206, 201, 0.1)',
                    padding: '2px 8px',
                    borderRadius: '12px',
                  }}>
                    <span className="status-dot success" style={{ width: '6px', height: '6px' }}></span>
                    Live Sync
                  </span>
                  {snippet.createdAt && (
                    <span style={{
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)',
                    }}>
                      📅 {formatDate(snippet.createdAt)}
                    </span>
                  )}
                </div>
              </div>

              <button
                className={copied ? 'btn-primary' : 'btn-secondary'}
                onClick={handleCopyCode}
                style={{
                  padding: '10px 20px',
                  fontSize: '0.85rem',
                  minWidth: '130px',
                  ...(copied ? {
                    background: 'var(--success)',
                  } : {}),
                }}
              >
                {copied ? '✓ Copied!' : '📋 Copy Code'}
              </button>
            </div>
          </div>

          {/* Code Display */}
          <div className="glass-card-static animate-slideUp-delay-2" style={{
            padding: '24px',
          }}>
            <CodeEditor
              language={snippet.language}
              value={snippet.content}
              onChange={handleCodeChange}
              readOnly={false}
            />
          </div>

          {/* Footer */}
          <div className="animate-slideUp-delay-3" style={{
            textAlign: 'center',
            marginTop: '40px',
          }}>
            <p style={{
              color: 'var(--text-muted)',
              fontSize: '0.8rem',
              letterSpacing: '0.05em',
            }}>
              Shared via{' '}
              <Link to="/" style={{
                background: 'var(--accent-gradient)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontWeight: '600',
              }}>
                CodeDrop
              </Link>
              {' '}• Free & Open
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SnippetView;

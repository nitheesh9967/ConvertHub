import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import CodeEditor from '../components/CodeEditor';
import OutputPanel from '../components/OutputPanel';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';

const LANGUAGES = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'cpp', label: 'C++' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'go', label: 'Go' },
  { value: 'rust', label: 'Rust' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'php', label: 'PHP' },
  { value: 'csharp', label: 'C#' },
];

const DEFAULT_CODE = `// Welcome to CodeDrop ✨
// Start typing your code here...

function greet(name) {
  return \`Hello, \${name}! Welcome to CodeDrop.\`;
}

console.log(greet("Developer"));
`;

const CodeEditorPage = () => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [title, setTitle] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(DEFAULT_CODE);
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(null);
  const [copied, setCopied] = useState(false);
  const [execResult, setExecResult] = useState(null);
  const [executing, setExecuting] = useState(false);
  const [stdin, setStdin] = useState('');

  const handleShare = async () => {
    if (!code.trim()) return;
    setLoading(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const res = await axios.post(`${API_URL}/snippets`, {
        title: title || 'Untitled Snippet',
        language,
        content: code,
      }, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const shortId = res.data.shortId || res.data._id;
      const APP_URL = import.meta.env.VITE_APP_URL || window.location.origin;
      const shareUrl = `${APP_URL}/snippet/${shortId}`;
      setModal({ shortId, shareUrl });
    } catch (err) {
      console.error('Failed to share snippet:', err);
      // Show error inline for demo
      setModal({ error: true });
    } finally {
      setLoading(false);
    }
  };

  const handleExecute = async () => {
    if (!code.trim()) return;
    setExecuting(true);
    setExecResult(null);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const res = await axios.post(`${API_URL}/execute`, {
        sourceCode: code,
        language,
        stdin,
      }, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setExecResult(res.data);
    } catch (err) {
      setExecResult({
        stdout: null,
        stderr: err.response?.data?.message || 'Failed to execute code. Make sure the backend is running.',
        status: 'Error',
        statusId: 0,
      });
    } finally {
      setExecuting(false);
    }
  };

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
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

          {/* Hero Section */}
          <header style={{ textAlign: 'center', marginBottom: '48px' }} className="animate-slideUp">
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
                ✦ Developer Tool
              </span>
            </div>
            <h1 style={{
              background: 'var(--accent-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '16px',
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: '700',
              letterSpacing: '-0.03em',
            }}>
              CodeDrop
            </h1>
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '1.15rem',
              fontWeight: '300',
              maxWidth: '460px',
              margin: '0 auto',
              lineHeight: '1.7',
            }}>
              Share code instantly. No sign-up needed.
              <br />
              <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                Beautiful syntax highlighting • Shareable links • Zero friction
              </span>
            </p>
          </header>

          {/* Main Card */}
          <div className="glass-card animate-slideUp-delay-1" style={{ padding: '32px' }}>
            {/* Title & Language Row */}
            <div style={{
              display: 'flex',
              gap: '16px',
              marginBottom: '24px',
              flexWrap: 'wrap',
            }}>
              <div style={{ flex: '1', minWidth: '200px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontSize: '0.85rem',
                  fontWeight: '500',
                  color: 'var(--text-secondary)',
                  letterSpacing: '0.03em',
                }}>
                  Snippet Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Quick Sort Implementation"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div style={{ width: '200px', minWidth: '160px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontSize: '0.85rem',
                  fontWeight: '500',
                  color: 'var(--text-secondary)',
                  letterSpacing: '0.03em',
                }}>
                  Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.value} value={lang.value}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Code Editor */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '0.85rem',
                fontWeight: '500',
                color: 'var(--text-secondary)',
                letterSpacing: '0.03em',
              }}>
                Your Code
              </label>
              <CodeEditor
                language={language}
                value={code}
                onChange={(val) => setCode(val || '')}
              />
            </div>

            {/* Stdin Input */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '0.85rem',
                fontWeight: '500',
                color: 'var(--text-secondary)',
                letterSpacing: '0.03em',
              }}>
                Standard Input (stdin) — optional
              </label>
              <input
                type="text"
                placeholder="Enter input for your program..."
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
              />
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button
                className="btn-secondary"
                onClick={handleExecute}
                disabled={executing || !code.trim()}
                style={{ minWidth: '160px' }}
              >
                {executing ? (
                  <>
                    <span className="spinner spinner-sm" style={{
                      borderTopColor: 'var(--accent-primary)',
                      borderColor: 'var(--border-color)',
                    }} />
                    Running...
                  </>
                ) : (
                  <>
                    <span style={{ fontSize: '1.1rem' }}>▶</span>
                    Run Code
                  </>
                )}
              </button>
              <button
                className="btn-primary animate-pulse-glow"
                onClick={handleShare}
                disabled={loading || !code.trim()}
                style={{ minWidth: '200px' }}
              >
                {loading ? (
                  <>
                    <span className="spinner spinner-sm" style={{
                      borderTopColor: '#fff',
                      borderColor: 'rgba(255,255,255,0.3)',
                    }} />
                    Sharing...
                  </>
                ) : (
                  <>
                    <span style={{ fontSize: '1.2rem' }}>🚀</span>
                    Share Snippet
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Output Panel */}
          {(execResult || executing) && (
            <div style={{ marginTop: '20px' }} className="animate-slideUp">
              <OutputPanel result={execResult} isLoading={executing} />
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
              Built for developers, by developers • Powered by Monaco Editor
            </p>
          </div>
        </div>
      </div>

      {/* Success/Error Modal */}
      {modal && (
        <div className="toast-overlay" onClick={() => setModal(null)}>
          <div className="toast-card" onClick={(e) => e.stopPropagation()}>
            {modal.error ? (
              <>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'rgba(255, 107, 107, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  fontSize: '1.8rem',
                }}>
                  ✕
                </div>
                <h3 style={{ marginBottom: '8px' }}>Something went wrong</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.95rem' }}>
                  Could not share snippet. Make sure the backend server is running at localhost:5000.
                </p>
                <button className="btn-secondary" onClick={() => setModal(null)}>
                  Close
                </button>
              </>
            ) : (
              <>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'rgba(0, 184, 148, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  fontSize: '1.8rem',
                }}>
                  ✓
                </div>
                <h3 style={{ marginBottom: '8px', color: 'var(--success)' }}>
                  Snippet Shared!
                </h3>
                <p style={{
                  color: 'var(--text-secondary)',
                  marginBottom: '20px',
                  fontSize: '0.95rem',
                }}>
                  Your code is live. Share this link with anyone:
                </p>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 16px',
                  background: 'var(--bg-primary)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  marginBottom: '24px',
                }}>
                  <code style={{
                    flex: 1,
                    fontSize: '0.85rem',
                    color: 'var(--accent-secondary)',
                    wordBreak: 'break-all',
                    textAlign: 'left',
                  }}>
                    {modal.shareUrl}
                  </code>
                  <button
                    className="btn-icon"
                    onClick={() => handleCopy(modal.shareUrl)}
                    title="Copy to clipboard"
                    style={{
                      flexShrink: 0,
                      background: copied ? 'rgba(0, 184, 148, 0.2)' : undefined,
                      color: copied ? 'var(--success)' : undefined,
                    }}
                  >
                    {copied ? '✓' : '📋'}
                  </button>
                </div>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                  <button
                    className="btn-secondary"
                    onClick={() => navigate(`/snippet/${modal.shortId}`)}
                  >
                    View Snippet
                  </button>
                  <button
                    className="btn-primary"
                    onClick={() => {
                      setModal(null);
                      setTitle('');
                      setCode('');
                    }}
                  >
                    Create Another
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default CodeEditorPage;

import React from 'react';

const OutputPanel = ({ result, isLoading }) => {
  if (isLoading) {
    return (
      <div className="output-panel">
        <div className="output-header">
          <div className="output-header-title">
            <span className="spinner spinner-sm" />
            Running...
          </div>
        </div>
        <div className="output-body" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <p style={{ color: 'var(--text-muted)' }}>Executing your code...</p>
        </div>
      </div>
    );
  }

  if (!result) return null;

  const isSuccess = result.statusId === 3;
  const hasError = result.stderr || result.compileOutput;
  const output = result.stdout || result.stderr || result.compileOutput || 'No output.';

  return (
    <div className="output-panel">
      <div className="output-header">
        <div className="output-header-title">
          <span
            className={`status-dot ${isSuccess ? 'success' : 'error'}`}
          />
          {result.status}
        </div>
        <div className="output-meta">
          {result.time && (
            <span className="output-meta-item">⏱ {result.time}s</span>
          )}
          {result.memory && (
            <span className="output-meta-item">💾 {(result.memory / 1024).toFixed(1)} MB</span>
          )}
        </div>
      </div>
      <div className={`output-body ${isSuccess ? 'output-success' : hasError ? 'output-error' : ''}`}>
        {output}
      </div>
    </div>
  );
};

export default OutputPanel;

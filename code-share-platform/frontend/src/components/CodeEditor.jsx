import React from 'react';
import Editor from '@monaco-editor/react';

const CodeEditor = ({ language, value, onChange, readOnly = false }) => {
  return (
    <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
      <Editor
        height="450px"
        theme="vs-dark"
        language={language || 'javascript'}
        value={value}
        onChange={onChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: "'Fira Code', 'Cascadia Code', monospace",
          wordWrap: 'on',
          automaticLayout: true,
          readOnly: readOnly,
          padding: { top: 16 },
          scrollBeyondLastLine: false,
          renderLineHighlight: 'gutter',
          cursorBlinking: 'smooth',
          cursorSmoothCaretAnimation: 'on',
        }}
      />
    </div>
  );
};

export default CodeEditor;

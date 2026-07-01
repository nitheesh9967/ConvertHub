import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SnippetView from './pages/SnippetView';
import FileShare from './pages/FileShare';
import FileDownload from './pages/FileDownload';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import CodeEditor from './pages/CodeEditor';
import ConvertFiles from './pages/ConvertFiles';
import PdfTools from './pages/PdfTools';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/code" element={<CodeEditor />} />
      <Route path="/snippet/:shortId" element={<SnippetView />} />
      <Route path="/files" element={<FileShare />} />
      <Route path="/file/:shortId" element={<FileDownload />} />
      <Route path="/convert" element={<ConvertFiles />} />
      <Route path="/pdf-tools" element={<PdfTools />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}

export default App;

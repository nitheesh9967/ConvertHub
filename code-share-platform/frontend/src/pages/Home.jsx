import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const InteractiveFeatureCard = ({ item, index }) => {
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const cardRef = useRef(null);
  
  // Track start position for drag delta
  const dragStart = useRef({ mouseX: 0, mouseY: 0, transX: 0, transY: 0 });
  const activationTimeRef = useRef(0);

  useEffect(() => {
    if (!isSticky) return;

    const handleMouseMove = (e) => {
      const dx = e.clientX - dragStart.current.mouseX;
      const dy = e.clientY - dragStart.current.mouseY;
      setTranslate({
        x: dragStart.current.transX + dx,
        y: dragStart.current.transY + dy
      });
    };

    const handleRelease = () => {
      // Ignore clicks registered within 300ms of activation to prevent immediate release
      if (Date.now() - activationTimeRef.current < 300) return;
      setIsSticky(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleRelease);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleRelease);
    };
  }, [isSticky]);

  const handleMouseMove = (e) => {
    if (isSticky) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Magnetic pull towards cursor: up to 15px max translation
    const maxPull = 15;
    const pullX = (x / (rect.width / 2)) * maxPull;
    const pullY = (y / (rect.height / 2)) * maxPull;
    setTranslate({ x: pullX, y: pullY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (!isSticky) {
      setTranslate({ x: 0, y: 0 });
    }
  };

  const handleDoubleClick = (e) => {
    e.stopPropagation(); // Prevent event bubbling
    if (isSticky) {
      setTranslate({ x: 0, y: 0 });
      setIsSticky(false);
      return;
    }
    dragStart.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      transX: translate.x,
      transY: translate.y
    };
    activationTimeRef.current = Date.now();
    setIsSticky(true);
  };

  // Base layout shift translation
  const baseTranslateX = index === 1 ? 20 : index === 2 ? 10 : 0;
  
  // Compute final style transforms
  const finalX = translate.x + (isSticky ? 0 : baseTranslateX);
  const finalY = translate.y;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onDoubleClick={handleDoubleClick}
      onClick={(e) => {
        if (isSticky) {
          e.stopPropagation();
          if (Date.now() - activationTimeRef.current > 300) {
            setIsSticky(false);
          }
        }
      }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        background: isSticky 
          ? 'rgba(14, 18, 40, 0.9)' 
          : isHovered 
            ? 'rgba(12, 18, 50, 0.85)' 
            : 'rgba(10, 15, 46, 0.75)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: isSticky 
          ? `1.5px solid ${item.color}` 
          : `1px solid ${isHovered ? item.color : item.border}`,
        borderRadius: '16px',
        padding: '14px 20px',
        width: '100%',
        maxWidth: '310px',
        boxShadow: isSticky
          ? `0 15px 45px rgba(0,0,0,0.5), 0 0 35px ${item.glow}, inset 0 1px 0 rgba(255,255,255,0.12)`
          : isHovered
            ? `0 12px 36px rgba(0,0,0,0.4), 0 0 25px ${item.glow}, inset 0 1px 0 rgba(255,255,255,0.1)`
            : `0 8px 32px rgba(0,0,0,0.3), 0 0 20px ${item.glow}, inset 0 1px 0 rgba(255,255,255,0.08)`,
        transform: `translate(${finalX}px, ${finalY}px) ${isHovered ? 'scale(1.04)' : 'scale(1)'}`,
        transition: isSticky 
          ? 'transform 0.05s ease-out, background 0.3s, border 0.3s, box-shadow 0.3s' 
          : 'transform 0.25s cubic-bezier(0.25, 0.8, 0.25, 1), background 0.3s, border 0.3s, box-shadow 0.3s',
        cursor: isSticky ? 'grabbing' : 'grab',
        position: 'relative',
        zIndex: isSticky ? 99 : isHovered ? 10 : 2,
        userSelect: 'none',
      }}
    >
      <div 
        style={{ 
          width: '42px', 
          height: '42px', 
          borderRadius: '12px', 
          background: `${item.color}22`, 
          border: `1px solid ${item.border}`, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          fontSize: '1.15rem', 
          flexShrink: 0, 
          boxShadow: `0 0 16px ${item.glow}`,
          transform: isHovered ? 'rotate(8deg) scale(1.1)' : 'none',
          transition: 'transform 0.3s ease',
        }}
      >
        {item.icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '0.6rem', fontWeight: '700', color: item.color, letterSpacing: '0.1em', marginBottom: '2px', textTransform: 'uppercase' }}>
          {item.label}
        </div>
        <div style={{ fontSize: '0.82rem', fontWeight: '700', color: '#f8fafc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {item.title}
        </div>
        <div style={{ fontSize: '0.68rem', color: 'rgba(248,250,252,0.45)', fontWeight: '500' }}>
          {item.desc}
        </div>
      </div>
      <div style={{ width: '9px', height: '9px', borderRadius: '50%', background: item.color, boxShadow: `0 0 10px ${item.color}`, flexShrink: 0 }} />

    </div>
  );
};

const STATS = [
  { value: '19k+', label: 'Files Transferred' },
  { value: '40+', label: 'Format Conversions' },
  { value: '99.9%', label: 'Uptime' },
  { value: '256-bit', label: 'Encryption' },
];

const FEATURES = [
  {
    icon: '🚀',
    title: 'Secure File Transfer',
    desc: 'Drag-and-drop uploads with shareable links, password protection, and expiring downloads.',
    link: '/files',
    gradient: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
  },
  {
    icon: '🔄',
    title: 'File Converter Hub',
    desc: 'Convert documents, images, audio, and video between 50+ formats instantly.',
    link: '/convert',
    gradient: 'linear-gradient(135deg, #00cec9, #81ecec)',
  },
  {
    icon: '📄',
    title: 'PDF Power Tools',
    desc: 'Merge, split, compress, rotate, watermark — everything you need for PDFs.',
    link: '/pdf-tools',
    gradient: 'linear-gradient(135deg, #fd79a8, #e84393)',
  },
  {
    icon: '⌨️',
    title: 'Code Sharing',
    desc: 'Share code snippets with syntax highlighting, live collaboration, and instant links.',
    link: '/code',
    gradient: 'linear-gradient(135deg, #fdcb6e, #f39c12)',
  },
];

const STEPS = [
  { num: '01', title: 'Upload Your File', desc: 'Drag and drop or browse to select any file up to 100MB.', icon: '☁️' },
  { num: '02', title: 'Choose Your Action', desc: 'Transfer, convert format, or use PDF tools — all in one place.', icon: '⚡' },
  { num: '03', title: 'Share & Download', desc: 'Get instant shareable links or download your processed files.', icon: '🔗' },
];

const TESTIMONIALS = [
  { name: 'Priya Sharma', role: 'UI Designer', text: 'CodeDrop replaced 3 different tools for me. The file converter is blazing fast and the UI is gorgeous.' },
  { name: 'Alex Chen', role: 'Full-Stack Developer', text: 'The code sharing with live collaboration is a game changer. I use it daily with my team.' },
  { name: 'Sarah Williams', role: 'Product Manager', text: 'Finally a file tool that looks premium and works flawlessly. The PDF merger saved me hours.' },
];

const FAQS = [
  { q: 'Is CodeDrop free to use?', a: 'Yes! Core features including file transfer, image conversion, and PDF tools are completely free. No sign-up required.' },
  { q: 'What file formats are supported?', a: 'We support 50+ formats including documents (DOC, PDF, XLS, PPT), images (JPG, PNG, WEBP, SVG), audio (MP3, WAV, AAC), and video (MP4, AVI, MOV, MKV).' },
  { q: 'Are my files secure?', a: 'Absolutely. All transfers use 256-bit encryption. Files are automatically deleted from our servers after processing. We never access your content.' },
  { q: 'Do I need to create an account?', a: 'No account is needed for basic features. Creating a free account unlocks your personal dashboard to track all your transfers and conversions.' },
  { q: 'What is the maximum file size?', a: 'You can upload files up to 100MB for conversions and 50MB for file transfers. Need more? Contact us for enterprise plans.' },
];

const Home = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="premium-layout-wrapper">
      <div className="premium-content-container">
        <div className="page-wrapper">
          <div className="container-wide" style={{ maxWidth: '100%', padding: '0 4vw' }}>
            <Navbar />

            {/* ====================== HERO ====================== */}
            <section className="landing-hero animate-slideUp" style={{ paddingBottom: '20px' }}>
              <span className="about-pill" style={{ marginBottom: '24px' }}>
                <span style={{ marginRight: '6px', color: 'var(--accent-secondary)' }}>✦</span>
                Secure Edge File Transfer
              </span>
              <h1 className="landing-hero-title">
                Enterprise-Grade Sharing &<br />
                Real-Time <span className="gradient-text">File Command Hub.</span>
              </h1>
              <p className="landing-hero-subtitle" style={{ marginBottom: '36px', maxWidth: '640px' }}>
                Securely transfer assets with Zero-Knowledge encryption, convert between 50+ formats with lossless document engines,
                and collaborate on code in real-time.
              </p>
              <div className="landing-hero-cta" style={{ marginBottom: '40px' }}>
                <Link to="/files" className="btn-primary" style={{ padding: '16px 36px', fontSize: '1rem', textDecoration: 'none' }}>
                  🚀 Get Started Free
                </Link>
                <Link to="/convert" className="btn-secondary" style={{ padding: '16px 36px', fontSize: '1rem', textDecoration: 'none' }}>
                  🔄 Open Converter
                </Link>
              </div>
            </section>

            {/* ====================== OVERLAPPING COLLAGE ====================== */}
            <section className="animate-slideUp-delay-1" style={{ overflow: 'visible', marginBottom: '24px' }}>
              <div className="hero-collage-wrapper">
                <div className="collage-bg-cards">
                  <div className="collage-bg-card collage-bg-card-left">
                    <div className="collage-card-header">
                      <div className="collage-card-dot" />
                      <div className="collage-card-dot" />
                      <div className="collage-card-dot" />
                    </div>
                    <div className="collage-card-preview">
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', height: '100%', justifyContent: 'flex-start', textAlign: 'left' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', fontWeight: '600', color: '#fff', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '6px', marginBottom: '2px' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>⏱️ Link Expiration</span>
                          <span style={{ color: '#00cec9', fontSize: '0.62rem', background: 'rgba(0, 206, 201, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>Timeline</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '4px' }}>
                          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                            <span style={{ color: '#00cec9', fontSize: '0.85rem', lineHeight: '1', marginTop: '1px', fontWeight: 'bold' }}>✦</span>
                            <span style={{ fontSize: '0.7rem', color: '#fff', fontFamily: "'Inter', sans-serif", lineHeight: '1.4', fontWeight: '700' }}>
                              Set custom expiration dates for shared links to enhance file security.
                            </span>
                          </div>
                          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                            <span style={{ color: '#00cec9', fontSize: '0.85rem', lineHeight: '1', marginTop: '1px', fontWeight: 'bold' }}>✦</span>
                            <span style={{ fontSize: '0.7rem', color: '#fff', fontFamily: "'Inter', sans-serif", lineHeight: '1.4', fontWeight: '700' }}>
                              Expired links automatically become inaccessible, preventing unwanted downloads.
                            </span>
                          </div>
                        </div>
                        {/* Expiration Timeline Graphic */}
                        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '6px', background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.62rem', fontWeight: 'bold', color: '#fff' }}>
                            <span>EXPIRY STATUS</span>
                            <span style={{ color: '#00cec9' }}>84% TIME REMAINING</span>
                          </div>
                          <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                            <div style={{ width: '84%', height: '100%', background: 'linear-gradient(90deg, #00cec9, #6c5ce7)', boxShadow: '0 0 8px #00cec9' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="collage-bg-card collage-bg-card-center">
                    <div className="collage-card-header">
                      <div className="collage-card-dot" />
                      <div className="collage-card-dot" />
                      <div className="collage-card-dot" />
                    </div>
                    <div className="collage-card-preview">
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', height: '100%', justifyContent: 'flex-start', textAlign: 'left' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', fontWeight: '600', color: '#fff', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '6px', marginBottom: '2px' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>🛡️ Access Security</span>
                          <span style={{ color: '#815bf0', fontSize: '0.62rem', background: 'rgba(129, 91, 240, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>Protected</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '4px' }}>
                          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                            <span style={{ color: '#815bf0', fontSize: '0.85rem', lineHeight: '1', marginTop: '1px', fontWeight: 'bold' }}>✦</span>
                            <span style={{ fontSize: '0.7rem', color: '#fff', fontFamily: "'Inter', sans-serif", lineHeight: '1.4', fontWeight: '700' }}>
                              Your files are protected with advanced security measures to prevent unauthorized access.
                            </span>
                          </div>
                          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                            <span style={{ color: '#815bf0', fontSize: '0.85rem', lineHeight: '1', marginTop: '1px', fontWeight: 'bold' }}>✦</span>
                            <span style={{ fontSize: '0.7rem', color: '#fff', fontFamily: "'Inter', sans-serif", lineHeight: '1.4', fontWeight: '700' }}>
                              Password-protected sharing ensures only intended recipients can view or download files.
                            </span>
                          </div>
                        </div>
                        {/* E2E Security Badge Widget */}
                        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: 'linear-gradient(135deg, rgba(129,91,240,0.1), rgba(0,206,201,0.05))', padding: '10px', borderRadius: '8px', border: '1px solid rgba(129,91,240,0.2)' }}>
                          <span style={{ fontSize: '0.9rem', color: '#815bf0' }}>🔒</span>
                          <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                            <span style={{ fontSize: '0.62rem', fontWeight: 'bold', color: '#fff' }}>AES-256 ENCRYPTION</span>
                            <span style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.5)', fontWeight: 'bold' }}>E2E SECURED CONNECTION</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="collage-bg-card collage-bg-card-right">
                    <div className="collage-card-header">
                      <div className="collage-card-dot" />
                      <div className="collage-card-dot" />
                      <div className="collage-card-dot" />
                    </div>
                    <div className="collage-card-preview">
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', height: '100%', justifyContent: 'flex-start', textAlign: 'left' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', fontWeight: '600', color: '#fff', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '6px', marginBottom: '2px' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>📊 Transfer Activity</span>
                          <span style={{ color: '#fd79a8', fontSize: '0.62rem', background: 'rgba(253, 121, 168, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>Real-time</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '4px' }}>
                          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                            <span style={{ color: '#fd79a8', fontSize: '0.85rem', lineHeight: '1', marginTop: '1px', fontWeight: 'bold' }}>✦</span>
                            <span style={{ fontSize: '0.7rem', color: '#fff', fontFamily: "'Inter', sans-serif", lineHeight: '1.4', fontWeight: '700' }}>
                              Track all file transfers in real time with detailed activity logs.
                            </span>
                          </div>
                          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                            <span style={{ color: '#fd79a8', fontSize: '0.85rem', lineHeight: '1', marginTop: '1px', fontWeight: 'bold' }}>✦</span>
                            <span style={{ fontSize: '0.7rem', color: '#fff', fontFamily: "'Inter', sans-serif", lineHeight: '1.4', fontWeight: '700' }}>
                              Monitor uploads, downloads, and sharing events from a centralized dashboard.
                            </span>
                          </div>
                        </div>
                        {/* Real-time Activity Sparkline Graph */}
                        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '6px', background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.62rem', fontWeight: 'bold', color: '#fff', marginBottom: '2px' }}>
                            <span>REALTIME SPEED</span>
                            <span style={{ color: '#fd79a8' }}>48.2 MB/s</span>
                          </div>
                          <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end', height: '20px', justifyContent: 'space-between', padding: '0 2px' }}>
                            <div style={{ width: '10%', height: '30%', background: 'rgba(253,121,168,0.2)', borderRadius: '1.5px' }} />
                            <div style={{ width: '10%', height: '55%', background: 'rgba(253,121,168,0.3)', borderRadius: '1.5px' }} />
                            <div style={{ width: '10%', height: '40%', background: 'rgba(253,121,168,0.2)', borderRadius: '1.5px' }} />
                            <div style={{ width: '10%', height: '75%', background: '#fd79a8', borderRadius: '1.5px', boxShadow: '0 0 6px #fd79a8' }} />
                            <div style={{ width: '10%', height: '90%', background: '#fd79a8', borderRadius: '1.5px', boxShadow: '0 0 6px #fd79a8' }} />
                            <div style={{ width: '10%', height: '60%', background: 'rgba(253,121,168,0.4)', borderRadius: '1.5px' }} />
                            <div style={{ width: '10%', height: '80%', background: '#fd79a8', borderRadius: '1.5px', boxShadow: '0 0 6px #fd79a8' }} />
                            <div style={{ width: '10%', height: '100%', background: '#fd79a8', borderRadius: '1.5px', boxShadow: '0 0 8px #fd79a8' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>


              </div>
            </section>

            {/* ====================== STATS ====================== */}
            <section className="landing-stats animate-slideUp-delay-2" style={{ marginTop: '20px' }}>
              {STATS.map((stat, i) => (
                <div key={i} className="landing-stat-item" style={{ position: 'relative', overflow: 'hidden' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)' }}>
                      {i === 0 && (
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-[#00cec9]"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                      )}
                      {i === 1 && (
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-[#6c5ce7]"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/></svg>
                      )}
                      {i === 2 && (
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-[#fdcb6e]"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                      )}
                      {i === 3 && (
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-[#fd79a8]"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                      )}
                    </div>
                    <span className="landing-stat-value" style={{ marginBottom: 0 }}>{stat.value}</span>
                  </div>
                  <div className="landing-stat-label">{stat.label}</div>
                </div>
              ))}
            </section>

            {/* ====================== PLATFORM SHOWCASE ====================== */}
            <section style={{ margin: '48px 0', borderRadius: '28px', overflow: 'hidden', position: 'relative', background: 'linear-gradient(135deg, #0a0f2e 0%, #0e1538 50%, #0c1030 100%)', border: '1px solid rgba(139,92,246,0.15)', minHeight: '380px', display: 'flex', alignItems: 'stretch' }}>

              {/* Vibrant background glow blobs */}
              <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
                <div style={{ position: 'absolute', left: '25%', top: '40%', transform: 'translate(-50%,-50%)', width: '350px', height: '350px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.25) 0%, transparent 65%)' }} />
                <div style={{ position: 'absolute', right: '5%', top: '25%', width: '280px', height: '280px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,211,238,0.18) 0%, transparent 65%)' }} />
                <div style={{ position: 'absolute', left: '55%', bottom: '10%', width: '200px', height: '200px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(244,114,182,0.12) 0%, transparent 65%)' }} />
                {/* Grid pattern */}
                <div style={{ position: 'absolute', left: '48%', top: 0, bottom: 0, borderLeft: '1px dashed rgba(139,92,246,0.08)' }} />
                <div style={{ position: 'absolute', left: '35%', right: 0, top: '52%', borderTop: '1px dashed rgba(34,211,238,0.06)' }} />
                {/* Floating shapes */}
                <div style={{ position: 'absolute', top: '15%', left: '42%', width: '18px', height: '18px', background: 'linear-gradient(135deg, #f472b6, #ec4899)', borderRadius: '4px', opacity: 0.7, transform: 'rotate(12deg)' }} />
                <div style={{ position: 'absolute', bottom: '20%', right: '20%', width: '14px', height: '14px', background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', borderRadius: '3px', opacity: 0.65, transform: 'rotate(-8deg)' }} />
                <div style={{ position: 'absolute', top: '60%', left: '50%', width: '12px', height: '12px', background: 'linear-gradient(135deg, #22d3ee, #06b6d4)', borderRadius: '3px', opacity: 0.6 }} />
                {/* Dot row */}
                <div style={{ position: 'absolute', bottom: '16%', right: '6%', display: 'flex', gap: '7px' }}>
                  {['#8b5cf6','#22d3ee','#f472b6','#fbbf24'].map((c,i) => (
                    <div key={i} style={{ width: '8px', height: '8px', borderRadius: '50%', background: c, opacity: 0.8, boxShadow: `0 0 6px ${c}66` }} />
                  ))}
                </div>
                {/* Grid dots */}
                <div style={{ position: 'absolute', top: '12%', right: '5%', display: 'grid', gridTemplateColumns: 'repeat(4,8px)', gap: '6px', opacity: 0.35 }}>
                  {Array(12).fill(0).map((_,i) => (
                    <div key={i} style={{ width: '5px', height: '5px', borderRadius: '50%', background: ['#8b5cf6','#22d3ee','#f472b6','#fbbf24'][i%4] }} />
                  ))}
                </div>
              </div>

              {/* LEFT: Bold Headline Text */}
              <div style={{ position: 'relative', zIndex: 2, flex: '0 0 44%', padding: '56px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '20px', padding: '5px 16px', fontSize: '0.72rem', fontWeight: '700', color: '#c4b5fd', letterSpacing: '0.09em', marginBottom: '24px', width: 'fit-content' }}>
                  ✦ PLATFORM CAPABILITIES
                </span>
                <h2 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.7rem)', fontWeight: '800', color: '#f8fafc', lineHeight: 1.15, marginBottom: '18px', fontFamily: "'Inter', sans-serif", letterSpacing: '-0.025em' }}>
                  Everything you need<br />
                  <span style={{ background: 'linear-gradient(90deg, #8b5cf6, #22d3ee, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>is always ready.</span>
                </h2>
                <p style={{ fontSize: '0.95rem', color: 'rgba(248,250,252,0.55)', lineHeight: 1.75, marginBottom: '30px', maxWidth: '370px', fontWeight: '400' }}>
                  Instant access to file transfer, format conversion, PDF tools, and live code collaboration — all secured and ready in seconds.
                </p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <a href="/files" style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'linear-gradient(135deg, #8b5cf6, #6366f1)', color: '#fff', border: 'none', borderRadius: '10px', padding: '12px 26px', fontSize: '0.88rem', fontWeight: '700', textDecoration: 'none', boxShadow: '0 4px 24px rgba(139,92,246,0.45)', transition: 'transform 0.2s' }}>
                    🚀 Start Free
                  </a>
                  <a href="/convert" style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'rgba(139,92,246,0.08)', color: '#e2e8f0', border: '1px solid rgba(139,92,246,0.2)', borderRadius: '10px', padding: '12px 26px', fontSize: '0.88rem', fontWeight: '600', textDecoration: 'none' }}>
                    See All Tools →
                  </a>
                </div>
              </div>

              {/* RIGHT: Floating Feature Cards */}
              <div style={{ position: 'relative', zIndex: 2, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '40px 32px', gap: '16px' }}>
                {[
                  { icon: '🔒', color: '#8b5cf6', glow: 'rgba(139,92,246,0.35)', border: 'rgba(139,92,246,0.3)', label: 'Verified Secure', title: 'Zero-Knowledge Encryption', desc: 'AES-256 end-to-end' },
                  { icon: '⚡', color: '#22d3ee', glow: 'rgba(34,211,238,0.3)', border: 'rgba(34,211,238,0.25)', label: 'Certified Fast', title: 'Instant Conversion', desc: '50+ formats, lossless' },
                  { icon: '🔗', color: '#f472b6', glow: 'rgba(244,114,182,0.3)', border: 'rgba(244,114,182,0.25)', label: 'Live Sync', title: 'Real-Time Collab', desc: 'Code rooms & live links' },
                ].map((item, i) => (
                  <InteractiveFeatureCard key={i} item={item} index={i} />
                ))}
              </div>
            </section>

            {/* ====================== VIBRANT BANNER ====================== */}
            <section style={{ margin: '0 0 48px 0', borderRadius: '24px', overflow: 'hidden', position: 'relative', minHeight: '200px', display: 'flex', alignItems: 'center', background: 'linear-gradient(135deg, #0c1038 0%, #14183e 30%, #0e1235 60%, #0c1030 100%)', border: '1px solid rgba(34,211,238,0.12)' }}>
              {/* Colorful gradient blobs */}
              <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', right: '10%', top: '20%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,211,238,0.2) 0%, transparent 60%)' }} />
                <div style={{ position: 'absolute', left: '60%', bottom: '0', width: '250px', height: '250px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 60%)' }} />
                <div style={{ position: 'absolute', right: '30%', top: '10%', width: '180px', height: '180px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(244,114,182,0.1) 0%, transparent 60%)' }} />
              </div>
              {/* Content */}
              <div style={{ position: 'relative', zIndex: 2, padding: '44px 52px', maxWidth: '520px' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(34,211,238,0.12)', border: '1px solid rgba(34,211,238,0.3)', borderRadius: '20px', padding: '5px 16px', fontSize: '0.72rem', fontWeight: '700', color: '#22d3ee', letterSpacing: '0.08em', marginBottom: '18px', width: 'fit-content' }}>
                  ✦ HOW IT WORKS
                </span>
                <h3 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 2.1rem)', fontWeight: '800', color: '#f8fafc', lineHeight: 1.2, marginBottom: '14px', fontFamily: "'Inter', sans-serif", letterSpacing: '-0.02em' }}>
                  Two clicks away from<br />
                  <span style={{ background: 'linear-gradient(90deg, #22d3ee, #8b5cf6, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>seamless file mastery.</span>
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'rgba(248,250,252,0.5)', lineHeight: 1.7, fontWeight: '400', marginBottom: '24px' }}>
                  Upload, convert, secure, and share — our intelligent pipeline handles everything while you focus on what matters.
                </p>
                <a href="/files" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(34,211,238,0.1)', color: '#f8fafc', border: '1px solid rgba(34,211,238,0.25)', borderRadius: '10px', padding: '11px 24px', fontSize: '0.88rem', fontWeight: '600', textDecoration: 'none', backdropFilter: 'blur(8px)', boxShadow: '0 0 16px rgba(34,211,238,0.15)' }}>
                  Learn More →
                </a>
              </div>
            </section>




            {/* ====================== HOW IT WORKS ====================== */}
            <section className="landing-section animate-slideUp-delay-3">
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <span className="about-pill pill-cyan">✦ Workflow Pipeline</span>
                <h2 className="about-heading-lg" style={{ marginTop: '16px' }}>
                  Three Steps to <span className="gradient-text">Deployment</span>
                </h2>
              </div>

              <div className="how-it-works-container">
                <div className="how-it-works-col">
                  <div className="how-it-works-bubble">
                    <div style={{ zIndex: 2, fontSize: '2rem', filter: 'drop-shadow(0 0 8px rgba(129,91,240,0.5))' }}>☁️</div>
                  </div>
                  <h3 className="how-it-works-title-center">1. Safe Ingest</h3>
                  <p className="how-it-works-desc-center">
                    Upload documents, code, images, or audio safely with standard 256-bit secure transport.
                  </p>
                </div>
                <div className="how-it-works-col">
                  <div className="how-it-works-bubble">
                    <div style={{ zIndex: 2, fontSize: '2rem', filter: 'drop-shadow(0 0 8px rgba(0,206,201,0.5))' }}>⚡</div>
                  </div>
                  <h3 className="how-it-works-title-center">2. Execution & Format</h3>
                  <p className="how-it-works-desc-center">
                    Execute code instantly via isolated runtimes, compress PDFs, or trigger lossless format conversion.
                  </p>
                </div>
                <div className="how-it-works-col">
                  <div className="how-it-works-bubble">
                    <div style={{ zIndex: 2, fontSize: '2rem', filter: 'drop-shadow(0 0 8px rgba(253,121,168,0.5))' }}>🔗</div>
                  </div>
                  <h3 className="how-it-works-title-center">3. Secure Distribution</h3>
                  <p className="how-it-works-desc-center">
                    Publish expiring links, configure passwords, and share code rooms with live sync pipelines.
                  </p>
                </div>
              </div>
            </section>

            {/* ====================== BENTO FEATURES ====================== */}
            <section className="landing-section">
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <span className="about-pill">✦ Feature Suites</span>
                <h2 className="about-heading-lg" style={{ marginTop: '16px' }}>
                  Engineered for <span className="gradient-text">Modern Teams</span>
                </h2>
              </div>

              <div className="bento-grid-container">
                {/* Bento Card 1: File Share & Code */}
                <div className="bento-panel">
                  <div className="bento-panel-grid" />
                  <div className="bento-panel-content" style={{ alignItems: 'stretch' }}>
                    <div style={{ textAlign: 'left', width: '100%' }}>
                      <h3 className="bento-panel-title">Zero-Knowledge Transfer & Live Code</h3>
                      <p className="bento-panel-desc" style={{ marginHorizontal: 0, maxWidth: '100%' }}>
                        Every file share operates on zero-knowledge architecture. Protect uploads with custom expiry timelines,
                        live-sync collaborative code edit panels, and edge-accelerated downloads.
                      </p>
                      <div className="bento-badge-container" style={{ justifyContent: 'flex-start' }}>
                        <span className="badge">Edge Delivery</span>
                        <span className="badge">Room Keys</span>
                        <span className="badge">WebSockets Code</span>
                        <span className="badge">Auto Purge</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bento Card 2: Converter & PDF */}
                <div className="bento-panel">
                  <div className="bento-panel-grid" />
                  <div className="bento-panel-content" style={{ alignItems: 'stretch' }}>
                    <div style={{ textAlign: 'left', width: '100%' }}>
                      <h3 className="bento-panel-title">Lossless Conversion & PDF Suite</h3>
                      <p className="bento-panel-desc" style={{ marginHorizontal: 0, maxWidth: '100%' }}>
                        Transform documents, images, audio, and video formats instantly with server-side converters.
                        Merge, split, watermark, or compress PDFs with localized, lightning-fast scripts.
                      </p>
                      <div className="bento-badge-container" style={{ justifyContent: 'flex-start' }}>
                        <span className="badge" style={{ background: 'rgba(0, 206, 201, 0.15)', color: 'var(--accent-secondary)' }}>50+ Exts</span>
                        <span className="badge">PDF Splitter</span>
                        <span className="badge">Stamp Watermark</span>
                        <span className="badge">Isolated Workers</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ====================== TESTIMONIALS ====================== */}
            <section className="landing-section">
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <span className="about-pill pill-green">✦ Endorsements</span>
                <h2 className="about-heading-lg" style={{ marginTop: '16px' }}>
                  Validated by <span className="gradient-text">Innovators</span>
                </h2>
              </div>
              <div className="landing-testimonials">
                {TESTIMONIALS.map((t, i) => (
                  <div key={i} className="landing-testimonial-card">
                    <div className="landing-testimonial-stars">★★★★★</div>
                    <p className="landing-testimonial-text">"{t.text}"</p>
                    <div className="landing-testimonial-author">
                      <div className="landing-testimonial-avatar" style={{
                        background: i === 0 ? 'linear-gradient(135deg, #6c5ce7, #00cec9)' : i === 1 ? 'linear-gradient(135deg, #ff7675, #6c5ce7)' : 'linear-gradient(135deg, #fdcb6e, #e84393)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontWeight: '700',
                        fontSize: '0.9rem',
                        borderRadius: '50%',
                      }}>
                        {t.name[0]}
                      </div>
                      <div>
                        <div className="landing-testimonial-name">{t.name}</div>
                        <div className="landing-testimonial-role">{t.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ====================== FAQ (Two Column Redesign) ====================== */}
            <section className="landing-section">
              <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                <span className="about-pill pill-orange">✦ Knowledge Base</span>
                <h2 className="about-heading-lg" style={{ marginTop: '16px' }}>
                  Frequently Asked <span className="gradient-text">Questions</span>
                </h2>
              </div>

              <div className="faq-grid-wrapper">
                {/* Left Side: 3D visual panel */}
                <div className="faq-info-card" style={{ position: 'relative', overflow: 'hidden' }}>
                  <h3 className="faq-info-title">Have more questions?</h3>
                  <p className="faq-info-desc">
                    Our technical support and customer success teams are here to help resolve any questions.
                  </p>
                  <a href="mailto:support@codedrop.io" className="btn-primary" style={{ padding: '10px 24px', fontSize: '0.85rem' }}>
                    Contact Support
                  </a>
                </div>

                {/* Right Side: Accordion list */}
                <div className="landing-faq-list" style={{ margin: 0, width: '100%' }}>
                  {FAQS.map((faq, i) => (
                    <div
                      key={i}
                      className={`landing-faq-item ${openFaq === i ? 'open' : ''}`}
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    >
                      <div className="landing-faq-question">
                        <span>{faq.q}</span>
                        <span className="landing-faq-toggle">{openFaq === i ? '−' : '+'}</span>
                      </div>
                      {openFaq === i && (
                        <div className="landing-faq-answer">{faq.a}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ====================== FINAL CTA ====================== */}
            <section className="landing-cta" style={{ background: 'none', padding: 0 }}>
              <div className="cta-premium-wrapper" style={{ display: 'block', textAlign: 'left', padding: '48px 40px' }}>
                <div style={{ maxWidth: '640px' }}>
                  <h2 className="about-heading-xl" style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', textAlign: 'left', marginBottom: '16px' }}>
                    Upgrade Your File Sharing <span className="gradient-text">Workflow Today.</span>
                  </h2>
                  <p className="about-desc" style={{ margin: '0 0 32px 0', maxWidth: '560px', textAlign: 'left' }}>
                    Join thousands of developers, designers, and teams who choose CodeDrop to securely transfer, convert, and manage high-volume assets.
                  </p>
                  <div style={{ display: 'flex', gap: '16px', justifyContent: 'flex-start' }}>
                    <Link to="/register" className="btn-primary" style={{ padding: '16px 36px', fontSize: '1rem', textDecoration: 'none' }}>
                      Get Started Free →
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* Footer */}
            <div style={{ textAlign: 'center', padding: '40px 0 24px', borderTop: '1px solid var(--border-color)', marginTop: '36px' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.05em' }}>
                © 2026 CodeDrop. Built for developers, by developers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

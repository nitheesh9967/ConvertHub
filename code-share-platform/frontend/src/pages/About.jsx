import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const About = () => {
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

          {/* ============================
              HERO SECTION - Split Layout
              ============================ */}
          <section className="about-section about-hero animate-slideUp">
            <div className="about-split">
              <div className="about-split-text">
                <span className="about-pill">✦ About CodeDrop</span>
                <h1 className="about-heading-xl">
                  Moving Files Should Be <span className="gradient-text">Effortless.</span>
                </h1>
                <p className="about-desc">
                  In a world where speed matters, sharing files shouldn't involve 
                  complicated setups, endless email attachments, or worrying about 
                  file limits. Our platform was built with one simple goal: make file 
                  transfer fast, secure, and beautifully simple.
                </p>
              </div>

            </div>
          </section>

          {/* ============================
              WHAT WE DO - Split Layout
              ============================ */}
          <section className="about-section about-features animate-slideUp-delay-1">
            <div className="about-split about-split-reverse">
              <div className="about-split-text">
                <span className="about-pill pill-cyan">● Collections</span>
                <h2 className="about-heading-lg">
                  What We <span className="gradient-text">Do</span>
                </h2>
                <p className="about-desc">
                  We enable users to upload, generate secure shareable links, and 
                  transfer files instantly across devices and platforms. No unnecessary 
                  steps. No confusing interfaces. Just upload, share, and you're done.
                </p>
                <ul className="about-checklist">
                  <li><span className="check-icon">✓</span> Lightning-fast file uploads and downloads</li>
                  <li><span className="check-icon">✓</span> Instant shareable links with one-click copy</li>
                  <li><span className="check-icon">✓</span> End-to-end security and encrypted transfers</li>
                  <li><span className="check-icon">✓</span> Works across desktop, tablet, and mobile</li>
                </ul>
              </div>

            </div>
          </section>

          {/* ============================
              KEY FEATURES GRID
              ============================ */}
          <section className="about-section animate-slideUp-delay-2">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <span className="about-pill">✦ Features</span>
              <h2 className="about-heading-lg" style={{ marginTop: '16px' }}>
                Everything You <span className="gradient-text">Need</span>
              </h2>
            </div>
            <div className="about-features-grid">
              {[
                { icon: '⚡', title: 'Lightning Fast', desc: 'Upload and download at blazing speed with our optimized infrastructure.' },
                { icon: '🔗', title: 'Instant Links', desc: 'Generate shareable links in one click. No sign-up required.' },
                { icon: '🔒', title: 'Secure Transfers', desc: 'End-to-end encryption keeps your files safe in transit.' },
                { icon: '📱', title: 'Cross Platform', desc: 'Works seamlessly on desktop, tablet, and mobile devices.' },
                { icon: '☁️', title: 'Cloud Powered', desc: 'Reliable cloud infrastructure ensures 99.9% uptime.' },
                { icon: '📂', title: 'All File Types', desc: 'Documents, images, videos, archives — we support them all.' },
                { icon: '📋', title: 'Copy & Share', desc: 'One-click copy functionality for instant sharing.' },
                { icon: '⏳', title: 'Auto Expiry', desc: 'Set custom expiration for files. Full control over sharing.' },
                { icon: '🌍', title: 'Global Access', desc: 'Access your files from anywhere in the world.' },
              ].map((feature, i) => (
                <div key={i} className="about-feature-card">
                  <div className="about-feature-icon">{feature.icon}</div>
                  <h3 className="about-feature-title">{feature.title}</h3>
                  <p className="about-feature-desc">{feature.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ============================
              MISSION + WHY US - Split
              ============================ */}
          <section className="about-section about-mission animate-slideUp-delay-3">
            <div className="about-split">
              <div className="about-split-text">
                <span className="about-pill pill-green">● Mission</span>
                <h2 className="about-heading-lg">
                  Our <span className="gradient-text">Mission</span>
                </h2>
                <p className="about-desc">
                  We believe technology should simplify everyday tasks. Our mission is 
                  to create a file-sharing experience that combines <strong>speed, trust, 
                  and elegance</strong>, allowing people to focus on their work instead of 
                  the tools they use.
                </p>
              </div>
              <div className="about-split-text">
                <span className="about-pill pill-orange">● Why Us</span>
                <h2 className="about-heading-lg">
                  Why Choose <span className="gradient-text">Us?</span>
                </h2>
                <ul className="about-checklist">
                  <li><span className="check-icon">✓</span> Minimal and distraction-free design</li>
                  <li><span className="check-icon">✓</span> Secure infrastructure</li>
                  <li><span className="check-icon">✓</span> High-performance architecture</li>
                  <li><span className="check-icon">✓</span> User-first experience</li>
                  <li><span className="check-icon">✓</span> Reliable sharing that just works</li>
                </ul>
              </div>
            </div>
          </section>

          {/* ============================
              BUILT FOR EVERYONE
              ============================ */}
          <section className="about-section animate-slideUp-delay-3">
            <div className="about-banner" style={{ position: 'relative', overflow: 'hidden', padding: '48px 32px' }}>
              {/* Glowing gradient background */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'radial-gradient(circle at center, rgba(108, 92, 231, 0.08) 0%, transparent 70%)',
                  zIndex: 1,
                  pointerEvents: 'none',
                }}
              />
              
              <h2 className="about-heading-lg" style={{ marginTop: '32px', position: 'relative', zIndex: 3 }}>Built for Everyone</h2>
              <p className="about-desc" style={{ maxWidth: '600px', margin: '16px auto 0', position: 'relative', zIndex: 3 }}>
                From freelancers and students to growing businesses and enterprise teams, 
                our platform adapts to your workflow and scales with your needs.
              </p>
            </div>
          </section>

          {/* ============================
              CTA FOOTER
              ============================ */}
          <section className="about-section animate-slideUp-delay-3" style={{ textAlign: 'center', paddingBottom: '80px' }}>
            <h2 className="about-heading-xl" style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
              Share Faster. Share Smarter. <span className="gradient-text">Share Securely.</span>
            </h2>
            <p className="about-desc" style={{ margin: '16px auto 32px', maxWidth: '500px' }}>
              Thank you for trusting us to move what matters most.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/" className="btn-primary" style={{ textDecoration: 'none', padding: '14px 32px', fontSize: '0.95rem' }}>
                🚀 Start Sharing
              </Link>
              <Link to="/files" className="btn-secondary" style={{ textDecoration: 'none', padding: '14px 32px', fontSize: '0.95rem' }}>
                📁 Upload Files
              </Link>
            </div>
          </section>

        </div>
      </div>
    </>
  );
};

export default About;

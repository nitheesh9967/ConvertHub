import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { Terminal, Eye, EyeOff } from 'lucide-react';
import Navbar from '../components/Navbar';

// Custom Chrome Icon SVG (lucide-react version 1.18.0 lacks brand icons)
export function Chrome({ size = 18, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
      <line x1="21.17" x2="12" y1="8" y2="8" />
      <line x1="3.95" x2="8.54" y1="6.06" y2="14" />
      <line x1="10.88" x2="15.46" y1="21.94" y2="14" />
    </svg>
  );
}

// Custom Github Icon SVG (lucide-react version 1.18.0 lacks brand icons)
export function Github({ size = 18, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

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
    const count = 40;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.2 + 0.4,
        speed: Math.random() * 0.15 + 0.05,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < count; i++) {
        const p = particles[i];
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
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

// Step Item component
export function StepItem({ number, text, active }) {
  return (
    <div
      style={{
        background: active ? 'rgba(129, 91, 240, 0.08)' : 'rgba(255, 255, 255, 0.02)',
        border: active ? '1px solid rgba(129, 91, 240, 0.3)' : '1px solid rgba(255, 255, 255, 0.05)',
      }}
      className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 w-full"
    >
      <div
        style={{
          background: active ? '#815bf0' : 'rgba(255, 255, 255, 0.05)',
          color: active ? '#ffffff' : 'rgba(255, 255, 255, 0.4)',
        }}
        className="flex items-center justify-center w-8 h-8 rounded-full font-semibold text-sm"
      >
        {number}
      </div>
      <span className={`font-medium text-sm tracking-tight ${active ? 'text-white' : 'text-zinc-400'}`}>
        {text}
      </span>
    </div>
  );
}

// Social Button component
export function SocialButton({ icon, label }) {
  return (
    <button
      type="button"
      style={{
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
      }}
      className="flex items-center justify-center gap-2.5 rounded-xl py-2.5 px-4 text-zinc-300 hover:text-white hover:bg-zinc-800/50 hover:border-zinc-700 transition-all duration-300 font-medium text-sm cursor-pointer w-full"
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

// Input Group component
export function InputGroup({
  label,
  placeholder,
  type,
  helperText,
  value,
  onChange,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="flex flex-col gap-1.5 w-full text-left">
      <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">{label}</label>
      <div className="relative w-full">
        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
          className="w-full rounded-xl h-11 px-4 text-white placeholder:text-zinc-600 focus:border-[#815bf0]/50 focus:ring-2 focus:ring-[#815bf0]/10 outline-none text-sm transition-all"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 cursor-pointer transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {helperText && (
        <span className="text-[11px] text-zinc-500 tracking-normal">
          {helperText}
        </span>
      )}
    </div>
  );
}

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('Password requires at least 8 symbols.');
      return;
    }

    setLoading(true);
    try {
      const fullName = `${firstName} ${lastName}`.trim();
      await register(fullName, email, password);
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.errors?.[0]?.message || 'Registration failed.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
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

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isLargeScreen ? '1.1fr 0.9fr' : '1fr',
              gap: '32px',
              alignItems: 'center',
              marginTop: '20px',
            }}
            className="animate-slideUp"
          >
            {/* Left Column (Cosmic Particles Banner) */}
            <div
              style={{
                display: isLargeScreen ? 'flex' : 'none',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '24px',
                overflow: 'hidden',
                background: 'radial-gradient(circle at center, #0a0a23 0%, #03030b 100%)',
                border: '1px solid rgba(129, 91, 240, 0.1)',
                minHeight: '420px',
                padding: '48px 40px',
                position: 'relative',
                boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.05)',
              }}
            >

              {/* Hero Content Container */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="z-10 w-full max-w-xs flex flex-col gap-6"
                style={{ position: 'relative', zIndex: 3 }}
              >
                {/* Brand/Logo */}
                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-2"
                >
                  <Terminal className="text-[#a78bfa] fill-[#a78bfa]/10" size={24} />
                  <span className="text-xl font-bold tracking-tight text-white">
                    CodeDrop
                  </span>
                </motion.div>

                {/* Heading Block */}
                <motion.div variants={itemVariants} className="flex flex-col gap-2 text-left">
                  <h1 className="text-3xl font-bold tracking-tight text-white">
                    Join CodeDrop
                  </h1>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Set up your developer space for instant code and file sharing.
                  </p>
                </motion.div>

                {/* Steps */}
                <motion.div variants={itemVariants} className="flex flex-col gap-3 w-full">
                  <StepItem number={1} text="Create your free account" active={true} />
                  <StepItem number={2} text="Configure your preferences" />
                  <StepItem number={3} text="Share code & files instantly" />
                </motion.div>
              </motion.div>
            </div>

            {/* Right Column (Form Card) */}
            <div className="glass-card" style={{ padding: '32px', minHeight: '420px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="w-full max-w-md flex flex-col gap-6 mx-auto"
              >
                {/* Header */}
                <div className="flex flex-col gap-2 text-left w-full">
                  <h2 className="text-3xl font-semibold tracking-tight text-white">
                    Create New Profile
                  </h2>
                  <p className="text-zinc-400 text-sm">
                    Input your details to join the CodeDrop community.
                  </p>
                </div>

                {/* Social Buttons */}
                <div className="grid grid-cols-2 gap-4 w-full">
                  <SocialButton
                    icon={<Chrome size={18} className="text-white" />}
                    label="Google"
                  />
                  <SocialButton
                    icon={<Github size={18} className="text-white" />}
                    label="Github"
                  />
                </div>

                {/* Divider */}
                <div className="relative flex items-center justify-center py-2 w-full">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-zinc-800"></div>
                  </div>
                  <span className="relative z-10 bg-black px-4 text-xs font-semibold text-zinc-500 uppercase tracking-widest">
                    Or
                  </span>
                </div>

                {/* Error Message */}
                {error && (
                  <div style={{
                    padding: '12px 16px',
                    background: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--error)',
                    fontSize: '0.88rem',
                    width: '100%',
                    textAlign: 'left',
                    animation: 'slideUp 0.3s ease',
                  }}>
                    {error}
                  </div>
                )}

                {/* Form Layout */}
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4 w-full"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <InputGroup
                      label="First Name"
                      placeholder="e.g. Jean"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                    <InputGroup
                      label="Last Name"
                      placeholder="e.g. Dupont"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>

                  <InputGroup
                    label="Email"
                    placeholder="you@example.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <InputGroup
                    label="Password"
                    placeholder="••••••••"
                    type="password"
                    helperText="Requires at least 8 symbols."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-12 bg-gradient-to-r from-[#815bf0] to-[#a78bfa] hover:from-[#906ffa] hover:to-[#b59ffa] text-white font-semibold rounded-xl active:scale-[0.98] mt-4 transition-all duration-200 cursor-pointer flex items-center justify-center shadow-lg shadow-purple-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <span className="spinner spinner-sm mr-2" style={{ borderTopColor: '#fff', borderColor: 'rgba(255,255,255,0.3)' }} />
                        Creating Account...
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </button>
                </form>

                {/* Footer Link */}
                <p className="text-center text-sm text-zinc-500 mt-2">
                  Member of the team?{' '}
                  <Link to="/login" className="text-white hover:underline transition-colors font-medium">
                    Log in
                  </Link>
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;

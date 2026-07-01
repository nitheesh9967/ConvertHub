'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Circle, Eye, EyeOff } from 'lucide-react';

// Custom Chrome Icon SVG (lucide-react version 1.18.0 lacks brand icons)
export function Chrome({ size = 18, className = "" }: { size?: number; className?: string }) {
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
export function Github({ size = 18, className = "" }: { size?: number; className?: string }) {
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

// Step Item component
interface StepItemProps {
  number: number;
  text: string;
  active?: boolean;
}

export function StepItem({ number, text, active }: StepItemProps) {
  return (
    <div
      className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 w-full ${
        active
          ? 'bg-white text-black border border-white'
          : 'bg-brand-gray text-white border-none'
      }`}
    >
      <div
        className={`flex items-center justify-center w-8 h-8 rounded-full font-semibold text-sm ${
          active ? 'bg-black text-white' : 'bg-white/10 text-white/40'
        }`}
      >
        {number}
      </div>
      <span className="font-medium text-sm tracking-tight">{text}</span>
    </div>
  );
}

// Social Button component
interface SocialButtonProps {
  icon: React.ReactNode;
  label: string;
}

export function SocialButton({ icon, label }: SocialButtonProps) {
  return (
    <button className="flex items-center justify-center gap-3 bg-black border border-white/10 rounded-xl py-3 px-4 text-white/80 hover:text-white hover:bg-white/5 transition-all duration-300 font-medium text-sm cursor-pointer w-full">
      {icon}
      <span>{label}</span>
    </button>
  );
}

// Input Group component
interface InputGroupProps {
  label: string;
  placeholder: string;
  type: string;
  helperText?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function InputGroup({
  label,
  placeholder,
  type,
  helperText,
  value,
  onChange,
}: InputGroupProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="flex flex-col gap-2 w-full text-left">
      <label className="text-sm font-medium text-white">{label}</label>
      <div className="relative w-full">
        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full bg-brand-gray border-none rounded-xl h-11 px-4 text-white placeholder:text-white/20 focus:ring-2 focus:ring-white/20 outline-none text-sm transition-all"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white cursor-pointer transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {helperText && (
        <span className="text-[11px] text-white/40 tracking-normal">
          {helperText}
        </span>
      )}
    </div>
  );
}

export default function App() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
    <main className="flex min-h-screen w-full bg-black selection:bg-white/30 p-2 transition-all duration-500 lg:h-screen lg:overflow-hidden lg:p-4">
      {/* Left Column (Hero) */}
      <div className="hidden lg:flex w-[52%] relative flex-col items-center justify-end pb-32 px-12 rounded-3xl overflow-hidden shadow-2xl h-full">
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_081238_406ed0e3-5d83-436e-a512-0bbff7ec5b95.mp4"
            type="video/mp4"
          />
        </video>

        {/* Hero Content Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="z-10 w-full max-w-xs space-y-8"
        >
          {/* Brand/Logo */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2"
          >
            <Circle className="fill-white text-white" size={20} />
            <span className="text-xl font-semibold tracking-tight text-white">
              Aurora
            </span>
          </motion.div>

          {/* Heading Block */}
          <motion.div variants={itemVariants} className="space-y-2">
            <h1 className="text-4xl font-medium tracking-tight whitespace-nowrap text-white">
              Join Aurora
            </h1>
            <p className="text-white/60 text-sm leading-relaxed">
              Follow these 3 quick phases to activate your space.
            </p>
          </motion.div>

          {/* Steps */}
          <motion.div variants={itemVariants} className="space-y-3 w-full">
            <StepItem number={1} text="Register your identity" active={true} />
            <StepItem number={2} text="Configure your studio" />
            <StepItem number={3} text="Finalize your profile" />
          </motion.div>
        </motion.div>
      </div>

      {/* Right Column (Form) */}
      <div className="flex-1 flex flex-col items-center justify-center py-12 lg:py-6 px-4 sm:px-12 lg:px-16 xl:px-24 overflow-y-auto lg:overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="w-full max-w-xl space-y-8 lg:space-y-6 sm:space-y-10"
        >
          {/* Header */}
          <div className="space-y-2 text-left w-full">
            <h2 className="text-3xl font-medium tracking-tight text-white">
              Create New Profile
            </h2>
            <p className="text-white/40 text-sm">
              Input your basic details to begin the journey.
            </p>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-4">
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
          <div className="relative flex items-center justify-center py-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <span className="relative z-10 bg-black px-4 text-xs font-medium text-white/40 uppercase tracking-widest">
              Or
            </span>
          </div>

          {/* Form Layout */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="space-y-4 w-full"
          >
            <div className="grid grid-cols-2 gap-4">
              <InputGroup
                label="First Name"
                placeholder="e.g. Jean"
                type="text"
                value={formData.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
              />
              <InputGroup
                label="Last Name"
                placeholder="e.g. Dupont"
                type="text"
                value={formData.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
              />
            </div>

            <InputGroup
              label="Email"
              placeholder="you@example.com"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
            />

            <InputGroup
              label="Password"
              placeholder="••••••••"
              type="password"
              helperText="Requires at least 8 symbols."
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
            />

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full h-14 bg-white text-black font-semibold rounded-xl hover:bg-white/90 active:scale-[0.98] mt-4 transition-all duration-200 cursor-pointer flex items-center justify-center"
            >
              Create Account
            </button>
          </form>

          {/* Footer Link */}
          <p className="text-center text-sm text-white/40">
            Member of the team?{' '}
            <a href="#login" className="text-white hover:underline transition-colors">
              Log in
            </a>
          </p>
        </motion.div>
      </div>
    </main>
  );
}

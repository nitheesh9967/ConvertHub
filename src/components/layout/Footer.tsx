'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const companyLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Team', href: '/team' },
  { label: 'Careers', href: '/careers' },
  { label: 'Media', href: '/media' },
];

const zoneLinks = [
  { label: 'Kokapet', href: '/properties?zone=kokapet' },
  { label: 'Financial District', href: '/properties?zone=financial-district' },
  { label: 'Gachibowli', href: '/properties?zone=gachibowli' },
  { label: 'Shamshabad', href: '/properties?zone=shamshabad' },
  { label: 'Adibatla', href: '/properties?zone=adibatla' },
  { label: 'Tellapur', href: '/properties?zone=tellapur' },
];

const legalLinks = [
  { label: 'RERA Information', href: '/rera' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Refund Policy', href: '/refund' },
];

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75,15.02 15.5,12 9.75,8.98" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4l11.733 16h4.267l-11.733-16zM4 20l6.768-8M20 4l-6.768 8" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <footer className="relative border-t border-[rgba(255,255,255,0.05)] bg-[#0B0B0B]">
      {/* ─── Top Headline ─── */}
      <div className="mx-auto max-w-7xl px-6 pt-24 lg:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-4 font-[family-name:var(--font-playfair)] text-3xl font-normal text-[#C8A96B] sm:text-4xl lg:text-5xl"
        >
          Invest in Hyderabad&apos;s Future
        </motion.h2>
        <p className="mb-16 max-w-lg text-[14px] font-light text-[#8A8580]">
          Premium land investments in India&apos;s fastest growing metro.
          HMDA & RERA approved developments.
        </p>
      </div>

      {/* ─── Columns ─── */}
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 pb-16 sm:grid-cols-4 lg:px-10">
        {/* Company */}
        <div>
          <h3 className="mb-5 font-[family-name:var(--font-space)] text-[11px] uppercase tracking-[0.2em] text-[#D8D2C8]">
            Company
          </h3>
          <ul className="flex flex-col gap-3">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[13px] text-[#8A8580] transition-colors duration-300 hover:text-[#F6F2EB]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Investment Zones */}
        <div>
          <h3 className="mb-5 font-[family-name:var(--font-space)] text-[11px] uppercase tracking-[0.2em] text-[#D8D2C8]">
            Investment Zones
          </h3>
          <ul className="flex flex-col gap-3">
            {zoneLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[13px] text-[#8A8580] transition-colors duration-300 hover:text-[#F6F2EB]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="mb-5 font-[family-name:var(--font-space)] text-[11px] uppercase tracking-[0.2em] text-[#D8D2C8]">
            Legal
          </h3>
          <ul className="flex flex-col gap-3">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[13px] text-[#8A8580] transition-colors duration-300 hover:text-[#F6F2EB]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 font-[family-name:var(--font-space)] text-[11px] uppercase tracking-[0.2em] text-[#D8D2C8]">
            Contact
          </h3>
          <ul className="flex flex-col gap-3 text-[13px] text-[#8A8580]">
            <li>
              Tower 1, Financial District,
              <br />
              Nanakramguda, Hyderabad 500032
            </li>
            <li>
              <a href="tel:+919666600000" className="transition-colors hover:text-[#F6F2EB]">
                +91 96666 00000
              </a>
            </li>
            <li>
              <a href="mailto:invest@terravista.in" className="transition-colors hover:text-[#F6F2EB]">
                invest@terravista.in
              </a>
            </li>
          </ul>

          {/* Newsletter */}
          <form onSubmit={handleNewsletter} className="mt-6">
            <div className="flex items-center gap-0 overflow-hidden rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)]">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                required
                className="flex-1 bg-transparent px-3 py-2.5 text-[12px] text-[#F6F2EB] outline-none placeholder:text-[#8A8580]/60"
              />
              <button
                type="submit"
                className="bg-[#C8A96B] px-4 py-2.5 text-[11px] font-medium uppercase tracking-wider text-[#0B0B0B] transition-colors hover:bg-[#DFC899]"
              >
                {submitted ? '✓' : '→'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* ─── Bottom Bar ─── */}
      <div className="border-t border-[rgba(255,255,255,0.05)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 sm:flex-row lg:px-10">
          {/* Social Icons */}
          <div className="flex items-center gap-5">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-[#8A8580] transition-colors duration-300 hover:text-[#F6F2EB]"
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* RERA Disclaimer */}
          <p className="max-w-md text-center text-[10px] leading-relaxed text-[#8A8580]/60 sm:text-right">
            RERA Reg. No: P02400005432. All properties are HMDA/DTCP approved.
            Prices are subject to change without notice. This is not an offer document.
          </p>

          {/* Copyright */}
          <p className="text-[11px] text-[#8A8580]/50">
            © {new Date().getFullYear()} TerraVista
          </p>
        </div>
      </div>
    </footer>
  );
}

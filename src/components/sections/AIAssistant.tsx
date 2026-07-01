'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassPanel from '@/components/ui/GlassPanel';
import MagneticButton from '@/components/ui/MagneticButton';

const messages = [
  { role: 'user', content: 'Show plots near Financial District under ₹2 Cr' },
  { role: 'ai', content: 'I found 3 premium plots in the Financial District under ₹2 Cr. The best option is a 300 sq yd plot near the Wipro campus for ₹1.8 Cr. Would you like to see the details?' },
  { role: 'user', content: 'Compare Kokapet vs Tellapur' },
  { role: 'ai', content: 'Kokapet has historically seen 22% higher annual appreciation and is closer to the ORR and Neopolis CBD. Tellapur offers larger plot sizes for the same budget with excellent upcoming metro connectivity. Both are prime investment zones.' },
];

export default function AIAssistant() {
  const { ref, isInView } = useScrollAnimation();
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step > messages.length) {
        clearInterval(interval);
      } else {
        setCurrentStep(step);
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 h-[800px] w-[800px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(31,77,61,0.15)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          
          {/* Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionHeading
              label="AI-POWERED"
              title="Your Intelligent Investment Advisor"
              subtitle="Navigate Hyderabad's complex real estate market with our advanced AI. Get instant, data-backed answers to your investment queries."
              alignment="left"
            />

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-2 w-2 rounded-full bg-[var(--gold)]" />
                <p className="text-[15px] font-light text-[var(--ivory)]">Analyze appreciation trends across 11 major growth corridors.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-2 w-2 rounded-full bg-[var(--gold)]" />
                <p className="text-[15px] font-light text-[var(--ivory)]">Compare specific zones based on infrastructure and connectivity.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-2 w-2 rounded-full bg-[var(--gold)]" />
                <p className="text-[15px] font-light text-[var(--ivory)]">Find plots matching exact requirements instantly.</p>
              </div>
            </div>

            <div className="mt-12">
              <MagneticButton variant="primary" size="md" href="/properties">
                Try AI Assistant →
              </MagneticButton>
            </div>
          </motion.div>

          {/* Chat Interface Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <GlassPanel intensity="heavy" className="relative h-[500px] overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(20,20,20,0.6)] flex flex-col">
              
              {/* Header */}
              <div className="flex items-center gap-4 border-b border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)] px-6 py-4">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[var(--emerald)] text-[var(--ivory)] shadow-[0_0_15px_rgba(31,77,61,0.5)]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a2 2 0 0 1 2 2v2.1a8 8 0 0 1 5.3 5.4l.2.6a2 2 0 0 0 1.9 1.4h.6a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-1a2 2 0 0 0-1.8 1.1l-.3.7a8 8 0 0 1-5.1 5.3V20a2 2 0 0 1-4 0v-2.2a8 8 0 0 1-5.1-5.3l-.3-.7a2 2 0 0 0-1.8-1.1h-1a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h.6a2 2 0 0 0 1.9-1.4l.2-.6A8 8 0 0 1 10 4.1V4a2 2 0 0 1 2-2z" />
                    <circle cx="12" cy="12" r="2" />
                  </svg>
                  <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#151515] bg-green-500" />
                </div>
                <div>
                  <h4 className="font-[family-name:var(--font-playfair)] text-sm tracking-wide text-[var(--ivory)]">TerraVista AI</h4>
                  <p className="text-[11px] font-light text-[var(--warm-gray)]">Online • Responds instantly</p>
                </div>
              </div>

              {/* Chat Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col justify-end">
                <AnimatePresence>
                  {messages.slice(0, currentStep).map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-[13px] font-light leading-relaxed ${
                        msg.role === 'user' 
                          ? 'bg-[var(--gold)] text-[var(--obsidian)] rounded-br-sm' 
                          : 'bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.05)] text-[var(--ivory)] rounded-bl-sm'
                      }`}>
                        {msg.content}
                      </div>
                    </motion.div>
                  ))}
                  
                  {/* Typing indicator */}
                  {currentStep < messages.length && currentStep % 2 !== 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex justify-start"
                    >
                      <div className="flex gap-1.5 rounded-2xl rounded-bl-sm border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.03)] px-5 py-4">
                        <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }} className="h-1.5 w-1.5 rounded-full bg-[var(--warm-gray)]/50" />
                        <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="h-1.5 w-1.5 rounded-full bg-[var(--warm-gray)]/50" />
                        <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="h-1.5 w-1.5 rounded-full bg-[var(--warm-gray)]/50" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Input Area */}
              <div className="border-t border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)] p-4">
                <div className="flex items-center gap-3 rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] px-4 py-2.5">
                  <input 
                    type="text" 
                    placeholder="Ask about Hyderabad real estate..." 
                    disabled
                    className="flex-1 bg-transparent text-[13px] font-light text-[var(--ivory)] placeholder:text-[var(--warm-gray)]/50 outline-none" 
                  />
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--gold)] text-[var(--obsidian)] opacity-50">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </div>
                </div>
              </div>
            </GlassPanel>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

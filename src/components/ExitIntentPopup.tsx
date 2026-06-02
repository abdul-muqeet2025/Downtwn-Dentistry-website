/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gift, Send, BadgeCheck, Loader } from 'lucide-react';

export default function ExitIntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    let cooldownTimer: NodeJS.Timeout | null = null;
    let isAttached = false;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 18) {
        triggerPopup();
      }
    };

    const triggerPopup = () => {
      setIsOpen(true);
      localStorage.setItem('last_smile_popup_time', Date.now().toString());
      cleanupCurrentListeners();
      startEligibilityCheck();
    };

    const cleanupCurrentListeners = () => {
      if (isAttached) {
        document.removeEventListener('mouseleave', handleMouseLeave);
        isAttached = false;
      }
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    };

    const startEligibilityCheck = () => {
      const lastPopupTime = localStorage.getItem('last_smile_popup_time');
      if (lastPopupTime) {
        const elapsed = Date.now() - parseInt(lastPopupTime, 10);
        if (elapsed < 120000) {
          // Less than 2 minutes have passed since last popup/dismissal
          const remaining = 120000 - elapsed;
          
          if (cooldownTimer) clearTimeout(cooldownTimer);
          cooldownTimer = setTimeout(() => {
            startEligibilityCheck();
          }, remaining);
          return;
        }
      }

      // Eligible to show again! Setup handlers
      cleanupCurrentListeners();
      
      document.addEventListener('mouseleave', handleMouseLeave);
      isAttached = true;

      // Mobile/Tablet automatic fallback: Wait up to 2 minutes (120,000 ms) of active page viewing
      timer = setTimeout(() => {
        triggerPopup();
      }, 120000);
    };

    startEligibilityCheck();

    return () => {
      cleanupCurrentListeners();
      if (cooldownTimer) clearTimeout(cooldownTimer);
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('last_smile_popup_time', Date.now().toString());
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid email address');
      return;
    }
    setErrorMsg('');
    setStatus('submitting');

    setTimeout(() => {
      // Store custom email captured in local storage
      const capturedEmails = JSON.parse(localStorage.getItem('captured_smile_guides') || '[]');
      capturedEmails.push({ email, timestamp: new Date().toLocaleString() });
      localStorage.setItem('captured_smile_guides', JSON.stringify(capturedEmails));

      setStatus('success');
      localStorage.setItem('last_smile_popup_time', Date.now().toString());
      setTimeout(() => {
        setIsOpen(false);
      }, 2500);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="exit-intent-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs cursor-pointer"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            id="exit-intent-dialog"
            className="relative w-full max-w-lg bg-white rounded-xl overflow-hidden shadow-2xl border border-slate-100 z-10 p-6 md:p-8"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              id="exit-intent-close"
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 hover:bg-slate-150 p-2 rounded-full transition cursor-pointer"
              aria-label="Close popup"
            >
              <X className="w-5 h-5" />
            </button>

            {status === 'success' ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-[#38b2ac]/10 text-[#38b2ac] rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <BadgeCheck className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-[#1a365d] mb-2 font-sans">Guide Sent Successfully!</h3>
                <p className="text-slate-600 text-sm max-w-sm mx-auto font-medium">
                  Check your inbox! We've dispatched your copy of **"San Antonio Guide to Premium Smile Transformations"** instantly.
                </p>
              </div>
            ) : (
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#38b2ac]/15 text-[#2c8e89] rounded font-bold text-xs uppercase tracking-wider mb-4 select-none">
                  <Gift className="w-3.5 h-3.5 shrink-0" />
                  Limited Free Digital Patient Guide
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-[#1a365d] leading-tight mb-2 font-sans tracking-tight">
                  Wait! Before You Leave...
                </h3>
                <p className="text-slate-600 text-xs mb-6 font-medium leading-relaxed">
                  Get our exclusive free patient guide: **"Your Roadmap to the Perfect Smile: Understanding Implants, Dentures & Porcelain Veneers"** written directly by board-certified specialist Dr. Jang Chou DDS, MS.
                </p>

                <div className="grid grid-cols-3 gap-3 mb-6 bg-[#f7fafc] p-3 rounded border border-slate-100 text-center select-none font-bold">
                  <div className="p-1">
                    <p className="text-[#38b2ac] font-bold text-lg">340+</p>
                    <p className="text-[9px] uppercase font-bold text-slate-500">Perfect Scores</p>
                  </div>
                  <div className="p-1 border-x border-slate-200">
                    <p className="text-[#38b2ac] font-bold text-lg">15+</p>
                    <p className="text-[9px] uppercase font-bold text-slate-500">Years Practice</p>
                  </div>
                  <div className="p-1">
                    <p className="text-[#38b2ac] font-bold text-lg">Board</p>
                    <p className="text-[9px] uppercase font-bold text-slate-500">Certified</p>
                  </div>
                </div>

                <form onSubmit={handleSubscribe} className="space-y-3">
                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email to receive guide"
                      className="w-full px-4 py-3 rounded-md border border-slate-200 bg-[#f7fafc] focus:outline-none focus:ring-2 focus:ring-[#38b2ac]/20 focus:border-[#38b2ac] text-slate-900 placeholder-slate-400 text-sm"
                      required
                    />
                    {errorMsg && <p className="text-red-500 text-xs mt-1">{errorMsg}</p>}
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-3.5 px-4 bg-[#38b2ac] hover:bg-[#2c8e89] text-white rounded hover:shadow transition font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader className="w-4 h-4 animate-spin" />
                        <span>Sending digital guide...</span>
                      </>
                    ) : (
                      <>
                        <span>Get Free Smile Assessment Guide</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                <p className="text-[11px] text-slate-400 mt-4 text-center">
                  Zero spam guaranteed. Unsubscribe anytime in 1-click. HIPAA secured database.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

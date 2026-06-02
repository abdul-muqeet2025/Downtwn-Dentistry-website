/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, Calendar, MessageSquareShare } from 'lucide-react';
import { ClinicConfig } from '../types';

interface MobileBookingBarProps {
  clinic: ClinicConfig;
  onBookClick: () => void;
}

export default function MobileBookingBar({ clinic, onBookClick }: MobileBookingBarProps) {
  const phoneClean = clinic.phone.replace(/[^0-9+]/g, '');

  return (
    <>
      {/* Floating Call Button bottom-right for extremely instant access on mobile viewport */}
      <div className="md:hidden fixed bottom-24 right-5 z-40 select-none">
        <a
          href={`tel:${phoneClean}`}
          id="floating-call-now-mobile"
          className="w-14 h-14 bg-[#38b2ac] hover:bg-[#2c8e89] text-white rounded-full flex items-center justify-center shadow-xl animate-bounce border-2 border-white focus:outline-none transition-transform active:scale-95"
          style={{ animationDuration: '3s' }}
          aria-label="Call clinic instantly"
        >
          <Phone className="w-6 h-6 fill-white" />
        </a>
      </div>

      {/* Sticky Bottom Action bar for quick booking trigger in mobile */}
      <div 
        id="sticky-mobile-booking-bar"
        className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-100 z-40 px-4 py-2 flex gap-3 shadow-2xl items-center"
      >
        <a
          href={`tel:${phoneClean}`}
          className="flex-1 h-12 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider transition duration-150"
        >
          <Phone className="w-4 h-4 text-[#38b2ac] shrink-0" />
          <span>Call Now</span>
        </a>

        <button
          onClick={onBookClick}
          className="flex-1 h-12 bg-[#38b2ac] hover:bg-[#2c8e89] text-white rounded flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider shadow cursor-pointer active:scale-98 transition"
        >
          <Calendar className="w-4 h-4 shrink-0" />
          <span>Book Now</span>
        </button>
      </div>
    </>
  );
}

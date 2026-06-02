/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, MapPin, Phone, Clock, ShieldCheck, HeartPulse, Sparkles, BookOpen } from 'lucide-react';
import { ClinicConfig } from '../types';

interface FooterProps {
  clinic: ClinicConfig;
  setCurrentPage: (page: string) => void;
}

export default function Footer({ clinic, setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNav = (id: string) => {
    setCurrentPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0b1523] text-slate-400 font-sans border-t-4 border-[#38b2ac] pt-16 pb-8" id="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Practice Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNav('home')}>
              <div className="w-9 h-9 bg-[#38b2ac]/10 rounded flex items-center justify-center text-[#38b2ac] rounded-lg">
                <HeartPulse className="w-5 h-5 animate-pulse" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">{clinic.name}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dr. Jang Chou DDS, MS leads a specialty prosthodontic studio focusing on ultra-premium dental implants, beautiful veneers, dentures, and aesthetic full-mouth dental rehabilitations in San Antonio.
            </p>
            <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#38b2ac] shrink-0" />
              <div className="text-[10px]">
                <p className="font-bold text-slate-200">Board-Certified Prosthodontist</p>
                <p className="text-slate-400">American Board of Prosthodontics</p>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-bold uppercase tracking-widest border-l-2 border-[#38b2ac] pl-3">
              Explore Practice
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { id: 'home', label: 'Doctor Profile & Home' },
                { id: 'services', label: 'Dental Implant Protocols' },
                { id: 'services', label: 'Porcelain Veneer Studio' },
                { id: 'about', label: 'Meet Dr. Jang Chou' },
                { id: 'gallery', label: 'Case Studies Gallery' },
                { id: 'contact', label: 'Book Consult Online' },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleNav(link.id)}
                    className="hover:text-[#38b2ac] transition cursor-pointer text-left font-semibold"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Business details and office hours */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-bold uppercase tracking-widest border-l-2 border-[#38b2ac] pl-3">
              Clinical Hours
            </h4>
            <ul className="space-y-2 text-xs">
              {Object.entries(clinic.hours).map(([day, hrs]) => (
                <li key={day} className="flex justify-between items-center py-1 border-b border-white/5">
                  <span className="font-semibold text-slate-400">{day}</span>
                  <span className={`font-semibold ${hrs === 'Closed' ? 'text-red-400' : 'text-slate-200'}`}>
                    {hrs}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Urgent / Direct Contact details info */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-bold uppercase tracking-widest border-l-2 border-[#38b2ac] pl-3">
              Immediate Contact
            </h4>
            <div className="space-y-3.5 text-xs">
              <a
                href={`tel:${clinic.phone.replace(/[^0-9+]/g, '')}`}
                className="flex items-start gap-2.5 hover:text-white transition group"
              >
                <Phone className="w-4 h-4 text-[#38b2ac] mt-0.5 shrink-0 group-hover:scale-110 transition" />
                <div>
                  <span className="block font-bold text-slate-200">Phone & SMS Support</span>
                  <span>{clinic.phone}</span>
                </div>
              </a>
              <a
                href={`mailto:${clinic.email}`}
                className="flex items-start gap-2.5 hover:text-white transition group"
              >
                <Mail className="w-4 h-4 text-[#38b2ac] mt-0.5 shrink-0 group-hover:scale-110 transition" />
                <div>
                  <span className="block font-bold text-slate-200">Clinical Inquiries</span>
                  <span>{clinic.email}</span>
                </div>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#38b2ac] mt-0.5 shrink-0" />
                <div>
                  <span className="block font-bold text-slate-200">Downtown San Antonio HQ</span>
                  <span>711 Navarro St #101, San Antonio, TX 78205</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright and disclaimer details */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold">
          <p>© {currentYear} {clinic.name}. All Rights Reserved. Dr. Jang Chou DDS, MS.</p>
          <div className="flex flex-wrap gap-4 text-[11px] text-slate-500">
            <span>HIPAA Protected Privacy Policy</span>
            <span>•</span>
            <span>Accessibility (WCAG 2.1 AA compliant)</span>
            <span>•</span>
            <span>Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

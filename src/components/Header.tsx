/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, Phone, Calendar, HeartPulse, Award, ShieldCheck } from 'lucide-react';
import { ClinicConfig } from '../types';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  clinic: ClinicConfig;
}

export default function Header({ currentPage, setCurrentPage, clinic }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Our Services' },
    { id: 'about', label: 'Meet Dr. Chou' },
    { id: 'gallery', label: 'Transformations' },
    { id: 'contact', label: 'Contact & Booking' }
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full" id="site-header">
      {/* Top Utility Bar matching Design HTML */}
      <div className="bg-[#1a365d] text-white text-[11px] px-4 md:px-8 py-2 flex flex-col sm:flex-row justify-between items-center gap-2" id="top-utility-bar">
        <div className="flex flex-wrap gap-4 md:gap-6 uppercase tracking-widest font-medium justify-center sm:justify-start text-center sm:text-left">
          <span>{clinic.address}</span>
          <span>Mon-Fri 9AM - 6PM</span>
        </div>
        <div className="flex gap-4 font-semibold">
          <span className="text-[#38b2ac]">Emergency?</span>
          <span>{clinic.phone}</span>
        </div>
      </div>

      {/* Informative Alert / Highlight Banner */}
      {clinic.alertBannerText && (
        <div className="bg-[#38b2ac] text-white text-[11px] md:text-xs font-semibold py-2 px-4 text-center select-none" id="alert-banner">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
            <span className="bg-[#1a365d] text-[9px] px-2 py-0.5 rounded font-black uppercase tracking-wider">Note</span>
            <span>{clinic.alertBannerText}</span>
            <button 
              onClick={() => handleNavClick('contact')} 
              className="underline text-teal-100 hover:text-white transition font-bold"
            >
              Book Now
            </button>
          </div>
        </div>
      )}

      {/* Main Navigation Row */}
      <nav className="bg-white border-b border-slate-100 shadow-sm transition-all" id="main-nav-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo matching Design HTML */}
            <div 
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2 cursor-pointer group select-none"
              id="header-logo"
            >
              <div className="w-10 h-10 bg-[#1a365d] rounded flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-xl font-sans">DD</span>
              </div>
              <div>
                <h1 className="text-[#1a365d] font-bold text-lg md:text-xl leading-none uppercase tracking-tight">
                  Downtown Dentistry
                </h1>
                <p className="text-[#38b2ac] text-[10px] uppercase tracking-[0.2em] font-bold mt-1">
                  Dr. Jang Chou DDS, MS
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-6" id="desktop-nav-menu">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`py-2 text-sm font-medium transition duration-150 cursor-pointer ${
                    currentPage === item.id
                      ? 'text-[#1a365d] border-b-2 border-[#38b2ac] font-bold'
                      : 'text-slate-600 hover:text-[#1a365d]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Quick CTAs Widget */}
            <div className="hidden md:flex items-center gap-6" id="header-ctas-panel">
              <a
                href={`tel:${clinic.phone.replace(/[^0-9+]/g, '')}`}
                className="flex items-center gap-3 text-sm font-bold text-[#1a365d] hover:text-[#38b2ac] transition"
              >
                <div className="w-9 h-9 border border-slate-200 rounded-full flex items-center justify-center text-[#38b2ac]">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-[#1a365d] font-bold text-base">{clinic.phone}</span>
              </a>

              <button
                onClick={() => handleNavClick('contact')}
                className="bg-[#38b2ac] hover:bg-[#2c8e89] text-white px-6 py-3 rounded-full text-sm font-bold shadow-md transition-all uppercase tracking-wide cursor-pointer"
              >
                Book Consultation
              </button>

              {/* Admin Portal Gateway */}
              <button
                onClick={() => handleNavClick('admin')}
                className={`px-3 py-1.5 rounded text-slate-400 hover:text-[#1a365d] hover:bg-slate-50 transition cursor-pointer text-xs font-semibold ${
                  currentPage === 'admin' ? 'bg-slate-100 text-[#1a365d] font-bold border border-slate-200' : ''
                }`}
                title="Admin Console"
              >
                Admin
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2" id="mobile-menu-trigger">
              <a
                href={`tel:${clinic.phone.replace(/[^0-9+]/g, '')}`}
                className="p-2.5 bg-slate-50 text-[#38b2ac] rounded-xl hover:bg-slate-100 transition shadow-xs md:hidden"
                aria-label="Call clinic directly"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2.5 text-slate-600 hover:text-[#1a365d] rounded-xl transition cursor-pointer hover:bg-slate-50"
                aria-expanded={isOpen}
                aria-label="Toggle Navigation Menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Dropdown List */}
        {isOpen && (
          <div className="lg:hidden block bg-white border-t border-slate-100" id="mobile-nav-panel">
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-5 py-3 rounded-xl text-base font-bold transition ${
                    currentPage === item.id
                      ? 'bg-slate-100 text-[#1a365d]'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#1a365d]'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                <button
                  onClick={() => handleNavClick('contact')}
                  className="w-full py-3.5 bg-[#38b2ac] text-white rounded-full text-center text-sm font-bold shadow-md hover:bg-[#2c8e89] transition uppercase tracking-wide cursor-pointer"
                >
                  Request Appointment Slot
                </button>
                <button
                  onClick={() => handleNavClick('admin')}
                  className="w-full py-3 border border-slate-200 text-slate-650 rounded-xl text-center text-sm font-bold transition cursor-pointer hover:bg-slate-50"
                >
                  Admin Console
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

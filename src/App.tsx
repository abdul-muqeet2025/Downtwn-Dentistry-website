/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, ShieldCheck, Phone, Calendar, ArrowRight, Trophy, HeartPulse, 
  MapPin, Clock, Mail, ChevronRight, Quote, Smile, ShieldAlert, Sparkles, Check, Info, Award
} from 'lucide-react';

import { DEFAULT_CLINIC_CONFIG, SERVICES_DATA, REVIEWS_DATA, GALLERY_CASES } from './data';
import { ClinicConfig, ContactSubmission, Review, GalleryCase } from './types';

// Importing Custom Components
import Header from './components/Header';
import Footer from './components/Footer';
import LeadForm from './components/LeadForms';
import ExitIntentPopup from './components/ExitIntentPopup';
import MobileBookingBar from './components/MobileBookingBar';
import AdminPanel from './components/AdminPanel';

// Local static images bundled via Vite
import lobbyImage from './assets/images/lobby_16_9_1780388168857.png';
import patientImage from './assets/images/patient_4_3_1780388213825.png';
import drChouImage from './assets/images/dr_chou_1_1_1780388190029.png';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [clinicConfig, setClinicConfig] = useState<ClinicConfig>(DEFAULT_CLINIC_CONFIG);
  const [reviews, setReviews] = useState<Review[]>(REVIEWS_DATA);
  const [selectedService, setSelectedService] = useState<string>('General Consultation');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [activeGalleryFilter, setActiveGalleryFilter] = useState<'all' | 'implant' | 'veneer' | 'denture' | 'cosmetic'>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Load custom values from localStorage
  useEffect(() => {
    // 1. Load active clinic config
    const savedConfig = localStorage.getItem('dental_clinic_config');
    if (savedConfig) {
      try {
        setClinicConfig(JSON.parse(savedConfig));
      } catch (e) {
        console.error('Error parsing clinic config', e);
      }
    }

    // 2. Load dynamic reviews + seed reviews
    const savedReviews = localStorage.getItem('dental_reviews');
    if (savedReviews) {
      try {
        const parsed = JSON.parse(savedReviews);
        setReviews([...parsed, ...REVIEWS_DATA]);
      } catch (e) {
        console.error('Error parsing dynamic reviews', e);
      }
    } else {
      setReviews(REVIEWS_DATA);
    }
  }, []);

  // Update Clinic info handler
  const handleUpdateClinic = (newConfig: ClinicConfig) => {
    setClinicConfig(newConfig);
    localStorage.setItem('dental_clinic_config', JSON.stringify(newConfig));
  };

  const handleResetAll = () => {
    setClinicConfig(DEFAULT_CLINIC_CONFIG);
    setReviews(REVIEWS_DATA);
  };

  const handleBookConsultation = (serviceName: string) => {
    setSelectedService(serviceName);
    setShowBookingModal(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans relative antialiased text-slate-800" id="application-body">
      
      {/* Sticky Premium Header with Alert Banner Row */}
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        clinic={clinicConfig} 
      />

      {/* Main Multi-Screen Client View Transitions Router */}
      <main className="flex-1" id="main-content-canvas">
        <AnimatePresence mode="wait">
          
          {/* ================= PAGE 1: HOME PAGE ================= */}
          {currentPage === 'home' && (
            <motion.div
              key="home-page"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="space-y-0"
            >
              {/* Hero Section */}
              <section className="bg-[#f7fafc] border-b border-slate-200 relative overflow-hidden py-12 lg:py-0" id="home-hero">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#38b2ac] rounded-bl-full opacity-10 pointer-events-none z-0"></div>

                <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 lg:min-h-[580px]">
                  
                  {/* Left Column Text Content (White background card representation) */}
                  <div className="bg-white p-7 md:p-12 lg:p-16 flex flex-col justify-center space-y-6" id="hero-left">
                    {/* Top highlights badges panel */}
                    <div className="mb-2 flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="flex text-yellow-400 text-sm">
                        ★★★★★
                      </div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        {clinicConfig.googleRating}/5 stars (340 Google Reviews)
                      </span>
                    </div>

                    <div className="space-y-4">
                      <h1 className="text-4xl md:text-5xl font-extrabold text-[#1a365d] leading-[1.1] tracking-tight font-sans">
                        Premium Cosmetic &amp; <br/>
                        <span className="text-[#38b2ac]">Restorative Dentistry</span>
                      </h1>
                      <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-xl font-medium">
                        Restore your confidence with San Antonio's trusted expert prosthodontist. Specialized in high-end implants, veneers, and full-mouth transformations.
                      </p>
                    </div>

                    {/* Verification Badges Section inside Hero */}
                    <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-100 text-[11px]" id="trust-badges-panel">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-[#f0f9fa] text-[#38b2ac] rounded-full flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        <span className="text-slate-700 font-bold whitespace-nowrap">Board-Certified Prosthodontist</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-[#f0f9fa] text-[#38b2ac] rounded-full flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        <span className="text-slate-700 font-bold whitespace-nowrap">15+ Years Clinical Experience</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-[#f0f9fa] text-[#38b2ac] rounded-full flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        <span className="text-slate-700 font-bold whitespace-nowrap">San Antonio's Trusted Expert</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-[#f0f9fa] text-[#38b2ac] rounded-full flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        <span className="text-slate-700 font-bold whitespace-nowrap">Master of Science status</span>
                      </div>
                    </div>

                    {/* Action buttons row */}
                    <div className="flex flex-wrap gap-4 items-center pt-2">
                      <button
                        onClick={() => handleBookConsultation('General Consultation')}
                        className="bg-[#1a365d] text-white px-8 py-4 rounded-md text-sm font-bold hover:bg-slate-800 transition-all uppercase tracking-wide cursor-pointer shadow-sm"
                      >
                        VIEW OUR WORK
                      </button>
                      
                      <div className="flex items-center gap-3 ml-2">
                        <div className="w-10 h-10 border border-slate-200 rounded-full flex items-center justify-center text-[#38b2ac]">
                          <Phone className="w-4 h-4 text-[#38b2ac]" />
                        </div>
                        <span className="text-[#1a365d] font-bold text-lg select-all">{clinicConfig.phone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column Layout image (Clean blueprint placeholder aspect) */}
                  <div className="bg-[#e2e8f0] relative overflow-hidden flex items-center justify-center p-8 lg:p-12" id="hero-right">
                    {/* Abstract decor */}
                    <div className="absolute inset-0 bg-[#1a365d] opacity-5"></div>
                    
                    <div className="relative z-10 text-center flex flex-col items-center">
                      <div className="w-72 sm:w-80 h-[460px] bg-slate-400 rounded-2xl shadow-2xl overflow-hidden border-[12px] border-white relative">
                        <img 
                          src={lobbyImage} 
                          alt="Downtown Dentistry Office" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                        <div className="absolute bottom-6 left-5 right-5 bg-white p-4 rounded-lg shadow-lg text-left">
                          <p className="text-[#1a365d] font-bold italic text-xs leading-relaxed">
                            "Dr. Chou changed my life with my new implants!"
                          </p>
                          <p className="text-[#38b2ac] text-[10px] font-bold mt-1">
                            - Sarah J., Patient
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </section>

              {/* Specialist Services Block */}
              <section className="py-20 md:py-24 bg-white" id="services-block">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-[#38b2ac] font-bold text-xs uppercase tracking-widest bg-[#f0f9fa] px-3.5 py-1.5 rounded-full select-none">
                      Comprehensive Specialist Care
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1a365d] font-sans tracking-tight mt-4">
                      Our Specialist Restorative Services
                    </h2>
                    <p className="text-sm text-slate-500 mt-3 font-semibold">
                      Board-certified training ensures outstanding precision, function, and aesthetics for your dental health.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {SERVICES_DATA.map((srv) => (
                      <div 
                        key={srv.id}
                        className="bg-[#f7fafc] hover:bg-white rounded-xl p-6 border border-slate-100 hover:shadow-xl hover:border-slate-200 transition duration-300 flex flex-col justify-between group"
                      >
                        <div className="space-y-4">
                          <div className="w-8 h-8 rounded-lg bg-[#f0f9fa] flex items-center justify-center group-hover:bg-[#38b2ac] transition-colors">
                            <div className="w-3 h-3 bg-[#38b2ac] group-hover:bg-white rounded-full"></div>
                          </div>
                          <div>
                            <h3 className="font-bold text-base text-[#1a365d] font-sans group-hover:text-[#38b2ac] transition-colors">{srv.title}</h3>
                            <p className="text-xs text-[#38b2ac] mt-1 font-bold">{srv.priceRange}</p>
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            {srv.description.substring(0, 110)}...
                          </p>
                        </div>

                        <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                          <button
                            onClick={() => {
                              setCurrentPage('services');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="text-xs font-bold text-[#38b2ac] hover:text-[#2c8e89] transition flex items-center gap-1 cursor-pointer"
                          >
                            <span>Learn Details</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                          
                          <button
                            onClick={() => handleBookConsultation(srv.title)}
                            className="text-xs font-bold bg-slate-200 group-hover:bg-[#38b2ac] group-hover:text-white text-slate-700 px-3 py-1.5 rounded transition cursor-pointer"
                          >
                            Book Consult
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Why Choose Board-Certified Prosthodontist Section */}
              <section className="py-20 md:py-24 bg-[#1a365d] text-white relative overflow-hidden" id="why-choose-section">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Left Bio Column */}
                  <div className="lg:col-span-5 space-y-4">
                    <span className="text-xs uppercase tracking-widest font-bold text-[#38b2ac]">Board Certified Prosthodontist</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight font-sans">
                      Why Choose Downtown Dentistry?
                    </h2>
                    <p className="text-slate-350 font-medium leading-relaxed text-sm">
                      A prosthodontist is a specialist dentist with three additional years of residency specializing in dental implants, aesthetic veneers, dentures, and reconstructing teeth properly.
                    </p>

                    <div className="space-y-4 pt-4 border-t border-white/15">
                      {[
                        '340+ Verified Five-Star Google Reviews',
                        'Board-Certified Prosthodontist (DDS, MS specialty training)',
                        'Advanced Medical Technology & Microimaging',
                        'Individualized treatment plans for custom aesthetics',
                        'Downtown San Antonio Address - Easy transit access'
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-[#38b2ac]/20 text-[#38b2ac] rounded-full flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          <span className="text-xs text-slate-200 font-medium leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-6">
                      <button
                        onClick={() => setCurrentPage('about')}
                        className="px-6 py-3.5 bg-[#38b2ac] hover:bg-[#2c8e89] text-white text-xs font-bold rounded-md transition cursor-pointer uppercase tracking-wider"
                      >
                        Read Dr. Chou's Bio
                      </button>
                    </div>
                  </div>

                  {/* Right Image/Stats Column */}
                  <div className="lg:col-span-7">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative">
                      
                      {/* Stat Card 1 */}
                      <div className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#38b2ac]/20 text-[#38b2ac] rounded-xl flex items-center justify-center font-bold">
                            ★
                          </div>
                          <span className="text-sm font-bold text-slate-300">Perfect Score Rating</span>
                        </div>
                        <h4 className="text-3xl font-black text-white mt-4">4.9 Stars</h4>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">Based on 340+ certified patients Google Reviews.</p>
                      </div>

                      {/* Stat Card 2 */}
                      <div className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#38b2ac]/20 text-[#38b2ac] rounded-xl flex items-center justify-center font-bold">
                            MS
                          </div>
                          <span className="text-sm font-bold text-slate-300">Specialist Credential</span>
                        </div>
                        <h4 className="text-3xl font-black text-white mt-4">DDS, MS</h4>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">Board-certified prosthodontics masters degree status.</p>
                      </div>

                      {/* Large decorative image box */}
                      <div className="sm:col-span-2 rounded-xl overflow-hidden relative border border-white/10 mt-2 bg-slate-800">
                        <img 
                          src={patientImage} 
                          alt="Smiling patient cosmetic transformation" 
                          className="w-full h-auto object-cover max-h-[220px]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-[#1a365d]/40"></div>
                        <div className="absolute top-4 left-4">
                          <span className="bg-[#1a365d]/90 text-[10px] font-bold uppercase text-[#38b2ac] px-2.5 py-1 rounded tracking-wider">
                            Hollywood smile protocol
                          </span>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              </section>

              {/* Patient Testimonials Row */}
              <section className="py-20 bg-[#f7fafc]" id="reviews-block">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-[#38b2ac] font-bold text-xs uppercase tracking-widest bg-[#f0f9fa] px-3.5 py-1.5 rounded-full select-none">
                      Patient Love
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1a365d] font-sans tracking-tight mt-4">
                      Loved By 340+ Patients
                    </h2>
                    <p className="text-sm text-slate-500 mt-2 font-semibold">
                      Authentic feedback from verified San Antonio locals treated by our clinical master.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.slice(0, 3).map((rev) => (
                      <div 
                        key={rev.id}
                        className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm relative flex flex-col justify-between hover:shadow-md transition-shadow"
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-0.5">
                              {Array.from({ length: rev.rating }).map((_, i) => (
                                <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400 shrink-0" />
                              ))}
                            </div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                              {rev.source}
                            </span>
                          </div>
                          
                          <p className="text-xs text-slate-650 font-medium leading-relaxed italic">
                            "{rev.text}"
                          </p>
                        </div>

                        <div className="pt-4 mt-6 border-t border-slate-100 flex items-center justify-between">
                          <span className="font-bold text-[#1a365d] text-xs font-sans">
                            {rev.author}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            {rev.date || 'Verified Patient'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="text-center mt-12">
                    <span className="text-xs text-slate-500 font-bold bg-white px-4 py-2 border border-slate-200 rounded-lg inline-flex items-center gap-1.5 select-none shadow-sm">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      Our average score: 4.9★ / 5.0★ on Google Review Console
                    </span>
                  </div>
                </div>
              </section>

              {/* Before / After Teaser Section */}
              <section className="py-20 bg-white" id="teaser-gallery">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
                    <div>
                      <span className="text-xs uppercase font-bold text-[#38b2ac] bg-[#f0f9fa] px-3.5 py-1.5 rounded-full select-none">Case Results</span>
                      <h2 className="text-2xl md:text-3xl font-bold text-[#1a365d] font-sans tracking-tight mt-4">
                        Authentic Restorative Case Studies
                      </h2>
                    </div>
                    <button
                      onClick={() => setCurrentPage('gallery')}
                      className="text-xs font-bold text-[#38b2ac] hover:text-[#2c8e89] hover:underline transition self-start flex items-center gap-1 cursor-pointer"
                    >
                      <span>Show Full Gallery Grid (8 cases)</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* 2 Case Showcases */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {GALLERY_CASES.slice(0, 2).map((item) => (
                      <div key={item.id} className="bg-[#f7fafc] rounded-xl overflow-hidden border border-slate-100 p-4">
                        
                        {/* Split Before After */}
                        <div className="grid grid-cols-2 gap-2 relative">
                          <div className="relative rounded-lg overflow-hidden">
                            <img src={item.beforeImage} alt="Before Treatment case" className="w-full h-40 object-cover" referrerPolicy="no-referrer" />
                            <span className="absolute top-2 left-2 bg-red-650 text-[9px] font-bold uppercase text-white px-1.5 py-0.5 rounded shadow">Before</span>
                          </div>
                          <div className="relative rounded-lg overflow-hidden">
                            <img src={item.afterImage} alt="After Treatment case" className="w-full h-40 object-cover" referrerPolicy="no-referrer" />
                            <span className="absolute top-2 left-2 bg-[#38b2ac] text-[9px] font-bold uppercase text-white px-1.5 py-0.5 rounded shadow">After</span>
                          </div>
                        </div>

                        <div className="mt-4 pb-2">
                          <span className="text-[10px] uppercase font-bold text-[#38b2ac] block tracking-widest">{item.category} Case Results</span>
                          <h4 className="font-bold text-[#1a365d] font-sans text-base mt-1">{item.title}</h4>
                          <p className="text-xs text-slate-550 leading-relaxed mt-1 font-semibold">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* ================= DENTISTRY FAQS SECTION ================= */}
              <section className="py-20 bg-[#f7fafc] border-y border-slate-200/50" id="dentistry-frequently-asked-questions">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                  
                  <div className="text-center mb-12 space-y-3">
                    <span className="inline-block bg-[#f0f9fa] text-[#38b2ac] text-[10px] font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full select-none">
                      Patient Support Center
                    </span>
                    <h2 className="text-3xl font-black text-[#1a365d] font-sans tracking-tight leading-none mt-2">
                      Frequently Asked Questions
                    </h2>
                    <p className="text-xs text-slate-500 font-semibold max-w-lg mx-auto leading-relaxed mt-1">
                      Have questions about implants, veneers, prosthodontic restoration protocols, or insurance? Browse answers directly from our clinical coordinator.
                    </p>
                  </div>

                  <div className="space-y-3 max-w-3xl mx-auto" id="faq-interactive-accordion-grid">
                    {[
                      {
                        q: 'What is a Board-Certified Prosthodontist and how is it different?',
                        a: 'A prosthodontist is a dental specialist who has completed three additional years of doctoral-level clinical residency after general dental school. Board certification requires rigorous exams on full-mouth reconstructive surgery, aesthetic smile architecture, and digital implant restorations.'
                      },
                      {
                        q: 'How long does a typical dental implant placement procedure take?',
                        a: 'The implant placement is structurally completed in 1-2 hours per implant. Dr. Chou integrates advanced computerized guided surgery so that treatments proceed comfortably and with extreme precision. The biological integration (osseointegration) then requires 3-6 months.'
                      },
                      {
                        q: 'Are porcelain veneers permanent and stain-resistant?',
                        a: 'Porcelain veneers are highly robust, stain-resistant dental ceramics that last typically 10 to 15+ years. Because we micro-shape a minimal thin layer of your natural enamel to receive them, they are a permanent and secure restorative alignment choice.'
                      },
                      {
                        q: 'How are custom premium dentures crafted at Downtown Dentistry?',
                        a: 'Our dentures go through 3-5 clinical sessions to test aesthetic mapping, clear speech, and proper bite force. We design them in coordination with master lab fabricators so they stay secure, never irritate, and feel completely natural.'
                      },
                      {
                        q: 'Do you accept insurance or offer dental financing?',
                        a: 'Yes! We work directly with most dental PPO insurance plans and handle all direct claim creation on your behalf. Additionally, we support transparent financing options (e.g., CareCredit) to let you achieve your optimal smile comfortably.'
                      }
                    ].map((faq, idx) => {
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div 
                          key={idx} 
                          className="border border-slate-150 rounded-2xl overflow-hidden bg-white transition-all duration-150 shadow-xs"
                        >
                          <button
                            onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                            className="w-full text-left p-4 md:p-5 flex justify-between items-center hover:bg-slate-50 transition cursor-pointer select-none"
                            aria-expanded={isOpen}
                          >
                            <span className="font-bold text-xs text-[#1a365d] pr-4">
                              {faq.q}
                            </span>
                            <span className="text-[#38b2ac] font-bold text-base shrink-0">
                              {isOpen ? '−' : '+'}
                            </span>
                          </button>
                          
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                              >
                                <div className="p-4 md:p-5 pt-0 text-[11px] text-slate-550 leading-relaxed font-semibold border-t border-slate-50 bg-slate-50/50">
                                  {faq.a}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>

                </div>
              </section>

              {/* Final Urgent CTA Block */}
              <section className="bg-[#1a365d] text-white relative py-20 px-4 text-center overflow-hidden" id="teaser-callaction">
                <div className="absolute inset-0 opacity-5 pointer-events-none">
                  <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
                </div>

                <div className="max-w-3xl mx-auto relative z-10 space-y-6">
                  <span className="inline-flex items-center gap-1 bg-red-500/10 text-red-300 border border-red-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider select-none animate-pulse">
                    Appointment Slots Finite
                  </span>
                  <h2 className="text-3xl md:text-5xl font-extrabold text-white px-0 leading-tight tracking-tight font-sans">
                    Ready to Transform <br/>
                    Your Complete Smile?
                  </h2>
                  <p className="text-slate-300 leading-relaxed max-w-lg mx-auto text-sm font-medium">
                    Consult directly with San Antonio's premier board-certified prosthodontic surgeon. We align function and absolute dental beauty.
                  </p>
                  
                  {/* Urgent indicator */}
                  <div className="bg-white/5 p-3 max-w-sm mx-auto rounded-lg border border-white/10 flex items-center justify-center gap-1.5 text-xs text-slate-350">
                    <Info className="w-4 h-4 text-[#38b2ac] shrink-0" />
                    <span>Limited consultation slots available this week in Downtown</span>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      onClick={() => handleBookConsultation('General Consultation')}
                      className="bg-[#38b2ac] hover:bg-[#2c8e89] text-white px-8 py-4 rounded-full text-sm font-bold shadow-md transition-all uppercase tracking-wide cursor-pointer w-full sm:w-auto"
                    >
                      Secure Consultation Slot
                    </button>
                    <a
                      href={`tel:${clinicConfig.phone.replace(/[^0-9+]/g, '')}`}
                      className="px-6 py-4 border border-white/15 hover:border-white/30 font-bold rounded-lg transition text-sm w-full sm:w-auto hover:text-[#38b2ac] bg-white/5 text-center flex justify-center items-center gap-2"
                    >
                      <Phone className="w-4 h-4 text-[#38b2ac]" />
                      <span>Call Desk: {clinicConfig.phone}</span>
                    </a>
                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {/* ================= PAGE 2: SERVICES PAGE ================= */}
          {currentPage === 'services' && (
            <motion.div
              key="services-page"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="space-y-0 text-slate-800"
            >
              {/* Header Hero */}
              <section className="bg-[#1a365d] text-white py-16 text-center text-sans">
                <span className="text-[#38b2ac] text-xs font-bold uppercase tracking-widest bg-[#f0f9fa]/10 px-3.5 py-1.5 rounded-full select-none">
                  Premium Specialty Services
                </span>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-4 text-white">Specialist Prosthodontic Procedures</h1>
                <p className="text-slate-300 text-sm max-w-lg mx-auto mt-3 font-medium">Discover how Dr. Jang Chou combines restorative health with world-class smile aesthetic design.</p>
              </section>

              {/* Service Cards Detailed Stack */}
              <section className="py-16 bg-white" id="services-details-canvas">
                <div className="max-w-5xl mx-auto px-4 space-y-16">
                  {SERVICES_DATA.map((srv, idx) => {
                    const isEven = idx % 2 === 0;
                    return (
                      <div 
                        key={srv.id} 
                        className={`grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#f7fafc] p-6 md:p-8 rounded-xl border border-slate-100 ${
                          isEven ? '' : 'md:flex-row-reverse'
                        }`}
                      >
                        
                        {/* Text detail */}
                        <div className={`md:col-span-7 space-y-4 ${isEven ? '' : 'md:order-2'}`}>
                          <span className="text-[10px] bg-[#f0f9fa] font-bold text-[#38b2ac] px-3 py-1 rounded">
                            {srv.title} Protocol
                          </span>
                          <h2 className="text-2xl md:text-3xl font-bold text-[#1a365d] font-sans tracking-tight">
                            {srv.headline}
                          </h2>
                          
                          <p className="text-xs text-slate-650 leading-relaxed font-semibold">
                            {srv.description}
                          </p>

                          {/* Highlights List */}
                          <div className="space-y-2 pt-2">
                            {srv.benefits.map((bene, i) => (
                              <div key={i} className="flex items-start gap-2 text-xs font-bold text-slate-700">
                                <span className="text-[#38b2ac] mt-0.5 shrink-0 font-extrabold text-sm">✓</span>
                                <span className="text-slate-600">{bene}</span>
                              </div>
                            ))}
                          </div>

                          {/* Price block */}
                          <div className="p-3 bg-white rounded border border-slate-100 inline-flex items-center gap-2 mt-4 text-xs font-bold text-slate-800">
                            <span className="text-slate-400 uppercase tracking-widest font-bold text-[10px]">Price Guide:</span>
                            <span className="text-[#38b2ac] font-bold">{srv.priceRange}</span>
                          </div>

                          <div className="pt-4 flex flex-wrap gap-2.5">
                            <button
                              onClick={() => handleBookConsultation(srv.title)}
                              className="px-5 py-3 bg-[#38b2ac] hover:bg-[#2c8e89] text-white font-bold rounded text-xs transition cursor-pointer uppercase tracking-wider"
                            >
                              Schedule {srv.title} Consultation
                            </button>
                          </div>
                        </div>

                        {/* Interactive design image section */}
                        <div className={`md:col-span-5 ${isEven ? '' : 'md:order-1'}`}>
                          <div className="rounded-xl overflow-hidden shadow-sm border border-slate-100 bg-white">
                            {/* Standard dental high quality aesthetics images */}
                            <img 
                              src={patientImage} 
                              alt={`${srv.title} details`} 
                              className="w-full h-64 object-cover object-center"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Bottom Free Consult CTA */}
              <section className="bg-[#1a365d] border-t border-white/10 py-16 text-center text-white px-4">
                <div className="max-w-2xl mx-auto space-y-4">
                  <h3 className="text-2xl font-bold font-sans">Not Sure Which Consultation You Need?</h3>
                  <p className="text-xs text-slate-350 leading-relaxed font-semibold">Schedule a general expert oral reconstructive diagnostics session directly with Dr. Chou. We'll map your custom treatment solutions.</p>
                  <button
                    onClick={() => handleBookConsultation('General Consultation')}
                    className="px-6 py-3.5 bg-[#38b2ac] hover:bg-[#2c8e89] font-bold rounded text-white transition mt-2 cursor-pointer text-xs uppercase tracking-wider shadow"
                  >
                    Request Free Consultation Review Session
                  </button>
                </div>
              </section>

            </motion.div>
          )}

          {/* ================= PAGE 3: ABOUT DR. CHOU ================= */}
          {currentPage === 'about' && (
            <motion.div
              key="about-page"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="space-y-0 text-slate-800"
            >
              {/* Profile Intro Banner Hero */}
              <section className="bg-[#1a365d] text-white py-16" id="about-hero">
                <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  
                  {/* Circular/Square Doctor Headshot Picture */}
                  <div className="md:col-span-4 flex justify-center">
                    <div className="relative">
                      {/* Ring wrap details */}
                      <div className="absolute inset-x-0 -inset-y-3 bg-gradient-to-tr from-[#38b2ac] to-indigo-500 rounded-xl rotate-2 blur-xs"></div>
                      <img 
                        src={drChouImage} 
                        alt="Dr. Jang Chou DDS, MS" 
                        className="relative w-48 h-48 md:w-64 md:h-64 object-cover rounded-xl border-4 border-[#1a365d]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                  {/* Intro and certified badges */}
                  <div className="md:col-span-8 space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-[#38b2ac]/20 text-[#3aebdf] border border-[#38b2ac]/30 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">
                        Board-Certified Prosthodontist
                      </span>
                      <span className="bg-white/5 text-slate-350 border border-white/10 px-3 py-1 rounded text-xs font-semibold">
                        American Board of Prosthodontists
                      </span>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold text-white font-sans tracking-tight">
                      Meet Dr. Jang Chou DDS, MS
                    </h1>
                    <p className="text-[#38b2ac] font-bold text-sm">
                      Oral Reconstructive Specialist | San Antonio's Chosen Aesthetics Surgeon
                    </p>

                    <p className="text-xs text-slate-300 leading-relaxed max-w-2xl font-bold">
                      Dr. Jang Chou is a board-certified prosthodontist who mastered implants, veneers, prosthetics, and complex oral surgery protocols during his intensive masters clinical residency program. Over 15+ years of active duty, he has constructed world-class dental makeovers for San Antonio patients with persistent dental issues.
                    </p>
                  </div>

                </div>
              </section>

              {/* Bio Details */}
              <section className="py-16 bg-white" id="doctor-bio-body">
                <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-10">
                  
                  {/* Life story credentials */}
                  <div className="md:col-span-7 space-y-6">
                    <h3 className="text-xl font-bold font-sans text-[#1a365d] uppercase tracking-tight">Specialist Dental Biography</h3>
                    <p className="text-xs text-slate-650 leading-relaxed font-semibold italic">
                      "I believe every adult patient should smile with complete confidence and chew any food clear and pain-free. A master restorative result is reached combining advanced medical imaging with personalized visual aesthetics."
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Before registering his boutique prosthodontics practice in San Antonio, Dr. Chou operated as clinical lead in premier dental hubs. He remains at the cutting-edge of bone-integration techniques, CAD/CAM crowns, digital smile modeling, and full-arch immediate loading implants (Teeth in a Day).
                    </p>

                    <div className="space-y-2">
                      <h4 className="font-bold text-xs uppercase text-[#38b2ac] font-sans tracking-wider">Practitioner Philosophy</h4>
                      <p className="text-xs text-slate-550 leading-relaxed">
                        We prioritize patient-centric plans tailored precisely surrounding your personal timeline, physiological profile, and diagnostic conditions.
                      </p>
                    </div>
                  </div>

                  {/* Bulletpoint check credentials */}
                  <div className="md:col-span-5 bg-[#f7fafc] p-6 rounded-xl border border-slate-100 h-fit">
                    <h4 className="font-bold text-[#1a365d] text-sm mb-4 font-sans uppercase tracking-tight">Board Medical Credentials</h4>
                    <ul className="space-y-3 text-xs font-bold">
                      {[
                        { title: 'DDS', value: 'Doctor of Dental Surgery' },
                        { title: 'MS', value: 'Master of Science in Prosthodontics' },
                        { title: 'ABP', value: 'Board-Certified Prosthodontist status' },
                        { title: 'Exp', value: '15+ Years Active Dental Surgery' },
                        { title: 'ACP', value: 'Member, American College of Prosthodontists' },
                        { title: 'ADA', value: 'Member, American Dental Association' },
                        { title: 'Ratings', value: '340+ Verified Perfect Google Star Reviews' },
                      ].map((item, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start">
                          <Check className="w-4 h-4 text-[#38b2ac] shrink-0 mt-0.5" />
                          <div>
                            <span className="text-[#1a365d] block font-bold leading-none">{item.title}</span>
                            <span className="text-slate-500 font-semibold text-[11px] block mt-1">{item.value}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </section>

              {/* ================= MEET THE CARE TEAM SECTION ================= */}
              <section className="py-20 bg-slate-50 border-t border-slate-200/60" id="meet-our-care-team">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                  <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                    <span className="text-xs uppercase font-extrabold text-[#38b2ac] bg-[#38b2ac]/10 px-3.5 py-1.5 rounded-full select-none tracking-widest">
                      Clinical Practitioners
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a365d] tracking-tight font-sans">
                      Meet our Prosthodontist &amp; Care Team
                    </h2>
                    <p className="text-slate-500 font-semibold text-xs leading-relaxed max-w-xl mx-auto">
                      Our premium San Antonio dental practice combines specialized oral reconstructive expertise, master laboratory fabricators, and dedicated chairside diagnostics.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
                    {/* Dr Jang Chou Care Card */}
                    <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-lg flex flex-col justify-between space-y-6 relative overflow-hidden transition-all hover:shadow-xl hover:-translate-y-0.5">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-[#38b2ac]/5 rounded-bl-full pointer-events-none" />
                      
                      <div className="flex gap-4 items-center">
                        <img 
                          src={drChouImage} 
                          alt="Dr. Jang Chou DDS, MS" 
                          className="w-16 h-16 rounded-2xl object-cover border-2 border-[#1a365d]/10 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <span className="text-[10px] font-black text-[#38b2ac] bg-teal-50 px-2 py-0.5 rounded tracking-wide uppercase">
                            Clinic Director
                          </span>
                          <h3 className="text-base font-bold text-[#1a365d] mt-1 font-sans">Dr. Jang Chou DDS, MS</h3>
                          <p className="text-slate-400 font-bold text-[10px] leading-tight mt-0.5">Board-Certified Prosthodontist</p>
                        </div>
                      </div>

                      <p className="text-xs text-slate-550 leading-relaxed font-semibold">
                        Dr. Chou leads our practice with over 15 years of specialty experience in complex dental implant surgery, dynamic cosmetic veneers, and premium master-level prosthodontic smile design. Trained under university master programs, he teaches and applies advanced CAD/CAM modeling.
                      </p>

                      <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-[9px] text-slate-400 font-bold uppercase tracking-wider font-mono">
                        <span>License status: Active Texas</span>
                        <span className="text-[#38b2ac]">ABP Board certified</span>
                      </div>
                    </div>

                    {/* Jasmine Care Card */}
                    <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-lg flex flex-col justify-between space-y-6 relative overflow-hidden transition-all hover:shadow-xl hover:-translate-y-0.5">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-[#1a365d]/5 rounded-bl-full pointer-events-none" />
                      
                      <div className="flex gap-4 items-center">
                        <img 
                          src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=250" 
                          alt="Jasmine" 
                          className="w-16 h-16 rounded-2xl object-cover border-2 border-[#1a365d]/10 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded tracking-wide uppercase">
                            Clinical Support
                          </span>
                          <h3 className="text-base font-bold text-[#1a365d] mt-1 font-sans">Jasmine, RDA</h3>
                          <p className="text-slate-400 font-bold text-[10px] leading-tight mt-0.5">Lead Registered Dental Assistant</p>
                        </div>
                      </div>

                      <p className="text-xs text-slate-550 leading-relaxed font-semibold">
                        As our Lead Registered Dental Assistant, Jasmine manages clinical environments, manages sterile diagnostic systems, and works directly with patients to create a quiet, reassuring chairside atmosphere during surgical implant placement and full arch restorations.
                      </p>

                      <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-[9px] text-slate-400 font-bold uppercase tracking-wider font-mono">
                        <span>RDA Registration: Active</span>
                        <span className="text-teal-600 font-bold">Implant Coordinator</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Patient Testimonials Row Slider teaser */}
              <section className="py-20 bg-[#f7fafc] border-t border-slate-100" id="doctor-specific-ratings">
                <div className="max-w-7xl mx-auto px-4 md:px-8 text-center space-y-6">
                  <div className="flex justify-center gap-0.5 text-yellow-500 text-lg">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-[#1a365d]">Patient Testimonials for Dr. Jang Chou</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {[
                      { text: 'I felt so secure with Dr. Chou. His Master of Science background showed during the teeth implants process. Perfect alignment!', author: 'Gavin Martinez' },
                      { text: 'Extremely polite, authoritative, and compassionate. Recommended to anyone needing veneers or prosthodontics.', author: 'Lydia Sterling' },
                      { text: 'I replaced my old loose partials with new custom dental overdentures. Dr Chou changed my entire life quality!', author: 'Kenneth K.' }
                    ].map((row, idx) => (
                      <div key={idx} className="bg-white p-5 rounded-lg border border-slate-100 shadow-sm flex flex-col justify-between text-xs text-left">
                        <p className="text-slate-650 font-medium italic leading-relaxed">"{row.text}"</p>
                        <p className="font-bold text-[#1a365d] mt-3 block">{row.author}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6">
                    <button
                      onClick={() => handleBookConsultation('General Consultation')}
                      className="px-6 py-3.5 bg-[#38b2ac] hover:bg-[#2c8e89] font-bold rounded text-white text-xs cursor-pointer inline-flex items-center gap-1.5 uppercase tracking-wider shadow"
                    >
                      <span>Book Consultation Session With Dr. Chou</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {/* ================= PAGE 4: GALLERY / CASE STUDIES PAGE ================= */}
          {currentPage === 'gallery' && (
            <motion.div
              key="gallery-page"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="space-y-0 text-slate-800"
            >
              {/* Header Hero */}
              <section className="bg-[#1a365d] text-white py-16 text-center text-sans">
                <span className="text-[#38b2ac] text-xs font-bold uppercase tracking-widest bg-[#f0f9fa]/10 px-3.5 py-1.5 rounded-full select-none">Visual Portfolio</span>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-4 text-white">Transformations &amp; Case Results</h1>
                <p className="text-slate-350 text-sm max-w-lg mx-auto mt-3 font-medium">See real client outcomes designed and created by board-specialist Dr. Jang Chou.</p>
              </section>

              {/* Filter Tabs Block */}
              <section className="py-12 bg-white" id="gallery-canvas">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                  
                  {/* Category filters */}
                  <div className="flex flex-wrap justify-center gap-2 mb-10 select-none">
                    {[
                      { id: 'all', label: 'All Case Transformations' },
                      { id: 'implant', label: 'Dental Implants (2)' },
                      { id: 'veneer', label: 'Porcelain Veneers (2)' },
                      { id: 'denture', label: 'Custom Dentures (1)' },
                      { id: 'cosmetic', label: 'Whitening & Bonding (2)' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveGalleryFilter(tab.id as any)}
                        className={`px-4 py-2.5 rounded font-bold text-xs transition cursor-pointer ${
                          activeGalleryFilter === tab.id
                            ? 'bg-[#1a365d] text-white shadow-sm'
                            : 'bg-[#f7fafc] text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Grid of Results */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {GALLERY_CASES
                      .filter((item) => activeGalleryFilter === 'all' || item.category === activeGalleryFilter)
                      .map((item) => (
                        <div key={item.id} className="bg-[#f7fafc] border border-slate-100 rounded-xl p-4 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
                          
                          {/* Case Image side-by-side split */}
                          <div>
                            <div className="grid grid-cols-2 gap-2 relative">
                              <div className="relative rounded-lg overflow-hidden">
                                <img src={item.beforeImage} alt="Before" className="w-full h-36 object-cover" referrerPolicy="no-referrer" />
                                <span className="absolute top-2 left-2 bg-red-650 font-bold text-[8px] uppercase text-white px-1.5 py-0.5 rounded shadow">Before</span>
                              </div>
                              <div className="relative rounded-lg overflow-hidden">
                                <img src={item.afterImage} alt="After" className="w-full h-36 object-cover" referrerPolicy="no-referrer" />
                                <span className="absolute top-2 left-2 bg-[#38b2ac] font-bold text-[8px] uppercase text-white px-1.5 py-0.5 rounded shadow">After</span>
                              </div>
                            </div>

                            <div className="mt-4 pb-2">
                              <span className="text-[9px] uppercase font-bold text-[#38b2ac] tracking-wider font-sans">{item.category} Case Profile</span>
                              <h3 className="font-bold text-[#1a365d] text-base mt-2 leading-snug font-sans">{item.title}</h3>
                              <p className="text-xs text-slate-550 leading-relaxed mt-1 font-semibold">{item.description}</p>
                            </div>
                          </div>

                          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Verified Clinical Study</span>
                            <button
                              onClick={() => handleBookConsultation(item.title)}
                              className="text-xs font-bold text-[#38b2ac] hover:text-[#2c8e89] hover:underline cursor-pointer"
                            >
                              Inquire About This Result
                            </button>
                          </div>

                        </div>
                      ))}
                  </div>

                  {/* Aesthetic Disclaimer */}
                  <div className="mt-12 p-3 bg-[#f7fafc] border border-slate-100 text-slate-500 rounded text-[10px] text-center font-bold font-sans uppercase">
                    ⚠ Disclaimer: Individual clinical cases, materials, timelines, and outcomes vary. Pre consultation required.
                  </div>

                  {/* Final transform CTA */}
                  <div className="bg-[#1a365d] rounded-xl py-12 px-6 text-center text-white mt-16 space-y-4">
                    <h3 className="text-2xl font-bold font-sans">Ready For Your Personal Smile Transformation?</h3>
                    <p className="text-slate-350 text-xs max-w-sm mx-auto leading-relaxed font-semibold">Book a clinical diagnostics session to secure your computerized teeth and smile pre-modeling.</p>
                    <button
                      onClick={() => handleBookConsultation('General Consultation')}
                      className="px-6 py-3 bg-[#38b2ac] hover:bg-[#2c8e89] font-bold text-xs rounded tracking-widest transition cursor-pointer uppercase"
                    >
                      Book Free Assessment Session
                    </button>
                  </div>

                </div>
              </section>

            </motion.div>
          )}

          {/* ================= PAGE 5: CONTACT & BOOKING PAGE ================= */}
          {currentPage === 'contact' && (
            <motion.div
              key="contact-page"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="space-y-0 text-slate-800"
            >
              {/* Header Hero */}
              <section className="bg-[#1a365d] text-white py-16 text-center text-sans">
                <span className="text-[#38b2ac] text-xs font-bold uppercase tracking-widest bg-[#f0f9fa]/10 px-3.5 py-1.5 rounded-full select-none">Connect With Us</span>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-4 text-white">Secure Your Consultation</h1>
                <p className="text-slate-300 text-sm max-w-lg mx-auto mt-3 font-medium">Connect online or speak directly over clinical channels to map your transformational timeline.</p>
              </section>

              {/* Main Contact Form & Info Grid row */}
              <section className="py-16 bg-white" id="contact-info-canvas">
                <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                  
                  {/* Left Column Information Cards */}
                  <div className="lg:col-span-5 space-y-6">
                    <h3 className="text-xl font-bold text-[#1a365d] uppercase tracking-tight font-sans">Practice Headquarters</h3>
                    <p className="text-xs text-slate-500 font-medium">Located perfectly adjacent to the riverwalk inside downtown San Antonio. Easily accessible with professional validation transit pathways available.</p>

                    <div className="space-y-5">
                      
                      {/* Physical Address */}
                      <div className="p-4 bg-[#f7fafc] rounded-xl border border-slate-100 flex gap-3.5">
                        <MapPin className="w-5 h-5 text-[#38b2ac] shrink-0 mt-0.5" />
                        <div className="text-xs">
                          <p className="font-bold text-[#1a365d]">Clinic Location Address</p>
                          <p className="text-slate-500 mt-1 font-semibold">{clinicConfig.address}</p>
                        </div>
                      </div>

                      {/* Phone SMS details */}
                      <a 
                        href={`tel:${clinicConfig.phone.replace(/[^0-9+]/g, '')}`} 
                        className="p-4 bg-[#f7fafc] rounded-xl border border-slate-100 flex gap-3.5 hover:bg-slate-100 hover:border-slate-200 transition duration-150 block text-xs"
                      >
                        <Phone className="w-5 h-5 text-[#38b2ac] shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-[#1a365d]">Tele-Assistance &amp; Booking Hotline</p>
                          <p className="text-slate-500 mt-1 font-bold">{clinicConfig.phone} (Click-to-Call)</p>
                        </div>
                      </a>

                      {/* Operating hours */}
                      <div className="p-4 bg-[#f7fafc] rounded-xl border border-slate-100 flex gap-3.5 text-xs">
                        <Clock className="w-5 h-5 text-[#38b2ac] shrink-0 mt-0.5" />
                        <div className="w-full">
                          <p className="font-bold text-[#1a365d] mb-2">Weekly Office Hours</p>
                          <div className="space-y-1.5 font-bold">
                            {Object.entries(clinicConfig.hours).map(([day, hrs]) => (
                              <div key={day} className="flex justify-between items-center text-slate-600">
                                <span className="font-semibold text-slate-500">{day}</span>
                                <span className="text-[#1a365d]">{hrs}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                    </div>

                    {/* Integrated Interactive Vector Map Representation (Custom aesthetic drawing) */}
                    <div className="bg-[#1a365d] rounded-xl p-5 border border-white/5 space-y-2 select-none">
                      <div className="flex justify-between items-center text-[10px] text-[#38b2ac] font-bold uppercase tracking-wider">
                        <span>Downtown San Antonio map view</span>
                        <span className="flex items-center gap-1">📍 Local Site GPS</span>
                      </div>
                      
                      {/* SVG representation showing standard clinical location near Navarro St and River Walk */}
                      <div className="w-full h-36 bg-[#0d1e34] rounded border border-white/10 relative p-2 overflow-hidden">
                        <svg className="w-full h-full stroke-slate-800 fill-none text-[#38b2ac]" viewBox="0 0 100 50">
                          {/* Navarro St (vertical road) */}
                          <line x1="25" y1="0" x2="25" y2="50" strokeWidth="2" stroke="#102a46" />
                          <text x="18" y="4" className="fill-slate-500 text-[3px] font-bold uppercase" transform="rotate(270 18 4)">Navarro St</text>
                          
                          {/* E Commerce St (horizontal road) */}
                          <line x1="0" y1="20" x2="100" y2="20" strokeWidth="2" stroke="#102a46" />
                          <text x="35" y="19" className="fill-slate-500 text-[3px] font-bold uppercase">E Commerce St</text>

                          {/* Pecan St */}
                          <line x1="0" y1="40" x2="100" y2="40" strokeWidth="2" stroke="#102a46" />

                          {/* San Antonio River Walk (wavy blue line representation) */}
                          <path d="M 0,10 Q 30,35 60,10 T 100,25" stroke="#1f5869" strokeWidth="1.5" strokeDasharray="1,1" />
                          <text x="75" y="15" className="fill-teal-300 text-[3.5px] italic font-bold">San Antonio River Walk</text>

                          {/* Navarro Building Spot */}
                          <circle cx="25" cy="20" r="3.5" fill="#38b2ac" className="animate-ping" />
                          <circle cx="25" cy="20" r="2" fill="#38b2ac" />

                          <rect x="29" y="15" width="28" height="10" rx="1" fill="#0d1e34" stroke="#38b2ac" strokeWidth="0.5" />
                          <text x="31" y="21.5" className="fill-white text-[2.5px] font-bold">#101 Downtown Dentistry</text>
                        </svg>
                      </div>
                      <p className="text-[10px] text-slate-300 italic text-center font-bold">🗺 Clinic is located in Suite #101 inside the historical Navarro complex.</p>
                    </div>
                  </div>

                  {/* Right Column Lead Capture Form Form Container */}
                  <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-xl border border-slate-100 shadow-xl" id="contact-form-widget">
                    <div>
                      <span className="text-[#38b2ac] font-bold text-xs uppercase tracking-widest block mb-2">Lead Capture Portal</span>
                      <h4 className="text-2xl font-bold font-sans text-[#1a365d] mb-6">Online Booking Request Console</h4>
                    </div>

                    <LeadForm initialService={selectedService} />
                  </div>

                </div>
              </section>

            </motion.div>
          )}

          {/* ================= PAGE 6: ADMIN CONSOLE ================= */}
          {currentPage === 'admin' && (
            <motion.div
              key="admin-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <AdminPanel 
                clinic={clinicConfig} 
                onUpdateClinic={handleUpdateClinic} 
                onResetAll={handleResetAll} 
                setCurrentPage={setCurrentPage} 
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Primary Conversion Optimization Elements globally accessible */}
      <ExitIntentPopup />

      {/* Floating Call & Pinned Booking action bars for Mobile Screen widths */}
      <MobileBookingBar 
        clinic={clinicConfig} 
        onBookClick={() => handleBookConsultation('General Consultation')} 
      />

      {/* Site Footer standard layout */}
      <Footer clinic={clinicConfig} setCurrentPage={setCurrentPage} />

      {/* Interactive Global Booking Popup modal dialog trigger */}
      <AnimatePresence>
        {showBookingModal && (
          <div id="quick-booking-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowBookingModal(false)}
              className="fixed inset-0 bg-slate-950 cursor-pointer"
            />
            
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              id="quick-booking-modal-dialog"
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 p-6 md:p-8 border border-teal-50"
            >
              {/* Close Button x */}
              <button
                onClick={() => setShowBookingModal(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition rounded-full cursor-pointer"
                aria-label="Close dialog"
              >
                ✕
              </button>

              <div className="mb-6">
                <span className="text-[10px] uppercase font-black text-teal-600 bg-teal-50 px-2.5 py-1 rounded">
                  Clinical Diagnostics Scheduler
                </span>
                <h3 className="text-2xl font-extrabold text-slate-950 font-sans tracking-tight mt-2">
                  Request {selectedService} Slot
                </h3>
                <p className="text-xs text-slate-500 mt-1">Provide your active contact info to lock in prioritized medical reviews.</p>
              </div>

              <LeadForm 
                initialService={selectedService} 
                onSuccess={() => {
                  setTimeout(() => setShowBookingModal(false), 2200);
                }} 
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

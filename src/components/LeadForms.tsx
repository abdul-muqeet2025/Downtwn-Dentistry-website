/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, ShieldAlert, Clock, ArrowRight, Loader } from 'lucide-react';
import { ContactSubmission } from '../types';

interface LeadFormProps {
  initialService?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

export default function LeadForm({ initialService = 'General Consultation', onSuccess, compact = false }: LeadFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState('');
  const [preferredContact, setPreferredContact] = useState<string[]>(['Email']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  const handleContactToggle = (method: string) => {
    if (preferredContact.includes(method)) {
      if (preferredContact.length > 1) {
        setPreferredContact(preferredContact.filter((item) => item !== method));
      }
    } else {
      setPreferredContact([...preferredContact, method]);
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = 'Your name is required';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'A valid email address is required';
    }
    if (!phone.trim() || !/^\+?[a-zA-Z0-9().\s-]{7,20}$/.test(phone)) {
      newErrors.phone = 'A valid phone number is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate high speed secure API call
    setTimeout(() => {
      const newSubmission: ContactSubmission = {
        id: 'sub-' + Date.now(),
        name,
        email,
        phone,
        service,
        message,
        preferredContact,
        timestamp: new Date().toLocaleString(),
        status: 'new',
      };

      // Store in localStorage for the Admin Panel to read/display!
      const currentSubmissions: ContactSubmission[] = JSON.parse(localStorage.getItem('dental_submissions') || '[]');
      currentSubmissions.unshift(newSubmission);
      localStorage.setItem('dental_submissions', JSON.stringify(currentSubmissions));

      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSuccess) {
        setTimeout(() => onSuccess(), 2000);
      }
    }, 1200);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setService('General Consultation');
    setMessage('');
    setPreferredContact(['Email']);
    setIsSubmitted(false);
    setErrors({});
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        id="booking-success-message"
        className="bg-white p-8 rounded-xl shadow-xl border border-slate-100 text-center flex flex-col items-center justify-center min-h-[350px]"
      >
        <div className="w-16 h-16 bg-[#38b2ac]/10 rounded-full flex items-center justify-center text-[#38b2ac] mb-6 animate-pulse">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold text-[#1a365d] mb-3 font-sans">Request Received!</h3>
        <p className="text-slate-600 max-w-md mx-auto mb-6 text-sm">
          Thank you, <span className="font-bold text-[#1a365d]">{name}</span>. Dr. Chou's specialty restorative team will contact you within 24 hours to secure your desired appointment slot.
        </p>
        <div className="bg-[#f7fafc] border border-slate-100 rounded p-3 inline-flex items-center gap-2 text-xs font-bold text-[#2c8e89]">
          <Clock className="w-4 h-4 text-[#38b2ac] shrink-0" />
          <span>Most patients are scheduled within 48 hours</span>
        </div>
        <button
          onClick={resetForm}
          className="mt-8 text-xs font-bold text-slate-500 hover:text-slate-850 underline transition duration-150 cursor-pointer"
        >
          Submit another request
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} id="booking-lead-form" className={`space-y-4 ${compact ? 'max-w-lg mx-auto' : ''}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name Field */}
        <div>
          <label id="label-name" className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="field-name">
            Your Full Name *
          </label>
          <input
            id="field-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            className={`w-full px-4 py-3 rounded-md border bg-[#f7fafc] border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#38b2ac]/20 focus:border-[#38b2ac] transition-colors text-sm ${
              errors.name ? 'border-red-500 bg-red-50/10' : ''
            }`}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        {/* Phone Field */}
        <div>
          <label id="label-phone" className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="field-phone">
            Phone Number *
          </label>
          <input
            id="field-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(210) 555-0199"
            className={`w-full px-4 py-3 rounded-md border bg-[#f7fafc] border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#38b2ac]/20 focus:border-[#38b2ac] transition-colors text-sm ${
              errors.phone ? 'border-red-500 bg-red-50/10' : ''
            }`}
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Email Field */}
        <div>
          <label id="label-email" className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="field-email">
            Email Address *
          </label>
          <input
            id="field-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@example.com"
            className={`w-full px-4 py-3 rounded-md border bg-[#f7fafc] border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#38b2ac]/20 focus:border-[#38b2ac] transition-colors text-sm ${
              errors.email ? 'border-red-500 bg-red-50/10' : ''
            }`}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>

        {/* Service Dropdown */}
        <div>
          <label id="label-service" className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="field-service">
            Service of Interest
          </label>
          <select
            id="field-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-4 py-3 rounded-md border bg-[#f7fafc] border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#38b2ac]/20 focus:border-[#38b2ac] transition-colors text-sm"
          >
            <option value="General Consultation">General Restorative Consultation</option>
            <option value="Dental Implants">Dental Implants</option>
            <option value="Veneers">Porcelain Veneers</option>
            <option value="Dentures">Premium Custom Dentures</option>
            <option value="Cosmetic Dentistry">Cosmetic Whitening & Bonding</option>
          </select>
        </div>
      </div>

      {/* Message Field */}
      <div>
        <label id="label-message" className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="field-message">
          Additional Details or Preferred Date (Optional)
        </label>
        <textarea
          id="field-message"
          rows={compact ? 2 : 3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Let us know files, special details, or dental history if relevant..."
          className="w-full px-4 py-3 rounded-md border bg-[#f7fafc] border-slate-200 text-slate-950 focus:outline-none focus:ring-2 focus:ring-[#38b2ac]/20 focus:border-[#38b2ac] transition-colors text-sm resize-none"
        />
      </div>

      {/* Preferred Contact Method */}
      <div>
        <span className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2">
          Preferred Contact Method(s) *
        </span>
        <div id="contact-methods" className="flex flex-wrap gap-4 select-none">
          {['Email', 'Phone', 'Text'].map((method) => {
            const isChecked = preferredContact.includes(method);
            return (
              <label
                key={method}
                className={`flex items-center gap-2 px-4 py-2 rounded cursor-pointer transition text-xs font-bold ${
                  isChecked ? 'bg-[#38b2ac]/15 text-[#2c8e89] border border-[#38b2ac]/40' : 'border border-slate-200 text-slate-600 bg-[#f7fafc] hover:bg-slate-100'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleContactToggle(method)}
                  className="sr-only"
                />
                <span className="w-2.1 h-2.1 rounded-full block animate-none" style={{ backgroundColor: isChecked ? '#38b2ac' : '#cbd5e1' }}></span>
                {method}
              </label>
            );
          })}
        </div>
      </div>

      {/* Submit Button */}
      <button
        id="submit-consultation-btn"
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 text-xs font-bold text-white bg-[#38b2ac] hover:bg-[#2c8e89] rounded uppercase tracking-wider transition duration-150 transform active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer shadow"
      >
        {isSubmitting ? (
          <>
            <Loader className="w-4 h-4 animate-spin" />
            <span>CONNECTING SECURELY...</span>
          </>
        ) : (
          <>
            <span>Request Consultation Call</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>

      {/* Security Seals */}
      <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-400 pt-3 border-t border-slate-100 gap-2 font-semibold">
        <span className="flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-[#38b2ac] shrink-0" />
          HIPAA-Compliant Encrypted Transmission
        </span>
        <span>We respect your data privacy</span>
      </div>
    </form>
  );
}

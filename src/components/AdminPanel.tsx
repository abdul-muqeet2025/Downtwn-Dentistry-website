/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Settings, Users, ClipboardList, RefreshCw, MailOpen, Plus, 
  MapPin, Phone, Mail, Clock, ShieldCheck, Check, Trash2, Database, Eye, Lock
} from 'lucide-react';
import { ClinicConfig, ContactSubmission, Review } from '../types';
import { REVIEWS_DATA } from '../data';

interface AdminPanelProps {
  clinic: ClinicConfig;
  onUpdateClinic: (newConfig: ClinicConfig) => void;
  onResetAll: () => void;
  setCurrentPage: (page: string) => void;
}

export default function AdminPanel({ clinic, onUpdateClinic, onResetAll, setCurrentPage }: AdminPanelProps) {
  // Authentication states
  const [isLoggedIn, setIsLoggedIn] = useState(() => sessionStorage.getItem('admin_logged_in') === 'true');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Confirmation Modal and Toast States
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({ isOpen: false, title: '', message: '', onConfirm: () => {} });

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const triggerConfirm = (title: string, message: string, onConfirm: () => void) => {
    setConfirmModal({ isOpen: true, title, message, onConfirm });
  };

  const [activeTab, setActiveTab] = useState<'leads' | 'emails' | 'clinic' | 'reviews'>('leads');
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [emails, setEmails] = useState<{ email: string; timestamp: string }[]>([]);
  const [localReviews, setLocalReviews] = useState<Review[]>([]);

  // Clinic form local state
  const [formConfig, setFormConfig] = useState<ClinicConfig>({ ...clinic });

  // New review form
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');

  useEffect(() => {
    // Load dynamic submissions
    const loadedSubs = JSON.parse(localStorage.getItem('dental_submissions') || '[]');
    setSubmissions(loadedSubs);

    // Load dynamic exit-intent emails
    const loadedEmails = JSON.parse(localStorage.getItem('captured_smile_guides') || '[]');
    setEmails(loadedEmails);

    // Load reviews
    const customReviews = JSON.parse(localStorage.getItem('dental_reviews') || '[]');
    setLocalReviews([...customReviews]);
    
    // Stabilize standard settings form
    setFormConfig({ ...clinic });
  }, [clinic]);

  // Update lead status
  const handleStatusChange = (subId: string, newStatus: 'new' | 'contacted' | 'completed') => {
    const updated = submissions.map(sub => {
      if (sub.id === subId) {
        return { ...sub, status: newStatus };
      }
      return sub;
    });
    setSubmissions(updated);
    localStorage.setItem('dental_submissions', JSON.stringify(updated));
    showToast('Lead status updated.');
  };

  // Delete lead inquiry
  const handleDeleteSubmission = (subId: string) => {
    const sub = submissions.find(s => s.id === subId);
    const label = sub ? sub.name : 'this lead';
    triggerConfirm(
      'Permanent Deletion',
      `Are you sure you want to permanently delete the inquiry from ${label}? This cannot be undone.`,
      () => {
        const updated = submissions.filter(s => s.id !== subId);
        setSubmissions(updated);
        localStorage.setItem('dental_submissions', JSON.stringify(updated));
        showToast('Lead inquiry successfully deleted.');
      }
    );
  };

  // Delete email capture
  const handleDeleteEmail = (idx: number) => {
    const emailObj = emails[idx];
    const emailStr = emailObj ? emailObj.email : 'this subscriber';
    triggerConfirm(
      'Remove Subscriber',
      `Are you sure you want to remove ${emailStr} from the guide opt-in list?`,
      () => {
        const updated = [...emails];
        updated.splice(idx, 1);
        setEmails(updated);
        localStorage.setItem('captured_smile_guides', JSON.stringify(updated));
        showToast('Subscriber successfully deleted.');
      }
    );
  };

  // Handle clinic configuration updates
  const handleSaveClinicConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateClinic(formConfig);
    showToast('Practice settings updated and synchronized.');
  };

  const handleHourChange = (day: string, value: string) => {
    setFormConfig({
      ...formConfig,
      hours: {
        ...formConfig.hours,
        [day]: value
      }
    });
  };

  // Generate customized new review
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;

    const newRev: Review = {
      id: 'rev-custom-' + Date.now(),
      author,
      rating,
      text,
      source: 'Verified Patient',
      date: 'Just now'
    };

    const currentCustomReviews = JSON.parse(localStorage.getItem('dental_reviews') || '[]');
    currentCustomReviews.unshift(newRev);
    localStorage.setItem('dental_reviews', JSON.stringify(currentCustomReviews));
    setLocalReviews(currentCustomReviews);

    setAuthor('');
    setRating(5);
    setText('');
    showToast('Verified review added securely.');
  };

  const clearReview = (id: string) => {
    const rev = localReviews.find(r => r.id === id);
    const authorName = rev ? rev.author : 'this review';
    triggerConfirm(
      'Delete Testimonial',
      `Are you sure you want to delete the clinical rating published by ${authorName}?`,
      () => {
        const currentCustomReviews = JSON.parse(localStorage.getItem('dental_reviews') || '[]');
        const updated = currentCustomReviews.filter((r: Review) => r.id !== id);
        localStorage.setItem('dental_reviews', JSON.stringify(updated));
        setLocalReviews(updated);
        showToast('Review removed from custom displays.');
      }
    );
  };

  const handleRestoreBaseSeed = () => {
    triggerConfirm(
      'Reset Clinical Database',
      'This will wipe all custom customer inquiries, guide opt-ins, and verified patient ratings. Your configurations will return to default seed states. Proceed?',
      () => {
        localStorage.removeItem('dental_submissions');
        localStorage.removeItem('captured_smile_guides');
        localStorage.removeItem('dental_reviews');
        localStorage.removeItem('dental_clinic_config');
        onResetAll();
        setSubmissions([]);
        setEmails([]);
        setLocalReviews([]);
        showToast('Database reset to baseline state.', 'info');
      }
    );
  };

  // Secure administrator login challenge
  if (!isLoggedIn) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12" id="admin-login-barrier">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl border border-slate-150 shadow-xl relative overflow-hidden">
          {/* Top aesthetic bar */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-[#1a365d]"></div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center mx-auto text-[#1a365d]">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="mt-4 text-2xl font-bold font-sans text-[#1a365d] tracking-tight">
              Clinical Administration
            </h2>
            <p className="mt-2 text-xs text-slate-500 font-semibold uppercase tracking-wider">
              Dentistry CMS Secure Entrance
            </p>
          </div>

          <form className="mt-8 space-y-4" onSubmit={(e) => {
            e.preventDefault();
            if (username.trim().toLowerCase() === 'admin' && password === 'drchou35') {
              setIsLoggedIn(true);
              sessionStorage.setItem('admin_logged_in', 'true');
              setLoginError('');
              showToast('Welcome Dr. Chou. Session unlocked.');
            } else {
              setLoginError('Invalid administrator credentials. Please try again.');
            }
          }}>
            {loginError && (
              <div className="p-3 bg-red-50 border border-red-100 text-red-650 rounded-lg text-xs font-semibold leading-relaxed flex items-center gap-2">
                <span>⚠</span>
                <span>{loginError}</span>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block" htmlFor="username">
                Admin Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full text-xs font-semibold px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:border-[#38b2ac] transition bg-slate-50 text-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block" htmlFor="password">
                Supervisory Key / Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full text-xs font-semibold px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:border-[#38b2ac] transition bg-slate-50 text-slate-800"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 bg-[#1a365d] hover:bg-[#10243e] text-[#38b2ac] hover:text-white font-bold rounded-lg text-xs tracking-widest uppercase transition flex items-center justify-center gap-2 cursor-pointer"
              >
                Unlock Administrator CMS
              </button>
            </div>
          </form>

          {/* Clinician Access Reminder matching Professional aesthetic */}
          <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-bold text-slate-500 font-mono text-center leading-relaxed">
            ⚡ CLINICAL EVALUATOR PASSCODE:<br/>
            Username: <span className="text-[#1a365d]">admin</span> | Password: <span className="text-[#38b2ac]">drchou35</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans" id="admin-panel-container">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between pb-8 border-b border-slate-200 mb-8 gap-4">
        <div>
          <span className="text-teal-600 font-bold text-xs uppercase tracking-wider">Downtown Dentistry Internal CMS</span>
          <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight mt-1 font-sans">
            Secure Practice Admin Portal
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Configure metadata, manage leads, track conversions, and edit reviews. Changes persist locally.
          </p>
        </div>
        
        {/* Top actions */}
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => setCurrentPage('home')}
            className="px-4 py-2.5 border border-slate-200 hover:bg-slate-55 rounded-xl text-slate-700 font-semibold text-xs transition cursor-pointer flex items-center gap-1.5"
          >
            <Eye className="w-4 h-4 text-slate-400" />
            <span>Preview Site</span>
          </button>
          
          <button
            onClick={handleRestoreBaseSeed}
            className="px-4 py-2.5 border border-red-200 text-red-600 hover:bg-red-50 rounded-xl font-bold text-xs transition cursor-pointer flex items-center gap-1.5"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reset Database Seed</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Navigation Rail */}
        <div className="space-y-1.5">
          {[
            { id: 'leads', label: 'Lead Inquiries', icon: ClipboardList, badge: submissions.length },
            { id: 'emails', label: 'Exit Guide Opt-ins', icon: Users, badge: emails.length },
            { id: 'clinic', label: 'Clinic Information', icon: Settings },
            { id: 'reviews', label: 'Patient Testimonials', icon: ShieldCheck, badge: localReviews.length }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center justify-between px-5 py-4 rounded-xl text-sm font-bold transition cursor-pointer text-left ${
                  isActive 
                    ? 'bg-slate-950 text-white' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-teal-400' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </div>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className={`text-[10px] px-2.5 py-1 rounded-full font-black ${
                    isActive ? 'bg-teal-500 text-slate-950' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="bg-teal-50/50 rounded-2xl p-4 border border-teal-100 mt-8 text-center">
            <Database className="w-6 h-6 text-teal-600 mx-auto mb-2" />
            <h5 className="font-extrabold text-teal-900 text-xs tracking-tight">Active State Sync</h5>
            <p className="text-[10px] text-teal-700 mt-1">
              Your edits are actively synced in real-time. No coding environment redeploy needed.
            </p>
          </div>
        </div>

        {/* Console Working Canvas */}
        <div className="lg:col-span-3 bg-white border border-slate-100 rounded-3xl p-6 md:p-8 min-h-[500px] shadow-xs">
          
          {/* TAB 1: SUBMISSIONS MANAGEMENT */}
          {activeTab === 'leads' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-sans">Lead Inquiries</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Track secure consultation requests in real-time.</p>
                </div>
              </div>

              {submissions.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                  <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 text-sm font-semibold">No inquiries registered yet.</p>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1">Form requests submitted on page forms will instantly auto-locate here.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {submissions.map((sub) => (
                    <div 
                      key={sub.id} 
                      className={`p-5 rounded-2xl border transition duration-150 relative ${
                        sub.status === 'completed' 
                          ? 'bg-slate-55/40 border-slate-100' 
                          : sub.status === 'contacted'
                          ? 'bg-white border-slate-200'
                          : 'bg-teal-50/10 border-teal-100/60 ring-2 ring-teal-500/5'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
                        <div>
                          <p className="font-bold text-slate-900 font-sans text-base">{sub.name}</p>
                          <p className="text-xs text-slate-500 font-mono mt-0.5">{sub.timestamp}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold px-3 py-1 bg-slate-100 text-slate-700 rounded-lg">
                            {sub.service}
                          </span>
                          
                          {/* Sub Status pills */}
                          <select
                            value={sub.status}
                            onChange={(e) => handleStatusChange(sub.id, e.target.value as any)}
                            className={`text-[11px] font-bold px-2 py-1 rounded-lg border focus:outline-none ${
                              sub.status === 'completed'
                                ? 'bg-slate-100 text-slate-500 border-slate-200'
                                : sub.status === 'contacted'
                                ? 'bg-blue-50 text-blue-700 border-blue-200'
                                : 'bg-teal-100 text-teal-800 border-teal-200'
                            }`}
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="completed">Completed</option>
                          </select>

                          <button
                            onClick={() => handleDeleteSubmission(sub.id)}
                            className="p-1 px-1.5 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-lg transition"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 text-xs">
                        <div>
                          <p className="text-slate-400 uppercase tracking-widest font-bold text-[10px]">Contact Info</p>
                          <p className="text-slate-900 font-semibold mt-1">📧 {sub.email}</p>
                          <p className="text-slate-900 font-semibold mt-1">📞 {sub.phone}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 uppercase tracking-widest font-bold text-[10px]">Preferred Medium</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {sub.preferredContact.map(pct => (
                              <span key={pct} className="text-[10px] font-semibold bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                                {pct}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {sub.message && (
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs text-slate-700 mt-1 font-semibold leading-relaxed">
                          "{sub.message}"
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: EMAILS/NEWSLETTER LOGS */}
          {activeTab === 'emails' && (
            <div>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900 font-sans">Exit Guide Subscribers</h3>
                <p className="text-xs text-slate-500 mt-0.5">Captured via exit-intent popup. Send marketing campaigns here.</p>
              </div>

              {emails.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                  <MailOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 text-sm font-semibold">No subscribers yet.</p>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">Trigger the exit-intentional popup on desktop (move cursor to top of page) to subscribe.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                        <th className="py-3 px-4">Captured Email</th>
                        <th className="py-3 px-4">Date Subscribed</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {emails.map((row, idx) => (
                        <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50/50">
                          <td className="py-3.5 px-4 font-bold text-slate-900">{row.email}</td>
                          <td className="py-3.5 px-4 font-mono text-slate-550">{row.timestamp}</td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => handleDeleteEmail(idx)}
                              className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition"
                            >
                              <Trash2 className="w-4 h-4 inline" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: EDIT CLINICAL METADATA */}
          {activeTab === 'clinic' && (
            <div>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900 font-sans">Clinic Information</h3>
                <p className="text-xs text-slate-500 mt-0.5">Edit contact details and text, syncing instantly down-funnel.</p>
              </div>

              <form onSubmit={handleSaveClinicConfig} className="space-y-6 text-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Practice Brand Name</label>
                    <input
                      type="text"
                      className="w-full p-3 rounded-xl border border-slate-200 text-slate-900 font-bold bg-slate-50"
                      value={formConfig.name}
                      onChange={(e) => setFormConfig({ ...formConfig, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Owner Practitioner</label>
                    <input
                      type="text"
                      className="w-full p-3 rounded-xl border border-slate-200 text-slate-900 font-bold bg-slate-50"
                      value={formConfig.owner}
                      onChange={(e) => setFormConfig({ ...formConfig, owner: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Clinical Hotline</label>
                    <input
                      type="text"
                      className="w-full p-3 rounded-xl border border-slate-200 text-slate-900 font-mono font-bold bg-slate-50"
                      value={formConfig.phone}
                      onChange={(e) => setFormConfig({ ...formConfig, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Clinical Email Address</label>
                    <input
                      type="email"
                      className="w-full p-3 rounded-xl border border-slate-200 text-slate-900 font-bold bg-slate-50"
                      value={formConfig.email}
                      onChange={(e) => setFormConfig({ ...formConfig, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Physical HQ Address</label>
                  <input
                    type="text"
                    className="w-full p-3 rounded-xl border border-slate-200 text-slate-900 font-semibold bg-slate-50"
                    value={formConfig.address}
                    onChange={(e) => setFormConfig({ ...formConfig, address: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Custom Alert Banner (Sticky Header)</label>
                  <input
                    type="text"
                    className="w-full p-3 rounded-xl border border-slate-200 text-slate-900 font-semibold bg-slate-50 placeholder-slate-400"
                    placeholder="E.g., Limited consultation slots available this week..."
                    value={formConfig.alertBannerText || ''}
                    onChange={(e) => setFormConfig({ ...formConfig, alertBannerText: e.target.value })}
                  />
                  <p className="text-[10px] text-slate-400 mt-1">Leave empty to completely hide the top alert banner.</p>
                </div>

                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm mb-4 uppercase tracking-wider">Office Hours Configuration</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {Object.entries(formConfig.hours).map(([day, currentVal]) => (
                      <div key={day} className="p-3 border border-slate-100 rounded-xl bg-slate-50/50">
                        <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">{day}</label>
                        <input
                          type="text"
                          className="w-full px-2 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-800 bg-white"
                          value={currentVal}
                          onChange={(e) => handleHourChange(day, e.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3.5 bg-teal-500 text-white rounded-xl text-xs font-bold hover:bg-teal-600 transition cursor-pointer shadow-lg shadow-teal-500/10 flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Update Practice Settings</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 4: MANAGE TESTIMONIALS */}
          {activeTab === 'reviews' && (
            <div>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900 font-sans">Patient Testimonials Management</h3>
                <p className="text-xs text-slate-500 mt-0.5">Introduce mock verify ratings immediately displayed on page sliders.</p>
              </div>

              {/* Add testimonial form */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 mb-8 text-xs font-medium">
                <h4 className="font-black text-sm text-slate-950 mb-3 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-teal-600" />
                  <span>Register a New Patient review Form</span>
                </h4>
                <form onSubmit={handleAddReview} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Patient Nickname</label>
                      <input
                        type="text"
                        className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 text-xs font-bold"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        placeholder="Johnathan Davis Jr."
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Star Range (1-5)</label>
                      <select
                        className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 text-xs font-bold"
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                      >
                        <option value={5}>★★★★★ (5 Stars)</option>
                        <option value={4}>★★★★☆ (4 Stars)</option>
                        <option value={3}>★★★☆☆ (3 Stars)</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Patient Review Body</label>
                    <textarea
                      rows={2}
                      className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 text-xs leading-relaxed"
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="My smile transformation with premium implants was completely painless..."
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-teal-500 text-white rounded-lg text-xs font-bold hover:bg-teal-600 cursor-pointer text-center"
                  >
                    Publish Verified Patient Review
                  </button>
                </form>
              </div>

              {/* Dynamic Review List */}
              <h4 className="font-black text-slate-950 text-xs mb-3 uppercase tracking-wider">Currently Displayed Custom Ratings:</h4>
              {localReviews.length === 0 ? (
                <p className="text-slate-400 text-xs py-4 italic">No custom added reviews yet. Default clinical reviews are active.</p>
              ) : (
                <div className="space-y-2">
                  {localReviews.map((rev) => (
                    <div key={rev.id} className="p-4 border border-teal-100 bg-teal-50/10 rounded-xl flex justify-between items-start text-xs font-semibold">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{rev.author}</span>
                          <span className="text-yellow-500">{'★'.repeat(rev.rating)}</span>
                        </div>
                        <p className="text-slate-600 mt-1 italic font-medium">"{rev.text}"</p>
                      </div>
                      <button
                        onClick={() => clearReview(rev.id)}
                        className="text-red-500 hover:bg-red-50 p-1 rounded transition ml-2 self-center shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>

      {/* Dynamic Modal confirmation dialogue to avoid iframe browser blocks */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-3xs"
            onClick={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full border border-slate-100 z-10 animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-base font-bold text-slate-900 mb-2 font-sans flex items-center gap-2">
              <span className="text-amber-500 text-lg">⚠</span> {confirmModal.title}
            </h3>
            <p className="text-xs text-slate-550 mb-6 font-semibold leading-relaxed">
              {confirmModal.message}
            </p>
            <div className="flex justify-end gap-2 text-xs font-bold font-sans">
              <button
                onClick={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-500 rounded-xl transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  confirmModal.onConfirm();
                  setConfirmModal(prev => ({ ...prev, isOpen: false }));
                }}
                className="px-4 py-2 bg-red-500 hover:bg-red-650 text-white rounded-xl transition cursor-pointer"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Sandbox toast notifications block */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-4 duration-300">
          <div className={`px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs font-bold font-sans border text-white ${
            toast.type === 'error' 
              ? 'bg-red-500 border-red-400' 
              : toast.type === 'info'
              ? 'bg-slate-800 border-slate-700'
              : 'bg-[#1a365d] border-[#38b2ac]/20'
          }`}>
            <span className="w-2.5 h-2.5 rounded-full bg-[#38b2ac] animate-pulse shrink-0"></span>
            <span>{toast.message}</span>
          </div>
        </div>
      )}

    </div>
  );
}

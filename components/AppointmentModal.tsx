'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, User, Phone, Mail, Sparkles, CheckCircle2, MessageSquare, Send } from 'lucide-react';
import { clinicInfo, doctorSandeep } from '@/data/clinicData';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialConcern?: string;
}

export default function AppointmentModal({ isOpen, onClose, initialConcern = '' }: AppointmentModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (11 AM - 2 PM)');
  const [concern, setConcern] = useState(initialConcern || 'Skin Consultation');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successResult, setSuccessResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setError('Please provide your name and phone number.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          preferredDate,
          preferredTime,
          concern,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit appointment request.');
      }

      setSuccessResult(data);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setPreferredDate('');
    setMessage('');
    setSuccessResult(null);
    setError('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#14231E]/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-[#FAF8F3] border border-[#24483F]/15 rounded-3xl shadow-2xl overflow-hidden z-10 my-8"
        >
          {/* Header */}
          <div className="bg-[#24483F] text-[#FAF8F3] p-6 sm:p-8 relative">
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full text-[#FAF8F3]/70 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-2 text-[#C9A96E] text-xs font-semibold uppercase tracking-widest mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Personalized Consultation</span>
            </div>
            <h2 className="font-serif-title text-2xl sm:text-3xl text-white">Book an Appointment</h2>
            <p className="text-[#E8F0EC] text-sm mt-1">
              Consult with <strong className="text-[#C9A96E]">{doctorSandeep.name}</strong> at Banjara Hills, Hyderabad.
            </p>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
            {successResult ? (
              <div className="space-y-6">
                <div className="p-6 bg-[#E8F0EC] border border-[#24483F]/20 rounded-2xl text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#24483F] mx-auto" />
                  <h3 className="font-serif-title text-2xl text-[#24483F]">Request Received</h3>
                  <p className="text-sm text-[#66706B] leading-relaxed">
                    Thank you, <strong className="text-[#202522]">{fullName}</strong>. Your appointment request has been logged.
                    Our clinic receptionist will contact you shortly to confirm your consultation time.
                  </p>
                  <div className="inline-block px-4 py-1.5 bg-[#24483F]/10 rounded-full text-xs font-semibold text-[#24483F]">
                    Ref ID: {successResult.appointmentId}
                  </div>
                </div>

                {/* Mock Notification Details */}
                <div className="space-y-4 text-xs bg-white p-5 rounded-2xl border border-[#24483F]/10">
                  <h4 className="font-semibold text-[#24483F] text-sm uppercase tracking-wider flex items-center gap-2">
                    <Send className="w-4 h-4 text-[#C9A96E]" />
                    Mock Communication Status (Logged for Doctor & Patient)
                  </h4>
                  <div className="p-3 bg-[#FAF8F3] rounded-xl border border-[#24483F]/10 space-y-1">
                    <span className="font-semibold text-[#202522]">📧 Patient Mock Email Sent:</span>
                    <p className="text-[#66706B] font-mono text-[11px] break-all">{successResult.mockEmail?.to}</p>
                    <p className="text-[#66706B] italic">{successResult.mockEmail?.subject}</p>
                  </div>
                  <div className="p-3 bg-[#FAF8F3] rounded-xl border border-[#24483F]/10 space-y-1">
                    <span className="font-semibold text-[#202522]">👨‍⚕️ Doctor Record Dispatch:</span>
                    <p className="text-[#66706B]">Sent to Dr. Sandeep G.S.S. desk queue for patient phone outreach ({phone}).</p>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={successResult.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white font-medium rounded-full hover:bg-[#20bd5a] transition-all shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Open WhatsApp Chat with Clinic
                  </a>
                  <button
                    onClick={handleReset}
                    className="px-6 py-3 bg-[#24483F] text-white font-medium rounded-full hover:bg-[#19332D] transition-colors"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-4 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#202522] uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#8C948F] absolute left-3 top-3.5" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Ananya Sharma"
                        className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#24483F]/15 rounded-xl text-sm text-[#202522] focus:outline-none focus:border-[#24483F] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#202522] uppercase tracking-wider mb-1">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#8C948F] absolute left-3 top-3.5" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#24483F]/15 rounded-xl text-sm text-[#202522] focus:outline-none focus:border-[#24483F] transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#202522] uppercase tracking-wider mb-1">
                      Email Address (Optional)
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#8C948F] absolute left-3 top-3.5" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#24483F]/15 rounded-xl text-sm text-[#202522] focus:outline-none focus:border-[#24483F] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#202522] uppercase tracking-wider mb-1">
                      Primary Concern / Treatment
                    </label>
                    <select
                      value={concern}
                      onChange={(e) => setConcern(e.target.value)}
                      className="w-full px-4 py-2.5 bg-white border border-[#24483F]/15 rounded-xl text-sm text-[#202522] focus:outline-none focus:border-[#24483F] transition-colors"
                    >
                      <option value="Skin Consultation">Skin Consultation (Acne, Pigmentation, Scars)</option>
                      <option value="Hair Care & PRP">Hair Care & PRP Hair Treatment</option>
                      <option value="Laser Hair Removal">Laser Hair Removal</option>
                      <option value="Laser Resurfacing & Photofacial">Laser Resurfacing & Photofacial</option>
                      <option value="Aesthetic & Dermatosurgery">Aesthetic & Dermatosurgery</option>
                      <option value="Other Medical Concern">Other Medical Concern</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#202522] uppercase tracking-wider mb-1">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-[#8C948F] absolute left-3 top-3.5" />
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#24483F]/15 rounded-xl text-sm text-[#202522] focus:outline-none focus:border-[#24483F] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#202522] uppercase tracking-wider mb-1">
                      Preferred Time Slot
                    </label>
                    <div className="relative">
                      <Clock className="w-4 h-4 text-[#8C948F] absolute left-3 top-3.5" />
                      <select
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#24483F]/15 rounded-xl text-sm text-[#202522] focus:outline-none focus:border-[#24483F] transition-colors"
                      >
                        <option value="Morning (11 AM - 2 PM)">Morning (11:00 AM – 2:00 PM)</option>
                        <option value="Afternoon (2 PM - 5 PM)">Afternoon (2:00 PM – 5:00 PM)</option>
                        <option value="Evening (5 PM - 8 PM)">Evening (5:00 PM – 8:00 PM)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#202522] uppercase tracking-wider mb-1">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your skin or hair concern briefly..."
                    className="w-full p-3 bg-white border border-[#24483F]/15 rounded-xl text-sm text-[#202522] focus:outline-none focus:border-[#24483F] transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-6 bg-[#24483F] text-white font-medium text-sm rounded-full hover:bg-[#19332D] transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Processing Request...</span>
                    ) : (
                      <>
                        <span>Request Appointment</span>
                        <Sparkles className="w-4 h-4 text-[#C9A96E]" />
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-[#8C948F] text-center mt-2 leading-tight">
                    * The clinic will review your request and contact you to confirm final time availability.
                  </p>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

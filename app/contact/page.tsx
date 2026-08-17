'use client';

import React, { useState } from 'react';
import { clinicInfo, doctorSandeep } from '@/data/clinicData';
import Breadcrumbs from '@/components/Breadcrumbs';
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  User,
  Calendar,
  Send,
  CheckCircle2,
  MessageSquare,
  Sparkles
} from 'lucide-react';

export default function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (11 AM - 2 PM)');
  const [concern, setConcern] = useState('Skin Consultation');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successResult, setSuccessResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setError('Please enter your full name and phone number.');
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
        throw new Error(data.error || 'Failed to process request.');
      }

      setSuccessResult(data);
    } catch (err: any) {
      setError(err.message || 'Error submitting form.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-16 py-8">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Contact Us' }]} />
      </div>

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="kicker">LOCATION & CONSULTATIONS</span>
        <h1 className="font-serif-title text-4xl sm:text-5xl text-[#24483F]">
          Get in touch with Saanvi&apos;s Clinic
        </h1>
        <p className="text-sm sm:text-base text-[#66706B] max-w-2xl mx-auto leading-relaxed">
          Reach out to schedule your skin or hair consultation with Dr. Sandeep G.S.S. in Banjara Hills, Hyderabad.
        </p>
      </section>

      {/* Main Form & Info Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#24483F]/12 rounded-3xl p-8 space-y-6 shadow-sm">
              <h2 className="font-serif-title text-2xl text-[#24483F]">Clinic Details</h2>

              <div className="space-y-5 text-xs sm:text-sm text-[#66706B]">
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 bg-[#24483F]/10 text-[#24483F] rounded-xl shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#202522]">Address</h4>
                    <p className="mt-0.5 leading-relaxed">{clinicInfo.address}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 bg-[#24483F]/10 text-[#24483F] rounded-xl shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#202522]">Phone Contact</h4>
                    <a href={`tel:${clinicInfo.phoneRaw}`} className="text-[#24483F] font-semibold hover:underline mt-0.5 block">
                      {clinicInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 bg-[#24483F]/10 text-[#24483F] rounded-xl shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#202522]">Working Hours</h4>
                    <p className="mt-0.5">{clinicInfo.hours}</p>
                    <p className="text-[11px] text-[#8C948F]">Sunday: {clinicInfo.sunday}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#24483F]/10">
                <a
                  href={clinicInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-6 bg-[#FAF8F3] border border-[#24483F]/20 text-[#24483F] font-medium text-xs rounded-full hover:bg-[#24483F]/5 transition-colors flex items-center justify-center space-x-2"
                >
                  <MapPin className="w-4 h-4 text-[#C9A96E]" />
                  <span>Open Google Maps Directions</span>
                </a>
              </div>
            </div>

            {/* Quick Doctor Info */}
            <div className="bg-[#24483F] text-white p-6 rounded-3xl space-y-3">
              <span className="text-[10px] font-semibold text-[#C9A96E] uppercase tracking-wider">Lead Specialist</span>
              <h3 className="font-serif-title text-xl text-white">{doctorSandeep.name}</h3>
              <p className="text-xs text-[#E8F0EC]/80">{doctorSandeep.credentials}</p>
              <p className="text-xs text-[#E8F0EC]/80">15 Years Experience in Clinical Dermatology & Dermatosurgery</p>
            </div>
          </div>

          {/* Right Column: Appointment Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#24483F]/12 rounded-3xl p-8 shadow-md">
              <h2 className="font-serif-title text-2xl sm:text-3xl text-[#24483F] mb-2">Request an Appointment</h2>
              <p className="text-xs sm:text-sm text-[#66706B] mb-6">
                Fill out your contact information below. Our clinic team will receive your request and call you to confirm your consultation schedule.
              </p>

              {successResult ? (
                <div className="space-y-6">
                  <div className="p-6 bg-[#E8F0EC] border border-[#24483F]/20 rounded-2xl text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-[#24483F] mx-auto" />
                    <h3 className="font-serif-title text-2xl text-[#24483F]">Request Successfully Sent</h3>
                    <p className="text-sm text-[#66706B] leading-relaxed">
                      Thank you, <strong className="text-[#202522]">{fullName}</strong>. Your request reference ID is <span className="font-bold text-[#24483F]">{successResult.appointmentId}</span>.
                    </p>
                  </div>

                  {/* Mock Model Payload Showcase */}
                  <div className="space-y-3 bg-[#FAF8F3] p-5 rounded-2xl border border-[#24483F]/10 text-xs">
                    <h4 className="font-semibold text-[#24483F] uppercase tracking-wider flex items-center gap-2">
                      <Send className="w-4 h-4 text-[#C9A96E]" />
                      Mock Communication System Output
                    </h4>
                    <div className="p-3 bg-white rounded-xl border border-[#24483F]/10 space-y-1">
                      <span className="font-semibold text-[#202522]">📧 Mock Email Notification:</span>
                      <p className="text-[#66706B]">To: {successResult.mockEmail?.to}</p>
                      <p className="text-[#66706B] italic">{successResult.mockEmail?.subject}</p>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-[#24483F]/10 space-y-1">
                      <span className="font-semibold text-[#202522]">👨‍⚕️ Doctor Desk Record:</span>
                      <p className="text-[#66706B]">Logged for Dr. Sandeep G.S.S. review & patient follow-up ({phone}).</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={successResult.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-6 bg-[#25D366] text-white font-medium text-xs rounded-full hover:bg-[#20bd5a] shadow-sm"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send Direct WhatsApp to Clinic</span>
                    </a>
                    <button
                      onClick={() => setSuccessResult(null)}
                      className="py-3 px-6 bg-[#24483F] text-white font-medium text-xs rounded-full hover:bg-[#19332D]"
                    >
                      Submit Another Request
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
                          placeholder="Your Name"
                          className="w-full pl-9 pr-4 py-2.5 bg-[#FAF8F3] border border-[#24483F]/15 rounded-xl text-sm focus:outline-none focus:border-[#24483F]"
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
                          className="w-full pl-9 pr-4 py-2.5 bg-[#FAF8F3] border border-[#24483F]/15 rounded-xl text-sm focus:outline-none focus:border-[#24483F]"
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
                          placeholder="email@example.com"
                          className="w-full pl-9 pr-4 py-2.5 bg-[#FAF8F3] border border-[#24483F]/15 rounded-xl text-sm focus:outline-none focus:border-[#24483F]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#202522] uppercase tracking-wider mb-1">
                        Treatment Concern
                      </label>
                      <select
                        value={concern}
                        onChange={(e) => setConcern(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#FAF8F3] border border-[#24483F]/15 rounded-xl text-sm focus:outline-none focus:border-[#24483F]"
                      >
                        <option value="Skin Consultation">Skin Consultation (Acne, Pigmentation)</option>
                        <option value="Hair Care & PRP">Hair Care & PRP Therapy</option>
                        <option value="Laser Hair Removal">Laser Hair Removal</option>
                        <option value="Laser Resurfacing & Photofacial">Laser Resurfacing & Photofacial</option>
                        <option value="Aesthetic & Dermatosurgery">Aesthetic & Dermatosurgery</option>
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
                          className="w-full pl-9 pr-4 py-2.5 bg-[#FAF8F3] border border-[#24483F]/15 rounded-xl text-sm focus:outline-none focus:border-[#24483F]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#202522] uppercase tracking-wider mb-1">
                        Preferred Time Slot
                      </label>
                      <select
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#FAF8F3] border border-[#24483F]/15 rounded-xl text-sm focus:outline-none focus:border-[#24483F]"
                      >
                        <option value="Morning (11 AM - 2 PM)">Morning (11:00 AM – 2:00 PM)</option>
                        <option value="Afternoon (2 PM - 5 PM)">Afternoon (2:00 PM – 5:00 PM)</option>
                        <option value="Evening (5 PM - 8 PM)">Evening (5:00 PM – 8:00 PM)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#202522] uppercase tracking-wider mb-1">
                      Message / Notes
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly state your concern..."
                      className="w-full p-3 bg-[#FAF8F3] border border-[#24483F]/15 rounded-xl text-sm focus:outline-none focus:border-[#24483F] resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 px-6 bg-[#24483F] text-white font-medium text-sm rounded-full hover:bg-[#19332D] shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      {loading ? (
                        <span>Submitting Request...</span>
                      ) : (
                        <>
                          <span>Submit Appointment Request</span>
                          <Sparkles className="w-4 h-4 text-[#C9A96E]" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Embedded Google Map */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-80 sm:h-96 rounded-3xl overflow-hidden border border-[#24483F]/15 shadow-md">
          <iframe
            title="Saanvi's Laser, Skin & Hair Clinic Map Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.845814529367!2d78.44856!3d17.417089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb974755555555%3A0x123456789abcdef!2sBanjara%20Hills%2C%20Hyderabad!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}

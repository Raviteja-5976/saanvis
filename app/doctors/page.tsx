'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { doctorSandeep, clinicInfo } from '@/data/clinicData';
import Breadcrumbs from '@/components/Breadcrumbs';
import DoctorCard from '@/components/DoctorCard';
import AppointmentModal from '@/components/AppointmentModal';
import { Calendar, ShieldCheck, MapPin, Clock, Stethoscope } from 'lucide-react';

export default function DoctorsPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-16 py-8">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Lead Specialist' }]} />
      </div>

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="kicker">LEAD DERMATOLOGIST & DERMATOSURGEON</span>
        <h1 className="font-serif-title text-4xl sm:text-5xl text-[#24483F]">
          Meet Dr. Sandeep G.S.S.
        </h1>
        <p className="text-sm sm:text-base text-[#66706B] max-w-2xl mx-auto leading-relaxed">
          Senior consultant dermatologist and dermatosurgeon with 15 years of dedicated clinical expertise in skin, hair, laser, and aesthetic care in Banjara Hills, Hyderabad.
        </p>
      </section>

      {/* Detailed Doctor Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <DoctorCard doctor={doctorSandeep} />
      </section>

      {/* Doctor Qualifications & Experience Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#24483F]/12 rounded-3xl p-8 space-y-8 shadow-sm">
          <div className="border-b border-[#24483F]/10 pb-6">
            <h2 className="font-serif-title text-2xl text-[#24483F]">Medical Background & Credentials</h2>
            <p className="text-xs text-[#66706B] mt-1">Verified qualifications from leading dermatological medical institutions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-[#202522] uppercase tracking-wider">Degrees & Certifications</h3>
              <div className="p-4 bg-[#FAF8F3] rounded-2xl border border-[#24483F]/10 space-y-2">
                <div className="font-semibold text-sm text-[#24483F]">{doctorSandeep.credentials}</div>
                <p className="text-xs text-[#66706B]">Bachelor of Medicine, Bachelor of Surgery (MBBS)</p>
                <p className="text-xs text-[#66706B]">Doctor of Medicine (MD) – Dermatology, Venereology & Leprosy</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-[#202522] uppercase tracking-wider">Clinical Specializations</h3>
              <div className="p-4 bg-[#FAF8F3] rounded-2xl border border-[#24483F]/10 space-y-2">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#202522] font-medium">
                  {doctorSandeep.specializations.map((spec, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]"></span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-[#24483F]/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-xs text-[#66706B]">
              Consultations available Monday through Saturday (11 AM – 8 PM) by prior appointment.
            </div>
            <button
              onClick={() => setModalOpen(true)}
              className="px-8 py-3.5 bg-[#24483F] text-white font-medium text-xs rounded-full hover:bg-[#19332D] shadow-md flex items-center space-x-2"
            >
              <Calendar className="w-4 h-4 text-[#C9A96E]" />
              <span>Book Appointment with Dr. Sandeep</span>
            </button>
          </div>
        </div>
      </section>

      <AppointmentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

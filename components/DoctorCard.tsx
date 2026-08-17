'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Award, Calendar, CheckCircle, Shield, Sparkles, MapPin, Clock } from 'lucide-react';
import { Doctor, clinicInfo } from '@/data/clinicData';
import AppointmentModal from './AppointmentModal';

interface DoctorCardProps {
  doctor: Doctor;
}

export default function DoctorCard({ doctor }: DoctorCardProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="bg-white border border-[#24483F]/12 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-0">
        {/* Left Column: Image */}
        <div className="md:col-span-5 relative min-h-[320px] md:min-h-full bg-[#FAF8F3]">
          <Image
            src={doctor.image}
            alt={doctor.name}
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C362F]/60 via-transparent to-transparent md:hidden" />
          <div className="absolute bottom-4 left-4 right-4 md:hidden text-white">
            <span className="px-3 py-1 bg-[#C9A96E] text-[#1C362F] font-semibold text-[10px] uppercase tracking-wider rounded-full">
              {doctor.experience}
            </span>
          </div>
        </div>

        {/* Right Column: Bio & Specialization */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="hidden md:inline-block px-3 py-1 bg-[#24483F]/10 text-[#24483F] font-semibold text-xs rounded-full">
                {doctor.experience}
              </span>
              <span className="text-xs text-[#C9A96E] font-semibold uppercase tracking-wider flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" />
                Senior Specialist
              </span>
            </div>

            <div>
              <h3 className="font-serif-title text-2xl sm:text-3xl text-[#24483F]">
                {doctor.name}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#66706B] mt-1">
                {doctor.credentials}
              </p>
              <p className="text-xs text-[#C9A96E] font-semibold uppercase tracking-wider mt-0.5">
                {doctor.designation}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-[#66706B] leading-relaxed">
              {doctor.bio}
            </p>

            {/* Specializations list */}
            <div>
              <h4 className="text-xs font-semibold text-[#202522] uppercase tracking-wider mb-2">
                Clinical Expertise & Specializations:
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {doctor.specializations.map((spec, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-[#FAF8F3] border border-[#24483F]/15 text-[#24483F] text-xs rounded-full font-medium"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-4 text-xs text-[#66706B] border-t border-[#24483F]/10 pt-4">
              <div className="flex items-center space-x-1.5">
                <MapPin className="w-4 h-4 text-[#24483F]" />
                <span>Banjara Hills, Hyderabad</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-[#24483F]" />
                <span>Mon – Sat: 11 AM – 8 PM</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => setModalOpen(true)}
              className="flex-1 inline-flex items-center justify-center space-x-2 px-6 py-3 bg-[#24483F] text-white font-medium text-xs rounded-full hover:bg-[#19332D] transition-colors shadow-md"
            >
              <Calendar className="w-4 h-4 text-[#C9A96E]" />
              <span>Book Consultation with Dr. Sandeep</span>
            </button>
            <Link
              href={`/doctors/${doctor.slug}`}
              className="inline-flex items-center justify-center px-6 py-3 bg-[#FAF8F3] border border-[#24483F]/20 text-[#24483F] font-medium text-xs rounded-full hover:bg-[#24483F]/5 transition-colors"
            >
              View Full Doctor Profile
            </Link>
          </div>
        </div>
      </div>

      <AppointmentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

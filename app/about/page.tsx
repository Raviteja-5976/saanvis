'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, Calendar, ShieldCheck, MapPin, Award, CheckCircle2, Heart } from 'lucide-react';
import { clinicInfo, doctorSandeep, galleryData } from '@/data/clinicData';
import Breadcrumbs from '@/components/Breadcrumbs';
import DoctorCard from '@/components/DoctorCard';
import GalleryGrid from '@/components/GalleryGrid';
import AppointmentModal from '@/components/AppointmentModal';

export default function AboutPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-16 py-8">
      {/* Breadcrumb Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'About Clinic' }]} />
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="kicker">ABOUT SAANVI&apos;S CLINIC</span>
            <h1 className="font-serif-title text-4xl sm:text-5xl text-[#24483F] leading-tight">
              Care that begins with understanding you.
            </h1>
            <p className="text-base text-[#66706B] leading-relaxed">
              Saanvi&apos;s Laser, Skin & Hair Clinic was established in Banjara Hills, Hyderabad, with a clear purpose: to deliver calm, evidence-based dermatological care centered on each individual&apos;s skin and hair needs.
            </p>
            <p className="text-sm text-[#66706B] leading-relaxed">
              Under the direct leadership of <strong className="text-[#202522]">{doctorSandeep.name}</strong> ({doctorSandeep.credentials}), our clinic integrates clinical skin diagnosis, advanced laser procedures, hair restoration therapies, and aesthetic dermatosurgery under one roof.
            </p>
            <div className="pt-2 flex items-center space-x-4 text-xs font-semibold text-[#24483F]">
              <span className="flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-[#C9A96E]" />
                <span>15 Years Experience</span>
              </span>
              <span className="flex items-center space-x-1">
                <MapPin className="w-4 h-4 text-[#C9A96E]" />
                <span>Banjara Hills, Hyderabad</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative h-[380px] sm:h-[460px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/images/hero.jpg"
                alt="Saanvi's Clinic Environment"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Philosophy */}
      <section className="bg-white py-16 border-y border-[#24483F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="kicker">CLINICAL PHILOSOPHY</span>
            <h2 className="font-serif-title text-3xl sm:text-4xl text-[#24483F]">
              Our Patient-Centered Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-[#FAF8F3] rounded-3xl border border-[#24483F]/10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#24483F] text-[#C9A96E] flex items-center justify-center font-serif-title text-xl">
                01
              </div>
              <h3 className="font-serif-title text-xl text-[#24483F]">Detailed Diagnosis</h3>
              <p className="text-xs sm:text-sm text-[#66706B] leading-relaxed">
                We believe effective treatment starts with listening. Dr. Sandeep evaluates your lifestyle, skin history, and underlying medical factors before prescribing any care plan.
              </p>
            </div>

            <div className="p-8 bg-[#FAF8F3] rounded-3xl border border-[#24483F]/10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#24483F] text-[#C9A96E] flex items-center justify-center font-serif-title text-xl">
                02
              </div>
              <h3 className="font-serif-title text-xl text-[#24483F]">Ethical Transparency</h3>
              <p className="text-xs sm:text-sm text-[#66706B] leading-relaxed">
                We do not promise miracle solutions or overnight cures. Every treatment plan comes with honest timelines and clear expectations.
              </p>
            </div>

            <div className="p-8 bg-[#FAF8F3] rounded-3xl border border-[#24483F]/10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#24483F] text-[#C9A96E] flex items-center justify-center font-serif-title text-xl">
                03
              </div>
              <h3 className="font-serif-title text-xl text-[#24483F]">Personalized Safety</h3>
              <p className="text-xs sm:text-sm text-[#66706B] leading-relaxed">
                All laser protocols, dermatosurgical procedures, and prescription skin therapies are configured specifically for safety on South Asian skin types.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="kicker">LEAD DERMATOLOGIST</span>
          <h2 className="font-serif-title text-3xl sm:text-4xl text-[#24483F]">
            Meet Dr. Sandeep G.S.S.
          </h2>
        </div>
        <DoctorCard doctor={doctorSandeep} />
      </section>

      {/* Clinic Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="kicker">CLINIC TOUR</span>
          <h2 className="font-serif-title text-3xl text-[#24483F]">
            A Calm, Modern Healthcare Space
          </h2>
        </div>
        <GalleryGrid items={galleryData} />
      </section>

      {/* CTA */}
      <section className="bg-[#24483F] text-white py-16 text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <h2 className="font-serif-title text-3xl text-white">
            Schedule a Consultation with Dr. Sandeep
          </h2>
          <p className="text-sm text-[#E8F0EC]/80">
            Visit Saanvi&apos;s Laser, Skin & Hair Clinic in Banjara Hills, Hyderabad for personalized dermatological evaluation.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="px-8 py-4 bg-[#C9A96E] text-[#1C362F] font-semibold text-sm rounded-full hover:bg-[#b8975c] transition-all shadow-lg"
          >
            Book Your Appointment
          </button>
        </div>
      </section>

      <AppointmentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

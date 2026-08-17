'use client';

import React, { useState } from 'react';
import { reviewsData, doctorSandeep } from '@/data/clinicData';
import Breadcrumbs from '@/components/Breadcrumbs';
import ReviewCard from '@/components/ReviewCard';
import AppointmentModal from '@/components/AppointmentModal';
import { Star, ShieldCheck, Heart, Calendar } from 'lucide-react';

export default function PatientStoriesPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-16 py-8">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Patient Stories' }]} />
      </div>

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="kicker">VERIFIED REVIEWS</span>
        <h1 className="font-serif-title text-4xl sm:text-5xl text-[#24483F]">
          Real experiences from our patients.
        </h1>
        <p className="text-sm sm:text-base text-[#66706B] max-w-2xl mx-auto leading-relaxed">
          Read genuine patient testimonials and Practo-verified reviews regarding clinical consultation with Dr. Sandeep G.S.S. at Saanvi&apos;s Laser, Skin & Hair Clinic.
        </p>
      </section>

      {/* Reviews Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviewsData.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>

      {/* Trust Callout */}
      <section className="bg-white py-12 border-y border-[#24483F]/10">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <ShieldCheck className="w-10 h-10 text-[#C9A96E] mx-auto" />
          <h2 className="font-serif-title text-2xl text-[#24483F]">Ethical Care Guarantee</h2>
          <p className="text-xs sm:text-sm text-[#66706B] leading-relaxed">
            At Saanvi&apos;s Clinic, patient satisfaction stems from thorough consultations, realistic medical expectations, and attentive post-treatment follow-ups.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setModalOpen(true)}
              className="px-8 py-3.5 bg-[#24483F] text-white font-medium text-xs rounded-full hover:bg-[#19332D] shadow-md inline-flex items-center space-x-2"
            >
              <Calendar className="w-4 h-4 text-[#C9A96E]" />
              <span>Book Your Consultation Today</span>
            </button>
          </div>
        </div>
      </section>

      <AppointmentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

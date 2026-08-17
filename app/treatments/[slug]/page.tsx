'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { treatmentsData, doctorSandeep } from '@/data/clinicData';
import Breadcrumbs from '@/components/Breadcrumbs';
import FAQAccordion from '@/components/FAQAccordion';
import AppointmentModal from '@/components/AppointmentModal';
import { Calendar, CheckCircle2, ArrowRight, Shield, Sparkles, User } from 'lucide-react';

export default function TreatmentDetailPage() {
  const params = useParams();
  const slug = params ? (params.slug as string) : '';
  const [modalOpen, setModalOpen] = useState(false);

  const treatment = treatmentsData.find((t) => t.slug === slug);

  if (!treatment) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-serif-title text-3xl text-[#24483F]">Treatment Not Found</h1>
        <p className="text-sm text-[#66706B]">The requested treatment procedure could not be located in our catalog.</p>
        <Link href="/treatments" className="px-6 py-2.5 bg-[#24483F] text-white text-xs rounded-full inline-block">
          Return to Treatments Catalog
        </Link>
      </div>
    );
  }

  const relatedTreatments = treatmentsData
    .filter((t) => t.category === treatment.category && t.id !== treatment.id)
    .slice(0, 3);

  return (
    <div className="space-y-16 py-8">
      {/* Breadcrumb Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Treatments', href: '/treatments' },
            { label: treatment.name },
          ]}
        />
      </div>

      {/* Hero Header Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#24483F]/10 text-[#24483F] font-semibold text-xs rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A96E]" />
              <span>{treatment.categoryLabel}</span>
            </div>

            <h1 className="font-serif-title text-4xl sm:text-5xl text-[#24483F] leading-tight">
              {treatment.name}
            </h1>

            <p className="text-base sm:text-lg text-[#66706B] leading-relaxed">
              {treatment.shortDescription}
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="px-8 py-3.5 bg-[#24483F] text-white font-medium text-xs rounded-full hover:bg-[#19332D] shadow-md flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4 text-[#C9A96E]" />
                <span>Book Consultation for {treatment.name}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-[320px] sm:h-[380px] w-full rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <Image
                src={treatment.image}
                alt={treatment.name}
                fill
                className="object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Detailed Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Overview */}
            <div className="bg-white p-8 rounded-3xl border border-[#24483F]/12 space-y-4">
              <h3 className="font-serif-title text-2xl text-[#24483F]">What is {treatment.name}?</h3>
              <p className="text-sm text-[#66706B] leading-relaxed">
                {treatment.description}
              </p>
            </div>

            {/* Targeted Concerns */}
            <div className="bg-white p-8 rounded-3xl border border-[#24483F]/12 space-y-4">
              <h3 className="font-serif-title text-2xl text-[#24483F]">Concerns Addressed</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {treatment.concernsAddressed.map((concern, idx) => (
                  <div key={idx} className="flex items-center space-x-2.5 p-3 bg-[#FAF8F3] rounded-xl text-xs font-semibold text-[#202522]">
                    <CheckCircle2 className="w-4 h-4 text-[#24483F] shrink-0" />
                    <span>{concern}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Suitability & Approach */}
            <div className="bg-white p-8 rounded-3xl border border-[#24483F]/12 space-y-6">
              <div>
                <h3 className="font-serif-title text-2xl text-[#24483F] mb-3">Who May Benefit?</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#66706B]">
                  {treatment.suitableFor.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-[#C9A96E] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#24483F]/10 pt-6">
                <h3 className="font-serif-title text-2xl text-[#24483F] mb-3">Clinical Treatment Approach</h3>
                <div className="space-y-3">
                  {treatment.approach.map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-[#66706B]">
                      <span className="w-6 h-6 rounded-full bg-[#24483F] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* What to Expect */}
            <div className="bg-[#FAF8F3] p-8 rounded-3xl border border-[#24483F]/12 space-y-3">
              <h3 className="font-serif-title text-2xl text-[#24483F]">What to Expect</h3>
              <p className="text-sm text-[#66706B] leading-relaxed">
                {treatment.whatToExpect}
              </p>
              <div className="p-4 bg-white rounded-xl border border-[#24483F]/10 text-xs text-[#8C948F] italic">
                * Note: Your doctor will assess your individual concern and recommend an appropriate treatment plan during consultation.
              </div>
            </div>

            {/* FAQs */}
            {treatment.faqs && treatment.faqs.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-serif-title text-2xl text-[#24483F]">Treatment FAQs</h3>
                <FAQAccordion items={treatment.faqs} />
              </div>
            )}

          </div>

          {/* Right Sidebar: Doctor Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-[#24483F]/12 shadow-sm space-y-6 sticky top-24">
              <div className="space-y-3 text-center">
                <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-[#C9A96E]">
                  <Image src={doctorSandeep.image} alt={doctorSandeep.name} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-serif-title text-lg text-[#24483F]">{doctorSandeep.name}</h4>
                  <p className="text-[11px] text-[#66706B]">{doctorSandeep.credentials}</p>
                  <p className="text-[10px] text-[#C9A96E] font-semibold uppercase">{doctorSandeep.experience}</p>
                </div>
              </div>

              <div className="text-xs text-[#66706B] leading-relaxed border-t border-[#24483F]/10 pt-4">
                Consult with Dr. Sandeep G.S.S. at Saanvi&apos;s Laser, Skin & Hair Clinic for evidence-based evaluation of {treatment.name}.
              </div>

              <button
                onClick={() => setModalOpen(true)}
                className="w-full py-3 bg-[#24483F] text-white font-medium text-xs rounded-full hover:bg-[#19332D] shadow-md flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4 text-[#C9A96E]" />
                <span>Book Consultation</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Related Treatments */}
      {relatedTreatments.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h3 className="font-serif-title text-2xl text-[#24483F]">Related Treatments</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedTreatments.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl border border-[#24483F]/10 hover-lift space-y-3">
                <span className="text-[10px] font-semibold text-[#C9A96E] uppercase">{item.categoryLabel}</span>
                <h4 className="font-serif-title text-lg text-[#24483F]">{item.name}</h4>
                <p className="text-xs text-[#66706B] line-clamp-2">{item.shortDescription}</p>
                <Link href={`/treatments/${item.slug}`} className="inline-flex items-center space-x-1 text-xs font-semibold text-[#24483F]">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      <AppointmentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} initialConcern={treatment.name} />
    </div>
  );
}

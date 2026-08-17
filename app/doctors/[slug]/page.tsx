'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { doctorSandeep, clinicInfo, treatmentsData } from '@/data/clinicData';
import Breadcrumbs from '@/components/Breadcrumbs';
import AppointmentModal from '@/components/AppointmentModal';
import TreatmentCard from '@/components/TreatmentCard';
import { Calendar, ShieldCheck, MapPin, Clock, Award, CheckCircle2 } from 'lucide-react';

export default function DoctorDetailPage() {
  const params = useParams();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-16 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Specialist', href: '/doctors' },
            { label: doctorSandeep.name },
          ]}
        />
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#24483F]/12 rounded-3xl p-8 sm:p-12 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 relative h-80 sm:h-96 rounded-2xl overflow-hidden bg-[#FAF8F3] border border-[#24483F]/10">
            <Image src={doctorSandeep.image} alt={doctorSandeep.name} fill className="object-cover" />
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#24483F]/10 text-[#24483F] font-semibold text-xs rounded-full">
              <ShieldCheck className="w-4 h-4 text-[#C9A96E]" />
              <span>{doctorSandeep.experience}</span>
            </div>

            <div>
              <h1 className="font-serif-title text-4xl text-[#24483F]">{doctorSandeep.name}</h1>
              <p className="text-sm font-semibold text-[#66706B] mt-1">{doctorSandeep.credentials}</p>
              <p className="text-xs text-[#C9A96E] uppercase tracking-wider font-semibold mt-0.5">{doctorSandeep.designation}</p>
            </div>

            <p className="text-sm text-[#66706B] leading-relaxed">
              {doctorSandeep.bio}
            </p>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#202522] mb-2">Areas of Clinical Specialization</h4>
              <div className="flex flex-wrap gap-2">
                {doctorSandeep.specializations.map((spec, i) => (
                  <span key={i} className="px-3 py-1 bg-[#FAF8F3] border border-[#24483F]/15 text-[#24483F] text-xs rounded-full font-medium">
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="px-8 py-3.5 bg-[#24483F] text-white font-medium text-xs rounded-full hover:bg-[#19332D] shadow-md flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4 text-[#C9A96E]" />
                <span>Book Consultation with Dr. Sandeep</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Treatments Offered */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h3 className="font-serif-title text-2xl text-[#24483F]">Treatments Performed by Dr. Sandeep</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {treatmentsData.slice(0, 6).map((treatment) => (
            <TreatmentCard key={treatment.id} treatment={treatment} />
          ))}
        </div>
      </section>

      <AppointmentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

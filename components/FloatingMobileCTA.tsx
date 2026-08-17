'use client';

import React, { useState } from 'react';
import { Calendar, Phone } from 'lucide-react';
import { clinicInfo } from '@/data/clinicData';
import AppointmentModal from './AppointmentModal';

export default function FloatingMobileCTA() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden p-3 bg-[#FAF8F3]/90 backdrop-blur-md border-t border-[#24483F]/15 shadow-2xl">
        <div className="flex items-center space-x-2 max-w-md mx-auto">
          <a
            href={`tel:${clinicInfo.phoneRaw}`}
            className="flex-1 py-3 px-4 bg-[#E8F0EC] border border-[#24483F]/20 text-[#24483F] font-semibold text-xs rounded-full flex items-center justify-center space-x-1.5 shadow-sm active:scale-95 transition-all"
          >
            <Phone className="w-4 h-4 text-[#24483F]" />
            <span>Call Clinic</span>
          </a>
          <button
            onClick={() => setModalOpen(true)}
            className="flex-[1.5] py-3 px-4 bg-[#24483F] text-white font-semibold text-xs rounded-full flex items-center justify-center space-x-1.5 shadow-md active:scale-95 transition-all"
          >
            <Calendar className="w-4 h-4 text-[#C9A96E]" />
            <span>Book Appointment</span>
          </button>
        </div>
      </div>

      <AppointmentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

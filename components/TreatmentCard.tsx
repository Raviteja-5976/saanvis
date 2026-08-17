'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Treatment } from '@/data/clinicData';

interface TreatmentCardProps {
  treatment: Treatment;
}

export default function TreatmentCard({ treatment }: TreatmentCardProps) {
  return (
    <div className="group bg-white border border-[#24483F]/10 rounded-2xl overflow-hidden hover-lift flex flex-col justify-between h-full transition-all duration-300">
      <div>
        {/* Card Image */}
        <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#FAF8F3]">
          <Image
            src={treatment.image}
            alt={treatment.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 bg-[#FAF8F3]/90 backdrop-blur-md text-[#24483F] font-semibold text-[11px] uppercase tracking-wider rounded-full border border-[#24483F]/10">
              {treatment.categoryLabel}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-serif-title text-xl text-[#202522] group-hover:text-[#24483F] transition-colors mb-2">
            {treatment.name}
          </h3>
          <p className="text-xs text-[#66706B] leading-relaxed line-clamp-3 mb-4">
            {treatment.shortDescription}
          </p>
        </div>
      </div>

      {/* Footer CTA Link */}
      <div className="px-6 pb-6 pt-0">
        <Link
          href={`/treatments/${treatment.slug}`}
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#24483F] group-hover:text-[#C9A96E] transition-colors"
        >
          <span>Explore Treatment</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { Review } from '@/data/clinicData';

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-white border border-[#24483F]/12 rounded-3xl p-6 sm:p-8 hover-lift flex flex-col justify-between h-full space-y-6 relative overflow-hidden">
      {/* Decorative quote icon */}
      <Quote className="w-16 h-16 text-[#24483F]/5 absolute -top-2 -right-2 pointer-events-none" />

      <div className="space-y-4">
        {/* Rating Stars & Treatment Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            {[...Array(review.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#C9A96E] text-[#C9A96E]" />
            ))}
          </div>
          <span className="px-3 py-1 bg-[#24483F]/10 text-[#24483F] font-semibold text-[11px] rounded-full">
            {review.treatmentName}
          </span>
        </div>

        {/* Review Body */}
        <p className="text-xs sm:text-sm text-[#202522] leading-relaxed italic">
          &ldquo;{review.reviewText}&rdquo;
        </p>
      </div>

      {/* Patient info & Source */}
      <div className="pt-4 border-t border-[#24483F]/10 flex items-center justify-between text-xs">
        <div>
          <h4 className="font-semibold text-[#24483F]">{review.patientName}</h4>
          <span className="text-[#8C948F] text-[11px]">{review.date}</span>
        </div>
        <div className="flex items-center space-x-1 text-[#7C9A8E] text-[11px] font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#24483F]" />
          <span>{review.source}</span>
        </div>
      </div>
    </div>
  );
}

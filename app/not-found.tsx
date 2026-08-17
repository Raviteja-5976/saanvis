import React from 'react';
import Link from 'next/link';
import { Sparkles, Home, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-lg space-y-6">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-[#24483F]/10 rounded-full border border-[#24483F]/15">
          <Sparkles className="w-3.5 h-3.5 text-[#C9A96E]" />
          <span className="text-xs font-semibold text-[#24483F] uppercase tracking-widest">
            Page Not Found • 404
          </span>
        </div>

        <h1 className="font-serif-title text-4xl sm:text-5xl text-[#24483F]">
          Looks like you&apos;ve taken a wrong turn.
        </h1>

        <p className="text-sm text-[#66706B] leading-relaxed">
          The page you are looking for might have been moved or does not exist. Let us guide you back to safety.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-6 py-3 bg-[#24483F] text-white font-medium text-xs rounded-full hover:bg-[#19332D] shadow-md flex items-center justify-center space-x-2"
          >
            <Home className="w-4 h-4 text-[#C9A96E]" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/treatments"
            className="px-6 py-3 bg-[#FAF8F3] border border-[#24483F]/20 text-[#24483F] font-medium text-xs rounded-full hover:bg-[#24483F]/5 flex items-center justify-center space-x-1"
          >
            <span>Explore Treatments</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

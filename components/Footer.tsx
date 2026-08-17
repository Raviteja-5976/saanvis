'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, MapPin, Clock, ArrowUpRight, Heart, ShieldCheck } from 'lucide-react';
import { clinicInfo, doctorSandeep } from '@/data/clinicData';

export default function Footer() {
  return (
    <footer className="bg-[#1C362F] text-[#FAF8F3] pt-16 pb-12 border-t border-[#C9A96E]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#FAF8F3]/10">
          
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-white/10 p-1 border border-white/20">
                <Image
                  src={clinicInfo.logo}
                  alt={clinicInfo.name}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif-title text-xl text-white font-semibold">
                  Saanvi&apos;s
                </h3>
                <p className="text-xs text-[#C9A96E] uppercase tracking-wider font-semibold">
                  Laser, Skin & Hair Clinic
                </p>
              </div>
            </div>

            <p className="text-sm text-[#E8F0EC]/80 leading-relaxed max-w-md">
              Specialized clinical dermatology, hair loss management, laser treatments, and aesthetic care in Banjara Hills, Hyderabad. Directed by <strong className="text-white">{doctorSandeep.name}</strong> ({doctorSandeep.credentials}).
            </p>

            <div className="pt-2 flex items-center space-x-2 text-xs text-[#C9A96E]">
              <ShieldCheck className="w-4 h-4 text-[#C9A96E]" />
              <span>Evidence-based clinical care • 15 years experience</span>
            </div>
          </div>

          {/* Col 3: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#C9A96E]">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-[#E8F0EC]/80">
              <li>
                <Link href="/" className="hover:text-[#C9A96E] transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C9A96E] transition-colors">About Clinic</Link>
              </li>
              <li>
                <Link href="/doctors" className="hover:text-[#C9A96E] transition-colors">Dr. Sandeep G.S.S.</Link>
              </li>
              <li>
                <Link href="/treatments" className="hover:text-[#C9A96E] transition-colors">All Treatments</Link>
              </li>
              <li>
                <Link href="/patient-stories" className="hover:text-[#C9A96E] transition-colors">Patient Stories</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#C9A96E] transition-colors">Clinic Gallery</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C9A96E] transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Treatments Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#C9A96E]">
              Treatments
            </h4>
            <ul className="space-y-2 text-sm text-[#E8F0EC]/80">
              <li>
                <Link href="/treatments/acne-treatment" className="hover:text-[#C9A96E] transition-colors">Acne Care</Link>
              </li>
              <li>
                <Link href="/treatments/acne-scar-treatment" className="hover:text-[#C9A96E] transition-colors">Acne Scar Reduction</Link>
              </li>
              <li>
                <Link href="/treatments/pigmentation-treatment" className="hover:text-[#C9A96E] transition-colors">Pigmentation Care</Link>
              </li>
              <li>
                <Link href="/treatments/prp-hair-treatment" className="hover:text-[#C9A96E] transition-colors">PRP Hair Therapy</Link>
              </li>
              <li>
                <Link href="/treatments/laser-hair-removal" className="hover:text-[#C9A96E] transition-colors">Laser Hair Removal</Link>
              </li>
              <li>
                <Link href="/treatments/laser-resurfacing" className="hover:text-[#C9A96E] transition-colors">Laser Resurfacing</Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#C9A96E]">
              Location & Contact
            </h4>
            <div className="space-y-3 text-xs text-[#E8F0EC]/80 leading-relaxed">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#C9A96E] shrink-0 mt-0.5" />
                <span>{clinicInfo.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#C9A96E] shrink-0" />
                <a href={`tel:${clinicInfo.phoneRaw}`} className="hover:text-[#C9A96E] transition-colors font-medium">
                  {clinicInfo.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[#C9A96E] shrink-0" />
                <span>Mon – Sat: 11:00 AM – 8:00 PM</span>
              </div>
              <div className="pt-2">
                <a
                  href={clinicInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-xs text-[#C9A96E] hover:underline"
                >
                  <span>Get Directions on Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Disclaimer & Bottom Row */}
        <div className="pt-8 space-y-4 text-xs text-[#E8F0EC]/60">
          <p className="p-4 bg-[#142621] border border-white/5 rounded-xl leading-relaxed">
            <strong className="text-[#C9A96E]">Medical Disclaimer:</strong> Information provided on this website is intended for general informational purposes only and does not constitute formal medical diagnosis or advice. Treatment suitability, medical regimens, and outcomes vary by individual skin and hair condition. Please consult directly with Dr. Sandeep G.S.S. for a personal medical evaluation.
          </p>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-white/5">
            <p>
              © {new Date().getFullYear()} {clinicInfo.name}. All rights reserved. Banjara Hills, Hyderabad.
              <span className="ml-2 text-[#C9A96E]">| Created by Raviteja</span>
            </p>
            <div className="flex space-x-6 text-xs text-[#E8F0EC]/60">
              <Link href="/privacy" className="hover:text-[#C9A96E]">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-[#C9A96E]">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

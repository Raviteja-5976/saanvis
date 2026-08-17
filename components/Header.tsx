'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Calendar, Phone, MapPin, ChevronRight } from 'lucide-react';
import { clinicInfo } from '@/data/clinicData';
import AppointmentModal from './AppointmentModal';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Treatments', href: '/treatments' },
    { name: 'Dr. Sandeep G.S.S.', href: '/doctors' },
    { name: 'About', href: '/about' },
    { name: 'Patient Stories', href: '/patient-stories' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      {/* Top Banner Strip */}
      <div className="bg-[#24483F] text-[#FAF8F3] py-2 px-4 text-xs font-medium border-b border-[#FAF8F3]/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5 sm:gap-4 text-center sm:text-left">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 text-[#C9A96E]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Banjara Hills, Hyderabad</span>
            </span>
            <span className="hidden md:inline text-[#FAF8F3]/30">•</span>
            <span className="hidden md:inline text-[#FAF8F3]/80">Mon – Sat: 11 AM – 8 PM</span>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href={`tel:${clinicInfo.phoneRaw}`}
              className="flex items-center space-x-1.5 text-[#E8F0EC] hover:text-[#C9A96E] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C9A96E]" />
              <span>{clinicInfo.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Floating Glass Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-header py-3 shadow-sm'
            : 'bg-[#FAF8F3]/90 py-4 border-b border-[#24483F]/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-[#24483F]/5 border border-[#24483F]/10 group-hover:scale-105 transition-transform flex items-center justify-center">
                <Image
                  src={clinicInfo.logo}
                  alt={clinicInfo.name}
                  width={48}
                  height={48}
                  className="object-contain p-1"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif-title text-lg sm:text-xl text-[#24483F] leading-tight font-semibold tracking-tight">
                  Saanvi&apos;s
                </span>
                <span className="text-[10px] sm:text-xs text-[#66706B] uppercase tracking-wider font-semibold">
                  Laser, Skin & Hair Clinic
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm font-medium transition-colors hover:text-[#24483F] ${
                      isActive
                        ? 'text-[#24483F] font-semibold border-b-2 border-[#C9A96E] pb-0.5'
                        : 'text-[#66706B]'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Action Button */}
            <div className="hidden lg:flex items-center">
              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center justify-center space-x-2 px-6 py-2.5 bg-[#24483F] text-[#FAF8F3] text-sm font-medium rounded-full hover:bg-[#19332D] hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4 text-[#C9A96E]" />
                <span>Book Appointment</span>
              </button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex items-center space-x-2 lg:hidden">
              <button
                onClick={() => setModalOpen(true)}
                className="px-3.5 py-1.5 bg-[#24483F] text-white text-xs font-medium rounded-full flex items-center space-x-1"
              >
                <Calendar className="w-3.5 h-3.5 text-[#C9A96E]" />
                <span>Book</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#24483F] hover:bg-[#24483F]/5 rounded-lg transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF8F3] border-b border-[#24483F]/10 px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'bg-[#24483F] text-white'
                    : 'text-[#202522] hover:bg-[#24483F]/5'
                }`}
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 opacity-50" />
              </Link>
            ))}
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setModalOpen(true);
                }}
                className="w-full py-3 bg-[#24483F] text-white font-medium text-sm rounded-xl flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4 text-[#C9A96E]" />
                <span>Book Consultation Now</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Global Appointment Modal */}
      <AppointmentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

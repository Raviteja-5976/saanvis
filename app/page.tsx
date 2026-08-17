'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Calendar,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  Award,
  Users,
  Stethoscope,
  Heart
} from 'lucide-react';
import {
  clinicInfo,
  doctorSandeep,
  treatmentsData,
  reviewsData,
  faqsData,
  galleryData
} from '@/data/clinicData';
import TreatmentCard from '@/components/TreatmentCard';
import DoctorCard from '@/components/DoctorCard';
import ReviewCard from '@/components/ReviewCard';
import GalleryGrid from '@/components/GalleryGrid';
import FAQAccordion from '@/components/FAQAccordion';
import AppointmentModal from '@/components/AppointmentModal';

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const featuredTreatments = treatmentsData.filter((t) => t.featured);

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. HERO SECTION */}
      <section className="relative pt-6 pb-12 sm:pt-12 sm:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-[#24483F]/10 rounded-full border border-[#24483F]/15">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A96E]" />
                <span className="text-xs font-semibold text-[#24483F] uppercase tracking-widest">
                  DERMATOLOGY • SKIN • HAIR • LASER
                </span>
              </div>

              <h1 className="font-serif-title text-4xl sm:text-5xl lg:text-6xl text-[#24483F] leading-[1.1] font-normal">
                Advanced Skin, Hair & Laser Care
              </h1>

              <p className="text-base sm:text-lg text-[#66706B] leading-relaxed max-w-xl font-sans-body">
                Personalized dermatology and aesthetic care designed around your individual skin and hair concerns by <strong className="text-[#202522]">{doctorSandeep.name}</strong> ({doctorSandeep.credentials}).
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={() => setModalOpen(true)}
                  className="px-8 py-4 bg-[#24483F] text-white font-medium text-sm rounded-full hover:bg-[#19332D] transition-all shadow-lg flex items-center justify-center space-x-2 group hover-lift"
                >
                  <Calendar className="w-4 h-4 text-[#C9A96E]" />
                  <span>Book an Appointment</span>
                  <ArrowRight className="w-4 h-4 text-[#C9A96E] group-hover:translate-x-1 transition-transform" />
                </button>
                <Link
                  href="/treatments"
                  className="px-8 py-4 bg-white border border-[#24483F]/20 text-[#24483F] font-medium text-sm rounded-full hover:bg-[#FAF8F3] transition-all flex items-center justify-center space-x-1"
                >
                  <span>Explore Treatments</span>
                </Link>
              </div>

              {/* Floating Glass Info Card */}
              <div className="pt-4">
                <div className="glass-panel-gold p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 max-w-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-[#24483F] text-[#C9A96E] rounded-xl">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-[#202522] uppercase tracking-wider">Location</h4>
                      <p className="text-xs text-[#66706B]">Banjara Hills, Hyderabad</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-[#24483F] text-[#C9A96E] rounded-xl">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-[#202522] uppercase tracking-wider">Hours</h4>
                      <p className="text-xs text-[#66706B]">Mon – Sat: 11 AM – 8 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Hero Image Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative h-[420px] sm:h-[520px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/images/hero.jpg"
                  alt="Saanvi's Laser Skin & Hair Clinic"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C362F]/40 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 backdrop-blur-md rounded-2xl border border-[#24483F]/10 shadow-lg flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-[#24483F] text-white flex items-center justify-center font-bold text-xs">
                      15+
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#24483F]">Years Clinical Experience</p>
                      <p className="text-[11px] text-[#66706B]">Dr. Sandeep G.S.S. • Dermatosurgeon</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-[#24483F]/10 text-[#24483F] text-[11px] font-semibold rounded-full hidden sm:inline-block">
                    Verified Clinic
                  </span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section className="bg-white py-8 border-y border-[#24483F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            
            <div className="p-4 space-y-1">
              <div className="w-10 h-10 mx-auto rounded-full bg-[#24483F]/10 text-[#24483F] flex items-center justify-center mb-2">
                <Stethoscope className="w-5 h-5 text-[#24483F]" />
              </div>
              <h4 className="font-serif-title text-base text-[#24483F]">Dermatology Care</h4>
              <p className="text-xs text-[#66706B]">Clinical skin & hair expertise</p>
            </div>

            <div className="p-4 space-y-1">
              <div className="w-10 h-10 mx-auto rounded-full bg-[#24483F]/10 text-[#24483F] flex items-center justify-center mb-2">
                <Sparkles className="w-5 h-5 text-[#C9A96E]" />
              </div>
              <h4 className="font-serif-title text-base text-[#24483F]">Laser Treatments</h4>
              <p className="text-xs text-[#66706B]">Targeted laser resurfacing & hair removal</p>
            </div>

            <div className="p-4 space-y-1">
              <div className="w-10 h-10 mx-auto rounded-full bg-[#24483F]/10 text-[#24483F] flex items-center justify-center mb-2">
                <Heart className="w-5 h-5 text-[#24483F]" />
              </div>
              <h4 className="font-serif-title text-base text-[#24483F]">Aesthetic Care</h4>
              <p className="text-xs text-[#66706B]">Personalized aesthetic treatments</p>
            </div>

            <div className="p-4 space-y-1">
              <div className="w-10 h-10 mx-auto rounded-full bg-[#24483F]/10 text-[#24483F] flex items-center justify-center mb-2">
                <MapPin className="w-5 h-5 text-[#24483F]" />
              </div>
              <h4 className="font-serif-title text-base text-[#24483F]">Banjara Hills</h4>
              <p className="text-xs text-[#66706B]">Prime location in Hyderabad</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. ABOUT SAANVI'S INTRO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="kicker">ABOUT SAANVI&apos;S CLINIC</span>
            <h2 className="font-serif-title text-3xl sm:text-4xl text-[#24483F]">
              Personalized care for skin, hair and beyond.
            </h2>
            <p className="text-sm sm:text-base text-[#66706B] leading-relaxed">
              Saanvi&apos;s Laser, Skin & Hair Clinic is a premier clinical dermatology and aesthetic care clinic located in Banjara Hills, Hyderabad. Directed by <strong className="text-[#202522]">{doctorSandeep.name}</strong>, our practice focuses on thoughtful diagnosis, evidence-based treatments, and individualized patient care.
            </p>
            <p className="text-sm text-[#66706B] leading-relaxed">
              Our approach is centered on understanding each patient&apos;s unique concerns—whether managing active acne, reducing scars, addressing hair thinning, or undergoing precision laser care.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 text-sm font-semibold text-[#24483F] hover:text-[#C9A96E] transition-colors"
              >
                <span>Discover Saanvi&apos;s Philosophy</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-[360px] sm:h-[420px] w-full rounded-3xl overflow-hidden shadow-xl border border-[#24483F]/10">
              <Image
                src="/images/hero.jpg"
                alt="About Saanvi's Clinic"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C362F]/70 via-transparent to-transparent flex items-end p-6">
                <div className="text-white space-y-1">
                  <h4 className="font-serif-title text-xl">Consultation-First Approach</h4>
                  <p className="text-xs text-[#E8F0EC]/80">Care customized for your skin tone and medical background.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TREATMENT CATEGORIES */}
      <section className="bg-[#F3EFE7] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="kicker">AREAS OF CARE</span>
            <h2 className="font-serif-title text-3xl sm:text-4xl text-[#24483F]">
              Care for every stage of your skin and hair journey.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Card 1: Skin */}
            <div className="bg-white p-8 rounded-3xl border border-[#24483F]/10 hover-lift space-y-4">
              <span className="px-3 py-1 bg-[#24483F]/10 text-[#24483F] font-semibold text-xs rounded-full">
                Skin Care
              </span>
              <h3 className="font-serif-title text-2xl text-[#24483F]">Skin Dermatology</h3>
              <p className="text-xs text-[#66706B]">
                Acne • Acne Scarring • Pigmentation • Melasma • Skin Rejuvenation
              </p>
              <p className="text-sm text-[#66706B] leading-relaxed">
                Evidence-based skin evaluations and targeted clinical plans to manage inflammation, restore skin barrier, and enhance skin clarity.
              </p>
              <Link
                href="/treatments?category=skin"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#24483F] hover:text-[#C9A96E] pt-2"
              >
                <span>Explore Skin Treatments</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Card 2: Hair */}
            <div className="bg-white p-8 rounded-3xl border border-[#24483F]/10 hover-lift space-y-4">
              <span className="px-3 py-1 bg-[#24483F]/10 text-[#24483F] font-semibold text-xs rounded-full">
                Hair Care
              </span>
              <h3 className="font-serif-title text-2xl text-[#24483F]">Hair Restoration</h3>
              <p className="text-xs text-[#66706B]">
                Hair Loss • PRP Hair Therapy • Scalp Care • Hair Rejuvenation
              </p>
              <p className="text-sm text-[#66706B] leading-relaxed">
                Diagnostic trichoscopy and autologous PRP growth factor therapy tailored for hair shedding, pattern thinning, and scalp vitality.
              </p>
              <Link
                href="/treatments?category=hair"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#24483F] hover:text-[#C9A96E] pt-2"
              >
                <span>Explore Hair Treatments</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Card 3: Laser */}
            <div className="bg-white p-8 rounded-3xl border border-[#24483F]/10 hover-lift space-y-4">
              <span className="px-3 py-1 bg-[#24483F]/10 text-[#24483F] font-semibold text-xs rounded-full">
                Laser Care
              </span>
              <h3 className="font-serif-title text-2xl text-[#24483F]">Laser Therapies</h3>
              <p className="text-xs text-[#66706B]">
                Laser Hair Removal • Laser Resurfacing • Photofacials • Tattoo Removal
              </p>
              <p className="text-sm text-[#66706B] leading-relaxed">
                Precision laser technology configured for South Asian skin tones to achieve comfortable hair reduction and texture refinement.
              </p>
              <Link
                href="/treatments?category=laser"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#24483F] hover:text-[#C9A96E] pt-2"
              >
                <span>Explore Laser Care</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Card 4: Aesthetic */}
            <div className="bg-white p-8 rounded-3xl border border-[#24483F]/10 hover-lift space-y-4">
              <span className="px-3 py-1 bg-[#24483F]/10 text-[#24483F] font-semibold text-xs rounded-full">
                Aesthetic & Dermatosurgery
              </span>
              <h3 className="font-serif-title text-2xl text-[#24483F]">Aesthetic & Surgical</h3>
              <p className="text-xs text-[#66706B]">
                Aesthetic Rejuvenation • Dermatosurgery • Wart & Mole Removal
              </p>
              <p className="text-sm text-[#66706B] leading-relaxed">
                Subtle facial harmonization, anti-aging therapies, and hygienic dermatosurgical lesion removal under local anesthesia.
              </p>
              <Link
                href="/treatments?category=aesthetic"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#24483F] hover:text-[#C9A96E] pt-2"
              >
                <span>Explore Aesthetic Care</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 5. FEATURED TREATMENTS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div className="space-y-2">
            <span className="kicker">FEATURED PROCEDURES</span>
            <h2 className="font-serif-title text-3xl sm:text-4xl text-[#24483F]">
              Focused treatments. Thoughtful care.
            </h2>
          </div>
          <Link
            href="/treatments"
            className="inline-flex items-center space-x-1 text-xs font-semibold text-[#24483F] hover:text-[#C9A96E]"
          >
            <span>View All Treatments Catalog</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredTreatments.map((treatment) => (
            <TreatmentCard key={treatment.id} treatment={treatment} />
          ))}
        </div>
      </section>

      {/* 6. DOCTORS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="kicker">OUR SPECIALIST</span>
          <h2 className="font-serif-title text-3xl sm:text-4xl text-[#24483F]">
            Experienced dermatologist. Personalized attention.
          </h2>
        </div>

        <DoctorCard doctor={doctorSandeep} />
      </section>

      {/* 7. WHY SAANVI'S */}
      <section className="bg-white py-16 border-y border-[#24483F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="kicker">OUR COMMITMENT</span>
            <h2 className="font-serif-title text-3xl sm:text-4xl text-[#24483F]">
              A considered approach to skin and hair care.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3 p-6 bg-[#FAF8F3] rounded-2xl border border-[#24483F]/10">
              <div className="w-10 h-10 rounded-xl bg-[#24483F] text-[#C9A96E] flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h4 className="font-serif-title text-lg text-[#24483F]">Personalized Planning</h4>
              <p className="text-xs text-[#66706B] leading-relaxed">
                Recommendations tailored to your unique skin type, hair condition, and medical history.
              </p>
            </div>

            <div className="space-y-3 p-6 bg-[#FAF8F3] rounded-2xl border border-[#24483F]/10">
              <div className="w-10 h-10 rounded-xl bg-[#24483F] text-[#C9A96E] flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-serif-title text-lg text-[#24483F]">Dermatology Expertise</h4>
              <p className="text-xs text-[#66706B] leading-relaxed">
                15 years of clinical expertise across general, pediatric, dermatosurgical, and aesthetic care.
              </p>
            </div>

            <div className="space-y-3 p-6 bg-[#FAF8F3] rounded-2xl border border-[#24483F]/10">
              <div className="w-10 h-10 rounded-xl bg-[#24483F] text-[#C9A96E] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-serif-title text-lg text-[#24483F]">Advanced Laser Care</h4>
              <p className="text-xs text-[#66706B] leading-relaxed">
                Laser solutions configured specifically for safety and efficacy on South Asian skin tones.
              </p>
            </div>

            <div className="space-y-3 p-6 bg-[#FAF8F3] rounded-2xl border border-[#24483F]/10">
              <div className="w-10 h-10 rounded-xl bg-[#24483F] text-[#C9A96E] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-serif-title text-lg text-[#24483F]">Comprehensive Facility</h4>
              <p className="text-xs text-[#66706B] leading-relaxed">
                Skin, hair, laser, and minor dermatosurgery conveniently under one roof in Banjara Hills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PATIENT STORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div className="space-y-2">
            <span className="kicker">PATIENT EXPERIENCES</span>
            <h2 className="font-serif-title text-3xl sm:text-4xl text-[#24483F]">
              Trusted by our patients.
            </h2>
          </div>
          <Link
            href="/patient-stories"
            className="inline-flex items-center space-x-1 text-xs font-semibold text-[#24483F] hover:text-[#C9A96E]"
          >
            <span>Read More Patient Stories</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviewsData.slice(0, 4).map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>

      {/* 9. CLINIC GALLERY SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="kicker">CLINIC SHOWCASE</span>
          <h2 className="font-serif-title text-3xl sm:text-4xl text-[#24483F]">
            Inside Saanvi&apos;s Clinic
          </h2>
          <p className="text-xs sm:text-sm text-[#66706B]">
            A serene, hygienic, and modern medical space designed for your comfort in Banjara Hills.
          </p>
        </div>

        <GalleryGrid items={galleryData} />
      </section>

      {/* 10. FAQ ACCORDION */}
      <section className="bg-[#FAF8F3] py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="kicker">FREQUENTLY ASKED QUESTIONS</span>
          <h2 className="font-serif-title text-3xl text-[#24483F]">
            Common questions about your consultation.
          </h2>
        </div>

        <FAQAccordion items={faqsData} />
      </section>

      {/* 11. LOCATION & CONTACT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#24483F]/15 rounded-3xl p-6 sm:p-10 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="kicker">VISIT SAANVI&apos;S</span>
            <h2 className="font-serif-title text-3xl text-[#24483F]">
              Located in Banjara Hills, Hyderabad
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-[#66706B]">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#24483F] shrink-0 mt-0.5" />
                <span>{clinicInfo.address}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#24483F] shrink-0" />
                <a href={`tel:${clinicInfo.phoneRaw}`} className="font-semibold text-[#202522] hover:text-[#C9A96E]">
                  {clinicInfo.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-[#24483F] shrink-0" />
                <span>{clinicInfo.hours}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={clinicInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#24483F] text-white font-medium text-xs rounded-full hover:bg-[#19332D] text-center"
              >
                Get Google Maps Directions
              </a>
              <button
                onClick={() => setModalOpen(true)}
                className="px-6 py-3 bg-[#FAF8F3] border border-[#24483F]/20 text-[#24483F] font-medium text-xs rounded-full hover:bg-[#24483F]/5 text-center"
              >
                Book Appointment
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 h-72 sm:h-96 rounded-2xl overflow-hidden border border-[#24483F]/10 shadow-inner">
            <iframe
              title="Saanvi's Laser, Skin & Hair Clinic Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.845814529367!2d78.44856!3d17.417089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb974755555555%3A0x123456789abcdef!2sBanjara%20Hills%2C%20Hyderabad!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
            />
          </div>

        </div>
      </section>

      {/* 12. FINAL CTA */}
      <section className="bg-[#24483F] text-[#FAF8F3] py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <Sparkles className="w-8 h-8 text-[#C9A96E] mx-auto" />
          <h2 className="font-serif-title text-3xl sm:text-4xl text-white">
            Your skin deserves thoughtful care.
          </h2>
          <p className="text-sm sm:text-base text-[#E8F0EC]/80 max-w-xl mx-auto">
            Begin with a consultation with Dr. Sandeep G.S.S. and explore a personalized treatment plan tailored to your needs.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => setModalOpen(true)}
              className="px-8 py-4 bg-[#C9A96E] text-[#1C362F] font-semibold text-sm rounded-full hover:bg-[#b8975c] transition-all shadow-lg hover-lift"
            >
              Book an Appointment
            </button>
            <a
              href={`tel:${clinicInfo.phoneRaw}`}
              className="px-8 py-4 bg-white/10 text-white border border-white/20 font-semibold text-sm rounded-full hover:bg-white/20 transition-all"
            >
              Call {clinicInfo.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Modal */}
      <AppointmentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

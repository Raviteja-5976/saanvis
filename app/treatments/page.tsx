'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Sparkles, Search, Calendar } from 'lucide-react';
import { treatmentsData } from '@/data/clinicData';
import Breadcrumbs from '@/components/Breadcrumbs';
import TreatmentCard from '@/components/TreatmentCard';
import AppointmentModal from '@/components/AppointmentModal';

function TreatmentsContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams ? searchParams.get('category') || 'all' : 'all';

  const [activeCategory, setActiveCategory] = useState<string>(initialCat);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [modalOpen, setModalOpen] = useState(false);

  const categories = [
    { id: 'all', label: 'All Treatments' },
    { id: 'skin', label: 'Skin Care' },
    { id: 'hair', label: 'Hair Care' },
    { id: 'laser', label: 'Laser Care' },
    { id: 'aesthetic', label: 'Aesthetic & Dermatosurgery' },
  ];

  const filteredTreatments = useMemo(() => {
    return treatmentsData.filter((treatment) => {
      const matchesCategory = activeCategory === 'all' || treatment.category === activeCategory;
      const matchesSearch =
        treatment.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        treatment.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="space-y-12 py-8">
      {/* Breadcrumb Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Treatments Directory' }]} />
      </div>

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="kicker">CLINICAL PROCEDURES CATALOG</span>
        <h1 className="font-serif-title text-4xl sm:text-5xl text-[#24483F]">
          Treatments designed around your concerns.
        </h1>
        <p className="text-sm sm:text-base text-[#66706B] max-w-2xl mx-auto leading-relaxed">
          Comprehensive clinical skin care, laser procedures, hair restoration, and dermatosurgery conducted under the guidance of Dr. Sandeep G.S.S.
        </p>
      </section>

      {/* Filter & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 sm:p-6 rounded-3xl border border-[#24483F]/12 shadow-sm">
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#24483F] text-white shadow-sm'
                    : 'bg-[#FAF8F3] border border-[#24483F]/10 text-[#66706B] hover:text-[#24483F] hover:bg-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#8C948F] absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search treatment name..."
              className="w-full pl-10 pr-4 py-2 bg-[#FAF8F3] border border-[#24483F]/15 rounded-full text-xs text-[#202522] focus:outline-none focus:border-[#24483F]"
            />
          </div>
        </div>

        {/* Treatment Cards Grid */}
        {filteredTreatments.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTreatments.map((treatment) => (
              <TreatmentCard key={treatment.id} treatment={treatment} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#24483F]/10 space-y-3">
            <h3 className="font-serif-title text-xl text-[#24483F]">No treatments match your search</h3>
            <p className="text-xs text-[#66706B]">Try clearing your search terms or selecting another category.</p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2 bg-[#24483F] text-[#FAF8F3] text-xs font-medium rounded-full"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Booking Prompt */}
      <section className="bg-[#FAF8F3] py-12 border-t border-[#24483F]/10 text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-4">
          <h3 className="font-serif-title text-2xl text-[#24483F]">
            Unsure which treatment is right for your skin?
          </h3>
          <p className="text-xs sm:text-sm text-[#66706B]">
            Schedule an in-person consultation with Dr. Sandeep G.S.S. for a personal diagnostic skin and scalp evaluation.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="px-6 py-3 bg-[#24483F] text-white font-medium text-xs rounded-full hover:bg-[#19332D] shadow-md inline-flex items-center space-x-2"
          >
            <Calendar className="w-4 h-4 text-[#C9A96E]" />
            <span>Book Consultation</span>
          </button>
        </div>
      </section>

      <AppointmentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

export default function TreatmentsPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-xs text-[#66706B]">Loading treatment directory...</div>}>
      <TreatmentsContent />
    </Suspense>
  );
}

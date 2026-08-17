'use client';

import React from 'react';
import { galleryData } from '@/data/clinicData';
import Breadcrumbs from '@/components/Breadcrumbs';
import GalleryGrid from '@/components/GalleryGrid';

export default function GalleryPage() {
  return (
    <div className="space-y-16 py-8">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Clinic Gallery' }]} />
      </div>

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="kicker">CLINICAL ENVIRONMENTS</span>
        <h1 className="font-serif-title text-4xl sm:text-5xl text-[#24483F]">
          Saanvi&apos;s Clinic Gallery
        </h1>
        <p className="text-sm sm:text-base text-[#66706B] max-w-2xl mx-auto leading-relaxed">
          Explore our modern facility in Banjara Hills, Hyderabad, including private consultation rooms, laser procedure suites, and advanced clinical equipment.
        </p>
      </section>

      {/* Filterable Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GalleryGrid items={galleryData} />
      </section>
    </div>
  );
}

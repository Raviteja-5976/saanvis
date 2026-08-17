'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { GalleryItem } from '@/data/clinicData';
import { Maximize2, X, Sparkles } from 'lucide-react';

interface GalleryGridProps {
  items: GalleryItem[];
}

export default function GalleryGrid({ items }: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Showcase' },
    { id: 'clinic', label: 'Clinic Interior' },
    { id: 'doctor', label: 'Doctor & Care' },
    { id: 'treatment', label: 'Treatment Rooms' },
    { id: 'technology', label: 'Clinical Equipment' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === cat.id
                ? 'bg-[#24483F] text-white shadow-sm'
                : 'bg-white border border-[#24483F]/15 text-[#66706B] hover:text-[#24483F] hover:bg-[#FAF8F3]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveImage(item)}
            className="group relative bg-white border border-[#24483F]/10 rounded-2xl overflow-hidden cursor-pointer hover-lift shadow-sm"
          >
            <div className="relative h-64 w-full">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C362F]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div className="text-white space-y-1">
                  <span className="px-2.5 py-0.5 bg-[#C9A96E] text-[#1C362F] font-semibold text-[10px] uppercase rounded-full">
                    {item.categoryLabel}
                  </span>
                  <h4 className="font-serif-title text-base">{item.title}</h4>
                  <p className="text-xs text-[#E8F0EC]/80 line-clamp-1">{item.caption}</p>
                </div>
              </div>
              <div className="absolute top-3 right-3 p-2 bg-[#FAF8F3]/80 backdrop-blur-md rounded-full text-[#24483F] opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>
            <div className="p-4 sm:hidden">
              <h4 className="font-serif-title text-base text-[#24483F]">{item.title}</h4>
              <p className="text-xs text-[#66706B] mt-0.5">{item.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#14231E]/80 backdrop-blur-md">
          <div className="relative max-w-4xl w-full bg-[#FAF8F3] border border-[#24483F]/20 rounded-3xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 p-2 bg-[#24483F] text-white rounded-full hover:bg-[#19332D] transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative h-80 sm:h-[450px] w-full">
              <Image
                src={activeImage.image}
                alt={activeImage.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6 bg-white space-y-2">
              <div className="inline-block px-3 py-1 bg-[#24483F]/10 text-[#24483F] font-semibold text-xs rounded-full">
                {activeImage.categoryLabel}
              </div>
              <h3 className="font-serif-title text-2xl text-[#24483F]">{activeImage.title}</h3>
              <p className="text-sm text-[#66706B] leading-relaxed">{activeImage.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

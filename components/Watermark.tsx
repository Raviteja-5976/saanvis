'use client';

import React from 'react';

/**
 * WATERMARK CONFIGURATION
 * To remove or disable the watermark in the future, simply set `SHOW_WATERMARK = false` below.
 */
export const SHOW_WATERMARK = true;

export default function Watermark() {
  if (!SHOW_WATERMARK) return null;

  return (
    <aside
      aria-label="Creator Attribution"
      className="fixed bottom-4 right-4 z-40 pointer-events-auto"
    >
      <div className="flex items-center space-x-1.5 px-3 py-1.5 bg-[#1C362F]/85 backdrop-blur-md text-[#FAF8F3] text-[11px] font-medium rounded-full border border-[#C9A96E]/30 shadow-lg hover:opacity-100 transition-all opacity-80 group">
        <span className="text-[#C9A96E] font-semibold">Created by</span>
        <span className="text-white font-semibold">Raviteja</span>
      </div>
    </aside>
  );
}

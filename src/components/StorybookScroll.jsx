import React from 'react';

/**
 * Shared gilded parchment scroll card used across Lesson Introduction slides,
 * Geometric Tool sandboxes, Mastery puzzles, and Chapter Assessments.
 */
export default function StorybookScroll({
  title,
  badge,
  children,
  className = '',
  contentClassName = '',
  compact = false,
}) {
  return (
    <div className={`relative ${title ? 'pt-3.5' : ''} ${className}`}>
      {/* Sleek Gilded Top Crest Plaque (when a title is provided) */}
      {title && (
        <div className="relative z-20 flex justify-center -mb-4 pointer-events-none">
          <div className="inline-flex items-center gap-2 px-5 py-1 rounded-full bg-gradient-to-b from-[#FFFDF7] via-[#FDECC8] to-[#F4D59B] border-[2.5px] border-[#8B5A2B] shadow-[0_4px_10px_rgba(69,26,3,0.22),inset_0_1px_0_rgba(255,255,255,0.9)]">
            <span className="w-2 h-2 rounded-full bg-gradient-to-b from-[#FDE047] to-[#B45309] border border-[#78350F]" />
            <span className="text-[#0F2B66] font-black text-xs sm:text-sm tracking-tight">
              {title}
            </span>
            <span className="w-2 h-2 rounded-full bg-gradient-to-b from-[#FDE047] to-[#B45309] border border-[#78350F]" />
          </div>
        </div>
      )}

      {/* Main Gilded Aged-Cream Parchment Canvas */}
      <div
        className={`storybook-parchment relative overflow-hidden rounded-[26px] ${
          compact ? 'px-4 sm:px-6 py-4 sm:py-5' : 'px-5 sm:px-7 py-5 sm:py-6'
        } ${title ? 'pt-6 sm:pt-7' : ''} ${contentClassName}`}
      >
        {/* Delicate Double-Lined Golden Inner Frame */}
        <div
          className="pointer-events-none absolute inset-[7px] rounded-[20px] border border-[#DFC085]/85"
          aria-hidden="true"
        />

        {/* Subtle Corner Ornamental Rivets */}
        <span
          className="pointer-events-none absolute top-3 left-3 w-2 h-2 rounded-full bg-[#D9B06A]/70 border border-[#A67638]/55"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-3 right-3 w-2 h-2 rounded-full bg-[#D9B06A]/70 border border-[#A67638]/55"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-3 left-3 w-2 h-2 rounded-full bg-[#D9B06A]/70 border border-[#A67638]/55"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-3 right-3 w-2 h-2 rounded-full bg-[#D9B06A]/70 border border-[#A67638]/55"
          aria-hidden="true"
        />

        {badge && (
          <div className="relative z-10 flex justify-end mb-2.5">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[#6B370B] bg-gradient-to-b from-[#FEF08A] to-[#F5C557] px-3 py-0.5 rounded-full border border-[#B47A2A] shadow-xs">
              {badge}
            </span>
          </div>
        )}

        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}

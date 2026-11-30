'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  ArrowUpRight,
  CheckCircle2,
  Palette,
  Code2,
  Globe,
  Database,
  Layers,
  Terminal,
  Cpu,
} from 'lucide-react';

const ICON_MAP: Record<string, any> = {
  Palette,
  Code2,
  Globe,
  Database,
  Layers,
  Terminal,
  Cpu,
};

export interface InternshipTrack {
  title: string;
  slug: string;
  type: string;
  stipendNote: string;
  iconName?: string;
  focus: string;
  description: string;
  highlights: string[];
}

export function InternshipCard({ intern }: { intern: InternshipTrack }) {
  const [isOpen, setIsOpen] = useState(false);
  const Icon = (intern.iconName && ICON_MAP[intern.iconName]) || Code2;

  return (
    <div className="bg-white border border-[#E2E6EB] hover:border-[#5227FF]/40 rounded-2xl p-6 sm:p-7 transition-all duration-200 hover:shadow-md">
      {/* Primary Clean Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#5227FF]/10 text-[#5227FF] flex items-center justify-center shrink-0 mt-0.5">
            <Icon className="w-5 h-5" />
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-lg sm:text-xl font-heading font-bold text-[#17191B]">
                {intern.title}
              </h3>
              <span className="text-[11px] font-mono bg-amber-50 text-amber-800 border border-amber-200/80 px-2.5 py-0.5 rounded-full font-semibold">
                Unpaid Mentorship
              </span>
            </div>

            <p className="text-xs font-mono text-[#5227FF] font-medium tracking-tight">
              {intern.focus}
            </p>

            <p className="text-xs text-[#64748B]">
              {intern.stipendNote}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 shrink-0 self-start lg:self-center pt-2 lg:pt-0">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#5A626A] hover:text-[#17191B] bg-[#F5F7FA] hover:bg-[#EAEFF5] rounded-full transition-colors cursor-pointer"
            aria-expanded={isOpen}
          >
            <span>{isOpen ? 'Less Details' : 'More Details'}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          <Link
            href={`/careers/${intern.slug}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#5227FF] hover:text-[#4318FF] hover:bg-[#5227FF]/5 rounded-full transition-colors"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            href={`/careers/apply?role=${encodeURIComponent(intern.title)}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#5227FF] hover:bg-[#4318FF] text-white text-xs font-bold uppercase tracking-wider rounded-full whitespace-nowrap transition-all shadow-sm hover:shadow-md"
          >
            <span>Apply</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Accordion Expandable Details */}
      {isOpen && (
        <div className="mt-5 pt-5 border-t border-[#F1F3F5] space-y-4 text-xs animate-in fade-in slide-in-from-top-2 duration-200">
          <div>
            <p className="text-xs uppercase font-mono tracking-widest text-[#5A626A] font-semibold mb-1">
              Curriculum &amp; Practical Mentorship
            </p>
            <p className="text-sm text-[#475569] font-normal leading-relaxed">
              {intern.description}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase font-mono tracking-widest text-[#5A626A] font-semibold mb-2">
              Key Focus &amp; Practical Highlights
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 text-[#334155]">
              {intern.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2 bg-[#F8F9FA] p-2.5 rounded-lg border border-[#E2E6EB]/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="leading-snug">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default InternshipCard;

import { useState } from 'react';
import { ArrowRight, Scale } from 'lucide-react';
import { FIRM_INFO } from '../data/legalData';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="border-b border-[#E4E2DC] bg-[#FAFAF8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        {/* Asymmetric 2-column split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#8C6239] mb-4">
                Dhaka Legal Chambers · Dhanmondi R/A
              </p>

              <h1 className="font-serif text-[clamp(2.35rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-[#141918] max-w-2xl">
                Principled Counsel and Decisive Advocacy
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.65] text-[#4A504D] max-w-[62ch]">
                Led by <strong className="font-semibold text-[#141918]">{FIRM_INFO.advocateName} ({FIRM_INFO.credentials})</strong>,{' '}
                {FIRM_INFO.roleTitle}, Bichar Law Firm delivers thorough legal advice, careful deed
                and contract vetting, and dedicated courtroom representation for individuals,
                families, and enterprises across Dhaka.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#FAFAF8] bg-[#141918] hover:bg-[#262E2C] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6239] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF8]"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#practice-areas"
                  className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#141918] border-b border-[#141918]/30 hover:border-[#8C6239] hover:text-[#8C6239] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6239]"
                >
                  Explore Practice Areas
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E4E2DC] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-[13px] text-[#5C625F]">
              <span>58, Satmosjid Road, Dhanmondi R/A, Dhaka-1209</span>
              <span aria-hidden="true">·</span>
              <a
                href={FIRM_INFO.phoneHref}
                className="font-medium text-[#141918] hover:text-[#8C6239] transition-colors tabular-nums"
              >
                {FIRM_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Column: Chambers Imagery */}
          <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] rounded-md overflow-hidden border border-[#E4E2DC] bg-[#ECEAE4]">
            {!imageError ? (
              <img
                src="/src/assets/images/hero_law_chambers_1796669296999.jpg"
                alt="Bichar Law Firm walnut legal library and consultation desk in warm natural daylight"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full lg:h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFECE6] to-[#E2DDD4]">
                <Scale className="w-10 h-10 text-[#8C6239] mb-3" />
                <p className="font-serif text-xl font-semibold text-[#141918]">
                  {FIRM_INFO.firmName}
                </p>
                <p className="text-sm text-[#5C625F] mt-1">
                  Dhanmondi Chambers · Dhaka-1209
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Full-width 4-column Practice Bar below hero split */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E4E2DC] rounded-md bg-[#F3F2EE]/60 divide-y sm:divide-y-0 sm:divide-x divide-[#E4E2DC]">
          <div className="p-5 sm:p-6">
            <p className="text-xs text-[#5C625F]">Principal Counsel</p>
            <p className="mt-1.5 text-sm font-semibold text-[#141918]">
              {FIRM_INFO.advocateName}, {FIRM_INFO.credentials}
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs text-[#5C625F]">Designation</p>
            <p className="mt-1.5 text-sm font-semibold text-[#141918]">
              {FIRM_INFO.roleTitle}
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs text-[#5C625F]">Chambers Hours</p>
            <p className="mt-1.5 text-sm font-semibold text-[#141918] tabular-nums">
              Sat–Thu, 10:00 AM – 8:00 PM
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs text-[#5C6239] font-medium">Direct Line</p>
            <a
              href={FIRM_INFO.phoneHref}
              className="mt-1.5 inline-block text-sm font-semibold text-[#141918] hover:text-[#8C6239] transition-colors tabular-nums"
            >
              {FIRM_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

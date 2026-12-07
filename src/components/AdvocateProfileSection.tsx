import { useState } from 'react';
import { User } from 'lucide-react';
import { ADVISORY_PROCESS, FIRM_INFO } from '../data/legalData';

interface AdvocateProfileSectionProps {
  onBookClick: () => void;
}

export function AdvocateProfileSection({ onBookClick }: AdvocateProfileSectionProps) {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section id="advocate" className="py-16 lg:py-24 border-b border-[#E4E2DC] bg-[#F3F2EE]/55">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Principal Advocate Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] w-full rounded-md overflow-hidden border border-[#E4E2DC] bg-[#E6E3DC]">
              {!portraitError ? (
                <img
                  src="/src/assets/images/advocate_portrait_1796669296868.jpg"
                  alt="Advocate Sourav Das, LLB, LLM seated in legal chambers"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <User className="w-12 h-12 text-[#8C6239] mb-3" />
                  <p className="font-serif text-xl font-semibold text-[#141918]">
                    {FIRM_INFO.advocateName}
                  </p>
                  <p className="text-sm text-[#5C625F] mt-1">{FIRM_INFO.credentials}</p>
                </div>
              )}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C625F]">
              <span>{FIRM_INFO.advocateName}, {FIRM_INFO.credentials}</span>
              <span>{FIRM_INFO.roleTitle}</span>
            </div>
          </div>

          {/* Bio & Approach */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[#8C6239] mb-2">
              Principal Advocate & Legal Adviser
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#141918]">
              {FIRM_INFO.advocateName}, {FIRM_INFO.credentials}
            </h2>
            <p className="mt-2 text-sm text-[#5C625F]">
              {FIRM_INFO.roleTitle} · {FIRM_INFO.firmName}
            </p>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-[1.7] text-[#4A504D] max-w-[65ch]">
              <p>
                Advocate Sourav Das holds both Bachelor of Laws (LLB) and Master of Laws (LLM)
                degrees and leads Bichar Law Firm in Dhanmondi, Dhaka. His practice bridges
                trial advocacy and preventive legal advisory—helping clients resolve active disputes
                while safeguarding commercial and property interests before conflicts arise.
              </p>
              <p>
                Every consultation is conducted with strict confidentiality, plain-spoken legal
                analysis, and realistic assessment of timelines, statutory remedies, and litigation
                costs—ensuring clients can make informed decisions with clarity.
              </p>
            </div>

            {/* Key Practice Credentials Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 border border-[#E4E2DC] rounded-md bg-[#FAFAF8] divide-y sm:divide-y-0 sm:divide-x divide-[#E4E2DC]">
              <div className="p-5">
                <p className="text-xs text-[#5C625F]">Academic Standing</p>
                <p className="mt-1 text-sm font-semibold text-[#141918]">LLB & LLM</p>
              </div>
              <div className="p-5">
                <p className="text-xs text-[#5C625F]">Core Focus</p>
                <p className="mt-1 text-sm font-semibold text-[#141918]">
                  Litigation & Legal Advisory
                </p>
              </div>
              <div className="p-5">
                <p className="text-xs text-[#5C625F]">Client Standard</p>
                <p className="mt-1 text-sm font-semibold text-[#141918]">
                  Confidential & Transparent
                </p>
              </div>
            </div>

            {/* 3-Step Advisory Process */}
            <div id="process" className="mt-12 pt-10 border-t border-[#E4E2DC]">
              <p className="text-xs font-medium tracking-wide text-[#8C6239] mb-2">
                How We Advise Clients
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141918]">
                A Structured Path From First Consultation to Resolution
              </h3>

              <div className="mt-6 space-y-6">
                {ADVISORY_PROCESS.map((item) => (
                  <div
                    key={item.step}
                    className="pb-6 border-b border-[#E4E2DC] last:border-b-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                  >
                    <div className="sm:col-span-4">
                      <span className="text-xs font-medium text-[#8C6239] tabular-nums">
                        {item.step}
                      </span>
                      <h4 className="mt-0.5 text-base font-semibold text-[#141918]">
                        {item.title}
                      </h4>
                    </div>
                    <p className="sm:col-span-8 text-sm sm:text-[15px] leading-relaxed text-[#4A504D]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#FAFAF8] bg-[#141918] hover:bg-[#262E2C] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6239]"
                >
                  Schedule Your Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

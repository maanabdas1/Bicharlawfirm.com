import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  PRACTICE_AREAS,
  PRACTICE_CATEGORIES,
  type PracticeArea,
  type PracticeCategory,
} from '../data/legalData';

interface PracticeAreasSectionProps {
  onSelectServiceForBooking: (serviceId: string) => void;
}

export function PracticeAreasSection({
  onSelectServiceForBooking,
}: PracticeAreasSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PracticeCategory>('All Services');
  const [expandedId, setExpandedId] = useState<string>(PRACTICE_AREAS[0].id);

  const filteredAreas =
    activeCategory === 'All Services'
      ? PRACTICE_AREAS
      : PRACTICE_AREAS.filter((area) => area.category === activeCategory);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="practice-areas" className="py-16 lg:py-24 border-b border-[#E4E2DC] bg-[#FAFAF8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E4E2DC]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#8C6239] mb-2">
              Areas of Legal Practice
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#141918]">
              Focused Representation Across Civil, Corporate, and Personal Law
            </h2>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#4A504D]">
              Select any practice area below to inspect the specific legal proceedings handled,
              forums covered, and recommended documents to bring to your initial consultation.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter legal practice areas"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F3F2EE] border border-[#E4E2DC] rounded-md self-start lg:self-auto"
          >
            {PRACTICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6239] ${
                    isActive
                      ? 'bg-[#141918] text-[#FAFAF8]'
                      : 'text-[#4A504D] hover:text-[#141918]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Grid of Practice Areas */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAreas.map((area: PracticeArea, index: number) => {
            const isExpanded = expandedId === area.id;
            // Make first item span full width on medium+ when showing all 6 to create editorial hierarchy
            const isFeatured = activeCategory === 'All Services' && index === 0;

            return (
              <article
                key={area.id}
                className={`border border-[#E4E2DC] rounded-md bg-[#FAFAF8] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-150 hover:border-[#C9C5BB] ${
                  isFeatured ? 'md:col-span-2 bg-[#F3F2EE]/45' : ''
                }`}
              >
                <div>
                  {/* Clean unboxed metadata with typographic separator */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C625F]">
                    <div className="flex items-center gap-2">
                      <span>{area.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{area.forum}</span>
                    </div>
                    <span className="tabular-nums">Consultation: {area.consultationDuration}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl sm:text-[26px] font-semibold text-[#141918] leading-snug">
                    {area.number} {area.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.65] text-[#4A504D] max-w-[68ch]">
                    {area.summary}
                  </p>

                  {/* Expandable Legal Scope & Document Checklist */}
                  {isExpanded && (
                    <div className="mt-6 pt-6 border-t border-[#E4E2DC] grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-xs font-semibold text-[#141918] tracking-wide mb-2.5">
                          Matters Handled
                        </h4>
                        <ul className="space-y-2 text-sm text-[#4A504D]">
                          {area.mattersCovered.map((matter) => (
                            <li key={matter} className="flex items-start gap-2.5">
                              <span className="text-[#8C6239] mt-1 text-xs" aria-hidden="true">
                                —
                              </span>
                              <span>{matter}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold text-[#141918] tracking-wide mb-2.5">
                          Recommended Documents
                        </h4>
                        <ul className="space-y-2 text-sm text-[#4A504D]">
                          {area.documentsToBring.map((doc) => (
                            <li key={doc} className="flex items-start gap-2.5">
                              <span className="text-[#8C6239] mt-1 text-xs" aria-hidden="true">
                                —
                              </span>
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-5 border-t border-[#E4E2DC] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => toggleExpand(area.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 py-1.5 text-xs font-medium text-[#4A504D] hover:text-[#141918] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6239] rounded-sm"
                  >
                    <span>{isExpanded ? 'Hide Scope & Documents' : 'View Scope & Documents'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForBooking(area.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#141918] bg-[#F3F2EE] hover:bg-[#141918] hover:text-[#FAFAF8] border border-[#E4E2DC] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6239]"
                  >
                    <span>Consult on This Matter</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

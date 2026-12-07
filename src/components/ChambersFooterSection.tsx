import { useState } from 'react';
import { Building2, Check, Copy, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { FIRM_INFO } from '../data/legalData';

export function ChambersFooterSection() {
  const [imageError, setImageError] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(FIRM_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <>
      {/* Chambers Location & Direct Contact */}
      <section id="chambers" className="py-16 lg:py-24 bg-[#F3F2EE]/55 border-b border-[#E4E2DC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Chambers Architectural Visual */}
            <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] rounded-md overflow-hidden border border-[#E4E2DC] bg-[#E6E3DC]">
              {!imageError ? (
                <img
                  src="/src/assets/images/dhaka_chambers_interior_1796669298610.jpg"
                  alt="Consultation conference room at Bichar Law Firm in Dhanmondi, Dhaka"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <Building2 className="w-10 h-10 text-[#8C6239] mb-3" />
                  <p className="font-serif text-xl font-semibold text-[#141918]">
                    Dhanmondi Chambers
                  </p>
                  <p className="text-sm text-[#5C625F] mt-1">{FIRM_INFO.address}</p>
                </div>
              )}
            </div>

            {/* Chambers Contact Grid */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#8C6239] mb-2">
                  Chambers Location & Hours
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#141918]">
                  Visit Our Dhanmondi Office
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4A504D]">
                  Situated on Satmosjid Road in Dhanmondi Residential Area, our chambers welcome
                  scheduled client visits Saturday through Thursday.
                </p>

                <dl className="mt-8 border-t border-[#E4E2DC] divide-y divide-[#E4E2DC]">
                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <dt className="text-xs text-[#5C625F] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#8C6239]" />
                        <span>Chambers Address</span>
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#141918]">
                        {FIRM_INFO.address}
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#141918] bg-[#FAFAF8] border border-[#E4E2DC] hover:border-[#8C6239] rounded-md transition-colors self-start sm:self-center whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#8C6239]" />
                          <span>Address Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#5C625F]" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <dt className="text-xs text-[#5C625F] flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#8C6239]" />
                        <span>Telephone</span>
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={FIRM_INFO.phoneHref}
                          className="text-sm font-semibold text-[#141918] hover:text-[#8C6239] transition-colors tabular-nums"
                        >
                          {FIRM_INFO.phoneDisplay}
                        </a>
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs text-[#5C625F] flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#8C6239]" />
                        <span>Email</span>
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={FIRM_INFO.emailHref}
                          className="text-sm font-semibold text-[#141918] hover:text-[#8C6239] transition-colors"
                        >
                          {FIRM_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <dt className="text-xs text-[#5C625F]">Visiting Hours</dt>
                      <dd className="mt-1 text-sm font-medium text-[#141918] tabular-nums">
                        {FIRM_INFO.hoursSummary}
                      </dd>
                      <dd className="text-xs text-[#5C625F] mt-0.5">{FIRM_INFO.weekendNote}</dd>
                    </div>

                    <div>
                      <dt className="text-xs text-[#5C625F] flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-[#8C6239]" />
                        <span>Website</span>
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#141918]">
                        {FIRM_INFO.website}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#FAFAF8] py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E4E2DC]">
            <div>
              <p className="font-serif text-xl font-semibold text-[#141918]">
                {FIRM_INFO.firmName}
              </p>
              <p className="mt-1 text-xs sm:text-[13px] text-[#5C625F]">
                {FIRM_INFO.advocateName}, {FIRM_INFO.credentials} · {FIRM_INFO.roleTitle}
              </p>
            </div>

            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-[#4A504D]"
            >
              <a href="#practice-areas" className="hover:text-[#141918] transition-colors">
                Practice Areas
              </a>
              <a href="#advocate" className="hover:text-[#141918] transition-colors">
                Advocate
              </a>
              <a href="#process" className="hover:text-[#141918] transition-colors">
                Process
              </a>
              <a href="#consultation" className="hover:text-[#141918] transition-colors">
                Book Consultation
              </a>
              <a href="#chambers" className="hover:text-[#141918] transition-colors">
                Chambers
              </a>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#5C625F] leading-relaxed">
            <p className="max-w-2xl">
              Information on this website is provided for general guidance and scheduling initial
              consultations. Submitting a consultation request does not create an advocate-client
              relationship until formal engagement terms are agreed.
            </p>
            <p className="whitespace-nowrap shrink-0 tabular-nums">
              © {new Date().getFullYear()} {FIRM_INFO.firmName}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

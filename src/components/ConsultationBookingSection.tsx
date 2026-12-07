import { type FormEvent, useEffect, useMemo, useState } from 'react';
import { Calendar, Check, Clock, Mail, MapPin, Phone, Video } from 'lucide-react';
import {
  CONSULTATION_MODES,
  FIRM_INFO,
  getUpcomingWorkingDays,
  PRACTICE_AREAS,
  TIME_SLOTS,
  type ConsultationMode,
} from '../data/legalData';

interface ConsultationBookingSectionProps {
  selectedServiceId: string;
  onServiceChange: (serviceId: string) => void;
}

interface BookingConfirmation {
  referenceId: string;
  mode: ConsultationMode;
  serviceTitle: string;
  dateIso: string;
  dateFormatted: string;
  timeSlot: string;
  fullName: string;
  phone: string;
  email: string;
  matterSummary: string;
  isUrgent: boolean;
}

function formatReadableDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function isFridayIso(isoDate: string): boolean {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return false;
  return new Date(year, month - 1, day).getDay() === 5;
}

function buildIcsDownload(booking: BookingConfirmation) {
  const [year, month, day] = booking.dateIso.split('-').map(Number);
  const match = booking.timeSlot.match(/(\d+):(\d+)\s*(AM|PM)/i);
  let hour = 10;
  let minute = 30;
  if (match) {
    hour = parseInt(match[1], 10);
    minute = parseInt(match[2], 10);
    const meridiem = match[3].toUpperCase();
    if (meridiem === 'PM' && hour !== 12) hour += 12;
    if (meridiem === 'AM' && hour === 12) hour = 0;
  }

  const start = new Date(year, month - 1, day, hour, minute, 0);
  const end = new Date(start.getTime() + 45 * 60 * 1000);

  const toIcsStamp = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${y}${m}${dd}T${hh}${mm}00`;
  };

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bichar Law Firm//Consultation Booking//EN',
    'BEGIN:VEVENT',
    `UID:${booking.referenceId}@bicharlawfirm.com`,
    `DTSTAMP:${toIcsStamp(new Date())}`,
    `DTSTART:${toIcsStamp(start)}`,
    `DTEND:${toIcsStamp(end)}`,
    `SUMMARY:Legal Consultation — ${FIRM_INFO.firmName}`,
    `LOCATION:${booking.mode.locationDetail}`,
    `DESCRIPTION:Reference: ${booking.referenceId}\\nAdvocate: ${FIRM_INFO.advocateName}, ${FIRM_INFO.credentials}\\nMatter: ${booking.serviceTitle}\\nDirect Phone: ${FIRM_INFO.phoneDisplay}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `bichar-law-consultation-${booking.referenceId}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function ConsultationBookingSection({
  selectedServiceId,
  onServiceChange,
}: ConsultationBookingSectionProps) {
  const workingDays = useMemo(() => getUpcomingWorkingDays(6), []);

  const [modeId, setModeId] = useState<ConsultationMode['id']>('chambers');
  const [selectedDate, setSelectedDate] = useState<string>(workingDays[0]?.iso ?? '');
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[1]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [matterSummary, setMatterSummary] = useState('');
  const [isUrgent, setIsUrgent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  useEffect(() => {
    if (!selectedDate && workingDays[0]) {
      setSelectedDate(workingDays[0].iso);
    }
  }, [selectedDate, workingDays]);

  const activeMode =
    CONSULTATION_MODES.find((m) => m.id === modeId) ?? CONSULTATION_MODES[0];

  const selectedService =
    PRACTICE_AREAS.find((area) => area.id === selectedServiceId) ?? PRACTICE_AREAS[0];

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Enter a valid phone number (e.g. +880 18XX-XXXXXX).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address for confirmation.';
    }

    if (!selectedDate) {
      nextErrors.selectedDate = 'Please select a consultation date.';
    } else if (isFridayIso(selectedDate)) {
      nextErrors.selectedDate =
        'Chambers are closed on Fridays. Please choose Saturday through Thursday.';
    }

    if (matterSummary.trim().length < 10) {
      nextErrors.matterSummary =
        'Please provide a brief summary of your legal issue (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `BLF-${selectedDate.replace(/-/g, '').slice(2, 6)}-${randomCode}`;

    setConfirmation({
      referenceId,
      mode: activeMode,
      serviceTitle: selectedService.title,
      dateIso: selectedDate,
      dateFormatted: formatReadableDate(selectedDate),
      timeSlot: selectedTime,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      matterSummary: matterSummary.trim(),
      isUrgent,
    });
  };

  const handleResetBooking = () => {
    setConfirmation(null);
    setErrors({});
  };

  const getModeIcon = (id: ConsultationMode['id']) => {
    if (id === 'chambers') return <MapPin className="w-4 h-4" />;
    if (id === 'phone') return <Phone className="w-4 h-4" />;
    return <Video className="w-4 h-4" />;
  };

  return (
    <section id="consultation" className="py-16 lg:py-24 border-b border-[#E4E2DC] bg-[#FAFAF8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Consultation Guidelines & Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#8C6239] mb-2">
              Book a Consultation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#141918]">
              Schedule a Private Legal Consultation
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-[1.65] text-[#4A504D]">
              Select your preferred format, legal matter, and appointment time. Consultations are
              held directly with <strong className="font-semibold text-[#141918]">{FIRM_INFO.advocateName}, {FIRM_INFO.credentials}</strong>.
            </p>

            {/* Format Details */}
            <div className="mt-8 border-t border-[#E4E2DC] divide-y divide-[#E4E2DC]">
              {CONSULTATION_MODES.map((mode) => (
                <div key={mode.id} className="py-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-[#141918]">{mode.label}</span>
                    <span className="text-xs text-[#5C625F] tabular-nums">{mode.duration}</span>
                  </div>
                  <p className="mt-1 text-sm text-[#4A504D] leading-relaxed">{mode.description}</p>
                </div>
              ))}
            </div>

            {/* Direct Urgent Line */}
            <div className="mt-8 p-6 rounded-md border border-[#E4E2DC] bg-[#F3F2EE]/70">
              <p className="text-xs font-medium text-[#8C6239]">Urgent Bail or Court Filing?</p>
              <p className="mt-1.5 text-sm text-[#4A504D] leading-relaxed">
                For time-sensitive court appearances or immediate detention matters, call the
                chambers line directly during office hours.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-semibold text-[#141918]">
                <a
                  href={FIRM_INFO.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-[#8C6239] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#8C6239]" />
                  <span>{FIRM_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={FIRM_INFO.emailHref}
                  className="inline-flex items-center gap-2 hover:text-[#8C6239] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#8C6239]" />
                  <span>{FIRM_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Booking Desk or Confirmation */}
          <div className="lg:col-span-7">
            {confirmation ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-[#141918] rounded-md bg-[#141918] text-[#FAFAF8] p-6 sm:p-8 lg:p-10"
              >
                <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/15">
                  <div>
                    <p className="text-xs text-[#D1AF84] font-medium">
                      Consultation Request Recorded
                    </p>
                    <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#FAFAF8]">
                      Appointment Summary
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-md bg-[#8C6239] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-[#FAFAF8]" />
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 text-sm">
                  <div>
                    <dt className="text-xs text-white/60">Reference Number</dt>
                    <dd className="mt-1 font-semibold tracking-wide text-[#D1AF84] tabular-nums">
                      {confirmation.referenceId}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/60">Consultation Format</dt>
                    <dd className="mt-1 font-medium text-[#FAFAF8]">{confirmation.mode.label}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/60">Practice Area</dt>
                    <dd className="mt-1 font-medium text-[#FAFAF8]">{confirmation.serviceTitle}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/60">Preferred Date & Time</dt>
                    <dd className="mt-1 font-medium text-[#FAFAF8] tabular-nums">
                      {confirmation.dateFormatted} · {confirmation.timeSlot}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/60">Client Name</dt>
                    <dd className="mt-1 font-medium text-[#FAFAF8]">{confirmation.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/60">Contact Details</dt>
                    <dd className="mt-1 font-medium text-[#FAFAF8] tabular-nums">
                      {confirmation.phone} · {confirmation.email}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-white/60">Location / Channel</dt>
                    <dd className="mt-1 font-medium text-[#FAFAF8]">
                      {confirmation.mode.locationDetail}
                    </dd>
                  </div>
                </dl>

                <p className="mt-6 pt-5 border-t border-white/15 text-xs sm:text-sm text-white/75 leading-relaxed">
                  To submit copies of deeds, notices, or court orders ahead of your appointment, send
                  them by email referencing <strong className="text-white">{confirmation.referenceId}</strong>{' '}
                  or call {FIRM_INFO.phoneDisplay} for immediate slot verification.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => buildIcsDownload(confirmation)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#FAFAF8] text-[#141918] hover:bg-[#ECEAE4] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Download Calendar (.ics)</span>
                  </button>

                  <a
                    href={`mailto:${FIRM_INFO.email}?subject=${encodeURIComponent(
                      `Consultation Request (${confirmation.referenceId}) — ${confirmation.serviceTitle}`
                    )}&body=${encodeURIComponent(
                      `Reference: ${confirmation.referenceId}\nClient Name: ${confirmation.fullName}\nPhone: ${confirmation.phone}\nFormat: ${confirmation.mode.label}\nPreferred Date & Time: ${confirmation.dateFormatted} at ${confirmation.timeSlot}\nUrgent Court Deadline: ${confirmation.isUrgent ? 'Yes' : 'No'}\n\nSummary of Legal Matter:\n${confirmation.matterSummary}`
                    )}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-white/25 text-[#FAFAF8] hover:bg-white/10 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send Brief & Documents via Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleResetBooking}
                    className="px-4 py-2.5 text-xs font-medium text-white/75 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Book Another Slot
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#E4E2DC] rounded-md bg-[#FAFAF8] p-6 sm:p-8 space-y-7"
              >
                {/* Step 1: Consultation Mode */}
                <div>
                  <label className="block text-xs font-semibold text-[#141918] mb-2.5">
                    01. Consultation Format
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {CONSULTATION_MODES.map((mode) => {
                      const isSelected = modeId === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setModeId(mode.id)}
                          aria-pressed={isSelected}
                          className={`flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6239] ${
                            isSelected
                              ? 'bg-[#141918] text-[#FAFAF8] border-[#141918]'
                              : 'bg-[#F3F2EE]/60 text-[#141918] border-[#E4E2DC] hover:border-[#8C6239]'
                          }`}
                        >
                          {getModeIcon(mode.id)}
                          <span>{mode.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Legal Service */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-semibold text-[#141918] mb-2"
                  >
                    02. Legal Matter / Practice Area
                  </label>
                  <select
                    id="booking-service"
                    value={selectedServiceId}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-[#141918] bg-[#FAFAF8] border border-[#D4D0C7] rounded-md focus:outline-none focus:border-[#141918] focus:ring-1 focus:ring-[#141918]"
                  >
                    {PRACTICE_AREAS.map((area) => (
                      <option key={area.id} value={area.id}>
                        {area.number} {area.title} ({area.forum})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Step 3: Preferred Date & Time */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#141918]">
                      03. Preferred Date & Time Slot
                    </span>
                    <span className="text-xs text-[#5C625F]">Sat–Thu · Dhaka Time</span>
                  </div>

                  {/* Quick-pick upcoming working days */}
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {workingDays.map((day) => {
                      const isSelected = selectedDate === day.iso;
                      return (
                        <button
                          key={day.iso}
                          type="button"
                          onClick={() => {
                            setSelectedDate(day.iso);
                            setErrors((prev) => ({ ...prev, selectedDate: '' }));
                          }}
                          aria-pressed={isSelected}
                          className={`px-2.5 py-2.5 rounded-md border text-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6239] ${
                            isSelected
                              ? 'bg-[#141918] text-[#FAFAF8] border-[#141918]'
                              : 'bg-[#FAFAF8] text-[#141918] border-[#E4E2DC] hover:border-[#8C6239]'
                          }`}
                        >
                          <span
                            className={`block text-[11px] ${
                              isSelected ? 'text-white/75' : 'text-[#5C625F]'
                            }`}
                          >
                            {day.dayLabel}
                          </span>
                          <span className="block mt-0.5 text-xs font-semibold tabular-nums whitespace-nowrap">
                            {day.dateLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Custom Date + Time Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div>
                      <label htmlFor="booking-date" className="block text-xs text-[#5C625F] mb-1.5">
                        Or choose a specific date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={selectedDate}
                        min={workingDays[0]?.iso}
                        onChange={(e) => {
                          setSelectedDate(e.target.value);
                          setErrors((prev) => ({ ...prev, selectedDate: '' }));
                        }}
                        className="w-full px-3.5 py-2.5 text-sm text-[#141918] bg-[#FAFAF8] border border-[#D4D0C7] rounded-md tabular-nums focus:outline-none focus:border-[#141918]"
                      />
                      {errors.selectedDate && (
                        <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.selectedDate}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-time" className="block text-xs text-[#5C625F] mb-1.5">
                        Consultation time slot
                      </label>
                      <div className="relative">
                        <select
                          id="booking-time"
                          value={selectedTime}
                          onChange={(e) => setSelectedTime(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm text-[#141918] bg-[#FAFAF8] border border-[#D4D0C7] rounded-md tabular-nums focus:outline-none focus:border-[#141918]"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot} (BST)
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 4: Client Information */}
                <div className="space-y-4 pt-2 border-t border-[#E4E2DC]">
                  <p className="text-xs font-semibold text-[#141918]">04. Client Contact Details</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="client-name" className="block text-xs text-[#5C625F] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        required
                        placeholder="e.g. Tariqul Islam"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setErrors((prev) => ({ ...prev, fullName: '' }));
                        }}
                        className="w-full px-3.5 py-2.5 text-sm text-[#141918] bg-[#FAFAF8] border border-[#D4D0C7] rounded-md placeholder:text-[#8E9390] focus:outline-none focus:border-[#141918]"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="client-phone" className="block text-xs text-[#5C625F] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="client-phone"
                        type="tel"
                        required
                        placeholder="+880 1XXX-XXXXXX"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setErrors((prev) => ({ ...prev, phone: '' }));
                        }}
                        className="w-full px-3.5 py-2.5 text-sm text-[#141918] bg-[#FAFAF8] border border-[#D4D0C7] rounded-md tabular-nums placeholder:text-[#8E9390] focus:outline-none focus:border-[#141918]"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="client-email" className="block text-xs text-[#5C625F] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      className="w-full px-3.5 py-2.5 text-sm text-[#141918] bg-[#FAFAF8] border border-[#D4D0C7] rounded-md placeholder:text-[#8E9390] focus:outline-none focus:border-[#141918]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="matter-summary" className="block text-xs text-[#5C625F] mb-1.5">
                      Brief Summary of Legal Matter *
                    </label>
                    <textarea
                      id="matter-summary"
                      rows={3}
                      required
                      placeholder="Briefly describe the property, corporate, civil, or family matter and any upcoming dates..."
                      value={matterSummary}
                      onChange={(e) => {
                        setMatterSummary(e.target.value);
                        setErrors((prev) => ({ ...prev, matterSummary: '' }));
                      }}
                      className="w-full px-3.5 py-2.5 text-sm text-[#141918] bg-[#FAFAF8] border border-[#D4D0C7] rounded-md placeholder:text-[#8E9390] focus:outline-none focus:border-[#141918]"
                    />
                    {errors.matterSummary && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.matterSummary}</p>
                    )}
                  </div>

                  <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isUrgent}
                      onChange={(e) => setIsUrgent(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-[#141918] rounded border-[#D4D0C7]"
                    />
                    <span className="text-xs sm:text-[13px] text-[#4A504D]">
                      This matter involves an upcoming court hearing, bail application, or statutory
                      notice deadline.
                    </span>
                  </label>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-[#5C625F]">
                    <Clock className="w-3.5 h-3.5 text-[#8C6239] shrink-0" />
                    <span>All inquiries remain strictly confidential.</span>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#FAFAF8] bg-[#141918] hover:bg-[#262E2C] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6239] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF8]"
                  >
                    Confirm Consultation Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

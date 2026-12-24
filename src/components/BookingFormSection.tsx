import { useState, FormEvent } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  AlertCircle,
  Clock,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import {
  AddonItem,
  BUSINESS_CONFIG,
  PRICING_PLANS,
  PricingPlan,
} from '../data/businessConfig';
import {
  LeadFormErrors,
  buildLeadBookingMessage,
  buildWhatsAppUrl,
  calculatePackageTotal,
  formatINR,
  formatReadableDate,
  validateLeadForm,
} from '../utils/pricing';

interface BookingFormSectionProps {
  selectedPlanId: PricingPlan['id'];
  onSelectPlan: (planId: PricingPlan['id']) => void;
  selectedAddonIds: AddonItem['id'][];
}

interface SubmissionState {
  fullName: string;
  phone: string;
  packageName: string;
  preferredDate: string;
  totalFormatted: string;
  message: string;
  whatsappUrl: string;
}

export function BookingFormSection({
  selectedPlanId,
  onSelectPlan,
  selectedAddonIds,
}: BookingFormSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState | null>(null);
  const [copied, setCopied] = useState(false);

  const todayIso = new Date().toISOString().split('T')[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateLeadForm(
      {
        fullName,
        phone,
        packageId: selectedPlanId,
        preferredDate,
      },
      todayIso
    );

    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmission(null);
      return;
    }

    const breakdown = calculatePackageTotal(selectedPlanId, selectedAddonIds);
    const message = buildLeadBookingMessage(
      {
        fullName,
        phone,
        packageId: selectedPlanId,
        preferredDate,
      },
      selectedAddonIds
    );
    const whatsappUrl = buildWhatsAppUrl(message);

    setSubmission({
      fullName: fullName.trim(),
      phone: phone.trim(),
      packageName: breakdown.plan.name,
      preferredDate,
      totalFormatted: formatINR(breakdown.grandTotal),
      message,
      whatsappUrl,
    });
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!submission) return;
    try {
      await navigator.clipboard.writeText(submission.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="book" className="border-b border-white/[0.06] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Online Service Info Column */}
          <div className="lg:col-span-5">
            <h2
              className="font-display font-bold tracking-tight text-[#F8FAFC]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', lineHeight: 1.18 }}
            >
              Book Your Project on WhatsApp
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
              Share your details and preferred start date. We prepare a neatly formatted
              WhatsApp message with your selected package so you can launch in 3 days with
              ₹0 advance.
            </p>

            <div className="mt-8 space-y-5 border-t border-white/[0.08] pt-7">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/12 text-[#F59E0B]">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F8FAFC]">100% Online Service</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#94A3B8]">
                    {BUSINESS_CONFIG.serviceBadge}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10B981]/12 text-[#10B981]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F8FAFC]">
                    {BUSINESS_CONFIG.paymentGuarantee}
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#94A3B8]">
                    Review your completed website or app first — pay only after delivery.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/12 text-[#F59E0B]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F8FAFC]">Support Hours</p>
                  <p className="mt-0.5 text-sm text-[#94A3B8]">
                    {BUSINESS_CONFIG.workingHours} · {BUSINESS_CONFIG.phoneDisplay}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Smart Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#131A2A] p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="lead-full-name"
                      className="block text-sm font-medium text-[#E2E8F0]"
                    >
                      Full Name
                    </label>
                    <input
                      id="lead-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="e.g., Amanpreet Singh"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                      className={`mt-2 block w-full rounded-xl border bg-[#0B0F19] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/60 ${
                        errors.fullName ? 'border-rose-500/80' : 'border-white/10 focus:border-[#F59E0B]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="error-full-name"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="block text-sm font-medium text-[#E2E8F0]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="lead-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="e.g., 7973520937"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`mt-2 block w-full rounded-xl border bg-[#0B0F19] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/60 ${
                        errors.phone ? 'border-rose-500/80' : 'border-white/10 focus:border-[#F59E0B]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Select Package */}
                  <div>
                    <label
                      htmlFor="lead-package"
                      className="block text-sm font-medium text-[#E2E8F0]"
                    >
                      Select Package
                    </label>
                    <select
                      id="lead-package"
                      name="packageId"
                      value={selectedPlanId}
                      onChange={(e) => onSelectPlan(e.target.value as PricingPlan['id'])}
                      className="mt-2 block w-full rounded-xl border border-white/10 bg-[#0B0F19] px-4 py-3 text-sm text-[#F8FAFC] transition-colors focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/60"
                    >
                      {PRICING_PLANS.map((plan) => (
                        <option key={plan.id} value={plan.id}>
                          {plan.name} ({formatINR(plan.price)})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label
                      htmlFor="lead-date"
                      className="block text-sm font-medium text-[#E2E8F0]"
                    >
                      Preferred Start Date
                    </label>
                    <input
                      id="lead-date"
                      name="preferredDate"
                      type="date"
                      min={todayIso}
                      value={preferredDate}
                      onChange={(e) => {
                        setPreferredDate(e.target.value);
                        if (errors.preferredDate) {
                          setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={errors.preferredDate ? 'error-date' : undefined}
                      className={`mt-2 block w-full rounded-xl border bg-[#0B0F19] px-4 py-3 text-sm text-[#F8FAFC] [color-scheme:dark] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/60 ${
                        errors.preferredDate
                          ? 'border-rose-500/80'
                          : 'border-white/10 focus:border-[#F59E0B]'
                      }`}
                    />
                    {errors.preferredDate && (
                      <p
                        id="error-date"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.preferredDate}</span>
                      </p>
                    )}
                  </div>
                </div>

                {selectedAddonIds.length > 0 && (
                  <p className="text-xs text-[#94A3B8]">
                    Including{' '}
                    <span className="font-medium text-[#F59E0B]">
                      {selectedAddonIds.length} add-on{selectedAddonIds.length > 1 ? 's' : ''}
                    </span>{' '}
                    selected in the calculator above.
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#0B0F19] shadow-[0_0_24px_rgba(245,158,11,0.28)] transition-all duration-200 hover:bg-[#D97706] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8FAFC]"
                >
                  Prepare WhatsApp Booking
                </button>
              </form>

              {/* Inline Confirmation with ready WhatsApp link */}
              {submission && (
                <div
                  data-testid="booking-confirmation"
                  aria-live="polite"
                  className="mt-6 rounded-xl border border-[#10B981]/40 bg-[#10B981]/[0.08] p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#F8FAFC]">
                        Your WhatsApp message is ready!
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                        {submission.fullName} · {submission.packageName} ({submission.totalFormatted}) ·{' '}
                        {formatReadableDate(submission.preferredDate)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                    <a
                      href={submission.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-[#041C14] transition-colors hover:bg-[#059669] hover:text-[#F8FAFC]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Open in WhatsApp
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0B0F19]/60 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#F59E0B]/50 hover:text-[#F59E0B]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy Text
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

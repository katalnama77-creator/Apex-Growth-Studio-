import {
  ADDONS,
  AddonItem,
  BUSINESS_CONFIG,
  PRICING_PLANS,
  PricingPlan,
} from '../data/businessConfig';

export interface PriceBreakdown {
  plan: PricingPlan;
  selectedAddons: AddonItem[];
  addonsTotal: number;
  grandTotal: number;
}

export interface LeadFormValues {
  fullName: string;
  phone: string;
  packageId: PricingPlan['id'];
  preferredDate: string;
}

export interface LeadFormErrors {
  fullName?: string;
  phone?: string;
  preferredDate?: string;
}

/**
 * Formats an integer amount into Indian Rupee notation (e.g., 14496 -> "₹14,496").
 */
export function formatINR(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `₹${safeAmount.toLocaleString('en-IN')}`;
}

/**
 * Calculates itemized total for a selected plan and checked add-on IDs.
 */
export function calculatePackageTotal(
  planId: PricingPlan['id'],
  selectedAddonIds: ReadonlyArray<AddonItem['id']>,
  plans: ReadonlyArray<PricingPlan> = PRICING_PLANS,
  addons: ReadonlyArray<AddonItem> = ADDONS
): PriceBreakdown {
  const plan = plans.find((p) => p.id === planId) ?? plans[0];
  const uniqueIds = new Set(selectedAddonIds);
  const selectedAddons = addons.filter((addon) => uniqueIds.has(addon.id));
  const addonsTotal = selectedAddons.reduce((sum, item) => sum + item.price, 0);

  return {
    plan,
    selectedAddons,
    addonsTotal,
    grandTotal: plan.price + addonsTotal,
  };
}

/**
 * Builds a properly encoded WhatsApp URL with pre-filled message text.
 */
export function buildWhatsAppUrl(
  message: string,
  whatsappNumber: string = BUSINESS_CONFIG.whatsappNumber
): string {
  const digits = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Generates a formatted WhatsApp quote message from the live price calculator.
 */
export function buildQuoteMessage(
  breakdown: PriceBreakdown,
  brandName: string = BUSINESS_CONFIG.brandName
): string {
  const addonLines =
    breakdown.selectedAddons.length > 0
      ? breakdown.selectedAddons
          .map((item) => `• ${item.name} (+${formatINR(item.price)})`)
          .join('\n')
      : '• None selected';

  return [
    `Hello ${brandName}! I would like to request a quote.`,
    '',
    `Selected Plan: ${breakdown.plan.name} (${formatINR(breakdown.plan.price)})`,
    `Delivery Term: ${BUSINESS_CONFIG.deliveryGuarantee} • ${BUSINESS_CONFIG.paymentGuarantee}`,
    'Add-ons:',
    addonLines,
    '',
    `Estimated Total: ${formatINR(breakdown.grandTotal)}`,
    'Please share the next steps to get started.',
  ].join('\n');
}

/**
 * Normalizes an Indian phone number string to its 10-digit core if valid.
 */
export function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    return digits;
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]/.test(digits.slice(2))) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0') && /^[6-9]/.test(digits.slice(1))) {
    return digits.slice(1);
  }
  return null;
}

/**
 * Validates the appointment / lead booking form fields.
 */
export function validateLeadForm(
  values: LeadFormValues,
  todayIso?: string
): LeadFormErrors {
  const errors: LeadFormErrors = {};
  const trimmedName = values.fullName.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!normalizeIndianPhone(values.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number (e.g., 7973520937).';
  }

  if (!values.preferredDate) {
    errors.preferredDate = 'Please select your preferred start date.';
  } else {
    const today = todayIso ?? new Date().toISOString().split('T')[0];
    if (values.preferredDate < today) {
      errors.preferredDate = 'Preferred date cannot be in the past.';
    }
  }

  return errors;
}

/**
 * Formats a YYYY-MM-DD date string into a readable Indian date (e.g., "15 Jan 2027").
 */
export function formatReadableDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const [, year, month, day] = match;
  const dateObj = new Date(Number(year), Number(month) - 1, Number(day));
  return dateObj.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Builds the neatly formatted WhatsApp booking message from validated lead form inputs.
 */
export function buildLeadBookingMessage(
  values: LeadFormValues,
  addonIds: ReadonlyArray<AddonItem['id']> = [],
  plans: ReadonlyArray<PricingPlan> = PRICING_PLANS,
  addons: ReadonlyArray<AddonItem> = ADDONS
): string {
  const breakdown = calculatePackageTotal(values.packageId, addonIds, plans, addons);
  const normalizedPhone = normalizeIndianPhone(values.phone) ?? values.phone.trim();

  const lines = [
    `Hello ${BUSINESS_CONFIG.brandName}! I would like to book my project.`,
    '',
    `Full Name: ${values.fullName.trim()}`,
    `Phone Number: +91 ${normalizedPhone}`,
    `Selected Package: ${breakdown.plan.name} (${formatINR(breakdown.plan.price)})`,
  ];

  if (breakdown.selectedAddons.length > 0) {
    lines.push(
      `Selected Add-ons: ${breakdown.selectedAddons.map((a) => `${a.name} (+${formatINR(a.price)})`).join(', ')}`
    );
    lines.push(`Estimated Total: ${formatINR(breakdown.grandTotal)}`);
  }

  lines.push(`Preferred Date: ${formatReadableDate(values.preferredDate)}`);
  lines.push(`Terms: ${BUSINESS_CONFIG.deliveryGuarantee} • ${BUSINESS_CONFIG.paymentGuarantee}`);
  lines.push('', 'Looking forward to connecting on WhatsApp.');

  return lines.join('\n');
}

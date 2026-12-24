import { Check, MessageCircle, ArrowDown, Zap, ShieldCheck } from 'lucide-react';
import {
  ADDONS,
  AddonItem,
  BUSINESS_CONFIG,
  PRICING_PLANS,
  PricingPlan,
} from '../data/businessConfig';
import {
  buildQuoteMessage,
  buildWhatsAppUrl,
  calculatePackageTotal,
  formatINR,
} from '../utils/pricing';

interface PricingCalculatorSectionProps {
  selectedPlanId: PricingPlan['id'];
  onSelectPlan: (planId: PricingPlan['id']) => void;
  selectedAddonIds: AddonItem['id'][];
  onToggleAddon: (addonId: AddonItem['id']) => void;
}

export function PricingCalculatorSection({
  selectedPlanId,
  onSelectPlan,
  selectedAddonIds,
  onToggleAddon,
}: PricingCalculatorSectionProps) {
  const breakdown = calculatePackageTotal(selectedPlanId, selectedAddonIds);
  const quoteMessage = buildQuoteMessage(breakdown);
  const whatsappQuoteUrl = buildWhatsAppUrl(quoteMessage);

  return (
    <section id="pricing" className="border-b border-white/[0.06] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            className="font-display font-bold tracking-tight text-[#F8FAFC]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', lineHeight: 1.18 }}
          >
            Transparent Packages &amp; Price Calculator
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#94A3B8]">
            Choose between Normal Website (₹3,000), Custom Website with 5 features (₹5,000),
            or Full Custom Website + App (₹10,000), add optional upgrades below, and send
            your exact quote straight to WhatsApp.
          </p>

          {/* Prominent Pricing Trust Badges */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/12 px-3.5 py-2 text-xs font-semibold text-[#FDE68A] sm:text-sm">
              <Zap className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              {BUSINESS_CONFIG.deliveryGuarantee}
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-[#10B981]/40 bg-[#10B981]/12 px-3.5 py-2 text-xs font-semibold text-[#A7F3D0] sm:text-sm">
              <ShieldCheck className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
              {BUSINESS_CONFIG.paymentGuarantee}
            </span>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const isSelected = plan.id === selectedPlanId;
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-2xl border p-6 transition-all duration-200 sm:p-7 ${
                  isSelected
                    ? 'border-[#F59E0B] bg-[#161F33] shadow-[0_0_32px_rgba(245,158,11,0.16)]'
                    : 'border-white/[0.08] bg-[#131A2A] hover:border-[#F59E0B]/40'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 right-6 rounded-lg bg-[#F59E0B] px-3 py-1 text-xs font-semibold text-[#0B0F19]">
                    Most Popular
                  </span>
                )}

                <div className="lg:min-h-[3.5rem]">
                  <h3 className="font-display text-xl font-bold leading-tight text-[#F8FAFC] sm:text-[1.35rem]" style={{ textWrap: 'balance' }}>
                    {plan.name}
                  </h3>
                </div>

                <p className="mt-1 text-xs font-medium text-[#10B981]">
                  {plan.delivery} · ₹0 Advance
                </p>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold tracking-tight text-[#F8FAFC] tabular-nums sm:text-4xl">
                    {formatINR(plan.price)}
                  </span>
                  <span className="text-sm text-[#94A3B8]">one-time</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {plan.tagline}
                </p>

                <ul className="mt-6 flex-1 space-y-3 border-t border-white/[0.06] pt-5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.id)}
                  aria-pressed={isSelected}
                  className={`mt-7 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                    isSelected
                      ? 'bg-[#F59E0B] text-[#0B0F19] hover:bg-[#D97706]'
                      : 'border border-white/15 bg-transparent text-[#F8FAFC] hover:border-[#F59E0B] hover:text-[#F59E0B]'
                  }`}
                >
                  {isSelected ? `Selected · ${plan.shortLabel}` : `Choose ${plan.shortLabel}`}
                </button>
              </div>
            );
          })}
        </div>

        {/* Interactive Add-on Checkboxes + Live Total Display */}
        <div
          id="calculator"
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Add-ons column */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#131A2A] p-6 sm:p-7 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
              Customize With Add-ons
            </h3>
            <p className="mt-1.5 text-sm text-[#94A3B8]">
              Select your base plan above or switch quickly below, then check any add-ons
              to update your live quote total immediately.
            </p>

            {/* Quick Plan Switcher inside Calculator */}
            <div
              role="group"
              aria-label="Select base package"
              className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
            >
              {PRICING_PLANS.map((plan) => {
                const active = plan.id === selectedPlanId;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectPlan(plan.id)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                      active
                        ? 'border-[#F59E0B] bg-[#F59E0B]/12 text-[#F8FAFC]'
                        : 'border-white/[0.08] bg-[#0B0F19]/50 text-[#94A3B8] hover:border-white/25 hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span className="block text-xs font-semibold tabular-nums text-[#F59E0B]">
                      {formatINR(plan.price)}
                    </span>
                    <span className="mt-0.5 block text-xs font-medium">
                      {plan.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 space-y-3.5">
              {ADDONS.map((addon) => {
                const checked = selectedAddonIds.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex cursor-pointer items-start gap-4 rounded-xl border p-4 transition-colors duration-150 ${
                      checked
                        ? 'border-[#F59E0B]/60 bg-[#F59E0B]/[0.06]'
                        : 'border-white/[0.08] bg-[#0B0F19]/50 hover:border-white/20'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleAddon(addon.id)}
                      className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#F59E0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#F8FAFC]">
                          {addon.name}
                        </span>
                        <span className="text-sm font-semibold text-[#F59E0B] tabular-nums">
                          +{formatINR(addon.price)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                        {addon.description}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Live Total Price Display box */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#F59E0B]/30 bg-gradient-to-b from-[#161F33] to-[#131A2A] p-6 sm:p-7 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#F59E0B]">
                Live Estimate Summary
              </p>

              <div className="mt-4 space-y-2.5 border-b border-white/[0.08] pb-5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#CBD5E1]">{breakdown.plan.name}</span>
                  <span className="font-medium text-[#F8FAFC] tabular-nums">
                    {formatINR(breakdown.plan.price)}
                  </span>
                </div>

                {breakdown.selectedAddons.length > 0 ? (
                  breakdown.selectedAddons.map((addon) => (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="text-[#94A3B8]">{addon.name}</span>
                      <span className="font-medium text-[#CBD5E1] tabular-nums">
                        +{formatINR(addon.price)}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-[#94A3B8]">
                    No optional add-ons selected yet.
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-[#CBD5E1]">
                  Total Estimated Price
                </span>
                <span
                  data-testid="live-total-price"
                  aria-live="polite"
                  className="font-display text-3xl font-bold text-[#F59E0B] tabular-nums sm:text-4xl"
                >
                  {formatINR(breakdown.grandTotal)}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[#10B981]">
                {BUSINESS_CONFIG.deliveryGuarantee} · {BUSINESS_CONFIG.paymentGuarantee}
              </p>
            </div>

            <div className="mt-7 space-y-3">
              <a
                href={whatsappQuoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 text-sm font-semibold text-[#041C14] transition-all duration-200 hover:bg-[#059669] hover:text-[#F8FAFC] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Send This Quote on WhatsApp
              </a>

              <a
                href="#book"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#F59E0B]/50 hover:text-[#F59E0B]"
              >
                Or schedule your start date below
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

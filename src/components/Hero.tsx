import { useState } from 'react';
import { ArrowRight, MessageCircle, Star, Users, Zap, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { buildWhatsAppUrl } from '../utils/pricing';

const STAT_ICONS = [Star, Users, Zap];

export function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  const heroQuoteUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_CONFIG.brandName}! I would like to get an instant quote for a Website / App (${BUSINESS_CONFIG.deliveryGuarantee} • ${BUSINESS_CONFIG.paymentGuarantee}).`
  );

  const heroWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_CONFIG.brandName}! I found your website and would like to discuss my business website or app.`
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden hero-radial-glow border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        {/* Main 2-column balanced hero split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-sm font-medium text-[#F59E0B]">
              {BUSINESS_CONFIG.serviceBadge}
            </p>

            <h1
              className="font-display font-bold tracking-tight text-[#F8FAFC]"
              style={{
                fontSize: 'clamp(2.2rem, 4.1vw, 3.35rem)',
                lineHeight: 1.12,
                textWrap: 'balance',
              }}
            >
              Grow Your Business Online With High-Converting Digital Solutions
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              Purpose-built websites, custom features, and mobile app development delivered
              100% online anywhere in India with zero advance payment.
            </p>

            {/* Prominent Trust Guarantees */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/12 px-3.5 py-2 text-xs font-semibold text-[#FDE68A] sm:text-sm">
                <Zap className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                {BUSINESS_CONFIG.deliveryGuarantee}
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-[#10B981]/40 bg-[#10B981]/12 px-3.5 py-2 text-xs font-semibold text-[#A7F3D0] sm:text-sm">
                <ShieldCheck className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                {BUSINESS_CONFIG.paymentGuarantee}
              </span>
            </div>

            {/* Dual CTA buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={heroQuoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#0B0F19] shadow-[0_0_28px_rgba(245,158,11,0.3)] transition-all duration-200 hover:bg-[#D97706] hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8FAFC]"
              >
                Get Instant Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#10B981] px-6 py-3.5 text-sm font-semibold text-[#041C14] transition-all duration-200 hover:bg-[#059669] hover:text-[#F8FAFC] hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Showcase Mockup Column */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/[0.12] bg-[#131A2A] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="aspect-[16/9] w-full bg-[#ECEEF2]">
                {!imgFailed ? (
                  <img
                    src={BUSINESS_CONFIG.heroImage}
                    alt="Laptop and smartphone displaying business growth charts, WhatsApp chat integration, and 5-star reviews"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-contain object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#131A2A] via-[#0B0F19] to-[#1E293B] p-8 text-center">
                    <span className="font-display text-3xl font-bold gold-gradient-text">
                      {BUSINESS_CONFIG.brandName}
                    </span>
                    <p className="mt-2 text-sm text-[#94A3B8]">
                      {BUSINESS_CONFIG.serviceBadge}
                    </p>
                  </div>
                )}
              </div>
              <div className="border-t border-white/[0.08] bg-[#131A2A] px-5 py-4 sm:px-6">
                <p className="text-xs font-medium text-[#F59E0B]">
                  {BUSINESS_CONFIG.serviceBadge}
                </p>
                <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                  Websites, mobile apps &amp; WhatsApp automation · Pay only after delivery ({BUSINESS_CONFIG.phoneDisplay})
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 3-column glass stats bar */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-white/[0.08] overflow-hidden rounded-2xl glass-surface sm:mt-12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {BUSINESS_CONFIG.heroStats.map((stat, idx) => {
            const Icon = STAT_ICONS[idx] ?? Star;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-4 px-6 py-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/12 text-[#F59E0B]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="flex flex-wrap items-baseline gap-x-2 text-xl font-bold tracking-tight text-[#F8FAFC] tabular-nums">
                    <span>{stat.value}</span>
                    <span className="font-sans text-base font-semibold text-[#E2E8F0]">
                      {stat.label}
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs text-[#94A3B8]">{stat.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Globe, Clock, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { buildWhatsAppUrl } from '../utils/pricing';

export function FooterAndFloatingWhatsApp() {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_CONFIG.brandName}! I have a quick question about your website & app packages (${BUSINESS_CONFIG.deliveryGuarantee} • ${BUSINESS_CONFIG.paymentGuarantee}).`
  );

  return (
    <>
      <footer className="border-t border-white/[0.08] bg-[#080B12] py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {/* Brand & Service Guarantee */}
            <div>
              <a
                href="#home"
                className="font-display text-xl font-bold gold-gradient-text"
              >
                {BUSINESS_CONFIG.brandName}
              </a>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#94A3B8]">
                {BUSINESS_CONFIG.serviceBadge}. {BUSINESS_CONFIG.paymentGuarantee} for
                websites and custom mobile apps.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-sans text-sm font-semibold text-[#F8FAFC]">
                Quick Links
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#94A3B8]">
                {BUSINESS_CONFIG.navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#F59E0B]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Online Contact */}
            <div>
              <h3 className="font-sans text-sm font-semibold text-[#F8FAFC]">
                Contact on WhatsApp
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#94A3B8]">
                <li className="flex items-start gap-2.5">
                  <Globe
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_CONFIG.serviceBadge}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock
                    className="h-4 w-4 shrink-0 text-[#F59E0B]"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_CONFIG.workingHours}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#10B981]"
                    aria-hidden="true"
                  />
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#F8FAFC] tabular-nums"
                  >
                    {BUSINESS_CONFIG.phoneDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#94A3B8] sm:flex-row">
            <p>
              © {new Date().getFullYear()} {BUSINESS_CONFIG.brandName}. All rights
              reserved.
            </p>
            <p>{BUSINESS_CONFIG.serviceBadge}</p>
          </div>
        </div>
      </footer>

      {/* Floating bottom-right pulsing Emerald Green WhatsApp CTA */}
      <a
        href={quickWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Apex Growth Studio on WhatsApp"
        className="whatsapp-pulse-btn fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#10B981] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#059669] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8FAFC]"
      >
        <svg
          className="h-7 w-7 fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.78 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37Z" />
        </svg>
      </a>
    </>
  );
}

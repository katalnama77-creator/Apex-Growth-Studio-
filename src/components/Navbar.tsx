import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { buildWhatsAppUrl } from '../utils/pricing';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const bookNowWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_CONFIG.brandName}! I would like to book my project (3-Day Guaranteed Delivery • Pay After Delivery, ₹0 Advance). Please share how to get started.`
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled ? 'glass-nav' : 'bg-[#0B0F19]/80 backdrop-blur-md border-b border-white/[0.06]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        {/* Zone 1: Gold gradient brand wordmark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 gold-gradient-text sm:text-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] rounded-sm"
        >
          {BUSINESS_CONFIG.brandName}
        </a>

        {/* Zone 2: Clean single-line smooth-scroll links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {BUSINESS_CONFIG.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Glowing Gold primary CTA opening WhatsApp + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={bookNowWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#0B0F19] shadow-[0_0_24px_rgba(245,158,11,0.32)] transition-all duration-200 hover:bg-[#D97706] hover:shadow-[0_0_30px_rgba(245,158,11,0.45)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8FAFC]"
          >
            Book Now
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#131A2A]/80 text-[#F8FAFC] transition-colors hover:border-[#F59E0B]/50 hover:text-[#F59E0B] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-white/[0.08] bg-[#0B0F19]/95 backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
            {BUSINESS_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#CBD5E1] transition-colors hover:bg-[#131A2A] hover:text-[#F59E0B]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={bookNowWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="mt-2 inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#F59E0B] px-5 py-3 text-sm font-semibold text-[#0B0F19] shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-colors hover:bg-[#D97706]"
            >
              Book Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

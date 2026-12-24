import { useState } from 'react';
import {
  Globe,
  MapPin,
  MessageCircle,
  TrendingUp,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { SERVICES, ServiceCategory, ServiceItem } from '../data/businessConfig';

const FILTER_OPTIONS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'popular', label: 'Popular' },
  { id: 'premium', label: 'Premium' },
];

function ServiceIcon({ name }: { name: ServiceItem['icon'] }) {
  switch (name) {
    case 'globe':
      return <Globe className="h-5 w-5" aria-hidden="true" />;
    case 'map-pin':
      return <MapPin className="h-5 w-5" aria-hidden="true" />;
    case 'message-circle':
      return <MessageCircle className="h-5 w-5" aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp className="h-5 w-5" aria-hidden="true" />;
    case 'calendar':
      return <Calendar className="h-5 w-5" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="border-b border-white/[0.06] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2
              className="font-display font-bold tracking-tight text-[#F8FAFC]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', lineHeight: 1.18 }}
            >
              Digital Services Built for Local Growth
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
              Practical, measurable solutions designed to bring more calls, walk-ins, and
              WhatsApp bookings to your business every week.
            </p>
          </div>

          {/* Interactive category filter tabs */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-white/[0.08] bg-[#131A2A] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(option.id)}
                  className={`min-h-[38px] rounded-lg px-4 py-1.5 text-sm font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                    isActive
                      ? 'bg-[#F59E0B] text-[#0B0F19] shadow-sm'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services grid */}
        <div
          data-testid="services-grid"
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredServices.map((service) => (
            <article
              key={service.id}
              data-testid="service-card"
              className="surface-card flex flex-col rounded-2xl p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F59E0B]/12 text-[#F59E0B]">
                  <ServiceIcon name={service.icon} />
                </div>
                <span className="text-xs font-medium text-[#94A3B8] tabular-nums">
                  {service.number} · {service.categoryLabel}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold text-[#F8FAFC]">
                {service.title}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#94A3B8]">
                {service.description}
              </p>

              <div className="mt-5 border-t border-white/[0.06] pt-4 text-xs font-medium text-[#10B981]">
                {service.outcome}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

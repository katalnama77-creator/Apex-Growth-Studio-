import { useState } from 'react';
import { Star, ChevronDown } from 'lucide-react';
import { FAQS, TESTIMONIALS, TestimonialItem } from '../data/businessConfig';

function AvatarImage({ item }: { item: TestimonialItem }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const initials = item.name
      .split(' ')
      .filter((part) => !part.endsWith('.'))
      .slice(0, 2)
      .map((part) => part[0])
      .join('');
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#F59E0B]/40 bg-[#161F33] font-display text-sm font-bold text-[#F59E0B]">
        {initials}
      </div>
    );
  }

  return (
    <img
      src={item.avatar}
      alt={`Portrait of ${item.name}, ${item.business}`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-12 w-12 shrink-0 rounded-full border border-white/15 object-cover object-top"
    />
  );
}

export function ReviewsAndFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Client Testimonials */}
      <section id="reviews" className="border-b border-white/[0.06] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              className="font-display font-bold tracking-tight text-[#F8FAFC]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', lineHeight: 1.18 }}
            >
              Trusted by Business Owners Across India
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
              Real feedback from clinics, salons, and fitness studios who launched online
              with 3-day delivery and ₹0 advance payment.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((review) => (
              <article
                key={review.id}
                className="surface-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-[#F59E0B]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#F59E0B]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#E2E8F0]">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-5">
                  <p className="mb-4 text-xs font-semibold text-[#10B981]">
                    {review.metric}
                  </p>

                  <div className="flex items-center gap-3.5">
                    <AvatarImage item={review} />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F8FAFC]">
                        {review.name}
                      </p>
                      <p className="text-xs leading-snug text-[#CBD5E1]">
                        {review.business}
                      </p>
                      <p className="text-xs leading-snug text-[#94A3B8]">
                        {review.location}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2
              className="font-display font-bold tracking-tight text-[#F8FAFC]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', lineHeight: 1.18 }}
            >
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-[#94A3B8]">
              Clear answers about turnaround times, transparent INR pricing, and custom
              local business setups.
            </p>
          </div>

          <div className="mt-10 divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#131A2A]">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => toggleFaq(faq.id)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-white/[0.02] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F59E0B]"
                  >
                    <span className="text-sm font-semibold text-[#F8FAFC] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#F59E0B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      className="px-6 pb-5 pt-0 text-sm leading-relaxed text-[#94A3B8]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

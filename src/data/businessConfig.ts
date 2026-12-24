/**
 * Central business configuration for Apex Growth Studio.
 * Edit this file to quickly customize the site for any local business
 * (Clinic, Gym, Salon, Boutique, or Digital Agency).
 */

export type ServiceCategory = 'all' | 'popular' | 'premium';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  outcome: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  icon: 'globe' | 'map-pin' | 'message-circle' | 'trending-up' | 'calendar' | 'sparkles';
}

export interface PricingPlan {
  id: 'normal' | 'custom' | 'app';
  name: string;
  shortLabel: string;
  price: number;
  tagline: string;
  delivery: string;
  popular?: boolean;
  features: string[];
}

export interface AddonItem {
  id: 'domain' | 'seo' | 'whatsapp';
  name: string;
  price: number;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  business: string;
  location: string;
  rating: number;
  quote: string;
  metric: string;
  avatar: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS_CONFIG = {
  brandName: 'Apex Growth Studio',
  shortMark: 'AG',
  serviceBadge: '100% Online Service • Fast 3-Day Delivery Anywhere in India',
  deliveryGuarantee: '3-Day Guaranteed Delivery',
  paymentGuarantee: 'Pay After Delivery (₹0 Advance)',
  workingHours: '10:00 AM – 8:00 PM (Mon – Sat)',
  phoneDisplay: '+91 79735 20937',
  whatsappNumber: '917973520937',
  email: 'hello@apexgrowthstudio.in',
  currencySymbol: '₹',
  heroImage: '/assets/aistudio/Laptop_displaying_business_growt__d84af161_dede00fc.png',
  heroStats: [
    { value: '4.9★', label: 'Google Rating', detail: '180+ verified reviews' },
    { value: '500+', label: 'Happy Clients', detail: 'Delivered across India' },
    { value: '3 Days', label: 'Fast Delivery', detail: 'Pay after delivery · ₹0 advance' },
  ],
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Calculator', href: '#calculator' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'FAQ', href: '#faq' },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'conversion-websites',
    number: '01',
    title: 'High-Converting Websites',
    description:
      'Mobile-first business websites engineered to load fast on 4G/5G and turn local search traffic anywhere in India into direct calls and bookings.',
    outcome: '3-day guaranteed delivery',
    category: 'popular',
    categoryLabel: 'Popular',
    icon: 'globe',
  },
  {
    id: 'google-maps-seo',
    number: '02',
    title: 'Google Maps & Local SEO',
    description:
      'Optimize your Google Business Profile, local keywords, and review flow so nearby customers searching for your service find you first.',
    outcome: 'Top 3 local pack focus',
    category: 'popular',
    categoryLabel: 'Popular',
    icon: 'map-pin',
  },
  {
    id: 'whatsapp-funnels',
    number: '03',
    title: 'WhatsApp Lead Automation',
    description:
      'Instant auto-replies, service catalogs, and pre-filled inquiry flows that respond to every prospect in seconds, even after closing hours.',
    outcome: 'Zero missed inquiries',
    category: 'popular',
    categoryLabel: 'Popular',
    icon: 'message-circle',
  },
  {
    id: 'performance-ads',
    number: '04',
    title: 'Meta & Google Ad Campaigns',
    description:
      'Hyper-local paid campaigns targeting high-intent audiences within your preferred city and pin codes across India.',
    outcome: 'Weekly ROI reporting',
    category: 'premium',
    categoryLabel: 'Premium',
    icon: 'trending-up',
  },
  {
    id: 'booking-systems',
    number: '05',
    title: 'Smart Appointment Booking',
    description:
      'Tailored scheduling flows for clinics, salons, and fitness studios with slot reminders that cut down last-minute cancellations.',
    outcome: 'Automated slot reminders',
    category: 'premium',
    categoryLabel: 'Premium',
    icon: 'calendar',
  },
  {
    id: 'brand-redesign',
    number: '06',
    title: 'Custom Mobile App Development',
    description:
      'End-to-end Android and iOS app experiences built alongside your website with custom booking, catalog, and customer workflows.',
    outcome: 'Complete custom functionality',
    category: 'premium',
    categoryLabel: 'Premium',
    icon: 'sparkles',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'normal',
    name: 'Normal Website',
    shortLabel: 'Normal',
    price: 3000,
    tagline: 'Clean, mobile-friendly ready-to-launch business website.',
    delivery: 'Fast 3-day delivery',
    features: [
      'Clean, mobile-friendly ready-to-launch business website',
      'Direct WhatsApp chat & booking button',
      'Fast 3-day delivery',
      'Pay after delivery (₹0 advance)',
    ],
  },
  {
    id: 'custom',
    name: 'Custom Website',
    shortLabel: 'Custom + 5 Features',
    price: 5000,
    tagline: 'Fully custom design tailored to your brand with your chosen features.',
    delivery: 'Fast 3-day delivery',
    popular: true,
    features: [
      'Fully custom design tailored to your brand',
      'Add any 5 custom features of your choice (e.g., Price Calculator, Gallery, Booking Form, FAQ, Reviews)',
      'Direct WhatsApp chat & booking button',
      'Fast 3-day delivery',
      'Pay after delivery (₹0 advance)',
    ],
  },
  {
    id: 'app',
    name: 'Full Custom Website + App',
    shortLabel: 'Unlimited Custom + App',
    price: 10000,
    tagline: 'Unlimited custom functionality for websites and mobile apps.',
    delivery: 'Priority 3-day setup',
    features: [
      'Unlimited custom features — add whatever you want',
      'Mobile App development also available with complete custom functionality',
      'Priority 3-day setup & full support',
      'Pay after delivery (₹0 advance)',
    ],
  },
];

export const ADDONS: AddonItem[] = [
  {
    id: 'domain',
    name: 'Custom Domain',
    price: 999,
    description: '1-year .in or .com domain registration with DNS and email routing.',
  },
  {
    id: 'seo',
    name: 'SEO Setup',
    price: 1499,
    description: 'Local keyword research, meta tags, schema markup, and Search Console setup.',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Automation',
    price: 1999,
    description: 'Instant greeting reply, quick-reply service menu, and follow-up templates.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rohit-mehta',
    name: 'Dr. Rohit Mehta',
    role: 'Founder & Lead Dentist',
    business: 'Mehta Dental Care',
    location: 'Punjab, India',
    rating: 5,
    quote:
      'Everything was handled smoothly online on WhatsApp and delivered in exactly 3 days. Patients love tapping WhatsApp directly to confirm their slot, and paying only after delivery gave us total confidence.',
    metric: '+92% online appointments in 8 weeks',
    avatar: '/src/assets/images/client_dr_rohit_1798074418109.jpg',
  },
  {
    id: 'simran-kaur',
    name: 'Simran Kaur Bedi',
    role: 'Creative Director',
    business: 'Velvet Aura Salon',
    location: 'Chandigarh, India',
    rating: 5,
    quote:
      'Our old Instagram bio lost bridal inquiries every week. Apex Growth Studio built a custom website with all five features we wanted and automated WhatsApp replies — now we answer every bride in under a minute.',
    metric: '3.2x faster bridal inquiry response',
    avatar: '/src/assets/images/client_simran_kaur_1798074415466.jpg',
  },
  {
    id: 'harpreet-gill',
    name: 'Harpreet Singh Gill',
    role: 'Owner',
    business: 'IronPulse Fitness Club',
    location: 'Ludhiana, India',
    rating: 5,
    quote:
      'The ₹5,000 Custom Website package paid for itself in the first week. Zero advance payment, clear INR pricing, and fast support right on WhatsApp whenever we update an offer.',
    metric: '44 new gym memberships in Month 1',
    avatar: '/src/assets/images/client_harpreet_gill_1798074417484.jpg',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'timeline',
    question: 'How does 3-Day Guaranteed Delivery work?',
    answer:
      'Once you share your business details, logo, and preferred package on WhatsApp, our team delivers your Normal Website (₹3,000), Custom Website (₹5,000), or Full Custom Website + App setup (₹10,000) within 3 days — 100% online anywhere in India.',
  },
  {
    id: 'pay-after-delivery',
    question: 'Do I really pay ₹0 advance before delivery?',
    answer:
      'Yes. We work on a Pay After Delivery (₹0 Advance) model. Review your live website demo, confirm everything matches your expectations, and only then complete payment with zero hidden charges.',
  },
  {
    id: 'custom-features',
    question: 'What custom features can I include in the ₹5,000 and ₹10,000 plans?',
    answer:
      'With the Custom Website (₹5,000), pick any 5 features such as a Price Calculator, Gallery, Booking Form, FAQ, Reviews, or Catalog. With Full Custom Website + App (₹10,000), you get unlimited custom features plus mobile app development.',
  },
  {
    id: 'online-process',
    question: 'Do I need to visit an office in person?',
    answer:
      'Not at all. We are a 100% online service delivering anywhere in India. Every step — from choosing features and reviewing previews to final launch — happens conveniently over WhatsApp (+91 79735 20937).',
  },
];

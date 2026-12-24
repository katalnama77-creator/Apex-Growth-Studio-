/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AddonItem, PricingPlan } from './data/businessConfig';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { PricingCalculatorSection } from './components/PricingCalculatorSection';
import { BookingFormSection } from './components/BookingFormSection';
import { ReviewsAndFaqSection } from './components/ReviewsAndFaqSection';
import { FooterAndFloatingWhatsApp } from './components/FooterAndFloatingWhatsApp';

export default function App() {
  const [selectedPlanId, setSelectedPlanId] = useState<PricingPlan['id']>('custom');
  const [selectedAddonIds, setSelectedAddonIds] = useState<AddonItem['id'][]>([]);

  const handleToggleAddon = (addonId: AddonItem['id']) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-[#F8FAFC]">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <PricingCalculatorSection
          selectedPlanId={selectedPlanId}
          onSelectPlan={setSelectedPlanId}
          selectedAddonIds={selectedAddonIds}
          onToggleAddon={handleToggleAddon}
        />
        <BookingFormSection
          selectedPlanId={selectedPlanId}
          onSelectPlan={setSelectedPlanId}
          selectedAddonIds={selectedAddonIds}
        />
        <ReviewsAndFaqSection />
      </main>
      <FooterAndFloatingWhatsApp />
    </div>
  );
}

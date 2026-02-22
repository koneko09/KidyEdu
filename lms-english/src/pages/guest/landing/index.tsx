import { useEffect, type FC } from 'react';
import { useLocation } from 'react-router-dom';
import {
  HeroSection,
  FeaturesSection,
  HowItWorksSection,
  FAQSection,
  PricingSection,
  TestimonialsSection,
  CTASection,
} from './components';
import { GuestLayout } from '@/layouts/guest-layout';

export const LandingPage: FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      return;
    }

    const sectionId = location.hash.replace('#', '');
    const target = document.getElementById(sectionId);
    if (!target) {
      return;
    }

    const headerOffset = 88;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.setTimeout(() => {
      window.scrollTo({ top, behavior: 'smooth' });
    }, 0);
  }, [location.hash, location.pathname]);

  return (
    <GuestLayout>
      <div id="hero">
        <HeroSection />
      </div>
      <div id="features">
        <FeaturesSection />
      </div>
      <div id="how-it-works">
        <HowItWorksSection />
      </div>
      <div id="faq">
        <FAQSection />
      </div>
      <div id="pricing">
        <PricingSection />
      </div>
      <div id="testimonials">
        <TestimonialsSection />
      </div>
      <div id="cta">
        <CTASection />
      </div>
    </GuestLayout>
  );
};

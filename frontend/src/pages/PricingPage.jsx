import { useEffect } from 'react';
import PricingSection from '../components/PricingSection';
import FaqSection from '../components/FaqSection';
import CtaSection from '../components/CtaSection';

function PricingPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <PricingSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}

export default PricingPage;

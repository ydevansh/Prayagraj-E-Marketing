import { useEffect } from 'react';
import ServicesSection from '../components/ServicesSection';
import ProcessSection from '../components/ProcessSection';
import CtaSection from '../components/CtaSection';

function ServicesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <ServicesSection />
      <ProcessSection />
      <CtaSection />
    </>
  );
}

export default ServicesPage;

import { useEffect } from 'react';
import PortfolioSection from '../components/PortfolioSection';
import CtaSection from '../components/CtaSection';

function PortfolioPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <PortfolioSection showViewAll={false} />
      <CtaSection />
    </>
  );
}

export default PortfolioPage;

import { useEffect } from 'react';
import BlogSection from '../components/BlogSection';
import CtaSection from '../components/CtaSection';

function BlogPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <BlogSection />
      <CtaSection />
    </>
  );
}

export default BlogPage;

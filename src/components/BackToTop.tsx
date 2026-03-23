import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const BackToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handler = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-gold text-navy flex items-center justify-center transition-all duration-300 hover:bg-gold-light"
      aria-label="Back to top"
      style={{ backgroundColor: 'hsl(43 52% 54%)', color: 'hsl(216 56% 10%)' }}
    >
      <ArrowUp size={20} />
    </button>
  );
};

export default BackToTop;

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const testimonials = [
  { text: 'Adv. Rajendran handled my property dispute with extraordinary thoroughness. He explained every legal nuance in plain Tamil, kept me informed at every stage, and ultimately secured a complete victory before the High Court. I am deeply grateful.', name: 'Murugesan K.', type: 'Property Litigation' },
  { text: 'When my brother faced serious criminal charges, we were terrified. Adv. Rajendran\'s calm authority and brilliant legal strategy resulted in anticipatory bail within days. His knowledge of the High Court is unmatched in my experience.', name: 'Priya S.', type: 'Criminal Defense' },
  { text: 'Our company\'s commercial dispute had been dragging for years with a previous advocate. Adv. Rajendran took over the matter, restructured our entire legal approach, and secured enforcement of our arbitration award within months.', name: 'Anand R.', type: 'Corporate Litigation' },
  { text: 'I approached Adv. Rajendran for a writ petition against an unfair government order. He filed a well-researched petition that resulted in a stay order within two hearings. His constitutional law expertise is exceptional.', name: 'Lakshmi V.', type: 'Constitutional Writ' },
  { text: 'My custody matter was emotionally devastating. Adv. Rajendran handled it with both legal precision and genuine human empathy. He fought relentlessly for my child\'s best interests and the court ruled in our favor.', name: 'Selvam T.', type: 'Family Law' },
];

const GoldStar = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="hsl(43 52% 54%)" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const TestimonialsSection = () => {
  const ref = useScrollReveal(100);
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(testimonials.length / perPage);
  const visible = testimonials.slice(page * perPage, page * perPage + perPage);

  return (
    <section id="testimonials" className="py-28 lg:py-32" style={{ backgroundColor: 'hsl(40 44% 90%)' }}>
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <p className="fade-up section-label mb-3">CLIENT VOICES</p>
        <div className="fade-up gold-rule-left mb-6" style={{ background: 'hsl(43 52% 54%)' }} />
        <h2 className="fade-up section-title-dark mb-4">Client Testimonials</h2>
        <p className="fade-up font-body text-grey text-base mb-12" style={{ color: 'hsl(226 10% 58%)' }}>Accounts from those who have placed their trust in our representation</p>

        <div className="fade-up flex items-center gap-4 mb-8 justify-end">
          <button
            onClick={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0}
            className="w-10 h-10 flex items-center justify-center border transition-colors duration-300 disabled:opacity-30"
            style={{ borderColor: 'hsl(43 52% 54%)', color: 'hsl(43 52% 54%)' }}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            className="w-10 h-10 flex items-center justify-center border transition-colors duration-300 disabled:opacity-30"
            style={{ borderColor: 'hsl(43 52% 54%)', color: 'hsl(43 52% 54%)' }}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((t, i) => (
            <div key={i} className="fade-up relative p-8" style={{ backgroundColor: '#ffffff', border: '1px solid hsl(43 52% 54% / 0.2)', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
              <span className="font-display text-[96px] leading-none absolute top-4 left-6" style={{ color: 'hsl(43 52% 54% / 0.3)' }}>&ldquo;</span>
              <p className="relative z-10 font-accent text-lg leading-[1.8] mb-6 pt-10" style={{ color: 'hsl(16 36% 12%)' }}>{t.text}</p>
              <div className="h-[1px] mb-4" style={{ background: 'hsl(43 52% 54%)' }} />
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, j) => <GoldStar key={j} />)}
              </div>
              <p className="font-display text-base font-bold" style={{ color: 'hsl(216 56% 10%)' }}>{t.name}</p>
              <p className="font-body text-gold uppercase text-[11px] tracking-[0.15em]" style={{ color: 'hsl(43 52% 54%)' }}>{t.type}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

import { GraduationCap, Building2, Scale, Landmark, Award, Star } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const timeline = [
  { year: '2006', icon: GraduationCap, title: 'Enrolled as Advocate', desc: 'Enrolled with the Bar Council of Tamil Nadu following completion of LLB. Took the advocate\'s oath and commenced legal practice with a commitment to constitutional values.' },
  { year: '2008', icon: Building2, title: 'High Court Junior Advocate', desc: 'Commenced practice as Junior Advocate in the chambers of a Senior Advocate at the High Court of Madras. Gained foundational expertise in writ matters and civil litigation.' },
  { year: '2012', icon: Scale, title: 'Independent Practice Established', desc: 'Established independent chambers at the High Court of Madras. Built a diverse client base spanning criminal defense, civil disputes, and constitutional matters.' },
  { year: '2016', icon: Landmark, title: 'Constitutional Bench Appearance', desc: 'Appeared before the Division Bench of the High Court of Madras in a significant constitutional matter involving fundamental rights, setting an important precedent.' },
  { year: '2019', icon: Award, title: 'Panel Advocate Appointment', desc: 'Appointed as Panel Advocate representing institutional clients before the High Court of Madras, recognizing consistent excellence in legal representation.' },
  { year: '2024', icon: Star, title: '600+ Matters Milestone', desc: 'Surpassed 600 matters argued across all benches of the High Court of Madras, consolidating a reputation for thorough preparation and reliable client outcomes.' },
];

const causeList = [
  'CAUSE NO. 001 | 2006 \u2014 Enrolled at Bar Council of Tamil Nadu',
  'CAUSE NO. 047 | 2010 \u2014 First appearance before Division Bench',
  'CAUSE NO. 213 | 2015 \u2014 Lead counsel in landmark property matter',
  'CAUSE NO. 489 | 2020 \u2014 Constitutional writ \u2014 Fundamental Rights vindicated',
  'CAUSE NO. 600+ | 2024 \u2014 Milestone: Sixth century of High Court appearances',
];

const ExperienceSection = () => {
  const ref = useScrollReveal(120);

  return (
    <section id="experience" className="relative py-28 lg:py-32" style={{ backgroundColor: 'hsl(40 44% 90%)' }}>
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <p className="fade-up section-label mb-3">MY JOURNEY</p>
        <div className="fade-up gold-rule-left mb-6" style={{ background: 'hsl(43 52% 54%)' }} />
        <h2 className="fade-up section-title-dark mb-4">Professional Journey</h2>
        <p className="fade-up font-body text-grey text-base mb-16" style={{ color: 'hsl(226 10% 58%)' }}>Eighteen years of dedicated practice at the highest court of Tamil Nadu</p>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px]" style={{ backgroundColor: 'hsl(43 52% 54%)' }} />
          <div className="md:hidden absolute left-4 top-0 bottom-0 w-[1px]" style={{ backgroundColor: 'hsl(43 52% 54%)' }} />

          {timeline.map((entry, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div key={i} className="fade-up relative mb-16 last:mb-0">
                {/* Dot */}
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full z-10" style={{ backgroundColor: 'hsl(43 52% 54%)' }} />
                <div className="md:hidden absolute left-4 -translate-x-1/2 w-3 h-3 rounded-full z-10" style={{ backgroundColor: 'hsl(43 52% 54%)' }} />

                <div className={`md:grid md:grid-cols-2 md:gap-12 pl-10 md:pl-0`}>
                  <div className={isLeft ? 'md:text-right md:pr-12' : 'md:col-start-2 md:pl-12'}>
                    <div className="inline-flex items-center gap-3 mb-3 p-2 px-3" style={{ backgroundColor: 'hsl(222 38% 15%)' }}>
                      <entry.icon size={18} style={{ color: 'hsl(43 52% 54%)' }} />
                    </div>
                    <p className="font-display text-gold text-lg font-bold mb-1" style={{ color: 'hsl(43 52% 54%)' }}>{entry.year}</p>
                    <h3 className="font-display text-navy text-xl mb-2" style={{ color: 'hsl(216 56% 10%)' }}>{entry.title}</h3>
                    <p className="font-body text-grey text-[15px] leading-[1.7]" style={{ color: 'hsl(226 10% 58%)' }}>{entry.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Courtroom Chronicle */}
        <div className="mt-20">
          <h3 className="fade-up font-display text-navy text-2xl mb-6" style={{ color: 'hsl(216 56% 10%)' }}>Courtroom Chronicle</h3>
          <div className="fade-up p-6" style={{ backgroundColor: 'hsl(216 72% 6%)' }}>
            {causeList.map((item, i) => (
              <div
                key={i}
                className="py-3 px-4 font-mono text-gold text-sm border-l-2 border-transparent hover:border-l-2 transition-all duration-300 cursor-default"
                style={{ color: 'hsl(43 52% 54%)', fontFamily: '"Courier Prime", monospace' }}
                onMouseEnter={(e) => (e.currentTarget.style.borderLeftColor = 'hsl(43 52% 54%)')}
                onMouseLeave={(e) => (e.currentTarget.style.borderLeftColor = 'transparent')}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

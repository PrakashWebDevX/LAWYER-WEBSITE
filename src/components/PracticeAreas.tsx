import { Shield, FileText, Landmark, Users, Home, Briefcase, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const areas = [
  { icon: Shield, title: 'Criminal Law', desc: 'Comprehensive defense and prosecution in criminal matters before the High Court of Madras. Bail applications, revision petitions, anticipatory bail, and criminal appeals handled with strategic precision.', link: '#contact' },
  { icon: FileText, title: 'Civil Litigation', desc: 'Property disputes, injunctions, recovery suits, money decrees, and civil appeals before the High Court. Expert representation in complex multi-party civil matters and execution proceedings.', link: '#contact' },
  { icon: Landmark, title: 'Constitutional Law', desc: 'Writ petitions under Articles 226 and 32, Public Interest Litigations, fundamental rights enforcement, and challenges to government orders before the High Court of Madras.', link: '#contact' },
  { icon: Users, title: 'Family & Matrimonial', desc: 'Divorce petitions, child custody, maintenance, Domestic Violence Act matters, POCSO cases, and matrimonial property disputes handled with sensitivity and legal rigor.', link: '#contact' },
  { icon: Home, title: 'Property & Real Estate', desc: 'Title disputes, partition suits, land acquisition challenges, encroachment matters, and registration disputes. Thorough title verification and strategic litigation support.', link: '#contact' },
  { icon: Briefcase, title: 'Corporate & Commercial', desc: 'Contract disputes, commercial arbitration, company law matters, cheque dishonor cases under Section 138 NI Act, and recovery proceedings before the High Court.', link: '#contact' },
];

const PracticeAreas = () => {
  const ref = useScrollReveal(100);

  return (
    <section id="practice" className="relative py-28 lg:py-32 overflow-hidden" style={{ backgroundColor: 'hsl(222 38% 15%)' }}>
      <div className="watermark left-1/2 -translate-x-1/2 top-10">III</div>
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <p className="fade-up section-label mb-3">WHAT I DO</p>
        <div className="fade-up gold-rule-left mb-6" style={{ background: 'hsl(43 52% 54%)' }} />
        <h2 className="fade-up section-title mb-4">Areas of Practice</h2>
        <p className="fade-up section-subtitle mb-16">Comprehensive legal representation across multiple domains of Tamil Nadu and Indian law</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-[1px]">
          {areas.map((area, i) => (
            <div
              key={i}
              className="fade-up group p-9 transition-all duration-300 hover:-translate-y-1 relative"
              style={{ backgroundColor: 'hsl(216 56% 10%)' }}
            >
              {/* Animated top border */}
              <div className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500" style={{ backgroundColor: 'hsl(43 52% 54%)' }} />
              <area.icon size={28} className="mb-5" style={{ color: 'hsl(43 52% 54%)' }} />
              <h3 className="font-display text-warm text-[22px] mb-4" style={{ color: 'hsl(37 30% 95%)' }}>{area.title}</h3>
              <p className="font-body text-grey text-[15px] leading-[1.7] mb-5" style={{ color: 'hsl(226 10% 58%)' }}>{area.desc}</p>
              <a
                href={area.link}
                className="inline-flex items-center gap-1 font-body uppercase text-[11px] tracking-[0.1em] transition-all duration-200 hover:gap-2 hover:underline underline-offset-4"
                style={{ color: 'hsl(43 52% 54%)' }}
              >
                Learn More <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;

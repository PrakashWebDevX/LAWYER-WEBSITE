import { GraduationCap, Scale, Building2, Award } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const highlights = [
  { icon: GraduationCap, title: 'Legal Education', text: 'BL, LLB \u2014 Tamil Nadu Law College. Specialized in Constitutional and Criminal Law.' },
  { icon: Scale, title: 'Bar Enrollment', text: 'Enrolled with Bar Council of Tamil Nadu, 2006. Reg. No. TNS/XXXX/2006.' },
  { icon: Building2, title: 'Court Practice', text: 'Exclusive practice at High Court of Madras \u2014 Division Bench, Single Bench, and Writ Courts.' },
  { icon: Award, title: 'Core Specialization', text: 'Civil Litigation, Criminal Defense, Constitutional Writs, and Family Law.' },
];

const AboutSection = () => {
  const ref = useScrollReveal(120);

  return (
    <section id="about" className="relative py-28 lg:py-32 bg-navy" style={{ backgroundColor: 'hsl(216 56% 10%)' }}>
      <div className="watermark right-0 top-0">I</div>
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <p className="fade-up section-label mb-3">WHO I AM</p>
        <div className="fade-up gold-rule-left mb-6" style={{ background: 'hsl(43 52% 54%)' }} />
        <h2 className="fade-up section-title mb-16">A Dedicated Advocate for Your Rights</h2>

        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Quote */}
          <div className="fade-up">
            <span className="font-display text-gold text-[120px] leading-none block -mb-12" style={{ color: 'hsl(43 52% 54%)' }}>&ldquo;</span>
            <blockquote className="font-accent text-gold-light text-2xl leading-[1.6] mb-6" style={{ color: 'hsl(40 62% 68%)' }}>
              The law is not just a profession &mdash; it is a pledge to protect every individual&apos;s fundamental rights, regardless of their station in life.
            </blockquote>
            <div className="gold-rule-left mb-3" style={{ background: 'hsl(43 52% 54%)' }} />
            <span className="font-body text-grey uppercase text-xs tracking-widest" style={{ color: 'hsl(226 10% 58%)', fontVariant: 'small-caps' }}>Adv. S. Rajendran</span>
          </div>

          {/* Bio */}
          <div className="fade-up space-y-5">
            <p className="font-body text-grey text-base leading-[1.9]" style={{ color: 'hsl(226 10% 58%)' }}>
              Adv. S. Rajendran holds a Bachelor of Law (BL) and LLB from a premier Tamil Nadu institution, and has been enrolled with the Bar Council of Tamil Nadu since 2006. His practice spans over 18 years of exclusive High Court appearances.
            </p>
            <p className="font-body text-grey text-base leading-[1.9]" style={{ color: 'hsl(226 10% 58%)' }}>
              Specializing in Constitutional Law, Criminal Defense, and Civil Litigation, he has represented individuals, corporations, and government bodies before the Division Bench and Single Bench of the High Court of Madras.
            </p>
            <p className="font-body text-grey text-base leading-[1.9]" style={{ color: 'hsl(226 10% 58%)' }}>
              His approach is rooted in meticulous research, client transparency, and a deep respect for the judicial process. He is committed to ensuring that justice remains accessible to all.
            </p>
          </div>
        </div>

        {/* Highlight boxes */}
        <div className="grid md:grid-cols-2 gap-[1px]">
          {highlights.map((item, i) => (
            <div key={i} className="fade-up bg-navy-mid p-6 border border-gold-subtle" style={{ backgroundColor: 'hsl(222 38% 15%)', borderColor: 'hsl(43 52% 54% / 0.2)' }}>
              <item.icon size={24} className="text-gold mb-4" style={{ color: 'hsl(43 52% 54%)' }} />
              <h3 className="font-display text-warm text-lg mb-2" style={{ color: 'hsl(37 30% 95%)' }}>{item.title}</h3>
              <p className="font-body text-grey text-sm" style={{ color: 'hsl(226 10% 58%)' }}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

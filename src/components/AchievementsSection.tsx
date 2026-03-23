import { Award } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const cases = [
  { badge: 'CONSTITUTIONAL LAW', year: '2016', title: 'Fundamental Rights Writ \u2014 State Government Order Challenge', court: 'High Court of Madras \u2014 Division Bench', desc: 'Successfully challenged a government order infringing upon the fundamental rights of a class of citizens. The Division Bench granted relief and quashed the impugned order.', outcome: 'Favorable Judgment \u2014 Order Quashed' },
  { badge: 'CRIMINAL LAW', year: '2019', title: 'Anticipatory Bail in High-Profile Financial Fraud Matter', court: 'High Court of Madras \u2014 Single Bench', desc: 'Secured anticipatory bail for the accused in a complex multi-crore financial fraud case, arguing absence of flight risk and cooperation with investigation.', outcome: 'Bail Granted \u2014 Client Protected' },
  { badge: 'CIVIL LITIGATION', year: '2021', title: 'Property Title Dispute \u2014 Multi-Generation Family Matter', court: 'High Court of Madras \u2014 Civil Appellate Side', desc: 'Represented the rightful legal heirs in a complex title dispute spanning three generations. The High Court upheld the original title deed and granted permanent injunction.', outcome: 'Decree Confirmed \u2014 Title Upheld' },
  { badge: 'PROPERTY LAW', year: '2022', title: 'Land Acquisition Challenge \u2014 Agricultural Land', court: 'High Court of Madras', desc: 'Successfully challenged inadequate compensation in a government land acquisition matter affecting 40+ farmers. Enhanced compensation awarded by the court.', outcome: 'Enhanced Compensation Ordered' },
  { badge: 'FAMILY LAW', year: '2023', title: 'Child Custody \u2014 International Jurisdiction Matter', court: 'High Court of Madras \u2014 Family Court Appeal', desc: 'Represented a parent in a contested international child custody matter. The court awarded primary custody to our client based on the best interests of the child principle.', outcome: 'Custody Awarded to Client' },
  { badge: 'CORPORATE LAW', year: '2024', title: 'Commercial Arbitration Award Enforcement', court: 'High Court of Madras \u2014 Commercial Division', desc: 'Successfully enforced a domestic arbitration award against a defaulting corporate entity. Full recovery of dues plus interest awarded.', outcome: 'Award Enforced \u2014 Full Recovery' },
];

const awards = [
  'Tamil Nadu Bar Association \u2014 Distinguished Practice Award 2022',
  'Legal Aid Excellence \u2014 District Legal Services Authority 2020',
  '600+ High Court Appearances \u2014 Verified Record',
  'Pro Bono Champion \u2014 50+ Free Legal Aid Cases',
  'Constitutional Law Specialist \u2014 Recognized by Peers',
];

const AchievementsSection = () => {
  const ref = useScrollReveal(100);

  return (
    <section id="achievements" className="relative py-28 lg:py-32 bg-navy overflow-hidden" style={{ backgroundColor: 'hsl(216 56% 10%)' }}>
      <div className="watermark right-10 top-10">V</div>
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <p className="fade-up section-label mb-3">TRACK RECORD</p>
        <div className="fade-up gold-rule-left mb-6" style={{ background: 'hsl(43 52% 54%)' }} />
        <h2 className="fade-up section-title mb-4">Notable Matters & Achievements</h2>
        <p className="fade-up section-subtitle mb-16">A selection of significant matters handled before the High Court of Madras</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <div key={i} className="fade-up p-8 border" style={{ backgroundColor: 'hsl(222 38% 15%)', borderColor: 'hsl(43 52% 54% / 0.15)', borderBottomWidth: '2px', borderBottomColor: 'hsl(43 52% 54%)' }}>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-body uppercase text-[10px] tracking-[0.15em] px-2 py-1 border" style={{ color: 'hsl(43 52% 54%)', borderColor: 'hsl(43 52% 54%)' }}>{c.badge}</span>
                <span className="font-accent text-grey text-sm" style={{ color: 'hsl(226 10% 58%)' }}>{c.year}</span>
              </div>
              <h3 className="font-display text-warm text-xl mb-2" style={{ color: 'hsl(37 30% 95%)' }}>{c.title}</h3>
              <p className="font-body text-grey text-[13px] mb-3" style={{ color: 'hsl(226 10% 58%)' }}>{c.court}</p>
              <p className="font-body text-grey text-sm leading-[1.7] mb-4" style={{ color: 'hsl(226 10% 58%)' }}>{c.desc}</p>
              <span className="inline-block font-body uppercase text-[11px] px-3 py-1.5" style={{ color: 'hsl(43 52% 54%)', backgroundColor: 'hsl(43 52% 54% / 0.1)', border: '1px solid hsl(43 52% 54% / 0.3)' }}>{c.outcome}</span>
            </div>
          ))}
        </div>

        {/* Awards strip */}
        <div className="mt-20 overflow-hidden">
          <p className="fade-up font-body text-gold uppercase text-[11px] tracking-[0.15em] mb-6" style={{ color: 'hsl(43 52% 54%)', fontVariant: 'small-caps' }}>AWARDS & RECOGNITION</p>
          <div className="fade-up relative flex overflow-hidden w-full group pb-4">
            <div className="flex w-max animate-marquee gap-8 group-hover:[animation-play-state:paused]">
              {[...awards, ...awards].map((a, i) => (
                <div key={i} className="flex items-center gap-3 whitespace-nowrap shrink-0">
                  <Award size={18} style={{ color: 'hsl(43 52% 54%)' }} />
                  <span className="font-body text-warm text-sm" style={{ color: 'hsl(37 30% 95%)' }}>{a}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;

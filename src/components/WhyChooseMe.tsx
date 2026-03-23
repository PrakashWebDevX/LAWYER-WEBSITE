import { CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const features = [
  { title: 'High Court Expertise', desc: 'Eighteen years of exclusive practice at the High Court of Madras. No district court generalist \u2014 a specialist who knows the procedures, judges, and precedents of the High Court intimately.' },
  { title: 'Client-Centered Communication', desc: 'Every client receives direct access, regular case updates, and plain-language explanations of complex legal developments. You are never left wondering about your matter.' },
  { title: 'Research-Driven Strategy', desc: 'Every case is backed by thorough legal research, comprehensive study of relevant precedents, and a written strategy note before proceedings commence.' },
  { title: 'Proven Track Record', desc: 'Over 600 matters argued with a consistent record of favorable outcomes across criminal, civil, constitutional, and family law before the High Court of Madras.' },
  { title: 'Tamil Nadu Law Specialist', desc: 'Deep expertise in Tamil Nadu-specific statutes, local government orders, revenue laws, and High Court of Madras procedural rules that national firms often overlook.' },
];

const WhyChooseMe = () => {
  const ref = useScrollReveal(100);

  return (
    <section className="relative overflow-hidden">
      <div ref={ref} className="grid lg:grid-cols-2">
        {/* Left side */}
        <div className="bg-navy py-24 px-6 lg:px-16" style={{ backgroundColor: 'hsl(216 56% 10%)' }}>
          <p className="fade-up section-label mb-3">THE DIFFERENCE</p>
          <div className="fade-up gold-rule-left mb-6" style={{ background: 'hsl(43 52% 54%)' }} />
          <h2 className="fade-up font-display text-warm text-3xl lg:text-[44px] leading-tight mb-8" style={{ color: 'hsl(37 30% 95%)' }}>Why Clients Trust Me</h2>
          <div className="fade-up gold-rule-left mb-10" style={{ background: 'hsl(43 52% 54%)' }} />

          <div className="space-y-0">
            {features.map((f, i) => (
              <div key={i} className="fade-up flex gap-4 py-5" style={{ borderBottom: '1px solid hsl(43 52% 54% / 0.1)' }}>
                <CheckCircle2 size={20} className="shrink-0 mt-1" style={{ color: 'hsl(43 52% 54%)' }} />
                <div>
                  <h3 className="font-display text-warm text-lg mb-1" style={{ color: 'hsl(37 30% 95%)' }}>{f.title}</h3>
                  <p className="font-body text-grey text-sm leading-[1.7]" style={{ color: 'hsl(226 10% 58%)' }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right side */}
        <div
          className="py-24 px-6 lg:px-16 flex flex-col items-center justify-center relative"
          style={{
            backgroundColor: 'hsl(222 38% 15%)',
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23C9A84C' stroke-width='0.5' opacity='0.1'%3E%3Cpath d='M0 30 L30 0 L60 30 L30 60Z'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        >
          <div className="fade-up text-center space-y-8">
            <div>
              <span className="font-display text-8xl lg:text-[96px] font-bold" style={{ color: 'hsl(43 52% 54%)' }}>600+</span>
              <p className="font-body text-warm text-base uppercase tracking-[0.2em] mt-2" style={{ color: 'hsl(37 30% 95%)' }}>Cases Handled</p>
            </div>
            <div className="gold-rule mx-auto" style={{ width: '80px', background: 'hsl(43 52% 54%)' }} />
            <div>
              <span className="font-display text-6xl lg:text-7xl font-bold" style={{ color: 'hsl(43 52% 54%)' }}>18+</span>
              <p className="font-body text-warm text-sm uppercase tracking-[0.2em] mt-2" style={{ color: 'hsl(37 30% 95%)' }}>Years at the High Court</p>
            </div>
            <div className="gold-rule mx-auto" style={{ width: '80px', background: 'hsl(43 52% 54%)' }} />
            <div>
              <span className="font-display text-6xl lg:text-7xl font-bold" style={{ color: 'hsl(43 52% 54%)' }}>100%</span>
              <p className="font-body text-warm text-sm uppercase tracking-[0.2em] mt-2" style={{ color: 'hsl(37 30% 95%)' }}>High Court Exclusive Practice</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMe;

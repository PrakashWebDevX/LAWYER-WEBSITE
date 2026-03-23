import { Phone, FileText, BookOpen, Scale, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const steps = [
  { icon: Phone, title: 'Initial Consultation', desc: 'A confidential call to understand your matter.' },
  { icon: FileText, title: 'Document Review', desc: 'Thorough examination of all case documents.' },
  { icon: BookOpen, title: 'Legal Strategy', desc: 'A written strategy note prepared for your case.' },
  { icon: Scale, title: 'Court Representation', desc: 'Expert appearances at every hearing.' },
  { icon: CheckCircle2, title: 'Resolution & Follow-Up', desc: 'Post-judgment support and compliance guidance.' },
];

const ConsultationFlow = () => {
  const ref = useScrollReveal(120);

  return (
    <section className="py-24 lg:py-28 bg-navy" style={{ backgroundColor: 'hsl(216 56% 10%)' }}>
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <p className="fade-up section-label text-center mb-3">THE PROCESS</p>
        <h2 className="fade-up section-title text-center mb-16">How We Work Together</h2>

        <div className="fade-up relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-6 left-[10%] right-[10%] h-[1px]" style={{ backgroundColor: 'hsl(43 52% 54% / 0.3)' }} />

          {steps.map((step, i) => (
            <div key={i} className="flex-1 flex flex-col items-center text-center relative z-10">
              <div className="w-12 h-12 flex items-center justify-center mb-4" style={{ backgroundColor: 'hsl(222 38% 15%)', border: '1px solid hsl(43 52% 54% / 0.3)' }}>
                <step.icon size={22} style={{ color: 'hsl(43 52% 54%)' }} />
              </div>
              <h3 className="font-display text-warm text-base mb-2" style={{ color: 'hsl(37 30% 95%)' }}>{step.title}</h3>
              <p className="font-body text-grey text-sm max-w-[180px]" style={{ color: 'hsl(226 10% 58%)' }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConsultationFlow;

import { Scale, ArrowRight, ChevronDown } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const HeroSection = () => {
  const ref = useScrollReveal(150);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-navy grain-overlay overflow-hidden"
      style={{ backgroundColor: 'hsl(216 56% 10%)' }}
    >
      {/* Diagonal line pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 40px, hsl(43 52% 54%) 40px, hsl(43 52% 54%) 41px)',
        }}
      />
      {/* Radial gold glow */}
      <div
        className="absolute bottom-0 left-0 w-[600px] h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(circle at center, hsl(43 52% 54% / 0.08), transparent 70%)' }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full grid lg:grid-cols-5 gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-3">
          <p className="fade-up font-accent text-gold tracking-[0.2em] text-[13px] mb-4" style={{ color: 'hsl(43 52% 54%)' }}>
            ADVOCATE | HIGH COURT OF MADRAS
          </p>
          <div className="fade-up gold-rule-left mb-8" style={{ background: 'hsl(43 52% 54%)' }} />
          <h1 className="fade-up font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
            <span className="text-warm block" style={{ color: 'hsl(37 30% 95%)' }}>Justice Through</span>
            <span className="text-warm block" style={{ color: 'hsl(37 30% 95%)' }}>Expertise &</span>
            <span className="text-gold block" style={{ color: 'hsl(43 52% 54%)', textShadow: '0 0 40px hsl(43 52% 54% / 0.3)' }}>Integrity</span>
          </h1>
          <p className="fade-up font-body text-[17px] leading-[1.8] text-grey max-w-xl mb-10" style={{ color: 'hsl(226 10% 58%)' }}>
            With over 18 years of distinguished practice at the High Court of Tamil Nadu, I represent clients with precision, dedication, and an unwavering commitment to the rule of law. Every matter receives the full weight of my expertise.
          </p>

          <div className="fade-up flex flex-wrap gap-4 mb-10">
            <a href="#contact" className="btn-gold inline-flex items-center gap-2">
              <Scale size={16} />
              Schedule a Consultation
            </a>
            <a href="#practice" className="btn-gold-outline inline-flex items-center gap-2">
              View Practice Areas
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="fade-up flex items-center gap-4 flex-wrap">
            {['600+ Cases Handled', '18+ Years Practice', 'High Court Certified'].map((stat, i) => (
              <span key={i} className="flex items-center gap-4">
                <span className="font-accent text-gold text-[15px]" style={{ color: 'hsl(43 52% 54%)' }}>{stat}</span>
                {i < 2 && <span className="w-[1px] h-4" style={{ backgroundColor: 'hsl(43 52% 54% / 0.3)' }} />}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column — Photo Placeholder */}
        <div className="lg:col-span-2 flex justify-center">
          <div className="relative">
            {/* Gold glow behind */}
            <div className="absolute inset-0 -m-4" style={{ boxShadow: '0 0 80px hsl(43 52% 54% / 0.2)' }} />
            {/* Gold vertical line */}
            <div className="absolute left-[-24px] top-0 bottom-0 w-[1px]" style={{ backgroundColor: 'hsl(43 52% 54% / 0.3)' }} />
            {/* Frame with corner brackets */}
            <div className="relative w-[300px] h-[380px] md:w-[380px] md:h-[460px] flex flex-col items-center justify-center group" style={{ backgroundColor: 'hsl(222 38% 15%)' }}>
              {/* Image filling the box */}
              <div className="absolute inset-[12px] md:inset-[16px] overflow-hidden" style={{ backgroundColor: 'hsl(222 38% 10%)' }}>
                <img 
                  src="/lawyer-profile.jpg" 
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800' }}
                  alt="Adv. S. Rajendran" 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-700 saturate-[0.8] group-hover:saturate-100 group-hover:scale-105 transform" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(216,56%,10%)] via-[hsl(216,56%,10%,0.2)] to-transparent opacity-90" />
              </div>

              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-[30px] h-[30px] border-t-2 border-l-2 z-20 transition-all duration-500 group-hover:w-[40px] group-hover:h-[40px]" style={{ borderColor: 'hsl(43 52% 54%)' }} />
              <div className="absolute top-0 right-0 w-[30px] h-[30px] border-t-2 border-r-2 z-20 transition-all duration-500 group-hover:w-[40px] group-hover:h-[40px]" style={{ borderColor: 'hsl(43 52% 54%)' }} />
              <div className="absolute bottom-0 left-0 w-[30px] h-[30px] border-b-2 border-l-2 z-20 transition-all duration-500 group-hover:w-[40px] group-hover:h-[40px]" style={{ borderColor: 'hsl(43 52% 54%)' }} />
              <div className="absolute bottom-0 right-0 w-[30px] h-[30px] border-b-2 border-r-2 z-20 transition-all duration-500 group-hover:w-[40px] group-hover:h-[40px]" style={{ borderColor: 'hsl(43 52% 54%)' }} />
              
              {/* Text overlays */}
              <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center z-20 pointer-events-none">
                <span className="font-display text-gold text-3xl mb-1 drop-shadow-md" style={{ color: 'hsl(43 52% 54%)' }}>S. Rajendran</span>
                <span className="font-body text-warm/90 text-sm tracking-[0.2em] uppercase drop-shadow-md" style={{ color: 'hsl(37 30% 95% / 0.9)' }}>Advocate</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <ChevronDown size={24} className="text-gold animate-bounce-slow" style={{ color: 'hsl(43 52% 54%)' }} />
      </div>
    </section>
  );
};

export default HeroSection;

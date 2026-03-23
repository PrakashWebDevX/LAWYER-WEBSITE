import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

const quickLinks = ['Home', 'About', 'Experience', 'Achievements', 'Testimonials', 'Contact'];
const practiceLinks = ['Criminal Law', 'Civil Litigation', 'Constitutional Law', 'Family Law', 'Property Law', 'Corporate Law'];

const FooterSection = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ backgroundColor: 'hsl(216 80% 5%)' }}>
      <div className="border-t" style={{ borderColor: 'hsl(43 52% 54% / 0.15)' }}>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Col 1 */}
            <div>
              <h3 className="font-display text-[22px] mb-1" style={{ color: 'hsl(43 52% 54%)' }}>Adv. S. Rajendran</h3>
              <p className="font-body text-[11px] uppercase tracking-wider mb-4" style={{ color: 'hsl(226 10% 58%)', fontVariant: 'small-caps' }}>High Court of Madras</p>
              <div className="w-10 h-[1px] mb-4" style={{ backgroundColor: 'hsl(43 52% 54%)' }} />
              <p className="font-accent text-[15px] mb-3" style={{ color: 'hsl(40 62% 68%)' }}>Committed to Justice. Dedicated to You.</p>
              <p className="font-body text-[13px] leading-relaxed" style={{ color: 'hsl(226 10% 58%)' }}>18+ years of exclusive High Court practice. Enrollment No. TNS/XXXX/2006.</p>
            </div>

            {/* Col 2 */}
            <div>
              <h4 className="font-body uppercase text-[11px] tracking-[0.15em] mb-6" style={{ color: 'hsl(43 52% 54%)' }}>Quick Links</h4>
              <div className="space-y-3">
                {quickLinks.map(link => (
                  <button key={link} onClick={() => scrollTo(link.toLowerCase())} className="flex items-center gap-2 font-body text-sm group transition-colors duration-300" style={{ color: 'hsl(226 10% 58%)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'hsl(43 52% 54%)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'hsl(226 10% 58%)')}
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </button>
                ))}
              </div>
            </div>

            {/* Col 3 */}
            <div>
              <h4 className="font-body uppercase text-[11px] tracking-[0.15em] mb-6" style={{ color: 'hsl(43 52% 54%)' }}>Practice Areas</h4>
              <div className="space-y-3">
                {practiceLinks.map(link => (
                  <p key={link} className="font-body text-sm" style={{ color: 'hsl(226 10% 58%)' }}>{link}</p>
                ))}
              </div>
            </div>

            {/* Col 4 */}
            <div>
              <h4 className="font-body uppercase text-[11px] tracking-[0.15em] mb-6" style={{ color: 'hsl(43 52% 54%)' }}>Contact</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin size={14} className="shrink-0 mt-0.5" style={{ color: 'hsl(43 52% 54%)' }} />
                  <span className="font-body text-sm" style={{ color: 'hsl(226 10% 58%)' }}>High Court of Madras Campus, Chennai 600 104</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={14} style={{ color: 'hsl(43 52% 54%)' }} />
                  <span className="font-body text-sm" style={{ color: 'hsl(226 10% 58%)' }}>+91 98XXX XXXXX</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={14} style={{ color: 'hsl(43 52% 54%)' }} />
                  <span className="font-body text-sm" style={{ color: 'hsl(226 10% 58%)' }}>adv.rajendran@gmail.com</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={14} className="shrink-0 mt-0.5" style={{ color: 'hsl(43 52% 54%)' }} />
                  <span className="font-body text-sm" style={{ color: 'hsl(226 10% 58%)' }}>Mon-Sat, 10 AM \u2014 5 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gold divider */}
        <div className="mx-6 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, hsl(43 52% 54%), transparent)' }} />

        {/* Bottom bar */}
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <p className="font-body text-xs" style={{ color: 'hsl(226 10% 58%)' }}>
              &copy; 2025 Adv. S. Rajendran. All Rights Reserved. Enrolled with Bar Council of Tamil Nadu.
            </p>
            <p className="font-body text-xs" style={{ color: 'hsl(226 10% 58%)' }}>
              Reg. No. TNS/XXXX/2006 | High Court of Madras
            </p>
          </div>
          <p className="font-body text-[11px] text-center mt-4 italic" style={{ color: 'hsl(226 10% 58%)' }}>
            The information on this website does not constitute legal advice and does not create an attorney-client relationship. Viewing this website is not a substitute for obtaining proper legal counsel.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;

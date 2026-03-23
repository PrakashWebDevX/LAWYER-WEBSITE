import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Practice Areas', href: '#practice' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);

      const sections = NAV_ITEMS.map(item => item.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-[2px] left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-navy border-b border-gold-medium'
            : 'bg-transparent'
        }`}
        style={scrolled ? { backdropFilter: 'blur(10px)', backgroundColor: 'hsl(216 56% 10% / 0.95)', borderBottomColor: 'hsl(43 52% 54% / 0.3)' } : {}}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="font-display text-gold text-lg font-bold" style={{ color: 'hsl(43 52% 54%)' }}>
              Adv. S. Rajendran
            </span>
            <span className="w-[1px] h-5 bg-gold opacity-40" style={{ backgroundColor: 'hsl(43 52% 54% / 0.4)' }} />
            <span className="font-body text-grey uppercase text-[11px] tracking-wider" style={{ color: 'hsl(226 10% 58%)', fontVariant: 'small-caps' }}>
              High Court of Madras
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map(item => (
              <button
                key={item.href}
                onClick={() => handleClick(item.href)}
                className={`nav-link pb-1 ${activeSection === item.href.slice(1) ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-gold"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            style={{ color: 'hsl(43 52% 54%)' }}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] bg-navy flex flex-col items-center justify-center" style={{ backgroundColor: 'hsl(216 56% 10%)' }}>
          <button
            className="absolute top-6 right-6 text-gold"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            style={{ color: 'hsl(43 52% 54%)' }}
          >
            <X size={28} />
          </button>
          <div className="flex flex-col items-center gap-8">
            {NAV_ITEMS.map(item => (
              <button
                key={item.href}
                onClick={() => handleClick(item.href)}
                className="font-display text-gold text-2xl tracking-wide"
                style={{ color: 'hsl(43 52% 54%)' }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;

import { useState, FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, FileText, Calendar, Send, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const contactInfo = [
  { icon: MapPin, text: 'Chamber No. XX, Advocate\'s Block, High Court of Madras Campus, Chennai \u2014 600 104' },
  { icon: Phone, text: '+91 98XXX XXXXX' },
  { icon: Mail, text: 'adv.rajendran@gmail.com' },
  { icon: Clock, text: 'Consultation Hours: Monday to Saturday, 10:00 AM \u2014 5:00 PM (Court days by appointment)' },
  { icon: FileText, text: 'Bar Council of Tamil Nadu \u2014 Enrollment No. TNS/XXXX/2006' },
  { icon: Calendar, text: 'Court Appearances: Monday, Wednesday, Friday \u2014 High Court of Madras' },
];

const caseTypes = ['Criminal Law', 'Civil Litigation', 'Constitutional Law', 'Family & Matrimonial', 'Property & Real Estate', 'Corporate & Commercial', 'Other'];

const ContactSection = () => {
  const ref = useScrollReveal(100);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ name: '', phone: '', email: '', caseType: '', description: '', date: '' });

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    return e;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) { setErrors(v); return; }
    setSubmitted(true);
  };

  const inputClass = "w-full bg-transparent font-body text-sm py-3 outline-none placeholder:text-grey";
  const inputStyle = { color: 'hsl(37 30% 95%)', borderBottom: '1px solid hsl(43 52% 54% / 0.2)' };

  return (
    <section id="contact" className="py-24 lg:py-28 bg-navy" style={{ backgroundColor: 'hsl(216 56% 10%)' }}>
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Info */}
          <div className="fade-up">
            <p className="section-label mb-3">REACH ME</p>
            <div className="gold-rule-left mb-6" style={{ background: 'hsl(43 52% 54%)' }} />
            <h2 className="font-display text-warm text-3xl lg:text-[44px] leading-tight mb-6" style={{ color: 'hsl(37 30% 95%)' }}>Schedule a Consultation</h2>
            <p className="font-body text-grey text-base mb-8 leading-[1.8]" style={{ color: 'hsl(226 10% 58%)' }}>
              For all legal matters before the High Court of Madras, reach out for an initial consultation. All enquiries are treated with strict confidentiality.
            </p>
            <div className="gold-rule-left mb-8" style={{ background: 'hsl(43 52% 54%)' }} />

            <div className="space-y-5 mb-8">
              {contactInfo.map((c, i) => (
                <div key={i} className="flex items-start gap-4">
                  <c.icon size={18} className="shrink-0 mt-0.5" style={{ color: 'hsl(43 52% 54%)' }} />
                  <span className="font-body text-warm text-[15px] leading-relaxed" style={{ color: 'hsl(37 30% 95%)' }}>{c.text}</span>
                </div>
              ))}
            </div>

            <div className="gold-rule-left mb-4" style={{ background: 'hsl(43 52% 54%)' }} />
            <p className="font-accent text-gold text-sm" style={{ color: 'hsl(43 52% 54%)' }}>
              All communications are subject to attorney-client privilege and handled with complete discretion.
            </p>
          </div>

          {/* Right - Form */}
          <div className="fade-up p-8 lg:p-10" style={{ backgroundColor: 'hsl(222 38% 15%)', border: '1px solid hsl(43 52% 54% / 0.15)' }}>
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                <CheckCircle2 size={48} style={{ color: 'hsl(43 52% 54%)' }} />
                <p className="font-display text-warm text-xl mt-6" style={{ color: 'hsl(37 30% 95%)' }}>Your inquiry has been received. We will respond within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input placeholder="Full Name *" value={form.name} onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(er => ({ ...er, name: '' })); }} className={inputClass} style={inputStyle} />
                  {errors.name && <p className="text-sm mt-1" style={{ color: 'hsl(0 84% 60%)' }}>{errors.name}</p>}
                </div>
                <div>
                  <input placeholder="Phone Number *" value={form.phone} onChange={e => { setForm(f => ({ ...f, phone: e.target.value })); setErrors(er => ({ ...er, phone: '' })); }} className={inputClass} style={inputStyle} />
                  {errors.phone && <p className="text-sm mt-1" style={{ color: 'hsl(0 84% 60%)' }}>{errors.phone}</p>}
                </div>
                <div>
                  <input placeholder="Email Address *" type="email" value={form.email} onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(er => ({ ...er, email: '' })); }} className={inputClass} style={inputStyle} />
                  {errors.email && <p className="text-sm mt-1" style={{ color: 'hsl(0 84% 60%)' }}>{errors.email}</p>}
                </div>
                <div>
                  <select value={form.caseType} onChange={e => setForm(f => ({ ...f, caseType: e.target.value }))} className={`${inputClass} cursor-pointer`} style={{ ...inputStyle, color: form.caseType ? 'hsl(37 30% 95%)' : 'hsl(226 10% 58%)' }}>
                    <option value="" style={{ backgroundColor: 'hsl(222 38% 15%)' }}>Select Case Type</option>
                    {caseTypes.map(t => <option key={t} value={t} style={{ backgroundColor: 'hsl(222 38% 15%)' }}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <textarea placeholder="Brief Description of Matter" rows={4} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className={`${inputClass} resize-none`} style={inputStyle} />
                </div>
                <div>
                  <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className={inputClass} style={{ ...inputStyle, color: form.date ? 'hsl(37 30% 95%)' : 'hsl(226 10% 58%)' }} />
                </div>
                <button type="submit" className="w-full btn-gold font-display text-base py-4 flex items-center justify-center gap-2">
                  Send Inquiry <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

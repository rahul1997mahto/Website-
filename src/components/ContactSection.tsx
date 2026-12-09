import { useEffect, useState } from 'react';
import { Phone, MessageCircle, MapPin, UserCheck, CheckCircle2, ExternalLink } from 'lucide-react';
import { COMPANY, SERVICE_TITLES } from '../data/siteContent';
import {
  buildWhatsAppUrl,
  validateQuoteForm,
  type QuoteFormErrors,
} from '../utils/whatsapp';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  selectedService: string;
}

/**
 * Contact & Quote Request Section:
 * - Framed like InSite Build's red-bordered industrial gate banner
 * - Large tap-to-call 93218 54419 in Archivo
 * - Validated Quote Request Form that prepares & launches WhatsApp with prefilled inquiry
 */
export function ContactSection({ selectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(selectedService || SERVICE_TITLES[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formValues = { name, phone, service, message };
    const nextErrors = validateQuoteForm(formValues);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const url = buildWhatsAppUrl(formValues, COMPANY.whatsappNumber);
    setSubmittedUrl(url);

    // Open WhatsApp safely via synthetic anchor navigation without window.open
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-black border-t-2 border-[#E10600]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-white/20 border-t-4 border-t-[#E10600] bg-[#060606] p-6 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Direct Call, WhatsApp & Location */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-[#E10600] mb-3">
                  DIRECT SITE DESK
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                  Schedule an On-Site Inspection
                </h2>
              </div>

              <div className="space-y-3">
                <span className="block text-xs font-medium uppercase tracking-widest text-[#E6E6E6]/70">
                  Tap to Call or WhatsApp
                </span>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-block font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white hover:text-[#E10600] transition-colors tabular-nums"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] bg-[#E10600] text-white font-display text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {COMPANY.phoneDisplay}</span>
                </MagneticButton>

                <MagneticButton
                  href={COMPANY.whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] border border-white text-white font-display text-sm font-bold uppercase tracking-wider hover:border-[#E10600] hover:bg-[#E10600]/15 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#E10600]" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </MagneticButton>
              </div>

              <div className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#E6E6E6]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E10600] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-white">Location</div>
                    <div>{COMPANY.location}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <UserCheck className="w-4 h-4 text-[#E10600] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-white">Principal Engineer</div>
                    <div>{COMPANY.owner}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Quote Request Form -> Prefilled WhatsApp */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 bg-black border border-white/15 p-6 sm:p-8"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Request a Project Quote
                  </h3>
                  <p className="text-xs text-[#E6E6E6]/80 mt-1">
                    Submitting opens WhatsApp with your project details pre-filled for Rahul Mahto.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-name" className="block text-xs font-medium uppercase tracking-wider text-[#E6E6E6]">
                    Your Name
                  </label>
                  <input
                    id="quote-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g. Rajesh Sharma"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#0a0a0a] border border-white/20 text-white text-sm placeholder:text-white/40 focus:border-[#E10600] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="text-xs text-[#E10600]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-phone" className="block text-xs font-medium uppercase tracking-wider text-[#E6E6E6]">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="e.g. 98201 12233"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#0a0a0a] border border-white/20 text-white text-sm placeholder:text-white/40 focus:border-[#E10600] focus:outline-none tabular-nums"
                  />
                  {errors.phone && (
                    <p role="alert" className="text-xs text-[#E10600]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-service" className="block text-xs font-medium uppercase tracking-wider text-[#E6E6E6]">
                    Service Required
                  </label>
                  <select
                    id="quote-service"
                    name="service"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                    }}
                    aria-invalid={Boolean(errors.service)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#0a0a0a] border border-white/20 text-white text-sm focus:border-[#E10600] focus:outline-none"
                  >
                    {SERVICE_TITLES.map((title) => (
                      <option key={title} value={title} className="bg-black text-white">
                        {title}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p role="alert" className="text-xs text-[#E10600]">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-message" className="block text-xs font-medium uppercase tracking-wider text-[#E6E6E6]">
                    Site Details / Requirement
                  </label>
                  <textarea
                    id="quote-message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Area in sq.ft, society/building name in Dahisar East, or issue details..."
                    className="w-full px-3.5 py-2.5 bg-[#0a0a0a] border border-white/20 text-white text-sm placeholder:text-white/40 focus:border-[#E10600] focus:outline-none resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] px-6 py-3.5 bg-[#E10600] text-white font-display text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send Quote via WhatsApp</span>
                </button>

                {submittedUrl && (
                  <div
                    role="status"
                    className="p-4 border border-[#E10600] bg-[#E10600]/10 text-sm text-white space-y-2"
                  >
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-[#E10600] shrink-0" aria-hidden="true" />
                      <span>WhatsApp quote message prepared for {service}.</span>
                    </div>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-white underline underline-offset-4 hover:text-[#E10600]"
                    >
                      <span>Open WhatsApp Chat</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

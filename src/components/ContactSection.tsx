import { FormEvent, useEffect, useState } from 'react';
import { MessageSquare, Mail, CheckCircle2, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { PRODUCTS } from '../data/products';

interface ContactSectionProps {
  preselectedProduct?: string;
  preselectedContext?: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export default function ContactSection({
  preselectedProduct,
  preselectedContext,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [product, setProduct] = useState('Lamiclean');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedChannel, setSubmittedChannel] = useState<
    null | { channel: 'whatsapp' | 'email'; url: string }
  >(null);

  useEffect(() => {
    if (preselectedProduct) {
      setProduct(preselectedProduct);
    }
  }, [preselectedProduct]);

  useEffect(() => {
    if (preselectedContext) {
      setMessage(preselectedContext);
    }
  }, [preselectedContext]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      nextErrors.phone = 'Please provide a valid phone or WhatsApp number.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        'Please describe your requirement (minimum 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildSummaryText = () => {
    return [
      `Hello Array Industries Team,`,
      ``,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim()}`,
      `Company: ${company.trim() || 'Not specified'}`,
      `Product Interest: ${product}`,
      `Requirement: ${message.trim()}`,
    ].join('\n');
  };

  const triggerSafeLink = (href: string, external: boolean) => {
    const a = document.createElement('a');
    a.href = href;
    if (external) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleSubmitWhatsApp = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const targetPhone = product.startsWith('Insta Resin')
      ? COMPANY_INFO.phoneInstaResinRaw
      : COMPANY_INFO.phonePrimaryRaw;

    const url = `https://wa.me/${targetPhone}?text=${encodeURIComponent(
      buildSummaryText()
    )}`;

    setSubmittedChannel({ channel: 'whatsapp', url });
    triggerSafeLink(url, true);
  };

  const handleEmailFallback = () => {
    if (!validate()) return;
    const subject = `Product Enquiry: ${product} — ${name.trim()}`;
    const mailto = `mailto:${COMPANY_INFO.emailCorporate}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildSummaryText())}`;

    setSubmittedChannel({ channel: 'email', url: mailto });
    triggerSafeLink(mailto, false);
  };

  return (
    <section
      id="contact"
      className="bg-[#17251E] text-[#F3F0E7] py-20 sm:py-28 lg:py-32 border-t border-[#323D35]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Oversized Editorial Contact Lead */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-widest text-[#C8E66B]">
                07 · Commercial &amp; Distribution Desk
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] leading-[0.98] text-[#F3F0E7] text-balance">
                Let&apos;s Talk Formulations.
              </h2>
              <p className="text-base text-[#F3F0E7]/75 leading-relaxed max-w-md">
                Reach out for retail sample kits, bulk 2L–50L industrial packs,
                E0/E1 resin mill trials, or regional dealership partnerships.
              </p>
            </div>

            <div className="pt-6 border-t border-[#323D35] space-y-5 text-sm">
              <div>
                <p className="font-mono text-xs text-[#F3F0E7]/55">
                  Primary Helpline &amp; WhatsApp
                </p>
                <a
                  href={`tel:+${COMPANY_INFO.phonePrimaryRaw}`}
                  className="inline-flex items-center gap-2 text-lg font-bold text-[#F3F0E7] hover:text-[#C8E66B] transition-colors mt-1"
                >
                  <Phone className="w-4 h-4 text-[#C8E66B]" aria-hidden="true" />
                  {COMPANY_INFO.phonePrimary}
                </a>
              </div>

              <div>
                <p className="font-mono text-xs text-[#F3F0E7]/55">
                  Insta Resin Direct Line
                </p>
                <a
                  href={`tel:+${COMPANY_INFO.phoneInstaResinRaw}`}
                  className="inline-flex items-center gap-2 text-lg font-bold text-[#F3F0E7] hover:text-[#C8E66B] transition-colors mt-1"
                >
                  <Phone className="w-4 h-4 text-[#C8E66B]" aria-hidden="true" />
                  {COMPANY_INFO.phoneInstaResin}
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <p className="font-mono text-xs text-[#F3F0E7]/55">
                    Corporate &amp; Distribution
                  </p>
                  <a
                    href={`mailto:${COMPANY_INFO.emailCorporate}`}
                    className="text-sm font-medium text-[#F3F0E7] hover:text-[#C8E66B] break-all"
                  >
                    {COMPANY_INFO.emailCorporate}
                  </a>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#F3F0E7]/55">
                    Orders &amp; Custom Packs
                  </p>
                  <a
                    href={`mailto:${COMPANY_INFO.emailOrders}`}
                    className="text-sm font-medium text-[#F3F0E7] hover:text-[#C8E66B] break-all"
                  >
                    {COMPANY_INFO.emailOrders}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Minimal Editorial Inquiry Form */}
          <div className="lg:col-span-7 bg-[#203128]/55 border border-[#323D35] p-6 sm:p-10">
            <form onSubmit={handleSubmitWhatsApp} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-[#F3F0E7]/75 mb-2"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your full name"
                    className="w-full px-0 py-3 bg-transparent border-b border-[#323D35] text-[#F3F0E7] placeholder:text-[#F3F0E7]/35 focus:border-[#C8E66B] focus:outline-none text-base"
                  />
                  {errors.name && (
                    <p className="text-xs text-[#C8E66B] mt-1.5">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-mono text-xs text-[#F3F0E7]/75 mb-2"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-0 py-3 bg-transparent border-b border-[#323D35] text-[#F3F0E7] placeholder:text-[#F3F0E7]/35 focus:border-[#C8E66B] focus:outline-none text-base"
                  />
                  {errors.phone && (
                    <p className="text-xs text-[#C8E66B] mt-1.5">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-[#F3F0E7]/75 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="name@company.in"
                    className="w-full px-0 py-3 bg-transparent border-b border-[#323D35] text-[#F3F0E7] placeholder:text-[#F3F0E7]/35 focus:border-[#C8E66B] focus:outline-none text-base"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#C8E66B] mt-1.5">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block font-mono text-xs text-[#F3F0E7]/75 mb-2"
                  >
                    Company &amp; City
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company name, City / State"
                    className="w-full px-0 py-3 bg-transparent border-b border-[#323D35] text-[#F3F0E7] placeholder:text-[#F3F0E7]/35 focus:border-[#C8E66B] focus:outline-none text-base"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-product"
                  className="block font-mono text-xs text-[#F3F0E7]/75 mb-2"
                >
                  Product
                </label>
                <select
                  id="contact-product"
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="w-full px-0 py-3 bg-[#1c2b23] border-b border-[#323D35] text-[#F3F0E7] focus:border-[#C8E66B] focus:outline-none text-base"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} — {p.tagline}
                    </option>
                  ))}
                  <option value="Multiple Products / Full Portfolio">
                    Multiple Products / Full Portfolio
                  </option>
                  <option value="Regional Dealership / Distribution">
                    Regional Dealership / Distribution
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-[#F3F0E7]/75 mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message)
                      setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Share estimated order volume, surface type, or distribution city..."
                  className="w-full px-0 py-3 bg-transparent border-b border-[#323D35] text-[#F3F0E7] placeholder:text-[#F3F0E7]/35 focus:border-[#C8E66B] focus:outline-none text-base resize-y"
                />
                {errors.message && (
                  <p className="text-xs text-[#C8E66B] mt-1.5">
                    {errors.message}
                  </p>
                )}
              </div>

              {submittedChannel && (
                <div
                  role="status"
                  className="p-4 bg-[#17251E] border border-[#C8E66B]/60 flex items-start gap-3 text-sm text-[#F3F0E7]"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#C8E66B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <p className="font-semibold text-[#C8E66B]">
                      Enquiry Prepared ({submittedChannel.channel === 'whatsapp' ? 'WhatsApp' : 'Email'})
                    </p>
                    <p className="text-xs text-[#F3F0E7]/80">
                      Your structured message for <strong>{product}</strong> is
                      ready. If it did not launch automatically,{' '}
                      <a
                        href={submittedChannel.url}
                        target={submittedChannel.channel === 'whatsapp' ? '_blank' : undefined}
                        rel={submittedChannel.channel === 'whatsapp' ? 'noopener noreferrer' : undefined}
                        className="underline text-[#C8E66B] font-semibold"
                      >
                        open {submittedChannel.channel === 'whatsapp' ? 'WhatsApp' : 'Email'} directly
                      </a>{' '}
                      or call{' '}
                      <a
                        href={`tel:+${COMPANY_INFO.phonePrimaryRaw}`}
                        className="underline"
                      >
                        {COMPANY_INFO.phonePrimary}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 py-4 px-6 bg-[#C8E66B] text-[#17251E] font-bold text-sm hover:bg-[#d8f08a] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  Send via WhatsApp
                </button>

                <button
                  type="button"
                  onClick={handleEmailFallback}
                  className="inline-flex items-center justify-center gap-2 py-4 px-6 border border-[#323D35] text-[#F3F0E7] font-semibold text-sm hover:border-[#C8E66B] hover:text-[#C8E66B] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Email Corporate Team
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

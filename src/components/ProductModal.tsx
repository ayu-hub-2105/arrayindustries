import { useEffect, useState } from 'react';
import { X, ArrowUpRight, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ProductSpec } from '../data/products';

interface ProductModalProps {
  product: ProductSpec | null;
  onClose: () => void;
  onRequestQuote: (productName: string) => void;
}

type ModalTab = 'overview' | 'directions' | 'safety' | 'faqs';

export default function ProductModal({
  product,
  onClose,
  onRequestQuote,
}: ProductModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setActiveTab('overview');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  const tabs: { id: ModalTab; label: string }[] = [
    { id: 'overview', label: 'Overview & Surfaces' },
    { id: 'directions', label: 'Directions' },
    { id: 'safety', label: 'Pack & Safety' },
    { id: 'faqs', label: 'FAQs' },
  ];

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#17251E]/80 backdrop-blur-sm"
          />

          {/* Warm Ivory Specification Drawer */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[#F3F0E7] text-[#17251E] h-full overflow-y-auto shadow-2xl border-l border-[#323D35]/20 flex flex-col justify-between"
          >
            <div>
              {/* Top Header */}
              <div className="sticky top-0 z-20 bg-[#F3F0E7]/95 backdrop-blur-md px-6 sm:px-8 py-5 border-b border-[#17251E]/15 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-xs text-[#17251E]/70 font-mono tabular-nums">
                  <span>{product.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{product.categoryLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close product details"
                  className="w-10 h-10 inline-flex items-center justify-center border border-[#17251E]/20 text-[#17251E] hover:bg-[#17251E] hover:text-[#F3F0E7] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Hero Media Strip */}
              <div className="px-6 sm:px-8 pt-6">
                <div className="aspect-[16/9] w-full overflow-hidden bg-white border border-[#17251E]/10">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="pt-6 pb-5 border-b border-[#17251E]/15">
                  <p className="text-xs font-medium text-[#323D35]">
                    {product.credential}
                  </p>
                  <h2
                    id="product-modal-title"
                    className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#17251E] mt-1"
                  >
                    {product.name}
                  </h2>
                  <p className="text-base font-medium text-[#323D35] mt-1">
                    {product.tagline}
                  </p>
                </div>

                {/* Tab Bar */}
                <div
                  role="tablist"
                  aria-label="Product specification sections"
                  className="flex flex-wrap gap-2 py-4 border-b border-[#17251E]/15"
                >
                  {tabs.map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#17251E] text-[#F3F0E7]'
                            : 'bg-[#17251E]/5 text-[#17251E]/75 hover:bg-[#17251E]/10'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Tab Content */}
                <div className="py-6 space-y-6">
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      <p className="text-[15px] leading-relaxed text-[#17251E]/85">
                        {product.fullDescription}
                      </p>

                      <div>
                        <h3 className="font-display text-sm font-bold text-[#17251E] mb-3">
                          Formulation Attributes
                        </h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {product.formulaAttributes.map((attr) => (
                            <li
                              key={attr}
                              className="flex items-center gap-2.5 text-sm text-[#17251E]/85"
                            >
                              <CheckCircle2
                                className="w-4 h-4 text-[#17251E] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{attr}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {product.compatibleSurfaces && (
                        <div>
                          <h3 className="font-display text-sm font-bold text-[#17251E] mb-3">
                            Compatible Surfaces & Substrates
                          </h3>
                          <p className="text-sm leading-relaxed text-[#17251E]/80">
                            {product.compatibleSurfaces.join(' · ')}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'directions' && (
                    <div className="space-y-4">
                      {product.directions.map((step) => (
                        <div
                          key={step.step}
                          className="p-4 border border-[#17251E]/15 bg-white/40"
                        >
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono text-xs font-medium text-[#323D35] tabular-nums">
                              {step.step}
                            </span>
                            <h3 className="font-display text-base font-bold text-[#17251E]">
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-sm text-[#17251E]/80 mt-2 leading-relaxed">
                            {step.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'safety' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-display text-sm font-bold text-[#17251E] mb-3">
                          Available Pack Sizes
                        </h3>
                        <ul className="space-y-2">
                          {product.packOptions.map((pack) => (
                            <li
                              key={pack}
                              className="p-3.5 border border-[#17251E]/15 text-sm font-medium text-[#17251E]"
                            >
                              {pack}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-display text-sm font-bold text-[#17251E] mb-3">
                          Handling & Safety Guidelines
                        </h3>
                        <ul className="space-y-2.5">
                          {product.safetyNotes.map((note) => (
                            <li
                              key={note}
                              className="flex items-start gap-2.5 text-sm text-[#17251E]/80"
                            >
                              <AlertCircle
                                className="w-4 h-4 text-[#323D35] mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{note}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {activeTab === 'faqs' && (
                    <div className="space-y-4">
                      {product.faqs.map((faq) => (
                        <div
                          key={faq.q}
                          className="pb-4 border-b border-[#17251E]/15 last:border-b-0"
                        >
                          <h3 className="font-display text-base font-bold text-[#17251E]">
                            {faq.q}
                          </h3>
                          <p className="text-sm text-[#17251E]/80 mt-2 leading-relaxed">
                            {faq.a}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="sticky bottom-0 z-20 bg-[#F3F0E7] px-6 sm:px-8 py-4 border-t border-[#17251E]/15 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={`https://wa.me/${product.whatsappPhone}?text=${encodeURIComponent(
                  product.whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#C8E66B] text-[#17251E] font-semibold text-sm hover:bg-[#d8f08a] transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>

              <button
                type="button"
                onClick={() => {
                  onRequestQuote(product.name);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#17251E] text-[#F3F0E7] font-semibold text-sm hover:bg-[#323D35] transition-colors whitespace-nowrap cursor-pointer"
              >
                Request Custom Quote
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

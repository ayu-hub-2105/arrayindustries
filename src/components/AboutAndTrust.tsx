import { useState } from 'react';
import { Factory } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { COMPANY_INFO } from '../data/company';

export default function AboutAndTrust() {
  const [imgErr, setImgErr] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Editorial About Section — Warm Ivory */}
      <section
        id="about"
        className="bg-[#F3F0E7] text-[#17251E] py-20 sm:py-28 lg:py-32"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Asymmetric Left Typography */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-7"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-[#323D35]">
                04 · About Array Industries LLP
              </p>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-[-0.03em] leading-[1.02] text-[#17251E] text-balance">
                {COMPANY_INFO.about.headline}
              </h2>

              <div className="space-y-5 text-[15px] sm:text-base text-[#17251E]/85 leading-relaxed max-w-xl">
                <p>{COMPANY_INFO.about.summary}</p>
                <p>{COMPANY_INFO.about.heritage}</p>
              </div>

              <div className="pt-6 border-t border-[#17251E]/15 space-y-2 max-w-xl">
                <p className="font-mono text-xs uppercase tracking-wider text-[#323D35]">
                  Our Vision
                </p>
                <p className="text-base sm:text-lg font-medium text-[#17251E] leading-relaxed">
                  {COMPANY_INFO.about.vision}
                </p>
              </div>
            </motion.div>

            {/* Asymmetric Right Documentary Facility Photograph */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative bg-[#17251E] p-3 sm:p-4">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#203128]">
                  {!imgErr ? (
                    <img
                      src="/src/assets/images/about_plywood_craft_1795697710424.jpg"
                      alt="Precision stacked veneers and architectural laminate sheets inside wood panel facility"
                      referrerPolicy="no-referrer"
                      onError={() => setImgErr(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-10 text-[#F3F0E7]">
                      <Factory className="w-10 h-10 text-[#C8E66B] mb-3" />
                      <p className="font-display text-xl font-bold">
                        {COMPANY_INFO.legalName}
                      </p>
                    </div>
                  )}
                </div>
                <div className="pt-4 pb-1 px-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#F3F0E7]/80 font-mono">
                  <span>{COMPANY_INFO.legalName}</span>
                  <span>{COMPANY_INFO.headquartersShort}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Verified Trust & Industry Voices — Deep Forest Green */}
      <section className="bg-[#17251E] text-[#F3F0E7] py-20 sm:py-28 border-t border-[#323D35]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
          {/* Operational Standards */}
          <div>
            <div className="max-w-2xl space-y-4 pb-12 border-b border-[#323D35]">
              <p className="font-mono text-xs uppercase tracking-widest text-[#C8E66B]">
                05 · Manufacturing Standards
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.04] text-[#F3F0E7] text-balance">
                Practical Chemistry Grounded in Industry Approval.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#323D35] border-b border-[#323D35]">
              {COMPANY_INFO.trustSignals.slice(0, 2).map((item) => (
                <div key={item.index} className="py-8 md:p-10 space-y-3">
                  <span className="font-mono text-xs text-[#C8E66B] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#F3F0E7]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#F3F0E7]/75 leading-relaxed max-w-md">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#323D35] border-b border-[#323D35]">
              {COMPANY_INFO.trustSignals.slice(2, 4).map((item) => (
                <div key={item.index} className="py-8 md:p-10 space-y-3">
                  <span className="font-mono text-xs text-[#C8E66B] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#F3F0E7]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#F3F0E7]/75 leading-relaxed max-w-md">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Verbatim Industry Testimonials */}
          <div className="space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F0E7]">
                Trusted Across Indian Laminate &amp; Plywood Operations
              </h3>
              <p className="font-mono text-xs text-[#F3F0E7]/60">
                Field Feedback · Verified Manufacturers &amp; Distributors
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {COMPANY_INFO.testimonials.map((t, idx) => (
                <blockquote
                  key={idx}
                  className="p-7 sm:p-8 bg-[#203128]/65 border border-[#323D35] flex flex-col justify-between gap-6"
                >
                  <p className="text-base sm:text-lg text-[#F3F0E7]/90 leading-relaxed font-normal">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="font-mono text-xs text-[#C8E66B]">
                    — {t.source}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PRODUCTS, ProductSpec } from '../data/products';

interface HeroProps {
  onSelectProduct: (product: ProductSpec) => void;
  onExploreProducts: () => void;
  onContactClick: () => void;
}

export default function Hero({
  onSelectProduct,
  onExploreProducts,
  onContactClick,
}: HeroProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const };

  const scrollToProductSection = (id: string) => {
    const el = document.querySelector(`#product-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-[92vh] lg:min-h-screen bg-[#17251E] text-[#F3F0E7] overflow-hidden flex flex-col justify-between pt-24 pb-8 lg:pt-28 lg:pb-10"
    >
      {/* Subtle grain and architectural depth layers */}
      <div className="grain-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-0 w-[620px] h-[620px] rounded-full bg-[#323D35]/35 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 w-[480px] h-[340px] bg-[#C8E66B]/[0.04] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Asymmetric Left Editorial Typography Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#F3F0E7]/70 tracking-wide">
              <span className="text-[#C8E66B] font-medium">Array Industries LLP</span>
              <span aria-hidden="true">·</span>
              <span>Gandhidham, Gujarat</span>
              <span aria-hidden="true">·</span>
              <span>ILMA Approved</span>
            </div>

            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[0.94] text-[clamp(2.35rem,4.4vw,4.5rem)] text-[#F3F0E7] text-balance">
              WE MAKE
              <br />
              INDUSTRIAL
              <br />
              <span className="text-[#C8E66B]">CLEANING</span> WORK
              <br />
              BETTER.
            </h1>

            <p className="max-w-lg text-sm sm:text-base text-[#F3F0E7]/80 leading-relaxed font-normal">
              Complete chemical engineering across surface care, dual-action
              bond removal, fire-retardant wood treatments, and instant E0/E1
              powdered resins.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onExploreProducts}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C8E66B] text-[#17251E] font-semibold text-sm sm:text-base rounded-sm hover:bg-[#d8f08a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore All Products
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#323D35] text-[#F3F0E7] font-medium text-sm sm:text-base rounded-sm hover:border-[#C8E66B] hover:text-[#C8E66B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request Bulk Quote
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Asymmetric Right Prominent Full Product Lineup Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.1 }}
            className="lg:col-span-7 relative"
          >
            <div className="relative">
              <div
                className="hidden sm:block absolute -top-3 -right-3 w-full h-full border border-[#323D35] pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative bg-[#14201A] border border-[#323D35] overflow-hidden">
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#F3F0E7]">
                  {!heroImgError ? (
                    <img
                      src="/assets/aistudio/image_4d7d317a.png"
                      alt="Array Industries full product range: Lami Clean, Bond Clean, Fire Guard, and Insta Resin Powder"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-contain object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#17251E] to-[#323D35] text-[#F3F0E7]">
                      <Layers className="w-10 h-10 text-[#C8E66B] mb-3" />
                      <p className="font-display text-2xl font-bold">
                        Array Industries Product Range
                      </p>
                      <p className="text-sm text-[#F3F0E7]/70 mt-1">
                        Lamiclean · Bond Clean · Fire Guard · Insta Resin Powder
                      </p>
                    </div>
                  )}
                </div>

                {/* Crisp Editorial Caption Bar Below Full Range Image */}
                <div className="px-5 py-4 bg-[#17251E] border-t border-[#323D35] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#C8E66B]">
                      Complete Industrial Lineup
                    </p>
                    <p className="text-xs sm:text-sm text-[#F3F0E7]/85 mt-0.5">
                      Lamiclean · Bond Clean · Fire Guard · Insta Resin Powder
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onExploreProducts}
                    className="px-4 py-2 bg-[#F3F0E7] text-[#17251E] text-xs font-semibold rounded-sm hover:bg-[#C8E66B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Each Product
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Campaign Product Quick-Jump Strip */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 mt-10 lg:mt-6 pt-5 border-t border-[#323D35]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {PRODUCTS.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 py-2.5 px-3 border-t-2 border-[#323D35] hover:border-[#C8E66B] transition-colors group"
            >
              <button
                type="button"
                onClick={() => scrollToProductSection(item.id)}
                className="text-left flex-1 min-w-0 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs tabular-nums text-[#C8E66B]">
                    {item.index}
                  </span>
                  <span className="text-[11px] text-[#F3F0E7]/55 truncate">
                    {item.packSummary}
                  </span>
                </div>
                <p className="font-display font-semibold text-sm sm:text-base mt-1 text-[#F3F0E7] group-hover:text-[#C8E66B] transition-colors truncate">
                  {item.name}
                </p>
              </button>
              <button
                type="button"
                onClick={() => onSelectProduct(item)}
                aria-label={`Inspect ${item.name} specifications`}
                className="p-1.5 text-[#F3F0E7]/50 hover:text-[#C8E66B] transition-colors shrink-0 cursor-pointer"
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

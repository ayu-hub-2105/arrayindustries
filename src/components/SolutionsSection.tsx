import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PRODUCTS, ProductSpec, SOLUTIONS } from '../data/products';

interface SolutionsSectionProps {
  onSelectProduct: (product: ProductSpec) => void;
  onQuoteProduct: (productName: string) => void;
}

export default function SolutionsSection({
  onSelectProduct,
  onQuoteProduct,
}: SolutionsSectionProps) {
  const [activeId, setActiveId] = useState(SOLUTIONS[0].id);
  const [heroImgErr, setHeroImgErr] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const activeSolution =
    SOLUTIONS.find((s) => s.id === activeId) ?? SOLUTIONS[0];
  const linkedProduct =
    PRODUCTS.find((p) => p.id === activeSolution.productId) ?? PRODUCTS[0];

  return (
    <section
      id="solutions"
      className="bg-[#17251E] text-[#F3F0E7] py-20 sm:py-28 lg:py-32 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 lg:pb-16 border-b border-[#323D35]">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C8E66B]">
              02 · Verified Applications
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] leading-[0.98] text-[#F3F0E7] text-balance">
              Built for Architectural Surfaces and Panel Mills.
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-[#F3F0E7]/75 leading-relaxed">
            Every formulation in our catalog addresses a concrete industrial
            challenge across decorative laminates, modular cabinetry, and
            plywood manufacturing lines.
          </p>
        </div>

        {/* Full-Width Split Visual + Editorial Solution Selector */}
        <div className="pt-12 lg:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Large Architectural Photography */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between bg-[#203128] border border-[#323D35]"
          >
            <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 min-h-[280px] overflow-hidden bg-[#17251E]">
              {!heroImgErr ? (
                <img
                  src="/src/assets/images/solution_laminate_studio_1795697710281.jpg"
                  alt="Architectural showroom featuring high-gloss walnut laminates and fluted forest-green panels"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgErr(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 bg-gradient-to-br from-[#17251E] to-[#323D35]">
                  <Layers className="w-10 h-10 text-[#C8E66B] mb-3" />
                  <p className="font-display text-xl font-bold text-[#F3F0E7]">
                    {activeSolution.sector}
                  </p>
                </div>
              )}

              <div
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#17251E] via-[#17251E]/70 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[#C8E66B]">
                    Recommended Formulation · {linkedProduct.name}
                  </p>
                  <p className="font-display text-lg sm:text-xl font-bold text-[#F3F0E7] mt-0.5">
                    {activeSolution.surfaces}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 border-t border-[#323D35] flex flex-wrap items-center justify-between gap-4 bg-[#17251E]/60">
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#F3F0E7]/60">
                  Active Application {activeSolution.index}
                </p>
                <p className="font-display text-lg font-bold text-[#F3F0E7]">
                  {linkedProduct.name} — {linkedProduct.tagline}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectProduct(linkedProduct)}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#C8E66B] text-[#17251E] text-sm font-semibold hover:bg-[#d8f08a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Inspect {linkedProduct.name}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Numbered Solutions Accordion / List */}
          <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-[#323D35] border-y border-[#323D35]">
            {SOLUTIONS.map((sol) => {
              const isSelected = sol.id === activeId;
              const productObj =
                PRODUCTS.find((p) => p.id === sol.productId) ?? PRODUCTS[0];

              return (
                <div
                  key={sol.id}
                  className={`py-6 sm:py-7 transition-colors ${
                    isSelected ? 'bg-[#203128]/50 px-5 sm:px-6' : 'px-2 sm:px-4'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(sol.id)}
                    aria-expanded={isSelected}
                    className="w-full text-left flex items-start justify-between gap-4 cursor-pointer group"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-3 text-xs font-mono">
                        <span
                          className={
                            isSelected ? 'text-[#C8E66B]' : 'text-[#F3F0E7]/50'
                          }
                        >
                          {sol.index}
                        </span>
                        <span aria-hidden="true" className="text-[#F3F0E7]/30">
                          /
                        </span>
                        <span className="text-[#F3F0E7]/70">{sol.sector}</span>
                      </div>
                      <h3
                        className={`font-display text-xl sm:text-2xl font-bold tracking-tight transition-colors ${
                          isSelected
                            ? 'text-[#F3F0E7]'
                            : 'text-[#F3F0E7]/85 group-hover:text-[#C8E66B]'
                        }`}
                      >
                        {sol.title}
                      </h3>
                    </div>

                    <span
                      className={`font-mono text-xs mt-1 shrink-0 px-2.5 py-1 border transition-colors ${
                        isSelected
                          ? 'border-[#C8E66B] text-[#C8E66B]'
                          : 'border-[#323D35] text-[#F3F0E7]/60'
                      }`}
                    >
                      {sol.productName}
                    </span>
                  </button>

                  {isSelected && (
                    <div className="mt-4 pt-4 border-t border-[#323D35]/70 space-y-4">
                      <p className="text-sm sm:text-[15px] text-[#F3F0E7]/80 leading-relaxed">
                        {sol.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-5 pt-1">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(productObj)}
                          className="text-xs font-semibold text-[#C8E66B] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          View {productObj.name} Specification
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onQuoteProduct(productObj.name)}
                          className="text-xs font-semibold text-[#F3F0E7]/80 hover:text-[#F3F0E7] inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          Request Application Sample
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

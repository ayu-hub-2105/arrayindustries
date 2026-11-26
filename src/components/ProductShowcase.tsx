import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, FlaskConical } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  ProductCategory,
  ProductSpec,
} from '../data/products';

interface ProductShowcaseProps {
  onSelectProduct: (product: ProductSpec) => void;
}

export default function ProductShowcase({ onSelectProduct }: ProductShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [imgErrorMap, setImgErrorMap] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const scrollToProduct = (id: string) => {
    setActiveCategory('all');
    setTimeout(() => {
      const el = document.getElementById(`product-${id}`);
      if (el) {
        el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    }, 40);
  };

  return (
    <div id="products">
      {/* Portfolio Header & Quick Product Navigator — Warm Ivory */}
      <div className="bg-[#F3F0E7] text-[#17251E] pt-20 sm:pt-24 pb-12 border-t border-[#17251E]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#17251E]/15">
            <div className="max-w-2xl space-y-4">
              <p className="font-mono text-xs uppercase tracking-widest text-[#323D35]">
                01 · Dedicated Product Portfolio
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] leading-[0.98] text-[#17251E] text-balance">
                Four Specialized Chemistries. Zero Surface Compromise.
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter formulations by category"
              className="flex flex-wrap items-center gap-2"
            >
              {PRODUCT_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#17251E] text-[#C8E66B]'
                        : 'bg-transparent border border-[#17251E]/20 text-[#17251E]/80 hover:border-[#17251E]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct Section Jump Strip for All 4 Products */}
          <div className="pt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
            <span className="font-mono text-xs text-[#323D35]">
              Jump to Dedicated Section:
            </span>
            {PRODUCTS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => scrollToProduct(p.id)}
                className="font-semibold text-[#17251E] hover:text-[#323D35] border-b border-[#17251E]/30 hover:border-[#17251E] pb-0.5 transition-colors cursor-pointer"
              >
                {p.index}. {p.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Four Dedicated Product Sections — Alternating Warm Ivory & Deep Forest Green */}
      {filteredProducts.map((product, idx) => {
        const isDark = idx % 2 === 1;
        const isImageRight = idx % 2 === 1;

        return (
          <section
            key={product.id}
            id={`product-${product.id}`}
            aria-labelledby={`heading-${product.id}`}
            className={`py-16 sm:py-24 lg:py-28 border-t transition-colors ${
              isDark
                ? 'bg-[#17251E] text-[#F3F0E7] border-[#323D35]'
                : 'bg-[#F3F0E7] text-[#17251E] border-[#17251E]/10'
            }`}
          >
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
              <motion.article
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Dedicated Product Visual Showcase */}
                <div
                  className={`lg:col-span-7 ${
                    isImageRight ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className={`group block w-full text-left relative overflow-hidden border cursor-pointer ${
                      isDark
                        ? 'bg-[#14201A] border-[#323D35]'
                        : 'bg-[#17251E] border-[#17251E]/15'
                    }`}
                    aria-label={`Inspect ${product.name} specifications`}
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-white">
                      {!imgErrorMap[product.id] ? (
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImgErrorMap((prev) => ({
                              ...prev,
                              [product.id]: true,
                            }))
                          }
                          className="w-full h-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-10 bg-gradient-to-br from-[#17251E] to-[#323D35] text-[#F3F0E7]">
                          <FlaskConical className="w-10 h-10 text-[#C8E66B] mb-3" />
                          <span className="font-display text-2xl font-bold">
                            {product.name}
                          </span>
                        </div>
                      )}
                    </div>

                    <div
                      className={`px-5 py-3.5 flex items-center justify-between gap-4 border-t ${
                        isDark
                          ? 'bg-[#203128] border-[#323D35] text-[#F3F0E7]'
                          : 'bg-[#17251E] border-[#17251E]/15 text-[#F3F0E7]'
                      }`}
                    >
                      <span className="font-mono text-xs text-[#C8E66B] truncate">
                        {product.credential}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold group-hover:text-[#C8E66B] transition-colors whitespace-nowrap shrink-0">
                        View Technical Sheet
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </div>

                {/* Dedicated Product Editorial Details Column */}
                <div
                  className={`lg:col-span-5 space-y-6 ${
                    isImageRight ? 'lg:order-1 lg:pr-2' : 'lg:order-2 lg:pl-2'
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono tabular-nums ${
                      isDark ? 'text-[#F3F0E7]/70' : 'text-[#323D35]'
                    }`}
                  >
                    <span
                      className={`font-semibold ${
                        isDark ? 'text-[#C8E66B]' : 'text-[#17251E]'
                      }`}
                    >
                      {product.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{product.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.packSummary}</span>
                  </div>

                  <div>
                    <h3
                      id={`heading-${product.id}`}
                      className={`font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] ${
                        isDark ? 'text-[#F3F0E7]' : 'text-[#17251E]'
                      }`}
                    >
                      {product.name}
                    </h3>
                    <p
                      className={`text-base sm:text-lg font-semibold mt-2 ${
                        isDark ? 'text-[#C8E66B]' : 'text-[#323D35]'
                      }`}
                    >
                      {product.tagline}
                    </p>
                  </div>

                  <p
                    className={`text-[15px] sm:text-base leading-relaxed ${
                      isDark ? 'text-[#F3F0E7]/85' : 'text-[#17251E]/85'
                    }`}
                  >
                    {product.fullDescription}
                  </p>

                  {/* Key Attributes */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {product.formulaAttributes.map((attr) => (
                      <li
                        key={attr}
                        className={`flex items-center gap-2 text-xs sm:text-sm font-medium ${
                          isDark ? 'text-[#F3F0E7]/90' : 'text-[#17251E]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            isDark ? 'text-[#C8E66B]' : 'text-[#17251E]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{attr}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Quick Usage & Pack Info Strip */}
                  <div
                    className={`p-4 border text-xs sm:text-sm space-y-2 ${
                      isDark
                        ? 'bg-[#203128]/55 border-[#323D35] text-[#F3F0E7]/85'
                        : 'bg-white/60 border-[#17251E]/15 text-[#17251E]/85'
                    }`}
                  >
                    <p className="font-mono text-xs uppercase tracking-wider opacity-75">
                      Pack Availability &amp; Usage
                    </p>
                    <p className="font-medium">{product.packOptions[0]}</p>
                    <p className="text-xs opacity-80">
                      Method:{' '}
                      {product.directions.map((d) => d.title).join(' → ')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className={`inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isDark
                          ? 'bg-[#C8E66B] text-[#17251E] hover:bg-[#d8f08a]'
                          : 'bg-[#17251E] text-[#F3F0E7] hover:bg-[#323D35]'
                      }`}
                    >
                      Product Details
                      <ArrowUpRight
                        className={`w-4 h-4 ${
                          isDark ? 'text-[#17251E]' : 'text-[#C8E66B]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <a
                      href={`https://wa.me/${product.whatsappPhone}?text=${encodeURIComponent(
                        product.whatsappMessage
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 py-3 px-2 text-sm font-semibold border-b transition-colors whitespace-nowrap shrink-0 ${
                        isDark
                          ? 'text-[#F3F0E7] border-[#F3F0E7]/40 hover:border-[#C8E66B] hover:text-[#C8E66B]'
                          : 'text-[#17251E] border-[#17251E]/40 hover:border-[#17251E]'
                      }`}
                    >
                      Enquire on WhatsApp
                    </a>
                  </div>
                </div>
              </motion.article>
            </div>
          </section>
        );
      })}
    </div>
  );
}

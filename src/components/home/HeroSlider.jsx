import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const SLIDES = [
  {
    eyebrow: 'Harvested Every Morning',
    title: 'Farm-Fresh Groceries Delivered to Your Doorstep',
    description:
      'Shop crisp organic vegetables, orchard fruits, and daily pantry staples directly from verified neighborhood stores in under 45 minutes.',
    ctaLabel: 'Shop Now',
    ctaTo: '/shop',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&h=900&fit=crop',
    badge: '30-Min Express Delivery',
  },
  {
    eyebrow: 'Weekly Super Savers',
    title: 'Up to 25% Off Fresh Produce & Dairy Essentials',
    description:
      'Compare prices across top-rated grocery stores, unlock seasonal discounts, and apply promo codes like FRESH10 right at checkout.',
    ctaLabel: 'Shop Offers',
    ctaTo: '/shop?onSale=true',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1600&h=900&fit=crop',
    badge: 'Save More Every Basket',
  },
  {
    eyebrow: 'Powered by Gemini AI',
    title: 'Plan Meals & Build Smart Grocery Lists Instantly',
    description:
      'Ask our AI Grocery Assistant for recipe ingredients, healthy swaps for out-of-stock items, and exact quantity tips tailored to our live stock.',
    ctaLabel: 'Shop Now',
    ctaTo: '/shop',
    image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=1600&h=900&fit=crop',
    badge: 'Smart AI Assistant',
  },
];

export const HeroSlider = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = SLIDES[index];
  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <section className="relative overflow-hidden bg-brand-900">
      <div className="relative min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-900/92 via-brand-900/72 to-brand-900/25" />
          </motion.div>
        </AnimatePresence>

        <div className="gb-container relative z-10 py-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl"
            >
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-brand-100 border border-white/20 text-xs font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                {current.eyebrow}
              </span>

              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[58px] font-extrabold text-white leading-[1.08] tracking-tight">
                {current.title}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-brand-50/90 leading-relaxed max-w-xl">
                {current.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to={current.ctaTo}
                  className="gb-btn-accent px-6 py-3.5 text-sm sm:text-base shadow-float"
                >
                  {current.ctaLabel} <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="px-4 py-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 text-xs sm:text-sm font-semibold text-white">
                  {current.badge}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white items-center justify-center transition-colors border border-white/20"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white items-center justify-center transition-colors border border-white/20"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-brand-400' : 'w-2.5 bg-white/45 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

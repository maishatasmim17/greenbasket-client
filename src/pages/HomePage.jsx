import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowRight,
  BadgePercent,
  CheckCircle2,
  Leaf,
  Lock,
  Search,
  ShoppingBag,
  Star,
  Truck,
  Wallet,
} from 'lucide-react';
import { api, formatCurrency } from '../lib/api';
import { HeroSlider } from '../components/home/HeroSlider';
import { ProductCard } from '../components/shop/ProductCard';
import { ProductGridSkeleton } from '../components/common/Skeletons';
import { EmptyState } from '../components/common/EmptyState';

const BENEFITS = [
  {
    icon: Leaf,
    title: 'Fresh & Quality Products',
    description: 'Hand-picked organic vegetables, fruits, and dairy sourced daily from verified partner stores.',
  },
  {
    icon: Wallet,
    title: 'Affordable Prices',
    description: 'Transparent pricing, store-level deals, weekly bundle savings, and stackable coupon codes.',
  },
  {
    icon: Truck,
    title: 'Fast Home Delivery',
    description: 'Real-time order tracking from store confirmation to doorstep drop-off in 30–45 minutes.',
  },
  {
    icon: Lock,
    title: 'Secure Payment System',
    description: 'Pay effortlessly with SSLCommerz encrypted checkout or convenient Cash on Delivery.',
  },
];

const STEPS = [
  { icon: Search, step: '01', title: 'Discover Stores & Items', desc: 'Filter fresh groceries by store, category, price, or ask our AI assistant.' },
  { icon: ShoppingBag, step: '02', title: 'Fill Your Basket', desc: 'Add daily essentials, review savings, and apply discount coupons in one click.' },
  { icon: Lock, step: '03', title: 'Checkout Securely', desc: 'Choose SSLCommerz online payment or Cash on Delivery with address tracking.' },
  { icon: CheckCircle2, step: '04', title: 'Receive Fresh at Home', desc: 'Track your order live as the store manager packs and dispatches your groceries.' },
];

const TESTIMONIALS = [
  {
    name: 'Farhana Akter',
    role: 'Regular Shopper · Dhanmondi',
    quote: 'The produce always arrives crisp and cold. I used the Gemini AI assistant to plan a whole week of dinners and saved so much time!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop',
  },
  {
    name: 'Kamrul Hasan',
    role: 'Family Buyer · Uttara',
    quote: 'Comparing prices between Green Valley Organics and FreshHub Supermart in one basket is brilliant. SSLCommerz checkout worked smoothly.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop',
  },
  {
    name: 'Nabila Islam',
    role: 'Working Mom · Gulshan',
    quote: 'Clear order statuses, quick delivery, and real discounts on eggs, milk, and fruits. Easily my go-to grocery app now.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45 },
};

export const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [offers, setOffers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  useEffect(() => {
    const loadHome = async () => {
      try {
        const [featRes, offerRes, catRes] = await Promise.all([
          api.get('/products?featured=true&limit=8'),
          api.get('/products?onSale=true&sort=discount&limit=4'),
          api.get('/categories'),
        ]);
        setFeatured(featRes.data?.data || []);
        setOffers(offerRes.data?.data || []);
        setCategories(catRes.data?.data || []);
      } catch {
        // Leave empty states gracefully
      } finally {
        setLoading(false);
      }
    };
    loadHome();
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    toast.success('Thanks for subscribing! Look out for weekly fresh deals.');
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* 1. Hero Section (3-Slide Carousel) */}
      <HeroSlider />

      {/* Quick Category Strip */}
      {categories.length > 0 && (
        <motion.section {...fadeUp} className="gb-container pt-14">
          <div className="flex items-end justify-between gap-4 mb-7">
            <div>
              <span className="gb-eyebrow">Browse Aisles</span>
              <h2 className="gb-heading mt-2">Shop by Category</h2>
            </div>
            <Link to="/shop" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-800">
              All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
            {categories.slice(0, 7).map((cat) => (
              <Link
                key={cat._id}
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="gb-card p-3 flex flex-col items-center text-center group hover:border-brand-300 hover:shadow-card transition-all"
              >
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-brand-50 mb-2.5">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <p className="text-xs font-bold text-slate-800 leading-snug line-clamp-2">
                  {cat.name}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">{cat.productCount || 0} items</p>
              </Link>
            ))}
          </div>
        </motion.section>
      )}

      {/* 2. Featured Products (Dynamic) */}
      <motion.section {...fadeUp} className="gb-section gb-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="gb-eyebrow">Handpicked Today</span>
            <h2 className="gb-heading mt-2">Featured Groceries</h2>
            <p className="gb-subheading">
              Customer favorites delivered straight from our trusted partner grocery stores.
            </p>
          </div>
          <Link to="/shop" className="gb-btn-secondary shrink-0">
            Explore Full Shop <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <ProductGridSkeleton count={8} />
        ) : featured.length === 0 ? (
          <EmptyState
            title="No featured products right now"
            description="Visit the shop page to explore all available grocery items."
            actionLabel="Go to Shop"
            actionTo="/shop"
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </motion.section>

      {/* 3. Special Offers */}
      <motion.section {...fadeUp} className="bg-brand-50/70 border-y border-brand-100 gb-section">
        <div className="gb-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-harvest-100 text-harvest-700 text-xs font-bold uppercase tracking-wider">
                <BadgePercent className="w-3.5 h-3.5" /> Limited Time Deals
              </span>
              <h2 className="gb-heading mt-2">Special Offers &amp; Discounts</h2>
              <p className="gb-subheading">
                Grab fresh essentials at reduced prices before today&apos;s stock runs out.
              </p>
            </div>
            <Link to="/shop?onSale=true" className="gb-btn-primary shrink-0">
              Shop Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <ProductGridSkeleton count={4} />
          ) : offers.length === 0 ? (
            <EmptyState
              title="No active discounts at the moment"
              description="Check back soon for fresh weekly deals!"
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {offers.map((p) => (
                <motion.div
                  key={p._id}
                  whileHover={{ y: -3 }}
                  className="gb-card overflow-hidden grid grid-cols-1 sm:grid-cols-5 h-full hover:shadow-card transition-all"
                >
                  <div className="sm:col-span-2 relative aspect-[4/3] sm:aspect-auto bg-brand-100">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-harvest-600 text-white text-xs font-bold shadow">
                      Save {p.discountPercent}%
                    </span>
                  </div>
                  <div className="sm:col-span-3 p-5 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-brand-600 uppercase tracking-wide">
                        {p.category} · {p.storeName}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
                        {p.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">
                        {p.description}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <div>
                        <span className="font-display text-2xl font-extrabold text-brand-800">
                          {formatCurrency(p.discountPrice)}
                        </span>
                        <span className="ml-2 text-sm text-slate-400 line-through">
                          {formatCurrency(p.price)}
                        </span>
                        <p className="text-[11px] font-semibold text-harvest-700">
                          Save {formatCurrency(p.price - p.discountPrice)} per {p.unit}
                        </p>
                      </div>
                      <Link
                        to={`/products/${p._id}`}
                        className="gb-btn-primary py-2.5 px-4 shrink-0"
                      >
                        Shop Now
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.section>

      {/* 4. Why Choose GreenBasket */}
      <motion.section {...fadeUp} className="gb-section gb-container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="gb-eyebrow">Our Promise</span>
          <h2 className="gb-heading mt-2">Why Choose GreenBasket?</h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Designed to make everyday grocery shopping faster, fresher, and more affordable for
            families and local store owners alike.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                whileHover={{ y: -4 }}
                className="gb-card p-6 text-center flex flex-col items-center h-full hover:shadow-card transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-700 flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7" strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* 5. Additional Section #1: How GreenBasket Works */}
      <motion.section {...fadeUp} className="bg-white border-y border-slate-100 gb-section">
        <div className="gb-container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="gb-eyebrow">Simple &amp; Fast</span>
            <h2 className="gb-heading mt-2">How It Works</h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Order fresh groceries from trusted local stores in four effortless steps.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className="rounded-card p-6 bg-canvas border border-slate-100 relative flex flex-col"
                >
                  <span className="font-display text-4xl font-extrabold text-brand-100 absolute top-4 right-5 select-none">
                    {s.step}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-brand-700 text-white flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* 6. Additional Section #2: Testimonials */}
      <motion.section {...fadeUp} className="gb-section gb-container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="gb-eyebrow">Happy Households</span>
          <h2 className="gb-heading mt-2">Loved by Daily Shoppers</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="gb-card p-6 flex flex-col h-full">
              <div className="flex items-center gap-0.5 text-amber-400 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 7. Additional Section #3: Newsletter CTA Banner */}
      <motion.section {...fadeUp} className="gb-container pb-16">
        <div className="rounded-3xl bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-float">
          <div className="max-w-xl text-center lg:text-left">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-wider mb-3">
              Use Code: FRESH10
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
              Get Weekly Fresh Deals &amp; 10% Off Your First Order
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-brand-50/90">
              Join our newsletter for seasonal harvest alerts, exclusive coupon drops, and smart
              meal inspiration.
            </p>
          </div>
          <form
            onSubmit={handleSubscribe}
            className="w-full max-w-md flex flex-col sm:flex-row gap-2.5"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-harvest-500 hover:bg-harvest-600 text-white font-bold text-sm transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </motion.section>
    </div>
  );
};

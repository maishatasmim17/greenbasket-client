import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldCheck, Truck } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

export const Footer = () => (
  <footer className="bg-brand-900 text-brand-50 mt-auto">
    <div className="gb-container py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <BrandLogo light size="lg" showTagline />
          <p className="mt-4 text-sm text-brand-100/80 leading-relaxed">
            Connecting neighborhoods with trusted local grocery stores for fresh produce, pantry
            staples, and reliable doorstep delivery powered by smart AI shopping help.
          </p>
          <div className="mt-5 flex items-center gap-2.5">
            {/* New X Logo (Rebrand) */}
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Follow GreenBasket on X"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brand-500 flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brand-500 flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.8-.1-1.6-.2-2.4-.2-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brand-500 flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display text-base font-bold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-brand-100/80">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/shop" className="hover:text-white transition-colors">Browse Shop</Link></li>
            <li><Link to="/shop?onSale=true" className="hover:text-white transition-colors">Special Offers</Link></li>
            <li><Link to="/dashboard" className="hover:text-white transition-colors">My Dashboard</Link></li>
            <li><Link to="/register" className="hover:text-white transition-colors">Become a Store Partner</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-display text-base font-bold text-white mb-4">Popular Aisles</h4>
          <ul className="space-y-2.5 text-sm text-brand-100/80">
            <li><Link to="/shop?category=Fresh+Vegetables" className="hover:text-white transition-colors">Fresh Vegetables</Link></li>
            <li><Link to="/shop?category=Seasonal+Fruits" className="hover:text-white transition-colors">Seasonal Fruits</Link></li>
            <li><Link to="/shop?category=Dairy+%26+Eggs" className="hover:text-white transition-colors">Dairy &amp; Eggs</Link></li>
            <li><Link to="/shop?category=Meat+%26+Fish" className="hover:text-white transition-colors">Meat &amp; Fish</Link></li>
            <li><Link to="/shop?category=Rice+%26+Pantry" className="hover:text-white transition-colors">Rice &amp; Pantry</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-base font-bold text-white mb-4">Contact &amp; Support</h4>
          <ul className="space-y-3 text-sm text-brand-100/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 text-brand-300 shrink-0" />
              <span>Level 5, Green Plaza, Banani, Dhaka 1213</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-brand-300 shrink-0" />
              <span>+880 1700-456789</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-brand-300 shrink-0" />
              <span>support@greenbasket.com</span>
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2 text-xs text-brand-100/90">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-300" /> SSLCommerz Secured
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10">
              <Truck className="w-3.5 h-3.5 text-brand-300" /> 30-Min Delivery
            </span>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brand-100/70">
        <p>© {new Date().getFullYear()} GreenBasket Smart Grocery Marketplace. All rights reserved.</p>
        <p>Built with fresh code for smarter everyday grocery shopping.</p>
      </div>
    </div>
  </footer>
);

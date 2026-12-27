# GreenBasket Client — Smart Grocery Marketplace & Delivery System

Modern, responsive React frontend for **GreenBasket**, connecting customers with trusted local grocery stores, powered by role-based dashboards, SSLCommerz checkout, and a Google Gemini AI Grocery Shopping Assistant.

## Live URL
- Production Site: `https://your-greenbasket-client.vercel.app` (update after deploying)

## Key Features
- **Public Marketplace**: Animated 3-slide hero carousel, dynamic Featured Products, Special Offers, Why Choose GreenBasket, Shop by Category, How It Works, Testimonials, and Newsletter CTA.
- **Advanced Shop & Filtering**: Keyword search, category filter, store filter, price range, discount toggle, stock toggle, multi-option sorting, and server-side pagination.
- **Protected Product Details**: Redirects guests to Login and returns right back after authentication; includes quantity picker, Add to Cart, Wishlist, and verified-purchase reviews.
- **Authentication**: Email/Password login & registration with strict password validation, role selection (Customer / Store Manager), Forgot Password modal, and Firebase Google Social Login.
- **Role-Based Dashboards (Reload-Safe)**:
  - **Customer**: Overview with charts, My Cart (`+`/`-`, remove, live summary), Checkout (delivery form, coupons, COD, **Stripe**, & SSLCommerz), My Orders with live tracking stepper, Wishlist, Profile.
  - **Store Manager**: Store-scoped Overview with charts, My Store CRUD (edit/delete), Add Product with image upload, Manage Orders status workflow, Profile.
  - **Admin**: Platform Overview with MongoDB Aggregation KPIs & charts, Manage Store Managers (activate/deactivate), Manage Transactions with filtering, Stores, Categories, Coupons, Profile.
- **AI Grocery Shopping Assistant**: Floating Gemini-powered chatbot offering meal ingredients, weekly lists, unit guidance, alternatives for out-of-stock items, and clickable product recommendation cards.
- **UX Polish**: Loading screen, skeleton loaders, custom 404 & Error pages, empty states, Framer Motion animations, and updated X logo in footer.

## NPM Packages Used
- `react`, `react-dom`, `react-router-dom`
- `axios`, `firebase`, `framer-motion`, `lucide-react`, `react-hot-toast`, `recharts`
- `tailwindcss`, `vite`, `postcss`, `autoprefixer`

## Environment Variables (`.env`)
Copy `.env.example` to `.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

## Quick Start
```bash
npm install
cp .env.example .env
npm run dev     # Starts dev server on http://localhost:5173
npm run build   # Builds production bundle to dist/
```

## Deployment
Includes `vercel.json` and `public/_redirects` for seamless SPA routing across all nested routes without 404 reload errors.

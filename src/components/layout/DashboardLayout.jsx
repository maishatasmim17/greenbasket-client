import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  CreditCard,
  FolderKanban,
  Heart,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  PlusCircle,
  ShoppingCart,
  Store,
  Tag,
  User,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const MENU_BY_ROLE = {
  admin: [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/dashboard/manage-managers', label: 'Manage Managers', icon: Users },
    { to: '/dashboard/manage-transactions', label: 'Transactions', icon: CreditCard },
    { to: '/dashboard/manage-stores', label: 'Stores', icon: Store },
    { to: '/dashboard/manage-categories', label: 'Categories', icon: FolderKanban },
    { to: '/dashboard/manage-coupons', label: 'Coupons', icon: Tag },
    { to: '/dashboard/profile', label: 'Admin Profile', icon: User },
  ],
  manager: [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/dashboard/my-store', label: 'My Store', icon: Package },
    { to: '/dashboard/add-product', label: 'Add Product', icon: PlusCircle },
    { to: '/dashboard/manage-orders', label: 'Manage Orders', icon: ClipboardList },
    { to: '/dashboard/profile', label: 'Manager Profile', icon: User },
  ],
  customer: [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/dashboard/cart', label: 'My Cart', icon: ShoppingCart },
    { to: '/dashboard/orders', label: 'My Orders', icon: ClipboardList },
    { to: '/dashboard/wishlist', label: 'Wishlist', icon: Heart },
    { to: '/dashboard/profile', label: 'Profile', icon: User },
  ],
};

const ROLE_TITLE = {
  admin: 'Administrator',
  manager: 'Store Manager',
  customer: 'Customer',
};

export const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const links = MENU_BY_ROLE[user?.role] || MENU_BY_ROLE.customer;

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const renderSidebar = (mobile = false) => (
    <div className="flex flex-col h-full bg-brand-900 text-brand-50">
      <div className="h-[72px] px-5 flex items-center justify-between border-b border-white/10">
        <BrandLogo light size="sm" showTagline />
        {mobile && (
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Role Profile Card */}
      <div className="px-4 py-4">
        <div className="rounded-2xl bg-white/10 p-3 flex items-center gap-3">
          <img
            src={
              user?.photoURL ||
              'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop'
            }
            alt={user?.name}
            className="w-10 h-10 rounded-xl object-cover border border-white/20 shrink-0"
          />
          <div className="min-w-0">
            <p className="text-sm font-bold text-white truncate">{user?.name}</p>
            <p className="text-[11px] font-semibold text-brand-300 truncate">
              {ROLE_TITLE[user?.role]}
              {user?.role === 'manager' && user?.storeId?.name ? ` · ${user.storeId.name}` : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {links.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-500 text-white shadow-sm'
                    : 'text-brand-100/85 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </span>
              {item.to === '/dashboard/cart' && cartCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-harvest-500 text-white text-[10px] font-bold">
                  {cartCount}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-3 border-t border-white/10 space-y-1">
        <Link
          to="/"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-brand-100/85 hover:bg-white/10 hover:text-white transition-colors"
        >
          <Home className="w-4 h-4" /> Back to Website
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-rose-200 hover:bg-rose-500/20 hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {renderSidebar(false)}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-72 max-w-[82vw] h-full shadow-float">{renderSidebar(true)}</div>
          <div
            className="flex-1 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-[72px] bg-white/90 backdrop-blur-md border-b border-slate-100 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-700"
              aria-label="Open Dashboard Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <p className="text-xs font-semibold text-brand-600 uppercase tracking-wider">
                {ROLE_TITLE[user?.role]} Panel
              </p>
              <h1 className="font-display text-lg font-bold text-slate-900 leading-tight">
                Welcome, {user?.name?.split(' ')[0]}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link to="/shop" className="gb-btn-secondary py-2 px-3.5 text-xs hidden sm:inline-flex">
              Browse Shop
            </Link>
            {user?.role === 'customer' && (
              <Link
                to="/dashboard/cart"
                className="relative w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-harvest-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

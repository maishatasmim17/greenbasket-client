import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { api } from '../lib/api';
import { ProductCard } from '../components/shop/ProductCard';
import { ProductGridSkeleton } from '../components/common/Skeletons';
import { EmptyState } from '../components/common/EmptyState';

export const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stores, setStores] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [store, setStore] = useState(searchParams.get('store') || 'all');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [onSale, setOnSale] = useState(searchParams.get('onSale') === 'true');
  const [inStock, setInStock] = useState(searchParams.get('inStock') === 'true');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [page, setPage] = useState(Number(searchParams.get('page')) || 1);

  useEffect(() => {
    Promise.all([api.get('/categories'), api.get('/stores')])
      .then(([catRes, storeRes]) => {
        setCategories(catRes.data?.data || []);
        setStores(storeRes.data?.data || []);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (category && category !== 'all') params.set('category', category);
    if (store && store !== 'all') params.set('store', store);
    if (sort !== 'newest') params.set('sort', sort);
    if (onSale) params.set('onSale', 'true');
    if (inStock) params.set('inStock', 'true');
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    params.set('page', String(page));
    params.set('limit', '12');

    setSearchParams(params, { replace: true });

    let cancelled = false;
    setLoading(true);
    api
      .get(`/products?${params.toString()}`)
      .then(({ data }) => {
        if (!cancelled) {
          setProducts(data?.data || []);
          setPagination(data?.pagination || { page: 1, totalPages: 1, total: 0 });
        }
      })
      .catch(() => {
        if (!cancelled) setProducts([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [search, category, store, sort, onSale, inStock, minPrice, maxPrice, page]);

  const resetFilters = () => {
    setSearch('');
    setCategory('all');
    setStore('all');
    setSort('newest');
    setOnSale(false);
    setInStock(false);
    setMinPrice('');
    setMaxPrice('');
    setPage(1);
  };

  return (
    <div className="gb-container py-10 md:py-14">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="gb-eyebrow">All Groceries</span>
          <h1 className="gb-heading mt-2">GreenBasket Shop</h1>
          <p className="gb-subheading">
            Browse fresh vegetables, fruits, dairy, pantry staples, and exclusive store offers.
          </p>
        </div>
        <p className="text-sm font-semibold text-slate-500">
          Showing <span className="text-brand-700">{products.length}</span> of{' '}
          <span className="text-brand-700">{pagination.total}</span> products
        </p>
      </div>

      {/* Top Search & Sort Bar */}
      <div className="gb-card p-4 mb-6 flex flex-col md:flex-row gap-3 items-stretch md:items-center">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search products, categories, or stores..."
            className="gb-input pl-10"
          />
        </div>

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="gb-input md:w-48"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
          className="gb-input md:w-48"
        >
          <option value="newest">Sort: Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="discount">Biggest Discount</option>
          <option value="rating">Top Rated</option>
          <option value="name_asc">Name: A to Z</option>
        </select>

        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          className="gb-btn-secondary lg:hidden"
        >
          <SlidersHorizontal className="w-4 h-4" /> Filters
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar Filters */}
        <aside
          className={`lg:col-span-3 gb-card p-5 space-y-6 ${
            showFilters ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
              <Filter className="w-4 h-4 text-brand-600" /> Refine Search
            </h2>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-brand-700 hover:underline inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          {/* Categories Pills */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              Categories
            </p>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setPage(1);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  category === 'all'
                    ? 'bg-brand-700 text-white'
                    : 'text-slate-600 hover:bg-brand-50'
                }`}
              >
                All Categories
              </button>
              {categories.map((c) => (
                <button
                  key={c._id}
                  type="button"
                  onClick={() => {
                    setCategory(c.name);
                    setPage(1);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                    category === c.name
                      ? 'bg-brand-700 text-white'
                      : 'text-slate-600 hover:bg-brand-50'
                  }`}
                >
                  <span className="truncate">{c.name}</span>
                  <span
                    className={`text-xs ${
                      category === c.name ? 'text-brand-100' : 'text-slate-400'
                    }`}
                  >
                    {c.productCount || 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Store Filter */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Grocery Store
            </p>
            <select
              value={store}
              onChange={(e) => {
                setStore(e.target.value);
                setPage(1);
              }}
              className="gb-input"
            >
              <option value="all">All Partner Stores</option>
              {stores.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Price Range (৳)
            </p>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                min="0"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => {
                  setMinPrice(e.target.value);
                  setPage(1);
                }}
                className="gb-input py-2"
              />
              <input
                type="number"
                min="0"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(e.target.value);
                  setPage(1);
                }}
                className="gb-input py-2"
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={onSale}
                onChange={(e) => {
                  setOnSale(e.target.checked);
                  setPage(1);
                }}
                className="w-4 h-4 rounded accent-brand-700"
              />
              Special Offers Only
            </label>
            <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => {
                  setInStock(e.target.checked);
                  setPage(1);
                }}
                className="w-4 h-4 rounded accent-brand-700"
              />
              In Stock Only
            </label>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {loading ? (
            <ProductGridSkeleton count={9} />
          ) : products.length === 0 ? (
            <EmptyState
              title="No matching groceries found"
              description="Try clearing a filter or searching with a different keyword."
              actionLabel="Reset Filters"
              onAction={resetFilters}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} showDetailsBtn />
                ))}
              </div>

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="gb-btn-secondary py-2 px-3 disabled:opacity-40"
                  >
                    <ChevronLeft className="w-4 h-4" /> Prev
                  </button>
                  {Array.from({ length: pagination.totalPages }).map((_, i) => {
                    const num = i + 1;
                    return (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPage(num)}
                        className={`w-10 h-10 rounded-xl text-sm font-bold transition-colors ${
                          num === page
                            ? 'bg-brand-700 text-white shadow-soft'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-brand-50'
                        }`}
                      >
                        {num}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    disabled={page >= pagination.totalPages}
                    onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                    className="gb-btn-secondary py-2 px-3 disabled:opacity-40"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Edit3, Loader2, Package, PlusCircle, Search, Trash2, X } from 'lucide-react';
import { api, formatCurrency, getErrorMessage } from '../../../lib/api';
import { DashboardSkeleton } from '../../../components/common/Skeletons';
import { EmptyState } from '../../../components/common/EmptyState';

export const MyStorePage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadData = () => {
    setLoading(true);
    Promise.all([api.get('/products/manager/my-products'), api.get('/categories')])
      .then(([pRes, cRes]) => {
        setProducts(pRes.data?.data || []);
        setCategories(cRes.data?.data || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.trim().toLowerCase()) ||
    p.category.toLowerCase().includes(search.trim().toLowerCase())
  );

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}" from your store catalog?`)) return;
    try {
      await api.delete(`/products/${product._id}`);
      toast.success('Product deleted successfully.');
      loadData();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.patch(`/products/${editing._id}`, {
        name: editing.name,
        category: editing.category,
        unit: editing.unit,
        price: Number(editing.price),
        discountPrice: editing.discountPrice === '' ? null : Number(editing.discountPrice),
        stock: Number(editing.stock),
        image: editing.image,
        description: editing.description,
        isFeatured: Boolean(editing.isFeatured),
      });
      toast.success('Product updated!');
      setEditing(null);
      loadData();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            My Store Products
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Manage pricing, discounts, and inventory strictly belonging to your assigned store.
          </p>
        </div>
        <Link to="/dashboard/add-product" className="gb-btn-primary">
          <PlusCircle className="w-4 h-4" /> Add Product
        </Link>
      </div>

      <div className="gb-card p-4">
        <div className="relative max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your products..."
            className="gb-input pl-10"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No products in your store"
          description="Add your first grocery product to start receiving customer orders."
          actionLabel="Add Product"
          actionTo="/dashboard/add-product"
        />
      ) : (
        <div className="gb-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-canvas border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3.5 px-4">Product</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Unit</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Stock</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((p) => (
                  <tr key={p._id} className="hover:bg-brand-50/30">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-12 h-12 rounded-xl object-cover shrink-0 bg-brand-50"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate max-w-[200px]">{p.name}</p>
                          {p.isFeatured && (
                            <span className="text-[10px] font-bold text-brand-700 bg-brand-50 px-1.5 py-0.5 rounded">
                              Featured
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{p.category}</td>
                    <td className="py-3 px-4 text-slate-600">{p.unit}</td>
                    <td className="py-3 px-4">
                      <p className="font-bold text-brand-800">
                        {formatCurrency(p.discountPrice || p.price)}
                      </p>
                      {p.discountPrice && (
                        <p className="text-xs text-slate-400 line-through">
                          {formatCurrency(p.price)}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          p.stock === 0
                            ? 'bg-rose-50 text-rose-700'
                            : p.stock <= 10
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {p.stock === 0 ? 'Out of Stock' : `${p.stock} in stock`}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...p,
                              discountPrice: p.discountPrice ?? '',
                            })
                          }
                          className="gb-btn-secondary py-1.5 px-3 text-xs"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p)}
                          className="gb-btn-danger py-1.5 px-3 text-xs"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveEdit}
            className="gb-card max-w-xl w-full p-6 max-h-[90vh] overflow-y-auto space-y-4 relative"
          >
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-display text-xl font-bold text-slate-900">Edit Product</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="gb-label">Product Name</label>
                <input
                  type="text"
                  required
                  value={editing.name}
                  onChange={(e) => setEditing((v) => ({ ...v, name: e.target.value }))}
                  className="gb-input"
                />
              </div>
              <div>
                <label className="gb-label">Category</label>
                <select
                  value={editing.category}
                  onChange={(e) => setEditing((v) => ({ ...v, category: e.target.value }))}
                  className="gb-input"
                >
                  {categories.map((c) => (
                    <option key={c._id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="gb-label">Regular Price (৳)</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={editing.price}
                  onChange={(e) => setEditing((v) => ({ ...v, price: e.target.value }))}
                  className="gb-input"
                />
              </div>
              <div>
                <label className="gb-label">Discounted Price (৳)</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Optional"
                  value={editing.discountPrice}
                  onChange={(e) => setEditing((v) => ({ ...v, discountPrice: e.target.value }))}
                  className="gb-input"
                />
              </div>
              <div>
                <label className="gb-label">Unit</label>
                <input
                  type="text"
                  required
                  value={editing.unit}
                  onChange={(e) => setEditing((v) => ({ ...v, unit: e.target.value }))}
                  className="gb-input"
                />
              </div>
              <div>
                <label className="gb-label">Stock Quantity</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={editing.stock}
                  onChange={(e) => setEditing((v) => ({ ...v, stock: e.target.value }))}
                  className="gb-input"
                />
              </div>
            </div>

            <div>
              <label className="gb-label">Image URL</label>
              <input
                type="url"
                required
                value={editing.image}
                onChange={(e) => setEditing((v) => ({ ...v, image: e.target.value }))}
                className="gb-input"
              />
            </div>

            <div>
              <label className="gb-label">Description</label>
              <textarea
                rows={3}
                required
                value={editing.description}
                onChange={(e) => setEditing((v) => ({ ...v, description: e.target.value }))}
                className="gb-input"
              />
            </div>

            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={Boolean(editing.isFeatured)}
                onChange={(e) => setEditing((v) => ({ ...v, isFeatured: e.target.checked }))}
                className="w-4 h-4 accent-brand-700"
              />
              Feature on Home Page
            </label>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="gb-btn-secondary"
              >
                Cancel
              </button>
              <button type="submit" disabled={saving} className="gb-btn-primary">
                {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : 'Update Product'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

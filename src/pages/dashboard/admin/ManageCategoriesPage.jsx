import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Trash2 } from 'lucide-react';
import { api, getErrorMessage } from '../../../lib/api';

export const ManageCategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', image: '' });
  const [creating, setCreating] = useState(false);

  const loadCategories = () => {
    api
      .get('/categories?includeInactive=true')
      .then((res) => setCategories(res.data?.data || []))
      .catch(() => {});
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      await api.post('/categories', form);
      toast.success('Category added!');
      setForm({ name: '', description: '', image: '' });
      loadCategories();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    try {
      await api.delete(`/categories/${id}`);
      toast.success('Category deleted.');
      loadCategories();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Manage Categories
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Organize grocery aisles across the GreenBasket marketplace.
        </p>
      </div>

      <form onSubmit={handleCreate} className="gb-card p-6 grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
        <div>
          <label className="gb-label">Category Name</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="e.g., Organic Spices"
            className="gb-input"
          />
        </div>
        <div>
          <label className="gb-label">Short Description</label>
          <input
            type="text"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            placeholder="Optional description"
            className="gb-input"
          />
        </div>
        <div>
          <label className="gb-label">Image URL</label>
          <input
            type="url"
            value={form.image}
            onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
            placeholder="https://..."
            className="gb-input"
          />
        </div>
        <button type="submit" disabled={creating} className="gb-btn-primary h-[42px]">
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c) => (
          <div key={c._id} className="gb-card p-4 flex items-center gap-3.5">
            <img src={c.image} alt={c.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-bold text-slate-900 truncate">{c.name}</h3>
              <p className="text-xs text-slate-500">{c.productCount || 0} products</p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(c._id, c.name)}
              className="gb-btn-danger p-2"
              aria-label="Delete category"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
